var mf="188dev";var gf=0,Wc=1,_f=2;var To=1,$a=2,Br=3,kr=0,Bn=1,Ai=2,qs=0,wo=1,Vc=2,Xc=3,qc=4,xf=5;var zr=100,vf=101,yf=102,Sf=103,Mf=104,bf=200,Tf=201,wf=202,Ef=203,Af=204,Rf=205,Cf=206,Pf=207,If=208,Lf=209,Df=210,Nf=211,Ff=212,Uf=213,Of=214,Bf=0,kf=1,zf=2,Yc=3,Gf=4,Hf=5,Wf=6,Vf=7,Xf=0,qf=1,Yf=2,Ri=0,Zc=1,Jc=2,$c=3,Kc=4,Qc=5,jc=6,th=7;var Eo=301,Gr=302,Ka=303,Qa=304,Zf=1000,ja=1001,Jf=1002,ms=1003,$f=1004;var Ao=1005;var si=1006,tl=1007;var gs=1008;var vi=1009,Kf=1010,Qf=1011,Ro=1012,eh=1013,_s=1014,Yi=1015,Ci=1016,nh=1017,ih=1018,Ys=1020,jf=35902,tp=35899,ep=1021,np=1022,Zi=1023,Hr=1026,xs=1027,ip=1028,sh=1029,Zs=1030,rh=1031;var oh=1033,el=33776,nl=33777,il=33778,sl=33779,ah=35840,lh=35841,ch=35842,hh=35843,uh=36196,dh=37492,fh=37496,ph=37488,mh=37489,rl=37490,gh=37491,_h=37808,xh=37809,vh=37810,yh=37811,Sh=37812,Mh=37813,bh=37814,Th=37815,wh=37816,Eh=37817,Ah=37818,Rh=37819,Ch=37820,Ph=37821,Ih=36492,Lh=36494,Dh=36495,Nh=36283,Fh=36284,ol=36285,Uh=36286;var Oh=0,sp=1,Js="",Co="srgb",Bh="srgb-linear",kh="linear",we="srgb";var rp=512,op=513,ap=514,zh=515,lp=516,cp=517,Gh=518,Hh=519;var Wh="300 es",Vh=2000;function __(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var x_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")x_.Float16Array=Float16Array;function v_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function bo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function hp(){let t=bo("canvas");return t.style.display="block",t}var Vd={},Ur=null;function Xh(...t){let e="THREE."+t.shift();if(Ur)Ur("log",e,...t);else console.log(e,...t)}function up(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Wt(...t){t=up(t);let e="THREE."+t.shift();if(Ur)Ur("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Yt(...t){t=up(t);let e="THREE."+t.shift();if(Ur)Ur("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function yo(...t){let e=t.join(" ");if(e in Vd)return;Vd[e]=!0,Wt(...t)}function dp(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var fp={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ji{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,So=Math.PI/180,Or=180/Math.PI;function Wr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[t&255]+gn[t>>8&255]+gn[t>>16&255]+gn[t>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[n&63|128]+gn[n>>8&255]+"-"+gn[n>>16&255]+gn[n>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function qh(t,e){return(t%e+e)%e}function y_(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function S_(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function Mo(t,e,n){return(1-n)*t+n*e}function M_(t,e,n,i){return Mo(t,e,1-Math.exp(-n*i))}function b_(t,e=1){return e-Math.abs(qh(t,e*2)-e)}function T_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function w_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function E_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function A_(t,e){return t+Math.random()*(e-t)}function R_(t){return t*(0.5-Math.random())}function C_(t){if(t!==void 0)Xd=t;let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function P_(t){return t*So}function I_(t){return t*Or}function L_(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function D_(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Yh(t){return Math.pow(2,Math.floor(Math.log2(t)))}function N_(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),h=o((e+i)/2),f=r((e-i)/2),d=o((e-i)/2),u=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*h,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*h,a*c);break;case"XZX":t.set(a*h,l*_,l*u,a*c);break;case"YXY":t.set(l*u,a*h,l*_,a*c);break;case"ZYZ":t.set(l*_,l*u,a*h,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zh(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Zh(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function mp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Zh(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var vs={DEG2RAD:So,RAD2DEG:Or,generateUUID:Wr,clamp:ae,euclideanModulo:qh,mapLinear:y_,inverseLerp:S_,lerp:Mo,damp:M_,pingpong:b_,smoothstep:T_,smootherstep:w_,randInt:E_,randFloat:A_,randFloatSpread:R_,seededRandom:C_,degToRad:P_,radToDeg:I_,isPowerOfTwo:L_,ceilPowerOfTwo:D_,floorPowerOfTwo:Yh,setQuaternionFromProperEuler:N_,normalize:mp,denormalize:pp};class de{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $i{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r+0],d=s[r+1],u=s[r+2],_=s[r+3];if(h!==_||a!==f||l!==d||c!==u){let x=a*f+l*d+c*u+h*_;if(x<0)f=-f,d=-d,u=-u,_=-_,x=-x;let p=1-o;if(x<0.9995){let m=Math.acos(x),y=Math.sin(m);p=Math.sin(p*m)/y,o=Math.sin(o*m)/y,a=a*p+f*o,l=l*p+d*o,c=c*p+u*o,h=h*p+_*o}else{a=a*p+f*o,l=l*p+d*o,c=c*p+u*o,h=h*p+_*o;let m=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=m,l*=m,c*=m,h*=m}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],f=s[r+1],d=s[r+2],u=s[r+3];return t[e]=o*u+c*h+a*d-l*f,t[e+1]=a*u+c*f+l*h-o*d,t[e+2]=l*u+c*d+o*f-a*h,t[e+3]=c*u-o*h-a*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),f=a(n/2),d=a(i/2),u=a(s/2);switch(r){case"XYZ":this._x=f*c*h+l*d*u,this._y=l*d*h-f*c*u,this._z=l*c*u+f*d*h,this._w=l*c*h-f*d*u;break;case"YXZ":this._x=f*c*h+l*d*u,this._y=l*d*h-f*c*u,this._z=l*c*u-f*d*h,this._w=l*c*h+f*d*u;break;case"ZXY":this._x=f*c*h-l*d*u,this._y=l*d*h+f*c*u,this._z=l*c*u+f*d*h,this._w=l*c*h-f*d*u;break;case"ZYX":this._x=f*c*h-l*d*u,this._y=l*d*h+f*c*u,this._z=l*c*u-f*d*h,this._w=l*c*h+f*d*u;break;case"YZX":this._x=f*c*h+l*d*u,this._y=l*d*h+f*c*u,this._z=l*c*u-f*d*h,this._w=l*c*h-f*d*u;break;case"XZY":this._x=f*c*h-l*d*u,this._y=l*d*h-f*c*u,this._z=l*c*u+f*d*h,this._w=l*c*h+f*d*u;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],f=n+o+h;if(f>0){let d=0.5/Math.sqrt(f+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var bc=new K,qd=new $i;class Jt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],f=n[2],d=n[5],u=n[8],_=i[0],x=i[3],p=i[6],m=i[1],y=i[4],w=i[7],v=i[2],M=i[5],E=i[8];return s[0]=r*_+o*m+a*v,s[3]=r*x+o*y+a*M,s[6]=r*p+o*w+a*E,s[1]=l*_+c*m+h*v,s[4]=l*x+c*y+h*M,s[7]=l*p+c*w+h*E,s[2]=f*_+d*m+u*v,s[5]=f*x+d*y+u*M,s[8]=f*p+d*w+u*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,f=o*a-c*s,d=l*s-r*a,u=e*h+n*f+i*d;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/u;return t[0]=h*_,t[1]=(i*l-c*n)*_,t[2]=(o*n-i*r)*_,t[3]=f*_,t[4]=(c*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=d*_,t[7]=(n*a-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return yo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return yo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return yo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Tc=new Jt,Yd=new Jt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Zd=new Jt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function F_(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var ce=F_();function Vi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Fr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Mr;class Jh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Mr===void 0)Mr=bo("canvas");Mr.width=t.width,Mr.height=t.height;let i=Mr.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Vi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Vi(e[n]/255)*255);else e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var U_=0;class Po{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(wc(i[r].image));else s.push(wc(i[r]))}else s=wc(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function wc(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Jh.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Wt("Texture: Unable to serialize Texture."),{}}var O_=0,Ec=new K;class ln extends Ji{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=ln.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=Wr(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=300;ln.DEFAULT_ANISOTROPY=1;class Ne{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],h=a[8],f=a[1],d=a[5],u=a[9],_=a[2],x=a[6],p=a[10];if(Math.abs(c-f)<0.01&&Math.abs(h-_)<0.01&&Math.abs(u-x)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(h+_)<0.1&&Math.abs(u+x)<0.1&&Math.abs(l+d+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,w=(d+1)/2,v=(p+1)/2,M=(c+f)/4,E=(h+_)/4,g=(u+x)/4;if(y>w&&y>v)if(y<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(y),i=M/n,s=E/n;else if(w>v)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=M/i,s=g/i;else if(v<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(v),n=E/s,i=g/s;return this.set(n,i,s,e),this}let m=Math.sqrt((x-u)*(x-u)+(h-_)*(h-_)+(f-c)*(f-c));if(Math.abs(m)<0.001)m=1;return this.x=(x-u)/m,this.y=(h-_)/m,this.z=(f-c)/m,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $h extends Ji{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ln({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++){let r=this.textures[i],o=r.images?r.images[0]:r.image;if(o.width=t,o.height=e,o.depth=n,r.isData3DTexture!==!0)r.isArrayTexture=o.depth>1}this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Po(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends $h{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class al extends ln{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kh extends ln{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Le{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,f,d,u,_,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,f,d,u,_,x)}set(t,e,n,i,s,r,o,a,l,c,h,f,d,u,_,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=u,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Le().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/br.setFromMatrixColumn(t,0).length(),s=1/br.setFromMatrixColumn(t,1).length(),r=1/br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=r*c,d=r*h,u=o*c,_=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=d+u*l,e[5]=f-_*l,e[9]=-o*a,e[2]=_-f*l,e[6]=u+d*l,e[10]=r*a}else if(t.order==="YXZ"){let f=a*c,d=a*h,u=l*c,_=l*h;e[0]=f+_*o,e[4]=u*o-d,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=d*o-u,e[6]=_+f*o,e[10]=r*a}else if(t.order==="ZXY"){let f=a*c,d=a*h,u=l*c,_=l*h;e[0]=f-_*o,e[4]=-r*h,e[8]=u+d*o,e[1]=d+u*o,e[5]=r*c,e[9]=_-f*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let f=r*c,d=r*h,u=o*c,_=o*h;e[0]=a*c,e[4]=u*l-d,e[8]=f*l+_,e[1]=a*h,e[5]=_*l+f,e[9]=d*l-u,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let f=r*a,d=r*l,u=o*a,_=o*l;e[0]=a*c,e[4]=_-f*h,e[8]=u*h+d,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=d*h+u,e[10]=f-_*h}else if(t.order==="XZY"){let f=r*a,d=r*l,u=o*a,_=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=f*h+_,e[5]=r*c,e[9]=d*h-u,e[2]=u*h-d,e[6]=o*c,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(B_,t,k_)}lookAt(t,e,n){let i=this.elements;if(qn.subVectors(t,e),qn.lengthSq()===0)qn.z=1;if(qn.normalize(),hs.crossVectors(n,qn),hs.lengthSq()===0){if(Math.abs(n.z)===1)qn.x+=0.0001;else qn.z+=0.0001;qn.normalize(),hs.crossVectors(n,qn)}return hs.normalize(),Ca.crossVectors(qn,hs),i[0]=hs.x,i[4]=Ca.x,i[8]=qn.x,i[1]=hs.y,i[5]=Ca.y,i[9]=qn.y,i[2]=hs.z,i[6]=Ca.z,i[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],f=n[9],d=n[13],u=n[2],_=n[6],x=n[10],p=n[14],m=n[3],y=n[7],w=n[11],v=n[15],M=i[0],E=i[4],g=i[8],S=i[12],A=i[1],P=i[5],D=i[9],L=i[13],O=i[2],F=i[6],G=i[10],X=i[14],N=i[3],q=i[7],H=i[11],C=i[15];return s[0]=r*M+o*A+a*O+l*N,s[4]=r*E+o*P+a*F+l*q,s[8]=r*g+o*D+a*G+l*H,s[12]=r*S+o*L+a*X+l*C,s[1]=c*M+h*A+f*O+d*N,s[5]=c*E+h*P+f*F+d*q,s[9]=c*g+h*D+f*G+d*H,s[13]=c*S+h*L+f*X+d*C,s[2]=u*M+_*A+x*O+p*N,s[6]=u*E+_*P+x*F+p*q,s[10]=u*g+_*D+x*G+p*H,s[14]=u*S+_*L+x*X+p*C,s[3]=m*M+y*A+w*O+v*N,s[7]=m*E+y*P+w*F+v*q,s[11]=m*g+y*D+w*G+v*H,s[15]=m*S+y*L+w*X+v*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],f=t[10],d=t[14],u=t[3],_=t[7],x=t[11],p=t[15],m=a*d-l*f,y=o*d-l*h,w=o*f-a*h,v=r*d-l*c,M=r*f-a*c,E=r*h-o*c;return e*(_*m-x*y+p*w)-n*(u*m-x*v+p*M)+i*(u*y-_*v+p*E)-s*(u*w-_*M+x*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],f=t[10],d=t[11],u=t[12],_=t[13],x=t[14],p=t[15],m=e*o-n*r,y=e*a-i*r,w=e*l-s*r,v=n*a-i*o,M=n*l-s*o,E=i*l-s*a,g=c*_-h*u,S=c*x-f*u,A=c*p-d*u,P=h*x-f*_,D=h*p-d*_,L=f*p-d*x,O=m*L-y*D+w*P+v*A-M*S+E*g;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=(o*L-a*D+l*P)*F,t[1]=(i*D-n*L-s*P)*F,t[2]=(_*E-x*M+p*v)*F,t[3]=(f*M-h*E-d*v)*F,t[4]=(a*A-r*L-l*S)*F,t[5]=(e*L-i*A+s*S)*F,t[6]=(x*w-u*E-p*y)*F,t[7]=(c*E-f*w+d*y)*F,t[8]=(r*D-o*A+l*g)*F,t[9]=(n*A-e*D-s*g)*F,t[10]=(u*M-_*w+p*m)*F,t[11]=(h*w-c*M-d*m)*F,t[12]=(o*S-r*P-a*g)*F,t[13]=(e*P-n*S+i*g)*F,t[14]=(_*y-u*v-x*m)*F,t[15]=(c*v-h*y+f*m)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,f=s*l,d=s*c,u=s*h,_=r*c,x=r*h,p=o*h,m=a*l,y=a*c,w=a*h,{x:v,y:M,z:E}=n;return i[0]=(1-(_+p))*v,i[1]=(d+w)*v,i[2]=(u-y)*v,i[3]=0,i[4]=(d-w)*M,i[5]=(1-(f+p))*M,i[6]=(x+m)*M,i[7]=0,i[8]=(u+y)*E,i[9]=(x-m)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=br.set(i[0],i[1],i[2]).length(),o=br.set(i[4],i[5],i[6]).length(),a=br.set(i[8],i[9],i[10]).length();if(s<0)r=-r;pi.copy(this);let l=1/r,c=1/o,h=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,e.setFromRotationMatrix(pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),u,_;if(a)u=s/(r-s),_=r*s/(r-s);else if(o===2000)u=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)u=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),u,_;if(a)u=1/(r-s),_=r/(r-s);else if(o===2000)u=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)u=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=u,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var br=new K,pi=new Le,B_=new K(0,0,0),k_=new K(1,1,1),hs=new K,Ca=new K,qn=new K,Jd=new Le,$d=new $i;class qi{constructor(t=0,e=0,n=0,i=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(f,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ae(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var z_=0,Kd=new K,Tr=new $i,ki=new Le,Pa=new K,go=new K,G_=new K,H_=new $i,Qd=new K(1,0,0),jd=new K(0,1,0),tf=new K(0,0,1),ef={type:"added"},W_={type:"removed"},wr={type:"childadded",child:null},Ac={type:"childremoved",child:null};class cn extends Ji{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();let t=new K,e=new qi,n=new $i,i=new K(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new Jt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Pa.copy(t);else Pa.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ki.lookAt(go,Pa,this.up);else ki.lookAt(Pa,go,this.up);if(this.quaternion.setFromRotationMatrix(ki),i)ki.extractRotation(i.matrixWorld),Tr.setFromRotationMatrix(ki),this.quaternion.premultiply(Tr.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Yt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),wr.child=t,this.dispatchEvent(wr),wr.child=null;else Yt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(W_),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld);return t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,G_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,H_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),u=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(f.length>0)n.skeletons=f;if(d.length>0)n.animations=d;if(u.length>0)n.nodes=u}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}cn.DEFAULT_UP=new K(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ps extends cn{constructor(){super();this.isGroup=!0,this.type="Group"}}var V_={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),p=this._getHandJoint(l,_);if(x!==null)p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius;p.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=0.02,u=0.005;if(l.inputState.pinching&&f>d+u)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&f<=d-u)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(V_)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ps;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Rc(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=qh(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Rc(r,s,t+0.3333333333333333),this.g=Rc(r,s,t),this.b=Rc(r,s,t-0.3333333333333333)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=gp[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Wt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ce.workingToColorSpace(_n.copy(this),t),Math.round(ae(_n.r*255,0,255))*65536+Math.round(ae(_n.g*255,0,255))*256+Math.round(ae(_n.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(_n.copy(this),e);let{r:n,g:i,b:s}=_n,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t="srgb"){ce.workingToColorSpace(_n.copy(this),t);let{r:e,g:n,b:i}=_n;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(mi),t.getHSL(zs),mi.s===0)mi.h=zs.h;if(zs.s===0)zs.h=mi.h;let n=Mo(mi.h,zs.h,e),i=Mo(mi.s,zs.s,e),s=Mo(mi.l,zs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var _n=new Kt;Kt.NAMES=gp;class cl extends cn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var gi=new K,zi=new K,Cc=new K,Gi=new K,Er=new K,Ar=new K,nf=new K,Pc=new K,Ic=new K,Lc=new K,Dc=new Ne,Nc=new Ne,Fc=new Ne;class ii{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){gi.subVectors(i,e),zi.subVectors(n,e),Cc.subVectors(t,e);let r=gi.dot(gi),o=gi.dot(zi),a=gi.dot(Cc),l=zi.dot(zi),c=zi.dot(Cc),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*a-o*c)*f,u=(r*c-o*a)*f;return s.set(1-d-u,u,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Gi)===null)return!1;return Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Gi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Gi.x),a.addScaledVector(r,Gi.y),a.addScaledVector(o,Gi.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return Dc.setScalar(0),Nc.setScalar(0),Fc.setScalar(0),Dc.fromBufferAttribute(t,e),Nc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Dc,s.x),r.addScaledVector(Nc,s.y),r.addScaledVector(Fc,s.z),r}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),zi.subVectors(t,e),gi.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),gi.cross(zi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ii.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;Er.subVectors(i,n),Ar.subVectors(s,n),Pc.subVectors(t,n);let a=Er.dot(Pc),l=Ar.dot(Pc);if(a<=0&&l<=0)return e.copy(n);Ic.subVectors(t,i);let c=Er.dot(Ic),h=Ar.dot(Ic);if(c>=0&&h<=c)return e.copy(i);let f=a*h-c*l;if(f<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(Er,r);Lc.subVectors(t,s);let d=Er.dot(Lc),u=Ar.dot(Lc);if(u>=0&&d<=u)return e.copy(s);let _=d*l-a*u;if(_<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ar,o);let x=c*u-d*h;if(x<=0&&h-c>=0&&d-u>=0)return nf.subVectors(s,i),o=(h-c)/(h-c+(d-u)),e.copy(i).addScaledVector(nf,o);let p=1/(x+_+f);return r=_*p,o=f*p,e.copy(n).addScaledVector(Er,r).addScaledVector(Ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class $s{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,_i);else _i.fromBufferAttribute(s,r);_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Ia.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ia.copy(n.boundingBox)}Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_o),La.subVectors(this.max,_o),Rr.subVectors(t.a,_o),Cr.subVectors(t.b,_o),Pr.subVectors(t.c,_o),us.subVectors(Cr,Rr),ds.subVectors(Pr,Cr),Gs.subVectors(Rr,Pr);let e=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Gs.z,Gs.y,us.z,0,-us.x,ds.z,0,-ds.x,Gs.z,0,-Gs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Gs.y,Gs.x,0];if(!Uc(e,Rr,Cr,Pr,La))return!1;if(e=[1,0,0,0,1,0,0,0,1],!Uc(e,Rr,Cr,Pr,La))return!1;return Da.crossVectors(us,ds),e=[Da.x,Da.y,Da.z],Uc(e,Rr,Cr,Pr,La)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(_i).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Hi=[new K,new K,new K,new K,new K,new K,new K,new K],_i=new K,Ia=new $s,Rr=new K,Cr=new K,Pr=new K,us=new K,ds=new K,Gs=new K,_o=new K,La=new K,Da=new K,Hs=new K;function Uc(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Hs.fromArray(t,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=e.dot(Hs),c=n.dot(Hs),h=i.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ze=new K,Na=new de,X_=0;class Xi extends Ji{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Zh(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mp(t,this.array)}}class hl extends Xi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ul extends Xi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xi extends Xi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var q_=new $s,xo=new K,Oc=new K;class Lo{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else q_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Oc)),this.expandByPoint(xo.copy(t.center).sub(Oc));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Y_=0,ni=new Le,Bc=new cn,Ir=new K,Yn=new $s,vo=new $s,Ti=new K,Fa=new K,Ua=new K;class ys extends Ji{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((__(t))?ul:hl)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xi(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new $s;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Yn.setFromBufferAttribute(s),this.morphTargetsRelative)Fa.addVectors(this.boundingBox.min,Yn.min),Ua.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Ua);else this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Lo;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(vo.setFromBufferAttribute(o),this.morphTargetsRelative)Fa.addVectors(Yn.min,vo.min),Ua.addVectors(Yn.max,vo.max),Yn.expandByPoint(Fa),Yn.expandByPoint(Ua);else Yn.expandByPoint(vo.min),Yn.expandByPoint(vo.max)}Yn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Ti.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ti));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Ti.fromBufferAttribute(o,l),a)Ir.fromBufferAttribute(t,l),Ti.add(Ir);i=Math.max(i,n.distanceToSquared(Ti))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Xi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new K,a[S]=new K;let c=new K,h=new K,f=new K,d=new de,u=new de,_=new de,x=new K,p=new K;function m(S,A,P){l[S]=l[A]=l[P]=1,c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(s,S),u.fromBufferAttribute(s,A),_.fromBufferAttribute(s,P),h.sub(c),f.sub(c),u.sub(d),_.sub(d);let D=1/(u.x*_.y-_.x*u.y);if(!isFinite(D))return;x.copy(h).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(D),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(D),o[S].add(x),o[A].add(x),o[P].add(x),a[S].add(p),a[A].add(p),a[P].add(p)}let y=this.groups;if(y.length===0)y=[{start:0,count:t.count}];for(let S=0,A=y.length;S<A;++S){let P=y[S],{start:D,count:L}=P;for(let O=D,F=Math.min(t.count,D+L);O<F;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new K,v=new K,M=new K,E=new K;function g(S){M.fromBufferAttribute(i,S),E.copy(M);let A=o[S];if(w.copy(A),w.sub(M.multiplyScalar(M.dot(A))).normalize(),w.lengthSq()===0){if(Math.abs(E.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(E,w).normalize()}v.crossVectors(E,A);let D=v.dot(a[S])<0?-1:1;r.setXYZW(S,w.x,w.y,w.z,D)}for(let S=0,A=n.count;S<A;++S)if(l[S])g(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new K,s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,h=new K;if(t)for(let f=0,d=t.count;f<d;f+=3){let u=t.getX(f+0),_=t.getX(f+1),x=t.getX(f+2);i.fromBufferAttribute(e,u),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),o.add(c),a.add(c),l.add(c),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ti.fromBufferAttribute(t,e),Ti.normalize(),t.setXYZ(e,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,f=new l.constructor(a.length*c),d=0,u=0;for(let _=0,x=a.length;_<x;_++){if(o.isInterleavedBufferAttribute)d=a[_]*o.data.stride+o.offset;else d=a[_]*c;for(let p=0;p<c;p++)f[u++]=l[d++]}return new Xi(f,c,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new ys,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let f=l[c],d=t(f,n);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];c.push(d.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var kc=new K,Z_=new K,J_=new Jt;class Ei{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=kc.subVectors(n,e).cross(Z_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(kc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||J_.getNormalMatrix(t),i=this.coplanarPoint(kc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var $_=0;class Ss extends Ji{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Kt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Ei().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new de().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Wi=new K,zc=new K,Oa=new K,Ba=new K;class Qh{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){zc.copy(t).add(e).multiplyScalar(0.5),Oa.copy(e).sub(t).normalize(),Ba.copy(this.origin).sub(zc);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Oa),o=Ba.dot(this.direction),a=-Ba.dot(Oa),l=Ba.lengthSq(),c=Math.abs(1-r*r),h,f,d,u;if(c>0)if(h=r*a-o,f=r*o-a,u=s*c,h>=0)if(f>=-u)if(f<=u){let _=1/c;h*=_,f*=_,d=h*(h+r*f+2*o)+f*(r*h+f+2*a)+l}else f=s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*a)+l;else f=-s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*a)+l;else if(f<=-u)h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+f*(f+2*a)+l;else if(f<=u)h=0,f=Math.min(Math.max(-s,-a),s),d=f*(f+2*a)+l;else h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+f*(f+2*a)+l;else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(zc).addScaledVector(Oa,f);return d}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;if(l>=0)n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l;else n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l;if(c>=0)s=(t.min.y-f.y)*c,r=(t.max.y-f.y)*c;else s=(t.max.y-f.y)*c,r=(t.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-f.z)*h,a=(t.max.z-f.z)*h;else o=(t.max.z-f.z)*h,a=(t.min.z-f.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,f=t.y-r.y,d=t.z-r.z,u=e.x-r.x,_=e.y-r.y,x=e.z-r.z,p=n.x-r.x,m=n.y-r.y,y=n.z-r.z,w=Math.abs(a),v=Math.abs(l),M=Math.abs(c),E,g,S,A,P,D,L,O,F,G,X,N;if(w>=v&&w>=M)if(S=a,D=h,F=u,N=p,a>=0)E=l,g=c,A=f,P=d,L=_,O=x,G=m,X=y;else E=c,g=l,A=d,P=f,L=x,O=_,G=y,X=m;else if(v>=M)if(S=l,D=f,F=_,N=m,l>=0)E=c,g=a,A=d,P=h,L=x,O=u,G=y,X=p;else E=a,g=c,A=h,P=d,L=u,O=x,G=p,X=y;else if(S=c,D=d,F=x,N=y,c>=0)E=a,g=l,A=h,P=f,L=u,O=_,G=p,X=m;else E=l,g=a,A=f,P=h,L=_,O=u,G=m,X=p;if(S===0)return null;let q=E/S,H=g/S,C=1/S,ct=A-q*D,_t=P-H*D,j=L-q*F,tt=O-H*F,dt=G-q*N,wt=X-H*N,yt=dt*tt-wt*j,vt=ct*wt-_t*dt,Xt=j*_t-tt*ct;if(i){if(yt<0||vt<0||Xt<0)return null}else if((yt<0||vt<0||Xt<0)&&(yt>0||vt>0||Xt>0))return null;let Gt=yt+vt+Xt;if(Gt===0)return null;let Nt=C*(yt*D+vt*F+Xt*N);if(Gt>0?Nt<0:Nt>0)return null;return this.at(Nt/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dl extends Ss{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var sf=new Le,Ws=new Qh,ka=new Lo,rf=new K,za=new K,Ga=new K,Ha=new K,Gc=new K,Wa=new K,of=new K,Va=new K;class Zn extends cn{constructor(t=new ys,e=new dl){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Wa.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let c=o[a],h=s[a];if(c===0)continue;if(Gc.fromBufferAttribute(h,t),r)Wa.addScaledVector(Gc,c);else Wa.addScaledVector(Gc.sub(e),c)}e.add(Wa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ka.copy(n.boundingSphere),ka.applyMatrix4(s),Ws.copy(t.ray).recast(t.near),ka.containsPoint(Ws.origin)===!1){if(Ws.intersectSphere(ka,rf)===null)return;if(Ws.origin.distanceToSquared(rf)>(t.far-t.near)**2)return}if(sf.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(sf),n.boundingBox!==null){if(Ws.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Ws)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:f,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let u=0,_=f.length;u<_;u++){let x=f[u],p=r[x.materialIndex],m=Math.max(x.start,d.start),y=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let w=m,v=y;w<v;w+=3){let M=o.getX(w),E=o.getX(w+1),g=o.getX(w+2);if(i=Xa(this,p,t,n,l,c,h,M,E,g),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let u=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=u,p=_;x<p;x+=3){let m=o.getX(x),y=o.getX(x+1),w=o.getX(x+2);if(i=Xa(this,r,t,n,l,c,h,m,y,w),i)i.faceIndex=Math.floor(x/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let u=0,_=f.length;u<_;u++){let x=f[u],p=r[x.materialIndex],m=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let w=m,v=y;w<v;w+=3){let M=w,E=w+1,g=w+2;if(i=Xa(this,p,t,n,l,c,h,M,E,g),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let u=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=u,p=_;x<p;x+=3){let m=x,y=x+1,w=x+2;if(i=Xa(this,r,t,n,l,c,h,m,y,w),i)i.faceIndex=Math.floor(x/3),e.push(i)}}}}function K_(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;Va.copy(a),Va.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Va);if(c<n.near||c>n.far)return null;return{distance:c,point:Va.clone(),object:t}}function Xa(t,e,n,i,s,r,o,a,l,c){t.getVertexPosition(a,za),t.getVertexPosition(l,Ga),t.getVertexPosition(c,Ha);let h=K_(t,e,n,i,za,Ga,Ha,of);if(h){let f=new K;if(ii.getBarycoord(of,za,Ga,Ha,f),s)h.uv=ii.getInterpolatedAttribute(s,a,l,c,f,new de);if(r)h.uv1=ii.getInterpolatedAttribute(r,a,l,c,f,new de);if(o){if(h.normal=ii.getInterpolatedAttribute(o,a,l,c,f,new K),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new K,materialIndex:0};ii.getNormal(za,Ga,Ha,d.normal),h.face=d,h.barycoord=f}return h}class jh extends ln{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,f){super(null,r,o,a,l,c,i,s,h,f);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Vs=new Lo,Q_=new de(0.5,0.5),qa=new K;class Xs{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,s=new Ei,r=new Ei){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],u=s[8],_=s[9],x=s[10],p=s[11],m=s[12],y=s[13],w=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,p-u,v-m).normalize(),i[1].setComponents(l+r,d+c,p+u,v+m).normalize(),i[2].setComponents(l+o,d+h,p+_,v+y).normalize(),i[3].setComponents(l-o,d-h,p-_,v-y).normalize(),n)i[4].setComponents(a,f,x,w).normalize(),i[5].setComponents(l-a,d-f,p-x,v-w).normalize();else if(i[4].setComponents(l-a,d-f,p-x,v-w).normalize(),e===2000)i[5].setComponents(l+a,d+f,p+x,v+w).normalize();else if(e===2001)i[5].setComponents(a,f,x,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=Q_.distanceTo(t.center);return Vs.radius=0.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(qa.x=i.normal.x>0?t.max.x:t.min.x,qa.y=i.normal.y>0?t.max.y:t.min.y,qa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var af=new Le;class fl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(af.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Xs;n[i].setFromProjectionMatrix(af,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Xs;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new fl().copy(this)}}class pl extends ln{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Do extends ln{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ms extends ln{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ml extends Ms{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class gl extends ln{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ki extends ys{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],f=0,d=0;u("z","y","x",-1,-1,n,e,t,r,s,0),u("z","y","x",1,-1,n,e,-t,r,s,1),u("x","z","y",1,1,t,n,e,i,r,2),u("x","z","y",1,-1,t,n,-e,i,r,3),u("x","y","z",1,-1,t,e,n,i,s,4),u("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new xi(l,3)),this.setAttribute("normal",new xi(c,3)),this.setAttribute("uv",new xi(h,2));function u(_,x,p,m,y,w,v,M,E,g,S){let A=w/E,P=v/g,D=w/2,L=v/2,O=M/2,F=E+1,G=g+1,X=0,N=0,q=new K;for(let H=0;H<G;H++){let C=H*P-L;for(let ct=0;ct<F;ct++){let _t=ct*A-D;q[_]=_t*m,q[x]=C*y,q[p]=O,l.push(q.x,q.y,q.z),q[_]=0,q[x]=0,q[p]=M>0?1:-1,c.push(q.x,q.y,q.z),h.push(ct/E),h.push(1-H/g),X+=1}}for(let H=0;H<g;H++)for(let C=0;C<E;C++){let ct=f+C+F*H,_t=f+C+F*(H+1),j=f+(C+1)+F*(H+1),tt=f+(C+1)+F*H;a.push(ct,_t,tt),a.push(_t,j,tt),N+=6}o.addGroup(d,N,S),d+=N,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ks extends ys{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,f=e/a,d=[],u=[],_=[],x=[];for(let p=0;p<c;p++){let m=p*f-r;for(let y=0;y<l;y++){let w=y*h-s;u.push(w,-m,0),_.push(0,0,1),x.push(y/o),x.push(1-p/a)}}for(let p=0;p<a;p++)for(let m=0;m<o;m++){let y=m+l*p,w=m+l*(p+1),v=m+1+l*(p+1),M=m+1+l*p;d.push(y,w,M),d.push(w,v,M)}this.setIndex(d),this.setAttribute("position",new xi(u,3)),this.setAttribute("normal",new xi(_,3)),this.setAttribute("uv",new xi(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.width,t.height,t.widthSegments,t.heightSegments)}}class _l extends Ss{constructor(t){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Qs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(lf(s))if(s.isRenderTargetTexture)Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(lf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function xn(t){let e={};for(let n=0;n<t.length;n++){let i=Qs(t[n]);for(let s in i)e[s]=i[s]}return e}function lf(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function j_(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function tu(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return ce.workingColorSpace}var _p={clone:Qs,merge:xn},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Ss{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=j_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new de().fromArray(i.value);break;case"v3":this.uniforms[n].value=new K().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class eu extends Qi{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class js extends Ss{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nu extends Ss{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class iu extends Ss{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Lr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Ya(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class tr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class su extends tr{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,u=(n-e)/(i-e),_=u*u,x=_*u,p=-f*x+2*f*_-f*u,m=(1+f)*x+(-1.5-2*f)*_+(-0.5+f)*u+1,y=(-1-d)*x+(1.5+d)*_+0.5*u,w=d*x-d*_;for(let v=0;v!==o;++v)s[v]=p*r[c+v]+m*r[l+v]+y*r[a+v]+w*r[h+v];return s}}class ru extends tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let f=0;f!==o;++f)s[f]=r[l+f]*h+r[a+f]*c;return s}}class ou extends tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class au extends tr{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let u=(n-e)/(i-e),_=1-u;for(let x=0;x!==o;++x)s[x]=r[l+x]*_+r[a+x]*u;return s}let f=o*2,d=t-1;for(let u=0;u!==o;++u){let _=r[l+u],x=r[a+u],p=d*f+u*2,m=h[p],y=h[p+1],w=t*f+u*2,v=c[w],M=c[w+1],E=i0(n,e,m,v,i);s[u]=xp(E,_,y,M,x)}return s}}function xp(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function n0(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function i0(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=xp(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=n0(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class oi{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Ya(t.settings))n.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new au(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Ya(this.settings))cf(this.settings.inTangents,t),cf(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Ya(this.settings))hf(this.settings.inTangents,t),hf(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Yt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Yt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Yt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Yt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(v_(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Yt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,f=h-n,d=h+n;for(let u=0;u!==n;++u){let _=e[h+u];if(_!==e[f+u]||_!==e[d+u]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,f=r*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Ya(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function cf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function hf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=2301;class er extends oi{constructor(t,e,n){super(t,e,n)}}er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=2300;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;class lu extends oi{constructor(t,e,n,i){super(t,e,n,i)}}lu.prototype.ValueTypeName="color";class cu extends oi{constructor(t,e,n,i){super(t,e,n,i)}}cu.prototype.ValueTypeName="number";class hu extends tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)$i.slerpFlat(s,0,r,l-o,r,l,a);return s}}class xl extends oi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new hu(this.times,this.values,this.getValueSize(),t)}}xl.prototype.ValueTypeName="quaternion";xl.prototype.InterpolantFactoryMethodSmooth=void 0;class nr extends oi{constructor(t,e,n){super(t,e,n)}}nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=2300;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;class uu extends oi{constructor(t,e,n,i){super(t,e,n,i)}}uu.prototype.ValueTypeName="vector";class du{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],u=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var vp=new du;class fu{constructor(t){if(this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}fu.DEFAULT_MATERIAL_NAME="__DEFAULT";class No extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var Hc=new Le,uf=new K,df=new K;class vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),df.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(df),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Za=new K,Ja=new $i,wi=new K;class yl extends cn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Za,Ja,wi),wi.x===1&&wi.y===1&&wi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Za,Ja,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Za,Ja,wi),wi.x===1&&wi.y===1&&wi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Za,Ja,wi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var fs=new K,ff=new de,pf=new de;class Cn extends yl{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(So*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,ff,pf),e.subVectors(pf,ff)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class yp extends vl{constructor(){super(new Cn(90,1,0.5,500));this.isPointLightShadow=!0}}class Fo extends No{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Sl extends yl{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Sp extends vl{constructor(){super(new Sl(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ml extends No{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Sp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class bl extends No{constructor(t,e){super(t,e);this.isAmbientLight=!0,this.type="AmbientLight"}}var Dr=-90,Nr=1;class Uo extends cn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(Dr,Nr,t,e);i.layers=this.layers,this.add(i);let s=new Cn(Dr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Dr,Nr,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Dr,Nr,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Dr,Nr,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Dr,Nr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(t.isWebGLRenderer===!0)x=t.state.buffers.depth.getReversed();else x=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),x&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,f,d),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class pu extends Cn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var mu="\\[\\]\\.:\\/",s0=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",r0="[^"+mu.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",gu),a0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),h0=new RegExp("^"+o0+a0+l0+c0+"$"),u0=["material","materials","bones","map"];class Mp{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class _e{constructor(t,e,n){this.path=e,this.parsedPath=n||_e.parseTrackName(e),this.node=_e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new _e(t,e,n);else return new _e.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(t){let e=h0.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(u0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=_e.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_e.Composite=Mp;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dT=new Float32Array(1);class bp{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function _u(t,e,n,i){let s=d0(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function d0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188dev"}}));if(typeof window<"u")if(window.__THREE__)Wt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188dev";function Xp(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function f0(t){let e=new WeakMap;function n(a,l){let{array:c,usage:h}=a,f=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=t.HALF_FLOAT;else if(c instanceof Uint16Array)u=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=t.SHORT;else if(c instanceof Uint32Array)u=t.UNSIGNED_INT;else if(c instanceof Int32Array)u=t.INT;else if(c instanceof Int8Array)u=t.BYTE;else if(c instanceof Uint8Array)u=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let{array:h,updateRanges:f}=l;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,h);else{f.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<f.length;u++){let _=f[d],x=f[u];if(x.start<=_.start+_.count+1)_.count=Math.max(_.count,x.start+x.count-_.start);else++d,f[d]=x}f.length=d+1;for(let u=0,_=f.length;u<_;u++){let x=f[u];t.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){if(a.isInterleavedBufferAttribute)a=a.data;return e.get(a)}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;let l=e.get(a);if(l)t.deleteBuffer(l.buffer),e.delete(a)}function o(a,l){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let h=e.get(a);if(!h||h.version<a.version)e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tx=`#ifdef USE_GRADIENTMAP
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
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sx=`uniform bool receiveShadow;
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
#endif
vec3 getIndirectLightRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 reflectVec = normalize( mix( reflect( - viewDir, normal ), normal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], reflectVec );
		}
		#pragma unroll_loop_end
	#endif
	return irradiance * RECIPROCAL_PI;
}
#include <lightprobes_pars_fragment>`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hx=`PhysicalMaterial material;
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
#endif`,ux=`uniform sampler2D dfgLUT;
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
}`,dx=`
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
	vec3 radiance = getIndirectLightRadiance( geometryViewDir, geometryNormal, material.roughness );
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bx=`#if defined( USE_POINTS_UV )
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
#endif`,Tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ax=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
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
#endif`,Px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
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
#endif`,Ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pv=`uniform sampler2D t2D;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform float backgroundBlurriness;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`#include <common>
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
}`,yv=`#if DEPTH_PACKING == 3200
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
}`,Sv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define NORMAL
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
}`,Fv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define STANDARD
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
}`,kv=`#define TOON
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
}`,zv=`#define TOON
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
}`,Gv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:S0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:F0,color_vertex:U0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:k0,displacementmap_vertex:z0,emissivemap_fragment:G0,emissivemap_pars_fragment:H0,colorspace_fragment:W0,colorspace_pars_fragment:V0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rx,envmap_vertex:J0,fog_vertex:$0,fog_pars_vertex:K0,fog_fragment:Q0,fog_pars_fragment:j0,gradientmap_pars_fragment:tx,lightmap_pars_fragment:ex,lights_lambert_fragment:nx,lights_lambert_pars_fragment:ix,lights_pars_begin:sx,lights_toon_fragment:ox,lights_toon_pars_fragment:ax,lights_phong_fragment:lx,lights_phong_pars_fragment:cx,lights_physical_fragment:hx,lights_physical_pars_fragment:ux,lights_fragment_begin:dx,lights_fragment_maps:fx,lights_fragment_end:px,lightprobes_pars_fragment:mx,logdepthbuf_fragment:gx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:xx,logdepthbuf_vertex:vx,map_fragment:yx,map_pars_fragment:Sx,map_particle_fragment:Mx,map_particle_pars_fragment:bx,metalnessmap_fragment:Tx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Ex,morphcolor_vertex:Ax,morphnormal_vertex:Rx,morphtarget_pars_vertex:Cx,morphtarget_vertex:Px,normal_fragment_begin:Ix,normal_fragment_maps:Lx,normal_pars_fragment:Dx,normal_pars_vertex:Nx,normal_vertex:Fx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Ox,clearcoat_normal_fragment_maps:Bx,clearcoat_pars_fragment:kx,iridescence_pars_fragment:zx,opaque_fragment:Gx,packing:Hx,premultiplied_alpha_fragment:Wx,project_vertex:Vx,dithering_fragment:Xx,dithering_pars_fragment:qx,roughnessmap_fragment:Yx,roughnessmap_pars_fragment:Zx,shadowmap_pars_fragment:Jx,shadowmap_pars_vertex:$x,shadowmap_vertex:Kx,shadowmask_pars_fragment:Qx,skinbase_vertex:jx,skinning_pars_vertex:tv,skinning_vertex:ev,skinnormal_vertex:nv,specularmap_fragment:iv,specularmap_pars_fragment:sv,tonemapping_fragment:rv,tonemapping_pars_fragment:ov,transmission_fragment:av,transmission_pars_fragment:lv,uv_pars_fragment:cv,uv_pars_vertex:hv,uv_vertex:uv,worldpos_vertex:dv,background_vert:fv,background_frag:pv,backgroundCube_vert:mv,backgroundCube_frag:gv,cube_vert:_v,cube_frag:xv,depth_vert:vv,depth_frag:yv,distance_vert:Sv,distance_frag:Mv,equirect_vert:bv,equirect_frag:Tv,linedashed_vert:wv,linedashed_frag:Ev,meshbasic_vert:Av,meshbasic_frag:Rv,meshlambert_vert:Cv,meshlambert_frag:Pv,meshmatcap_vert:Iv,meshmatcap_frag:Lv,meshnormal_vert:Dv,meshnormal_frag:Nv,meshphong_vert:Fv,meshphong_frag:Uv,meshphysical_vert:Ov,meshphysical_frag:Bv,meshtoon_vert:kv,meshtoon_frag:zv,points_vert:Gv,points_frag:Hv,shadow_vert:Wv,shadow_frag:Vv,sprite_vert:Xv,sprite_frag:qv},Et={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new de(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Ii={basic:{uniforms:xn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:xn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:xn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:xn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:xn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:xn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:xn([Et.points,Et.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:xn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:xn([Et.common,Et.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:xn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:xn([Et.sprite,Et.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:xn([Et.common,Et.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:xn([Et.lights,Et.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ii.physical={uniforms:xn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Tl={r:0,b:0,g:0},Yv=new Le,qp=new Jt;qp.set(-1,0,0,0,1,0,0,0,1);function Zv(t,e,n,i,s,r){let o=new Kt(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let v=y.backgroundBlurriness>0;w=e.get(w,v)}return w}function _(y){let w=!1,v=u(y);if(v===null)p(o,a);else if(v&&v.isColor)p(v,1),w=!0;let M=t.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function x(y,w){let v=u(w);if(v&&v.isCubeTexture){if(c===void 0)c=new Zn(new Ki(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:Qs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(qp);if(c.material.toneMapped=ce.getTransfer(v.colorSpace)!==we,h!==v||f!==v.version||d!==t.toneMapping)c.material.needsUpdate=!0,h=v,f=v.version,d=t.toneMapping;c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)}else if(v&&v.isTexture){if(l===void 0)l=new Zn(new Ks(2,2),new Qi({name:"BackgroundMaterial",uniforms:Qs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0)v.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(v.matrix),h!==v||f!==v.version||d!==t.toneMapping)l.material.needsUpdate=!0,h=v,f=v.version,d=t.toneMapping;l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)}}function p(y,w){y.getRGB(Tl,tu(t)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,w,r)}function m(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:_,addToRenderList:x,dispose:m}}function Jv(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,L,O,F,G){let X=!1,N=f(D,F,O,L);if(r!==N)r=N,c(r.object);if(X=u(D,F,O,G),X)_(D,F,O,G);if(G!==null)e.update(G,t.ELEMENT_ARRAY_BUFFER);if(X||o){if(o=!1,v(D,L,O,F),G!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(G).buffer)}}function l(){return t.createVertexArray()}function c(D){return t.bindVertexArray(D)}function h(D){return t.deleteVertexArray(D)}function f(D,L,O,F){let G=F.wireframe===!0,X=i[L.id];if(X===void 0)X={},i[L.id]=X;let N=D.isInstancedMesh===!0?D.id:0,q=X[N];if(q===void 0)q={},X[N]=q;let H=q[O.id];if(H===void 0)H={},q[O.id]=H;let C=H[G];if(C===void 0)C=d(l()),H[G]=C;return C}function d(D){let L=[],O=[],F=[];for(let G=0;G<n;G++)L[G]=0,O[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:F,object:D,attributes:{},index:null}}function u(D,L,O,F){let G=r.attributes,X=L.attributes,N=0,q=O.getAttributes();for(let H in q)if(q[H].location>=0){let ct=G[H],_t=X[H];if(_t===void 0){if(H==="instanceMatrix"&&D.instanceMatrix)_t=D.instanceMatrix;if(H==="instanceColor"&&D.instanceColor)_t=D.instanceColor}if(ct===void 0)return!0;if(ct.attribute!==_t)return!0;if(_t&&ct.data!==_t.data)return!0;N++}if(r.attributesNum!==N)return!0;if(r.index!==F)return!0;return!1}function _(D,L,O,F){let G={},X=L.attributes,N=0,q=O.getAttributes();for(let H in q)if(q[H].location>=0){let ct=X[H];if(ct===void 0){if(H==="instanceMatrix"&&D.instanceMatrix)ct=D.instanceMatrix;if(H==="instanceColor"&&D.instanceColor)ct=D.instanceColor}let _t={};if(_t.attribute=ct,ct&&ct.data)_t.data=ct.data;G[H]=_t,N++}r.attributes=G,r.attributesNum=N,r.index=F}function x(){let D=r.newAttributes;for(let L=0,O=D.length;L<O;L++)D[L]=0}function p(D){m(D,0)}function m(D,L){let O=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;if(O[D]=1,F[D]===0)t.enableVertexAttribArray(D),F[D]=1;if(G[D]!==L)t.vertexAttribDivisor(D,L),G[D]=L}function y(){let D=r.newAttributes,L=r.enabledAttributes;for(let O=0,F=L.length;O<F;O++)if(L[O]!==D[O])t.disableVertexAttribArray(O),L[O]=0}function w(D,L,O,F,G,X,N){if(N===!0)t.vertexAttribIPointer(D,L,O,G,X);else t.vertexAttribPointer(D,L,O,F,G,X)}function v(D,L,O,F){x();let G=F.attributes,X=O.getAttributes(),N=L.defaultAttributeValues;for(let q in X){let H=X[q];if(H.location>=0){let C=G[q];if(C===void 0){if(q==="instanceMatrix"&&D.instanceMatrix)C=D.instanceMatrix;if(q==="instanceColor"&&D.instanceColor)C=D.instanceColor}if(C!==void 0){let ct=C.normalized,_t=C.itemSize,j=e.get(C);if(j===void 0)continue;let{buffer:tt,type:dt,bytesPerElement:wt}=j,yt=dt===t.INT||dt===t.UNSIGNED_INT||C.gpuType===eh;if(C.isInterleavedBufferAttribute){let vt=C.data,Xt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Gt=C.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Nt=0;Nt<H.locationSize;Nt++)m(H.location+Nt,vt.meshPerAttribute);if(D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=vt.meshPerAttribute*vt.count}else for(let Nt=0;Nt<H.locationSize;Nt++)p(H.location+Nt);t.bindBuffer(t.ARRAY_BUFFER,tt);for(let Nt=0;Nt<H.locationSize;Nt++)w(H.location+Nt,_t/H.locationSize,dt,ct,Xt*wt,(Gt+_t/H.locationSize*Nt)*wt,yt)}else{if(C.isInstancedBufferAttribute){for(let vt=0;vt<H.locationSize;vt++)m(H.location+vt,C.meshPerAttribute);if(D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=C.meshPerAttribute*C.count}else for(let vt=0;vt<H.locationSize;vt++)p(H.location+vt);t.bindBuffer(t.ARRAY_BUFFER,tt);for(let vt=0;vt<H.locationSize;vt++)w(H.location+vt,_t/H.locationSize,dt,ct,_t*wt,_t/H.locationSize*vt*wt,yt)}}else if(N!==void 0){let ct=N[q];if(ct!==void 0)switch(ct.length){case 2:t.vertexAttrib2fv(H.location,ct);break;case 3:t.vertexAttrib3fv(H.location,ct);break;case 4:t.vertexAttrib4fv(H.location,ct);break;default:t.vertexAttrib1fv(H.location,ct)}}}}y()}function M(){A();for(let D in i){let L=i[D];for(let O in L){let F=L[O];for(let G in F){let X=F[G];for(let N in X)h(X[N].object),delete X[N];delete F[G]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let L=i[D.id];for(let O in L){let F=L[O];for(let G in F){let X=F[G];for(let N in X)h(X[N].object),delete X[N];delete F[G]}}delete i[D.id]}function g(D){for(let L in i){let O=i[L];for(let F in O){let G=O[F];if(G[D.id]===void 0)continue;let X=G[D.id];for(let N in X)h(X[N].object),delete X[N];delete G[D.id]}}}function S(D){for(let L in i){let O=i[L],F=D.isInstancedMesh===!0?D.id:0,G=O[F];if(G===void 0)continue;for(let X in G){let N=G[X];for(let q in N)h(N[q].object),delete N[q];delete G[X]}if(delete O[F],Object.keys(O).length===0)delete i[L]}}function A(){if(P(),o=!0,r===s)return;r=s,c(r.object)}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function $v(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Kv(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){if(g!==Zi&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(g){let S=g===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(g!==vi&&g!==Yi&&!S&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),w=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:M,samples:E}}function Qv(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Ei,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,u){let{clippingPlanes:_,clipIntersection:x,clipShadows:p}=f,m=t.get(f);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let y=r?0:i,w=y*4,v=m.clippingState||null;l.value=v,v=h(_,d,w,u);for(let M=0;M!==w;++M)v[M]=n[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(f,d,u,_){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,_!==!0||p===null){let m=u+x*4,y=d.matrixWorldInverse;if(a.getNormalMatrix(y),p===null||p.length<m)p=new Float32Array(m);for(let w=0,v=u;w!==x;++w,v+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class Al extends ri{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ki(5,5,5),s=new Qi({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:qs});s.uniforms.tEquirect.value=e;let r=new Zn(i,s),o=e.minFilter;if(e.minFilter===gs)e.minFilter=si;return new Uo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}var Tp=256,jv=3,ty=20,Yp=256,Zp=16,ey=3,ny=new K,iy=new Kt;class El{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new Zn(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=ny}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:f,autoClearDepth:d,autoClearStencil:u}=a,_=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)t.background=a.getClearColor(iy);let x=new Uo(n,i,c);if(x.position.copy(o),x.update(a,t),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=u,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Ep(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,Yh(t))}_fromTexture(t,e){if(t.mapping===Eo||t.mapping===Gr)this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wp(t,!1,!1),n=Math.log2(t)-jv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=wp(e,!0,t)}return this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;if(t.mapping===Eo||t.mapping===Gr){if(this._cubemapMaterial===null)this._cubemapMaterial=Ap();e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Ep();e=this._equirectMaterial}e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=sy(),this._integrationMaterial=ry();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Zp);for(let r=0;r<=n;r++){let o=El.lodToRoughness(r,n);if(r>n-ey)s.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(Yp*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=oy();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function wp(t,e,n){return new Al(t,{minFilter:gs,generateMipmaps:e,type:Ci,colorSpace:Bh,depthBuffer:n})}function zo(t,e,n){return new Qi({name:t,uniforms:e,vertexShader:Qt.cube_vert,fragmentShader:n,side:Bn,blending:qs,depthTest:!1,depthWrite:!1})}function sy(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yp}u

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
	`)}function ry(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zp}},`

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
	`)}function oy(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ty}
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
	`)}function Ep(){return zo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ap(){return zo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function ay(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,u=!1){if(d===null||d===void 0)return null;if(u)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ka||u===Qa)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new Al(_.height);return x.fromEquirectangularTexture(t,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,_=u===Ka||u===Qa,x=u===Eo||u===Gr;if(_||x){let p=n.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m){if(i===null)i=new El(t);return p=_?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let y=d.image;if(_&&y&&y.height>0||x&&y&&l(y)){if(i===null)i=new El(t);return p=_?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function a(d,u){if(u===Ka)d.mapping=Eo;else if(u===Qa)d.mapping=Gr;return d}function l(d){let u=0,_=6;for(let x=0;x<_;x++)if(d[x]!==void 0)u++;return u===_}function c(d){let u=d.target;u.removeEventListener("dispose",c);let _=e.get(u);if(_!==void 0)e.delete(u),_.dispose()}function h(d){let u=d.target;u.removeEventListener("dispose",h);let _=n.get(u);if(_!==void 0)n.delete(u),_.dispose()}function f(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function ly(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)yo("WebGLRenderer: "+i+" extension not supported.");return s}}}function cy(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let x=r.get(_);if(x)e.remove(x),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++,x}function h(_){let x=_.attributes;for(let p in x)e.update(x[p],t.ARRAY_BUFFER)}function f(_){let x=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,v=new(p.count>=65535?ul:hl)(Math.ceil(y/3)*6,1),M=v.array;if(x!==null){let g=x.array;m=x.version;for(let S=0,A=0;S<y;S+=3){let P=g[S+0],D=g[S+1],L=g[S+2];M[A++]=P,M[A++]=D,M[A++]=D,M[A++]=L,M[A++]=L,M[A++]=P}}else{m=p.version;for(let g=0,S=0;g<y;g+=3){let A=g+0,P=g+1,D=g+2;M[S++]=A,M[S++]=P,M[S++]=P,M[S++]=D,M[S++]=D,M[S++]=A}}v.version=m;let E=r.get(_);if(E)e.remove(E);r.set(_,v)}function d(_){let x=r.get(_);if(x){let p=_.index;if(p!==null){if(x.version<p.version)f(_)}}else f(_);return r.get(_)}function u(){for(let _ in s){let x=s[_].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function hy(t,e,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){t.drawElements(i,d,r,f*o),n.update(d,i,1)}function c(f,d,u){if(u===0)return;t.drawElementsInstanced(i,d,r,f*o,u),n.update(d,i,u)}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let x=0;for(let p=0;p<u;p++)x+=d[p];n.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uy(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function dy(t,e,n){let i=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let A=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",A)};if(d!==void 0)d.texture.dispose();let u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;if(u===!0)w=1;if(_===!0)w=2;if(x===!0)w=3;let v=a.attributes.position.count*w,M=1;if(v>e.maxTextureSize)M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize;let E=new Float32Array(v*M*4*f),g=new al(E,v,M,f);g.type=Yi,g.needsUpdate=!0;let S=w*4;for(let P=0;P<f;P++){let D=p[P],L=m[P],O=y[P],F=v*M*4*P;for(let G=0;G<D.count;G++){let X=G*S;if(u===!0)s.fromBufferAttribute(D,G),E[F+X+0]=s.x,E[F+X+1]=s.y,E[F+X+2]=s.z,E[F+X+3]=0;if(_===!0)s.fromBufferAttribute(L,G),E[F+X+4]=s.x,E[F+X+5]=s.y,E[F+X+6]=s.z,E[F+X+7]=0;if(x===!0)s.fromBufferAttribute(O,G),E[F+X+8]=s.x,E[F+X+9]=s.y,E[F+X+10]=s.z,E[F+X+11]=O.itemSize===4?s.w:1}}d={count:f,texture:g,size:new de(v,M)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let _=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function fy(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h)e.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let u=c.skeleton;if(r.get(u)!==h)u.update(),r.set(u,h)}return d}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var py={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function my(t,e,n,i,s,r){let o=new ri(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ys;h.setAttribute("position",new xi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xi([0,2,0,0,2,0],2));let f=new eu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Zn(h,f),u=new Sl(-1,1,1,-1,0,1),_=null,x=null,p=!1,m,y=null,w=[],v=!1;this.setSize=function(M,E){if(o.setSize(M,E),a!==null)a.setSize(M,E);if(l!==null)l.setSize(M,E);for(let g=0;g<w.length;g++){let S=w[g];if(S.setSize)S.setSize(M,E)}},this.setEffects=function(M){w=M,v=w.length>0&&w[0].isRenderPass===!0;let{width:E,height:g}=o;if(w.length>0&&a===null)a=new ri(E,g,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new ri(E,g,{type:Ci,depthBuffer:!1,stencilBuffer:!1});let S=s===!0&&w.some((A)=>A.needsDepthTexture===!0);if(S!==(o.depthTexture!==null)){if(S===!0&&c===null){if(c=new Ms(E,g),r===!0)c.format=xs,c.type=Ys}o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S}for(let A=0;A<w.length;A++){let P=w[A];if(P.setSize)P.setSize(E,g);if(S&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(c)}},this.begin=function(M,E){if(p)return!1;if(M.toneMapping===Ri&&w.length===0)return!1;if(y=E,E!==null){let{width:g,height:S}=E;if(o.width!==g||o.height!==S)this.setSize(g,S)}if(v===!1)M.setRenderTarget(o);return m=M.toneMapping,M.toneMapping=Ri,!0},this.hasRenderPass=function(){return v},this.end=function(M,E){M.toneMapping=m,p=!0;let g=o,S=a;for(let A=0;A<w.length;A++){let P=w[A];if(P.enabled===!1)continue;if(P.render(M,S,g,E),P.needsSwap!==!1)g=S,S=S===a?l:a}if(_!==M.outputColorSpace||x!==M.toneMapping){if(_=M.outputColorSpace,x=M.toneMapping,f.defines={},ce.getTransfer(_)===we)f.defines.SRGB_TRANSFER="";let A=py[x];if(A)f.defines[A]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,M.setRenderTarget(y),M.render(d,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();h.dispose(),f.dispose()}}var Jp=new ln,$p=new Ms(1,1),Kp=new ml(1),Qp=new al,jp=new Kh,tm=new pl,Rp=[],Cp=[],Pp=new Float32Array(16),Ip=new Float32Array(9),Lp=new Float32Array(4);function Vr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Rp[s];if(r===void 0)r=new Float32Array(s),Rp[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function je(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function tn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Rl(t,e){let n=Cp[e];if(n===void 0)n=new Int32Array(e),Cp[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function _y(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(je(n,e))return;t.uniform2fv(this.addr,e),tn(n,e)}}function xy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(je(n,e))return;t.uniform3fv(this.addr,e),tn(n,e)}}function vy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(je(n,e))return;t.uniform4fv(this.addr,e),tn(n,e)}}function yy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(je(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(je(n,i))return;Lp.set(i),t.uniformMatrix2fv(this.addr,!1,Lp),tn(n,i)}}function Sy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(je(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(je(n,i))return;Ip.set(i),t.uniformMatrix3fv(this.addr,!1,Ip),tn(n,i)}}function My(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(je(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(je(n,i))return;Pp.set(i),t.uniformMatrix4fv(this.addr,!1,Pp),tn(n,i)}}function by(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Ty(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(je(n,e))return;t.uniform2iv(this.addr,e),tn(n,e)}}function wy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(je(n,e))return;t.uniform3iv(this.addr,e),tn(n,e)}}function Ey(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(je(n,e))return;t.uniform4iv(this.addr,e),tn(n,e)}}function Ay(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Ry(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(je(n,e))return;t.uniform2uiv(this.addr,e),tn(n,e)}}function Cy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(je(n,e))return;t.uniform3uiv(this.addr,e),tn(n,e)}}function Py(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(je(n,e))return;t.uniform4uiv(this.addr,e),tn(n,e)}}function Cl(t){if(t.version===0)t.compareFunction=Hh,t.needsUpdate=!0;return t}function Iy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Cl($p);else r=Jp;n.setTexture2D(e||r,s)}function Ly(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||jp,s)}function Dy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Cl(Kp);else r=tm;n.setTextureCube(e||r,s)}function Ny(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Qp,s)}function Fy(t){switch(t){case 5126:return gy;case 35664:return _y;case 35665:return xy;case 35666:return vy;case 35674:return yy;case 35675:return Sy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return Ty;case 35668:case 35672:return wy;case 35669:case 35673:return Ey;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Uy(t,e){t.uniform1fv(this.addr,e)}function Oy(t,e){let n=Vr(e,this.size,2);t.uniform2fv(this.addr,n)}function By(t,e){let n=Vr(e,this.size,3);t.uniform3fv(this.addr,n)}function ky(t,e){let n=Vr(e,this.size,4);t.uniform4fv(this.addr,n)}function zy(t,e){let n=Vr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Gy(t,e){let n=Vr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Hy(t,e){let n=Vr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Wy(t,e){t.uniform1iv(this.addr,e)}function Vy(t,e){t.uniform2iv(this.addr,e)}function Xy(t,e){t.uniform3iv(this.addr,e)}function qy(t,e){t.uniform4iv(this.addr,e)}function Yy(t,e){t.uniform1uiv(this.addr,e)}function Zy(t,e){t.uniform2uiv(this.addr,e)}function Jy(t,e){t.uniform3uiv(this.addr,e)}function $y(t,e){t.uniform4uiv(this.addr,e)}function Ky(t,e,n){let i=this.cache,s=e.length,r=Rl(n,s);if(!je(i,r))t.uniform1iv(this.addr,r),tn(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=Cl($p);else o=Jp;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function Qy(t,e,n){let i=this.cache,s=e.length,r=Rl(n,s);if(!je(i,r))t.uniform1iv(this.addr,r),tn(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||jp,r[o])}function jy(t,e,n){let i=this.cache,s=e.length,r=Rl(n,s);if(!je(i,r))t.uniform1iv(this.addr,r),tn(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=Cl(Kp);else o=tm;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function tS(t,e,n){let i=this.cache,s=e.length,r=Rl(n,s);if(!je(i,r))t.uniform1iv(this.addr,r),tn(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Qp,r[o])}function eS(t){switch(t){case 5126:return Uy;case 35664:return Oy;case 35665:return By;case 35666:return ky;case 35674:return zy;case 35675:return Gy;case 35676:return Hy;case 5124:case 35670:return Wy;case 35667:case 35671:return Vy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Zy;case 36295:return Jy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return tS}}class em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fy(e.type)}}class nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eS(e.type)}}class im{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var xu=/(\w+)(\])?(\[|\.)?/g;function Dp(t,e){t.seq.push(e),t.map[e.id]=e}function nS(t,e,n){let i=t.name,s=i.length;xu.lastIndex=0;while(!0){let r=xu.exec(i),o=xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Dp(n,c===void 0?new em(a,t,e):new nm(a,t,e));break}else{let f=n.map[a];if(f===void 0)f=new im(a),Dp(n,f);n=f}}}class ko{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);nS(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Np(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var iS=37297,sS=0;function rS(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Fp=new Jt;function oS(t){ce._getMatrix(Fp,ce.workingColorSpace,t);let e=`mat3( ${Fp.elements.map((n)=>n.toFixed(4))} )`;switch(ce.getTransfer(t)){case kh:return[e,"LinearTransferOETF"];case we:return[e,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Up(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+rS(t.getShaderSource(e),a)}else return r}function aS(t,e){let n=oS(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lS={[Zc]:"Linear",[Jc]:"Reinhard",[$c]:"Cineon",[Kc]:"ACESFilmic",[jc]:"AgX",[th]:"Neutral",[Qc]:"Custom"};function cS(t,e){let n=lS[e];if(n===void 0)return Wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var wl=new K;function hS(){ce.getLuminanceCoefficients(wl);let t=wl.x.toFixed(4),e=wl.y.toFixed(4),n=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function uS(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function dS(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function fS(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Bo(t){return t!==""}function Op(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bp(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(t){return t.replace(pS,mS)}function mS(t,e){let n=Qt[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yu(n)}var gS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(t){return t.replace(gS,_S)}function _S(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var xS={[To]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function vS(t){return xS[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yS={[Gr]:"ENVMAP_MODE_REFRACTION"};function SS(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return yS[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var MS={[Xf]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function bS(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return MS[t.combine]||"ENVMAP_BLENDING_NONE"}function TS(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=vS(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=SS(n),f=bS(n),d=uS(n),u=dS(r),_=s.createProgram(),x,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u].filter(Bo).join(`
`),x.length>0)x+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u].filter(Bo).join(`
`),p.length>0)p+=`
`}else x=[zp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),p=[zp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ri?"#define TONE_MAPPING":"",n.toneMapping!==Ri?Qt.tonemapping_pars_fragment:"",n.toneMapping!==Ri?cS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,aS("linearToOutputTexel",n.outputColorSpace),hS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Bo).join(`
`);if(o=yu(o),o=Op(o,n),o=Bp(o,n),a=yu(a),a=Op(a,n),a=Bp(a,n),o=kp(o),a=kp(a),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let y=m+x+o,w=m+p+a,v=Np(s,s.VERTEX_SHADER,y),M=Np(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,v),s.attachShader(_,M),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(P){if(t.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(M)||"",F=D.trim(),G=L.trim(),X=O.trim(),N=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,v,M);else{let H=Up(s,v,"vertex"),C=Up(s,M,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+H+`
`+C)}else if(F!=="")Wt("WebGLProgram: Program Info Log:",F);else if(G===""||X==="")q=!1;if(q)P.diagnostics={runnable:N,programLog:F,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:p}}}s.deleteShader(v),s.deleteShader(M),g=new ko(s,_),S=fS(s,_)}let g;this.getUniforms=function(){if(g===void 0)E(this);return g};let S;this.getAttributes=function(){if(S===void 0)E(this);return S};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(_,iS);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=M,this}var wS=0;class sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new rm(t),e.set(t,n);return n}}class rm{constructor(t){this.id=wS++,this.code=t,this.usedTimes=0}}function ES(t){return t===Zs||t===rl||t===ol}function AS(t,e,n,i,s,r){let o=new ll,a=new sm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function _(g,S,A,P,D,L){let O=P.fog,F=D.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||G,X),q=d[g.type],H=i.precision;if(g.precision!==null){if(H=i.getMaxPrecision(g.precision),H!==g.precision)Wt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead.")}let C=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ct=C!==void 0?C.length:0,_t=0;if(F.morphAttributes.position!==void 0)_t=1;if(F.morphAttributes.normal!==void 0)_t=2;if(F.morphAttributes.color!==void 0)_t=3;let j,tt,dt,wt;if(q){let nt=Ii[q];j=nt.vertexShader,tt=nt.fragmentShader}else{j=g.vertexShader,tt=g.fragmentShader;let nt=a.getVertexShaderStage(g),Tt=a.getFragmentShaderStage(g);a.update(g,nt,Tt),dt=nt.id,wt=Tt.id}let yt=t.getRenderTarget(),vt=t.state.buffers.depth.getReversed(),Xt=D.isInstancedMesh===!0,Gt=D.isBatchedMesh===!0,Nt=!!g.map,$t=!!g.matcap,J=!!N,Rt=J&&N.isPMREMTexture===!0,Ot=!!g.aoMap,It=!!g.lightMap,Y=!!g.bumpMap&&g.wireframe===!1,zt=!!g.normalMap,re=!!g.displacementMap,ye=!!g.emissiveMap,Ht=!!g.metalnessMap,Se=!!g.roughnessMap,B=g.anisotropy>0,Me=g.clearcoat>0,Vt=g.diffuseRoughness>0,me=g.dispersion>0,ut=g.retroreflectivity>0,ie=g.iridescence>0,Ft=g.sheen>0,Bt=g.transmission>0,Be=B&&!!g.anisotropyMap,R=Me&&!!g.clearcoatMap,b=Me&&!!g.clearcoatNormalMap,z=Me&&!!g.clearcoatRoughnessMap,ht=Vt&&!!g.diffuseRoughnessMap,it=ie&&!!g.iridescenceMap,gt=ie&&!!g.iridescenceThicknessMap,xt=Ft&&!!g.sheenColorMap,k=Ft&&!!g.sheenRoughnessMap,et=!!g.specularMap,mt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,I=Bt&&!!g.transmissionMap,Q=Bt&&!!g.thicknessMap,ot=!!g.gradientMap,pt=!!g.alphaMap,bt=g.alphaTest>0,st=!!g.alphaHash,rt=!!g.extensions,at=Ri;if(g.toneMapped){if(yt===null||yt.isXRRenderTarget===!0)at=t.toneMapping}let lt=Rt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ft={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:j,fragmentShader:tt,defines:g.defines,customVertexShaderID:dt,customFragmentShaderID:wt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Gt,batchingColor:Gt&&D._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&D.instanceColor!==null,instancingMorph:Xt&&D.morphTexture!==null,outputColorSpace:yt===null?t.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Nt,matcap:$t,envMap:J,envMapMode:J&&N.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?lt.length-1:null,envMapSize:Rt?lt[0].width:null,aoMap:Ot,lightMap:It,bumpMap:Y,normalMap:zt,displacementMap:re,emissiveMap:ye,normalMapObjectSpace:zt&&g.normalMapType===sp,normalMapTangentSpace:zt&&g.normalMapType===Oh,packedNormalMap:zt&&g.normalMapType===Oh&&ES(g.normalMap.format),metalnessMap:Ht,roughnessMap:Se,anisotropy:B,anisotropyMap:Be,clearcoat:Me,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:Vt,diffuseRoughnessMap:ht,dispersion:me,retroreflection:ut,iridescence:ie,iridescenceMap:it,iridescenceThicknessMap:gt,sheen:Ft,sheenColorMap:xt,sheenRoughnessMap:k,specularMap:et,specularColorMap:mt,specularIntensityMap:Ct,transmission:Bt,transmissionMap:I,thicknessMap:Q,gradientMap:ot,opaque:g.transparent===!1&&g.blending===wo&&g.alphaToCoverage===!1,alphaMap:pt,alphaTest:bt,alphaHash:st,combine:g.combine,mapUv:Nt&&u(g.map.channel),aoMapUv:Ot&&u(g.aoMap.channel),lightMapUv:It&&u(g.lightMap.channel),bumpMapUv:Y&&u(g.bumpMap.channel),normalMapUv:zt&&u(g.normalMap.channel),displacementMapUv:re&&u(g.displacementMap.channel),emissiveMapUv:ye&&u(g.emissiveMap.channel),metalnessMapUv:Ht&&u(g.metalnessMap.channel),roughnessMapUv:Se&&u(g.roughnessMap.channel),anisotropyMapUv:Be&&u(g.anisotropyMap.channel),clearcoatMapUv:R&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:k&&u(g.sheenRoughnessMap.channel),specularMapUv:et&&u(g.specularMap.channel),specularColorMapUv:mt&&u(g.specularColorMap.channel),specularIntensityMapUv:Ct&&u(g.specularIntensityMap.channel),transmissionMapUv:I&&u(g.transmissionMap.channel),thicknessMapUv:Q&&u(g.thicknessMap.channel),alphaMapUv:pt&&u(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(zt||B),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Nt||pt),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&zt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter((nt)=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:at,decodeVideoTexture:Nt&&g.map.isVideoTexture===!0&&ce.getTransfer(g.map.colorSpace)===we,decodeVideoTextureEmissive:ye&&g.emissiveMap.isVideoTexture===!0&&ce.getTransfer(g.emissiveMap.colorSpace)===we,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ai,flipSided:g.side===Bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:rt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&g.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function x(g){let S=[];if(g.shaderID)S.push(g.shaderID);else S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let A in g.defines)S.push(A),S.push(g.defines[A]);if(g.isRawShaderMaterial===!1)p(S,g),m(S,g),S.push(t.outputColorSpace);return S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){if(o.disableAll(),S.instancing)o.enable(0);if(S.instancingColor)o.enable(1);if(S.instancingMorph)o.enable(2);if(S.matcap)o.enable(3);if(S.envMap)o.enable(4);if(S.normalMapObjectSpace)o.enable(5);if(S.normalMapTangentSpace)o.enable(6);if(S.clearcoat)o.enable(7);if(S.iridescence)o.enable(8);if(S.alphaTest)o.enable(9);if(S.vertexColors)o.enable(10);if(S.vertexAlphas)o.enable(11);if(S.vertexUv1s)o.enable(12);if(S.vertexUv2s)o.enable(13);if(S.vertexUv3s)o.enable(14);if(S.vertexTangents)o.enable(15);if(S.anisotropy)o.enable(16);if(S.alphaHash)o.enable(17);if(S.batching)o.enable(18);if(S.dispersion)o.enable(19);if(S.retroreflection)o.enable(24);if(S.diffuseRoughness)o.enable(25);if(S.batchingColor)o.enable(20);if(S.gradientMap)o.enable(21);if(S.packedNormalMap)o.enable(22);if(S.vertexNormals)o.enable(23);if(g.push(o.mask),o.disableAll(),S.fog)o.enable(0);if(S.useFog)o.enable(1);if(S.flatShading)o.enable(2);if(S.logarithmicDepthBuffer)o.enable(3);if(S.reversedDepthBuffer)o.enable(4);if(S.skinning)o.enable(5);if(S.morphTargets)o.enable(6);if(S.morphNormals)o.enable(7);if(S.morphColors)o.enable(8);if(S.premultipliedAlpha)o.enable(9);if(S.shadowMapEnabled)o.enable(10);if(S.doubleSided)o.enable(11);if(S.flipSided)o.enable(12);if(S.useDepthPacking)o.enable(13);if(S.dithering)o.enable(14);if(S.transmission)o.enable(15);if(S.sheen)o.enable(16);if(S.opaque)o.enable(17);if(S.pointsUvs)o.enable(18);if(S.decodeVideoTexture)o.enable(19);if(S.decodeVideoTextureEmissive)o.enable(20);if(S.alphaToCoverage)o.enable(21);if(S.numLightProbeGrids>0)o.enable(22);if(S.hasPositionAttribute)o.enable(23);g.push(o.mask)}function y(g){let S=d[g.type],A;if(S){let P=Ii[S];A=_p.clone(P.uniforms)}else A=g.uniforms;return A}function w(g,S){let A=h.get(S);if(A!==void 0)++A.usedTimes;else A=new TS(t,S,g,s),c.push(A),h.set(S,A);return A}function v(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){a.remove(g)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:E}}function RS(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function CS(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Gp(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Hp(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let u=0;if(d.isInstancedMesh)u+=2;if(d.isSkinnedMesh)u+=1;return u}function a(d,u,_,x,p,m){let y=t[e];if(y===void 0)y={id:d.id,object:d,geometry:u,material:_,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},t[e]=y;else y.id=d.id,y.object=d,y.geometry=u,y.material=_,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=m;return e++,y}function l(d,u,_,x,p,m,y){if(y.reversedDepth===!0)p=-p;let w=a(d,u,_,x,p,m);if(_.transmission>0)i.push(w);else if(_.transparent===!0)s.push(w);else n.push(w)}function c(d,u,_,x,p,m){let y=a(d,u,_,x,p,m);if(_.transmission>0)i.unshift(y);else if(_.transparent===!0)s.unshift(y);else n.unshift(y)}function h(d,u){if(n.length>1)n.sort(d||CS);if(i.length>1)i.sort(u||Gp);if(s.length>1)s.sort(u||Gp)}function f(){for(let d=e,u=t.length;d<u;d++){let _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function PS(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Hp,t.set(i,[o]);else if(s>=r.length)o=new Hp,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function IS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new K,color:new Kt};break;case"SpotLight":n={position:new K,direction:new K,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new K,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new K,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new K,halfWidth:new K,halfHeight:new K};break}return t[e.id]=n,n}}}function LS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var DS=0;function NS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function FS(t){let e=new IS,n=LS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new Le,o=new Le;function a(c){let h=0,f=0,d=0,u=0,_=0,x=0,p=0,m=0,y=0,w=0,v=0,M=0,E=0,g=0,S=0,A=0;c.sort(NS);for(let D=0,L=c.length;D<L;D++){let O=c[D],{color:F,intensity:G,distance:X}=O,N=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===Zs)N=O.shadow.map.texture;else N=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)h+=F.r*G,f+=F.g*G,d+=F.b*G;else if(O.isSunLight){let q=e.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let H=O.shadow,C=n.get(O);C.shadowIntensity=H.intensity,C.shadowBias=H.bias,C.shadowNormalBias=H.normalBias,C.shadowRadius=H.radius,C.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[_]=C,i.sunShadowMap[_]=N;let ct=H.getViewportCount();for(let _t=0;_t<ct;_t++)i.sunShadowMatrix[x+_t]=H.getMatrix(_t),i.sunShadowCascade[x+_t]=H._cascadeData[_t];x+=ct,_++}i.sun[u]=q,u++}else if(O.isDirectionalLight){let q=e.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let H=O.shadow,C=n.get(O);C.shadowIntensity=H.intensity,C.shadowBias=H.bias,C.shadowNormalBias=H.normalBias,C.shadowRadius=H.radius,C.shadowMapSize=H.mapSize,i.directionalShadow[p]=C,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=O.shadow.matrix,M++}i.directional[p]=q,p++}else if(O.isSpotLight){let q=e.get(O);q.position.setFromMatrixPosition(O.matrixWorld),q.color.copy(F).multiplyScalar(G),q.distance=X,q.coneCos=Math.cos(O.angle),q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),q.decay=O.decay,i.spot[y]=q;let H=O.shadow;if(O.map){if(i.spotLightMap[S]=O.map,S++,H.updateMatrices(O),O.castShadow)A++}if(i.spotLightMatrix[y]=H.matrix,O.castShadow){let C=n.get(O);C.shadowIntensity=H.intensity,C.shadowBias=H.bias,C.shadowNormalBias=H.normalBias,C.shadowRadius=H.radius,C.shadowMapSize=H.mapSize,i.spotShadow[y]=C,i.spotShadowMap[y]=N,g++}y++}else if(O.isRectAreaLight){let q=e.get(O);q.color.copy(F).multiplyScalar(G),q.halfWidth.set(O.width*0.5,0,0),q.halfHeight.set(0,O.height*0.5,0),i.rectArea[w]=q,w++}else if(O.isPointLight){let q=e.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity),q.distance=O.distance,q.decay=O.decay,O.castShadow){let H=O.shadow,C=n.get(O);C.shadowIntensity=H.intensity,C.shadowBias=H.bias,C.shadowNormalBias=H.normalBias,C.shadowRadius=H.radius,C.shadowMapSize=H.mapSize,C.shadowCameraNear=H.camera.near,C.shadowCameraFar=H.camera.far,i.pointShadow[m]=C,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=O.shadow.matrix,E++}i.point[m]=q,m++}else if(O.isHemisphereLight){let q=e.get(O);q.skyColor.copy(O.color).multiplyScalar(G),q.groundColor.copy(O.groundColor).multiplyScalar(G),i.hemi[v]=q,v++}}if(w>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2;else i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let P=i.hash;if(P.sunLength!==u||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==w||P.hemiLength!==v||P.numSunShadows!==_||P.numDirectionalShadows!==M||P.numPointShadows!==E||P.numSpotShadows!==g||P.numSpotMaps!==S)i.sun.length=u,i.directional.length=p,i.spot.length=y,i.rectArea.length=w,i.point.length=m,i.hemi.length=v,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,P.sunLength=u,P.directionalLength=p,P.pointLength=m,P.spotLength=y,P.rectAreaLength=w,P.hemiLength=v,P.numSunShadows=_,P.numDirectionalShadows=M,P.numPointShadows=E,P.numSpotShadows=g,P.numSpotMaps=S,i.version=DS++}function l(c,h){let f=0,d=0,u=0,_=0,x=0,p=0,m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isSpotLight){let M=i.spot[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),_++}else if(v.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*0.5,0,0),M.halfHeight.set(0,v.height*0.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Wp(t){let e=new FS(t),n=[],i=[],s=[];function r(f){h.camera=f,n.length=0,i.length=0,s.length=0}function o(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function a(f){i.push(f)}function l(){e.setup(n),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function US(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new Wp(t),e.set(s,[a]);else if(r>=o.length)a=new Wp(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var OS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BS=`uniform sampler2D shadow_pass;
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
}`,kS=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],zS=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Vp=new Le,Oo=new K,vu=new K;function GS(t,e,n){let i=new Xs,s=new de,r=new de,o=new Ne,a=new nu,l=new iu,c={},h=n.maxTextureSize,f={[kr]:Bn,[Bn]:kr,[Ai]:Ai},d=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:OS,fragmentShader:BS}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new ys;_.setAttribute("position",new Xi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new Zn(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let m=this.type;this.render=function(E,g,S){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(E.length===0)return;if(this.type===$a)Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To;let A=t.getRenderTarget(),P=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),L=t.state;if(L.setBlending(qs),L.buffers.depth.getReversed()===!0)L.buffers.color.setClear(0,0,0,0);else L.buffers.color.setClear(1,1,1,1);L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=m!==this.type;if(O)g.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((G)=>G.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,G=E.length;F<G;F++){let X=E[F],N=X.shadow;if(N===void 0){Wt("WebGLShadowMap:",X,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let q=N.getFrameExtents();if(s.multiply(q),r.copy(N.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/q.x),s.x=r.x*q.x,N.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/q.y),s.y=r.y*q.y,N.mapSize.y=r.y}let H=t.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||O===!0){if(N.map!==null){if(N.map.depthTexture!==null)N.map.depthTexture.dispose(),N.map.depthTexture=null;N.map.dispose()}if(this.type===Br){if(X.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new ri(s.x,s.y,{format:Zs,type:Ci,minFilter:si,magFilter:si,generateMipmaps:!1}),N.map.texture.name=X.name+".shadowMap",N.map.depthTexture=new Ms(s.x,s.y,Yi),N.map.depthTexture.name=X.name+".shadowMapDepth",N.map.depthTexture.format=Hr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ms,N.map.depthTexture.magFilter=ms}else{if(X.isPointLight)N.map=new Al(s.x),N.map.depthTexture=new ml(s.x,_s);else N.map=new ri(s.x,s.y),N.map.depthTexture=new Ms(s.x,s.y,_s);if(N.map.depthTexture.name=X.name+".shadowMap",N.map.depthTexture.format=Hr,this.type===To)N.map.depthTexture.compareFunction=H?Gh:zh,N.map.depthTexture.minFilter=si,N.map.depthTexture.magFilter=si;else N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ms,N.map.depthTexture.magFilter=ms}N.camera.updateProjectionMatrix()}if(N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y))N.map.setSize(s.x,s.y);let C=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();if(X.isPointLight!==!0)N.updateMatrices(X,S);let ct=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let _t=0;_t<C;_t++){let j=N.getCamera(_t);if(X.isPointLight){let{camera:tt,matrix:dt}=N,wt=X.distance||tt.far;if(wt!==tt.far)tt.far=wt,tt.updateProjectionMatrix();Oo.setFromMatrixPosition(X.matrixWorld),tt.position.copy(Oo),vu.copy(tt.position),vu.add(kS[_t]),tt.up.copy(zS[_t]),tt.lookAt(vu),tt.updateMatrixWorld(),dt.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Vp.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Vp,tt.coordinateSystem,tt.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)t.setRenderTarget(N.map,_t),t.clear();else{if(_t===0)t.setRenderTarget(N.map),t.clear();let tt=N.getViewport(_t);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),L.viewport(o)}i=N.getFrustum(_t),v(g,S,j,X,ct,this.type)}if(N.isPointLightShadow!==!0&&this.type===Br)y(N,S);N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,t.setRenderTarget(A,P,D)};function y(E,g){let S=e.update(x);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new ri(s.x,s.y,{format:Zs,type:Ci});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(g,null,S,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(g,null,S,u,x,null)}function w(E,g,S,A){let P=null,D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)P=D;else if(P=S.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=P.uuid,O=g.uuid,F=c[L];if(F===void 0)F={},c[L]=F;let G=F[O];if(G===void 0)G=P.clone(),F[O]=G,g.addEventListener("dispose",M);P=G}if(P.visible=g.visible,P.wireframe=g.wireframe,A===Br)P.side=g.shadowSide!==null?g.shadowSide:g.side;else P.side=g.shadowSide!==null?g.shadowSide:f[g.side];if(P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let L=t.properties.get(P);L.light=S}return P}function v(E,g,S,A,P,D){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&D===Br)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let F=e.update(E),G=E.material;if(Array.isArray(G)){let X=F.groups;for(let N=0,q=X.length;N<q;N++){let H=X[N],C=G[H.materialIndex];if(C&&C.visible){let ct=w(E,C,A,D);E.onBeforeShadow(t,E,g,S,F,ct,H),t.renderBufferDirect(S,null,F,ct,E,H),E.onAfterShadow(t,E,g,S,F,ct,H)}}}else if(G.visible){let X=w(E,G,A,D);E.onBeforeShadow(t,E,g,S,F,X,null),t.renderBufferDirect(S,null,F,X,E,null),E.onAfterShadow(t,E,g,S,F,X,null)}}}let O=E.children;for(let F=0,G=O.length;F<G;F++)v(O[F],g,S,A,P,D)}function M(E){E.target.removeEventListener("dispose",M);for(let S in c){let A=c[S],P=E.target.uuid;if(P in A)A[P].dispose(),delete A[P]}}}function HS(t,e){function n(){let I=!1,Q=new Ne,ot=null,pt=new Ne(0,0,0,0);return{setMask:function(bt){if(ot!==bt&&!I)t.colorMask(bt,bt,bt,bt),ot=bt},setLocked:function(bt){I=bt},setClear:function(bt,st,rt,at,lt){if(lt===!0)bt*=at,st*=at,rt*=at;if(Q.set(bt,st,rt,at),pt.equals(Q)===!1)t.clearColor(bt,st,rt,at),pt.copy(Q)},reset:function(){I=!1,ot=null,pt.set(-1,0,0,0)}}}function i(){let I=!1,Q=!1,ot=null,pt=null,bt=null;return{setReversed:function(st){if(Q!==st){let rt=e.get("EXT_clip_control");if(st)rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT);else rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);Q=st;let at=bt;bt=null,this.setClear(at)}},getReversed:function(){return Q},setTest:function(st){if(st)vt(t.DEPTH_TEST);else Xt(t.DEPTH_TEST)},setMask:function(st){if(ot!==st&&!I)t.depthMask(st),ot=st},setFunc:function(st){if(Q)st=fp[st];if(pt!==st){switch(st){case Bf:t.depthFunc(t.NEVER);break;case kf:t.depthFunc(t.ALWAYS);break;case zf:t.depthFunc(t.LESS);break;case Yc:t.depthFunc(t.LEQUAL);break;case Gf:t.depthFunc(t.EQUAL);break;case Hf:t.depthFunc(t.GEQUAL);break;case Wf:t.depthFunc(t.GREATER);break;case Vf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pt=st}},setLocked:function(st){I=st},setClear:function(st){if(bt!==st){if(bt=st,Q)st=1-st;t.clearDepth(st)}},reset:function(){I=!1,ot=null,pt=null,bt=null,Q=!1}}}function s(){let I=!1,Q=null,ot=null,pt=null,bt=null,st=null,rt=null,at=null,lt=null;return{setTest:function(ft){if(!I)if(ft)vt(t.STENCIL_TEST);else Xt(t.STENCIL_TEST)},setMask:function(ft){if(Q!==ft&&!I)t.stencilMask(ft),Q=ft},setFunc:function(ft,nt,Tt){if(ot!==ft||pt!==nt||bt!==Tt)t.stencilFunc(ft,nt,Tt),ot=ft,pt=nt,bt=Tt},setOp:function(ft,nt,Tt){if(st!==ft||rt!==nt||at!==Tt)t.stencilOp(ft,nt,Tt),st=ft,rt=nt,at=Tt},setLocked:function(ft){I=ft},setClear:function(ft){if(lt!==ft)t.clearStencil(ft),lt=ft},reset:function(){I=!1,Q=null,ot=null,pt=null,bt=null,st=null,rt=null,at=null,lt=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,_=[],x=null,p=!1,m=null,y=null,w=null,v=null,M=null,E=null,g=null,S=new Kt(0,0,0),A=0,P=!1,D=null,L=null,O=null,F=null,G=null,X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,H=t.getParameter(t.VERSION);if(H.indexOf("WebGL")!==-1)q=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=q>=1;else if(H.indexOf("OpenGL ES")!==-1)q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=q>=2;let C=null,ct={},_t=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),tt=new Ne().fromArray(_t),dt=new Ne().fromArray(j);function wt(I,Q,ot,pt){let bt=new Uint8Array(4),st=t.createTexture();t.bindTexture(I,st),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let rt=0;rt<ot;rt++)if(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)t.texImage3D(Q,0,t.RGBA,1,1,pt,0,t.RGBA,t.UNSIGNED_BYTE,bt);else t.texImage2D(Q+rt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,bt);return st}let yt={};yt[t.TEXTURE_2D]=wt(t.TEXTURE_2D,t.TEXTURE_2D,1),yt[t.TEXTURE_CUBE_MAP]=wt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[t.TEXTURE_2D_ARRAY]=wt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),yt[t.TEXTURE_3D]=wt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(t.DEPTH_TEST),o.setFunc(Yc),zt(!1),re(Wc),vt(t.CULL_FACE),It(qs);function vt(I){if(h[I]!==!0)t.enable(I),h[I]=!0}function Xt(I){if(h[I]!==!1)t.disable(I),h[I]=!1}function Gt(I,Q){if(I===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===Q&&d[t.READ_FRAMEBUFFER]===Q)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,Q),d[t.DRAW_FRAMEBUFFER]=Q,d[t.READ_FRAMEBUFFER]=Q,!0}if(d[I]===Q)return!1;return t.bindFramebuffer(I,Q),d[I]=Q,!0}function Nt(I){if(I===t.FRAMEBUFFER)I=t.DRAW_FRAMEBUFFER;return d[I]||null}function $t(I,Q){let ot=_,pt=!1;if(I){if(ot=u.get(Q),ot===void 0)ot=[],u.set(Q,ot);let bt=I.textures;if(ot.length!==bt.length||ot[0]!==t.COLOR_ATTACHMENT0){for(let st=0,rt=bt.length;st<rt;st++)ot[st]=t.COLOR_ATTACHMENT0+st;ot.length=bt.length,pt=!0}}else if(ot[0]!==t.BACK)ot[0]=t.BACK,pt=!0;if(pt)t.drawBuffers(ot)}function J(I){if(x!==I)return t.useProgram(I),x=I,!0;return!1}let Rt={[zr]:t.FUNC_ADD,[vf]:t.FUNC_SUBTRACT,[yf]:t.FUNC_REVERSE_SUBTRACT};Rt[Sf]=t.MIN,Rt[Mf]=t.MAX;let Ot={[bf]:t.ZERO,[Tf]:t.ONE,[wf]:t.SRC_COLOR,[Af]:t.SRC_ALPHA,[Df]:t.SRC_ALPHA_SATURATE,[If]:t.DST_COLOR,[Cf]:t.DST_ALPHA,[Ef]:t.ONE_MINUS_SRC_COLOR,[Rf]:t.ONE_MINUS_SRC_ALPHA,[Lf]:t.ONE_MINUS_DST_COLOR,[Pf]:t.ONE_MINUS_DST_ALPHA,[Nf]:t.CONSTANT_COLOR,[Ff]:t.ONE_MINUS_CONSTANT_COLOR,[Uf]:t.CONSTANT_ALPHA,[Of]:t.ONE_MINUS_CONSTANT_ALPHA};function It(I,Q,ot,pt,bt,st,rt,at,lt,ft){if(I===qs){if(p===!0)Xt(t.BLEND),p=!1;return}if(p===!1)vt(t.BLEND),p=!0;if(I!==xf){if(I!==m||ft!==P){if(y!==zr||M!==zr)t.blendEquation(t.FUNC_ADD),y=zr,M=zr;if(ft)switch(I){case wo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vc:t.blendFunc(t.ONE,t.ONE);break;case Xc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case qc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Yt("WebGLState: Invalid blending: ",I);break}else switch(I){case wo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Xc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",I);break}w=null,v=null,E=null,g=null,S.set(0,0,0),A=0,m=I,P=ft}return}if(bt=bt||Q,st=st||ot,rt=rt||pt,Q!==y||bt!==M)t.blendEquationSeparate(Rt[Q],Rt[bt]),y=Q,M=bt;if(ot!==w||pt!==v||st!==E||rt!==g)t.blendFuncSeparate(Ot[ot],Ot[pt],Ot[st],Ot[rt]),w=ot,v=pt,E=st,g=rt;if(at.equals(S)===!1||lt!==A)t.blendColor(at.r,at.g,at.b,lt),S.copy(at),A=lt;m=I,P=!1}function Y(I,Q){I.side===Ai?Xt(t.CULL_FACE):vt(t.CULL_FACE);let ot=I.side===Bn;if(Q)ot=!ot;zt(ot),I.blending===wo&&I.transparent===!1?It(qs):It(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let pt=I.stencilWrite;if(a.setTest(pt),pt)a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);Ht(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(t.SAMPLE_ALPHA_TO_COVERAGE):Xt(t.SAMPLE_ALPHA_TO_COVERAGE)}function zt(I){if(D!==I){if(I)t.frontFace(t.CW);else t.frontFace(t.CCW);D=I}}function re(I){if(I!==gf){if(vt(t.CULL_FACE),I!==L)if(I===Wc)t.cullFace(t.BACK);else if(I===_f)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Xt(t.CULL_FACE);L=I}function ye(I){if(I!==O){if(N)t.lineWidth(I);O=I}}function Ht(I,Q,ot){if(I){if(vt(t.POLYGON_OFFSET_FILL),F!==Q||G!==ot){if(F=Q,G=ot,o.getReversed())Q=-Q,ot=-ot;t.polygonOffset(Q,ot)}}else Xt(t.POLYGON_OFFSET_FILL)}function Se(I){if(I)vt(t.SCISSOR_TEST);else Xt(t.SCISSOR_TEST)}function B(I){if(I===void 0)I=t.TEXTURE0+X-1;if(C!==I)t.activeTexture(I),C=I}function Me(I,Q,ot){if(ot===void 0)if(C===null)ot=t.TEXTURE0+X-1;else ot=C;let pt=ct[ot];if(pt===void 0)pt={type:void 0,texture:void 0},ct[ot]=pt;if(pt.type!==I||pt.texture!==Q){if(C!==ot)t.activeTexture(ot),C=ot;t.bindTexture(I,Q||yt[I]),pt.type=I,pt.texture=Q}}function Vt(){let I=ct[C];if(I!==void 0&&I.type!==void 0)t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function me(){try{t.compressedTexImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function ut(){try{t.compressedTexImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function ie(){try{t.texSubImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function Ft(){try{t.texSubImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function Bt(){try{t.compressedTexSubImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function Be(){try{t.compressedTexSubImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function R(){try{t.texStorage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function b(){try{t.texStorage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function z(){try{t.texImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function ht(){try{t.texImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function it(I){if(f[I]!==void 0)return f[I];else return t.getParameter(I)}function gt(I,Q){if(f[I]!==Q)t.pixelStorei(I,Q),f[I]=Q}function xt(I){if(tt.equals(I)===!1)t.scissor(I.x,I.y,I.z,I.w),tt.copy(I)}function k(I){if(dt.equals(I)===!1)t.viewport(I.x,I.y,I.z,I.w),dt.copy(I)}function et(I,Q){let ot=c.get(Q);if(ot===void 0)ot=new WeakMap,c.set(Q,ot);let pt=ot.get(I);if(pt===void 0)pt=t.getUniformBlockIndex(Q,I.name),t.uniformBlockBinding(Q,pt,pt),ot.set(I,pt)}function mt(I,Q,ot){let bt=c.get(Q).get(I);if(l[bt]!==ot)t.bindBufferBase(t.UNIFORM_BUFFER,bt,ot),l[bt]=ot}function Ct(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},f={},C=null,ct={},d={},l={},u=new WeakMap,_=[],x=null,p=!1,m=null,y=null,w=null,v=null,M=null,E=null,g=null,S=new Kt(0,0,0),A=0,P=!1,D=null,L=null,O=null,F=null,G=null,tt.set(0,0,t.canvas.width,t.canvas.height),dt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Xt,bindFramebuffer:Gt,getBoundFramebuffer:Nt,drawBuffers:$t,useProgram:J,setBlending:It,setMaterial:Y,setFlipSided:zt,setCullFace:re,setLineWidth:ye,setPolygonOffset:Ht,setScissorTest:Se,activeTexture:B,bindTexture:Me,unbindTexture:Vt,compressedTexImage2D:me,compressedTexImage3D:ut,texImage2D:z,texImage3D:ht,pixelStorei:gt,getParameter:it,updateUBOMapping:et,uniformBlockBinding:mt,texStorage2D:R,texStorage3D:b,texSubImage2D:ie,texSubImage3D:Ft,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Be,scissor:xt,viewport:k,reset:Ct}}function WS(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,f=new Set,d,u=new WeakMap,_=new Set,x=new FinalizationRegistry((R)=>_.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function m(R,b){return p?new OffscreenCanvas(R,b):bo("canvas")}function y(R,b,z){let ht=1,it=Be(R);if(it.width>z||it.height>z)ht=z/Math.max(it.width,it.height);if(ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let gt=Math.floor(ht*it.width),xt=Math.floor(ht*it.height);if(d===void 0)d=m(gt,xt);let k=b?m(gt,xt):d;return k.width=gt,k.height=xt,k.getContext("2d").drawImage(R,0,0,gt,xt),Wt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+gt+"x"+xt+")."),k}else{if("data"in R)Wt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+").");return R}return R}function w(R){return R.generateMipmaps}function v(R){t.generateMipmap(R)}function M(R){if(R.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(R,b,z,ht,it,gt=!1){if(R!==null){if(t[R]!==void 0)return t[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;if(ht){if(xt=e.get("EXT_texture_norm16"),!xt)Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let k=b;if(b===t.RED){if(z===t.FLOAT)k=t.R32F;if(z===t.HALF_FLOAT)k=t.R16F;if(z===t.UNSIGNED_BYTE)k=t.R8;if(z===t.UNSIGNED_SHORT&&xt)k=xt.R16_EXT;if(z===t.SHORT&&xt)k=xt.R16_SNORM_EXT}if(b===t.RED_INTEGER){if(z===t.UNSIGNED_BYTE)k=t.R8UI;if(z===t.UNSIGNED_SHORT)k=t.R16UI;if(z===t.UNSIGNED_INT)k=t.R32UI;if(z===t.BYTE)k=t.R8I;if(z===t.SHORT)k=t.R16I;if(z===t.INT)k=t.R32I}if(b===t.RG){if(z===t.FLOAT)k=t.RG32F;if(z===t.HALF_FLOAT)k=t.RG16F;if(z===t.UNSIGNED_BYTE)k=t.RG8;if(z===t.UNSIGNED_SHORT&&xt)k=xt.RG16_EXT;if(z===t.SHORT&&xt)k=xt.RG16_SNORM_EXT}if(b===t.RG_INTEGER){if(z===t.UNSIGNED_BYTE)k=t.RG8UI;if(z===t.UNSIGNED_SHORT)k=t.RG16UI;if(z===t.UNSIGNED_INT)k=t.RG32UI;if(z===t.BYTE)k=t.RG8I;if(z===t.SHORT)k=t.RG16I;if(z===t.INT)k=t.RG32I}if(b===t.RGB_INTEGER){if(z===t.UNSIGNED_BYTE)k=t.RGB8UI;if(z===t.UNSIGNED_SHORT)k=t.RGB16UI;if(z===t.UNSIGNED_INT)k=t.RGB32UI;if(z===t.BYTE)k=t.RGB8I;if(z===t.SHORT)k=t.RGB16I;if(z===t.INT)k=t.RGB32I}if(b===t.RGBA_INTEGER){if(z===t.UNSIGNED_BYTE)k=t.RGBA8UI;if(z===t.UNSIGNED_SHORT)k=t.RGBA16UI;if(z===t.UNSIGNED_INT)k=t.RGBA32UI;if(z===t.BYTE)k=t.RGBA8I;if(z===t.SHORT)k=t.RGBA16I;if(z===t.INT)k=t.RGBA32I}if(b===t.RGB){if(z===t.UNSIGNED_SHORT&&xt)k=xt.RGB16_EXT;if(z===t.SHORT&&xt)k=xt.RGB16_SNORM_EXT;if(z===t.UNSIGNED_INT_5_9_9_9_REV)k=t.RGB9_E5;if(z===t.UNSIGNED_INT_10F_11F_11F_REV)k=t.R11F_G11F_B10F}if(b===t.RGBA){let et=gt?kh:ce.getTransfer(it);if(z===t.FLOAT)k=t.RGBA32F;if(z===t.HALF_FLOAT)k=t.RGBA16F;if(z===t.UNSIGNED_BYTE)k=et===we?t.SRGB8_ALPHA8:t.RGBA8;if(z===t.UNSIGNED_SHORT&&xt)k=xt.RGBA16_EXT;if(z===t.SHORT&&xt)k=xt.RGBA16_SNORM_EXT;if(z===t.UNSIGNED_SHORT_4_4_4_4)k=t.RGBA4;if(z===t.UNSIGNED_SHORT_5_5_5_1)k=t.RGB5_A1}if(k===t.R16F||k===t.R32F||k===t.RG16F||k===t.RG32F||k===t.RGBA16F||k===t.RGBA32F)e.get("EXT_color_buffer_float");return k}function g(R,b){let z;if(R){if(b===null||b===_s||b===Ys)z=t.DEPTH24_STENCIL8;else if(b===Yi)z=t.DEPTH32F_STENCIL8;else if(b===Ro)z=t.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===_s||b===Ys)z=t.DEPTH_COMPONENT24;else if(b===Yi)z=t.DEPTH_COMPONENT32F;else if(b===Ro)z=t.DEPTH_COMPONENT16;return z}function S(R,b){if(w(R)===!0||R.isFramebufferTexture&&R.minFilter!==ms&&R.minFilter!==si)return Math.log2(Math.max(b.width,b.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return b.mipmaps.length;else return 1}function A(R){let b=new WeakRef(R);i.get(R).__ref=b,_.add(b),x.register(R,b,b)}function P(R){let b=i.get(R).__ref;if(b===void 0)return;_.delete(b),x.unregister(b)}function D(R){O(R.target)}function L(R){F(R.target)}function O(R){if(R.removeEventListener("dispose",D),P(R),X(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)f.delete(R)}function F(R){R.removeEventListener("dispose",L),P(R),q(R)}function G(){for(let R of _){let b=R.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)F(b);else O(b)}_.clear(),f.clear()}function X(R){let b=i.get(R);if(b.__webglInit===void 0)return;let z=R.source,ht=u.get(z);if(ht){let it=ht[b.__cacheKey];if(it.usedTimes--,it.usedTimes===0)N(R);if(Object.keys(ht).length===0)u.delete(z)}i.remove(R)}function N(R){let b=i.get(R);t.deleteTexture(b.__webglTexture);let z=R.source,ht=u.get(z);delete ht[b.__cacheKey],o.memory.textures--}function q(R){let b=i.get(R);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R)O(z);if(R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let gt=0;gt<b.__webglFramebuffer[it].length;gt++)t.deleteFramebuffer(b.__webglFramebuffer[it][gt]);else t.deleteFramebuffer(b.__webglFramebuffer[it]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)t.deleteFramebuffer(b.__webglFramebuffer[it]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let it=0;it<b.__webglColorRenderbuffer.length;it++)if(b.__webglColorRenderbuffer[it])t.deleteRenderbuffer(b.__webglColorRenderbuffer[it])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ht=R.textures;for(let it=0,gt=ht.length;it<gt;it++){let xt=i.get(ht[it]);if(xt.__webglTexture)t.deleteTexture(xt.__webglTexture),o.memory.textures--;i.remove(ht[it])}i.remove(R)}let H=0;function C(){H=0}function ct(){return H}function _t(R){H=R}function j(){let R=H;if(R>=s.maxTextures)Wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return H+=1,R}function tt(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function dt(R,b){let z=i.get(R);if(R.isVideoTexture)Ft(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let ht=R.image;if(ht===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{It(z,R,b);return}}else if(R.isExternalTexture)z.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+b)}function wt(R,b){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){It(z,R,b);return}else if(R.isExternalTexture)z.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+b)}function yt(R,b){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){It(z,R,b);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+b)}function vt(R,b){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+b)}let Xt={[Zf]:t.REPEAT,[ja]:t.CLAMP_TO_EDGE,[Jf]:t.MIRRORED_REPEAT},Gt={[ms]:t.NEAREST,[$f]:t.NEAREST_MIPMAP_NEAREST,[Ao]:t.NEAREST_MIPMAP_LINEAR,[si]:t.LINEAR,[tl]:t.LINEAR_MIPMAP_NEAREST,[gs]:t.LINEAR_MIPMAP_LINEAR},Nt={[rp]:t.NEVER,[Hh]:t.ALWAYS,[op]:t.LESS,[zh]:t.LEQUAL,[ap]:t.EQUAL,[Gh]:t.GEQUAL,[lp]:t.GREATER,[cp]:t.NOTEQUAL};function $t(R,b){if(b.type===Yi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===si||b.magFilter===tl||b.magFilter===Ao||b.magFilter===gs||b.minFilter===si||b.minFilter===tl||b.minFilter===Ao||b.minFilter===gs))Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(R,t.TEXTURE_WRAP_S,Xt[b.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Xt[b.wrapT]),R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texParameteri(R,t.TEXTURE_WRAP_R,Xt[b.wrapR]);if(t.texParameteri(R,t.TEXTURE_MAG_FILTER,Gt[b.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Gt[b.minFilter]),b.compareFunction)t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Nt[b.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ms)return;if(b.minFilter!==Ao&&b.minFilter!==gs)return;if(b.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function J(R,b){let z=!1;if(R.__webglInit===void 0)R.__webglInit=!0,b.addEventListener("dispose",D),A(b);let ht=b.source,it=u.get(ht);if(it===void 0)it={},u.set(ht,it);let gt=tt(b);if(gt!==R.__cacheKey){if(it[gt]===void 0)it[gt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,z=!0;it[gt].usedTimes++;let xt=it[R.__cacheKey];if(xt!==void 0){if(it[R.__cacheKey].usedTimes--,xt.usedTimes===0)N(b)}R.__cacheKey=gt,R.__webglTexture=it[gt].texture}return z}function Rt(R,b,z){return Math.floor(Math.floor(R/z)/b)}function Ot(R,b,z,ht){let gt=R.updateRanges;if(gt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,z,ht,b.data);else{gt.sort((Ct,I)=>Ct.start-I.start);let xt=0;for(let Ct=1;Ct<gt.length;Ct++){let I=gt[xt],Q=gt[Ct],ot=I.start+I.count,pt=Rt(Q.start,b.width,4),bt=Rt(I.start,b.width,4);if(Q.start<=ot+1&&pt===bt&&Rt(Q.start+Q.count-1,b.width,4)===pt)I.count=Math.max(I.count,Q.start+Q.count-I.start);else++xt,gt[xt]=Q}gt.length=xt+1;let k=n.getParameter(t.UNPACK_ROW_LENGTH),et=n.getParameter(t.UNPACK_SKIP_PIXELS),mt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let Ct=0,I=gt.length;Ct<I;Ct++){let Q=gt[Ct],ot=Math.floor(Q.start/4),pt=Math.ceil(Q.count/4),bt=ot%b.width,st=Math.floor(ot/b.width),rt=pt,at=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(t.UNPACK_SKIP_ROWS,st),n.texSubImage2D(t.TEXTURE_2D,0,bt,st,rt,1,z,ht,b.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,k),n.pixelStorei(t.UNPACK_SKIP_PIXELS,et),n.pixelStorei(t.UNPACK_SKIP_ROWS,mt)}}function It(R,b,z){let ht=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)ht=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)ht=t.TEXTURE_3D;let it=J(R,b),gt=b.source;n.bindTexture(ht,R.__webglTexture,t.TEXTURE0+z);let xt=i.get(gt);if(gt.version!==xt.__version||it===!0){if(n.activeTexture(t.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=ce.getPrimaries(ce.workingColorSpace),lt=b.colorSpace===Js?null:ce.getPrimaries(b.colorSpace),ft=b.colorSpace===Js||at===lt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let et=y(b.image,!1,s.maxTextureSize);et=Bt(b,et);let mt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),I=E(b.internalFormat,mt,Ct,b.normalized,b.colorSpace,b.isVideoTexture);$t(ht,b);let Q,ot=b.mipmaps,pt=b.isVideoTexture!==!0,bt=xt.__version===void 0||it===!0,st=gt.dataReady,rt=S(b,et);if(b.isDepthTexture){if(I=g(b.format===xs,b.type),bt)if(pt)n.texStorage2D(t.TEXTURE_2D,1,I,et.width,et.height);else n.texImage2D(t.TEXTURE_2D,0,I,et.width,et.height,0,mt,Ct,null)}else if(b.isDataTexture)if(ot.length>0){if(pt&&bt)n.texStorage2D(t.TEXTURE_2D,rt,I,ot[0].width,ot[0].height);for(let at=0,lt=ot.length;at<lt;at++)if(Q=ot[at],pt){if(st)n.texSubImage2D(t.TEXTURE_2D,at,0,0,Q.width,Q.height,mt,Ct,Q.data)}else n.texImage2D(t.TEXTURE_2D,at,I,Q.width,Q.height,0,mt,Ct,Q.data);b.generateMipmaps=!1}else if(pt){if(bt)n.texStorage2D(t.TEXTURE_2D,rt,I,et.width,et.height);if(st)Ot(b,et,mt,Ct)}else n.texImage2D(t.TEXTURE_2D,0,I,et.width,et.height,0,mt,Ct,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(pt&&bt)n.texStorage3D(t.TEXTURE_2D_ARRAY,rt,I,ot[0].width,ot[0].height,et.depth);for(let at=0,lt=ot.length;at<lt;at++)if(Q=ot[at],b.format!==Zi)if(mt!==null)if(pt){if(st)if(b.layerUpdates.size>0){let ft=_u(Q.width,Q.height,b.format,b.type);for(let nt of b.layerUpdates){let Tt=Q.data.subarray(nt*ft/Q.data.BYTES_PER_ELEMENT,(nt+1)*ft/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,at,0,0,nt,Q.width,Q.height,1,mt,Tt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,et.depth,mt,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,at,I,Q.width,Q.height,et.depth,0,Q.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(st)n.texSubImage3D(t.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,et.depth,mt,Ct,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,at,I,Q.width,Q.height,et.depth,0,mt,Ct,Q.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(pt&&bt)n.texStorage2D(t.TEXTURE_2D,rt,I,ot[0].width,ot[0].height);for(let at=0,lt=ot.length;at<lt;at++)if(Q=ot[at],b.format!==Zi)if(mt!==null)if(pt){if(st)n.compressedTexSubImage2D(t.TEXTURE_2D,at,0,0,Q.width,Q.height,mt,Q.data)}else n.compressedTexImage2D(t.TEXTURE_2D,at,I,Q.width,Q.height,0,Q.data);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(st)n.texSubImage2D(t.TEXTURE_2D,at,0,0,Q.width,Q.height,mt,Ct,Q.data)}else n.texImage2D(t.TEXTURE_2D,at,I,Q.width,Q.height,0,mt,Ct,Q.data)}else if(b.isDataArrayTexture)if(pt){if(bt)n.texStorage3D(t.TEXTURE_2D_ARRAY,rt,I,et.width,et.height,et.depth);if(st)if(b.layerUpdates.size>0){let at=_u(et.width,et.height,b.format,b.type);for(let lt of b.layerUpdates){let ft=et.data.subarray(lt*at/et.data.BYTES_PER_ELEMENT,(lt+1)*at/et.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,lt,et.width,et.height,1,mt,Ct,ft)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,Ct,et.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,I,et.width,et.height,et.depth,0,mt,Ct,et.data);else if(b.isData3DTexture)if(pt){if(bt)n.texStorage3D(t.TEXTURE_3D,rt,I,et.width,et.height,et.depth);if(st)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,Ct,et.data)}else n.texImage3D(t.TEXTURE_3D,0,I,et.width,et.height,et.depth,0,mt,Ct,et.data);else if(b.isFramebufferTexture){if(bt)if(pt)n.texStorage2D(t.TEXTURE_2D,rt,I,et.width,et.height);else{let at=et.width,lt=et.height;for(let ft=0;ft<rt;ft++)n.texImage2D(t.TEXTURE_2D,ft,I,at,lt,0,mt,Ct,null),at>>=1,lt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){let at=t.canvas;if(!at.hasAttribute("layoutsubtree"))at.setAttribute("layoutsubtree","true");if(et.parentNode!==at){at.appendChild(et),f.add(b),at.onpaint=(lt)=>{let ft=lt.changedElements;for(let nt of f)if(ft.includes(nt.image))nt.needsUpdate=!0},at.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,et);else{let{RGBA:ft,RGBA:nt,UNSIGNED_BYTE:Tt}=t;t.texElementImage2D(t.TEXTURE_2D,0,ft,nt,Tt,et)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ot.length>0){if(pt&&bt){let at=Be(ot[0]);n.texStorage2D(t.TEXTURE_2D,rt,I,at.width,at.height)}for(let at=0,lt=ot.length;at<lt;at++)if(Q=ot[at],pt){if(st)n.texSubImage2D(t.TEXTURE_2D,at,0,0,mt,Ct,Q)}else n.texImage2D(t.TEXTURE_2D,at,I,mt,Ct,Q);b.generateMipmaps=!1}else if(pt){if(bt){let at=Be(et);n.texStorage2D(t.TEXTURE_2D,rt,I,at.width,at.height)}if(st)n.texSubImage2D(t.TEXTURE_2D,0,0,0,mt,Ct,et)}else n.texImage2D(t.TEXTURE_2D,0,I,mt,Ct,et);if(w(b)&&b.mipmapsAutoUpdate===!0)v(ht);if(xt.__version=gt.version,b.onUpdate)b.onUpdate(b)}R.__version=b.version}function Y(R,b,z){if(b.image.length!==6)return;let ht=J(R,b),it=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+z);let gt=i.get(it);if(it.version!==gt.__version||ht===!0){n.activeTexture(t.TEXTURE0+z);let xt=ce.getPrimaries(ce.workingColorSpace),k=b.colorSpace===Js?null:ce.getPrimaries(b.colorSpace),et=b.colorSpace===Js||xt===k?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,I=[];for(let nt=0;nt<6;nt++){if(!mt&&!Ct)I[nt]=y(b.image[nt],!0,s.maxCubemapSize);else I[nt]=Ct?b.image[nt].image:b.image[nt];I[nt]=Bt(b,I[nt])}let Q=I[0],ot=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),bt=E(b.internalFormat,ot,pt,b.normalized,b.colorSpace),st=b.isVideoTexture!==!0,rt=gt.__version===void 0||ht===!0,at=it.dataReady,lt=S(b,Q);$t(t.TEXTURE_CUBE_MAP,b);let ft;if(b.isDepthTexture){if(bt=g(b.format===xs,b.type),rt)if(st)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,bt,Q.width,Q.height);else for(let nt=0;nt<6;nt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,bt,Q.width,Q.height,0,ot,pt,null)}else if(mt){if(st&&rt)n.texStorage2D(t.TEXTURE_CUBE_MAP,lt,bt,Q.width,Q.height);for(let nt=0;nt<6;nt++){ft=I[nt].mipmaps;for(let Tt=0;Tt<ft.length;Tt++){let oe=ft[Tt];if(b.format!==Zi)if(ot!==null)if(st){if(at)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,oe.width,oe.height,ot,oe.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,bt,oe.width,oe.height,0,oe.data);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(st){if(at)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,oe.width,oe.height,ot,pt,oe.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,bt,oe.width,oe.height,0,ot,pt,oe.data)}}}else{if(ft=b.mipmaps,st&&rt){if(ft.length>0)lt++;let nt=Be(I[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,lt,bt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Ct){if(st){if(at)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,I[nt].width,I[nt].height,ot,pt,I[nt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,bt,I[nt].width,I[nt].height,0,ot,pt,I[nt].data);for(let Tt=0;Tt<ft.length;Tt++){let Zt=ft[Tt].image[nt].image;if(st){if(at)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,Zt.width,Zt.height,ot,pt,Zt.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,bt,Zt.width,Zt.height,0,ot,pt,Zt.data)}}else{if(st){if(at)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ot,pt,I[nt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,bt,ot,pt,I[nt]);for(let Tt=0;Tt<ft.length;Tt++){let oe=ft[Tt];if(st){if(at)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,ot,pt,oe.image[nt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,bt,ot,pt,oe.image[nt])}}}if(w(b)&&b.mipmapsAutoUpdate===!0)v(t.TEXTURE_CUBE_MAP);if(gt.__version=it.version,b.onUpdate)b.onUpdate(b)}R.__version=b.version}function zt(R,b,z,ht,it,gt){let xt=r.convert(z.format,z.colorSpace),k=r.convert(z.type),et=E(z.internalFormat,xt,k,z.normalized,z.colorSpace),mt=i.get(b),Ct=i.get(z);if(Ct.__renderTarget=b,!mt.__hasExternalTextures){let I=Math.max(1,b.width>>gt),Q=Math.max(1,b.height>>gt);if(it===t.TEXTURE_3D||it===t.TEXTURE_2D_ARRAY)n.texImage3D(it,gt,et,I,Q,b.depth,0,xt,k,null);else n.texImage2D(it,gt,et,I,Q,0,xt,k,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,R),ie(b))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ht,it,Ct.__webglTexture,0,ut(b));else if(it===t.TEXTURE_2D||it>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ht,it,Ct.__webglTexture,gt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function re(R,b,z){if(t.bindRenderbuffer(t.RENDERBUFFER,R),b.depthBuffer){let ht=b.depthTexture,it=ht&&ht.isDepthTexture?ht.type:null,gt=g(b.stencilBuffer,it),xt=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(ie(b))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ut(b),gt,b.width,b.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,ut(b),gt,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,gt,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,xt,t.RENDERBUFFER,R)}else{let ht=b.textures;for(let it=0;it<ht.length;it++){let gt=ht[it],xt=r.convert(gt.format,gt.colorSpace),k=r.convert(gt.type),et=E(gt.internalFormat,xt,k,gt.normalized,gt.colorSpace);if(ie(b))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ut(b),et,b.width,b.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,ut(b),et,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,et,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ye(R,b,z){let ht=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(b.depthTexture);it.__renderTarget=b;let gt=ht?b.depthTexture.image[0]:b.depthTexture.image;if(!it.__webglTexture||gt.width!==b.width||gt.height!==b.height)gt.width=b.width,gt.height=b.height,b.depthTexture.needsUpdate=!0;if(ht)vt(b.depthTexture,0);else dt(b.depthTexture,0);let xt=it.__webglTexture,k=ut(b),et=ht?t.TEXTURE_CUBE_MAP_POSITIVE_X+z:t.TEXTURE_2D,mt=b.depthTexture.format===xs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Hr)if(ie(b))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,mt,et,xt,0,k);else t.framebufferTexture2D(t.FRAMEBUFFER,mt,et,xt,0);else if(b.depthTexture.format===xs)if(ie(b))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,mt,et,xt,0,k);else t.framebufferTexture2D(t.FRAMEBUFFER,mt,et,xt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(R){let b=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(ht){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",it)};ht.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=ht}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let ht=0;ht<6;ht++)ye(b.__webglFramebuffer[ht],R,ht);else if(R.texture.mipmaps.length>0)ye(b.__webglFramebuffer[0],R,0);else ye(b.__webglFramebuffer,R,0);else if(z){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=t.createRenderbuffer(),re(b.__webglDepthbuffer[ht],R,!1);else{let it=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[ht];t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,gt)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),re(b.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,gt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Se(R,b,z){let ht=i.get(R);if(b!==void 0)zt(ht.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(z!==void 0)Ht(R)}function B(R){let b=R.texture,z=i.get(R),ht=i.get(b);R.addEventListener("dispose",L),A(R);let it=R.textures,gt=R.isWebGLCubeRenderTarget===!0,xt=it.length>1;if(!xt){if(ht.__webglTexture===void 0)ht.__webglTexture=t.createTexture();ht.__version=b.version,o.memory.textures++}if(gt){z.__webglFramebuffer=[];for(let k=0;k<6;k++)if(b.mipmaps.length>0){z.__webglFramebuffer[k]=[];for(let et=0;et<b.mipmaps.length;et++)z.__webglFramebuffer[k][et]=t.createFramebuffer()}else z.__webglFramebuffer[k]=t.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let k=0;k<b.mipmaps.length;k++)z.__webglFramebuffer[k]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(xt)for(let k=0,et=it.length;k<et;k++){let mt=i.get(it[k]);if(mt.__webglTexture===void 0)mt.__webglTexture=t.createTexture(),o.memory.textures++}if(R.samples>0&&ie(R)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let k=0;k<it.length;k++){let et=it[k];z.__webglColorRenderbuffer[k]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[k]);let mt=r.convert(et.format,et.colorSpace),Ct=r.convert(et.type),I=E(et.internalFormat,mt,Ct,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),Q=ut(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,I,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+k,t.RENDERBUFFER,z.__webglColorRenderbuffer[k])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer)z.__webglDepthRenderbuffer=t.createRenderbuffer(),re(z.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(gt){n.bindTexture(t.TEXTURE_CUBE_MAP,ht.__webglTexture),$t(t.TEXTURE_CUBE_MAP,b);for(let k=0;k<6;k++)if(b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)zt(z.__webglFramebuffer[k][et],R,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+k,et);else zt(z.__webglFramebuffer[k],R,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);if(w(b))v(t.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(xt){for(let k=0,et=it.length;k<et;k++){let mt=it[k],Ct=i.get(mt),I=t.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)I=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(I,Ct.__webglTexture),$t(I,mt),zt(z.__webglFramebuffer,R,mt,t.COLOR_ATTACHMENT0+k,I,0),w(mt))v(I)}n.unbindTexture()}else{let k=t.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)k=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(k,ht.__webglTexture),$t(k,b),b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)zt(z.__webglFramebuffer[et],R,b,t.COLOR_ATTACHMENT0,k,et);else zt(z.__webglFramebuffer,R,b,t.COLOR_ATTACHMENT0,k,0);if(w(b))v(k);else if(b.mipmaps.length>0)t.texParameteri(k,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)Ht(R)}function Me(R){let b=R.textures;for(let z=0,ht=b.length;z<ht;z++){let it=b[z];if(w(it)&&it.mipmapsAutoUpdate===!0){let gt=M(R),xt=i.get(it).__webglTexture;n.bindTexture(gt,xt),v(gt),n.unbindTexture()}}}let Vt=[];function me(R){if(R.samples>0){if(ie(R)===!1){let{textures:b,width:z,height:ht}=R,it=t.COLOR_BUFFER_BIT,gt=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xt=i.get(R),k=b.length>1;if(k)for(let mt=0;mt<b.length;mt++)n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(R.resolveDepthBuffer){if(R.depthBuffer)it|=t.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)it|=t.STENCIL_BUFFER_BIT}if(k){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Ct=i.get(b[mt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ct,0)}if(t.blitFramebuffer(0,0,z,ht,0,0,z,ht,it,t.NEAREST),l===!0){if(Vt.length=0,Vt.push(t.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)Vt.push(gt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Vt)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),k)for(let mt=0;mt<b.length;mt++){n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Ct=i.get(b[mt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.TEXTURE_2D,Ct,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function ie(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ft(R){let b=o.render.frame;if(h.get(R)!==b)h.set(R,b),R.update()}function Bt(R,b){let{colorSpace:z,format:ht,type:it}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return b;if(z!==Bh&&z!==Js)if(ce.getTransfer(z)===we){if(ht!==Zi||it!==vi)Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Yt("WebGLTextures: Unsupported texture color space:",z);return b}function Be(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=j,this.resetTextureUnits=C,this.getTextureUnits=ct,this.setTextureUnits=_t,this.setTexture2D=dt,this.setTexture2DArray=wt,this.setTexture3D=yt,this.setTextureCube=vt,this.rebindTextures=Se,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=ie,this.dispose=G}function VS(t,e){function n(i,s=Js){let r,o=ce.getTransfer(s);if(i===vi)return t.UNSIGNED_BYTE;if(i===nh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return t.UNSIGNED_SHORT_5_5_5_1;if(i===jf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===tp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kf)return t.BYTE;if(i===Qf)return t.SHORT;if(i===Ro)return t.UNSIGNED_SHORT;if(i===eh)return t.INT;if(i===_s)return t.UNSIGNED_INT;if(i===Yi)return t.FLOAT;if(i===Ci)return t.HALF_FLOAT;if(i===ep)return t.ALPHA;if(i===np)return t.RGB;if(i===Zi)return t.RGBA;if(i===Hr)return t.DEPTH_COMPONENT;if(i===xs)return t.DEPTH_STENCIL;if(i===ip)return t.RED;if(i===sh)return t.RED_INTEGER;if(i===Zs)return t.RG;if(i===rh)return t.RG_INTEGER;if(i===oh)return t.RGBA_INTEGER;if(i===el||i===nl||i===il||i===sl)if(o===we)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===lh||i===ch||i===hh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uh||i===dh||i===fh||i===ph||i===mh||i===rl||i===gh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uh||i===dh)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ph)return r.COMPRESSED_R11_EAC;if(i===mh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rl)return r.COMPRESSED_RG11_EAC;if(i===gh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_h||i===xh||i===vh||i===yh||i===Sh||i===Mh||i===bh||i===Th||i===wh||i===Eh||i===Ah||i===Rh||i===Ch||i===Ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_h)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Th)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ah)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ih||i===Lh||i===Dh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ih)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nh||i===Fh||i===ol||i===Uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ys)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var XS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qS=`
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

}`;class om{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new gl(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Qi({vertexShader:XS,fragmentShader:qS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zn(new Ks(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class am extends Ji{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,f=null,d=null,u=null,_=typeof XRWebGLBinding<"u",x=new om,p={},m=e.getContextAttributes(),y=null,w=null,v=[],M=[],E=new de,g=null,S=null,A=new Cn;A.viewport=new Ne;let P=new Cn;P.viewport=new Ne;let D=[A,P],L=new pu,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let tt=v[j];if(tt===void 0)tt=new Io,v[j]=tt;return tt.getTargetRaySpace()},this.getControllerGrip=function(j){let tt=v[j];if(tt===void 0)tt=new Io,v[j]=tt;return tt.getGripSpace()},this.getHand=function(j){let tt=v[j];if(tt===void 0)tt=new Io,v[j]=tt;return tt.getHandSpace()};function G(j){let tt=M.indexOf(j.inputSource);if(tt===-1)return;let dt=v[tt];if(dt!==void 0)dt.update(j.inputSource,j.frame,l||r),dt.dispatchEvent({type:j.type,data:j.inputSource})}function X(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",N);for(let j=0;j<v.length;j++){let tt=M[j];if(tt===null)continue;M[j]=null,v[j].disconnect(tt)}O=null,F=null,x.reset();for(let j in p)delete p[j];if(t.setRenderTarget(y),d=null,f=null,h=null,i=null,w=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(E.width,E.height,!1),S!==null){let j=S.camera;j.fov=S.fov,j.zoom=S.zoom,j.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",X),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0)await e.makeXRCompatible();if(g=t.getPixelRatio(),t.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,dt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ri(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let dt=null,wt=null,yt=null;if(m.depth)yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?xs:Hr,wt=m.stencil?Ys:_s;let vt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(vt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new ri(f.textureWidth,f.textureHeight,{format:Zi,type:vi,depthTexture:new Ms(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),_t.setContext(i),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(j){for(let tt=0;tt<j.removed.length;tt++){let dt=j.removed[tt],wt=M.indexOf(dt);if(wt>=0)M[wt]=null,v[wt].disconnect(dt)}for(let tt=0;tt<j.added.length;tt++){let dt=j.added[tt],wt=M.indexOf(dt);if(wt===-1){for(let vt=0;vt<v.length;vt++)if(vt>=M.length){M.push(dt),wt=vt;break}else if(M[vt]===null){M[vt]=dt,wt=vt;break}if(wt===-1)break}let yt=v[wt];if(yt)yt.connect(dt)}}function q(j,tt){if(tt===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(tt.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:tt,far:dt}=j;if(x.texture!==null){if(x.depthNear>0)tt=x.depthNear;if(x.depthFar>0)dt=x.depthFar}if(L.near=P.near=A.near=tt,L.far=P.far=A.far=dt,O!==L.near||F!==L.far)i.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,F=L.far;L.layers.mask=j.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let wt=j.parent,yt=L.cameras;q(L,wt);for(let vt=0;vt<yt.length;vt++)q(yt[vt],wt);if(L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),S===null&&j.isPerspectiveCamera)S={camera:j,fov:j.fov,zoom:j.zoom};H(j,L,wt)};function H(j,tt,dt){if(dt===null)j.matrix.copy(tt.matrixWorld);else j.matrix.copy(dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(tt.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=Or*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return L},this.getFoveation=function(){if(f===null&&d===null)return;return a},this.setFoveation=function(j){if(a=j,f!==null)f.fixedFoveation=j;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=j},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(j){return p[j]};let C=null;function ct(j,tt){if(c=tt.getViewerPose(l||r),u=tt,c!==null){let dt=c.views;if(d!==null)t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w);let wt=!1;if(dt.length!==L.cameras.length)L.cameras.length=0,wt=!0;for(let Gt=0;Gt<dt.length;Gt++){let Nt=dt[Gt],$t=null;if(d!==null)$t=d.getViewport(Nt);else{let Rt=h.getViewSubImage(f,Nt);if($t=Rt.viewport,Gt===0)t.setRenderTargetTextures(w,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(w)}let J=D[Gt];if(J===void 0)J=new Cn,J.layers.enable(Gt),J.viewport=new Ne,D[Gt]=J;if(J.matrix.fromArray(Nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set($t.x,$t.y,$t.width,$t.height),Gt===0)L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);if(wt===!0)L.cameras.push(J)}let yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Gt=h.getDepthInformation(dt[0]);if(Gt&&Gt.isValid&&Gt.texture)x.init(Gt,i.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Gt=0;Gt<dt.length;Gt++){let Nt=dt[Gt].camera;if(Nt){let $t=p[Nt];if(!$t)$t=new gl,p[Nt]=$t;let J=h.getCameraImage(Nt);$t.sourceTexture=J}}}}for(let dt=0;dt<v.length;dt++){let wt=M[dt],yt=v[dt];if(wt!==null&&yt!==void 0)yt.update(wt,tt,l||r)}if(C)C(j,tt);if(tt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:tt});u=null}let _t=new Xp;_t.setAnimationLoop(ct),this.setAnimationLoop=function(j){C=j},this.dispose=function(){}}}var YS=new Le,lm=new Jt;lm.set(-1,0,0,0,1,0,0,0,1);function ZS(t,e){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,tu(t)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,y,w,v){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),f(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),d(p,m),m.isMeshPhysicalMaterial)u(p,m,v)}else if(m.isMeshMatcapMaterial)r(p,m),_(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),x(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(o(p,m),m.isLineDashedMaterial)a(p,m)}else if(m.isPointsMaterial)l(p,m,y,w);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Bn)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Bn)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let y=e.get(m),{envMap:w,envMapRotation:v}=y;if(w){if(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(YS.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(lm);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function o(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,w){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function f(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function d(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function u(p,m,y){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bn)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,m){if(m.matcap)p.matcap.value=m.matcap}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JS(t,e,n,i){let s={},r={};function o(y,w){let v=w.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,w){let v=s[y.id];if(v===void 0)_(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p);let M=w.program;i.updateUBOMapping(y,M);let E=e.render.frame;if(r[y.id]!==E)c(y),r[y.id]=E}function l(y){let w=t.createBuffer(),{__size:v,usage:M}=y;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,v,M),t.bindBuffer(t.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],{uniforms:v,__cache:M}=y;t.bindBuffer(t.UNIFORM_BUFFER,w);for(let E=0,g=v.length;E<g;E++){let S=v[E];if(Array.isArray(S))for(let A=0,P=S.length;A<P;A++)h(S[A],E,A,M);else h(S,E,0,M)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(y,w,v,M){if(d(y,w,v,M)===!0){let{__offset:E,value:g}=y;if(Array.isArray(g)){let S=0;for(let A=0;A<g.length;A++){let P=g[A],D=x(P,!0);f(P,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,y.__data)}}function f(y,w,v){if(typeof y==="number"||typeof y==="boolean")w[v]=y;else if(y.isMatrix3)w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0;else if(ArrayBuffer.isView(y))w.set(y.subarray(0,w.length-v),v);else y.toArray(w,v)}function d(y,w,v,M){let E=y.value,g=w+"_"+v;if(Array.isArray(E)){if(M[g]===void 0)M[g]=[];let S=M[g],A=!1;for(let P=0;P<E.length;P++)if(u(E[P],S,P)===!0)A=!0;return A}return u(E,M,g)}function u(y,w,v){if(w[v]===void 0){if(typeof y==="number"||typeof y==="boolean")w[v]=y;else if(ArrayBuffer.isView(y))w[v]=y.slice();else w[v]=y.clone();return!0}else{let M=w[v];if(typeof y==="number"||typeof y==="boolean"){if(M!==y)return w[v]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(M.equals(y)===!1)return M.copy(y),!0}return!1}function _(y){let w=y.uniforms,v=0,M=16;for(let g=0,S=w.length;g<S;g++){let A=Array.isArray(w[g])?w[g]:[w[g]];for(let P=0,D=A.length;P<D;P++){let L=A[P],O=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(w[g])||Array.isArray(L.value),G=v;for(let N=0,q=O.length;N<q;N++){let H=O[N],C=x(H,F),ct=v%M,_t=ct%C.boundary,j=ct+_t;if(v+=_t,j!==0&&M-j<C.storage)v+=M-j;if(N===0)G=v;v+=C.storage}let X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((v-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let E=v%M;if(E>0)v+=M-E;return y.__size=v,y.__cache={},this}function x(y,w){let v={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")v.boundary=4,v.storage=4;else if(y.isVector2)v.boundary=8,v.storage=8;else if(y.isVector3||y.isColor)v.boundary=16,v.storage=12;else if(y.isVector4)v.boundary=16,v.storage=16;else if(y.isMatrix3)v.boundary=16,v.storage=48;else if(y.isMatrix4)v.boundary=16,v.storage=64;else if(y.isTexture)Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))v.boundary=16,v.storage=y.byteLength;else Wt("WebGLRenderer: Unsupported uniform value type.",y);if(w===!0)v.boundary=16,v.storage=Math.ceil(v.storage/16)*16;return v}function p(y){let w=y.target;w.removeEventListener("dispose",p),t.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)t.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var $S=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function KS(){if(Pi===null)Pi=new jh($S,16,16,Zs,Ci),Pi.name="DFG_LUT",Pi.minFilter=si,Pi.magFilter=si,Pi.wrapS=ja,Pi.wrapT=ja,Pi.generateMipmaps=!1,Pi.needsUpdate=!0;return Pi}class Su{constructor(t={}){let{canvas:e=hp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=vi}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let _=d,x=new Set([oh,rh,sh]),p=new Set([vi,_s,Ro,Ys,nh,ih]),m=new Uint32Array(4),y=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,M=null,E=[],g=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,D=null,L=null,O=null,F=null;this._outputColorSpace=Co;let G=0,X=0,N=null,q=-1,H=null,C=new Ne,ct=new Ne,_t=null,j=new Kt(0),tt=0,{width:dt,height:wt}=e,yt=1,vt=null,Xt=null,Gt=new Ne(0,0,dt,wt),Nt=new Ne(0,0,dt,wt),$t=!1,J=new Xs,Rt=new fl,Ot=!1,It=!1,Y=new Le,zt=new K,re=new Ne,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function Se(){return N===null?yt:1}let B=n;function Me(T,U){return e.getContext(T,U)}let Vt,me,ut,ie,Ft,Bt,Be,R,b,z,ht,it,gt,xt,k,et,mt,Ct,I,Q,ot,pt,bt;try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${mf}`);if(e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),B===null){if(B=Me("webgl2",T),B===null)if(Me("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(T){throw e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Yt("WebGLRenderer: "+T.message),T}function st(){if(Vt=new ly(B),Vt.init(),ot=new VS(B,Vt),me=new Kv(B,Vt,t,ot),ut=new HS(B,Vt),me.reversedDepthBuffer&&f)ut.buffers.depth.setReversed(!0);L=B.createFramebuffer(),O=B.createFramebuffer(),F=B.createFramebuffer(),ie=new uy(B),Ft=new RS,Bt=new WS(B,Vt,ut,Ft,me,ot,ie),Be=new ay(A),R=new f0(B),pt=new Jv(B,R),b=new cy(B,R,ie,pt),z=new fy(B,b,R,pt,ie),Ct=new dy(B,me,Bt),k=new Qv(Ft),ht=new AS(A,Be,Vt,me,pt,k),it=new ZS(A,Ft),gt=new PS,xt=new US(Vt),mt=new Zv(A,Be,ut,z,u,a),et=new GS(A,z,me),bt=new JS(B,ie,me,ut),I=new $v(B,Vt,ie),Q=new hy(B,Vt,ie),ie.programs=ht.programs,A.capabilities=me,A.extensions=Vt,A.properties=Ft,A.renderLists=gt,A.shadowMap=et,A.state=ut,A.info=ie}if(_!==vi)S=new my(_,e.width,e.height,o,i,s);let rt=new am(A,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Vt.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=Vt.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(T){if(T===void 0)return;yt=T,this.setSize(dt,wt,!1)},this.getSize=function(T){return T.set(dt,wt)},this.setSize=function(T,U,Z=!0){if(rt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(dt=T,wt=U,e.width=Math.floor(T*yt),e.height=Math.floor(U*yt),Z===!0)e.style.width=T+"px",e.style.height=U+"px";if(S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(dt*yt,wt*yt).floor()},this.setDrawingBufferSize=function(T,U,Z){dt=T,wt=U,yt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(U*Z),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(_===vi){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(Gt)},this.setViewport=function(T,U,Z,W){if(T.isVector4)Gt.set(T.x,T.y,T.z,T.w);else Gt.set(T,U,Z,W);ut.viewport(C.copy(Gt).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(Nt)},this.setScissor=function(T,U,Z,W){if(T.isVector4)Nt.set(T.x,T.y,T.z,T.w);else Nt.set(T,U,Z,W);ut.scissor(ct.copy(Nt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(T){ut.setScissorTest($t=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){Xt=T},this.getClearColor=function(T){return T.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,Z=!0){let W=0;if(T){let V=!1;if(N!==null){let St=N.texture.format;V=x.has(St)}if(V){let St=N.texture.type,Lt=p.has(St),Mt=mt.getClearColor(),At=mt.getClearAlpha(),{r:kt,g:qt,b:le}=Mt;if(Lt)m[0]=kt,m[1]=qt,m[2]=le,m[3]=At,B.clearBufferuiv(B.COLOR,0,m);else y[0]=kt,y[1]=qt,y[2]=le,y[3]=At,B.clearBufferiv(B.COLOR,0,y)}else W|=B.COLOR_BUFFER_BIT}if(U)W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Z)W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),mt.dispose(),gt.dispose(),xt.dispose(),Bt.dispose(),Ft.dispose(),Be.dispose(),z.dispose(),b.dispose(),pt.dispose(),bt.dispose(),ht.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Pe),rt.removeEventListener("sessionend",be),he.stop()};function at(T){T.preventDefault(),Xh("WebGLRenderer: Context Lost."),P=!0}function lt(){Xh("WebGLRenderer: Context Restored."),P=!1;let T=ie.autoReset,U=et.enabled,Z=et.autoUpdate,W=et.needsUpdate,V=et.type;st(),ie.autoReset=T,et.enabled=U,et.autoUpdate=Z,et.needsUpdate=W,et.type=V}function ft(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let U=T.target;U.removeEventListener("dispose",nt),Tt(U)}function Tt(T){oe(T),Ft.remove(T)}function oe(T){let U=Ft.get(T).programs;if(U!==void 0){if(U.forEach(function(Z){ht.releaseProgram(Z)}),T.isShaderMaterial)ht.releaseShaderCache(T)}}this.renderBufferDirect=function(T,U,Z,W,V,St){if(U===null)U=ye;let Lt=V.isMesh&&V.matrixWorld.determinantAffine()<0,Mt=Ve(T,U,Z,W,V);ut.setMaterial(W,Lt);let At=Z.index,kt=1;if(W.wireframe===!0){if(At=b.getWireframeAttribute(Z),At===void 0)return;kt=2}let qt=Z.drawRange,le=Z.attributes.position,Ut=qt.start*kt,se=(qt.start+qt.count)*kt;if(St!==null)Ut=Math.max(Ut,St.start*kt),se=Math.min(se,(St.start+St.count)*kt);if(At!==null)Ut=Math.max(Ut,0),se=Math.min(se,At.count);else if(le!==void 0&&le!==null)Ut=Math.max(Ut,0),se=Math.min(se,le.count);let ze=se-Ut;if(ze<0||ze===1/0)return;pt.setup(V,W,Mt,Z,At);let Re,Te=I;if(At!==null)Re=R.get(At),Te=Q,Te.setIndex(Re);if(V.isMesh)if(W.wireframe===!0)ut.setLineWidth(W.wireframeLinewidth*Se()),Te.setMode(B.LINES);else Te.setMode(B.TRIANGLES);else if(V.isLine){let pn=W.linewidth;if(pn===void 0)pn=1;if(ut.setLineWidth(pn*Se()),V.isLineSegments)Te.setMode(B.LINES);else if(V.isLineLoop)Te.setMode(B.LINE_LOOP);else Te.setMode(B.LINE_STRIP)}else if(V.isPoints)Te.setMode(B.POINTS);else if(V.isSprite)Te.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(!Vt.get("WEBGL_multi_draw")){let{_multiDrawStarts:pn,_multiDrawCounts:Dt,_multiDrawCount:Rn}=V,pe=At?R.get(At).bytesPerElement:1,Bs=Ft.get(W).currentProgram.getUniforms();for(let mn=0;mn<Rn;mn++)Bs.setValue(B,"_gl_DrawID",mn),Te.render(pn[mn]/pe,Dt[mn])}else Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Te.renderInstances(Ut,ze,V.count);else if(Z.isInstancedBufferGeometry){let pn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dt=Math.min(Z.instanceCount,pn);Te.renderInstances(Ut,ze,Dt)}else Te.render(Ut,ze)};function Zt(T,U,Z,W){if(D!==null&&T.isNodeMaterial)D.setObject(W,T);if(Ot===!0)k.setState(T,Z,!1);if(T.transparent===!0&&T.side===Ai&&T.forceSinglePass===!1)T.side=Bn,T.needsUpdate=!0,ke(T,U,W),T.side=kr,T.needsUpdate=!0,ke(T,U,W),T.side=Ai;else ke(T,U,W)}this.compile=function(T,U,Z=null){if(Z===null)Z=T;if(D!==null)D.renderStart(T,U,Z);if(M=xt.get(Z),M.init(U),g.push(M),Z.traverseVisible(function(V){if(V.isLight&&V.layers.test(U.layers)){if(M.pushLight(V),V.castShadow)M.pushShadow(V)}}),T!==Z)T.traverseVisible(function(V){if(V.isLight&&V.layers.test(U.layers)){if(M.pushLight(V),V.castShadow)M.pushShadow(V)}});if(M.setupLights(),D!==null)D.updateLights(M.state.lightsArray);if(It=this.localClippingEnabled,Ot=k.init(this.clippingPlanes,It),Ot===!0)k.setGlobalState(this.clippingPlanes,U);if(D!==null)et.render(M.state.shadowsArray,Z,U);let W=new Set;if(T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let St=V.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){let Mt=St[Lt];Zt(Mt,Z,U,V),W.add(Mt)}else Zt(St,Z,U,V),W.add(St)}),M=g.pop(),D!==null)D.renderEnd();return W},this.compileAsync=function(T,U,Z=null){let W=this.compile(T,U,Z);return new Promise((V)=>{function St(){if(W.forEach(function(Lt){let At=Ft.get(Lt).currentProgram;if(At===void 0||At.isReady())W.delete(Lt)}),W.size===0){V(T);return}setTimeout(St,10)}if(Vt.get("KHR_parallel_shader_compile")!==null)St();else setTimeout(St,10)})};let Ce=null;function sn(T){if(Ce)Ce(T)}function Pe(){he.stop()}function be(){he.start()}let he=new Xp;if(he.setAnimationLoop(sn),typeof self<"u")he.setContext(self);this.setAnimationLoop=function(T){Ce=T,rt.setAnimationLoop(T),T===null?he.stop():he.start()},rt.addEventListener("sessionstart",Pe),rt.addEventListener("sessionend",be),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(D!==null)D.renderStart(T,U);let Z=rt.enabled===!0&&rt.isPresenting===!0,W=S!==null&&(N===null||Z)&&S.begin(A,N);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(rt.enabled===!0&&rt.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(rt.cameraAutoUpdate===!0)rt.updateCamera(U);U=rt.getCamera()}if(T.isScene===!0)T.onBeforeRender(A,T,U,N);if(M=xt.get(T,g.length),M.init(U),M.state.textureUnits=Bt.getTextureUnits(),g.push(M),Y.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera)Rt.setFromArrayCamera(U);else J.setFromProjectionMatrix(Y,Vh,U.reversedDepth);if(It=this.localClippingEnabled,Ot=k.init(this.clippingPlanes,It),v=gt.get(T,E.length),v.init(),E.push(v),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Lt=A.xr.getDepthSensingMesh();if(Lt!==null)En(Lt,U,-1/0,A.sortObjects)}if(En(T,U,0,A.sortObjects),v.finish(),D!==null)D.updateLights(M.state.lightsArray);if(A.sortObjects===!0)v.sort(vt,Xt);if(Ht=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ht)mt.addToRenderList(v,T);if(this.info.autoReset===!0)this.info.reset();if(Ot===!0)k.beginShadows();let V=M.state.shadowsArray;if(et.render(V,T,U),Ot===!0)k.endShadows();if((W&&S.hasRenderPass())===!1){let Lt=v.opaque,Mt=v.transmissive;if(M.setupLights(),U.isArrayCamera){let At=U.cameras;if(Mt.length>0)for(let kt=0,qt=At.length;kt<qt;kt++){let le=At[kt];fn(Lt,Mt,T,le)}if(Ht)mt.render(T);for(let kt=0,qt=At.length;kt<qt;kt++){let le=At[kt];Ae(v,T,le,le.viewport)}}else{if(Mt.length>0)fn(Lt,Mt,T,U);if(Ht)mt.render(T);Ae(v,T,U)}}if(N!==null&&X===0)Bt.updateMultisampleRenderTarget(N),Bt.updateRenderTargetMipmap(N);if(W)S.end(A);if(T.isScene===!0)T.onAfterRender(A,T,U);if(pt.resetDefaultState(),q=-1,H=null,g.pop(),g.length>0){if(M=g[g.length-1],Bt.setTextureUnits(M.state.textureUnits),Ot===!0)k.setGlobalState(A.clippingPlanes,M.state.camera)}else M=null;if(E.pop(),E.length>0)v=E[E.length-1];else v=null;if(D!==null)D.renderEnd()};function En(T,U,Z,W){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(U)}else if(T.isLight){if(M.pushLight(T),T.castShadow)M.pushShadow(T)}else if(T.isSprite){let Lt=U.isArrayCamera?Rt:J;if(!T.frustumCulled||T.intersectsFrustum(Lt)){if(W)re.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Y);let Mt=z.update(T),At=T.material;if(At.visible)v.push(T,Mt,At,Z,re.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=U.isArrayCamera?Rt:J;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let Mt=z.update(T),At=T.material;if(W){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();re.copy(T.boundingSphere.center)}else{if(Mt.boundingSphere===null)Mt.computeBoundingSphere();re.copy(Mt.boundingSphere.center)}re.applyMatrix4(T.matrixWorld).applyMatrix4(Y)}if(Array.isArray(At)){let kt=Mt.groups;for(let qt=0,le=kt.length;qt<le;qt++){let Ut=kt[qt],se=At[Ut.materialIndex];if(se&&se.visible)v.push(T,Mt,se,Z,re.z,Ut,U)}}else if(At.visible)v.push(T,Mt,At,Z,re.z,null,U)}}}let St=T.children;for(let Lt=0,Mt=St.length;Lt<Mt;Lt++)En(St[Lt],U,Z,W)}function Ae(T,U,Z,W){let{opaque:V,transmissive:St,transparent:Lt}=T;if(M.setupLightsView(Z),Ot===!0)k.setGlobalState(A.clippingPlanes,Z);if(W)ut.viewport(C.copy(W));if(V.length>0)An(V,U,Z);if(St.length>0)An(St,U,Z);if(Lt.length>0)An(Lt,U,Z);ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function fn(T,U,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Ut=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new ri(1,1,{generateMipmaps:!0,type:Ut?Ci:vi,minFilter:gs,samples:Math.max(4,me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let St=M.state.transmissionRenderTarget[W.id],Lt=W.viewport||C;St.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),At=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();if(A.setRenderTarget(St),A.getClearColor(j),tt=A.getClearAlpha(),tt<1)A.setClearColor(16777215,0.5);if(A.clear(),Ht)mt.render(Z);let qt=A.toneMapping;A.toneMapping=Ri;let le=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(M.setupLightsView(W),Ot===!0)k.setGlobalState(A.clippingPlanes,W);if(An(T,Z,W),Bt.updateMultisampleRenderTarget(St),Bt.updateRenderTargetMipmap(St),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let se=0,ze=U.length;se<ze;se++){let Re=U[se],{object:Te,geometry:pn,material:Dt,group:Rn}=Re;if(Dt.side===Ai&&Te.layers.test(W.layers)){let pe=Dt.side;Dt.side=Bn,Dt.needsUpdate=!0,qe(Te,Z,W,pn,Dt,Rn),Dt.side=pe,Dt.needsUpdate=!0,Ut=!0}}if(Ut===!0)Bt.updateMultisampleRenderTarget(St),Bt.updateRenderTargetMipmap(St)}if(A.setRenderTarget(Mt,At,kt),A.setClearColor(j,tt),le!==void 0)W.viewport=le;A.toneMapping=qt}function An(T,U,Z){let W=U.isScene===!0?U.overrideMaterial:null;for(let V=0,St=T.length;V<St;V++){let Lt=T[V],{object:Mt,geometry:At,group:kt}=Lt,qt=Lt.material;if(qt.allowOverride===!0&&W!==null)qt=W;if(Mt.layers.test(Z.layers))qe(Mt,U,Z,At,qt,kt)}}function qe(T,U,Z,W,V,St){if(D!==null&&V.isNodeMaterial)D.setObject(T,V);if(T.onBeforeRender(A,U,Z,W,V,St),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,U,Z,W,T,St),V.transparent===!0&&V.side===Ai&&V.forceSinglePass===!1)V.side=Bn,V.needsUpdate=!0,A.renderBufferDirect(Z,U,W,V,T,St),V.side=kr,V.needsUpdate=!0,A.renderBufferDirect(Z,U,W,V,T,St),V.side=Ai;else A.renderBufferDirect(Z,U,W,V,T,St);T.onAfterRender(A,U,Z,W,V,St)}function Ye(T){let U=0;for(let Z of T)if(Z.texture!==null)U++;return U}function ke(T,U,Z){if(U.isScene!==!0)U=ye;let W=Ft.get(T),V=M.state.lights,St=M.state.shadowsArray,Lt=V.state.version,Mt=ht.getParameters(T,V.state,St,U,Z,M.state.lightProbeGridArray),At=ht.getProgramCacheKey(Mt),kt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(W.envMap=Be.get(T.envMap||W.environment,qt),W.envMapRotation=W.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,kt===void 0)T.addEventListener("dispose",nt),kt=new Map,W.programs=kt,W.programVariants=new Map;let le=kt.get(At);if(le!==void 0){if(W.currentProgram===le&&W.lightsStateVersion===Lt)return Ke(T,Mt),le}else{if(Mt.uniforms=ht.getUniforms(T),D!==null&&T.isNodeMaterial)D.build(T,Z,Mt);T.onBeforeCompile(Mt,A),le=ht.acquireProgram(Mt,At),kt.set(At,le),W.uniforms=Mt.uniforms}let Ut=W.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)Ut.clippingPlanes=k.uniform;if(Ke(T,Mt),W.needsLights=po(T),W.lightsStateVersion=Lt,W.needsLights)Ut.ambientLightColor.value=V.state.ambient,Ut.sunLights.value=V.state.sun,Ut.sunLightShadows.value=V.state.sunShadow,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.sunShadowMatrix.value=V.state.sunShadowMatrix,Ut.sunShadowCascade.value=V.state.sunShadowCascade,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix;return W.numLightProbeGrids=Ye(M.state.lightProbeGridArray),W.currentProgram=le,W.uniformsList=null,le}function Bi(T,U,Z,W,V){let St=Ft.get(T),Lt=St.currentProgram.id+","+W+","+V,Mt=St.programVariants.get(Lt);if(Mt===void 0)Mt=ke(T,U,Z),St.programVariants.set(Lt,Mt);else St.currentProgram=Mt,St.uniformsList=null,St.outputColorSpace=W,St.toneMapping=V;return Mt}function Os(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=ko.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Ke(T,U){let Z=Ft.get(T);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Ve(T,U,Z,W,V){if(U.isScene!==!0)U=ye;Bt.resetTextureUnits();let St=U.fog,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,Mt=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ce.workingColorSpace,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,kt=Be.get(W.envMap||Lt,At),qt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,le=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!Z.morphAttributes.position,se=!!Z.morphAttributes.normal,ze=!!Z.morphAttributes.color,Re=Ri;if(W.toneMapped){if(N===null||N.isXRRenderTarget===!0)Re=A.toneMapping}let Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pn=Te!==void 0?Te.length:0,Dt=Ft.get(W),Rn=M.state.lights;if(Ot===!0){if(It===!0||T!==H){let Ie=T===H&&W.id===q;k.setState(W,T,Ie)}}let pe=!1,Bs=!1;if(W.version===Dt.__version){if(Dt.needsLights&&Dt.lightsStateVersion!==Rn.state.version)pe=!0;else if(V.isBatchedMesh&&Dt.batching===!1)pe=!0;else if(!V.isBatchedMesh&&Dt.batching===!0)pe=!0;else if(V.isBatchedMesh&&Dt.batchingColor===!0&&V._colorsTexture===null)pe=!0;else if(V.isBatchedMesh&&Dt.batchingColor===!1&&V._colorsTexture!==null)pe=!0;else if(V.isInstancedMesh&&Dt.instancing===!1)pe=!0;else if(!V.isInstancedMesh&&Dt.instancing===!0)pe=!0;else if(V.isSkinnedMesh&&Dt.skinning===!1)pe=!0;else if(!V.isSkinnedMesh&&Dt.skinning===!0)pe=!0;else if(V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null)pe=!0;else if(V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null)pe=!0;else if(V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null)pe=!0;else if(V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null)pe=!0;else if(Dt.envMap!==kt)pe=!0;else if(W.fog===!0&&Dt.fog!==St)pe=!0;else if(Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==k.numPlanes||Dt.numIntersection!==k.numIntersection))pe=!0;else if(Dt.vertexAlphas!==qt)pe=!0;else if(Dt.vertexTangents!==le)pe=!0;else if(Dt.morphTargets!==Ut)pe=!0;else if(Dt.morphNormals!==se)pe=!0;else if(Dt.morphColors!==ze)pe=!0;else if(Dt.morphTargetsCount!==pn)pe=!0;else if(Dt.numLightProbeGrids!==Ye(M.state.lightProbeGridArray))pe=!0;else if(Dt.outputColorSpace!==Mt||Dt.toneMapping!==Re)Bs=!0}else pe=!0,Dt.__version=W.version;let mn=Dt.currentProgram;if(pe===!0||Bs===!0){if(mn=Bs===!0?Bi(W,U,V,Mt,Re):ke(W,U,V),D&&W.isNodeMaterial)D.onUpdateProgram(W,mn,Dt)}let Ra=!1,cs=!1,ks=!1,fe=mn.getUniforms(),rn=Dt.uniforms;if(ut.useProgram(mn.program))Ra=!0,cs=!0,ks=!0;if(W.id!==q)q=W.id,cs=!0;if(Ra||H!==T){if(ut.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();fe.setValue(B,"projectionMatrix",T.projectionMatrix),fe.setValue(B,"viewMatrix",T.matrixWorldInverse);let Qe=fe.map.cameraPosition;if(Qe!==void 0)Qe.setValue(B,zt.setFromMatrixPosition(T.matrixWorld));if(me.logarithmicDepthBuffer)fe.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)fe.setValue(B,"isOrthographic",T.isOrthographicCamera===!0);if(H!==T)H=T,cs=!0,ks=!0}if(Dt.needsLights){if(Rn.state.sunShadowMap.length>0)fe.setValue(B,"sunShadowMap",Rn.state.sunShadowMap,Bt);if(Rn.state.directionalShadowMap.length>0)fe.setValue(B,"directionalShadowMap",Rn.state.directionalShadowMap,Bt);if(Rn.state.spotShadowMap.length>0)fe.setValue(B,"spotShadowMap",Rn.state.spotShadowMap,Bt);if(Rn.state.pointShadowMap.length>0)fe.setValue(B,"pointShadowMap",Rn.state.pointShadowMap,Bt)}if(V.isSkinnedMesh){fe.setOptional(B,V,"bindMatrix"),fe.setOptional(B,V,"bindMatrixInverse");let Ie=V.skeleton;if(Ie){if(Ie.boneTexture===null)Ie.computeBoneTexture();fe.setValue(B,"boneTexture",Ie.boneTexture,Bt)}}if(V.isBatchedMesh){if(fe.setOptional(B,V,"batchingTexture"),fe.setValue(B,"batchingTexture",V._matricesTexture,Bt),fe.setOptional(B,V,"batchingIdTexture"),fe.setValue(B,"batchingIdTexture",V._indirectTexture,Bt),fe.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null)fe.setValue(B,"batchingColorTexture",V._colorsTexture,Bt)}let fi=Z.morphAttributes;if(fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)Ct.update(V,Z,mn);if(cs||Dt.receiveShadow!==V.receiveShadow)Dt.receiveShadow=V.receiveShadow,fe.setValue(B,"receiveShadow",V.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null)rn.envMapIntensity.value=U.environmentIntensity;if(rn.dfgLUT!==void 0)rn.dfgLUT.value=KS();if(cs){if(fe.setValue(B,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights)ei(rn,ks);if(St&&W.fog===!0)it.refreshFogUniforms(rn,St);if(it.refreshMaterialUniforms(rn,W,yt,wt,M.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ie=w,Qe=0;for(let bi of M.state.lightProbeGridArray){if(bi.texture===null)continue;Ie.textures[Qe]=bi.texture,Ie.min[Qe]=bi.boundingBox.min,Ie.max[Qe]=bi.boundingBox.max,Ie.resolution[Qe]=bi.resolution,Ie.intensity[Qe]=bi.intensity,Qe++}for(let bi in Ie)Ie[bi].length=Qe;rn.probesSH.value=Ie.textures,rn.probesMin.value=Ie.min,rn.probesMax.value=Ie.max,rn.probesResolution.value=Ie.resolution,rn.probesIntensity.value=Ie.intensity}ko.upload(B,Os(Dt),rn,Bt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)ko.upload(B,Os(Dt),rn,Bt),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)fe.setValue(B,"center",V.center);if(fe.setValue(B,"modelViewMatrix",V.modelViewMatrix),fe.setValue(B,"normalMatrix",V.normalMatrix),fe.setValue(B,"modelMatrix",V.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let Qe=0,bi=Ie.length;Qe<bi;Qe++){let Wd=Ie[Qe];bt.update(Wd,mn),bt.bind(Wd,mn)}}return mn}function ei(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function po(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,U,Z){let W=Ft.get(T);if(W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Ft.get(T.texture).__webglTexture=U,Ft.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let Z=Ft.get(T);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Z=0){N=T,G=U,X=Z;let W=null,V=!1,St=!1;if(T){let Mt=Ft.get(T);if(Mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(B.FRAMEBUFFER,Mt.__webglFramebuffer),C.copy(T.viewport),ct.copy(T.scissor),_t=T.scissorTest,ut.viewport(C),ut.scissor(ct),ut.setScissorTest(_t),q=-1;return}else if(Mt.__webglFramebuffer===void 0)Bt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Bt.rebindTextures(T,Ft.get(T.texture).__webglTexture,Ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(Mt.__boundDepthTexture!==qt){if(qt!==null&&Ft.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(T)}}let At=T.texture;if(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)St=!0;let kt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(kt[U]))W=kt[U][Z];else W=kt[U];V=!0}else if(T.samples>0&&Bt.useMultisampledRTT(T)===!1)W=Ft.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(kt))W=kt[Z];else W=kt;C.copy(T.viewport),ct.copy(T.scissor),_t=T.scissorTest}else C.copy(Gt).multiplyScalar(yt).floor(),ct.copy(Nt).multiplyScalar(yt).floor(),_t=$t;if(Z!==0)W=L;if(ut.bindFramebuffer(B.FRAMEBUFFER,W))ut.drawBuffers(T,W);if(ut.viewport(C),ut.scissor(ct),ut.setScissorTest(_t),V){let Mt=Ft.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,Z)}else if(St){let Mt=U;for(let At=0;At<T.textures.length;At++){let kt=Ft.get(T.textures[At]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,kt.__webglTexture,Z,Mt)}}else if(T!==null&&Z!==0){let Mt=Ft.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,Z)}q=-1};function mo(T){let U=Ft.get(T);if(U.__readFormat!==T.format||U.__readType!==T.type)U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=me.textureFormatReadable(T.format),U.__typeReadable=me.textureTypeReadable(T.type);return U}if(this.readRenderTargetPixels=function(T,U,Z,W,V,St,Lt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0)At=At[Lt];if(Array.isArray(At))At=At[0];if(At){let kt=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,At);try{let qt=T.textures[Mt],{format:le,type:Ut}=qt;if(T.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let se=mo(qt);if(se.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=T.width-W&&(Z>=0&&Z<=T.height-V))B.readPixels(U,Z,W,V,ot.convert(le),ot.convert(Ut),St)}finally{ut.bindFramebuffer(B.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,U,Z,W,V,St,Lt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0)At=At[Lt];if(Array.isArray(At))At=At[0];if(At)if(U>=0&&U<=T.width-W&&(Z>=0&&Z<=T.height-V)){let kt=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,At);let qt=T.textures[Mt],{format:le,type:Ut}=qt;if(T.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let se=mo(qt);if(se.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.bufferData(B.PIXEL_PACK_BUFFER,St.byteLength,B.STREAM_READ),B.readPixels(U,Z,W,V,ot.convert(le),ot.convert(Ut),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(B.READ_FRAMEBUFFER,kt);let Re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await dp(B,Re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,St),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ze),B.deleteSync(Re),St}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,Z=0){let W=Math.pow(2,-Z),V=Math.floor(T.image.width*W),St=Math.floor(T.image.height*W),Lt=U!==null?U.x:0,Mt=U!==null?U.y:0;Bt.setTexture2D(T,0),ut.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Lt,Mt,V,St),ut.unbindTexture()},this.copyTextureToTexture=function(T,U,Z=null,W=null,V=0,St=0){let Lt,Mt,At,kt,qt,le,Ut,se,ze,Re=T.isCompressedTexture?T.mipmaps[St]:T.image;if(Z!==null)Lt=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,qt=Z.min.y,le=Z.isBox3?Z.min.z:0;else{let fe=Math.pow(2,-V);if(Lt=Math.floor(T.width*fe),Mt=Math.floor(T.height*fe),T.isDataArrayTexture)At=Re.depth;else if(T.isData3DTexture)At=Math.floor(Re.depth*fe);else At=1;kt=0,qt=0,le=0}if(W!==null)Ut=W.x,se=W.y,ze=W.z;else Ut=0,se=0,ze=0;let Te=ot.convert(U.format),pn=ot.convert(U.type),Dt;if(U.isData3DTexture)Bt.setTexture3D(U,0),Dt=B.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)Bt.setTexture2DArray(U,0),Dt=B.TEXTURE_2D_ARRAY;else Bt.setTexture2D(U,0),Dt=B.TEXTURE_2D;ut.activeTexture(B.TEXTURE0),ut.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let Rn=ut.getParameter(B.UNPACK_ROW_LENGTH),pe=ut.getParameter(B.UNPACK_IMAGE_HEIGHT),Bs=ut.getParameter(B.UNPACK_SKIP_PIXELS),mn=ut.getParameter(B.UNPACK_SKIP_ROWS),Ra=ut.getParameter(B.UNPACK_SKIP_IMAGES);ut.pixelStorei(B.UNPACK_ROW_LENGTH,Re.width),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re.height),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),ut.pixelStorei(B.UNPACK_SKIP_ROWS,qt),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,le);let cs=T.isDataArrayTexture||T.isData3DTexture,ks=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let fe=Ft.get(T),rn=Ft.get(U),fi=Ft.get(fe.__renderTarget),Ie=Ft.get(rn.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,fi.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Qe=0;Qe<At;Qe++){if(cs)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(T).__webglTexture,V,le+Qe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(U).__webglTexture,St,ze+Qe);B.blitFramebuffer(kt,qt,kt+Lt,qt+Mt,Ut,se,Ut+Lt,se+Mt,B.DEPTH_BUFFER_BIT,B.NEAREST)}ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ft.has(T)){let fe=Ft.get(T),rn=Ft.get(U);ut.bindFramebuffer(B.READ_FRAMEBUFFER,O),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let fi=0;fi<At;fi++){if(cs)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fe.__webglTexture,V,le+fi);else B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,V);if(ks)B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,St,ze+fi);else B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,St);if(V!==0)B.blitFramebuffer(kt,qt,kt+Lt,qt+Mt,Ut,se,Ut+Lt,se+Mt,B.COLOR_BUFFER_BIT,B.NEAREST);else if(ks)B.copyTexSubImage3D(Dt,St,Ut,se,ze+fi,kt,qt,Lt,Mt);else B.copyTexSubImage2D(Dt,St,Ut,se,kt,qt,Lt,Mt)}ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ks)if(T.isDataTexture||T.isData3DTexture)B.texSubImage3D(Dt,St,Ut,se,ze,Lt,Mt,At,Te,pn,Re.data);else if(U.isCompressedArrayTexture)B.compressedTexSubImage3D(Dt,St,Ut,se,ze,Re.width,Re.height,At,Te,Re.data);else B.texSubImage3D(Dt,St,Ut,se,ze,Lt,Mt,At,Te,pn,Re);else if(T.isDataTexture)B.texSubImage2D(B.TEXTURE_2D,St,Ut,se,Lt,Mt,Te,pn,Re.data);else if(T.isCompressedTexture)B.compressedTexSubImage2D(B.TEXTURE_2D,St,Ut,se,Re.width,Re.height,Te,Re.data);else B.texSubImage2D(B.TEXTURE_2D,St,Ut,se,Lt,Mt,Te,pn,Re);if(ut.pixelStorei(B.UNPACK_ROW_LENGTH,Rn),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Bs),ut.pixelStorei(B.UNPACK_SKIP_ROWS,mn),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,Ra),St===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0)B.generateMipmap(Dt);ut.unbindTexture()},this.initRenderTarget=function(T){if(Ft.get(T).__webglFramebuffer===void 0)Bt.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)Bt.setTextureCube(T,0);else if(T.isData3DTexture)Bt.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)Bt.setTexture2DArray(T,0);else Bt.setTexture2D(T,0);ut.unbindTexture()},this.resetState=function(){G=0,X=0,N=null,ut.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}function ji(t){if(t===void 0)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function _m(t,e){t.prototype=Object.create(e.prototype),t.prototype.constructor=t,t.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Hn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},qo={duration:0.5,overwrite:!1,delay:0},Ou,hn,De,li=1e8,ve=1/li,Cu=Math.PI*2,QS=Cu/4,jS=0,{sqrt:xm,cos:tM,sin:eM}=Math,en=function(e){return typeof e==="string"},Ge=function(e){return typeof e==="function"},es=function(e){return typeof e==="number"},Gl=function(e){return typeof e>"u"},Ni=function(e){return typeof e==="object"},Gn=function(e){return e!==!1},Bu=function(){return typeof window<"u"},Pl=function(e){return Ge(e)||en(e)},vm=typeof ArrayBuffer==="function"&&ArrayBuffer.isView||function(){},yn=Array.isArray,nM=/random\([^)]+\)/g,iM=/,\s*/g,cm=/(?:-?\.?\d|\.)+/gi,ku=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,or=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Mu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,zu=/[+-]=-?[.\d]+/,sM=/[^,'"\[\]\s]+/gi,rM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ue,Li,Pu,Gu,$n={},Nl={},ym,Sm=function(e){return(Nl=qr(e,$n))&&Sn},Hl=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},Yo=function(e,n){return!n&&console.warn(e)},Mm=function(e,n){return e&&($n[e]=n)&&Nl&&(Nl[e]=n)||$n},Zo=function(){return 0},oM={suppressEvents:!0,isStart:!0,kill:!1},Il={suppressEvents:!0,kill:!1},aM={suppressEvents:!0},Hu={},Ts=[],Iu={},bm,kn={},bu={},hm=30,Ll=[],Wu="",Vu=function(e){var n=e[0],i,s;if(Ni(n)||Ge(n)||(e=[e]),!(i=(n._gsap||{}).harness)){s=Ll.length;while(s--&&!Ll[s].targetTest(n));i=Ll[s]}s=e.length;while(s--)e[s]&&(e[s]._gsap||(e[s]._gsap=new Zu(e[s],i)))||e.splice(s,1);return e},ws=function(e){return e._gsap||Vu(ci(e))[0]._gsap},Xu=function(e,n,i){return(i=e[n])&&Ge(i)?e[n]():Gl(i)&&e.getAttribute&&e.getAttribute(n)||i},Pn=function(e,n){return(e=e.split(",")).forEach(n)||e},He=function(e){return Math.round(e*1e5)/1e5||0},Fe=function(e){return Math.round(e*1e7)/1e7||0},ar=function(e,n){var i=n.charAt(0),s=parseFloat(n.substr(2));return e=parseFloat(e),i==="+"?e+s:i==="-"?e-s:i==="*"?e*s:e/s},lM=function(e,n){var i=n.length,s=0;for(;e.indexOf(n[s])<0&&++s<i;);return s<i},Fl=function(){var e=Ts.length,n=Ts.slice(0),i,s;Iu={},Ts.length=0;for(i=0;i<e;i++)s=n[i],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},qu=function(e){return!!(e._initted||e._startAt||e.add)},Tm=function(e,n,i,s){Ts.length&&!hn&&Fl(),e.render(n,i,s||!!(hn&&n<0&&qu(e))),Ts.length&&!hn&&Fl()},wm=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match(sM).length<2?n:en(e)?e.trim():e},Em=function(e){return e},Wn=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},cM=function(e){return function(n,i){for(var s in i)s in n||s==="duration"&&e||s==="ease"||(n[s]=i[s])}},qr=function(e,n){for(var i in n)e[i]=n[i];return e},um=function t(e,n){for(var i in n)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Ni(n[i])?t(e[i]||(e[i]={}),n[i]):n[i]);return e},Ul=function(e,n){var i={},s;for(s in e)s in n||(i[s]=e[s]);return i},Wo=function(e){var n=e.parent||Ue,i=e.keyframes?cM(yn(e.keyframes)):Wn;if(Gn(e.inherit))while(n)i(e,n.vars.defaults),n=n.parent||n._dp;return e},hM=function(e,n){var i=e.length,s=i===n.length;while(s&&i--&&e[i]===n[i]);return i<0},Am=function(e,n,i,s,r){if(i===void 0)i="_first";if(s===void 0)s="_last";var o=e[s],a;if(r){a=n[r];while(o&&o[r]>a)o=o._prev}if(o)n._next=o._next,o._next=n;else n._next=e[i],e[i]=n;if(n._next)n._next._prev=n;else e[s]=n;return n._prev=o,n.parent=n._dp=e,n},Qo=function(e,n,i,s){if(i===void 0)i="_first";if(s===void 0)s="_last";var{_prev:r,_next:o}=n;if(r)r._next=o;else if(e[i]===n)e[i]=o;if(o)o._prev=r;else if(e[s]===n)e[s]=r;n._next=n._prev=n.parent=null},Es=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ir=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0)){var i=e;while(i)i._dirty=1,i=i.parent}return e},uM=function(e){var n=e.parent;while(n&&n.parent)n._dirty=1,n.totalDuration(),n=n.parent;return e},Lu=function(e,n,i,s){return e._startAt&&(hn?e._startAt.revert(Il):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,s))},dM=function t(e){return!e||e._ts&&t(e.parent)},dm=function(e){return e._repeat?Yr(e._tTime,e=e.duration()+e._rDelay)*e:0},Yr=function(e,n){var i=Math.floor(e=Fe(e/n));return e&&i===e?i-1:i},Ol=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},Wl=function(e){return e._end=Fe(e._start+(e._tDur/Math.abs(e._ts||e._rts||ve)||0))},Vl=function(e,n){var i=e._dp;if(i&&i.smoothChildTiming&&e._ts)e._start=Fe(i._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),Wl(e),i._dirty||ir(i,e);return e},Rm=function(e,n){var i;if(n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add)){if(i=Ol(e.rawTime(),n),!n._dur||jo(0,n.totalDuration(),i)-n._tTime>ve)n.render(i,!0)}if(ir(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration()){i=e;while(i._dp)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp}e._zTime=-ve}},Di=function(e,n,i,s){return n.parent&&Es(n),n._start=Fe((es(i)?i:!i&&Bl(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Ue?ai(e,i,n):e._time)+n._delay),n._end=Fe(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),Am(e,n,"_first","_last",e._sort?"_start":0),Bl(n)||(e._recent=n),s||Rm(e,n),e._ts<0&&Vl(e,e._tTime),e},Cm=function(e,n){return($n.ScrollTrigger||Hl("scrollTrigger",n))&&$n.ScrollTrigger.create(n,e)},Pm=function(e,n,i,s,r){if(Ku(e,n,r),!e._initted)return 1;if(!i&&e._pt&&!hn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&bm!==zn.frame)return Ts.push(e),e._lazy=[r,s],1},fM=function t(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||t(n))},Bl=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},pM=function(e,n,i,s){var r=e.ratio,o=n<0||!n&&(!e._start&&fM(e)&&!(!e._initted&&Bl(e))||(e._ts<0||e._dp._ts<0)&&!Bl(e))?0:1,a=e._rDelay,l=0,c,h,f;if(a&&e._repeat){if(l=jo(0,e._tDur,n),h=Yr(l,a),e._yoyo&&h&1&&(o=1-o),h!==Yr(e._tTime,a))r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate()}if(o!==r||hn||s||e._zTime===ve||!n&&e._zTime){if(!e._initted&&Pm(e,n,s,i,l))return;f=e._zTime,e._zTime=n||(i?ve:0),i||(i=n&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;while(c)c.r(o,c.d),c=c._next;if(n<0&&Lu(e,n,i,!0),e._onUpdate&&!i&&Jn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Jn(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===o){if(o&&Es(e,1),!i&&!hn)Jn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()}}else if(!e._zTime)e._zTime=n},mM=function(e,n,i){var s;if(i>n){s=e._first;while(s&&s._start<=i){if(s.data==="isPause"&&s._start>n)return s;s=s._next}}else{s=e._last;while(s&&s._start>=i){if(s.data==="isPause"&&s._start<n)return s;s=s._prev}}},Zr=function(e,n,i,s){var r=e._repeat,o=Fe(n)||0,a=e._tTime/e._tDur;return a&&!s&&(e._time*=o/e._dur),e._dur=o,e._tDur=!r?o:r<0?10000000000:Fe(o*(r+1)+e._rDelay*r),a>0&&!s&&Vl(e,e._tTime=e._tDur*a),e.parent&&Wl(e),i||ir(e.parent,e),e},fm=function(e){return e instanceof vn?ir(e):Zr(e,e._dur)},gM={_start:0,endTime:Zo,totalDuration:Zo},ai=function t(e,n,i){var s=e.labels,r=e._recent||gM,o=e.duration()>=li?r.endTime(!1):e._dur,a,l,c;if(en(n)&&(isNaN(n)||(n in s))){if(l=n.charAt(0),c=n.substr(-1)==="%",a=n.indexOf("="),l==="<"||l===">")return a>=0&&(n=n.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(n.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1);if(a<0)return n in s||(s[n]=o),s[n];if(l=parseFloat(n.charAt(a-1)+n.substr(a+1)),c&&i)l=l/100*(yn(i)?i[0]:i).totalDuration();return a>1?t(e,n.substr(0,a-1),i)+l:o+l}return n==null?o:+n},Vo=function(e,n,i){var s=es(n[1]),r=(s?2:1)+(e<2?0:1),o=n[r],a,l;if(s&&(o.duration=n[1]),o.parent=i,e){a=o,l=i;while(l&&!("immediateRender"in a))a=l.vars.defaults||{},l=Gn(l.vars.inherit)&&l.parent;o.immediateRender=Gn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=n[r-1]}return new Xe(n[0],o,n[r+1])},As=function(e,n){return e||e===0?n(e):n},jo=function(e,n,i){return i<e?e:i>n?n:i},un=function(e,n){return!en(e)||!(n=rM.exec(e))?"":n[1]},_M=function(e,n,i){return As(i,function(s){return jo(e,n,s)})},Du=[].slice,Im=function(e,n){return e&&Ni(e)&&"length"in e&&(!n&&!e.length||(e.length-1 in e)&&Ni(e[0]))&&!e.nodeType&&e!==Li},xM=function(e,n,i){if(i===void 0)i=[];return e.forEach(function(s){var r;return en(s)&&!n||Im(s,1)?(r=i).push.apply(r,ci(s)):i.push(s)})||i},ci=function(e,n,i){return De&&!n&&De.selector?De.selector(e):en(e)&&!i&&(Pu||!Jr())?Du.call((n||Gu).querySelectorAll(e),0):yn(e)?xM(e,i):Im(e)?Du.call(e,0):e?[e]:[]},Nu=function(e){return e=ci(e)[0]||Yo("Invalid scope")||{},function(n){var i=e.current||e.nativeElement||e;return ci(n,i.querySelectorAll?i:i===e?Yo("Invalid scope")||Gu.createElement("div"):e)}},Lm=function(e){return e.sort(function(){return 0.5-Math.random()})},Dm=function(e){if(Ge(e))return e;var n=Ni(e)?e:{each:e},i=sr(n.ease),s=n.from||0,r=parseFloat(n.base)||0,o={},a=s>0&&s<1,l=isNaN(s)||a,c=n.axis,h=s,f=s;if(en(s))h=f={center:0.5,edges:0.5,end:1}[s]||0;else if(!a&&l)h=s[0],f=s[1];return function(d,u,_){var x=(_||n).length,p=o[x],m,y,w,v,M,E,g,S,A;if(!p){if(A=n.grid==="auto"?0:(n.grid||[1,li])[1],!A){g=-li;while(g<(g=_[A++].getBoundingClientRect().left)&&A<x);A<x&&A--}p=o[x]=[],m=l?Math.min(A,x)*h-0.5:s%A,y=A===li?0:l?x*f/A-0.5:s/A|0,g=0,S=li;for(E=0;E<x;E++)w=E%A-m,v=y-(E/A|0),p[E]=M=!c?xm(w*w+v*v):Math.abs(c==="y"?v:w),M>g&&(g=M),M<S&&(S=M);s==="random"&&Lm(p),p.max=g-S,p.min=S,p.v=x=(parseFloat(n.amount)||parseFloat(n.each)*(A>x?x-1:!c?Math.max(A,x/A):c==="y"?x/A:A)||0)*(s==="edges"?-1:1),p.b=x<0?r-x:r,p.u=un(n.amount||n.each)||0,i=i&&x<0?IM(i):i}return x=(p[d]-p.min)/p.max||0,Fe(p.b+(i?i(x):x)*p.v)+p.u}},Fu=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var s=Fe(Math.round(parseFloat(i)/e)*e*n);return(s-s%1)/n+(es(i)?0:un(i))}},Nm=function(e,n){var i=yn(e),s,r;if(!i&&Ni(e))if(s=i=e.radius||li,e.values){if(e=ci(e.values),r=!es(e[0]))s*=s}else e=Fu(e.increment);return As(n,!i?Fu(e):Ge(e)?function(o){return r=e(o),Math.abs(r-o)<=s?r:o}:function(o){var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=li,h=0,f=e.length,d,u;while(f--){if(r)d=e[f].x-a,u=e[f].y-l,d=d*d+u*u;else d=Math.abs(e[f]-a);if(d<c)c=d,h=f}return h=!s||c<=s?e[h]:o,r||h===o||es(o)?h:h+un(o)})},Fm=function(e,n,i,s){return As(yn(e)?!n:i===!0?!!(i=0):!s,function(){return yn(e)?e[~~(Math.random()*e.length)]:(i=i||0.00001)&&(s=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(n-e+i*0.99))/i)*i*s)/s})},vM=function(){for(var e=arguments.length,n=Array(e),i=0;i<e;i++)n[i]=arguments[i];return function(s){return n.reduce(function(r,o){return o(r)},s)}},yM=function(e,n){return function(i){return e(parseFloat(i))+(n||un(i))}},SM=function(e,n,i){return Om(e,n,0,1,i)},Um=function(e,n,i){return As(i,function(s){return e[~~n(s)]})},MM=function t(e,n,i){var s=n-e;return yn(e)?Um(e,t(0,e.length),n):As(i,function(r){return(s+(r-e)%s)%s+e})},bM=function t(e,n,i){var s=n-e,r=s*2;return yn(e)?Um(e,t(0,e.length-1),n):As(i,function(o){return o=(r+(o-e)%r)%r||0,e+(o>s?r-o:o)})},$r=function(e){return e.replace(nM,function(n){var i=n.indexOf("[")+1,s=n.substring(i||7,i?n.indexOf("]"):n.length-1).split(iM);return Fm(i?s:+s[0],i?0:+s[1],+s[2]||0.00001)})},Om=function(e,n,i,s,r){var o=n-e,a=s-i;return As(r,function(l){return i+((l-e)/o*a||0)})},TM=function t(e,n,i,s){var r=isNaN(e+n)?0:function(u){return(1-u)*e+u*n};if(!r){var o=en(e),a={},l,c,h,f,d;if(i===!0&&(s=1)&&(i=null),o)e={p:e},n={p:n};else if(yn(e)&&!yn(n)){h=[],f=e.length,d=f-2;for(c=1;c<f;c++)h.push(t(e[c-1],e[c]));f--,r=function(_){_*=f;var x=Math.min(d,~~_);return h[x](_-x)},i=n}else if(!s)e=qr(yn(e)?[]:{},e);if(!h){for(l in n)Ju.call(a,e,l,"get",n[l]);r=function(_){return td(_,a)||(o?e.p:e)}}}return As(i,r)},pm=function(e,n,i){var s=e.labels,r=li,o,a,l;for(o in s)if(a=s[o]-n,a<0===!!i&&a&&r>(a=Math.abs(a)))l=o,r=a;return l},Jn=function(e,n,i){var s=e.vars,r=s[n],o=De,a=e._ctx,l,c,h;if(!r)return;return l=s[n+"Params"],c=s.callbackScope||e,i&&Ts.length&&Fl(),a&&(De=a),h=l?r.apply(c,l):r.call(c),De=o,h},Go=function(e){return Es(e),e.scrollTrigger&&e.scrollTrigger.kill(!!hn),e.progress()<1&&Jn(e,"onInterrupt"),e},Xr,Bm=[],km=function(e){if(!e)return;if(e=!e.name&&e.default||e,Bu()||e.headless){var n=e.name,i=Ge(e),s=n&&!i&&e.init?function(){this._props=[]}:e,r={init:Zo,render:td,add:Ju,kill:GM,modifier:zM,rawVars:0},o={targetTest:0,get:0,getSetter:Xl,aliases:{},register:0};if(Jr(),e!==s){if(kn[n])return;if(Wn(s,Wn(Ul(e,r),o)),qr(s.prototype,qr(r,Ul(e,o))),kn[s.prop=n]=s,e.targetTest)Ll.push(s),Hu[n]=1;n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}Mm(n,s),e.register&&e.register(Sn,s,In)}else Bm.push(e)},Ee=255,Ho={aqua:[0,Ee,Ee],lime:[0,Ee,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ee],navy:[0,0,128],white:[Ee,Ee,Ee],olive:[128,128,0],yellow:[Ee,Ee,0],orange:[Ee,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ee,0,0],pink:[Ee,192,203],cyan:[0,Ee,Ee],transparent:[Ee,Ee,Ee,0]},Tu=function(e,n,i){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(i-n)*e*6:e<0.5?i:e*3<2?n+(i-n)*(0.6666666666666666-e)*6:n)*Ee+0.5|0},zm=function(e,n,i){var s=!e?Ho.black:es(e)?[e>>16,e>>8&Ee,e&Ee]:0,r,o,a,l,c,h,f,d,u,_;if(!s){if(e.substr(-1)===",")e=e.substr(0,e.length-1);if(Ho[e])s=Ho[e];else if(e.charAt(0)==="#"){if(e.length<6)r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"");if(e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&Ee,s&Ee,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&Ee,e&Ee]}else if(e.substr(0,3)==="hsl"){if(s=_=e.match(cm),!n)l=+s[0]%360/360,c=+s[1]/100,h=+s[2]/100,o=h<=0.5?h*(c+1):h+c-h*c,r=h*2-o,s.length>3&&(s[3]*=1),s[0]=Tu(l+0.3333333333333333,r,o),s[1]=Tu(l,r,o),s[2]=Tu(l-0.3333333333333333,r,o);else if(~e.indexOf("="))return s=e.match(ku),i&&s.length<4&&(s[3]=1),s}else s=e.match(cm)||Ho.transparent;s=s.map(Number)}if(n&&!_){if(r=s[0]/Ee,o=s[1]/Ee,a=s[2]/Ee,f=Math.max(r,o,a),d=Math.min(r,o,a),h=(f+d)/2,f===d)l=c=0;else u=f-d,c=h>0.5?u/(2-f-d):u/(f+d),l=f===r?(o-a)/u+(o<a?6:0):f===o?(a-r)/u+2:(r-o)/u+4,l*=60;s[0]=~~(l+0.5),s[1]=~~(c*100+0.5),s[2]=~~(h*100+0.5)}return i&&s.length<4&&(s[3]=1),s},Gm=function(e){var n=[],i=[],s=-1;return e.split(ts).forEach(function(r){var o=r.match(or)||[];n.push.apply(n,o),i.push(s+=o.length+1)}),n.c=i,n},mm=function(e,n,i){var s="",r=(e+s).match(ts),o=n?"hsla(":"rgba(",a=0,l,c,h,f;if(!r)return e;if(r=r.map(function(d){return(d=zm(d,n,1))&&o+(n?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i){if(h=Gm(e),l=i.c,l.join(s)!==h.c.join(s)){c=e.replace(ts,"1").split(or),f=c.length-1;for(;a<f;a++)s+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:i).shift())}}if(!c){c=e.split(ts),f=c.length-1;for(;a<f;a++)s+=c[a]+r[a]}return s+c[f]},ts=function(){var t="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ho)t+="|"+e+"\\b";return new RegExp(t+")","gi")}(),wM=/hsl[a]?\(/,Yu=function(e){var n=e.join(" "),i;if(ts.lastIndex=0,ts.test(n))return i=wM.test(n),e[1]=mm(e[1],i),e[0]=mm(e[0],i,Gm(e[1])),!0},Jo,zn=function(){var t=Date.now,e=500,n=33,i=t(),s=i,r=4.166666666666667,o=r,a=[],l,c,h,f,d,u,_=function x(p){var m=t()-s,y=p===!0,w,v,M,E;if((m>e||m<0)&&(i+=m-n),s+=m,M=s-i,w=M-o,w>0||y)E=++f.frame,d=M-f.time*1000,f.time=M=M/1000,o+=w+(w>=r?0:r-w),v=1;if(y||(l=c(x)),v)for(u=0;u<a.length;u++)a[u](M,d,E,p)};return f={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return d/(1000/(p||60))},wake:function(){if(ym){if(!Pu&&Bu())Li=Pu=window,Gu=Li.document||{},$n.gsap=Sn,(Li.gsapVersions||(Li.gsapVersions=[])).push(Sn.version),Sm(Nl||Li.GreenSockGlobals||!Li.gsap&&Li||{}),Bm.forEach(km);h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(p){return setTimeout(p,o-f.time*1000+1|0)},Jo=1,_(2)}},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Jo=0,c=Zo},lagSmoothing:function(p,m){e=p||1/0,n=Math.min(m||33,e)},fps:function(p){r=1000/(p||240),o=f.time*1000+r},add:function(p,m,y){var w=m?function(v,M,E,g){p(v,M,E,g),f.remove(w)}:p;return f.remove(p),a[y?"unshift":"push"](w),Jr(),w},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&u>=m&&u--},_listeners:a},f}(),Jr=function(){return!Jo&&zn.wake()},ue={},EM=/^[\d.\-M][\d.\-,\s]/,AM=/["']/g,RM=function(e){var n={},i=e.substr(1,e.length-3).split(":"),s=i[0],r=1,o=i.length,a,l,c;for(;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),n[s]=isNaN(c)?c.replace(AM,"").trim():+c,s=l.substr(a+1).trim();return n},CM=function(e){var n=e.indexOf("(")+1,i=e.indexOf(")"),s=e.indexOf("(",n);return e.substring(n,~s&&s<i?e.indexOf(")",i+1):i)},PM=function(e){var n=(e+"").split("("),i=ue[n[0]];return i&&n.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[RM(n[1])]:CM(e).split(",").map(wm)):ue._CE&&EM.test(e)?ue._CE("",e):i},IM=function(e){return function(n){return 1-e(1-n)}},sr=function(e,n){return!e?n:(Ge(e)?e:ue[e]||PM(e))||n},lr=function(e,n,i,s){if(i===void 0)i=function(l){return 1-n(1-l)};if(s===void 0)s=function(l){return l<0.5?n(l*2)/2:1-n((1-l)*2)/2};var r={easeIn:n,easeOut:i,easeInOut:s},o;return Pn(e,function(a){ue[a]=$n[a]=r,ue[o=a.toLowerCase()]=i;for(var l in r)ue[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ue[a+"."+l]=r[l]}),r},Hm=function(e){return function(n){return n<0.5?(1-e(1-n*2))/2:0.5+e((n-0.5)*2)/2}},wu=function t(e,n,i){var s=n>=1?n:1,r=(i||(e?0.3:0.45))/(n<1?n:1),o=r/Cu*(Math.asin(1/s)||0),a=function(h){return h===1?1:s*Math.pow(2,-10*h)*eM((h-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Hm(a);return r=Cu/r,l.config=function(c,h){return t(e,c,h)},l},Eu=function t(e,n){if(n===void 0)n=1.70158;var i=function(o){return o?--o*o*((n+1)*o+n)+1:0},s=e==="out"?i:e==="in"?function(r){return 1-i(1-r)}:Hm(i);return s.config=function(r){return t(e,r)},s};Pn("Linear,Quad,Cubic,Quart,Quint,Strong",function(t,e){var n=e<5?e+1:e;lr(t+",Power"+(n-1),e?function(i){return Math.pow(i,n)}:function(i){return i},function(i){return 1-Math.pow(1-i,n)},function(i){return i<0.5?Math.pow(i*2,n)/2:1-Math.pow((1-i)*2,n)/2})});ue.Linear.easeNone=ue.none=ue.Linear.easeIn;lr("Elastic",wu("in"),wu("out"),wu());(function(t,e){var n=1/e,i=2*n,s=2.5*n,r=function(a){return a<n?t*a*a:a<i?t*Math.pow(a-1.5/e,2)+0.75:a<s?t*(a-=2.25/e)*a+0.9375:t*Math.pow(a-2.625/e,2)+0.984375};lr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);lr("Expo",function(t){return Math.pow(2,10*(t-1))*t+t*t*t*t*t*t*(1-t)});lr("Circ",function(t){return-(xm(1-t*t)-1)});lr("Sine",function(t){return t===1?1:-tM(t*QS)+1});lr("Back",Eu("in"),Eu("out"),Eu());ue.SteppedEase=ue.steps=$n.SteppedEase={config:function(e,n){if(e===void 0)e=1;var i=1/e,s=e+(n?0:1),r=n?1:0,o=1-ve;return function(a){return((s*jo(0,o,a)|0)+r)*i}}};qo.ease=ue["quad.out"];Pn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(t){return Wu+=t+","+t+"Params,"});var Zu=function(e,n){this.id=jS++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:Xu,this.set=n?n.getSetter:Xl},$o=function(){function t(n){if(this.vars=n,this._delay=+n.delay||0,this._repeat=n.repeat===1/0?-2:n.repeat||0)this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase;if(this._ts=1,Zr(this,+n.duration,1,1),this.data=n.data,De)this._ctx=De,De.data.push(this);Jo||zn.wake()}var e=t.prototype;return e.delay=function(i){if(i||i===0)return this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this;return this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){if(!arguments.length)return this._tDur;return this._dirty=0,Zr(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))},e.totalTime=function(i,s){if(Jr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){Vl(this,i),!r._dp||r.parent||Rm(r,this);while(r&&r.parent){if(r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts))r.totalTime(r._tTime,!0);r=r.parent}if(!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i))Di(this._dp,this,this._start-this._delay)}if(this._tTime!==i||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===ve||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))this._ts||(this._pTime=i),Tm(this,i,s);return this},e.time=function(i,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+dm(this))%(this._dur+this._rDelay)||(i?this._dur:0),s):this._time},e.totalProgress=function(i,s){return arguments.length?this.totalTime(this.totalDuration()*i,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+dm(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,s):this._repeat?Yr(this._tTime,r)+1:1},e.timeScale=function(i,s){if(!arguments.length)return this._rts===-ve?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Ol(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-ve?0:this._rts;var a=this.totalDuration();if(o!==this._rts<0||r>0&&r<a)this.totalTime(jo(-Math.abs(this._delay),a,r),s!==!1);return Wl(this),uM(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Jr(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==ve,o;if(r){this._tTime-=ve,o=this._first;while(o){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=s+ve){r=!1;break}o=o._next}}this.totalTime(s,r)}return this},e.startTime=function(i){if(arguments.length){this._start=Fe(i);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&Di(s,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Gn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var s=this.parent||this._dp;return!s?this._tTime:i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):!this._ts?this._tTime:Ol(s.rawTime(i),this)},e.revert=function(i){if(i===void 0)i=aM;var s=hn;if(hn=i,qu(this))this.timeline&&this.timeline.revert(i),this.totalTime(-0.01,i.suppressEvents);return this.data!=="nested"&&i.kill!==!1&&this.kill(),hn=s,this},e.globalTime=function(i){var s=this,r=arguments.length?i:s.rawTime();while(s)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},e.repeat=function(i){if(arguments.length)return this._repeat=i===1/0?-2:i,fm(this);return this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var s=this._time;return this._rDelay=i,fm(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(i){if(arguments.length)return this._yoyo=i,this;return this._yoyo},e.seek=function(i,s){return this.totalTime(ai(this,i),Gn(s))},e.restart=function(i,s){return this.play().totalTime(i?-this._delay:0,Gn(s)),this._dur||(this._zTime=-ve),this},e.play=function(i,s){return i!=null&&this.seek(i,s),this.reversed(!1).paused(!1)},e.reverse=function(i,s){return i!=null&&this.seek(i||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(i,s){return i!=null&&this.seek(i,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){if(arguments.length)return!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-ve:0)),this;return this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-ve,this},e.isActive=function(){var i=this.parent||this._dp,s=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=s&&r<this.endTime(!0)-ve)},e.eventCallback=function(i,s,r){var o=this.vars;if(arguments.length>1){if(!s)delete o[i];else o[i]=s,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=s);return this}return o[i]},e.then=function(i){var s=this,r=s._prom;return new Promise(function(o){var a=Ge(i)?i:Em,l=function(){var h=s.then;s.then=null,r&&r(),Ge(a)&&(a=a(s))&&(a.then||a===s)&&(s.then=h),o(a),s.then=h};if(s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0)l();else s._prom=l})},e.kill=function(){Go(this)},t}();Wn($o.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ve,_prom:0,_ps:!1,_rts:1});var vn=function(t){_m(e,t);function e(i,s){var r;if(i===void 0)i={};return r=t.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=Gn(i.sortChildren),Ue&&Di(i.parent||Ue,ji(r),s),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&Cm(ji(r),i.scrollTrigger),r}var n=e.prototype;return n.to=function(s,r,o){return Vo(0,arguments,this),this},n.from=function(s,r,o){return Vo(1,arguments,this),this},n.fromTo=function(s,r,o,a){return Vo(2,arguments,this),this},n.set=function(s,r,o){return r.duration=0,r.parent=this,Wo(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Xe(s,r,ai(this,o),1),this},n.call=function(s,r,o){return Di(this,Xe.delayedCall(0,s,r),o)},n.staggerTo=function(s,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Xe(s,o,ai(this,l)),this},n.staggerFrom=function(s,r,o,a,l,c,h){return o.runBackwards=1,Wo(o).immediateRender=Gn(o.immediateRender),this.staggerTo(s,r,o,a,l,c,h)},n.staggerFromTo=function(s,r,o,a,l,c,h,f){return a.startAt=o,Wo(a).immediateRender=Gn(a.immediateRender),this.staggerTo(s,r,a,l,c,h,f)},n.render=function(s,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=s<=0?0:Fe(s),f=this._zTime<0!==s<0&&(this._initted||!c),d,u,_,x,p,m,y,w,v,M,E,g;if(this!==Ue&&h>l&&s>=0&&(h=l),h!==this._tTime||o||f){if(a!==this._time&&c)h+=this._time-a,s+=this._time-a;if(d=h,v=this._start,w=this._ts,m=!w,f)c||(a=this._zTime),(s||!r)&&(this._zTime=s);if(this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(p*100+s,r,o);if(d=Fe(h%p),h===l)x=this._repeat,d=c;else{if(M=Fe(h/p),x=~~M,x&&x===M)d=c,x--;d>c&&(d=c)}if(M=Yr(this._tTime,p),!a&&this._tTime&&M!==x&&this._tTime-M*p-this._dur<=0&&(M=x),E&&x&1)d=c-d,g=1;if(x!==M&&!this._lock){var S=E&&M&1,A=S===(E&&x&1);if(x<M&&(S=!S),a=S?0:h%c?c:h,this._lock=1,this.render(a||(g?0:Fe(x*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Jn(this,"onRepeat"),this.vars.repeatRefresh&&!g)this.invalidate()._lock=1,M=x;if(a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A)this._lock=2,a=S?c:-0.0001,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate();if(this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2){if(y=mM(this,Fe(a),Fe(d)),y)h-=d-(d=y._start)}if(this._tTime=h,this._time=d,this._act=!!w,!this._initted)this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,a=0;if(!a&&h&&c&&!r&&!M){if(Jn(this,"onStart"),this._tTime!==h)return this}if(d>=a&&s>=0){u=this._first;while(u){if(_=u._next,(u._act||d>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(s,r,o);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,r,o),d!==this._time||!this._ts&&!m){y=0,_&&(h+=this._zTime=-ve);break}}u=_}}else{u=this._last;var P=s<0?s:d;while(u){if(_=u._prev,(u._act||P<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(s,r,o);if(u.render(u._ts>0?(P-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(P-u._start)*u._ts,r,o||hn&&qu(u)),d!==this._time||!this._ts&&!m){y=0,_&&(h+=this._zTime=P?-ve:ve);break}}u=_}}if(y&&!r){if(this.pause(),y.render(d>=a?0:-ve)._zTime=d>=a?1:-1,this._ts)return this._start=v,Wl(this),this.render(s,r,o)}if(this._onUpdate&&!r&&Jn(this,"onUpdate",!0),h===l&&this._tTime>=this.totalDuration()||!h&&a){if(v===this._start||Math.abs(w)!==Math.abs(this._ts)){if(!this._lock){if((s||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Es(this,1),!r&&!(s<0&&!a)&&(h||a||!l))Jn(this,h===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()}}}}return this},n.add=function(s,r){var o=this;if(es(r)||(r=ai(this,r,s)),!(s instanceof $o)){if(yn(s))return s.forEach(function(a){return o.add(a,r)}),this;if(en(s))return this.addLabel(s,r);if(Ge(s))s=Xe.delayedCall(0,s);else return this}return this!==s?Di(this,s,r):this},n.getChildren=function(s,r,o,a){if(s===void 0)s=!0;if(r===void 0)r=!0;if(o===void 0)o=!0;if(a===void 0)a=-li;var l=[],c=this._first;while(c){if(c._start>=a)if(c instanceof Xe)r&&l.push(c);else o&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,o));c=c._next}return l},n.getById=function(s){var r=this.getChildren(1,1,1),o=r.length;while(o--)if(r[o].vars.id===s)return r[o]},n.remove=function(s){if(en(s))return this.removeLabel(s);if(Ge(s))return this.killTweensOf(s);if(s.parent===this&&Qo(this,s),s===this._recent)this._recent=this._last;return ir(this)},n.totalTime=function(s,r){if(!arguments.length)return this._tTime;if(this._forcing=1,!this._dp&&this._ts)this._start=Fe(zn.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts));return t.prototype.totalTime.call(this,s,r),this._forcing=0,this},n.addLabel=function(s,r){return this.labels[s]=ai(this,r),this},n.removeLabel=function(s){return delete this.labels[s],this},n.addPause=function(s,r,o){var a=Xe.delayedCall(0,r||Zo,o);return a.data="isPause",this._hasPause=1,Di(this,a,ai(this,s))},n.removePause=function(s){var r=this._first;s=ai(this,s);while(r){if(r._start===s&&r.data==="isPause")Es(r);r=r._next}},n.killTweensOf=function(s,r,o){var a=this.getTweensOf(s,o),l=a.length;while(l--)bs!==a[l]&&a[l].kill(s,r);return this},n.getTweensOf=function(s,r){var o=[],a=ci(s),l=this._first,c=es(r),h;while(l){if(l instanceof Xe){if(lM(l._targets,a)&&(c?(!bs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive()))o.push(l)}else if((h=l.getTweensOf(a,r)).length)o.push.apply(o,h);l=l._next}return o},n.tweenTo=function(s,r){r=r||{};var o=this,a=ai(o,s),l=r,{startAt:c,onStart:h,onStartParams:f,immediateRender:d}=l,u,_=Xe.to(o,Wn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||ve,onStart:function(){if(o.pause(),!u){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==p&&Zr(_,p,0,1).render(_._time,!0,!0),u=1}h&&h.apply(_,f||[])}},r));return d?_.render(0):_},n.tweenFromTo=function(s,r,o){return this.tweenTo(r,Wn({startAt:{time:ai(this,s)}},o))},n.recent=function(){return this._recent},n.nextLabel=function(s){if(s===void 0)s=this._time;return pm(this,ai(this,s))},n.previousLabel=function(s){if(s===void 0)s=this._time;return pm(this,ai(this,s),1)},n.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+ve)},n.shiftChildren=function(s,r,o){if(o===void 0)o=0;var a=this._first,l=this.labels,c;s=Fe(s);while(a){if(a._start>=o)a._start+=s,a._end+=s;a=a._next}if(r){for(c in l)if(l[c]>=o)l[c]+=s}return ir(this)},n.invalidate=function(s){var r=this._first;this._lock=0;while(r)r.invalidate(s),r=r._next;return t.prototype.invalidate.call(this,s)},n.clear=function(s){if(s===void 0)s=!0;var r=this._first,o;while(r)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),ir(this)},n.totalDuration=function(s){var r=0,o=this,a=o._last,l=li,c,h,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-s:s));if(o._dirty){f=o.parent;while(a){if(c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock)o._lock=1,Di(o,a,h-a._delay,1)._lock=0;else l=h;if(h<0&&a._ts){if(r-=h,!f&&!o._dp||f&&f.smoothChildTiming)o._start+=Fe(h/o._ts),o._time-=h,o._tTime-=h;o.shiftChildren(-h,!1,-1/0),l=0}a._end>r&&a._ts&&(r=a._end),a=c}Zr(o,o===Ue&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(s){if(Ue._ts)Tm(Ue,Ol(s,Ue)),bm=zn.frame;if(zn.frame>=hm){hm+=Hn.autoSleep||120;var r=Ue._first;if(!r||!r._ts){if(Hn.autoSleep&&zn._listeners.length<2){while(r&&!r._ts)r=r._next;r||zn.sleep()}}}},e}($o);Wn(vn.prototype,{_lock:0,_hasPause:0,_forcing:0});var LM=function(e,n,i,s,r,o,a){var l=new In(this._pt,e,n,0,1,ju,null,r),c=0,h=0,f,d,u,_,x,p,m,y;if(l.b=i,l.e=s,i+="",s+="",m=~s.indexOf("random("))s=$r(s);if(o)y=[i,s],o(y,e,n),i=y[0],s=y[1];d=i.match(Mu)||[];while(f=Mu.exec(s)){if(_=f[0],x=s.substring(c,f.index),u)u=(u+1)%5;else if(x.substr(-5)==="rgba(")u=1;if(_!==d[h++])p=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:x||h===1?x:",",s:p,c:_.charAt(1)==="="?ar(p,_)-p:parseFloat(_)-p,m:u&&u<4?Math.round:0},c=Mu.lastIndex}if(l.c=c<s.length?s.substring(c,s.length):"",l.fp=a,zu.test(s)||m)l.e=0;return this._pt=l,l},Ju=function(e,n,i,s,r,o,a,l,c,h){Ge(s)&&(s=s(r||0,e,o));var f=e[n],d=i!=="get"?i:!Ge(f)?f:c?e[n.indexOf("set")||!Ge(e["get"+n.substr(3)])?n:"get"+n.substr(3)](c):e[n](),u=!Ge(f)?Qu:c?OM:Vm,_;if(en(s)){if(~s.indexOf("random("))s=$r(s);if(s.charAt(1)==="="){if(_=ar(d,s)+(un(d)||0),_||_===0)s=_}}if(!h||d!==s||Uu){if(!isNaN(d*s)&&s!=="")return _=new In(this._pt,e,n,+d||0,s-(d||0),typeof f==="boolean"?kM:Xm,0,u),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_;return!f&&!(n in e)&&Hl(n,s),LM.call(this,e,n,d,s,u,l||Hn.stringFilter,c)}},DM=function(e,n,i,s,r){if(Ge(e)&&(e=Xo(e,r,n,i,s)),!Ni(e)||e.style&&e.nodeType||yn(e)||vm(e))return en(e)?Xo(e,r,n,i,s):e;var o={},a;for(a in e)o[a]=Xo(e[a],r,n,i,s);return o},$u=function(e,n,i,s,r,o){var a,l,c,h;if(kn[e]&&(a=new kn[e]).init(r,a.rawVars?n[e]:DM(n[e],s,r,o,i),i,s,o)!==!1){if(i._pt=l=new In(i._pt,r,e,0,1,a.render,a,0,a.priority),i!==Xr){c=i._ptLookup[i._targets.indexOf(r)],h=a._props.length;while(h--)c[a._props[h]]=l}}return a},bs,Uu,Ku=function t(e,n,i){var s=e.vars,{ease:r,startAt:o,immediateRender:a,lazy:l,onUpdate:c,runBackwards:h,yoyoEase:f,keyframes:d,autoRevert:u}=s,{_dur:_,_startAt:x,_targets:p,parent:m}=e,y=m&&m.data==="nested"?m.vars.targets:p,w=e._overwrite==="auto"&&!Ou,v=e.timeline,M=s.easeReverse||f,E,g,S,A,P,D,L,O,F,G,X,N,q;if(v&&(!d||!r)&&(r="none"),e._ease=sr(r,qo.ease),e._rEase=M&&(sr(M)||e._ease),e._from=!v&&!!s.runBackwards,e._from)e.ratio=1;if(!v||d&&!s.stagger){if(O=p[0]?ws(p[0]).harness:0,N=O&&s[O.prop],E=Ul(s,Hu),x)x._zTime<0&&x.progress(1),n<0&&h&&a&&!u?x.render(-1,!0):x.revert(h&&_?Il:oM),x._lazy=0;if(o){if(Es(e._startAt=Xe.set(p,Wn({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!x&&Gn(l),startAt:null,delay:0,onUpdate:c&&function(){return Jn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(hn||!a&&!u)&&e._startAt.revert(Il),a){if(_&&n<=0&&i<=0){n&&(e._zTime=n);return}}}else if(h&&_){if(!x){if(n&&(a=!1),S=Wn({overwrite:!1,data:"isFromStart",lazy:a&&!x&&Gn(l),immediateRender:a,stagger:0,parent:m},E),N&&(S[O.prop]=N),Es(e._startAt=Xe.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(hn?e._startAt.revert(Il):e._startAt.render(-1,!0)),e._zTime=n,!a)t(e._startAt,ve,ve);else if(!n)return}}e._pt=e._ptCache=0,l=_&&Gn(l)||l&&!_;for(g=0;g<p.length;g++){if(P=p[g],L=P._gsap||Vu(p)[g]._gsap,e._ptLookup[g]=G={},Iu[L.id]&&Ts.length&&Fl(),X=y===p?g:y.indexOf(P),O&&(F=new O).init(P,N||E,e,X,y)!==!1)e._pt=A=new In(e._pt,P,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(H){G[H]=A}),F.priority&&(D=1);if(!O||N)for(S in E)if(kn[S]&&(F=$u(S,E,e,X,P,y)))F.priority&&(D=1);else G[S]=A=Ju.call(e,P,S,"get",E[S],X,y,0,s.stringFilter);if(e._op&&e._op[g]&&e.kill(P,e._op[g]),w&&e._pt)bs=e,Ue.killTweensOf(P,G,e.globalTime(n)),q=!e.parent,bs=0;e._pt&&l&&(Iu[L.id]=1)}D&&ed(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!q,d&&n<=0&&v.render(li,!0,!0)},NM=function(e,n,i,s,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[n],h,f,d,u;if(!c){c=e._ptCache[n]=[],d=e._ptLookup,u=e._targets.length;while(u--){if(h=d[u][n],h&&h.d&&h.d._pt){h=h.d._pt;while(h&&h.p!==n&&h.fp!==n)h=h._next}if(!h)return Uu=1,e.vars[n]="+=0",Ku(e,a),Uu=0,l?Yo(n+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}}u=c.length;while(u--)f=c[u],h=f._pt||f,h.s=(s||s===0)&&!r?s:h.s+(s||0)+o*h.c,h.c=i-h.s,f.e&&(f.e=He(i)+un(f.e)),f.b&&(f.b=h.s+un(f.b))},FM=function(e,n){var i=e[0]?ws(e[0]).harness:0,s=i&&i.aliases,r,o,a,l;if(!s)return n;r=qr({},n);for(o in s)if(o in r){l=s[o].split(","),a=l.length;while(a--)r[l[a]]=r[o]}return r},UM=function(e,n,i,s){var r=n.ease||s||"power1.inOut",o,a;if(yn(n))a=i[e]||(i[e]=[]),n.forEach(function(l,c){return a.push({t:c/(n.length-1)*100,v:l,e:r})});else for(o in n)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:n[o],e:r})},Xo=function(e,n,i,s,r){return Ge(e)?e.call(n,i,s,r):en(e)&&~e.indexOf("random(")?$r(e):e},kl=Wu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Wm={};Pn(kl+",id,stagger,delay,duration,paused,scrollTrigger",function(t){return Wm[t]=1});kl=kl.split(",");var Xe=function(t){_m(e,t);function e(i,s,r,o){var a;if(typeof s==="number")r.duration=s,s=r,r=null;a=t.call(this,o?s:Wo(s))||this;var l=a.vars,{duration:c,delay:h,immediateRender:f,stagger:d,overwrite:u,keyframes:_,defaults:x,scrollTrigger:p}=l,m=s.parent||Ue,y=(yn(i)||vm(i)?es(i[0]):("length"in s))?[i]:ci(i),w,v,M,E,g,S,A,P;if(a._targets=y.length?Vu(y):Yo("GSAP target "+i+" not found. https://gsap.com",!Hn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,_||d||Pl(c)||Pl(h)){s=a.vars;var D=s.easeReverse||s.yoyoEase;if(w=a.timeline=new vn({data:"nested",defaults:x||{},targets:m&&m.data==="nested"?m.vars.targets:y}),w.kill(),w.parent=w._dp=ji(a),w._start=0,d||Pl(c)||Pl(h)){if(E=y.length,A=d&&Dm(d),Ni(d)){for(g in d)if(~kl.indexOf(g))P||(P={}),P[g]=d[g]}for(v=0;v<E;v++){if(M=Ul(s,Wm),M.stagger=0,D&&(M.easeReverse=D),P&&qr(M,P),S=y[v],M.duration=+Xo(c,ji(a),v,S,y),M.delay=(+Xo(h,ji(a),v,S,y)||0)-a._delay,!d&&E===1&&M.delay)a._delay=h=M.delay,a._start+=h,M.delay=0;w.to(S,M,A?A(v,S,y):0),w._ease=ue.none}w.duration()?c=h=0:a.timeline=0}else if(_){Wo(Wn(w.vars.defaults,{ease:"none"})),w._ease=sr(_.ease||s.ease||"none");var L=0,O,F,G;if(yn(_))_.forEach(function(X){return w.to(y,X,">")}),w.duration();else{M={};for(g in _)g==="ease"||g==="easeEach"||UM(g,_[g],M,_.easeEach);for(g in M){O=M[g].sort(function(X,N){return X.t-N.t}),L=0;for(v=0;v<O.length;v++)F=O[v],G={ease:F.e,duration:(F.t-(v?O[v-1].t:0))/100*c},G[g]=F.v,w.to(y,G,L),L+=G.duration}w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||a.duration(c=w.duration())}else a.timeline=0;if(u===!0&&!Ou)bs=ji(a),Ue.killTweensOf(y),bs=0;if(Di(m,ji(a),r),s.reversed&&a.reverse(),s.paused&&a.paused(!0),f||!c&&!_&&a._start===Fe(m._time)&&Gn(f)&&dM(ji(a))&&m.data!=="nested")a._tTime=-ve,a.render(Math.max(0,-h)||0);return p&&Cm(ji(a),p),a}var n=e.prototype;return n.render=function(s,r,o){var a=this._time,l=this._tDur,c=this._dur,h=s<0,f=s>l-ve&&!h?l:s<ve?0:s,d,u,_,x,p,m,y,w;if(!c)pM(this,s,r,o);else if(f!==this._tTime||!s||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,w=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(x*100+s,r,o);if(d=Fe(f%x),f===l)_=this._repeat,d=c;else if(p=Fe(f/x),_=~~p,_&&_===p)d=c,_--;else if(d>c)d=c;if(m=this._yoyo&&_&1,m)d=c-d;if(p=Yr(this._tTime,x),d===a&&!o&&this._initted&&_===p)return this._tTime=f,this;if(_!==p){if(this.vars.repeatRefresh&&!m&&!this._lock&&d!==x&&this._initted)this._lock=o=1,this.render(Fe(x*_),!0).invalidate()._lock=0}}if(!this._initted){if(Pm(this,h?s:d,o,r,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==p))return this;if(c!==this._dur)return this.render(s,r,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var M=v?a:c-a;if(this._inv=v,this._from)this.ratio=1-this.ratio;this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(v?-1:1)/M:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from)this.ratio=y=1-y;if(this._tTime=f,this._time=d,!this._act&&this._ts)this._act=1,this._lazy=0;if(!a&&f&&!r&&!p){if(Jn(this,"onStart"),this._tTime!==f)return this}u=this._pt;while(u)u.r(y,u.d),u=u._next;if(w&&w.render(s<0?s:w._dur*w._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=s),this._onUpdate&&!r)h&&Lu(this,s,r,o),Jn(this,"onUpdate");if(this._repeat&&_!==p&&this.vars.onRepeat&&!r&&this.parent&&Jn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f){if(h&&!this._onUpdate&&Lu(this,s,!0,!0),(s||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Es(this,1),!r&&!(h&&!a)&&(f||a||m))Jn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()}}return this},n.targets=function(){return this._targets},n.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),t.prototype.invalidate.call(this,s)},n.resetTo=function(s,r,o,a,l){Jo||zn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;if(this._initted||Ku(this,c),h=this._ease(c/this._dur),NM(this,s,r,o,a,h,c,l))return this.resetTo(s,r,o,a,1);return Vl(this,0),this.parent||Am(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0)},n.kill=function(s,r){if(r===void 0)r="all";if(!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Go(this):this.scrollTrigger&&this.scrollTrigger.kill(!!hn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,bs&&bs.vars.overwrite!==!0)._first||Go(this),this.parent&&o!==this.timeline.totalDuration()&&Zr(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=s?ci(s):a,c=this._ptLookup,h=this._pt,f,d,u,_,x,p,m;if((!r||r==="all")&&hM(a,l))return r==="all"&&(this._pt=0),Go(this);if(f=this._op=this._op||[],r!=="all"){if(en(r))x={},Pn(r,function(y){return x[y]=1}),r=x;r=FM(a,r)}m=a.length;while(m--)if(~l.indexOf(a[m])){if(d=c[m],r==="all")f[m]=r,_=d,u={};else u=f[m]=f[m]||{},_=r;for(x in _){if(p=d&&d[x],p){if(!("kill"in p.d)||p.d.kill(x)===!0)Qo(this,p,"_pt");delete d[x]}if(u!=="all")u[x]=1}}return this._initted&&!this._pt&&h&&Go(this),this},e.to=function(s,r){return new e(s,r,arguments[2])},e.from=function(s,r){return Vo(1,arguments)},e.delayedCall=function(s,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(s,r,o){return Vo(2,arguments)},e.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(s,r)},e.killTweensOf=function(s,r,o){return Ue.killTweensOf(s,r,o)},e}($o);Wn(Xe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Pn("staggerTo,staggerFrom,staggerFromTo",function(t){Xe[t]=function(){var e=new vn,n=Du.call(arguments,0);return n.splice(t==="staggerFromTo"?5:4,0,0),e[t].apply(e,n)}});var Qu=function(e,n,i){return e[n]=i},Vm=function(e,n,i){return e[n](i)},OM=function(e,n,i,s){return e[n](s.fp,i)},BM=function(e,n,i){return e.setAttribute(n,i)},Xl=function(e,n){return Ge(e[n])?Vm:Gl(e[n])&&e.setAttribute?BM:Qu},Xm=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},kM=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},ju=function(e,n){var i=n._pt,s="";if(!e&&n.b)s=n.b;else if(e===1&&n.e)s=n.e;else{while(i)s=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+s,i=i._next;s+=n.c}n.set(n.t,n.p,s,n)},td=function(e,n){var i=n._pt;while(i)i.r(e,i.d),i=i._next},zM=function(e,n,i,s){var r=this._pt,o;while(r)o=r._next,r.p===s&&r.modifier(e,n,i),r=o},GM=function(e){var n=this._pt,i,s;while(n){if(s=n._next,n.p===e&&!n.op||n.op===e)Qo(this,n,"_pt");else if(!n.dep)i=1;n=s}return!i},HM=function(e,n,i,s){s.mSet(e,n,s.m.call(s.tween,i,s.mt),s)},ed=function(e){var n=e._pt,i,s,r,o;while(n){i=n._next,s=r;while(s&&s.pr>n.pr)s=s._next;if(n._prev=s?s._prev:o)n._prev._next=n;else r=n;if(n._next=s)s._prev=n;else o=n;n=i}e._pt=r},In=function(){function t(n,i,s,r,o,a,l,c,h){if(this.t=i,this.s=r,this.c=o,this.p=s,this.r=a||Xm,this.d=l||this,this.set=c||Qu,this.pr=h||0,this._next=n,n)n._prev=this}var e=t.prototype;return e.modifier=function(i,s,r){this.mSet=this.mSet||this.set,this.set=HM,this.m=i,this.mt=r,this.tween=s},t}();Pn(Wu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(t){return Hu[t]=1});$n.TweenMax=$n.TweenLite=Xe;$n.TimelineLite=$n.TimelineMax=vn;Ue=new vn({sortChildren:!1,defaults:qo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Hn.stringFilter=Yu;var rr=[],Dl={},WM=[],gm=0,VM=0,Au=function(e){return(Dl[e]||WM).map(function(n){return n()})},Ko=function(){var e=Date.now(),n=[];if(e-gm>2)Au("matchMediaInit"),rr.forEach(function(i){var{queries:s,conditions:r}=i,o,a,l,c;for(a in s)if(o=Li.matchMedia(s[a]).matches,o&&(l=1),o!==r[a])r[a]=o,c=1;if(c)i.revert(),l&&n.push(i)}),Au("matchMediaRevert"),n.forEach(function(i){return i.onMatch(i,function(s){return i.add(null,s)})}),gm=e,Au("matchMedia")},qm=function(){function t(n,i){this.selector=i&&Nu(i),this.data=[],this._r=[],this.isReverted=!1,this.id=VM++,n&&this.add(n)}var e=t.prototype;return e.add=function(i,s,r){if(Ge(i))r=s,s=i,i=Ge;var o=this,a=function(){var c=De,h=o.selector,f;return c&&c!==o&&c.data.push(o),r&&(o.selector=Nu(r)),De=o,f=s.apply(o,arguments),Ge(f)&&o._r.push(f),De=c,o.selector=h,o.isReverted=!1,f};return o.last=a,i===Ge?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var s=De;De=null,i(this),De=s},e.getTweens=function(){var i=[];return this.data.forEach(function(s){return s instanceof t?i.push.apply(i,s.getTweens()):s instanceof Xe&&!(s.parent&&s.parent.data==="nested")&&i.push(s)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,s){var r=this;if(i)(function(){var a=r.getTweens(),l=r.data.length,c;while(l--)if(c=r.data[l],c.data==="isFlip")c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)});a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;while(l--)if(c=r.data[l],c instanceof vn){if(c.data!=="nested")c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()}else!(c instanceof Xe)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})();else this.data.forEach(function(a){return a.kill&&a.kill()});if(this.clear(),s){var o=rr.length;while(o--)rr[o].id===this.id&&rr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ko):a.removeEventListener("change",Ko)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},t}(),XM=function(){function t(n){this.contexts=[],this.scope=n,De&&De.data.push(this)}var e=t.prototype;return e.add=function(i,s,r){Ni(i)||(i={matches:i});var o=new qm(0,r||this.scope),a=o.conditions={},l,c,h;De&&!o.selector&&(o.selector=De.selector),this.contexts.push(o),s=o.add("onMatch",s),o.queries=i;for(c in i)if(c==="all")h=1;else if(l=Li.matchMedia(i[c]),l)rr.indexOf(o)<0&&rr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Ko):l.addEventListener("change",Ko),(o._mqs||(o._mqs=[])).push(l);return h&&s(o,function(f){return o.add(null,f)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(s){return s.kill(i,!0)})},t}(),zl={registerPlugin:function(){for(var e=arguments.length,n=Array(e),i=0;i<e;i++)n[i]=arguments[i];n.forEach(function(s){return km(s)})},timeline:function(e){return new vn(e)},getTweensOf:function(e,n){return Ue.getTweensOf(e,n)},getProperty:function(e,n,i,s){en(e)&&(e=ci(e)[0]);var r=ws(e||{}).get,o=i?Em:wm;return i==="native"&&(i=""),!e?e:!n?function(a,l,c){return o((kn[a]&&kn[a].get||r)(e,a,l,c))}:o((kn[n]&&kn[n].get||r)(e,n,i,s))},quickSetter:function(e,n,i){if(e=ci(e),e.length>1){var s=e.map(function(h){return Sn.quickSetter(h,n,i)}),r=s.length;return function(h){var f=r;while(f--)s[f](h)}}e=e[0]||{};var o=kn[n],a=ws(e),l=a.harness&&(a.harness.aliases||{})[n]||n,c=o?function(h){var f=new o;Xr._pt=0,f.init(e,i?h+i:h,Xr,0,[e]),f.render(1,f),Xr._pt&&td(1,Xr)}:a.set(e,l);return o?c:function(h){return c(e,l,i?h+i:h,a,1)}},quickTo:function(e,n,i){var s,r=Sn.to(e,Wn((s={},s[n]="+=0.1",s.paused=!0,s.stagger=0,s),i||{})),o=function(l,c,h){return r.resetTo(n,l,c,h)};return o.tween=r,o},isTweening:function(e){return Ue.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=sr(e.ease,qo.ease)),um(qo,e||{})},config:function(e){return um(Hn,e||{})},registerEffect:function(e){var{name:n,effect:i,plugins:s,defaults:r,extendTimeline:o}=e;if((s||"").split(",").forEach(function(a){return a&&!kn[a]&&!$n[a]&&Yo(n+" effect requires "+a+" plugin.")}),bu[n]=function(a,l,c){return i(ci(a),Wn(l||{},r),c)},o)vn.prototype[n]=function(a,l,c){return this.add(bu[n](a,Ni(l)?l:(c=l)&&{},this),c)}},registerEase:function(e,n){ue[e]=sr(n)},parseEase:function(e,n){return arguments.length?sr(e,n):ue},getById:function(e){return Ue.getById(e)},exportRoot:function(e,n){if(e===void 0)e={};var i=new vn(e),s,r;i.smoothChildTiming=Gn(e.smoothChildTiming),Ue.remove(i),i._dp=0,i._time=i._tTime=Ue._time,s=Ue._first;while(s){if(r=s._next,n||!(!s._dur&&s instanceof Xe&&s.vars.onComplete===s._targets[0]))Di(i,s,s._start-s._delay);s=r}return Di(Ue,i,0),i},context:function(e,n){return e?new qm(e,n):De},matchMedia:function(e){return new XM(e)},matchMediaRefresh:function(){return rr.forEach(function(e){var n=e.conditions,i,s;for(s in n)if(n[s])n[s]=!1,i=1;i&&e.revert()})||Ko()},addEventListener:function(e,n){var i=Dl[e]||(Dl[e]=[]);~i.indexOf(n)||i.push(n)},removeEventListener:function(e,n){var i=Dl[e],s=i&&i.indexOf(n);s>=0&&i.splice(s,1)},utils:{wrap:MM,wrapYoyo:bM,distribute:Dm,random:Fm,snap:Nm,normalize:SM,getUnit:un,clamp:_M,splitColor:zm,toArray:ci,selector:Nu,mapRange:Om,pipe:vM,unitize:yM,interpolate:TM,shuffle:Lm},install:Sm,effects:bu,ticker:zn,updateRoot:vn.updateRoot,plugins:kn,globalTimeline:Ue,core:{PropTween:In,globals:Mm,Tween:Xe,Timeline:vn,Animation:$o,getCache:ws,_removeLinkedListItem:Qo,reverting:function(){return hn},context:function(e){if(e&&De)De.data.push(e),e._ctx=De;return De},suppressOverwrites:function(e){return Ou=e}}};Pn("to,from,fromTo,delayedCall,set,killTweensOf",function(t){return zl[t]=Xe[t]});zn.add(vn.updateRoot);Xr=zl.to({},{duration:0});var qM=function(e,n){var i=e._pt;while(i&&i.p!==n&&i.op!==n&&i.fp!==n)i=i._next;return i},YM=function(e,n){var i=e._targets,s,r,o;for(s in n){r=i.length;while(r--)if(o=e._ptLookup[r][s],o&&(o=o.d)){if(o._pt)o=qM(o,s);o&&o.modifier&&o.modifier(n[s],e,i[r],s)}}},Ru=function(e,n){return{name:e,headless:1,rawVars:1,init:function(s,r,o){o._onInit=function(a){var l,c;if(en(r))l={},Pn(r,function(h){return l[h]=1}),r=l;if(n){l={};for(c in r)l[c]=n(r[c]);r=l}YM(a,r)}}}},Sn=zl.registerPlugin({name:"attr",init:function(e,n,i,s,r){var o,a,l;this.tween=i;for(o in n)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",n[o],s,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,n){var i=n._pt;while(i)hn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,n){var i=n.length;while(i--)this.add(e,i,e[i]||0,n[i],0,0,0,0,0,1)}},Ru("roundProps",Fu),Ru("modifiers"),Ru("snap",Nm))||zl;Xe.version=vn.version=Sn.version="3.15.1";ym=1;Bu()&&Jr();var{Power0:ZM,Power1:JM,Power2:$M,Power3:KM,Power4:QM,Linear:jM,Quad:tb,Cubic:eb,Quart:nb,Quint:ib,Strong:sb,Elastic:rb,Back:ob,SteppedEase:ab,Bounce:lb,Sine:cb,Expo:hb,Circ:ub}=ue;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ym,Rs,Qr,ad,dr,db,Zm,ld,fb=function(){return typeof window<"u"},is={},ur=180/Math.PI,jr=Math.PI/180,Kr=Math.atan2,Jm=1e8,cd=/([A-Z])/g,pb=/(left|right|width|margin|padding|x)/i,mb=/[\s,\(]\S/,Fi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},id=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},gb=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},_b=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},xb=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},vb=function(e,n){var i=n.s+n.c*e;n.set(n.t,n.p,~~(i+(i<0?-0.5:0.5))+n.u,n)},ig=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},sg=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},yb=function(e,n,i){return e.style[n]=i},Sb=function(e,n,i){return e.style.setProperty(n,i)},Mb=function(e,n,i){return e._gsap[n]=i},bb=function(e,n,i){return e._gsap.scaleX=e._gsap.scaleY=i},Tb=function(e,n,i,s,r){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},wb=function(e,n,i,s,r){var o=e._gsap;o[n]=i,o.renderTransform(r,o)},Oe="transform",Vn=Oe+"Origin",Eb=function t(e,n){var i=this,s=this.target,{style:r,_gsap:o}=s;if(e in is&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Fi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=ns(s,a)}):this.tfm[e]=o.x?o[e]:ns(s,e),e===Vn&&(this.tfm.zOrigin=o.zOrigin);else return Fi.transform.split(",").forEach(function(a){return t.call(i,a,n)});if(this.props.indexOf(Oe)>=0)return;if(o.svg)this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Vn,n,"");e=Oe}(r||n)&&this.props.push(e,n,r[e])},rg=function(e){if(e.translate)e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate")},Ab=function(){var e=this.props,n=this.target,{style:i,_gsap:s}=n,r,o;for(r=0;r<e.length;r+=3)if(!e[r+1])e[r+2]?i[e[r]]=e[r+2]:i.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(cd,"-$1").toLowerCase());else if(e[r+1]===2)n[e[r]](e[r+2]);else n[e[r]]=e[r+2];if(this.tfm){for(o in this.tfm)s[o]=this.tfm[o];if(s.svg)s.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"");if(r=ld(),(!r||!r.isStart)&&!i[Oe]){if(rg(i),s.zOrigin&&i[Vn])i[Vn]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform();s.uncache=1}}},og=function(e,n){var i={target:e,props:[],revert:Ab,save:Eb};return e._gsap||Sn.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(s){return i.save(s)}),i},ag,sd=function(e,n){var i=Rs.createElementNS?Rs.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Rs.createElement(e);return i&&i.style?i:Rs.createElement(e)},Kn=function t(e,n,i){var s=getComputedStyle(e);return s[n]||s.getPropertyValue(n.replace(cd,"-$1").toLowerCase())||s.getPropertyValue(n)||!i&&t(e,to(n)||n,1)||""},$m="O,Moz,ms,Ms,Webkit".split(","),to=function(e,n,i){var s=n||dr,r=s.style,o=5;if(e in r&&!i)return e;e=e.charAt(0).toUpperCase()+e.substr(1);while(o--&&!($m[o]+e in r));return o<0?null:(o===3?"ms":o>=0?$m[o]:"")+e},rd=function(){if(fb()&&window.document)Ym=window,Rs=Ym.document,Qr=Rs.documentElement,dr=sd("div")||{style:{}},db=sd("div"),Oe=to(Oe),Vn=Oe+"Origin",dr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ag=!!to("perspective"),ld=Sn.core.reverting,ad=1},Km=function(e){var n=e.ownerSVGElement,i=sd("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),r;s.style.display="block",i.appendChild(s),Qr.appendChild(i);try{r=s.getBBox()}catch(o){}return i.removeChild(s),Qr.removeChild(i),r},Qm=function(e,n){var i=n.length;while(i--)if(e.hasAttribute(n[i]))return e.getAttribute(n[i])},lg=function(e){var n,i;try{n=e.getBBox()}catch(s){n=Km(e),i=1}return n&&(n.width||n.height)||i||(n=Km(e)),n&&!n.width&&!n.x&&!n.y?{x:+Qm(e,["x","cx","x1"])||0,y:+Qm(e,["y","cy","y1"])||0,width:0,height:0}:n},cg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&lg(e))},Ps=function(e,n){if(n){var i=e.style,s;if(n in is&&n!==Vn)n=Oe;if(i.removeProperty){if(s=n.substr(0,2),s==="ms"||n.substr(0,6)==="webkit")n="-"+n;i.removeProperty(s==="--"?n:n.replace(cd,"-$1").toLowerCase())}else i.removeAttribute(n)}},Cs=function(e,n,i,s,r,o){var a=new In(e._pt,n,i,0,1,o?sg:ig);return e._pt=a,a.b=s,a.e=r,e._props.push(i),a},jm={deg:1,rad:1,turn:1},Rb={grid:1,flex:1},Is=function t(e,n,i,s){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=dr.style,l=pb.test(n),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=s==="px",u=s==="%",_,x,p,m;if(s===o||!r||jm[s]||jm[o])return r;if(o!=="px"&&!d&&(r=t(e,n,i,"px")),m=e.getCTM&&cg(e),(u||o==="%")&&(is[n]||~n.indexOf("adius")))return _=m?e.getBBox()[l?"width":"height"]:e[h],He(u?r/_*f:r/100*_);if(a[l?"width":"height"]=f+(d?o:s),x=s!=="rem"&&~n.indexOf("adius")||s==="em"&&e.appendChild&&!c?e:e.parentNode,m)x=(e.ownerSVGElement||{}).parentNode;if(!x||x===Rs||!x.appendChild)x=Rs.body;if(p=x._gsap,p&&u&&p.width&&l&&p.time===zn.time&&!p.uncache)return He(r/p.width*f);else{if(u&&(n==="height"||n==="width")){var y=e.style[n];e.style[n]=f+s,_=e[h],y?e.style[n]=y:Ps(e,n)}else(u||o==="%")&&!Rb[Kn(x,"display")]&&(a.position=Kn(e,"position")),x===e&&(a.position="static"),x.appendChild(dr),_=dr[h],x.removeChild(dr),a.position="absolute";if(l&&u)p=ws(x),p.time=zn.time,p.width=x[h]}return He(d?_*r/f:_&&r?f/_*r:0)},ns=function(e,n,i,s){var r;if(ad||rd(),n in Fi&&n!=="transform"){if(n=Fi[n],~n.indexOf(","))n=n.split(",")[0]}if(is[n]&&n!=="transform")r=na(e,s),r=n!=="transformOrigin"?r[n]:r.svg?r.origin:Yl(Kn(e,Vn))+" "+r.zOrigin+"px";else if(r=e.style[n],!r||r==="auto"||s||~(r+"").indexOf("calc("))r=ql[n]&&ql[n](e,n,i)||Kn(e,n)||Xu(e,n)||(n==="opacity"?1:0);return i&&!~(r+"").trim().indexOf(" ")?Is(e,n,r,i)+i:r},Cb=function(e,n,i,s){if(!i||i==="none"){var r=to(n,e,1),o=r&&Kn(e,r,1);if(o&&o!==i)n=r,i=o;else if(n==="borderColor")i=Kn(e,"borderTopColor")}var a=new In(this._pt,e.style,n,0,1,ju),l=0,c=0,h,f,d,u,_,x,p,m,y,w,v,M;if(a.b=i,a.e=s,i+="",s+="",s.substring(0,6)==="var(--")s=Kn(e,s.substring(4,s.indexOf(")")));if(s==="auto")x=e.style[n],e.style[n]=s,s=Kn(e,n)||s,x?e.style[n]=x:Ps(e,n);if(h=[i,s],Yu(h),i=h[0],s=h[1],d=i.match(or)||[],M=s.match(or)||[],M.length){while(f=or.exec(s)){if(p=f[0],y=s.substring(l,f.index),_)_=(_+1)%5;else if(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")_=1;if(p!==(x=d[c++]||"")){if(u=parseFloat(x)||0,v=x.substr((u+"").length),p.charAt(1)==="="&&(p=ar(u,p)+v),m=parseFloat(p),w=p.substr((m+"").length),l=or.lastIndex-w.length,!w){if(w=w||Hn.units[n]||v,l===s.length)s+=w,a.e+=w}if(v!==w)u=Is(e,n,x,w)||0;a._pt={_next:a._pt,p:y||c===1?y:",",s:u,c:m-u,m:_&&_<4||n==="zIndex"?Math.round:0}}}a.c=l<s.length?s.substring(l,s.length):""}else a.r=n==="display"&&s==="none"?sg:ig;return zu.test(s)&&(a.e=0),this._pt=a,a},tg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Pb=function(e){var n=e.split(" "),i=n[0],s=n[1]||"50%";if(i==="top"||i==="bottom"||s==="left"||s==="right")e=i,i=s,s=e;return n[0]=tg[i]||i,n[1]=tg[s]||s,n.join(" ")},Ib=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var i=n.t,s=i.style,r=n.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else{r=r.split(","),c=r.length;while(--c>-1){if(a=r[c],is[a])l=1,a=a==="transformOrigin"?Vn:Oe;Ps(i,a)}}if(l){if(Ps(i,Oe),o)o.svg&&i.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",na(i,1),o.uncache=1,rg(s)}}},ql={clearProps:function(e,n,i,s,r){if(r.data!=="isFromStart"){var o=e._pt=new In(e._pt,n,i,0,0,Ib);return o.u=s,o.pr=-10,o.tween=r,e._props.push(i),1}}},ea=[1,0,0,1,0,0],hg={},ug=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},eg=function(e){var n=Kn(e,Oe);return ug(n)?ea:n.substr(7).match(ku).map(He)},hd=function(e,n){var i=e._gsap||ws(e),s=e.style,r=eg(e),o,a,l,c;if(i.svg&&e.getAttribute("transform"))return l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ea:r;else if(r===ea&&!e.offsetParent&&e!==Qr&&!i.svg){if(l=s.display,s.display="block",o=e.parentNode,!o||!e.offsetParent&&!e.getBoundingClientRect().width)c=1,a=e.nextElementSibling,Qr.appendChild(e);if(r=eg(e),l?s.display=l:Ps(e,"display"),c)a?o.insertBefore(e,a):o?o.appendChild(e):Qr.removeChild(e)}return n&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r},od=function(e,n,i,s,r,o){var a=e._gsap,l=r||hd(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,u=l[0],_=l[1],x=l[2],p=l[3],m=l[4],y=l[5],w=n.split(" "),v=parseFloat(w[0])||0,M=parseFloat(w[1])||0,E,g,S,A;if(!i)E=lg(e),v=E.x+(~w[0].indexOf("%")?v/100*E.width:v),M=E.y+(~(w[1]||w[0]).indexOf("%")?M/100*E.height:M);else if(l!==ea&&(g=u*p-_*x))S=v*(p/g)+M*(-x/g)+(x*y-p*m)/g,A=v*(-_/g)+M*(u/g)-(u*y-_*m)/g,v=S,M=A;if(s||s!==!1&&a.smooth)m=v-c,y=M-h,a.xOffset=f+(m*u+y*x)-m,a.yOffset=d+(m*_+y*p)-y;else a.xOffset=a.yOffset=0;if(a.xOrigin=v,a.yOrigin=M,a.smooth=!!s,a.origin=n,a.originIsAbsolute=!!i,e.style[Vn]="0px 0px",o)Cs(o,a,"xOrigin",c,v),Cs(o,a,"yOrigin",h,M),Cs(o,a,"xOffset",f,a.xOffset),Cs(o,a,"yOffset",d,a.yOffset);e.setAttribute("data-svg-origin",v+" "+M)},na=function(e,n){var i=e._gsap||new Zu(e);if("x"in i&&!n&&!i.uncache)return i;var s=e.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Kn(e,Vn)||"0",h,f,d,u,_,x,p,m,y,w,v,M,E,g,S,A,P,D,L,O,F,G,X,N,q,H,C,ct,_t,j,tt,dt;if(h=f=d=x=p=m=y=w=v=0,u=_=1,i.svg=!!(e.getCTM&&cg(e)),l.translate){if(l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")s[Oe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Oe]!=="none"?l[Oe]:"");s.scale=s.rotate=s.translate="none"}if(g=hd(e,i.svg),i.svg){if(i.uncache)q=e.getBBox(),c=i.xOrigin-q.x+"px "+(i.yOrigin-q.y)+"px",N="";else N=!n&&e.getAttribute("data-svg-origin");od(e,N||c,!!N||i.originIsAbsolute,i.smooth!==!1,g)}if(M=i.xOrigin||0,E=i.yOrigin||0,g!==ea){if(D=g[0],L=g[1],O=g[2],F=g[3],h=G=g[4],f=X=g[5],g.length===6){if(u=Math.sqrt(D*D+L*L),_=Math.sqrt(F*F+O*O),x=D||L?Kr(L,D)*ur:0,y=O||F?Kr(O,F)*ur+x:0,y&&(_*=Math.abs(Math.cos(y*jr))),i.svg)h-=M-(M*D+E*O),f-=E-(M*L+E*F)}else{if(dt=g[6],j=g[7],C=g[8],ct=g[9],_t=g[10],tt=g[11],h=g[12],f=g[13],d=g[14],S=Kr(dt,_t),p=S*ur,S)A=Math.cos(-S),P=Math.sin(-S),N=G*A+C*P,q=X*A+ct*P,H=dt*A+_t*P,C=G*-P+C*A,ct=X*-P+ct*A,_t=dt*-P+_t*A,tt=j*-P+tt*A,G=N,X=q,dt=H;if(S=Kr(-O,_t),m=S*ur,S)A=Math.cos(-S),P=Math.sin(-S),N=D*A-C*P,q=L*A-ct*P,H=O*A-_t*P,tt=F*P+tt*A,D=N,L=q,O=H;if(S=Kr(L,D),x=S*ur,S)A=Math.cos(S),P=Math.sin(S),N=D*A+L*P,q=G*A+X*P,L=L*A-D*P,X=X*A-G*P,D=N,G=q;if(p&&Math.abs(p)+Math.abs(x)>359.9)p=x=0,m=180-m;u=He(Math.sqrt(D*D+L*L+O*O)),_=He(Math.sqrt(X*X+dt*dt)),S=Kr(G,X),y=Math.abs(S)>0.0002?S*ur:0,v=tt?1/(tt<0?-tt:tt):0}if(i.svg)N=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!ug(Kn(e,Oe)),N&&e.setAttribute("transform",N)}if(Math.abs(y)>90&&Math.abs(y)<270)if(r)u*=-1,y+=x<=0?180:-180,x+=x<=0?180:-180;else _*=-1,y+=y<=0?180:-180;if(n=n||i.uncache,i.x=h-((i.xPercent=h&&(!n&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=f-((i.yPercent=f&&(!n&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=He(u),i.scaleY=He(_),i.rotation=He(x)+a,i.rotationX=He(p)+a,i.rotationY=He(m)+a,i.skewX=y+a,i.skewY=w+a,i.transformPerspective=v+o,i.zOrigin=parseFloat(c.split(" ")[2])||!n&&i.zOrigin||0)s[Vn]=Yl(c);return i.xOffset=i.yOffset=0,i.force3D=Hn.force3D,i.renderTransform=i.svg?Db:ag?dg:Lb,i.uncache=0,i},Yl=function(e){return(e=e.split(" "))[0]+" "+e[1]},nd=function(e,n,i){var s=un(n);return He(parseFloat(n)+parseFloat(Is(e,"x",i+"px",s)))+s},Lb=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,dg(e,n)},cr="0deg",ta="0px",hr=") ",dg=function(e,n){var i=n||this,{xPercent:s,yPercent:r,x:o,y:a,z:l,rotation:c,rotationY:h,rotationX:f,skewX:d,skewY:u,scaleX:_,scaleY:x,transformPerspective:p,force3D:m,target:y,zOrigin:w}=i,v="",M=m==="auto"&&e&&e!==1||m===!0;if(w&&(f!==cr||h!==cr)){var E=parseFloat(h)*jr,g=Math.sin(E),S=Math.cos(E),A;E=parseFloat(f)*jr,A=Math.cos(E),o=nd(y,o,g*A*-w),a=nd(y,a,-Math.sin(E)*-w),l=nd(y,l,S*A*-w+w)}if(p!==ta)v+="perspective("+p+hr;if(s||r)v+="translate("+s+"%, "+r+"%) ";if(M||o!==ta||a!==ta||l!==ta)v+=l!==ta||M?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+hr;if(c!==cr)v+="rotate("+c+hr;if(h!==cr)v+="rotateY("+h+hr;if(f!==cr)v+="rotateX("+f+hr;if(d!==cr||u!==cr)v+="skew("+d+", "+u+hr;if(_!==1||x!==1)v+="scale("+_+", "+x+hr;y.style[Oe]=v||"translate(0, 0)"},Db=function(e,n){var i=n||this,{xPercent:s,yPercent:r,x:o,y:a,rotation:l,skewX:c,skewY:h,scaleX:f,scaleY:d,target:u,xOrigin:_,yOrigin:x,xOffset:p,yOffset:m,forceCSS:y}=i,w=parseFloat(o),v=parseFloat(a),M,E,g,S,A;if(l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h)h=parseFloat(h),c+=h,l+=h;if(l||c){if(l*=jr,c*=jr,M=Math.cos(l)*f,E=Math.sin(l)*f,g=Math.sin(l-c)*-d,S=Math.cos(l-c)*d,c){if(h*=jr,A=Math.tan(c-h),A=Math.sqrt(1+A*A),g*=A,S*=A,h)A=Math.tan(h),A=Math.sqrt(1+A*A),M*=A,E*=A}M=He(M),E=He(E),g=He(g),S=He(S)}else M=f,S=d,E=g=0;if(w&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))w=Is(u,"x",o,"px"),v=Is(u,"y",a,"px");if(_||x||p||m)w=He(w+_-(_*M+x*g)+p),v=He(v+x-(_*E+x*S)+m);if(s||r)A=u.getBBox(),w=He(w+s/100*A.width),v=He(v+r/100*A.height);A="matrix("+M+","+E+","+g+","+S+","+w+","+v+")",u.setAttribute("transform",A),y&&(u.style[Oe]=A)},Nb=function(e,n,i,s,r){var o=360,a=en(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?ur:1),c=l-s,h=s+c+"deg",f,d;if(a){if(f=r.split("_")[1],f==="short"){if(c%=o,c!==c%(o/2))c+=c<0?o:-o}if(f==="cw"&&c<0)c=(c+o*Jm)%o-~~(c/o)*o;else if(f==="ccw"&&c>0)c=(c-o*Jm)%o-~~(c/o)*o}return e._pt=d=new In(e._pt,n,i,s,c,gb),d.e=h,d.u="deg",e._props.push(i),d},ng=function(e,n){for(var i in n)e[i]=n[i];return e},Fb=function(e,n,i){var s=ng({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,f,d,u,_;if(s.svg)c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Oe]=n,a=na(i,1),Ps(i,Oe),i.setAttribute("transform",c);else c=getComputedStyle(i)[Oe],o[Oe]=n,a=na(i,1),o[Oe]=c;for(l in is)if(c=s[l],h=a[l],c!==h&&r.indexOf(l)<0)u=un(c),_=un(h),f=u!==_?Is(i,l,c,_):parseFloat(c),d=parseFloat(h),e._pt=new In(e._pt,a,l,f,d-f,id),e._pt.u=_||0,e._props.push(l);ng(a,s)};Pn("padding,margin,Width,Radius",function(t,e){var n="Top",i="Right",s="Bottom",r="Left",o=(e<3?[n,i,s,r]:[n+r,n+i,s+i,s+r]).map(function(a){return e<2?t+a:"border"+a+t});ql[e>1?"border"+t:t]=function(a,l,c,h,f){var d,u;if(arguments.length<4)return d=o.map(function(_){return ns(a,_,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},o.forEach(function(_,x){return u[_]=d[x]=d[x]||d[(x-1)/2|0]}),a.init(l,u,f)}});var ud={name:"css",register:rd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,i,s,r){var o=this._props,a=e.style,l=i.vars.startAt,c,h,f,d,u,_,x,p,m,y,w,v,M,E,g,S,A;ad||rd(),this.styles=this.styles||og(e),S=this.styles.props,this.tween=i;for(x in n){if(x==="autoRound")continue;if(h=n[x],kn[x]&&$u(x,n,i,s,e,r))continue;if(u=typeof h,_=ql[x],u==="function")h=h.call(i,s,e,r),u=typeof h;if(u==="string"&&~h.indexOf("random("))h=$r(h);if(_)_(this,e,x,h,i)&&(g=1);else if(x.substr(0,2)==="--"){if(c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),h+="",ts.lastIndex=0,!ts.test(c))p=un(c),m=un(h),m?p!==m&&(c=Is(e,x,c,m)+m):p&&(h+=p);this.add(a,"setProperty",c,h,s,r,0,0,x),o.push(x),S.push(x,0,a[x])}else if(u!=="undefined"){if(l&&x in l)c=typeof l[x]==="function"?l[x].call(i,s,e,r):l[x],en(c)&&~c.indexOf("random(")&&(c=$r(c)),un(c+"")||c==="auto"||(c+=Hn.units[x]||un(ns(e,x))||""),(c+"").charAt(1)==="="&&(c=ns(e,x));else c=ns(e,x);if(d=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),f=parseFloat(h),x in Fi){if(x==="autoAlpha"){if(d===1&&ns(e,"visibility")==="hidden"&&f)d=0;S.push("visibility",0,a.visibility),Cs(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)}if(x!=="scale"&&x!=="transform")x=Fi[x],~x.indexOf(",")&&(x=x.split(",")[0])}if(w=x in is,w){if(this.styles.save(x),A=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=Kn(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var P=e.style.perspective;e.style.perspective=h,h=Kn(e,"perspective"),P?e.style.perspective=P:Ps(e,"perspective")}f=parseFloat(h)}if(!v)M=e._gsap,M.renderTransform&&!n.parseTransform||na(e,n.parseTransform),E=n.smoothOrigin!==!1&&M.smooth,v=this._pt=new In(this._pt,a,Oe,0,1,M.renderTransform,M,0,-1),v.dep=1;if(x==="scale")this._pt=new In(this._pt,M,"scaleY",M.scaleY,(y?ar(M.scaleY,y+f):f)-M.scaleY||0,id),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){if(S.push(Vn,0,a[Vn]),h=Pb(h),M.svg)od(e,h,0,E,0,this);else m=parseFloat(h.split(" ")[2])||0,m!==M.zOrigin&&Cs(this,M,"zOrigin",M.zOrigin,m),Cs(this,a,x,Yl(c),Yl(h));continue}else if(x==="svgOrigin"){od(e,h,1,E,0,this);continue}else if(x in hg){Nb(this,M,x,d,y?ar(d,y+h):h);continue}else if(x==="smoothOrigin"){Cs(this,M,"smooth",M.smooth,h);continue}else if(x==="force3D"){M[x]=h;continue}else if(x==="transform"){Fb(this,h,e);continue}}else if(!(x in a))x=to(x)||x;if(w||(f||f===0)&&(d||d===0)&&!mb.test(h)&&x in a){if(p=(c+"").substr((d+"").length),f||(f=0),m=un(h)||(x in Hn.units?Hn.units[x]:p),p!==m&&(d=Is(e,x,c,m)),this._pt=new In(this._pt,w?M:a,x,d,(y?ar(d,y+f):f)-d,!w&&(m==="px"||x==="zIndex")&&n.autoRound!==!1?vb:id),this._pt.u=m||0,w&&A!==h)this._pt.b=c,this._pt.e=A,this._pt.r=xb;else if(p!==m&&m!=="%")this._pt.b=c,this._pt.r=_b}else if(!(x in a)){if(x in e)this.add(e,x,c||e[x],y?y+h:h,s,r);else if(x!=="parseTransform"){Hl(x,h);continue}}else Cb.call(this,e,x,c,y?y+h:h);w||(x in a?S.push(x,0,a[x]):typeof e[x]==="function"?S.push(x,2,e[x]()):S.push(x,1,c||e[x])),o.push(x)}}g&&ed(this)},render:function(e,n){if(n.tween._time||!ld()){var i=n._pt;while(i)i.r(e,i.d),i=i._next}else n.styles.revert()},get:ns,aliases:Fi,getSetter:function(e,n,i){var s=Fi[n];return s&&s.indexOf(",")<0&&(n=s),n in is&&n!==Vn&&(e._gsap.x||ns(e,"x"))?i&&Zm===i?n==="scale"?bb:Mb:(Zm=i||{})&&(n==="scale"?Tb:wb):e.style&&!Gl(e.style[n])?yb:~n.indexOf("-")?Sb:Xl(e,n)},core:{_removeProperty:Ps,_getMatrix:hd}};Sn.utils.checkPrefix=to;Sn.core.getStyleSaver=og;(function(t,e,n,i){var s=Pn(t+","+e+","+n,function(r){is[r]=1});Pn(e,function(r){Hn.units[r]="deg",hg[r]=1}),Fi[s[13]]=t+","+e,Pn(i,function(r){var o=r.split(":");Fi[o[1]]=s[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Pn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(t){Hn.units[t]="px"});Sn.registerPlugin(ud);var yi=Sn.registerPlugin(ud)||Sn,dA=yi.core.Tween;function fg(t,e){for(var n=0;n<e.length;n++){var i=e[n];if(i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i)i.writable=!0;Object.defineProperty(t,i.key,i)}}function Ub(t,e,n){if(e)fg(t.prototype,e);if(n)fg(t,n);return t}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var dn,$l,Ob,Xn,Ls,Ds,no,mg,fr,io,gg,ss,Si,_g,xg=function(){return dn||typeof window<"u"&&(dn=window.gsap)&&dn.registerPlugin&&dn},vg=1,eo=[],jt=[],Mi=[],sa=Date.now,dd=function(e,n){return n},Bb=function(){var e=io.core,n=e.bridge||{},{_scrollers:i,_proxies:s}=e;i.push.apply(i,jt),s.push.apply(s,Mi),jt=i,Mi=s,dd=function(o,a){return n[o](a)}},os=function(e,n){return~Mi.indexOf(e)&&Mi[Mi.indexOf(e)+1][n]},ra=function(e){return!!~gg.indexOf(e)},Dn=function(e,n,i,s,r){return e.addEventListener(n,i,{passive:s!==!1,capture:!!r})},Ln=function(e,n,i,s){return e.removeEventListener(n,i,!!s)},Zl="scrollLeft",Jl="scrollTop",fd=function(){return ss&&ss.isPressed||jt.cache++},Kl=function(e,n){var i=function s(r){if(r||r===0){vg&&Xn.history.scrollRestoration!=="manual"&&(Xn.history.scrollRestoration="manual");var o=ss&&ss.isPressed;r=s.v=Math.round(r)||(ss&&ss.iOS?1:0),e(r),s.cacheID=jt.cache,o&&dd("ss",r)}else if(n||jt.cache!==s.cacheID||dd("ref"))s.cacheID=jt.cache,s.v=e();return s.v+s.offset};return i.offset=0,e&&i},Mn={s:Zl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Kl(function(t){return arguments.length?Xn.scrollTo(t,Je.sc()):Xn.pageXOffset||Ls[Zl]||Ds[Zl]||no[Zl]||0})},Je={s:Jl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Mn,sc:Kl(function(t){return arguments.length?Xn.scrollTo(Mn.sc(),t):Xn.pageYOffset||Ls[Jl]||Ds[Jl]||no[Jl]||0})},Nn=function(e,n){return(n&&n._ctx&&n._ctx.selector||dn.utils.toArray)(e)[0]||(typeof e==="string"&&dn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},kb=function(e,n){var i=n.length;while(i--)if(n[i]===e||n[i].contains(e))return!0;return!1},rs=function(e,n){var{s:i,sc:s}=n;ra(e)&&(e=Ls.scrollingElement||Ds);var r=jt.indexOf(e),o=s===Je.sc?1:2;!~r&&(r=jt.push(e)-1),jt[r+o]||Dn(e,"scroll",fd);var a=jt[r+o],l=a||(jt[r+o]=Kl(os(e,i),!0)||(ra(e)?s:Kl(function(c){return arguments.length?e[i]=c:e[i]})));return l.target=e,a||(l.smooth=dn.getProperty(e,"scrollBehavior")==="smooth"),l},Ql=function(e,n,i){var s=e,r=e,o=sa(),a=o,l=n||50,c=Math.max(500,l*3),h=function(_,x){var p=sa();if(x||p-o>l)r=s,s=_,a=o,o=p;else if(i)s+=_;else s=r+(_-r)/(p-a)*(o-a)},f=function(){r=s=i?0:s,a=o=0},d=function(_){var x=a,p=r,m=sa();return(_||_===0)&&_!==s&&h(_),o===a||m-a>c?0:(s+(i?p:-p))/((i?m:o)-x)*1000};return{update:h,reset:f,getVelocity:d}},ia=function(e,n){return n&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},pg=function(e){var n=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(n)>=Math.abs(i)?n:i},yg=function(){io=dn.core.globals().ScrollTrigger,io&&io.core&&Bb()},Sg=function(e){if(dn=e||xg(),!$l&&dn&&typeof document<"u"&&document.body)Xn=window,Ls=document,Ds=Ls.documentElement,no=Ls.body,gg=[Xn,Ls,Ds,no],Ob=dn.utils.clamp,_g=dn.core.context||function(){},fr="onpointerenter"in no?"pointer":"mouse",mg=We.isTouch=Xn.matchMedia&&Xn.matchMedia("(hover: none), (pointer: coarse)").matches?1:("ontouchstart"in Xn)||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Si=We.eventTypes=("ontouchstart"in Ds?"touchstart,touchmove,touchcancel,touchend":!("onpointerdown"in Ds)?"mousedown,mousemove,mouseup,mouseup":"pointerdown,pointermove,pointercancel,pointerup").split(","),setTimeout(function(){return vg=0},500),$l=1;return io||yg(),$l};Mn.op=Je;jt.cache=0;var We=function(){function t(n){this.init(n)}var e=t.prototype;return e.init=function(i){$l||Sg(dn)||console.warn("Please gsap.registerPlugin(Observer)"),io||yg();var{tolerance:s,dragMinimum:r,type:o,target:a,lineHeight:l,debounce:c,preventDefault:h,onStop:f,onStopDelay:d,ignore:u,wheelSpeed:_,event:x,onDragStart:p,onDragEnd:m,onDrag:y,onPress:w,onRelease:v,onRight:M,onLeft:E,onUp:g,onDown:S,onChangeX:A,onChangeY:P,onChange:D,onToggleX:L,onToggleY:O,onHover:F,onHoverEnd:G,onMove:X,ignoreCheck:N,isNormalizer:q,onGestureStart:H,onGestureEnd:C,onWheel:ct,onEnable:_t,onDisable:j,onClick:tt,scrollSpeed:dt,capture:wt,allowClicks:yt,lockAxis:vt,onLockAxis:Xt}=i;this.target=a=Nn(a)||Ds,this.vars=i,u&&(u=dn.utils.toArray(u)),s=s||0.000000001,r=r||0,_=_||1,dt=dt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Xn.getComputedStyle(no).lineHeight)||22);var Gt,Nt,$t,J,Rt,Ot,It,Y=this,zt=0,re=0,ye=i.passive||!h&&i.passive!==!1,Ht=rs(a,Mn),Se=rs(a,Je),B=Ht(),Me=Se(),Vt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Si[0]==="pointerdown",me=ra(a),ut=a.ownerDocument||Ls,ie=[0,0,0],Ft=[0,0,0],Bt=0,Be=function(){return Bt=sa()},R=function(rt,at){return(Y.event=rt)&&u&&kb(rt.target,u)||at&&Vt&&rt.pointerType!=="touch"||N&&N(rt,at)},b=function(){Y._vx.reset(),Y._vy.reset(),Nt.pause(),f&&f(Y)},z=function(){var rt=Y.deltaX=pg(ie),at=Y.deltaY=pg(Ft),lt=Math.abs(rt)>=s,ft=Math.abs(at)>=s;if(D&&(lt||ft)&&D(Y,rt,at,ie,Ft),lt)M&&Y.deltaX>0&&M(Y),E&&Y.deltaX<0&&E(Y),A&&A(Y),L&&Y.deltaX<0!==zt<0&&L(Y),zt=Y.deltaX,ie[0]=ie[1]=ie[2]=0;if(ft)S&&Y.deltaY>0&&S(Y),g&&Y.deltaY<0&&g(Y),P&&P(Y),O&&Y.deltaY<0!==re<0&&O(Y),re=Y.deltaY,Ft[0]=Ft[1]=Ft[2]=0;if(J||$t){if(X&&X(Y),$t)p&&$t===1&&p(Y),y&&y(Y),$t=0;J=!1}if(Ot&&!(Ot=!1)&&Xt&&Xt(Y),Rt)ct(Y),Rt=!1;Gt=0},ht=function(rt,at,lt){ie[lt]+=rt,Ft[lt]+=at,Y._vx.update(rt),Y._vy.update(at),c?Gt||(Gt=requestAnimationFrame(z)):z()},it=function(rt,at){if(vt&&!It)Y.axis=It=Math.abs(rt)>Math.abs(at)?"x":"y",Ot=!0;if(It!=="y")ie[2]+=rt,Y._vx.update(rt,!0);if(It!=="x")Ft[2]+=at,Y._vy.update(at,!0);c?Gt||(Gt=requestAnimationFrame(z)):z()},gt=function(rt){if(R(rt,1))return;rt=ia(rt,h);var at=rt.clientX,lt=rt.clientY,ft=at-Y.x,nt=lt-Y.y,Tt=Y.isDragging;if(Y.x=at,Y.y=lt,Tt||(ft||nt)&&(Math.abs(Y.startX-at)>=r||Math.abs(Y.startY-lt)>=r))$t||($t=Tt?2:1),Tt||(Y.isDragging=!0),it(ft,nt)},xt=Y.onPress=function(st){if(R(st,1)||st&&st.button)return;Y.axis=It=null,Nt.pause(),Y.isPressed=!0,st=ia(st),zt=re=0,Y.startX=Y.x=st.clientX,Y.startY=Y.y=st.clientY,Y._vx.reset(),Y._vy.reset(),Dn(q?a:ut,Si[1],gt,ye,!0),Y.deltaX=Y.deltaY=0,w&&w(Y)},k=Y.onRelease=function(st){if(R(st,1))return;Ln(q?a:ut,Si[1],gt,!0);var rt=!isNaN(Y.y-Y.startY),at=Y.isDragging,lt=at&&(Math.abs(Y.x-Y.startX)>3||Math.abs(Y.y-Y.startY)>3),ft=ia(st);if(!lt&&rt){if(Y._vx.reset(),Y._vy.reset(),h&&yt)dn.delayedCall(0.08,function(){if(sa()-Bt>300&&!st.defaultPrevented){if(st.target.click)st.target.click();else if(ut.createEvent){var nt=ut.createEvent("MouseEvents");nt.initMouseEvent("click",!0,!0,Xn,1,ft.screenX,ft.screenY,ft.clientX,ft.clientY,!1,!1,!1,!1,0,null),st.target.dispatchEvent(nt)}}})}Y.isDragging=Y.isGesturing=Y.isPressed=!1,f&&at&&!q&&Nt.restart(!0),$t&&z(),m&&at&&m(Y),v&&v(Y,lt)},et=function(rt){return rt.touches&&rt.touches.length>1&&(Y.isGesturing=!0)&&H(rt,Y.isDragging)},mt=function(){return(Y.isGesturing=!1)||C(Y)},Ct=function(rt){if(R(rt))return;var at=Ht(),lt=Se();ht((at-B)*dt,(lt-Me)*dt,1),B=at,Me=lt,f&&Nt.restart(!0)},I=function(rt){if(R(rt))return;rt=ia(rt,h),ct&&(Rt=!0);var at=(rt.deltaMode===1?l:rt.deltaMode===2?Xn.innerHeight:1)*_;ht(rt.deltaX*at,rt.deltaY*at,0),f&&!q&&Nt.restart(!0)},Q=function(rt){if(R(rt))return;var{clientX:at,clientY:lt}=rt,ft=at-Y.x,nt=lt-Y.y;Y.x=at,Y.y=lt,J=!0,f&&Nt.restart(!0),(ft||nt)&&it(ft,nt)},ot=function(rt){Y.event=rt,F(Y)},pt=function(rt){Y.event=rt,G(Y)},bt=function(rt){return R(rt)||ia(rt,h)&&tt(Y)};Nt=Y._dc=dn.delayedCall(d||0.25,b).pause(),Y.deltaX=Y.deltaY=0,Y._vx=Ql(0,50,!0),Y._vy=Ql(0,50,!0),Y.scrollX=Ht,Y.scrollY=Se,Y.isDragging=Y.isGesturing=Y.isPressed=!1,_g(this),Y.enable=function(st){if(!Y.isEnabled){if(Dn(me?ut:a,"scroll",fd),o.indexOf("scroll")>=0&&Dn(me?ut:a,"scroll",Ct,ye,wt),o.indexOf("wheel")>=0&&Dn(a,"wheel",I,ye,wt),o.indexOf("touch")>=0&&mg||o.indexOf("pointer")>=0)Dn(a,Si[0],xt,ye,wt),Dn(ut,Si[2],k),Dn(ut,Si[3],k),yt&&Dn(a,"click",Be,!0,!0),tt&&Dn(a,"click",bt),H&&Dn(ut,"gesturestart",et),C&&Dn(ut,"gestureend",mt),F&&Dn(a,fr+"enter",ot),G&&Dn(a,fr+"leave",pt),X&&Dn(a,fr+"move",Q);Y.isEnabled=!0,Y.isDragging=Y.isGesturing=Y.isPressed=J=$t=!1,Y._vx.reset(),Y._vy.reset(),B=Ht(),Me=Se(),st&&st.type&&xt(st),_t&&_t(Y)}return Y},Y.disable=function(){if(Y.isEnabled){if(eo.filter(function(st){return st!==Y&&ra(st.target)}).length||Ln(me?ut:a,"scroll",fd),Y.isPressed)Y._vx.reset(),Y._vy.reset(),Ln(q?a:ut,Si[1],gt,!0);Ln(me?ut:a,"scroll",Ct,wt),Ln(a,"wheel",I,wt),Ln(a,Si[0],xt,wt),Ln(ut,Si[2],k),Ln(ut,Si[3],k),Ln(a,"click",Be,!0),Ln(a,"click",bt),Ln(ut,"gesturestart",et),Ln(ut,"gestureend",mt),Ln(a,fr+"enter",ot),Ln(a,fr+"leave",pt),Ln(a,fr+"move",Q),Y.isEnabled=Y.isPressed=Y.isDragging=!1,j&&j(Y)}},Y.kill=Y.revert=function(){Y.disable();var st=eo.indexOf(Y);st>=0&&eo.splice(st,1),ss===Y&&(ss=0)},eo.push(Y),q&&ra(a)&&(ss=Y),Y.enable(x)},Ub(t,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),t}();We.version="3.15.1";We.create=function(t){return new We(t)};We.register=Sg;We.getAll=function(){return eo.slice()};We.getById=function(t){return eo.filter(function(e){return e.vars.id===t})[0]};xg()&&dn.registerPlugin(We);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Pt,ao,ne,xe,ti,ge,Ad,pc,xa,da,aa,jl,bn,_c,yd,Un,Mg,bg,lo,kg,pd,zg,Fn,Sd,Gg,Hg,Ns,Md,Rd,co,Cd,Fs,bd,md,tc=1,Tn=Date.now,gd=Tn(),di=0,la=0,Tg=function(e,n,i){var s=jn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+n+"Clamp"]=s,s?e.substr(6,e.length-7):e},wg=function(e,n){return n&&(!jn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},zb=function t(){return la&&requestAnimationFrame(t)},Eg=function(){return _c=1},Ag=function(){return _c=0},Ui=function(e){return e},ca=function(e){return Math.round(e*1e5)/1e5||0},Wg=function(){return typeof window<"u"},Vg=function(){return Pt||Wg()&&(Pt=window.gsap)&&Pt.registerPlugin&&Pt},vr=function(e){return!!~Ad.indexOf(e)},Xg=function(e){return(e==="Height"?Cd:ne["inner"+e])||ti["client"+e]||ge["client"+e]},qg=function(e){return os(e,"getBoundingClientRect")||(vr(e)?function(){return fc.width=ne.innerWidth,fc.height=Cd,fc}:function(){return as(e)})},Gb=function(e,n,i){var{d:s,d2:r,a:o}=i;return(o=os(e,"getBoundingClientRect"))?function(){return o()[s]}:function(){return(n?Xg(r):e["client"+r])||0}},Hb=function(e,n){return!n||~Mi.indexOf(e)?qg(e):function(){return fc}},Oi=function(e,n){var{s:i,d2:s,d:r,a:o}=n;return Math.max(0,(i="scroll"+s)&&(o=os(e,i))?o()-qg(e)()[r]:vr(e)?(ti[i]||ge[i])-Xg(s):e[i]-e["offset"+s])},ec=function(e,n){for(var i=0;i<lo.length;i+=3)(!n||~n.indexOf(lo[i+1]))&&e(lo[i],lo[i+1],lo[i+2])},jn=function(e){return typeof e==="string"},wn=function(e){return typeof e==="function"},ha=function(e){return typeof e==="number"},pr=function(e){return typeof e==="object"},oa=function(e,n,i){return e&&e.progress(n?0:1)&&i&&e.pause()},so=function(e,n,i){if(e.enabled){var s=e._ctx?e._ctx.add(function(){return n(e,i)}):n(e,i);s&&s.totalTime&&(e.callbackAnimation=s)}},ro=Math.abs,Yg="left",Zg="top",Pd="right",Id="bottom",gr="width",_r="height",fa="Right",pa="Left",ma="Top",ga="Bottom",$e="padding",hi="margin",uo="Width",Ld="Height",nn="px",ui=function(e){return ne.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Wb=function(e){var n=ui(e).position;e.style.position=n==="absolute"||n==="fixed"?n:"relative"},Rg=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},as=function(e,n){var i=n&&ui(e)[yd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Pt.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),s=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),s},mc=function(e,n){var i=n.d2;return e["offset"+i]||e["client"+i]||0},Jg=function(e){var n=[],i=e.labels,s=e.duration(),r;for(r in i)n.push(i[r]/s);return n},Vb=function(e){return function(n){return Pt.utils.snap(Jg(e),n)}},Dd=function(e){var n=Pt.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(s,r){return s-r});return i?function(s,r,o){if(o===void 0)o=0.001;var a;if(!r)return n(s);if(r>0){s-=o;for(a=0;a<i.length;a++)if(i[a]>=s)return i[a];return i[a-1]}else{a=i.length,s+=o;while(a--)if(i[a]<=s)return i[a]}return i[0]}:function(s,r,o){if(o===void 0)o=0.001;var a=n(s);return!r||Math.abs(a-s)<o||a-s<0===r<0?a:n(r<0?s-e:s+e)}},Xb=function(e){return function(n,i){return Dd(Jg(e))(n,i.direction)}},nc=function(e,n,i,s){return i.split(",").forEach(function(r){return e(n,r,s)})},an=function(e,n,i,s,r){return e.addEventListener(n,i,{passive:!s,capture:!!r})},on=function(e,n,i,s){return e.removeEventListener(n,i,!!s)},ic=function(e,n,i){if(i=i&&i.wheelHandler,i)e(n,"wheel",i),e(n,"touchmove",i)},Cg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},sc={toggleActions:"play",anticipatePin:0},gc={top:0,left:0,center:0.5,bottom:1,right:1},cc=function(e,n){if(jn(e)){var i=e.indexOf("="),s=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;if(~i)e.indexOf("%")>i&&(s*=n/100),e=e.substr(0,i-1);e=s+(e in gc?gc[e]*n:~e.indexOf("%")?parseFloat(e)*n/100:parseFloat(e)||0)}return e},rc=function(e,n,i,s,r,o,a,l){var{startColor:c,endColor:h,fontSize:f,indent:d,fontWeight:u}=r,_=xe.createElement("div"),x=vr(i)||os(i,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=x?ge:i.tagName==="IFRAME"?i.contentDocument.body:i,y=e.indexOf("start")!==-1,w=y?c:h,v="border-color:"+w+";font-size:"+f+";color:"+w+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((p||l)&&x?"fixed;":"absolute;"),(p||l||!x)&&(v+=(s===Je?Pd:Id)+":"+(o+parseFloat(d))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=y,_.setAttribute("class","gsap-marker-"+e+(n?" marker-"+n:"")),_.style.cssText=v,_.innerText=n||n===0?e+"-"+n:e,m.children[0]?m.insertBefore(_,m.children[0]):m.appendChild(_),_._offset=_["offset"+s.op.d2],hc(_,0,s,y),_},hc=function(e,n,i,s){var r={display:"block"},o=i[s?"os2":"p2"],a=i[s?"p2":"os2"];e._isFlipped=s,r[i.a+"Percent"]=s?-100:0,r[i.a]=s?"1px":0,r["border"+o+uo]=1,r["border"+a+uo]=0,r[i.p]=n+"px",Pt.set(e,r)},ee=[],Td={},va,Pg=function(){return Tn()-di>34&&(va||(va=requestAnimationFrame(ls)))},oo=function(){if(!Fn||!Fn.isPressed||Fn.startX>ge.clientWidth){if(jt.cache++,Fn)va||(va=requestAnimationFrame(ls));else ls();di||Sr("scrollStart"),di=Tn()}},_d=function(){Hg=ne.innerWidth,Gg=ne.innerHeight},ua=function(e){jt.cache++,(e===!0||!bn&&!zg&&!xe.fullscreenElement&&!xe.webkitFullscreenElement&&(!Sd||Hg!==ne.innerWidth||Math.abs(ne.innerHeight-Gg)>ne.innerHeight*0.25))&&pc.restart(!0)},yr={},qb=[],$g=function t(){return on(te,"scrollEnd",t)||mr(!0)},Sr=function(e){return yr[e]&&yr[e].map(function(n){return n()})||qb},Qn=[],Kg=function(e){for(var n=0;n<Qn.length;n+=5)if(!e||Qn[n+4]&&Qn[n+4].query===e)Qn[n].style.cssText=Qn[n+1],Qn[n].getBBox&&Qn[n].setAttribute("transform",Qn[n+2]||""),Qn[n+3].uncache=1},Qg=function(){jt.cache++,jt.forEach(function(e){return wn(e)&&(e.rec=e())})},Nd=function(e,n){var i;for(Un=0;Un<ee.length;Un++)if(i=ee[Un],i&&(!n||i._ctx===n))if(e)i.kill(1);else i.revert(!0,!0);Fs=!0,n&&Kg(n),n||Sr("revert")},jg=function(e,n){if(jt.cache++,(n||!On)&&jt.forEach(function(i){return wn(i)&&i.cacheID++&&(i.rec=0)}),jn(e))Rd=e,ne.history.scrollRestoration!==e&&(ne.history.scrollRestoration=e)},On,xr=0,Ig,Yb=function(){if(Ig!==xr){var e=Ig=xr;requestAnimationFrame(function(){return e===xr&&mr(!0)})}},t_=function(){ge.appendChild(co),Cd=!Fn&&co.offsetHeight||ne.innerHeight,ge.removeChild(co)},Lg=function(e){return xa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=e?"none":"block"})},mr=function(e,n){if(ti=xe.documentElement,ge=xe.body,Ad=[ne,xe,ti,ge],di&&!e&&!Fs){an(te,"scrollEnd",$g);return}t_(),On=te.isRefreshing=!0,Fs||Qg();var i=Sr("refreshInit");kg&&te.sort(),n||Nd(),jt.forEach(function(s){if(wn(s))s.smooth&&(s.target.style.scrollBehavior="auto"),s(0)}),ee.slice(0).forEach(function(s){return s.refresh()}),Fs=!1,ee.forEach(function(s){if(s._subPinOffset&&s.pin){var r=s.vars.horizontal?"offsetWidth":"offsetHeight",o=s.pin[r];s.revert(!0,1),s.adjustPinSpacing(s.pin[r]-o),s.refresh()}}),bd=1,Lg(!0),ee.forEach(function(s){var r=Oi(s.scroller,s._dir),o=s.vars.end==="max"||s._endClamp&&s.end>r,a=s._startClamp&&s.start>=r;(o||a)&&s.setPositions(a?r-1:s.start,o?Math.max(a?r:s.start+1,r):s.end,!0)}),Lg(!1),bd=0,i.forEach(function(s){return s&&s.render&&s.render(-1)}),jt.forEach(function(s){if(wn(s))s.smooth&&requestAnimationFrame(function(){return s.target.style.scrollBehavior="smooth"}),s.rec&&s(s.rec)}),jg(Rd,1),pc.pause(),xr++,On=2,ls(2),ee.forEach(function(s){return wn(s.vars.onRefresh)&&s.vars.onRefresh(s)}),On=te.isRefreshing=!1,Sr("refresh")},wd=0,uc=1,_a,ls=function(e){if(e===2||!On&&!Fs){te.isUpdating=!0,_a&&_a.update(0);var n=ee.length,i=Tn(),s=i-gd>=50,r=n&&ee[0].scroll();if(uc=wd>r?-1:1,On||(wd=r),s){if(di&&!_c&&i-di>200)di=0,Sr("scrollEnd");aa=gd,gd=i}if(uc<0){Un=n;while(Un-- >0)ee[Un]&&ee[Un].update(0,s);uc=1}else for(Un=0;Un<n;Un++)ee[Un]&&ee[Un].update(0,s);te.isUpdating=!1}va=0},Ed=[Yg,Zg,Id,Pd,hi+ga,hi+fa,hi+ma,hi+pa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],dc=Ed.concat([gr,_r,"boxSizing","max"+uo,"max"+Ld,"position",hi,$e,$e+ma,$e+fa,$e+ga,$e+pa]),Zb=function(e,n,i){ho(i);var s=e._gsap;if(s.spacerIsNative)ho(s.spacerState);else if(e._gsap.swappedIn){var r=n.parentNode;if(r)r.insertBefore(e,n),r.removeChild(n)}e._gsap.swappedIn=!1},xd=function(e,n,i,s){if(!e._gsap.swappedIn){var r=Ed.length,o=n.style,a=e.style,l;while(r--)l=Ed[r],o[l]=i[l];if(o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[Id]=a[Pd]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[gr]=mc(e,Mn)+nn,o[_r]=mc(e,Je)+nn,o[$e]=a[hi]=a[Zg]=a[Yg]="0",ho(s),a[gr]=a["max"+uo]=i[gr],a[_r]=a["max"+Ld]=i[_r],a[$e]=i[$e],e.parentNode!==n)e.parentNode.insertBefore(n,e),n.appendChild(e);e._gsap.swappedIn=!0}},Jb=/([A-Z])/g,ho=function(e){if(e){var n=e.t.style,i=e.length,s=0,r,o;(e.t._gsap||Pt.core.getCache(e.t)).uncache=1;for(;s<i;s+=2)if(o=e[s+1],r=e[s],o)n[r]=o;else if(n[r])n.removeProperty(r.replace(Jb,"-$1").toLowerCase())}},oc=function(e){var n=dc.length,i=e.style,s=[],r=0;for(;r<n;r++)s.push(dc[r],i[dc[r]]);return s.t=e,s},$b=function(e,n,i){var s=[],r=e.length,o=i?8:0,a;for(;o<r;o+=2)a=e[o],s.push(a,a in n?n[a]:e[o+1]);return s.t=e.t,s},fc={left:0,top:0},Dg=function(e,n,i,s,r,o,a,l,c,h,f,d,u,_){if(wn(e)&&(e=e(l)),jn(e)&&e.substr(0,3)==="max")e=d+(e.charAt(4)==="="?cc("0"+e.substr(3),i):0);var x=u?u.time():0,p,m,y;if(u&&u.seek(0),isNaN(e)||(e=+e),!ha(e)){wn(n)&&(n=n(l));var w=(e||"0").split(" "),v,M,E,g;if(y=Nn(n,l)||ge,v=as(y)||{},(!v||!v.left&&!v.top)&&ui(y).display==="none")g=y.style.display,y.style.display="block",v=as(y),g?y.style.display=g:y.style.removeProperty("display");M=cc(w[0],v[s.d]),E=cc(w[1]||"0",i),e=v[s.p]-c[s.p]-h+M+r-E,a&&hc(a,E,s,i-E<20||a._isStart&&E>20),i-=i-E}else u&&(e=Pt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,e)),a&&hc(a,i,s,!0);if(_)l[_]=e||-0.001,e<0&&(e=0);if(o){var S=e+i,A=o._isStart;if(p="scroll"+s.d2,hc(o,S,s,A&&S>20||!A&&(f?Math.max(ge[p],ti[p]):o.parentNode[p])<=S+1),f)c=as(a),f&&(o.style[s.op.p]=c[s.op.p]-s.op.m-o._offset+nn)}if(u&&y)p=as(y),u.seek(d),m=as(y),u._caScrollDist=p[s.p]-m[s.p],e=e/u._caScrollDist*d;return u&&u.seek(x),u?e:Math.round(e)},Kb=/(webkit|moz|length|cssText|inset)/i,Ng=function(e,n,i,s){if(e.parentNode!==n){var r=e.style,o,a;if(n===ge){e._stOrig=r.cssText,a=ui(e);for(o in a)if(!+o&&!Kb.test(o)&&a[o]&&typeof r[o]==="string"&&o!=="0")r[o]=a[o];r.top=i,r.left=s}else r.cssText=e._stOrig;Pt.core.getCache(e).uncache=1,n.appendChild(e)}},e_=function(e,n,i){var s=n,r=s;return function(o){var a=Math.round(e());if(a!==s&&a!==r&&Math.abs(a-s)>3&&Math.abs(a-r)>3)o=a,i&&i();return r=s,s=Math.round(o),s}},ac=function(e,n,i){var s={};s[n.p]="+="+i,Pt.set(e,s)},Fg=function(e,n){var i=rs(e,n),s="_scroll"+n.p2,r=function o(a,l,c,h,f){var d=o.tween,u=l.onComplete,_={};c=c||i();var x=e_(i,c,function(){d.kill(),o.tween=0});return f=h&&f||0,h=h||a-c,d&&d.kill(),l[s]=a,l.inherit=!1,l.modifiers=_,_[s]=function(){return x(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){jt.cache++,o.tween&&ls()},l.onComplete=function(){o.tween=0,u&&u.call(d)},d=o.tween=Pt.to(e,l),d};return e[s]=i,i.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},an(e,"wheel",i.wheelHandler),te.isTouch&&an(e,"touchmove",i.wheelHandler),r},te=function(){function t(n,i){ao||t.register(Pt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Md(this),this.init(n,i)}var e=t.prototype;return e.init=function(i,s){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!la){this.update=this.refresh=this.kill=Ui;return}i=Rg(jn(i)||ha(i)||i.nodeType?{trigger:i}:i,sc);var r=i,{onUpdate:o,toggleClass:a,id:l,onToggle:c,onRefresh:h,scrub:f,trigger:d,pin:u,pinSpacing:_,invalidateOnRefresh:x,anticipatePin:p,onScrubComplete:m,onSnapComplete:y,once:w,snap:v,pinReparent:M,pinSpacer:E,containerAnimation:g,fastScrollEnd:S,preventOverlaps:A}=r,P=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Mn:Je,D=!f&&f!==0,L=Nn(i.scroller||ne),O=Pt.core.getCache(L),F=vr(L),G=("pinType"in i?i.pinType:os(L,"pinType")||F&&"fixed")==="fixed",X=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],N=D&&i.toggleActions.split(" "),q="markers"in i?i.markers:sc.markers,H=F?0:parseFloat(ui(L)["border"+P.p2+uo])||0,C=this,ct=i.onRefreshInit&&function(){return i.onRefreshInit(C)},_t=Gb(L,F,P),j=Hb(L,F),tt=0,dt=0,wt=0,yt=rs(L,P),vt,Xt,Gt,Nt,$t,J,Rt,Ot,It,Y,zt,re,ye,Ht,Se,B,Me,Vt,me,ut,ie,Ft,Bt,Be,R,b,z,ht,it,gt,xt,k,et,mt,Ct,I,Q,ot,pt;if(C._startClamp=C._endClamp=!1,C._dir=P,p*=45,C.scroller=L,C.scroll=g?g.time.bind(g):yt,Nt=yt(),Fs&&yt.rec==null&&(yt.rec=Nt),C.vars=i,s=s||i.animation,"refreshPriority"in i)kg=1,i.refreshPriority===-9999&&(_a=C);if(O.tweenScroll=O.tweenScroll||{top:Fg(L,Je),left:Fg(L,Mn)},C.tweenTo=vt=O.tweenScroll[P.p],C.scrubDuration=function(lt){if(et=ha(lt)&&lt,!et)k&&k.progress(1).kill(),k=0;else k?k.duration(lt):k=Pt.to(s,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:et,paused:!0,onComplete:function(){return m&&m(C)}})},s)s.vars.lazy=!1,s._initted&&!C.isReverted||s.vars.immediateRender!==!1&&i.immediateRender!==!1&&s.duration()&&s.render(0,!0,!0),C.animation=s.pause(),s.scrollTrigger=C,C.scrubDuration(f),gt=0,l||(l=s.vars.id);if(v){if(!pr(v)||v.push)v={snapTo:v};"scrollBehavior"in ge.style&&Pt.set(F?[ge,ti]:L,{scrollBehavior:"auto"}),jt.forEach(function(lt){return wn(lt)&&lt.target===(F?xe.scrollingElement||ti:L)&&(lt.smooth=!1)}),Gt=wn(v.snapTo)?v.snapTo:v.snapTo==="labels"?Vb(s):v.snapTo==="labelsDirectional"?Xb(s):v.directional!==!1?function(lt,ft){return Dd(v.snapTo)(lt,Tn()-dt<500?0:ft.direction)}:Pt.utils.snap(v.snapTo),mt=v.duration||{min:0.1,max:2},mt=pr(mt)?da(mt.min,mt.max):da(mt,mt),Ct=Pt.delayedCall(v.delay||et/2||0.1,function(){var lt=yt(),ft=Tn()-dt<500,nt=vt.tween;if((ft||Math.abs(C.getVelocity())<10)&&!nt&&!_c&&tt!==lt){var Tt=(lt-J)/Ht,oe=s&&!D?s.totalProgress():Tt,Zt=ft?0:(oe-xt)/(Tn()-aa)*1000||0,Ce=Pt.utils.clamp(-Tt,1-Tt,ro(Zt/2)*Zt/0.185),sn=Tt+(v.inertia===!1?0:Ce),Pe,be,he=v,{onStart:En,onInterrupt:Ae,onComplete:fn}=he;if(Pe=Gt(sn,C),ha(Pe)||(Pe=sn),be=Math.max(0,Math.round(J+Pe*Ht)),lt<=Rt&&lt>=J&&be!==lt){if(nt&&!nt._initted&&nt.data<=ro(be-lt))return;if(v.inertia===!1)Ce=Pe-Tt;vt(be,{duration:mt(ro(Math.max(ro(sn-oe),ro(Pe-oe))*0.185/Zt/0.05||0)),ease:v.ease||"power3",data:ro(be-lt),onInterrupt:function(){return Ct.restart(!0)&&Ae&&so(C,Ae)},onComplete:function(){if(C.update(),tt=yt(),s&&!D)k?k.resetTo("totalProgress",Pe,s._tTime/s._tDur):s.progress(Pe);gt=xt=s&&!D?s.totalProgress():C.progress,y&&y(C),fn&&so(C,fn)}},lt,Ce*Ht,be-lt-Ce*Ht),En&&so(C,En,vt.tween)}}else if(C.isActive&&tt!==lt)Ct.restart(!0)}).pause()}if(l&&(Td[l]=C),d=C.trigger=Nn(d||u!==!0&&u),pt=d&&d._gsap&&d._gsap.stRevert,pt&&(pt=pt(C)),u=u===!0?d:Nn(u),jn(a)&&(a={targets:d,className:a}),u){if(_===!1||_===hi||(_=!_&&u.parentNode&&u.parentNode.style&&ui(u.parentNode).display==="flex"?!1:$e),C.pin=u,Xt=Pt.core.getCache(u),!Xt.spacer){if(E)E=Nn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Xt.spacerIsNative=!!E,E&&(Xt.spacerState=oc(E));Xt.spacer=Vt=E||xe.createElement("div"),Vt.classList.add("pin-spacer"),l&&Vt.classList.add("pin-spacer-"+l),Xt.pinState=Se=oc(u)}else Se=Xt.pinState;i.force3D!==!1&&Pt.set(u,{force3D:!0}),C.spacer=Vt=Xt.spacer,it=ui(u),Be=it[_+P.os2],ut=Pt.getProperty(u),ie=Pt.quickSetter(u,P.a,nn),xd(u,Vt,it),Me=oc(u)}if(q){re=pr(q)?Rg(q,Cg):Cg,Y=rc("scroller-start",l,L,P,re,0),zt=rc("scroller-end",l,L,P,re,0,Y),me=Y["offset"+P.op.d2];var bt=Nn(os(L,"content")||L);if(Ot=this.markerStart=rc("start",l,bt,P,re,me,0,g),It=this.markerEnd=rc("end",l,bt,P,re,me,0,g),g&&(ot=Pt.quickSetter([Ot,It],P.a,nn)),!G&&!(Mi.length&&os(L,"fixedMarkers")===!0))Wb(F?ge:L),Pt.set([Y,zt],{force3D:!0}),b=Pt.quickSetter(Y,P.a,nn),ht=Pt.quickSetter(zt,P.a,nn)}if(g){var st=g.vars.onUpdate,rt=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){C.update(0,0,1),st&&st.apply(g,rt||[])})}if(C.previous=function(){return ee[ee.indexOf(C)-1]},C.next=function(){return ee[ee.indexOf(C)+1]},C.revert=function(lt,ft){if(!ft)return C.kill(!0);var nt=lt!==!1||!C.enabled,Tt=bn;if(nt!==C.isReverted){if(nt)I=Math.max(yt(),C.scroll.rec||0),wt=C.progress,Q=s&&s.progress();if(Ot&&[Ot,It,Y,zt].forEach(function(oe){return oe.style.display=nt?"none":"block"}),nt)bn=C,C.update(nt);if(u&&(!M||!C.isActive))if(nt)Zb(u,Vt,Se);else xd(u,Vt,ui(u),R);nt||C.update(nt),bn=Tt,C.isReverted=nt}},C.refresh=function(lt,ft,nt,Tt){if((bn||!C.enabled)&&!ft)return;if(u&&lt&&di){an(t,"scrollEnd",$g);return}if(!On&&ct&&ct(C),bn=C,vt.tween&&!nt)vt.tween.kill(),vt.tween=0;if(k&&k.pause(),x&&s)s.revert({kill:!1}).invalidate(),s.getChildren?s.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):s.vars.immediateRender&&s.render(0,!0,!0);C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var oe=_t(),Zt=j(),Ce=g?g.duration():Oi(L,P),sn=Ht<=0.01||!Ht,Pe=0,be=Tt||0,he=pr(nt)?nt.end:i.end,En=i.endTrigger||d,Ae=pr(nt)?nt.start:i.start||(i.start===0||!d?0:u?"0 0":"0 100%"),fn=C.pinnedContainer=i.pinnedContainer&&Nn(i.pinnedContainer,C),An=d&&Math.max(0,ee.indexOf(C))||0,qe=An,Ye,ke,Bi,Os,Ke,Ve,ei,po,mo,T,U,Z,W;if(q&&pr(nt))Z=Pt.getProperty(Y,P.p),W=Pt.getProperty(zt,P.p);while(qe-- >0){if(Ve=ee[qe],Ve.end||Ve.refresh(0,1)||(bn=C),ei=Ve.pin,ei&&(ei===d||ei===u||ei===fn)&&!Ve.isReverted)T||(T=[]),T.unshift(Ve),Ve.revert(!0,!0);if(Ve!==ee[qe])An--,qe--}if(wn(Ae)&&(Ae=Ae(C)),Ae=Tg(Ae,"start",C),J=Dg(Ae,d,oe,P,yt(),Ot,Y,C,Zt,H,G,Ce,g,C._startClamp&&"_startClamp")||(u?-0.001:0),wn(he)&&(he=he(C)),jn(he)&&!he.indexOf("+="))if(~he.indexOf(" "))he=(jn(Ae)?Ae.split(" ")[0]:"")+he;else Pe=cc(he.substr(2),oe),he=jn(Ae)?Ae:(g?Pt.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,J):J)+Pe,En=d;he=Tg(he,"end",C),Rt=Math.max(J,Dg(he||(En?"100% 0":Ce),En,oe,P,yt()+Pe,It,zt,C,Zt,H,G,Ce,g,C._endClamp&&"_endClamp"))||-0.001,Pe=0,qe=An;while(qe--)if(Ve=ee[qe]||{},ei=Ve.pin,ei&&Ve.start-Ve._pinPush<=J&&!g&&Ve.end>0){if(Ye=Ve.end-(C._startClamp?Math.max(0,Ve.start):Ve.start),(ei===d&&Ve.start-Ve._pinPush<J||ei===fn)&&isNaN(Ae))Pe+=Ye*(1-Ve.progress);ei===u&&(be+=Ye)}if(J+=Pe,Rt+=Pe,C._startClamp&&(C._startClamp+=Pe),C._endClamp&&!On)C._endClamp=Rt||-0.001,Rt=Math.min(Rt,Oi(L,P));if(Ht=Rt-J||(J-=0.01)&&0.001,sn)wt=Pt.utils.clamp(0,1,Pt.utils.normalize(J,Rt,I));if(C._pinPush=be,Ot&&Pe)Ye={},Ye[P.a]="+="+Pe,fn&&(Ye[P.p]="-="+yt()),Pt.set([Ot,It],Ye);if(u&&!(bd&&C.end>=Oi(L,P))){if(Ye=ui(u),Os=P===Je,Bi=yt(),Ft=parseFloat(ut(P.a))+be,!Ce&&Rt>1){if(U=(F?xe.scrollingElement||ti:L).style,U={style:U,value:U["overflow"+P.a.toUpperCase()]},F&&ui(ge)["overflow"+P.a.toUpperCase()]!=="scroll")U.style["overflow"+P.a.toUpperCase()]="scroll"}if(xd(u,Vt,Ye),Me=oc(u),ke=as(u,!0),po=G&&rs(L,Os?Mn:Je)(),_){if(R=[_+P.os2,Ht+be+nn],R.t=Vt,qe=_===$e?mc(u,P)+Ht+be:0,qe)R.push(P.d,qe+nn),Vt.style.flexBasis!=="auto"&&(Vt.style.flexBasis=qe+nn);if(ho(R),fn)ee.forEach(function(V){if(V.pin===fn&&V.vars.pinSpacing!==!1)V._subPinOffset=!0});G&&yt(I)}else qe=mc(u,P),qe&&Vt.style.flexBasis!=="auto"&&(Vt.style.flexBasis=qe+nn);if(G)Ke={top:ke.top+(Os?Bi-J:po)+nn,left:ke.left+(Os?po:Bi-J)+nn,boxSizing:"border-box",position:"fixed"},Ke[gr]=Ke["max"+uo]=Math.ceil(ke.width)+nn,Ke[_r]=Ke["max"+Ld]=Math.ceil(ke.height)+nn,Ke[hi]=Ke[hi+ma]=Ke[hi+fa]=Ke[hi+ga]=Ke[hi+pa]="0",Ke[$e]=Ye[$e],Ke[$e+ma]=Ye[$e+ma],Ke[$e+fa]=Ye[$e+fa],Ke[$e+ga]=Ye[$e+ga],Ke[$e+pa]=Ye[$e+pa],B=$b(Se,Ke,M),On&&yt(0);if(s)mo=s._initted,pd(1),s.render(s.duration(),!0,!0),Bt=ut(P.a)-Ft+Ht+be,z=Math.abs(Ht-Bt)>1,G&&z&&B.splice(B.length-2,2),s.render(0,!0,!0),mo||s.invalidate(!0),s.parent||s.totalTime(s.totalTime()),pd(0);else Bt=Ht;U&&(U.value?U.style["overflow"+P.a.toUpperCase()]=U.value:U.style.removeProperty("overflow-"+P.a))}else if(d&&yt()&&!g){ke=d.parentNode;while(ke&&ke!==ge){if(ke._pinOffset)J-=ke._pinOffset,Rt-=ke._pinOffset;ke=ke.parentNode}}if(T&&T.forEach(function(V){return V.revert(!1,!0)}),C.start=J,C.end=Rt,Nt=$t=On?I:yt(),!g&&!On&&!Fs)Nt<I&&yt(I),C.scroll.rec=0;if(C.revert(!1,!0),dt=Tn(),Ct)tt=-1,Ct.restart(!0);if(bn=0,s&&D&&(s._initted||Q)&&s.progress()!==Q&&s.progress(Q||0,!0).render(s.time(),!0,!0),sn||wt!==C.progress||g||x||s&&!s._initted)s&&!D&&(s._initted||wt||s.vars.immediateRender!==!1)&&s.totalProgress(g&&J<-0.001&&!wt?Pt.utils.normalize(J,Rt,0):wt,!0),C.progress=sn||(Nt-J)/Ht===wt?0:wt;if(u&&_&&(Vt._pinOffset=Math.round(C.progress*Bt)),k&&k.invalidate(),!isNaN(Z))Z-=Pt.getProperty(Y,P.p),W-=Pt.getProperty(zt,P.p),ac(Y,P,Z),ac(Ot,P,Z-(Tt||0)),ac(zt,P,W),ac(It,P,W-(Tt||0));if(sn&&!On&&C.update(),h&&!On&&!ye)ye=!0,h(C),ye=!1},C.getVelocity=function(){return(yt()-$t)/(Tn()-aa)*1000||0},C.endAnimation=function(){if(oa(C.callbackAnimation),s)k?k.progress(1):!s.paused()?oa(s,s.reversed()):D||oa(s,C.direction<0,1)},C.labelToScroll=function(lt){return s&&s.labels&&(J||C.refresh()||J)+s.labels[lt]/s.duration()*Ht||0},C.getTrailing=function(lt){var ft=ee.indexOf(C),nt=C.direction>0?ee.slice(0,ft).reverse():ee.slice(ft+1);return(jn(lt)?nt.filter(function(Tt){return Tt.vars.preventOverlaps===lt}):nt).filter(function(Tt){return C.direction>0?Tt.end<=J:Tt.start>=Rt})},C.update=function(lt,ft,nt){if(g&&!nt&&!lt)return;var Tt=On===!0?I:C.scroll(),oe=lt?0:(Tt-J)/Ht,Zt=oe<0?0:oe>1?1:oe||0,Ce=C.progress,sn,Pe,be,he,En,Ae,fn,An;if(ft){if($t=Nt,Nt=g?yt():Tt,v)xt=gt,gt=s&&!D?s.totalProgress():Zt}if(p&&u&&!bn&&!tc&&di){if(!Zt&&J<Tt+(Tt-$t)/(Tn()-aa)*p)Zt=0.0001;else if(Zt===1&&Rt>Tt+(Tt-$t)/(Tn()-aa)*p)Zt=0.9999}if(Zt!==Ce&&C.enabled){if(sn=C.isActive=!!Zt&&Zt<1,Pe=!!Ce&&Ce<1,Ae=sn!==Pe,En=Ae||!!Zt!==!!Ce,C.direction=Zt>Ce?1:-1,C.progress=Zt,En&&!bn){if(be=Zt&&!Ce?0:Zt===1?1:Ce===1?2:3,D)he=!Ae&&N[be+1]!=="none"&&N[be+1]||N[be],An=s&&(he==="complete"||he==="reset"||(he in s))}if(A&&(Ae||An)&&(An||f||!s)&&(wn(A)?A(C):C.getTrailing(A).forEach(function(Bi){return Bi.endAnimation()})),!D){if(k&&!bn&&!tc)if(k._dp._time-k._start!==k._time&&k.render(k._dp._time-k._start),k.resetTo)k.resetTo("totalProgress",Zt,s._tTime/s._tDur);else k.vars.totalProgress=Zt,k.invalidate().restart();else if(s)s.totalProgress(Zt,!!(bn&&(dt||lt)))}if(u){if(lt&&_&&(Vt.style[_+P.os2]=Be),!G)ie(ca(Ft+Bt*Zt));else if(En){if(fn=!lt&&Zt>Ce&&Rt+1>Tt&&Tt+1>=Oi(L,P),M)if(!lt&&(sn||fn)){var qe=as(u,!0),Ye=Tt-J;Ng(u,ge,qe.top+(P===Je?Ye:0)+nn,qe.left+(P===Je?0:Ye)+nn)}else Ng(u,Vt);ho(sn||fn?B:Me),z&&Zt<1&&sn||ie(Ft+(Zt===1&&!fn?Bt:0))}}if(v&&!vt.tween&&!bn&&!tc&&Ct.restart(!0),a&&(Ae||w&&Zt&&(Zt<1||!md))&&xa(a.targets).forEach(function(Bi){return Bi.classList[sn||w?"add":"remove"](a.className)}),o&&!D&&!lt&&o(C),En&&!bn){if(D){if(An)if(he==="complete")s.pause().totalProgress(1);else if(he==="reset")s.restart(!0).pause();else if(he==="restart")s.restart(!0);else s[he]();o&&o(C)}if(Ae||!md){if(c&&Ae&&so(C,c),X[be]&&so(C,X[be]),w&&(Zt===1?C.kill(!1,1):X[be]=0),!Ae)be=Zt===1?1:3,X[be]&&so(C,X[be])}if(S&&!sn&&Math.abs(C.getVelocity())>(ha(S)?S:2500))oa(C.callbackAnimation),k?k.progress(1):oa(s,he==="reverse"?1:!Zt,1)}else if(D&&o&&!bn)o(C)}if(ht){var ke=g?Tt/g.duration()*(g._caScrollDist||0):Tt;b(ke+(Y._isFlipped?1:0)),ht(ke)}ot&&ot(-Tt/g.duration()*(g._caScrollDist||0))},C.enable=function(lt,ft){if(!C.enabled){if(C.enabled=!0,an(L,"resize",ua),F||an(L,"scroll",oo),ct&&an(t,"refreshInit",ct),lt!==!1)C.progress=wt=0,Nt=$t=tt=yt();ft!==!1&&C.refresh()}},C.getTween=function(lt){return lt&&vt?vt.tween:k},C.setPositions=function(lt,ft,nt,Tt){if(g){var oe=g.scrollTrigger,Zt=g.duration(),Ce=oe.end-oe.start;lt=oe.start+Ce*lt/Zt,ft=oe.start+Ce*ft/Zt}C.refresh(!1,!1,{start:wg(lt,nt&&!!C._startClamp),end:wg(ft,nt&&!!C._endClamp)},Tt),C.update()},C.adjustPinSpacing=function(lt){if(R&&lt){var ft=R.indexOf(P.d)+1;R[ft]=parseFloat(R[ft])+lt+nn,R[1]=parseFloat(R[1])+lt+nn,ho(R)}},C.disable=function(lt,ft){if(lt!==!1&&C.revert(!0,!0),C.enabled){if(C.enabled=C.isActive=!1,ft||k&&k.pause(),I=0,Xt&&(Xt.uncache=1),ct&&on(t,"refreshInit",ct),Ct)Ct.pause(),vt.tween&&vt.tween.kill()&&(vt.tween=0);if(!F){var nt=ee.length;while(nt--)if(ee[nt].scroller===L&&ee[nt]!==C)return;on(L,"resize",ua),F||on(L,"scroll",oo)}}},C.kill=function(lt,ft){C.disable(lt,ft),k&&!ft&&k.kill(),l&&delete Td[l];var nt=ee.indexOf(C);if(nt>=0&&ee.splice(nt,1),nt===Un&&uc>0&&Un--,nt=0,ee.forEach(function(Tt){return Tt.scroller===C.scroller&&(nt=1)}),nt||On||Fs||(C.scroll.rec=0),s)s.scrollTrigger=null,lt&&s.revert({kill:!1}),ft||s.kill();if(Ot&&[Ot,It,Y,zt].forEach(function(Tt){return Tt.parentNode&&Tt.parentNode.removeChild(Tt)}),_a===C&&(_a=0),u)Xt&&(Xt.uncache=1),nt=0,ee.forEach(function(Tt){return Tt.pin===u&&nt++}),nt||(Xt.spacer=0);i.onKill&&i.onKill(C)},ee.push(C),C.enable(!1,!1),pt&&pt(C),s&&s.add&&!Ht){var at=C.update;C.update=function(){C.update=at,jt.cache++,J||Rt||C.refresh()},Pt.delayedCall(0.01,C.update),Ht=0.01,J=Rt=0}else C.refresh();u&&Yb()},t.register=function(i){if(!ao)Pt=i||Vg(),Wg()&&window.document&&t.enable(),ao=la;return ao},t.defaults=function(i){if(i)for(var s in i)sc[s]=i[s];return sc},t.disable=function(i,s){la=0,ee.forEach(function(o){return o[s?"kill":"disable"](i)}),on(ne,"wheel",oo),on(xe,"scroll",oo),clearInterval(jl),on(xe,"touchcancel",Ui),on(ge,"touchstart",Ui),nc(on,xe,"pointerdown,touchstart,mousedown",Eg),nc(on,xe,"pointerup,touchend,mouseup",Ag),pc.kill(),ec(on);for(var r=0;r<jt.length;r+=3)ic(on,jt[r],jt[r+1]),ic(on,jt[r],jt[r+2])},t.enable=function(){if(ne=window,xe=document,ti=xe.documentElement,ge=xe.body,Pt){if(xa=Pt.utils.toArray,da=Pt.utils.clamp,Md=Pt.core.context||Ui,pd=Pt.core.suppressOverwrites||Ui,Rd=ne.history.scrollRestoration||"auto",wd=ne.pageYOffset||0,Pt.core.globals("ScrollTrigger",t),ge){if(la=1,co=document.createElement("div"),co.style.height="100vh",co.style.position="absolute",t_(),zb(),We.register(Pt),t.isTouch=We.isTouch,Ns=We.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Sd=We.isTouch===1,an(ne,"wheel",oo),Ad=[ne,xe,ti,ge],Pt.matchMedia)t.matchMedia=function(h){var f=Pt.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},Pt.addEventListener("matchMediaInit",function(){Qg(),Nd()}),Pt.addEventListener("matchMediaRevert",function(){return Kg()}),Pt.addEventListener("matchMedia",function(){mr(0,1),Sr("matchMedia")}),Pt.matchMedia().add("(orientation: portrait)",function(){return _d(),_d});else console.warn("Requires GSAP 3.11.0 or later");_d(),an(xe,"scroll",oo);var i=ge.hasAttribute("style"),s=ge.style,r=s.borderTopStyle,o=Pt.core.Animation.prototype,a,l;if(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-0.01,!0)}}),s.borderTopStyle="solid",a=as(ge),Je.m=Math.round(a.top+Je.sc())||0,Mn.m=Math.round(a.left+Mn.sc())||0,r?s.borderTopStyle=r:s.removeProperty("border-top-style"),!i)ge.setAttribute("style",""),ge.removeAttribute("style");jl=setInterval(Pg,250),Pt.delayedCall(0.5,function(){return tc=0}),an(xe,"touchcancel",Ui),an(ge,"touchstart",Ui),nc(an,xe,"pointerdown,touchstart,mousedown",Eg),nc(an,xe,"pointerup,touchend,mouseup",Ag),yd=Pt.utils.checkPrefix("transform"),dc.push(yd),ao=Tn(),pc=Pt.delayedCall(0.2,mr).pause(),lo=[xe,"visibilitychange",function(){var h=ne.innerWidth,f=ne.innerHeight;if(xe.hidden)Mg=h,bg=f;else if(Mg!==h||bg!==f)ua()},xe,"DOMContentLoaded",mr,ne,"load",mr,ne,"resize",ua],ec(an),ee.forEach(function(h){return h.enable(0,1)});for(l=0;l<jt.length;l+=3)ic(on,jt[l],jt[l+1]),ic(on,jt[l],jt[l+2])}else if(xe){var c=function h(){t.enable(),xe.removeEventListener("DOMContentLoaded",h)};xe.addEventListener("DOMContentLoaded",c)}}},t.config=function(i){"limitCallbacks"in i&&(md=!!i.limitCallbacks);var s=i.syncInterval;if(s&&clearInterval(jl)||(jl=s)&&setInterval(Pg,s),"ignoreMobileResize"in i&&(Sd=t.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i)ec(on)||ec(an,i.autoRefreshEvents||"none"),zg=(i.autoRefreshEvents+"").indexOf("resize")===-1},t.scrollerProxy=function(i,s){var r=Nn(i),o=jt.indexOf(r),a=vr(r);if(~o)jt.splice(o,a?6:2);if(s)a?Mi.unshift(ne,s,ge,s,ti,s):Mi.unshift(r,s)},t.clearMatchMedia=function(i){ee.forEach(function(s){return s._ctx&&s._ctx.query===i&&s._ctx.kill(!0,!0)})},t.isInViewport=function(i,s,r){var o=(jn(i)?Nn(i):i).getBoundingClientRect(),a=o[r?gr:_r]*s||0;return r?o.right-a>0&&o.left+a<ne.innerWidth:o.bottom-a>0&&o.top+a<ne.innerHeight},t.positionInViewport=function(i,s,r){jn(i)&&(i=Nn(i));var o=i.getBoundingClientRect(),a=o[r?gr:_r],l=s==null?a/2:(s in gc)?gc[s]*a:~s.indexOf("%")?parseFloat(s)*a/100:parseFloat(s)||0;return r?(o.left+l)/ne.innerWidth:(o.top+l)/ne.innerHeight},t.killAll=function(i){if(ee.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),i!==!0){var s=yr.killAll||[];yr={},s.forEach(function(r){return r()})}},t}();te.version="3.15.1";te.saveStyles=function(t){return t?xa(t).forEach(function(e){if(e&&e.style){var n=Qn.indexOf(e);n>=0&&Qn.splice(n,5),Qn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Pt.core.getCache(e),Md())}}):Qn};te.revert=function(t,e){return Nd(!t,e)};te.create=function(t,e){return new te(t,e)};te.refresh=function(t){return t?ua(!0):(ao||te.register())&&mr(!0)};te.update=function(t){return++jt.cache&&ls(t===!0?2:0)};te.clearScrollMemory=jg;te.maxScroll=function(t,e){return Oi(t,e?Mn:Je)};te.getScrollFunc=function(t,e){return rs(Nn(t),e?Mn:Je)};te.getById=function(t){return Td[t]};te.getAll=function(){return ee.filter(function(t){return t.vars.id!=="ScrollSmoother"})};te.isScrolling=function(){return!!di};te.snapDirectional=Dd;te.addEventListener=function(t,e){var n=yr[t]||(yr[t]=[]);~n.indexOf(e)||n.push(e)};te.removeEventListener=function(t,e){var n=yr[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)};te.batch=function(t,e){var n=[],i={},s=e.interval||0.016,r=e.batchMax||1e9,o=function(c,h){var f=[],d=[],u=Pt.delayedCall(s,function(){h(f,d),f=[],d=[]}).pause();return function(_){f.length||u.restart(!0),f.push(_.trigger),d.push(_),r<=f.length&&u.progress(1)}},a;for(a in e)i[a]=a.substr(0,2)==="on"&&wn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];if(wn(r))r=r(),an(te,"refresh",function(){return r=e.batchMax()});return xa(t).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,n.push(te.create(c))}),n};var Ug=function(e,n,i,s){return n>s?e(s):n<0&&e(0),i>s?(s-n)/(i-n):i<0?n/(n-i):1},vd=function t(e,n){if(n===!0)e.style.removeProperty("touch-action");else e.style.touchAction=n===!0?"auto":n?"pan-"+n+(We.isTouch?" pinch-zoom":""):"none";e===ti&&t(ge,n)},lc={auto:1,scroll:1},Qb=function(e){var{event:n,target:i,axis:s}=e,r=(n.changedTouches?n.changedTouches[0]:n).target,o=r._gsap||Pt.core.getCache(r),a=Tn(),l;if(!o._isScrollT||a-o._isScrollT>2000){while(r&&r!==ge&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(lc[(l=ui(r)).overflowY]||lc[l.overflowX])))r=r.parentNode;o._isScroll=r&&r!==i&&!vr(r)&&(lc[(l=ui(r)).overflowY]||lc[l.overflowX]),o._isScrollT=a}if(o._isScroll||s==="x")n.stopPropagation(),n._gsapAllow=!0},n_=function(e,n,i,s){return We.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:s=s&&Qb,onPress:s,onDrag:s,onScroll:s,onEnable:function(){return i&&an(xe,We.eventTypes[0],Bg,!1,!0)},onDisable:function(){return on(xe,We.eventTypes[0],Bg,!0)}})},jb=/(input|label|select|textarea)/i,Og,Bg=function(e){var n=jb.test(e.target.tagName);if(n||Og)e._gsapAllow=!0,Og=n},tT=function(e){pr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var n=e,{normalizeScrollX:i,momentum:s,allowNestedScroll:r,onRelease:o}=n,a,l,c=Nn(e.target)||ti,h=Pt.core.globals().ScrollSmoother,f=h&&h.get(),d=Ns&&(e.content&&Nn(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),u=rs(c,Je),_=rs(c,Mn),x=1,p=(We.isTouch&&ne.visualViewport?ne.visualViewport.scale*ne.visualViewport.width:ne.outerWidth)/ne.innerWidth,m=0,y=wn(s)?function(){return s(a)}:function(){return s||2.8},w,v,M=n_(c,e.type,!0,r),E=function(){return v=!1},g=Ui,S=Ui,A=function(){l=Oi(c,Je),S=da(Ns?1:0,l),i&&(g=da(0,Oi(c,Mn))),w=xr},P=function(){d._gsap.y=ca(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},D=function(){if(v){requestAnimationFrame(E);var q=ca(a.deltaY/2),H=S(u.v-q);if(d&&H!==u.v+u.offset){u.offset=H-u.v;var C=ca((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",d._gsap.y=C+"px",u.cacheID=jt.cache,ls()}return!0}u.offset&&P(),v=!0},L,O,F,G,X=function(){if(A(),L.isActive()&&L.vars.scrollY>l)u()>l?L.progress(1)&&u(l):L.resetTo("scrollY",l)};return d&&Pt.set(d,{y:"+=0"}),e.ignoreCheck=function(N){return Ns&&N.type==="touchmove"&&D(N)||x>1.05&&N.type!=="touchstart"||a.isGesturing||N.touches&&N.touches.length>1},e.onPress=function(){v=!1;var N=x;x=ca((ne.visualViewport&&ne.visualViewport.scale||1)/p),L.pause(),N!==x&&vd(c,x>1.01?!0:i?!1:"x"),O=_(),F=u(),A(),w=xr},e.onRelease=e.onGestureStart=function(N,q){if(u.offset&&P(),!q)G.restart(!0);else{jt.cache++;var H=y(),C,ct;if(i)C=_(),ct=C+H*0.05*-N.velocityX/0.227,H*=Ug(_,C,ct,Oi(c,Mn)),L.vars.scrollX=g(ct);if(C=u(),ct=C+H*0.05*-N.velocityY/0.227,H*=Ug(u,C,ct,Oi(c,Je)),L.vars.scrollY=S(ct),L.invalidate().duration(H).play(0.01),Ns&&L.vars.scrollY>=l||C>=l-1)Pt.to({},{onUpdate:X,duration:H})}o&&o(N)},e.onWheel=function(){if(L._ts&&L.pause(),Tn()-m>1000)w=0,m=Tn()},e.onChange=function(N,q,H,C,ct){if(xr!==w&&A(),q&&i&&_(g(C[2]===q?O+(N.startX-N.x):_()+q-C[1])),H){u.offset&&P();var _t=ct[2]===H,j=_t?F+N.startY-N.y:u()+H-ct[1],tt=S(j);_t&&j!==tt&&(F+=tt-j),u(tt)}(H||q)&&ls()},e.onEnable=function(){if(vd(c,i?!1:"x"),te.addEventListener("refresh",X),an(ne,"resize",X),u.smooth)u.target.style.scrollBehavior="auto",u.smooth=_.smooth=!1;M.enable()},e.onDisable=function(){vd(c,!0),on(ne,"resize",X),te.removeEventListener("refresh",X),M.kill()},e.lockAxis=e.lockAxis!==!1,a=new We(e),a.iOS=Ns,Ns&&!u()&&u(1),Ns&&Pt.ticker.add(Ui),G=a._dc,L=Pt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:e_(u,u(),function(){return L.pause()})},onUpdate:ls,onComplete:G.vars.onComplete}),a};te.sort=function(t){if(wn(t))return ee.sort(t);var e=ne.pageYOffset||0;return te.getAll().forEach(function(n){return n._sortY=n.trigger?e+n.trigger.getBoundingClientRect().top:n.start+ne.innerHeight}),ee.sort(t||function(n,i){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};te.observe=function(t){return new We(t)};te.normalizeScroll=function(t){if(typeof t>"u")return Fn;if(t===!0&&Fn)return Fn.enable();if(t===!1){Fn&&Fn.kill(),Fn=t;return}var e=t instanceof We?t:tT(t);return Fn&&Fn.target===e.target&&Fn.kill(),vr(e.target)&&(Fn=e),e};te.core={_getVelocityProp:Ql,_inputObserver:n_,_scrollers:jt,_proxies:Mi,bridge:{ss:function(){di||Sr("scrollStart"),di=Tn()},ref:function(){return bn}}};Vg()&&Pt.registerPlugin(te);/*!
 * SplitText 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle
*/var ya,Sa,i_=typeof Symbol==="function"?Symbol():"_split",Ud,eT=()=>Ud||yc.register(window.gsap),s_=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,Ma=(t)=>!t?[]:typeof t==="string"?Ma(document.querySelectorAll(t)):("length"in t)?Array.from(t).reduce((e,n)=>(typeof n==="string"?e.push(...Ma(n)):e.push(n),e),[]):[t],r_=(t)=>Ma(t).filter((e)=>e&&e.nodeType===1),xc=[],Fd=function(){},nT={add:(t)=>t()},iT=/\s+/g,o_=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),vc={left:0,top:0,width:0,height:0},sT=(t,e)=>{while(++e<t.length&&t[e]===vc);return t[e]||vc},a_=({element:t,html:e,ariaL:n,ariaH:i})=>{t.innerHTML=e,n?t.setAttribute("aria-label",n):t.removeAttribute("aria-label"),i?t.setAttribute("aria-hidden",i):t.removeAttribute("aria-hidden")},l_=(t,e)=>{if(e){let n=new Set(t.join("").match(e)||xc),i=t.length,s,r,o,a;if(n.size)while(--i>-1){r=t[i];for(o of n)if(o.startsWith(r)&&o.length>r.length){s=0,a=r;while(o.startsWith(a+=t[i+ ++s])&&a.length<o.length);if(s&&a.length===o.length){t[i]=o,t.splice(i+1,s);break}}}}return t},c_=(t)=>window.getComputedStyle(t).display==="inline"&&(t.style.display="inline-block"),fo=(t,e,n)=>e.insertBefore(typeof t==="string"?document.createTextNode(t):t,n),Od=(t,e,n)=>{let i=e[t+"sClass"]||"",{tag:s="div",aria:r="auto",propIndex:o=!1}=e,a=t==="line"?"block":"inline-block",l=i.indexOf("++")>-1,c=(h)=>{let f=document.createElement(s),d=n.length+1;if(i&&(f.className=i+(l?" "+i+d:"")),o&&f.style.setProperty("--"+t,d+""),r!=="none"&&f.setAttribute("aria-hidden","true"),s!=="span")f.style.position="relative",f.style.display=a;return f.textContent=h,n.push(f),f};return l&&(i=i.replace("++","")),c.collection=n,c},rT=(t,e,n,i)=>{let s=Od("line",n,i),r=window.getComputedStyle(t).textAlign||"left";return(o,a)=>{let l=s("");l.style.textAlign=r,t.insertBefore(l,e[o]);for(;o<a;o++)l.appendChild(e[o]);l.normalize()}},h_=(t,e,n,i,s,r,o,a,l,c)=>{var h;let f=Array.from(t.childNodes),d=0,{wordDelimiter:u,reduceWhiteSpace:_=!0,prepareText:x}=e,p=t.getBoundingClientRect(),m=p,y=!_&&window.getComputedStyle(t).whiteSpace.substring(0,3)==="pre",w=r&&c&&window.getComputedStyle(t).direction==="rtl",v=0,M=n.collection,E,g,S,A,P,D,L,O,F,G,X,N,q,H,C,ct,_t,j;if(typeof u==="object")S=u.delimiter||u,g=u.replaceWith||"";else g=u===""?"":u||" ";E=g!==" ";for(;d<f.length;d++)if(A=f[d],A.nodeType===3){if(C=A.textContent||"",_)C=C.replace(iT," ");else if(y)C=C.replace(/\n/g,g+`
`);x&&(C=x(C,t)),A.textContent=C,P=g||S?C.split(S||g):C.match(a)||xc,_t=P[P.length-1],O=E?_t.slice(-1)===" ":!_t,_t||P.pop(),m=p,L=E?P[0].charAt(0)===" ":!P[0],L&&fo(" ",t,A),P[0]||P.shift(),l_(P,l),r&&c||(A.textContent="");for(F=1;F<=P.length;F++){if(ct=P[F-1],!_&&y&&ct.charAt(0)===`
`)(h=A.previousSibling)==null||h.remove(),fo(document.createElement("br"),t,A),ct=ct.slice(1);if(!_&&ct==="")fo(g,t,A);else if(ct===" ")t.insertBefore(document.createTextNode(" "),A);else{if(E&&ct.charAt(0)===" "&&fo(" ",t,A),v&&F===1&&!L&&M.indexOf(v.parentNode)>-1)D=M[M.length-1],D.appendChild(document.createTextNode(i?"":ct));else D=n(i?"":ct),fo(D,t,A),v&&F===1&&!L&&D.insertBefore(v,D.firstChild);if(i){if(X=s_?l_([...s_.segment(ct)].map((tt)=>tt.segment),l):ct.match(a)||xc,l){let tt=ct.match(l);tt&&tt.some((dt)=>X.indexOf(dt)<0)&&(X=ct.match(a)||xc)}for(j=0;j<X.length;j++)D.appendChild(X[j]===" "?document.createTextNode(" "):i(X[j]))}if(r&&c){if(C=A.textContent=C.substring(ct.length+1,C.length),G=D.getBoundingClientRect(),G.top>m.top&&(w?G.left>=m.left:G.left<=m.left)){N=t.cloneNode(),q=t.childNodes[0];while(q&&q!==D)H=q,q=q.nextSibling,N.appendChild(H);t.parentNode.insertBefore(N,t),s&&c_(N)}m=G}if(F<P.length||O)fo(F>=P.length?" ":E&&ct.slice(-1)===" "?" "+g:g,t,A)}}t.removeChild(A),v=0}else if(A.nodeType===1){if(o&&o.indexOf(A)>-1)M.indexOf(A.previousSibling)>-1&&M[M.length-1].appendChild(A),v=A;else h_(A,e,n,i,s,r,o,a,l,!0),v=0;s&&c_(A)}},u_=class t{constructor(e,n){this.isSplit=!1,eT(),this.elements=r_(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=n,this.elements.forEach((r)=>{var o;n.overwrite!==!1&&((o=r[i_])==null||o._data.orig.filter(({element:a})=>a===r).forEach(a_)),r[i_]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let i=[],s=()=>{let r=i.length,o;while(r--){o=i[r];let a=o.element.offsetWidth;if(a!==o.width){o.width=a,this._split();return}}};this._data={orig:i,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(s,200)})},Fd(this),this.split(n)}split(e){return(this._ctx||nT).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:n="chars,words,lines",aria:i="auto",deepSlice:s=!0,smartWrap:r,onSplit:o,autoSplit:a=!1,specialChars:l,mask:c}=this.vars,h=n.indexOf("lines")>-1,f=n.indexOf("chars")>-1,d=n.indexOf("words")>-1,u=f&&!d&&!h,_=l&&("push"in l?new RegExp("(?:"+l.join("|")+")","gu"):l),x=_?new RegExp(_.source+"|"+o_.source,"gu"):o_,p=!!e.ignore&&r_(e.ignore),{orig:m,animTime:y,obs:w}=this._data,v;if(f||d||h)this.elements.forEach((M,E)=>{m[E]={element:M,html:M.innerHTML,ariaL:M.getAttribute("aria-label"),ariaH:M.getAttribute("aria-hidden")},i==="auto"?M.setAttribute("aria-label",(M.textContent||"").trim()):i==="hidden"&&M.setAttribute("aria-hidden","true");let g=[],S=[],A=[],P=f?Od("char",e,g):null,D=Od("word",e,S),L,O,F,G;if(h_(M,e,D,P,u,s&&(h||u),p,x,_,!1),h){let X=Ma(M.childNodes),N=rT(M,X,e,A),q,H=[],C=0,ct=window.getComputedStyle(M).direction==="rtl",_t=X.map((dt)=>dt.nodeType===1?dt.getBoundingClientRect():vc),j=vc,tt;for(L=0;L<X.length;L++)if(q=X[L],q.nodeType===1)if(q.nodeName==="BR"){if(!L||X[L-1].nodeName!=="BR")H.push(q),N(C,L+1);C=L+1,j=sT(_t,L)}else{if(tt=_t[L],L&&tt.top>j.top&&(ct?tt.left+tt.width>j.left+1:tt.left<j.left+j.width-1))N(C,L),C=L;j=tt}C<L&&N(C,L),H.forEach((dt)=>{var wt;return(wt=dt.parentNode)==null?void 0:wt.removeChild(dt)})}if(!d){for(L=0;L<S.length;L++)if(O=S[L],f||!O.nextSibling||O.nextSibling.nodeType!==3)if(r&&!h){F=document.createElement("span"),F.style.whiteSpace="nowrap";while(O.firstChild)F.appendChild(O.firstChild);O.replaceWith(F)}else O.replaceWith(...O.childNodes);else if(G=O.nextSibling,G&&G.nodeType===3)G.textContent=(O.textContent||"")+(G.textContent||""),O.remove();S.length=0,M.normalize()}this.lines.push(...A),this.words.push(...S),this.chars.push(...g)}),c&&this[c]&&this.masks.push(...this[c].map((M)=>{let E=M.cloneNode();return M.replaceWith(E),E.appendChild(M),M.className&&(E.className=M.className.trim().split(" ").map((g)=>g+"-mask").join(" ")),E.style.overflow="clip",E.style.verticalAlign="top",E}));if(this.isSplit=!0,Sa&&h&&a&&Sa.addEventListener("loadingdone",this._split),(v=o&&o(this))&&v.totalTime)this._data.anim=y?v.totalTime(y):v;h&&a&&this.elements.forEach((M,E)=>{m[E].width=M.offsetWidth,w&&w.observe(M)})}),this}kill(){let{obs:e,t:n}=this._data;e&&e.disconnect(),clearTimeout(n),Sa==null||Sa.removeEventListener("loadingdone",this._split)}revert(){var e,n;if(this.isSplit){let{orig:i,anim:s}=this._data;if(this.kill(),i.forEach(a_),this.chars.length=this.words.length=this.lines.length=i.length=this.masks.length=0,this.isSplit=!1,s)this._data.animTime=s.totalTime(),s.revert();(n=(e=this.vars).onRevert)==null||n.call(e,this)}return this}static create(e,n){return new t(e,n)}static register(e){if(ya=ya||e||window.gsap,ya)Ma=ya.utils.toArray,Fd=ya.core.context||Fd;if(!Ud&&window.innerWidth>0)Sa=document.fonts,Ud=!0}};u_.version="3.15.1";var yc=u_;var Bd="1.3.30";function Sc(t,e,n){return Math.max(t,Math.min(e,n))}function aT(t,e,n){return(1-n)*t+n*e}function d_(t,e,n,i){return aT(t,e,1-Math.exp(-n*i))}function f_(t,e){return(t%e+e)%e}var lT=0.05;class kd{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(t){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=t;let n=Sc(0,this.currentTime/this.duration,1);e=n>=1;let i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else if(this.lerp){if(this.value=d_(this.value,this.to,this.lerp*60,t),Math.abs(this.to-this.value)<lT)this.value=this.to,e=!0}else this.value=this.to,e=!0;if(e)this.stop();this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:n,duration:i,easing:s,onStart:r,onUpdate:o}){this.from=this.value=t,this.to=e,this.lerp=n,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}}function p_(t,e){let n;return function(...i){clearTimeout(n),n=setTimeout(()=>{n=void 0,t.apply(this,i)},e)}}class zd{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(t,e,{autoResize:n=!0,debounce:i=250}={}){this.wrapper=t;this.content=e;if(n){if(this.debouncedResize=p_(this.resize,i),this.wrapper instanceof Window)window.addEventListener("resize",this.debouncedResize);else this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper);this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)}this.resize()}destroy(){if(this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize)window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{if(this.wrapper instanceof Window)this.width=window.innerWidth,this.height=window.innerHeight;else this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight};onContentResize=()=>{if(this.wrapper instanceof Window)this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth;else this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}}class ba{events={};emit(t,...e){let n=this.events[t]||[];for(let i=0,s=n.length;i<s;i++)n[i]?.(...e)}on(t,e){if(this.events[t])this.events[t].push(e);else this.events[t]=[e];return()=>{this.events[t]=this.events[t]?.filter((n)=>e!==n)}}off(t,e){this.events[t]=this.events[t]?.filter((n)=>e!==n)}destroy(){this.events={}}}var cT=16.666666666666668,Us={passive:!1};function m_(t,e){if(t===1)return cT;if(t===2)return e;return 1}class Gd{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new ba;constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){this.element=t;this.options=e;window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Us),this.element.addEventListener("touchstart",this.onTouchStart,Us),this.element.addEventListener("touchmove",this.onTouchMove,Us),this.element.addEventListener("touchend",this.onTouchEnd,Us)}on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Us),this.element.removeEventListener("touchstart",this.onTouchStart,Us),this.element.removeEventListener("touchmove",this.onTouchMove,Us),this.element.removeEventListener("touchend",this.onTouchEnd,Us)}onTouchStart=(t)=>{let{clientX:e,clientY:n}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})};onTouchMove=(t)=>{let{clientX:e,clientY:n}=t.targetTouches?t.targetTouches[0]:t,i=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:i,y:s},this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:t})};onTouchEnd=(t)=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})};onWheel=(t)=>{let{deltaX:e,deltaY:n,deltaMode:i}=t,s=m_(i,this.window.width),r=m_(i,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:t})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}}var g_=(t)=>Math.min(1,1.001-2**(-10*t)),Ta=new WeakMap;class wa{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new kd;emitter=new ba;dimensions;virtualScroll;static get(t){return Ta.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:r=0.075,touchInertiaExponent:o=1.7,duration:a,easing:l,lerp:c=0.1,infinite:h=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:u=1,wheelMultiplier:_=1,autoResize:x=!0,prevent:p,virtualScroll:m,overscroll:y=!0,autoRaf:w=!1,anchors:v=!1,autoToggle:M=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:g=!1,naiveDimensions:S=g,stopInertiaOnNavigate:A=!1,respectReducedMotion:P=!0}={}){if(window.lenisVersion=Bd,!window.lenis)window.lenis={};if(window.lenis.version=Bd,f==="horizontal")window.lenis.horizontal=!0;if(s===!0)window.lenis.touch=!0;if(this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),!t||t===document.documentElement)t=window;if(typeof a==="number"&&typeof l!=="function")l=g_;else if(typeof l==="function"&&typeof a!=="number")a=1;if(this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:r,touchInertiaExponent:o,duration:a,easing:l,lerp:c,infinite:h,gestureOrientation:d,orientation:f,touchMultiplier:u,wheelMultiplier:_,autoResize:x,prevent:p,virtualScroll:m,overscroll:y,autoRaf:w,anchors:v,autoToggle:M,allowNestedScroll:E,naiveDimensions:S,stopInertiaOnNavigate:A,respectReducedMotion:P},this.dimensions=new zd(t,e,{autoResize:x}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.addEventListener("click",this.onClick);if(this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Gd(n,{touchMultiplier:u,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle)this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd);Ta.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();if(this.nestedInstances.clear(),Ta.get(this.rootElement)===this)Ta.delete(this.rootElement);if(this.emitter.destroy(),this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.removeEventListener("click",this.onClick);if(this.options.autoToggle)this.rootElement.removeEventListener("transitionend",this.onTransitionEnd);if(this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId)cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=(t)=>{if(!(t instanceof CustomEvent)){if(this.isScrolling==="smooth"||this.isScrolling===!1)t.stopPropagation()}};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){if(["hidden","clip"].includes(this.overflow))this.internalStop();else this.internalStart()}onTransitionEnd=(t)=>{if(t.propertyName?.includes("overflow")&&t.target===this.rootElement)this.checkOverflow()};setScroll(t){if(this.isHorizontal)this.options.wrapper.scrollTo({left:t,behavior:"instant"});else this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=(t)=>{let i=t.composedPath().filter((r)=>r instanceof HTMLAnchorElement&&r.href).map((r)=>new URL(r.href)),s=new URL(window.location.href);if(this.options.anchors){let r=i.find((o)=>s.host===o.host&&s.pathname===o.pathname&&o.hash);if(r){let o=typeof this.options.anchors==="object"&&this.options.anchors?this.options.anchors:void 0,a=decodeURIComponent(r.hash);this.scrollTo(a,o);return}}if(this.options.stopInertiaOnNavigate){if(i.some((o)=>s.host===o.host&&s.pathname!==o.pathname)){this.internalReset();return}}};onPointerDown=(t)=>{if(t.button===1)this.internalReset()};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],r=i[i.length-1],o=40,a=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,l=Math.hypot(n.clientX-r.right,n.clientY-r.bottom)<=o;return a||l}onVirtualScroll=(t)=>{if(typeof this.options.virtualScroll==="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:i}),i.ctrlKey)return;if(i.lenisStopPropagation)return;let s=i.type.includes("touch"),r=i.type.includes("wheel");if(s&&this.isIos){if(i.type==="touchstart")this._isDraggingSelection=this.isTouchOnSelectionHandle(i);if(this._isDraggingSelection){if(i.type==="touchend")this._isDraggingSelection=!1;return}}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let o=e===0&&n===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(o)return;if(l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=i.composedPath();f=f.slice(0,f.indexOf(this.rootElement));let d=this.options.prevent,u=(M)=>typeof d==="function"&&d?.(M)||M.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||s&&M.hasAttribute?.("data-lenis-prevent-touch")||r&&M.hasAttribute?.("data-lenis-prevent-wheel"),_=f.find((M)=>M instanceof HTMLElement&&(u(M)||this.options.allowNestedScroll&&this.hasNestedScroll(M,{deltaX:e,deltaY:n})));if(_){if(c&&(r&&this.options.smoothWheel||s&&this.options.syncTouch)&&!f.slice(f.indexOf(_)).some((M)=>M instanceof HTMLElement&&u(M))&&this.isNestedAdoptable(_))this.adoptNestedScroller(_,t);return}if(l)return;let x=this.options.syncTouch&&s||this.options.smoothWheel&&r,p=!x&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!p){if(i.cancelable)i.preventDefault();return}if(!x){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let m=n;if(this.options.gestureOrientation==="both")m=Math.abs(n)>Math.abs(e)?n:e;else if(this.options.gestureOrientation==="horizontal")m=e;if(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?m:n)>0||this.animatedScroll===this.limit&&(this._adopter?m:n)<0))i.lenisStopPropagation=!0;if(i.cancelable)i.preventDefault();let y=s&&this.options.syncTouch,v=s&&i.type==="touchend";if(v)m=Math.sign(m)*Math.abs(this.velocity)**this.options.touchInertiaExponent;this.scrollTo(this.targetScroll+m,{programmatic:!1,...y?{lerp:v?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;if(this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),!this.isStopped)this.isScrolling="native";this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout);this._resetVelocityTimeout=setTimeout(()=>{if(this._resetVelocityTimeout=null,this.isScrolling==="smooth")return;if(this.isScrolling===!1&&this.velocity===0)return;this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(!this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}internalStart(){if(!this.isStopped)return;this.internalReset(),this.isStopped=!1,this.emit()}stop(){if(this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}internalStop(){if(this.isStopped)return;this.internalReset(),this.isStopped=!0,this.emit()}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=(t)=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*0.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);if(++this._nestedSweepFrame>=60)this._nestedSweepFrame=0,this.sweepNestedInstances()}if(this.options.autoRaf)this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();if(!this.options.autoRaf||this._rafId!==null)return;this._rafId=requestAnimationFrame((t)=>{this.time=t-16.666666666666668,this.raf(t)})}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:r=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:a=s?this.options.easing:void 0,onStart:l,onComplete:c,force:h=!1,userData:f}={}){if(this.prefersReducedMotion)if(s)n=!0;else r=1,o=void 0,a=void 0;if((this.isStopped||this._isLocked)&&!h)return;let d=t,u=e;if(typeof d==="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d==="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let _=null;if(typeof d==="string"){if(_=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),!_)if(d==="#top")d=0;else console.warn("Lenis: Target not found",d)}else if(d instanceof Element)_=d;if(_){if(this.options.wrapper!==window){let v=this.rootElement.getBoundingClientRect();u-=this.isHorizontal?v.left:v.top}let x=_.getBoundingClientRect(),p=getComputedStyle(_),m=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),y=getComputedStyle(this.rootElement),w=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);d=(this.isHorizontal?x.left:x.top)+this.animatedScroll-(Number.isNaN(m)?0:m)-(Number.isNaN(w)?0:w)}}if(typeof d!=="number")return;if(d+=u,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let _=d-this.animatedScroll;if(_>this.limit/2)d-=this.limit;else if(_<-this.limit/2)d+=this.limit}}else d=Sc(0,d,this.limit);if(d===this.targetScroll){l?.(this),c?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}if(!s)this.targetScroll=d;if(typeof o==="number"&&typeof a!=="function")a=g_;else if(typeof a==="function"&&typeof o!=="number")o=1;this.animate.fromTo(this.animatedScroll,d,{duration:o,easing:a,lerp:r,onStart:()=>{if(i)this.isLocked=!0;this.isScrolling="smooth",l?.(this)},onUpdate:(_,x)=>{if(this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s)this.targetScroll=_;if(!x)this.emit();if(x)this.internalReset(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent()}}),this.startRaf()}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)if(!t.rootElement.isConnected)this.nestedInstances.delete(t),t.destroy()}isNestedAdoptable(t){if(Ta.has(t))return!1;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)return!1;return!0}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,r=i&&!s?"horizontal":"vertical",o=window.lenis?.horizontal,a=new wa({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});if(a._adopter=this,window.lenis)window.lenis.horizontal=o;if(this.nestedInstances.add(a),e.event.type.includes("touch"))a.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,a.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,a.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,a.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y;a.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();if(!t._lenis)t._lenis={};let s=t._lenis,r,o,a,l,c,h,f,d,u,_;if(i-(s.time??0)>2000){s.time=Date.now();let g=window.getComputedStyle(t);if(s.computedStyle=g,r=["auto","overlay","scroll"].includes(g.overflowX),o=["auto","overlay","scroll"].includes(g.overflowY),c=["auto"].includes(g.overscrollBehaviorX),h=["auto"].includes(g.overscrollBehaviorY),s.hasOverflowX=r,s.hasOverflowY=o,!(r||o))return!1;f=t.scrollWidth,d=t.scrollHeight,u=t.clientWidth,_=t.clientHeight,a=f>u,l=d>_,s.isScrollableX=a,s.isScrollableY=l,s.scrollWidth=f,s.scrollHeight=d,s.clientWidth=u,s.clientHeight=_,s.hasOverscrollBehaviorX=c,s.hasOverscrollBehaviorY=h}else a=s.isScrollableX,l=s.isScrollableY,r=s.hasOverflowX,o=s.hasOverflowY,f=s.scrollWidth,d=s.scrollHeight,u=s.clientWidth,_=s.clientHeight,c=s.hasOverscrollBehaviorX,h=s.hasOverscrollBehaviorY;if(!(r&&a||o&&l))return!1;let x=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",p,m,y,w,v,M;if(x==="horizontal")p=Math.round(t.scrollLeft),m=f-u,y=e,w=r,v=a,M=c;else if(x==="vertical")p=Math.round(t.scrollTop),m=d-_,y=n,w=o,v=l,M=h;else return!1;if(!M&&(p>=m||p<=0))return!0;return(y>0?p<m:p>0)&&w&&v}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){if(this.options.naiveDimensions){if(this.isHorizontal)return this.rootElement.scrollWidth-this.rootElement.clientWidth;return this.rootElement.scrollHeight-this.rootElement.clientHeight}return this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?f_(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){if(this._isScrolling!==t)this._isScrolling=t,this.updateClassName()}get isStopped(){return this._isStopped}set isStopped(t){if(this._isStopped!==t)this._isStopped=t,this.updateClassName()}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){if(this._isLocked!==t)this._isLocked=t,this.updateClassName()}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";if(this.options.autoToggle)t+=" lenis-autoToggle";if(this.isStopped)t+=" lenis-stopped";if(this.isLocked)t+=" lenis-locked";if(this.isScrolling)t+=" lenis-scrolling";if(this.isScrolling==="smooth")t+=" lenis-smooth";return t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach((t)=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))if(t==="lenis"||t.startsWith("lenis-"))this.rootElement.classList.remove(t)}}var Hd=matchMedia("(prefers-reduced-motion: reduce)").matches;yi.registerPlugin(te,yc);var Mc=null;if(!Hd)document.documentElement.style.scrollBehavior="auto",Mc=new wa({duration:1.15,easing:(t)=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:!0}),Mc.on("scroll",te.update),yi.ticker.add((t)=>Mc.raf(t*1000)),yi.ticker.lagSmoothing(0),document.querySelectorAll('a[href^="#"]').forEach((t)=>t.addEventListener("click",(e)=>{let n=t.getAttribute("href"),i=n.length>1&&document.querySelector(n);if(i)e.preventDefault(),Mc.scrollTo(i,{offset:-72}),history.replaceState(null,"",n)}));document.fonts.ready.then(()=>{if(Hd)return;document.querySelectorAll(".sec-head h2, .end-note, .free-in h2").forEach((e)=>{let n=yc.create(e,{type:"words,lines",mask:"lines",linesClass:"sl"});yi.from(n.words,{yPercent:110,opacity:0,duration:0.9,ease:"expo.out",stagger:0.035,scrollTrigger:{trigger:e,start:"top 85%",once:!0}})}),yi.utils.toArray(".bento .tile, .tools li, .qa details, .frame").forEach((e,n)=>{yi.from(e,{y:40,opacity:0,duration:1,ease:"expo.out",delay:n%3*0.06,scrollTrigger:{trigger:e,start:"top 90%",once:!0}})});let t=document.querySelector(".frame");if(t)yi.fromTo(t,{scale:0.92,rotateX:8,transformPerspective:1400},{scale:1,rotateX:0,ease:"none",scrollTrigger:{trigger:t,start:"top bottom",end:"center center",scrub:!0}});yi.to(".stage-word",{xPercent:-6,ease:"none",scrollTrigger:{trigger:"#hikaye",start:"top bottom",end:"bottom top",scrub:!0}})});var Aa=document.getElementById("hikaye"),Ea=Aa&&Aa.querySelector(".scene");function hT(){try{let t=document.createElement("canvas");return!!(t.getContext("webgl2")||t.getContext("webgl"))}catch{return!1}}if(Aa&&Ea&&!Hd&&hT())document.fonts.load('700 40px "DM Sans"').finally(uT);function uT(){let i={bg:"#202a1f",bg2:"#182017",line:"#46523f",ink:"#f2f3e9",muted:"#a9b3a4",faint:"#7f8c79",lime:"#d4f28c",warn:"#f2b36f",dark:"#1b2715"},s=[2,0,3,1,4,2,1,0,3,2,4,1,0,2,3,1,4,0,2,3],r=s.map((J,Rt)=>[4,9,13,17].includes(Rt)?(J+2)%5:[11,18].includes(Rt)?-1:J),o=[["Pzt","Problemler","40 dk"],["Sal","Üslü sayılar","30 dk"],["Çar","Paragraf","40 dk"],["Per","Problemler tekrar","30 dk",1],["Cum","Deneme analizi","20 dk"],["Cmt","Fonksiyonlar","45 dk"],["Paz","Dinlenme","—"]],a=[0.38,0.42,0.4,0.51,0.49,0.58,0.62,0.74],l=1.6,c=()=>{let J=document.createElement("canvas");return J.width=1228.8000000000002,J.height=1638.4,J.getContext("2d").scale(1.6,1.6),J},h=(J,Rt,Ot,It,Y,zt)=>{J.beginPath(),J.roundRect(Rt,Ot,It,Y,zt)};function f(J,Rt,Ot){let It=J.createLinearGradient(0,0,768,1024);It.addColorStop(0,i.bg),It.addColorStop(1,i.bg2),J.fillStyle=It,J.fillRect(0,0,768,1024),J.fillStyle=i.ink,J.font='700 44px "DM Sans", system-ui, sans-serif',J.textBaseline="alphabetic",J.fillText(Rt,56,104),J.fillStyle=i.faint,J.font='500 26px "DM Sans", system-ui, sans-serif',J.textAlign="right",J.fillText(Ot,712,104),J.textAlign="left",J.setLineDash([8,10]),J.strokeStyle=i.line,J.lineWidth=2,J.beginPath(),J.moveTo(56,136),J.lineTo(712,136),J.stroke(),J.setLineDash([])}let d=c(),u=d.getContext("2d");function _(J){f(u,"Deneme 8","TYT Matematik");let Rt=0,Ot=0;for(let It=0;It<20;It++){let Y=It<10?0:1,zt=It%10,re=96+Y*330,ye=196+zt*62;u.fillStyle=i.faint,u.font='600 22px "DM Sans", system-ui, sans-serif',u.textAlign="right",u.fillText(String(It+1),re-18,ye+8),u.textAlign="left";for(let Ht=0;Ht<5;Ht++){let Se=re+14+Ht*52,B=ye,Me=It<J&&r[It]===Ht;if(u.beginPath(),u.arc(Se,B,19,0,Math.PI*2),Me)u.fillStyle=r[It]===s[It]?i.lime:i.warn,u.fill();else u.strokeStyle="#5a6853",u.lineWidth=3,u.stroke();u.fillStyle=Me?i.dark:i.faint,u.font='700 17px "DM Sans", system-ui, sans-serif',u.textAlign="center",u.fillText("ABCDE"[Ht],Se,B+6),u.textAlign="left"}if(It<J&&r[It]>=0)r[It]===s[It]?Rt++:Ot++}u.setLineDash([8,10]),u.strokeStyle=i.line,u.beginPath(),u.moveTo(56,840),u.lineTo(712,840),u.stroke(),u.setLineDash([]),u.fillStyle=i.muted,u.font='500 30px "DM Sans", system-ui, sans-serif',u.fillText("Net",56,930),u.fillStyle=i.lime,u.font='700 120px "DM Sans", system-ui, sans-serif',u.textAlign="right",u.fillText((Math.round((Rt-Ot/4)*100)/100).toLocaleString("tr-TR"),712,960),u.textAlign="left"}function x(){f(u,"TYT Matematik","son 8 deneme"),u.strokeStyle="rgba(255,255,255,.06)",u.lineWidth=2;for(let J=0;J<5;J++){let Rt=230+J*130;u.beginPath(),u.moveTo(56,Rt),u.lineTo(712,Rt),u.stroke()}u.fillStyle=i.muted,u.font='500 30px "DM Sans", system-ui, sans-serif',u.fillText("Bu ay",56,930),u.fillStyle=i.lime,u.font='700 86px "DM Sans", system-ui, sans-serif',u.textAlign="right",u.fillText("+6,5 net",712,950),u.textAlign="left"}let p=c(),m=p.getContext("2d");function y(J){f(m,"Bu haftanın planı","günde 2 saat"),o.forEach(([Rt,Ot,It,Y],zt)=>{if(zt>=J)return;let re=176+zt*92;h(m,56,re,656,76,18),m.fillStyle=Y?"rgba(212,242,140,.12)":"rgba(255,255,255,.04)",m.fill(),m.strokeStyle=Y?i.lime:"#3d4839",m.lineWidth=2,m.stroke(),m.fillStyle=i.faint,m.font='600 26px "DM Sans", system-ui, sans-serif',m.fillText(Rt,84,re+48),m.fillStyle=i.ink,m.font='600 30px "DM Sans", system-ui, sans-serif',m.fillText(Ot,170,re+48),m.fillStyle=i.faint,m.font='500 26px "DM Sans", system-ui, sans-serif',m.textAlign="right",m.fillText(It,684,re+48),m.textAlign="left"})}let w=document.createElement("canvas");w.className="fx-canvas",w.setAttribute("aria-hidden","true"),Ea.append(w),Aa.classList.add("has-webgl");let v=new Su({canvas:w,antialias:!0,alpha:!0,powerPreference:"high-performance"});v.setPixelRatio(Math.min(devicePixelRatio,2)),v.outputColorSpace=Co,v.shadowMap.enabled=!0,v.shadowMap.type=$a;let M=new cl,E=new Cn(30,1,0.1,100);E.position.set(0,0,13),M.add(new bl(16777215,1.1));let g=new Ml(16777215,2.6);g.position.set(4,6,8),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.radius=6,Object.assign(g.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:30}),M.add(g);let S=new Fo(new Kt(i.lime),40,20,2);S.position.set(-4,2,-3),M.add(S);let A=new Fo(13625504,12,18,2);A.position.set(3,-3,5),M.add(A);let P=new Zn(new Ks(30,30),new _l({opacity:0.45}));P.rotation.x=-Math.PI/2,P.position.y=-2.9,P.receiveShadow=!0,M.add(P);let D=new Do(d),L=new Do(p);[D,L].forEach((J)=>{J.colorSpace=Co,J.anisotropy=v.capabilities.getMaxAnisotropy()});let O=new js({color:2897706,roughness:0.6,metalness:0.1}),F=new js({map:D,roughness:0.62,metalness:0.05}),G=new js({map:L,roughness:0.62,metalness:0.05}),X=3,N=4,q=0.06,H=new Zn(new Ki(X,N,q),[O,O,O,O,F,G]);H.castShadow=!0;let C=new ps;C.add(H),M.add(C);let ct=a.map((J,Rt)=>{let Ot=Rt===a.length-1,It=new Zn(new Ki(0.24,0.24,1),new js({color:Ot?i.lime:5662797,roughness:0.4,metalness:0.1,emissive:Ot?new Kt(i.lime):new Kt(0),emissiveIntensity:Ot?0.35:0}));return It.castShadow=!0,It.position.set(-1.12+Rt*0.32,-0.55,q/2),It.scale.z=0.0001,It.userData.v=J,It.visible=!1,H.add(It),It}),_t=-1,j=-1,tt=!1;_(0),y(0);let dt={p:0,mx:0,my:0},wt=(J,Rt=0,Ot=1)=>Math.min(Ot,Math.max(Rt,J)),yt=(J,Rt,Ot)=>wt((J-Rt)/(Ot-Rt)),vt=(J)=>J<0.5?4*J*J*J:1-Math.pow(-2*J+2,3)/2;function Xt(J,Rt){let Ot=vt(yt(J,0,0.26)),It=vt(yt(J,0.3,0.5)),Y=vt(yt(J,0.58,0.74)),zt=vt(yt(J,0.74,0.88)),re=vt(yt(J,0.8,0.97)),ye=Math.sin(Rt*1.2)*0.06*(1-zt);C.position.y=ye+vs.lerp(0,-0.35,zt),H.rotation.x=vs.lerp(0.32,0.02,Ot)-1.05*zt+dt.my*0.12,H.rotation.y=vs.lerp(-0.62,-0.08,Ot)+Math.PI*It+Math.PI*Y+0.35*zt+dt.mx*0.18,H.rotation.z=vs.lerp(0.08,0,Ot)-0.12*zt,E.position.y=vs.lerp(0,1.2,zt),E.lookAt(0,vs.lerp(0,-0.4,zt),0);let Ht=Math.round(yt(J,0.04,0.28)*20),Se=Y>0.5;if(Se!==tt)tt=Se,tt?x():_(Ht),D.needsUpdate=!0,_t=Ht;if(!tt&&Ht!==_t)_(Ht),D.needsUpdate=!0,_t=Ht;let B=Math.round(yt(J,0.42,0.58)*o.length);if(B!==j)y(B),L.needsUpdate=!0,j=B;ct.forEach((Me,Vt)=>{let me=wt(re*1.4-Vt*0.05);Me.visible=me>0.001;let ut=Math.max(0.0001,Me.userData.v*2.6*me);Me.scale.z=ut,Me.position.z=q/2+ut/2}),S.intensity=40+30*zt}function Gt(){let J=Ea.getBoundingClientRect();v.setSize(J.width,J.height,!1),E.aspect=J.width/J.height,E.position.z=J.width<500?13.5:11.2,E.updateProjectionMatrix()}new ResizeObserver(Gt).observe(Ea),Gt();let Nt={p:0};te.create({trigger:Aa,start:"top top",end:"bottom bottom",onUpdate:(J)=>{Nt.p=J.progress}}),addEventListener("pointermove",(J)=>{dt.tmx=J.clientX/innerWidth-0.5,dt.tmy=J.clientY/innerHeight-0.5},{passive:!0});let $t=!1;new IntersectionObserver((J)=>{$t=J[0].isIntersecting},{rootMargin:"100px"}).observe(Ea),yi.ticker.add((J)=>{if(!$t)return;dt.p+=(Nt.p-dt.p)*0.12,dt.mx+=((dt.tmx||0)-dt.mx)*0.05,dt.my+=((dt.tmy||0)-dt.my)*0.05,Xt(dt.p,J),v.render(M,E)})}
