var ny=Object.defineProperty;var Qp=(i,t)=>{for(var e in t)ny(i,e,{get:t[e],enumerable:!0})};var qm=0,Sf=1,Ym=2;var Gr=1,Zm=2,qs=3,Fn=0,ke=1,Ge=2,Hr=0,Ys=1,bf=2,wf=3,Tf=4,Jm=5;var Wr=100,$m=101,Km=102,Qm=103,jm=104,tg=200,eg=201,ng=202,ig=203,Af=204,Ef=205,rg=206,sg=207,og=208,ag=209,cg=210,lg=211,ug=212,hg=213,fg=214,$c=0,Kc=1,Qc=2,As=3,jc=4,tl=5,el=6,nl=7,Dl=0,dg=1,pg=2,Jn=0,Rf=1,If=2,Cf=3,Pf=4,Df=5,Lf=6,Nf=7;var Bf=300,Yi=301,dr=302,va=303,Ma=304,il=1e3,Si=1001,rl=1002,Se=1003,Ll=1004;var Uf=1005;var yn=1006,mg=1007;var Xr=1008;var rn=1009,Zs=1010,Sa=1011,pr=1012,Zi=1013,Ke=1014,Ne=1015,ai=1016,Nl=1017,Bl=1018,qr=1020,Ff=35902,Of=35899,zf=1021,Vf=1022,Je=1023,wi=1026,Ri=1027,Js=1028,Yr=1029,Ii=1030,mr=1031;var gr=1033,ba=33776,wa=33777,Ta=33778,Aa=33779,Ul=35840,Fl=35841,Ol=35842,zl=35843,Vl=36196,kl=37492,Gl=37496,Hl=37488,Wl=37489,Ea=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,Ql=37814,jl=37815,tu=37816,eu=37817,nu=37818,iu=37819,ru=37820,su=37821,ou=36492,au=36494,cu=36495,lu=36283,uu=36284,Ra=36285,hu=36286;var ko=2300,sl=2301,Zc=2302,cf=2303,lf=2400,uf=2401,hf=2402;var gg=3200,kf=3201;var Ia=0,xg=1,Ji="",_n="srgb",Go="srgb-linear",Ho="linear",Te="srgb";var Jc=7680;var _g=519,yg=512,vg=513,Mg=514,Gf=515,Sg=516,bg=517,Hf=518,Wf=519,wg=35044;var Xf="300 es",qn=2e3,Es=2001;function iy(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jp(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function tm(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let r=0,s;for(;(s=2*r+1)<n&&(s+1<n&&i[s+1]<i[s]&&s++,!(i[s]>=e));)i[r]=i[s],r=s;return i[r]=e,t}var ry={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ry.Float16Array=Float16Array);function sy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tg(){let i=Wo("canvas");return i.style.display="block",i}var em={},Rs=null;function qf(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function Ag(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Ag(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Ag(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yn(...i){let t=i.join(" ");t in em||(em[t]=!0,Zt(...i))}function Eg(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Rg={[$c]:$c,[Qc]:el,[jc]:jc,[As]:tl,[Kc]:Kc,[el]:Qc,[nl]:nl,[tl]:As},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ch=Math.PI/180,ol=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function oy(i,t){return(i%t+t)%t}function Ph(i,t,e){return(1-e)*i+e*t}function fu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ay(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cy(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],p=s[o+0],g=s[o+1],x=s[o+2],S=s[o+3];if(h!==S||c!==p||l!==g||u!==x){let _=c*p+l*g+u*x+h*S;_<0&&(p=-p,g=-g,x=-x,S=-S,_=-_);let y=1-a;if(_<.9995){let v=Math.acos(_),m=Math.sin(v);y=Math.sin(y*v)/m,a=Math.sin(a*v)/m,c=c*y+p*a,l=l*y+g*a,u=u*y+x*a,h=h*y+S*a}else{c=c*y+p*a,l=l*y+g*a,u=u*y+x*a,h=h*y+S*a;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],p=s[o+1],g=s[o+2],x=s[o+3];return t[e]=a*x+u*h+c*g-l*p,t[e+1]=c*x+u*p+l*h-a*g,t[e+2]=l*x+u*g+a*p-c*h,t[e+3]=u*x-a*h-c*p-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),p=c(n/2),g=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=p*u*h+l*g*x,this._y=l*g*h-p*u*x,this._z=l*u*x+p*g*h,this._w=l*u*h-p*g*x;break;case"YXZ":this._x=p*u*h+l*g*x,this._y=l*g*h-p*u*x,this._z=l*u*x-p*g*h,this._w=l*u*h+p*g*x;break;case"ZXY":this._x=p*u*h-l*g*x,this._y=l*g*h+p*u*x,this._z=l*u*x+p*g*h,this._w=l*u*h-p*g*x;break;case"ZYX":this._x=p*u*h-l*g*x,this._y=l*g*h+p*u*x,this._z=l*u*x-p*g*h,this._w=l*u*h+p*g*x;break;case"YZX":this._x=p*u*h+l*g*x,this._y=l*g*h+p*u*x,this._z=l*u*x-p*g*h,this._w=l*u*h-p*g*x;break;case"XZY":this._x=p*u*h-l*g*x,this._y=l*g*h-p*u*x,this._z=l*u*x+p*g*h,this._w=l*u*h+p*g*x;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-l)*g,this._z=(o-r)*g}else if(n>a&&n>h){let g=2*Math.sqrt(1+n-a-h);this._w=(u-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+l)/g}else if(a>h){let g=2*Math.sqrt(1+a-n-h);this._w=(s-l)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+h-n-a);this._w=(o-r)/g,this._x=(s+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new D,nm=new Ai,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],g=n[5],x=n[8],S=r[0],_=r[3],y=r[6],v=r[1],m=r[4],f=r[7],M=r[2],d=r[5],b=r[8];return s[0]=o*S+a*v+c*M,s[3]=o*_+a*m+c*d,s[6]=o*y+a*f+c*b,s[1]=l*S+u*v+h*M,s[4]=l*_+u*m+h*d,s[7]=l*y+u*f+h*b,s[2]=p*S+g*v+x*M,s[5]=p*_+g*m+x*d,s[8]=p*y+g*f+x*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,p=a*c-u*s,g=l*s-o*c,x=e*h+n*p+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=h*S,t[1]=(r*l-u*n)*S,t[2]=(a*n-r*o)*S,t[3]=p*S,t[4]=(u*e-r*c)*S,t[5]=(r*s-a*e)*S,t[6]=g*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(t,e)),this}rotate(t){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-t)),this}translate(t,e){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new Jt,im=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ly(){let i={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Te&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(r.r=Ts(r.r),r.g=Ts(r.g),r.b=Ts(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ji?Ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Go]:{primaries:t,whitePoint:n,transfer:Ho,toXYZ:im,fromXYZ:rm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:im,fromXYZ:rm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var he=ly();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Wo("canvas")),ls.width=t.width,ls.height=t.height;let r=ls.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uy=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nh(r[o].image)):s.push(Nh(r[o]))}else s=Nh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var hy=0,Bh=new D,vn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,r=Si,s=yn,o=Xr,a=Je,c=rn,l=i.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=$s(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case il:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case il:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Bf;vn.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],u=c[4],h=c[8],p=c[1],g=c[5],x=c[9],S=c[2],_=c[6],y=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+S)<.1&&Math.abs(x+_)<.1&&Math.abs(l+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,f=(g+1)/2,M=(y+1)/2,d=(u+p)/4,b=(h+S)/4,w=(x+_)/4;return m>f&&m>M?m<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(m),r=d/n,s=b/n):f>M?f<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(f),n=d/r,s=w/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=b/s,r=w/s),this.set(n,r,s,e),this}let v=Math.sqrt((_-x)*(_-x)+(h-S)*(h-S)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(_-x)/v,this.y=(h-S)/v,this.z=(p-u)/v,this.w=Math.acos((l+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new vn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Se,this.minFilter=Se,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Se,this.minFilter=Se,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,o,a,c,l,u,h,p,g,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,h,p,g,x,S,_)}set(t,e,n,r,s,o,a,c,l,u,h,p,g,x,S,_){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=c,y[2]=l,y[6]=u,y[10]=h,y[14]=p,y[3]=g,y[7]=x,y[11]=S,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/us.setFromMatrixColumn(t,0).length(),s=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let p=o*u,g=o*h,x=a*u,S=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=g+x*l,e[5]=p-S*l,e[9]=-a*c,e[2]=S-p*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,g=c*h,x=l*u,S=l*h;e[0]=p+S*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=g*a-x,e[6]=S+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,g=c*h,x=l*u,S=l*h;e[0]=p-S*a,e[4]=-o*h,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*u,e[9]=S-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,g=o*h,x=a*u,S=a*h;e[0]=c*u,e[4]=x*l-g,e[8]=p*l+S,e[1]=c*h,e[5]=S*l+p,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,g=o*l,x=a*c,S=a*l;e[0]=c*u,e[4]=S-p*h,e[8]=x*h+g,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=g*h+x,e[10]=p-S*h}else if(t.order==="XZY"){let p=o*c,g=o*l,x=a*c,S=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=p*h+S,e[5]=o*u,e[9]=g*h-x,e[2]=x*h-g,e[6]=a*u,e[10]=S*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fy,t,dy)}lookAt(t,e,n){let r=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ir.crossVectors(n,Cn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ir.crossVectors(n,Cn)),ir.normalize(),dc.crossVectors(Cn,ir),r[0]=ir.x,r[4]=dc.x,r[8]=Cn.x,r[1]=ir.y,r[5]=dc.y,r[9]=Cn.y,r[2]=ir.z,r[6]=dc.z,r[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],g=n[13],x=n[2],S=n[6],_=n[10],y=n[14],v=n[3],m=n[7],f=n[11],M=n[15],d=r[0],b=r[4],w=r[8],A=r[12],T=r[1],R=r[5],E=r[9],I=r[13],L=r[2],B=r[6],O=r[10],U=r[14],G=r[3],k=r[7],Z=r[11],$=r[15];return s[0]=o*d+a*T+c*L+l*G,s[4]=o*b+a*R+c*B+l*k,s[8]=o*w+a*E+c*O+l*Z,s[12]=o*A+a*I+c*U+l*$,s[1]=u*d+h*T+p*L+g*G,s[5]=u*b+h*R+p*B+g*k,s[9]=u*w+h*E+p*O+g*Z,s[13]=u*A+h*I+p*U+g*$,s[2]=x*d+S*T+_*L+y*G,s[6]=x*b+S*R+_*B+y*k,s[10]=x*w+S*E+_*O+y*Z,s[14]=x*A+S*I+_*U+y*$,s[3]=v*d+m*T+f*L+M*G,s[7]=v*b+m*R+f*B+M*k,s[11]=v*w+m*E+f*O+M*Z,s[15]=v*A+m*I+f*U+M*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],p=t[10],g=t[14],x=t[3],S=t[7],_=t[11],y=t[15],v=c*g-l*p,m=a*g-l*h,f=a*p-c*h,M=o*g-l*u,d=o*p-c*u,b=o*h-a*u;return e*(S*v-_*m+y*f)-n*(x*v-_*M+y*d)+r*(x*m-S*M+y*b)-s*(x*f-S*d+_*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(s*u-a*c)+r*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],p=t[10],g=t[11],x=t[12],S=t[13],_=t[14],y=t[15],v=e*a-n*o,m=e*c-r*o,f=e*l-s*o,M=n*c-r*a,d=n*l-s*a,b=r*l-s*c,w=u*S-h*x,A=u*_-p*x,T=u*y-g*x,R=h*_-p*S,E=h*y-g*S,I=p*y-g*_,L=v*I-m*E+f*R+M*T-d*A+b*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(a*I-c*E+l*R)*B,t[1]=(r*E-n*I-s*R)*B,t[2]=(S*b-_*d+y*M)*B,t[3]=(p*d-h*b-g*M)*B,t[4]=(c*T-o*I-l*A)*B,t[5]=(e*I-r*T+s*A)*B,t[6]=(_*f-x*b-y*m)*B,t[7]=(u*b-p*f+g*m)*B,t[8]=(o*E-a*T+l*w)*B,t[9]=(n*T-e*E-s*w)*B,t[10]=(x*d-S*f+y*v)*B,t[11]=(h*f-u*d-g*v)*B,t[12]=(a*A-o*R-c*w)*B,t[13]=(e*R-n*A+r*w)*B,t[14]=(S*m-x*M-_*v)*B,t[15]=(u*M-h*m+p*v)*B,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,p=s*l,g=s*u,x=s*h,S=o*u,_=o*h,y=a*h,v=c*l,m=c*u,f=c*h,M=n.x,d=n.y,b=n.z;return r[0]=(1-(S+y))*M,r[1]=(g+f)*M,r[2]=(x-m)*M,r[3]=0,r[4]=(g-f)*d,r[5]=(1-(p+y))*d,r[6]=(_+v)*d,r[7]=0,r[8]=(x+m)*b,r[9]=(_-v)*b,r[10]=(1-(p+S))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=us.set(r[0],r[1],r[2]).length(),a=us.set(r[4],r[5],r[6]).length(),c=us.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ii.copy(this);let l=1/o,u=1/a,h=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,e.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=qn,c=!1){let l=this.elements,u=2*s/(e-t),h=2*s/(n-r),p=(e+t)/(e-t),g=(n+r)/(n-r),x,S;if(c)x=s/(o-s),S=o*s/(o-s);else if(a===qn)x=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===Es)x=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=qn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-r),p=-(e+t)/(e-t),g=-(n+r)/(n-r),x,S;if(c)x=1/(o-s),S=o/(o-s);else if(a===qn)x=-2/(o-s),S=-(o+s)/(o-s);else if(a===Es)x=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},us=new D,ii=new Pt,fy=new D(0,0,0),dy=new D(1,1,1),ir=new D,dc=new D,Cn=new D,sm=new Pt,om=new Ai,Nn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return om.setFromEuler(this),this.setFromQuaternion(om,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},py=0,am=new D,hs=new Ai,Oi=new Pt,pc=new D,Po=new D,my=new D,gy=new Ai,cm=new D(1,0,0),lm=new D(0,1,0),um=new D(0,0,1),hm={type:"added"},xy={type:"removed"},fs={type:"childadded",child:null},Uh={type:"childremoved",child:null},Fh=!0,Oh=!0,$e=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Nn,n=new Ai,r=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Jt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Fh,this.matrixWorldAutoUpdate=Oh,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(cm,t)}rotateY(t){return this.rotateOnAxis(lm,t)}rotateZ(t){return this.rotateOnAxis(um,t)}translateOnAxis(t,e){return am.copy(t).applyQuaternion(this.quaternion),this.position.add(am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cm,t)}translateY(t){return this.translateOnAxis(lm,t)}translateZ(t){return this.translateOnAxis(um,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pc.copy(t):pc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Po,pc,this.up):Oi.lookAt(pc,Po,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(Oi),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hm),fs.child=t,this.dispatchEvent(fs),fs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xy),Uh.child=t,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hm),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,my),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,gy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),p=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh=t}};$e.DEFAULT_UP=new D(0,1,0);var Oe=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},_y={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let _=e.getJointPose(S,n),y=this._getHandJoint(l,S);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),g=.02,x=.005;l.inputState.pinching&&p>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_y)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=he.workingColorSpace){if(t=oy(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=zh(o,s,t+1/3),this.g=zh(o,s,t),this.b=zh(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,e=_n){function n(s){s!==void 0&&parseFloat(s)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Ig[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return he.workingToColorSpace(un.copy(this),t),Math.round(ee(un.r*255,0,255))*65536+Math.round(ee(un.g*255,0,255))*256+Math.round(ee(un.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(un.copy(this),e);let n=un.r,r=un.g,s=un.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=_n){he.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,r=un.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Cr),ri.s===0&&(ri.h=Cr.h),Cr.s===0&&(Cr.h=ri.h);let n=Ph(ri.h,Cr.h,e),r=Ph(ri.s,Cr.s,e),s=Ph(ri.l,Cr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new te;te.NAMES=Ig;var Br=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new D,zi=new D,Vh=new D,Vi=new D,ds=new D,ps=new D,fm=new D,kh=new D,Gh=new D,Hh=new D,Wh=new ue,Xh=new ue,qh=new ue,me=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),si.subVectors(t,e),r.cross(si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){si.subVectors(r,e),zi.subVectors(n,e),Vh.subVectors(t,e);let o=si.dot(si),a=si.dot(zi),c=si.dot(Vh),l=zi.dot(zi),u=zi.dot(Vh),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let p=1/h,g=(l*c-a*u)*p,x=(o*u-a*c)*p;return s.set(1-g-x,x,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Wh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Wh.fromBufferAttribute(t,e),Xh.fromBufferAttribute(t,n),qh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Wh,s.x),o.addScaledVector(Xh,s.y),o.addScaledVector(qh,s.z),o}static isFrontFacing(t,e,n,r){return si.subVectors(n,e),zi.subVectors(t,e),si.cross(zi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),si.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;ds.subVectors(r,n),ps.subVectors(s,n),kh.subVectors(t,n);let c=ds.dot(kh),l=ps.dot(kh);if(c<=0&&l<=0)return e.copy(n);Gh.subVectors(t,r);let u=ds.dot(Gh),h=ps.dot(Gh);if(u>=0&&h<=u)return e.copy(r);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(ds,o);Hh.subVectors(t,s);let g=ds.dot(Hh),x=ps.dot(Hh);if(x>=0&&g<=x)return e.copy(s);let S=g*l-c*x;if(S<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(ps,a);let _=u*x-g*h;if(_<=0&&h-u>=0&&g-x>=0)return fm.subVectors(s,r),a=(h-u)/(h-u+(g-x)),e.copy(r).addScaledVector(fm,a);let y=1/(_+S+p);return o=S*y,a=p*y,e.copy(n).addScaledVector(ds,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ie=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(t.matrixWorld),this.union(mc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Do),gc.subVectors(this.max,Do),ms.subVectors(t.a,Do),gs.subVectors(t.b,Do),xs.subVectors(t.c,Do),!Yh(yy,ms,gs,xs,gc)))return!1;rr.subVectors(gs,ms),sr.subVectors(xs,gs),Pr.subVectors(ms,xs);let e=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Pr.z,Pr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Pr.z,0,-Pr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Pr.y,Pr.x,0];return Yh(e,ms,gs,xs,gc)?(xc.crossVectors(rr,sr),e=[xc.x,xc.y,xc.z],Yh(e,ms,gs,xs,gc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new D,new D,new D,new D,new D,new D,new D,new D],oi=new D,mc=new ie,ms=new D,gs=new D,xs=new D,rr=new D,sr=new D,Pr=new D,Do=new D,gc=new D,xc=new D,Dr=new D,yy=[1,0,0,0,1,0,0,0,1];function Yh(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Dr.fromArray(i,s);let a=r.x*Math.abs(Dr.x)+r.y*Math.abs(Dr.y)+r.z*Math.abs(Dr.z),c=t.dot(Dr),l=e.dot(Dr),u=n.dot(Dr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var qe=new D,_c=new et,vy=0,xe=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wg,this.updateRanges=[],this.gpuType=Ne,this.version=0,this._normalizationScale=t!==void 0?Yf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_c.fromBufferAttribute(this,e),_c.applyMatrix3(t),this.setXY(e,_c.x,_c.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ay(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cy(t,this.array)}};var Ds=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},My=new ie,Lo=new D,Zh=new D,en=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):My.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Lo,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Zh)),this.expandByPoint(Lo.copy(t.center).sub(Zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sy=0,Xn=new Pt,Jh=new $e,_s=new D,Pn=new ie,No=new ie,_i=new D,yc=new D,vc=new D,ge=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iy(t)?Ls:Ds)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Jh.lookAt(t),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ie);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(yc.addVectors(this.boundingBox.min,Pn.min),vc.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(yc),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];No.setFromBufferAttribute(a),this.morphTargetsRelative?(yc.addVectors(Pn.min,No.min),vc.addVectors(Pn.max,No.max),Pn.expandByPoint(yc),Pn.expandByPoint(vc)):(Pn.expandByPoint(No.min),Pn.expandByPoint(No.max))}Pn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)_i.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(_i));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)_i.fromBufferAttribute(a,l),c&&(_s.fromBufferAttribute(t,l),_i.add(_s)),r=Math.max(r,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new D,c[A]=new D;let u=new D,h=new D,p=new D,g=new et,x=new et,S=new et,_=new D,y=new D;function v(A,T,R){l[A]=l[T]=l[R]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),p.fromBufferAttribute(n,R),g.fromBufferAttribute(s,A),x.fromBufferAttribute(s,T),S.fromBufferAttribute(s,R),h.sub(u),p.sub(u),x.sub(g),S.sub(g);let E=1/(x.x*S.y-S.x*x.y);isFinite(E)&&(_.copy(h).multiplyScalar(S.y).addScaledVector(p,-x.y).multiplyScalar(E),y.copy(p).multiplyScalar(x.x).addScaledVector(h,-S.x).multiplyScalar(E),a[A].add(_),a[T].add(_),a[R].add(_),c[A].add(y),c[T].add(y),c[R].add(y))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let A=0,T=m.length;A<T;++A){let R=m[A],E=R.start,I=R.count;for(let L=E,B=Math.min(t.count,E+I);L<B;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let f=new D,M=new D,d=new D,b=new D;function w(A){d.fromBufferAttribute(r,A),b.copy(d);let T=a[A];f.copy(T),f.sub(d.multiplyScalar(d.dot(T))).normalize(),f.lengthSq()===0&&(Math.abs(b.x)<.9?f.set(1,0,0):f.set(0,1,0),f.crossVectors(b,f).normalize()),M.crossVectors(b,T);let E=M.dot(c[A])<0?-1:1;o.setXYZW(A,f.x,f.y,f.z,E)}for(let A=0,T=n.count;A<T;++A)l[A]&&w(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(t)for(let p=0,g=t.count;p<g;p+=3){let x=t.getX(p+0),S=t.getX(p+1),_=t.getX(p+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,S),o.fromBufferAttribute(e,_),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,_),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),g=0,x=0;for(let S=0,_=c.length;S<_;S++){a.isInterleavedBufferAttribute?g=c[S]*a.data.stride+a.offset:g=c[S]*u;for(let y=0;y<u;y++)p[x++]=l[g++]}return new xe(p,u,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],g=t(p,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let g=l[h];u.push(g.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],h=s[l];for(let p=0,g=h.length;p<g;p++)u.push(h[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $h=new D,by=new D,wy=new Jt,Ze=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=$h.subVectors(n,e).cross(by.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta($h),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wy.getNormalMatrix(t),r=this.coplanarPoint($h).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ty=0,Zn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Ys,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Ef,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jc,this.stencilZFail=Jc,this.stencilZPass=Jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ze().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new D,Kh=new D,Mc=new D,Sc=new D,Ve=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Kh.copy(t).add(e).multiplyScalar(.5),Mc.copy(e).sub(t).normalize(),Sc.copy(this.origin).sub(Kh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Mc),a=Sc.dot(this.direction),c=-Sc.dot(Mc),l=Sc.lengthSq(),u=Math.abs(1-o*o),h,p,g,x;if(u>0)if(h=o*c-a,p=o*a-c,x=s*u,h>=0)if(p>=-x)if(p<=x){let S=1/u;h*=S,p*=S,g=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=s,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*c)+l;else p=-s,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*c)+l;else p<=-x?(h=Math.max(0,-(-o*s+a)),p=h>0?-s:Math.min(Math.max(-s,-c),s),g=-h*h+p*(p+2*c)+l):p<=x?(h=0,p=Math.min(Math.max(-s,-c),s),g=p*(p+2*c)+l):(h=Math.max(0,-(o*s+a)),p=h>0?s:Math.min(Math.max(-s,-c),s),g=-h*h+p*(p+2*c)+l);else p=o>0?-s:s,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Kh).addScaledVector(Mc,p),g}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),r=Gi.dot(Gi)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),u>=0?(s=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,p=t.y-o.y,g=t.z-o.z,x=e.x-o.x,S=e.y-o.y,_=e.z-o.z,y=n.x-o.x,v=n.y-o.y,m=n.z-o.z,f=Math.abs(c),M=Math.abs(l),d=Math.abs(u),b,w,A,T,R,E,I,L,B,O,U,G;if(f>=M&&f>=d?(A=c,E=h,B=x,G=y,c>=0?(b=l,w=u,T=p,R=g,I=S,L=_,O=v,U=m):(b=u,w=l,T=g,R=p,I=_,L=S,O=m,U=v)):M>=d?(A=l,E=p,B=S,G=v,l>=0?(b=u,w=c,T=g,R=h,I=_,L=x,O=m,U=y):(b=c,w=u,T=h,R=g,I=x,L=_,O=y,U=m)):(A=u,E=g,B=_,G=m,u>=0?(b=c,w=l,T=h,R=p,I=x,L=S,O=y,U=v):(b=l,w=c,T=p,R=h,I=S,L=x,O=v,U=y)),A===0)return null;let k=b/A,Z=w/A,$=1/A,rt=T-k*E,gt=R-Z*E,H=I-k*B,tt=L-Z*B,dt=O-k*G,pt=U-Z*G,ot=dt*tt-pt*H,ft=rt*pt-gt*dt,Ot=H*gt-tt*rt;if(r){if(ot<0||ft<0||Ot<0)return null}else if((ot<0||ft<0||Ot<0)&&(ot>0||ft>0||Ot>0))return null;let _t=ot+ft+Ot;if(_t===0)return null;let Ht=$*(ot*E+ft*B+Ot*G);return(_t>0?Ht<0:Ht>0)?null:this.at(Ht/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ns=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dm=new Pt,Lr=new Ve,bc=new en,pm=new D,wc=new D,Tc=new D,Ac=new D,mm=new D,gm=new D,xm=new D,Ec=new et,Rc=new et,Ic=new et,Qh=new ue,Cc=new ue,_m=new D,Pc=new D,se=class extends $e{constructor(t=new ge,e=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],a=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){Cc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(Qh.fromBufferAttribute(o[l],e),a?Cc.addScaledVector(Qh,h):Cc.addScaledVector(Qh.sub(n),h))}n.add(Cc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),Lr.copy(t.ray).recast(t.near),!(bc.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(bc,pm)===null||Lr.origin.distanceToSquared(pm)>(t.far-t.near)**2))&&(dm.copy(s).invert(),Lr.copy(t.ray).applyMatrix4(dm),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Lr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=p.length;x<S;x++){let _=p[x],y=o[_.materialIndex],v=Math.max(_.start,g.start),m=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let f=v,M=m;f<M;f+=3){let d=a.getX(f),b=a.getX(f+1),w=a.getX(f+2);r=Dc(this,y,t,n,l,u,h,d,b,w),r&&(r.faceIndex=Math.floor(f/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let x=Math.max(0,g.start),S=Math.min(a.count,g.start+g.count);for(let _=x,y=S;_<y;_+=3){let v=a.getX(_),m=a.getX(_+1),f=a.getX(_+2);r=Dc(this,o,t,n,l,u,h,v,m,f),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,S=p.length;x<S;x++){let _=p[x],y=o[_.materialIndex],v=Math.max(_.start,g.start),m=Math.min(c.count,Math.min(_.start+_.count,g.start+g.count));for(let f=v,M=m;f<M;f+=3){let d=f,b=f+1,w=f+2;r=Dc(this,y,t,n,l,u,h,d,b,w),r&&(r.faceIndex=Math.floor(f/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let x=Math.max(0,g.start),S=Math.min(c.count,g.start+g.count);for(let _=x,y=S;_<y;_+=3){let v=_,m=_+1,f=_+2;r=Dc(this,o,t,n,l,u,h,v,m,f),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}};function Ay(i,t,e,n,r,s,o,a){let c;if(t.side===ke?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Fn,a),c===null)return null;Pc.copy(a),Pc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pc);return l<e.near||l>e.far?null:{distance:l,point:Pc.clone(),object:i}}function Dc(i,t,e,n,r,s,o,a,c,l){i.getVertexAttribute("position",a,wc),i.getVertexAttribute("position",c,Tc),i.getVertexAttribute("position",l,Ac);let u=Ay(i,t,e,n,wc,Tc,Ac,_m);if(u){let h=new D;me.getBarycoord(_m,wc,Tc,Ac,h),r&&(i.getVertexAttribute("uv",a,Ec),i.getVertexAttribute("uv",c,Rc),i.getVertexAttribute("uv",l,Ic),u.uv=new et().addScaledVector(Ec,h.x).addScaledVector(Rc,h.y).addScaledVector(Ic,h.z)),s&&(i.getVertexAttribute("uv1",a,Ec),i.getVertexAttribute("uv1",c,Rc),i.getVertexAttribute("uv1",l,Ic),u.uv1=new et().addScaledVector(Ec,h.x).addScaledVector(Rc,h.y).addScaledVector(Ic,h.z)),o&&(i.getVertexAttribute("normal",a,mm),i.getVertexAttribute("normal",c,gm),i.getVertexAttribute("normal",l,xm),u.normal=new D().addScaledVector(mm,h.x).addScaledVector(gm,h.y).addScaledVector(xm,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new D,materialIndex:0};me.getNormal(wc,Tc,Ac,p.normal),u.face=p,u.barycoord=h}return u}var Dn=class extends vn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=Se,u=Se,h,p){super(null,o,a,c,l,u,r,s,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends xe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new Pt,ym=new Pt,Lc=[],vm=new ie,Ey=new Pt,Bo=new se,Uo=new en,qo=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ey)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ie),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),vm.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(vm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Uo.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),t.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ys),ym.multiplyMatrices(n,ys),Bo.matrixWorld=ym,Bo.raycast(t,Lc);for(let o=0,a=Lc.length;o<a;o++){let c=Lc[o];c.instanceId=s,c.object=this,e.push(c)}Lc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(r*this.count),r,this.count,Js,Ne));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nr=new en,Ry=new et(.5,.5),Nc=new D,Wi=class{constructor(t=new Ze,e=new Ze,n=new Ze,r=new Ze,s=new Ze,o=new Ze){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],p=s[6],g=s[7],x=s[8],S=s[9],_=s[10],y=s[11],v=s[12],m=s[13],f=s[14],M=s[15];if(r[0].setComponents(l-o,g-u,y-x,M-v).normalize(),r[1].setComponents(l+o,g+u,y+x,M+v).normalize(),r[2].setComponents(l+a,g+h,y+S,M+m).normalize(),r[3].setComponents(l-a,g-h,y-S,M-m).normalize(),n)r[4].setComponents(c,p,_,f).normalize(),r[5].setComponents(l-c,g-p,y-_,M-f).normalize();else if(r[4].setComponents(l-c,g-p,y-_,M-f).normalize(),e===qn)r[5].setComponents(l+c,g+p,y+_,M+f).normalize();else if(e===Es)r[5].setComponents(c,p,_,f).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);let e=Ry.distanceTo(t.center);return Nr.radius=.7071067811865476+e,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Nc.x=r.normal.x>0?t.max.x:t.min.x,Nc.y=r.normal.y>0?t.max.y:t.min.y,Nc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mm=new Pt,Yo=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Mm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Wi),n[r].setFromProjectionMatrix(Mm,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Wi),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Iy(i,t){return i-t}function Cy(i,t){return i.z-t.z}function Py(i,t){return t.z-i.z}var ff=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},Tn=new Pt,Dy=new te(1,1,1),Ly=new Wi,Ny=new Yo,Bc=new ie,yi=new en,jh=new D,Sm=new D,bm=new D,By=new D,tf=new ff,hn=new se,Uc=[];function Uy(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let r=i.count;for(let s=0;s<r;s++)for(let o=0;o<n;o++)t.setComponent(s+e,o,i.getComponent(s,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function vi(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Zo=class extends se{constructor(t,e,n=e*2,r){super(new ge,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Dn(e,t,t,Yr,Ke)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Dn(e,t,t,Je,Ne);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Dn(e,t,t,Je,Ne);n.colorSpace=he.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in t.attributes){let o=t.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),h=new xe(u,c,l);e.setAttribute(s,h)}if(t.getIndex()!==null){let s=n>65535?new Uint32Array(r):new Uint16Array(r);e.setIndex(new xe(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=t.getAttribute(n),s=e.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ie);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,Tn),this.getBoundingBoxAt(s,Bc).applyMatrix4(Tn),t.union(Bc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,Tn),this.getBoundingSphereAt(s,yi).applyMatrix4(Tn),t.union(yi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},r=null;this._availableInstanceIds.length>0?(r=tm(this._availableInstanceIds),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;Tn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Dy.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?o.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(c=tm(this._availableGeometryIds),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,t),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(r&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let h=e.getAttribute(u),p=n.getAttribute(u);Uy(h,p,c);let g=h.itemSize;for(let x=h.count,S=l;x<S;x++){let _=c+x;for(let y=0;y<g;y++)p.setComponent(_,y,0)}p.needsUpdate=!0,p.addUpdateRange(c*g,l*g)}if(r){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let p=0;p<o.count;p++)s.setX(u+p,c+o.getX(p));for(let p=o.count,g=h;p<g;p++)s.setX(u+p,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let r=0,s=n.length;r<s;r++)n[r].active&&n[r].geometryIndex===t&&this.deleteInstance(r);return e[t].active=!1,jp(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,jp(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,r=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=r[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==e){let{indexStart:u,vertexStart:h,reservedIndexCount:p}=l,g=s.index,x=g.array,S=t-h;for(let _=u;_<u+p;_++)x[_]=x[_]+S;g.array.copyWithin(e,u,u+p),g.addUpdateRange(e,p),g.needsUpdate=!0,l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:u,reservedVertexCount:h}=l,p=s.attributes;for(let g in p){let x=p[g],{array:S,itemSize:_}=x;S.copyWithin(t*_,u*_,(u+h)*_),x.addUpdateRange(t*_,h*_),x.needsUpdate=!0}l.vertexStart=t}t+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingBox===null){let s=new ie,o=n.index,a=n.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(jh.fromBufferAttribute(a,u))}r.boundingBox=s}return e.copy(r.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingSphere===null){let s=new en;this.getBoundingBoxAt(t,Bc),Bc.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=r.start,u=r.start+r.count;l<u;l++){let h=l;o&&(h=o.getX(h)),jh.fromBufferAttribute(a,h),c=Math.max(c,s.center.distanceToSquared(jh))}s.radius=Math.sqrt(c),r.boundingSphere=s}return e.copy(r.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,r=this._matricesTexture.image.data;return e.toArray(r,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Iy);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let r=new Int32Array(t),s=new Int32Array(t);vi(this._multiDrawCounts,r),vi(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s;let o=new Int32Array(t),a=new Int32Array(t),c=new Int32Array(t);vi(this._mergedDrawCounts,o),vi(this._mergedDrawStarts,a),vi(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=t;let l=this._indirectTexture,u=this._matricesTexture,h=this._colorsTexture;l.dispose(),this._indirectTexture=this._createIndirectTexture(),vi(l.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),vi(u.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),vi(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ge,this._initializeGeometry(s));let o=this.geometry;s.index&&vi(s.index.array,o.index.array);for(let a in s.attributes)vi(s.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),yi.copy(this.boundingSphere),yi.applyMatrix4(s),t.ray.intersectsSphere(yi)!==!1){hn.material=this.material,hn.geometry.index=o.index,hn.geometry.attributes=o.attributes,hn.geometry.boundingBox===null&&(hn.geometry.boundingBox=new ie),hn.geometry.boundingSphere===null&&(hn.geometry.boundingSphere=new en);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=r[l];hn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,hn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,hn.geometry.boundingBox),this.getBoundingSphereAt(l,hn.geometry.boundingSphere),hn.raycast(t,Uc);for(let h=0,p=Uc.length;h<p;h++){let g=Uc[h];g.object=this,g.batchId=a,e.push(g)}Uc.length=0}hn.material=null,hn.geometry.index=null,hn.geometry.attributes={},hn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,r="multiDraw",s=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=e.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=1;n.wireframe&&(c=2,a=e.attributes.position.count>65535?4:2);let l=this._instanceInfo,u=this._multiDrawStarts,h=this._multiDrawCounts,p=this._mergedDrawStarts,g=this._mergedDrawCounts,x=this._mergedDrawInstanceCounts,S=this._geometryInfo,_=this.perObjectFrustumCulled,y=s.image.data,v=t.isArrayCamera?Ny:Ly;_&&(t.isArrayCamera?v.setFromArrayCamera(t):(Tn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(Tn,t.coordinateSystem,t.reversedDepth)));let m=0,f=0;if(this.sortObjects){Tn.copy(this.matrixWorld).invert(),Sm.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Tn),bm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Tn);for(let b=0,w=l.length;b<w;b++)if(l[b].visible&&l[b].active){let A=l[b].geometryIndex;this.getMatrixAt(b,Tn),this.getBoundingSphereAt(A,yi).applyMatrix4(Tn);let T=!1;if(_&&(T=!v.intersectsSphere(yi)),!T){let R=S[A],E=By.subVectors(yi.center,Sm).dot(bm);tf.push(R.start,R.count,E,b)}}let M=tf.list,d=this.customSort;d===null?M.sort(n.transparent?Py:Cy):d.call(this,M,t);for(let b=0,w=M.length;b<w;b++){let A=M[b],T=A.start*a*c,R=A.count*c;r==="merged"?f>0&&p[f-1]===T&&g[f-1]===R?x[f-1]++:(p[f]=T,g[f]=R,x[f]=1,f++):(u[m]=T,h[m]=R),y[m]=A.index,m++}tf.reset()}else for(let M=0,d=l.length;M<d;M++)if(l[M].visible&&l[M].active){let b=l[M].geometryIndex,w=!1;if(_&&(this.getMatrixAt(M,Tn),this.getBoundingSphereAt(b,yi).applyMatrix4(Tn),w=!v.intersectsSphere(yi)),!w){let A=S[b],T=A.start*a*c,R=A.count*c;r==="merged"?f>0&&p[f-1]===T&&g[f-1]===R?x[f-1]++:(p[f]=T,g[f]=R,x[f]=1,f++):(u[m]=T,h[m]=R),y[m]=M,m++}}s.needsUpdate=!0,this._multiDrawCount=m,this._mergedDrawCount=f,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,r,s){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,s)}onBeforeShadow(t,e,n,r,s,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(r,s,o)}},Us=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ul=new D,hl=new D,wm=new Pt,Fo=new Ve,Fc=new en,ef=new D,Tm=new D,ar=class extends $e{constructor(t=new ge,e=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ul.fromBufferAttribute(e,r-1),hl.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ul.distanceTo(hl);t.setAttribute("lineDistance",new ce(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fc.copy(n.boundingSphere),Fc.applyMatrix4(r),Fc.radius+=s,t.ray.intersectsSphere(Fc)===!1)return;wm.copy(r).invert(),Fo.copy(t.ray).applyMatrix4(wm);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let g=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let S=g,_=x-1;S<_;S+=l){let y=u.getX(S),v=u.getX(S+1),m=Oc(this,t,Fo,c,y,v,S);m&&e.push(m)}if(this.isLineLoop){let S=u.getX(x-1),_=u.getX(g),y=Oc(this,t,Fo,c,S,_,x-1);y&&e.push(y)}}else{let g=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let S=g,_=x-1;S<_;S+=l){let y=Oc(this,t,Fo,c,S,S+1,S);y&&e.push(y)}if(this.isLineLoop){let S=Oc(this,t,Fo,c,x-1,g,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Oc(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(ul.fromBufferAttribute(a,r),hl.fromBufferAttribute(a,s),e.distanceSqToSegment(ul,hl,ef,Tm)>n)return;ef.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ef);if(!(l<t.near||l>t.far))return{distance:l,point:Tm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Am=new D,Em=new D,Fs=class extends ar{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Am.fromBufferAttribute(e,r),Em.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Am.distanceTo(Em);t.setAttribute("lineDistance",new ce(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Os=class extends ar{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},fl=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rm=new Pt,df=new Ve,zc=new en,Vc=new D,zs=class extends $e{constructor(t=new ge,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(r),zc.radius+=s,t.ray.intersectsSphere(zc)===!1)return;Rm.copy(r).invert(),df.copy(t.ray).applyMatrix4(Rm);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=p,S=g;x<S;x++){let _=l.getX(x);Vc.fromBufferAttribute(h,_),Im(Vc,_,c,r,t,e,this)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,S=g;x<S;x++)Vc.fromBufferAttribute(h,x),Im(Vc,x,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Im(i,t,e,n,r,s,o){let a=df.distanceSqToPoint(i);if(a<e){let c=new D;df.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends vn{constructor(t=[],e=Yi,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$o=class extends vn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends vn{constructor(t,e,n=Ke,r,s,o,a=Se,c=Se,l,u=wi,h=1){if(u!==wi&&u!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:h};super(p,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ko=class extends Xi{constructor(t,e=Ke,n=Yi,r,s,o=Se,a=Se,c,l=wi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qo=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cr=class i extends ge{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,g=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(h,2));function x(S,_,y,v,m,f,M,d,b,w,A){let T=f/b,R=M/w,E=f/2,I=M/2,L=d/2,B=b+1,O=w+1,U=0,G=0,k=new D;for(let Z=0;Z<O;Z++){let $=Z*R-I;for(let rt=0;rt<B;rt++){let gt=rt*T-E;k[S]=gt*v,k[_]=$*m,k[y]=L,l.push(k.x,k.y,k.z),k[S]=0,k[_]=0,k[y]=d>0?1:-1,u.push(k.x,k.y,k.z),h.push(rt/b),h.push(1-Z/w),U+=1}}for(let Z=0;Z<w;Z++)for(let $=0;$<b;$++){let rt=p+$+B*Z,gt=p+$+B*(Z+1),H=p+($+1)+B*(Z+1),tt=p+($+1)+B*Z;c.push(rt,gt,tt),c.push(gt,H,tt),G+=6}a.addGroup(g,G,A),g+=G,p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},jo=class i extends ge{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,p=e,g=2*h+p,x=n*2+s,S=r+1,_=new D,y=new D;for(let v=0;v<=x;v++){let m=0,f=0,M=0,d=0;if(v<=n){let A=v/n,T=A*Math.PI/2;f=-u-t*Math.cos(T),M=t*Math.sin(T),d=-t*Math.cos(T),m=A*h}else if(v<=n+s){let A=(v-n)/s;f=-u+A*e,M=t,d=0,m=h+A*p}else{let A=(v-n-s)/n,T=A*Math.PI/2;f=u+t*Math.sin(T),M=t*Math.cos(T),d=t*Math.sin(T),m=h+p+A*h}let b=Math.max(0,Math.min(1,m/g)),w=0;v===0?w=-.5/r:v===x&&(w=.5/r);for(let A=0;A<=r;A++){let T=A/r,R=T*Math.PI*2,E=Math.sin(R),I=Math.cos(R);y.x=-M*I,y.y=f,y.z=M*E,a.push(y.x,y.y,y.z),_.set(-M*I,d,M*E),_.normalize(),c.push(_.x,_.y,_.z),l.push(T+w,b)}if(v>0){let A=(v-1)*S;for(let T=0;T<r;T++){let R=A+T,E=A+T+1,I=v*S+T,L=v*S+T+1;o.push(R,E,I),o.push(E,L,I)}}}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var dl=class i extends ge{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let m=new D,f=new D,M=new D;for(let d=0;d<e.length;d+=3)g(e[d+0],m),g(e[d+1],f),g(e[d+2],M),c(m,f,M,v)}function c(v,m,f,M){let d=M+1,b=[];for(let w=0;w<=d;w++){b[w]=[];let A=v.clone().lerp(f,w/d),T=m.clone().lerp(f,w/d),R=d-w;for(let E=0;E<=R;E++)E===0&&w===d?b[w][E]=A:b[w][E]=A.clone().lerp(T,E/R)}for(let w=0;w<d;w++)for(let A=0;A<2*(d-w)-1;A++){let T=Math.floor(A/2);A%2===0?(p(b[w][T+1]),p(b[w+1][T]),p(b[w][T])):(p(b[w][T+1]),p(b[w+1][T+1]),p(b[w+1][T]))}}function l(v){let m=new D;for(let f=0;f<s.length;f+=3)m.x=s[f+0],m.y=s[f+1],m.z=s[f+2],m.normalize().multiplyScalar(v),s[f+0]=m.x,s[f+1]=m.y,s[f+2]=m.z}function u(){let v=new D;for(let m=0;m<s.length;m+=3){v.x=s[m+0],v.y=s[m+1],v.z=s[m+2];let f=_(v)/2/Math.PI+.5,M=y(v)/Math.PI+.5;o.push(f,1-M)}x(),h()}function h(){for(let v=0;v<o.length;v+=6){let m=o[v+0],f=o[v+2],M=o[v+4],d=Math.max(m,f,M),b=Math.min(m,f,M);d>.9&&b<.1&&(m<.2&&(o[v+0]+=1),f<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function p(v){s.push(v.x,v.y,v.z)}function g(v,m){let f=v*3;m.x=t[f+0],m.y=t[f+1],m.z=t[f+2]}function x(){let v=new D,m=new D,f=new D,M=new D,d=new et,b=new et,w=new et;for(let A=0,T=0;A<s.length;A+=9,T+=6){v.set(s[A+0],s[A+1],s[A+2]),m.set(s[A+3],s[A+4],s[A+5]),f.set(s[A+6],s[A+7],s[A+8]),d.set(o[T+0],o[T+1]),b.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),M.copy(v).add(m).add(f).divideScalar(3);let R=_(M);S(d,T+0,v,R),S(b,T+2,m,R),S(w,T+4,f,R)}}function S(v,m,f,M){M<0&&v.x===1&&(o[m]=v.x-1),f.x===0&&f.z===0&&(o[m]=M/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function y(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,g=(o-u)/p;return(r+g)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new et:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,r=[],s=[],o=[],a=new D,c=new Pt;for(let g=0;g<=t;g++){let x=g/t;r[g]=this.getTangentAt(x,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=t;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(r[g-1],r[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ee(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(c.makeRotationAxis(a,x))}o[g].crossVectors(r[g],s[g])}if(e===!0){let g=Math.acos(ee(s[0].dot(s[t]),-1,1));g/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(g=-g);for(let x=1;x<=t;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],g*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends Bn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new et){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,g=l-this.aY;c=p*u-g*h+this.aX,l=p*h+g*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pl=class extends Vs{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zf(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let p=(o-s)/l-(a-s)/(l+u)+(a-o)/u,g=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,g*=u,r(o,a,p,g)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Cm=new D,Pm=new D,nf=new Zf,rf=new Zf,sf=new Zf,Ur=class extends Bn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new D){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Pm.subVectors(r[0],r[1]).add(r[0]),l=Pm);let h=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Cm.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Cm),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),g),S=Math.pow(h.distanceToSquared(p),g),_=Math.pow(p.distanceToSquared(u),g);S<1e-4&&(S=1),x<1e-4&&(x=S),_<1e-4&&(_=S),nf.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,x,S,_),rf.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,x,S,_),sf.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,x,S,_)}else this.curveType==="catmullrom"&&(nf.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),rf.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),sf.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(nf.calc(c),rf.calc(c),sf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dm(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Fy(i,t){let e=1-i;return e*e*t}function Oy(i,t){return 2*(1-i)*i*t}function zy(i,t){return i*i*t}function zo(i,t,e,n){return Fy(i,t)+Oy(i,e)+zy(i,n)}function Vy(i,t){let e=1-i;return e*e*e*t}function ky(i,t){let e=1-i;return 3*e*e*i*t}function Gy(i,t){return 3*(1-i)*i*i*t}function Hy(i,t){return i*i*i*t}function Vo(i,t,e,n,r){return Vy(i,t)+ky(i,e)+Gy(i,n)+Hy(i,r)}var Fr=class extends Bn{constructor(t=new et,e=new et,n=new et,r=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new et){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,r.x,s.x,o.x,a.x),Vo(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends Bn{constructor(t=new D,e=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new D){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,r.x,s.x,o.x,a.x),Vo(t,r.y,s.y,o.y,a.y),Vo(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Bn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Bn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Bn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(zo(t,r.x,s.x,o.x),zo(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Bn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(zo(t,r.x,s.x,o.x),zo(t,r.y,s.y,o.y),zo(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Dm(a,c.x,l.x,u.x,h.x),Dm(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new et().fromArray(r))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:Ur,CubicBezierCurve:Fr,CubicBezierCurve3:ml,EllipseCurve:Vs,LineCurve:ta,LineCurve3:gl,QuadraticBezierCurve:ea,QuadraticBezierCurve3:na,SplineCurve:ia}),_l=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new xl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Or=class extends _l{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new ea(this.currentPoint.clone(),new et(t,e),new et(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new Fr(this.currentPoint.clone(),new et(t,e),new et(n,r),new et(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new Vs(t,e,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lr=class extends Or{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Or().fromJSON(r))}return this}};function Wy(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Cg(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Jy(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,h=c;for(let p=e;p<r;p+=e){let g=i[p],x=i[p+1];g<a&&(a=g),x<c&&(c=x),g>u&&(u=g),x>h&&(h=x)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ra(s,o,e,a,c,l,0),o}function Cg(i,t,e,n,r){let s;if(r===ov(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Lm(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Lm(o/n|0,i[o],i[o+1],s);return s&&ks(s,s.next)&&(oa(s),s=s.next),s}function zr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ks(e,e.next)||Be(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ra(i,t,e,n,r,s,o){if(!i)return;!o&&s&&tv(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?qy(i,n,r,s):Xy(i)){t.push(c.i,i.i,l.i),oa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Yy(zr(i),t),ra(i,t,e,n,r,s,2)):o===2&&Zy(i,t,e,n,r,s):ra(zr(i),t,e,n,r,s,1);break}}}function Xy(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),p=Math.max(r,s,o),g=Math.max(a,c,l),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=p&&x.y>=h&&x.y<=g&&Oo(r,a,s,c,o,l,x.x,x.y)&&Be(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function qy(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Be(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,p=o.y,g=Math.min(a,c,l),x=Math.min(u,h,p),S=Math.max(a,c,l),_=Math.max(u,h,p),y=pf(g,x,t,e,n),v=pf(S,_,t,e,n),m=i.prevZ,f=i.nextZ;for(;m&&m.z>=y&&f&&f.z<=v;){if(m.x>=g&&m.x<=S&&m.y>=x&&m.y<=_&&m!==r&&m!==o&&Oo(a,u,c,h,l,p,m.x,m.y)&&Be(m.prev,m,m.next)>=0||(m=m.prevZ,f.x>=g&&f.x<=S&&f.y>=x&&f.y<=_&&f!==r&&f!==o&&Oo(a,u,c,h,l,p,f.x,f.y)&&Be(f.prev,f,f.next)>=0))return!1;f=f.nextZ}for(;m&&m.z>=y;){if(m.x>=g&&m.x<=S&&m.y>=x&&m.y<=_&&m!==r&&m!==o&&Oo(a,u,c,h,l,p,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;f&&f.z<=v;){if(f.x>=g&&f.x<=S&&f.y>=x&&f.y<=_&&f!==r&&f!==o&&Oo(a,u,c,h,l,p,f.x,f.y)&&Be(f.prev,f,f.next)>=0)return!1;f=f.nextZ}return!0}function Yy(i,t){let e=i;do{let n=e.prev,r=e.next.next;!ks(n,r)&&Dg(n,e,e.next,r)&&sa(n,r)&&sa(r,n)&&(t.push(n.i,e.i,r.i),oa(e),oa(e.next),e=i=r),e=e.next}while(e!==i);return zr(e)}function Zy(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iv(o,a)){let c=Lg(o,a);o=zr(o,o.next),c=zr(c,c.next),ra(o,t,e,n,r,s,0),ra(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Jy(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Cg(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(nv(l))}r.sort($y);for(let s=0;s<r.length;s++)e=Ky(r[s],e);return e}function $y(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Ky(i,t){let e=Qy(i,t);if(!e)return t;let n=Lg(e,i);return zr(n,n.next),zr(e,e.next)}function Qy(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(ks(i,e))return e;do{if(ks(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Pg(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){let h=Math.abs(r-e.y)/(n-e.x);sa(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&jy(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function jy(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function tv(i,t,e,n){let r=i;do r.z===0&&(r.z=pf(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ev(r)}function ev(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function pf(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pg(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Oo(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Pg(i,t,e,n,r,s,o,a)}function iv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rv(i,t)&&(sa(i,t)&&sa(t,i)&&sv(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||ks(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ks(i,t){return i.x===t.x&&i.y===t.y}function Dg(i,t,e,n){let r=Gc(Be(i,t,e)),s=Gc(Be(i,t,n)),o=Gc(Be(e,n,i)),a=Gc(Be(e,n,t));return!!(r!==s&&o!==a||r===0&&kc(i,e,t)||s===0&&kc(i,n,t)||o===0&&kc(e,i,n)||a===0&&kc(e,t,n))}function kc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gc(i){return i>0?1:i<0?-1:0}function rv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Dg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sa(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function sv(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lg(i,t){let e=mf(i.i,i.x,i.y),n=mf(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Lm(i,t,e,n){let r=mf(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ov(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var gf=class{static triangulate(t,e,n=2){return Wy(t,e,n)}},bi=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Nm(t),Bm(n,t);let o=t.length;e.forEach(Nm);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Bm(n,e[c]);let a=gf.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Nm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var aa=class i extends ge{constructor(t=new lr([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ce(r,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:g-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:av,m,f=!1,M,d,b,w;if(y){m=y.getSpacedPoints(u),f=!0,p=!1;let Y=y.isCatmullRomCurve3?y.closed:!1;M=y.computeFrenetFrames(u,Y),d=new D,b=new D,w=new D}p||(_=0,g=0,x=0,S=0);let A=a.extractPoints(l),T=A.shape,R=A.holes;!bi.isClockWise(T)&&(T=T.reverse());for(let Y=0,st=R.length;Y<st;Y++){let nt=R[Y];bi.isClockWise(nt)&&(R[Y]=nt.reverse())}function I(Y){let nt=10000000000000001e-36,ht=Y[0];for(let xt=1;xt<=Y.length;xt++){let Ct=xt%Y.length,yt=Y[Ct],Nt=yt.x-ht.x,zt=yt.y-ht.y,Gt=Nt*Nt+zt*zt,z=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(ht.x),Math.abs(ht.y)),ne=nt*z*z;if(Gt<=ne){Y.splice(Ct,1),xt--;continue}ht=yt}}I(T),R.forEach(I);let L=R.length,B=T;for(let Y=0;Y<L;Y++){let st=R[Y];T=T.concat(st)}function O(Y,st,nt){return st||Yt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(st,nt)}let U=T.length;function G(Y,st,nt){let ht,xt,Ct,yt=Y.x-st.x,Nt=Y.y-st.y,zt=nt.x-Y.x,Gt=nt.y-Y.y,z=yt*yt+Nt*Nt,ne=yt*Gt-Nt*zt;if(Math.abs(ne)>Number.EPSILON){let Bt=Math.sqrt(z),qt=Math.sqrt(zt*zt+Gt*Gt),at=st.x-Nt/Bt,jt=st.y+yt/Bt,Xt=nt.x-Gt/qt,$t=nt.y+zt/qt,N=((Xt-at)*Gt-($t-jt)*zt)/(yt*Gt-Nt*zt);ht=at+yt*N-Y.x,xt=jt+Nt*N-Y.y;let C=ht*ht+xt*xt;if(C<=2)return new et(ht,xt);Ct=Math.sqrt(C/2)}else{let Bt=!1;yt>Number.EPSILON?zt>Number.EPSILON&&(Bt=!0):yt<-Number.EPSILON?zt<-Number.EPSILON&&(Bt=!0):Math.sign(Nt)===Math.sign(Gt)&&(Bt=!0),Bt?(ht=-Nt,xt=yt,Ct=Math.sqrt(z)):(ht=yt,xt=Nt,Ct=Math.sqrt(z/2))}return new et(ht/Ct,xt/Ct)}let k=[];for(let Y=0,st=B.length,nt=st-1,ht=Y+1;Y<st;Y++,nt++,ht++)nt===st&&(nt=0),ht===st&&(ht=0),k[Y]=G(B[Y],B[nt],B[ht]);let Z=[],$,rt=k.concat();for(let Y=0,st=L;Y<st;Y++){let nt=R[Y];$=[];for(let ht=0,xt=nt.length,Ct=xt-1,yt=ht+1;ht<xt;ht++,Ct++,yt++)Ct===xt&&(Ct=0),yt===xt&&(yt=0),$[ht]=G(nt[ht],nt[Ct],nt[yt]);Z.push($),rt=rt.concat($)}let gt;if(_===0)gt=bi.triangulateShape(B,R);else{let Y=[],st=[];for(let nt=0;nt<_;nt++){let ht=nt/_,xt=g*Math.cos(ht*Math.PI/2),Ct=x*Math.sin(ht*Math.PI/2)+S;for(let yt=0,Nt=B.length;yt<Nt;yt++){let zt=O(B[yt],k[yt],Ct);ft(zt.x,zt.y,-xt),ht===0&&Y.push(zt)}for(let yt=0,Nt=L;yt<Nt;yt++){let zt=R[yt];$=Z[yt];let Gt=[];for(let z=0,ne=zt.length;z<ne;z++){let Bt=O(zt[z],$[z],Ct);ft(Bt.x,Bt.y,-xt),ht===0&&Gt.push(Bt)}ht===0&&st.push(Gt)}}gt=bi.triangulateShape(Y,st)}let H=gt.length,tt=x+S;for(let Y=0;Y<U;Y++){let st=p?O(T[Y],rt[Y],tt):T[Y];f?(b.copy(M.normals[0]).multiplyScalar(st.x),d.copy(M.binormals[0]).multiplyScalar(st.y),w.copy(m[0]).add(b).add(d),ft(w.x,w.y,w.z)):ft(st.x,st.y,0)}for(let Y=1;Y<=u;Y++)for(let st=0;st<U;st++){let nt=p?O(T[st],rt[st],tt):T[st];f?(b.copy(M.normals[Y]).multiplyScalar(nt.x),d.copy(M.binormals[Y]).multiplyScalar(nt.y),w.copy(m[Y]).add(b).add(d),ft(w.x,w.y,w.z)):ft(nt.x,nt.y,h/u*Y)}for(let Y=_-1;Y>=0;Y--){let st=Y/_,nt=g*Math.cos(st*Math.PI/2),ht=x*Math.sin(st*Math.PI/2)+S;for(let xt=0,Ct=B.length;xt<Ct;xt++){let yt=O(B[xt],k[xt],ht);ft(yt.x,yt.y,h+nt)}for(let xt=0,Ct=R.length;xt<Ct;xt++){let yt=R[xt];$=Z[xt];for(let Nt=0,zt=yt.length;Nt<zt;Nt++){let Gt=O(yt[Nt],$[Nt],ht);f?ft(Gt.x,Gt.y+m[u-1].y,m[u-1].x+nt):ft(Gt.x,Gt.y,h+nt)}}}dt(),pt();function dt(){let Y=r.length/3;if(p){let st=0,nt=U*st;for(let ht=0;ht<H;ht++){let xt=gt[ht];Ot(xt[2]+nt,xt[1]+nt,xt[0]+nt)}st=u+_*2,nt=U*st;for(let ht=0;ht<H;ht++){let xt=gt[ht];Ot(xt[0]+nt,xt[1]+nt,xt[2]+nt)}}else{for(let st=0;st<H;st++){let nt=gt[st];Ot(nt[2],nt[1],nt[0])}for(let st=0;st<H;st++){let nt=gt[st];Ot(nt[0]+U*u,nt[1]+U*u,nt[2]+U*u)}}n.addGroup(Y,r.length/3-Y,0)}function pt(){let Y=r.length/3,st=0;ot(B,st),st+=B.length;for(let nt=0,ht=R.length;nt<ht;nt++){let xt=R[nt];ot(xt,st),st+=xt.length}n.addGroup(Y,r.length/3-Y,1)}function ot(Y,st){let nt=Y.length;for(;--nt>=0;){let ht=nt,xt=nt-1;xt<0&&(xt=Y.length-1);for(let Ct=0,yt=u+_*2;Ct<yt;Ct++){let Nt=U*Ct,zt=U*(Ct+1),Gt=st+ht+Nt,z=st+xt+Nt,ne=st+xt+zt,Bt=st+ht+zt;_t(Gt,z,ne,Bt)}}}function ft(Y,st,nt){c.push(Y),c.push(st),c.push(nt)}function Ot(Y,st,nt){Ht(Y),Ht(st),Ht(nt);let ht=r.length/3,xt=v.generateTopUV(n,r,ht-3,ht-2,ht-1);Dt(xt[0]),Dt(xt[1]),Dt(xt[2])}function _t(Y,st,nt,ht){Ht(Y),Ht(st),Ht(ht),Ht(st),Ht(nt),Ht(ht);let xt=r.length/3,Ct=v.generateSideWallUV(n,r,xt-6,xt-3,xt-2,xt-1);Dt(Ct[0]),Dt(Ct[1]),Dt(Ct[3]),Dt(Ct[1]),Dt(Ct[2]),Dt(Ct[3])}function Ht(Y){r.push(c[Y*3+0]),r.push(c[Y*3+1]),r.push(c[Y*3+2])}function Dt(Y){s.push(Y.x),s.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cv(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new xl[r.type]().fromJSON(r)),new i(n,t.options)}},av={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new et(s,o),new et(a,c),new et(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[r*3],g=t[r*3+1],x=t[r*3+2],S=t[s*3],_=t[s*3+1],y=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new et(o,1-c),new et(l,1-h),new et(p,1-x),new et(S,1-y)]:[new et(a,1-c),new et(u,1-h),new et(g,1-x),new et(_,1-y)]}};function cv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ca=class i extends dl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},la=class i extends ge{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ee(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/e,h=new D,p=new et,g=new D,x=new D,S=new D,_=0,y=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:_=t[v+1].x-t[v].x,y=t[v+1].y-t[v].y,g.x=y*1,g.y=-_,g.z=y*0,S.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case t.length-1:S.normalize(),c.push(S.x,S.y,S.z);break;default:_=t[v+1].x-t[v].x,y=t[v+1].y-t[v].y,g.x=y*1,g.y=-_,g.z=y*0,x.copy(g),g.x+=S.x,g.y+=S.y,g.z+=S.z,g.normalize(),c.push(g.x,g.y,g.z),S.copy(x)}for(let v=0;v<=e;v++){let m=n+v*u*r,f=Math.sin(m),M=Math.cos(m);for(let d=0;d<=t.length-1;d++){h.x=t[d].x*f,h.y=t[d].y,h.z=t[d].x*M,o.push(h.x,h.y,h.z),p.x=v/e,p.y=d/(t.length-1),a.push(p.x,p.y);let b=c[3*d+0]*f,w=c[3*d+1],A=c[3*d+0]*M;l.push(b,w,A)}}for(let v=0;v<e;v++)for(let m=0;m<t.length-1;m++){let f=m+v*t.length,M=f,d=f+t.length,b=f+t.length+1,w=f+1;s.push(M,d,w),s.push(b,w,d)}this.setIndex(s),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var qi=class i extends ge{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=t/a,p=e/c,g=[],x=[],S=[],_=[];for(let y=0;y<u;y++){let v=y*p-o;for(let m=0;m<l;m++){let f=m*h-s;x.push(f,-v,0),S.push(0,0,1),_.push(m/a),_.push(1-y/c)}}for(let y=0;y<c;y++)for(let v=0;v<a;v++){let m=v+l*y,f=v+l*(y+1),M=v+1+l*(y+1),d=v+1+l*y;g.push(m,f,d),g.push(f,M,d)}this.setIndex(g),this.setAttribute("position",new ce(x,3)),this.setAttribute("normal",new ce(S,3)),this.setAttribute("uv",new ce(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ua=class i extends ge{constructor(t=new lr([new et(0,.5),new et(-.5,-.5),new et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(s,3)),this.setAttribute("uv",new ce(o,2));function l(u){let h=r.length/3,p=u.extractPoints(e),g=p.shape,x=p.holes;bi.isClockWise(g)===!1&&(g=g.reverse());for(let _=0,y=x.length;_<y;_++){let v=x[_];bi.isClockWise(v)===!0&&(x[_]=v.reverse())}let S=bi.triangulateShape(g,x);for(let _=0,y=x.length;_<y;_++){let v=x[_];g=g.concat(v)}for(let _=0,y=g.length;_<y;_++){let v=g[_];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let _=0,y=S.length;_<y;_++){let v=S[_],m=v[0]+h,f=v[1]+h,M=v[2]+h;n.push(m,f,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return lv(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];n.push(o)}return new i(n,t.curveSegments)}};function lv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}var Vr=class i extends ge{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new D,p=new D,g=[],x=[],S=[],_=[];for(let y=0;y<=n;y++){let v=[],m=y/n,f=o+m*a,M=t*Math.cos(f),d=Math.sqrt(t*t-M*M),b=0;y===0&&o===0?b=.5/e:y===n&&c===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let A=w/e,T=r+A*s;h.x=-d*Math.cos(T),h.y=M,h.z=d*Math.sin(T),x.push(h.x,h.y,h.z),p.copy(h).normalize(),S.push(p.x,p.y,p.z),_.push(A+b,1-m),v.push(l++)}u.push(v)}for(let y=0;y<n;y++)for(let v=0;v<e;v++){let m=u[y][v+1],f=u[y][v],M=u[y+1][v],d=u[y+1][v+1];(y!==0||o>0)&&g.push(m,f,d),(y!==n-1||c<Math.PI)&&g.push(f,M,d)}this.setIndex(g),this.setAttribute("position",new ce(x,3)),this.setAttribute("normal",new ce(S,3)),this.setAttribute("uv",new ce(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gs=class i extends ge{constructor(t=new na(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new et,u=new D,h=[],p=[],g=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(g,2));function S(){for(let m=0;m<e;m++)_(m);_(s===!1?e:0),v(),y()}function _(m){u=t.getPointAt(m/e,u);let f=o.normals[m],M=o.binormals[m];for(let d=0;d<=r;d++){let b=d/r*Math.PI*2,w=Math.sin(b),A=-Math.cos(b);c.x=A*f.x+w*M.x,c.y=A*f.y+w*M.y,c.z=A*f.z+w*M.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function y(){for(let m=1;m<=e;m++)for(let f=1;f<=r;f++){let M=(r+1)*(m-1)+(f-1),d=(r+1)*m+(f-1),b=(r+1)*m+f,w=(r+1)*(m-1)+f;x.push(M,d,w),x.push(d,b,w)}}function v(){for(let m=0;m<=e;m++)for(let f=0;f<=r;f++)l.x=m/e,l.y=f/r,g.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ha=class extends Zn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new te(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Zr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Um(r))r.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Um(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Zr(i[e]);for(let r in n)t[r]=n[r]}return t}function Um(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Ng={clone:Zr,merge:dn},hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hv,this.fragmentShader=fv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=uv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(r.value);break;case"v2":this.uniforms[n].value=new et().fromArray(r.value);break;case"v3":this.uniforms[n].value=new D().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yl=class extends Ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kr=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},An=class extends kr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fa=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hs=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ur=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends ur{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case uf:s=t,a=2*e-n;break;case hf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uf:o=t,c=2*n-e;break;case hf:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-e)/(r-e),S=x*x,_=S*x,y=-p*_+2*p*S-p*x,v=(1+p)*_+(-1.5-2*p)*S+(-.5+p)*x+1,m=(-1-g)*_+(1.5+g)*S+.5*x,f=g*_-g*S;for(let M=0;M!==a;++M)s[M]=y*o[u+M]+v*o[l+M]+m*o[c+M]+f*o[h+M];return s}},Sl=class extends ur{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(r-e),h=1-u;for(let p=0;p!==a;++p)s[p]=o[l+p]*h+o[c+p]*u;return s}},bl=class extends ur{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends ur{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-e)/(r-e),S=1-x;for(let _=0;_!==a;++_)s[_]=o[l+_]*S+o[c+_]*x;return s}let p=a*2,g=t-1;for(let x=0;x!==a;++x){let S=o[l+x],_=o[c+x],y=g*p+x*2,v=h[y],m=h[y+1],f=t*p+x*2,M=u[f],d=u[f+1],b=pv(n,e,v,M,r);s[x]=Bg(b,S,m,d,_)}return s}};function Bg(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function dv(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function pv(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=Bg(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let c=dv(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Un=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Hc(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Zc:e=this.InterpolantFactoryMethodSmooth;break;case cf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Zc;case this.InterpolantFactoryMethodBezier:return cf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Hc(this.settings)&&(Fm(this.settings.inTangents,t),Fm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Hc(this.settings)&&(Om(this.settings.inTangents,t),Om(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Yt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Yt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&sy(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Yt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Zc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(r)c=!0;else{let h=a*n,p=h-n,g=h+n;for(let x=0;x!==n;++x){let S=e[h+x];if(S!==e[p+x]||S!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[h+g]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Hc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Fm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Om(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=sl;var hr=class extends Un{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=ko;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Un{constructor(t,e,n,r){super(t,e,n,r)}};Tl.prototype.ValueTypeName="color";var Al=class extends Un{constructor(t,e,n,r){super(t,e,n,r)}};Al.prototype.ValueTypeName="number";var El=class extends ur{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ai.slerpFlat(s,0,o,l-a,o,l,c);return s}},da=class extends Un{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Un{constructor(t,e,n){super(t,e,n)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=ko;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Un{constructor(t,e,n,r){super(t,e,n,r)}};Rl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let g=l[h],x=l[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ug=new Il,Cl=class{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var of=new Pt,zm=new D,Vm=new D,ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zm.setFromMatrixPosition(t.matrixWorld),e.position.copy(zm),Vm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(of,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(of)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wc=new D,Xc=new Ai,Mi=new D,ga=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wc,Xc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wc,Xc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,Mi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},or=new D,km=new et,Gm=new et,fn=class extends ga{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,km,Gm),e.subVectors(Gm,km)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ch*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xf=class extends ma{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},xa=class extends pa{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_a=class extends ga{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_f=class extends ma{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ms=-90,Ss=1,Xs=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let s=new fn(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let o=new fn(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let a=new fn(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let c=new fn(Ms,Ss,t,e);c.layers=this.layers,this.add(c);let l=new fn(Ms,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,p,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Pl=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $f="\\[\\]\\.:\\/",mv=new RegExp("["+$f+"]","g"),Kf="[^"+$f+"]",gv="[^"+$f.replace("\\.","")+"]",xv=/((?:WC+[\/:])*)/.source.replace("WC",Kf),_v=/(WCOD+)?/.source.replace("WCOD",gv),yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kf),vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kf),Mv=new RegExp("^"+xv+_v+yv+vv+"$"),Sv=["material","materials","bones","map"],qc=["__proto__","constructor","prototype"],yf=class{constructor(t,e,n){let r=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(t){let e=Mv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Sv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qc.includes(n)||qc.includes(e.objectIndex)||qc.includes(r)||qc.includes(s)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=yf;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xA=new Float32Array(1);var Hm=new Pt,ya=class{constructor(t,e,n=0,r=1/0){this.ray=new Ve(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hm),this}intersectObject(t,e=!0,n=[]){return vf(t,this,n,e),n.sort(Wm),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)vf(t[r],this,n,e);return n.sort(Wm),n}};function Wm(i,t){return i.distance-t.distance}function vf(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)vf(s[o],t,e,!0)}}var Mf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var Xm=new D,Yc=new D,bs=new D,ws=new D,af=new D,bv=new D,wv=new D,Ae=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Xm.subVectors(t,this.start),Yc.subVectors(this.end,this.start);let n=Yc.dot(Yc);if(n===0)return 0;let s=Yc.dot(Xm)/n;return e&&(s=ee(s,0,1)),s}closestPointToPoint(t,e,n){let r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=bv,n=wv){let r=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,u=t.end;bs.subVectors(l,a),ws.subVectors(u,c),af.subVectors(a,c);let h=bs.dot(bs),p=ws.dot(ws),g=ws.dot(af);if(h<=r&&p<=r)return e.copy(a),n.copy(c),e.distanceToSquared(n);if(h<=r)s=0,o=g/p,o=ee(o,0,1);else{let x=bs.dot(af);if(p<=r)o=0,s=ee(-x/h,0,1);else{let S=bs.dot(ws),_=h*p-S*S;_!==0?s=ee((S*g-x*p)/_,0,1):s=0,o=(S*s+g)/p,o<0?(o=0,s=ee(-x/h,0,1)):o>1&&(o=1,s=ee((S-x)/h,0,1))}}return e.copy(a).addScaledVector(bs,s),n.copy(c).addScaledVector(ws,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Qf(i,t,e,n){let r=Tv(n);switch(e){case zf:return i*t;case Js:return i*t/r.components*r.byteLength;case Yr:return i*t/r.components*r.byteLength;case Ii:return i*t*2/r.components*r.byteLength;case mr:return i*t*2/r.components*r.byteLength;case Vf:return i*t*3/r.components*r.byteLength;case Je:return i*t*4/r.components*r.byteLength;case gr:return i*t*4/r.components*r.byteLength;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:case zl:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case Vl:case kl:case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Ea:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case iu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ou:case au:case cu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lu:case uu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case hu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tv(i){switch(i){case rn:case Zs:return{byteLength:1,components:1};case pr:case Sa:case ai:return{byteLength:2,components:1};case Nl:case Bl:return{byteLength:2,components:4};case Ke:case Zi:case Ne:return{byteLength:4,components:1};case Ff:case Of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function r0(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Dv(i){let t=new WeakMap;function e(c,l){let u=c.array,h=c.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,u,h),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,l,u){let h=l.array,p=l.updateRanges;if(i.bindBuffer(u,c),p.length===0)i.bufferSubData(u,0,h);else{p.sort(r);let g=0;for(let x=1;x<p.length;x++){let S=p[g],_=p[x];_.start<=S.start+S.count+1?S.count=Math.max(S.count,_.start+_.count-S.start):(++g,p[g]=_)}p.length=g+1;for(let x=0,S=p.length;x<S;x++){let _=p[x];i.bufferSubData(u,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var Lv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nv=`#ifdef USE_ALPHAHASH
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
#endif`,Bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,Vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kv=`#ifdef USE_BATCHING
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
#endif`,Gv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qv=`#ifdef USE_IRIDESCENCE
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
#endif`,Yv=`#ifdef USE_BUMPMAP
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nM=`#define PI 3.141592653589793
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
} // validated`,iM=`vec3 transformedNormal = objectNormal;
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
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cM="gl_FragColor = linearToOutputTexel( gl_FragColor );",lM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fM=`#ifdef USE_ENVMAP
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
#endif`,dM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pM=`#ifdef USE_ENVMAP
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
#endif`,mM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yM=`#ifdef USE_GRADIENTMAP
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
}`,vM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wM=`#ifdef USE_ANISOTROPY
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
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IM=`PhysicalMaterial material;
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
#endif`,CM=`uniform sampler2D dfgLUT;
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
}`,PM=`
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
#endif`,DM=`#if defined( RE_IndirectDiffuse )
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,BM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,GM=`#if defined( USE_POINTS_UV )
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
#endif`,HM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qM=`#if defined( USE_MORPHCOLORS )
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
#endif`,YM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`#ifdef USE_MORPHTARGETS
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
#endif`,JM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$M=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,QM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eS=`#ifdef USE_NORMALMAP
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
#endif`,nS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xS=`float getShadowMask() {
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
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,vS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MS=`#ifdef USE_SKINNING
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
#endif`,SS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AS=`#ifdef USE_TRANSMISSION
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
#endif`,ES=`#ifdef USE_TRANSMISSION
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
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,DS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LS=`uniform sampler2D t2D;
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
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BS=`uniform float backgroundBlurriness;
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`#include <common>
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
}`,zS=`#if DEPTH_PACKING == 3200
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
}`,VS=`#define DISTANCE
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
}`,kS=`#define DISTANCE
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
}`,GS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WS=`uniform float scale;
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
}`,XS=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,YS=`uniform vec3 diffuse;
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
}`,ZS=`#define LAMBERT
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
}`,JS=`#define LAMBERT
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
}`,$S=`#define MATCAP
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
}`,KS=`#define MATCAP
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
}`,QS=`#define NORMAL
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
}`,jS=`#define NORMAL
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
}`,tb=`#define PHONG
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
}`,eb=`#define PHONG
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
}`,nb=`#define STANDARD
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
}`,ib=`#define STANDARD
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
}`,rb=`#define TOON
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
}`,sb=`#define TOON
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
}`,ob=`uniform float size;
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
}`,ab=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,lb=`uniform vec3 color;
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
}`,ub=`uniform float rotation;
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
}`,hb=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Lv,alphahash_pars_fragment:Nv,alphamap_fragment:Bv,alphamap_pars_fragment:Uv,alphatest_fragment:Fv,alphatest_pars_fragment:Ov,aomap_fragment:zv,aomap_pars_fragment:Vv,batching_pars_vertex:kv,batching_vertex:Gv,begin_vertex:Hv,beginnormal_vertex:Wv,bsdfs:Xv,iridescence_fragment:qv,bumpmap_pars_fragment:Yv,clipping_planes_fragment:Zv,clipping_planes_pars_fragment:Jv,clipping_planes_pars_vertex:$v,clipping_planes_vertex:Kv,color_fragment:Qv,color_pars_fragment:jv,color_pars_vertex:tM,color_vertex:eM,common:nM,defaultnormal_vertex:iM,displacementmap_pars_vertex:rM,displacementmap_vertex:sM,emissivemap_fragment:oM,emissivemap_pars_fragment:aM,colorspace_fragment:cM,colorspace_pars_fragment:lM,envmap_fragment:uM,envmap_common_pars_fragment:hM,envmap_pars_fragment:fM,envmap_pars_vertex:dM,envmap_physical_pars_fragment:wM,envmap_vertex:pM,fog_vertex:mM,fog_pars_vertex:gM,fog_fragment:xM,fog_pars_fragment:_M,gradientmap_pars_fragment:yM,lightmap_pars_fragment:vM,lights_lambert_fragment:MM,lights_lambert_pars_fragment:SM,lights_pars_begin:bM,lights_toon_fragment:TM,lights_toon_pars_fragment:AM,lights_phong_fragment:EM,lights_phong_pars_fragment:RM,lights_physical_fragment:IM,lights_physical_pars_fragment:CM,lights_fragment_begin:PM,lights_fragment_maps:DM,lights_fragment_end:LM,lightprobes_pars_fragment:NM,logdepthbuf_fragment:BM,logdepthbuf_pars_fragment:UM,logdepthbuf_pars_vertex:FM,logdepthbuf_vertex:OM,map_fragment:zM,map_pars_fragment:VM,map_particle_fragment:kM,map_particle_pars_fragment:GM,metalnessmap_fragment:HM,metalnessmap_pars_fragment:WM,morphinstance_vertex:XM,morphcolor_vertex:qM,morphnormal_vertex:YM,morphtarget_pars_vertex:ZM,morphtarget_vertex:JM,normal_fragment_begin:$M,normal_fragment_maps:KM,normal_pars_fragment:QM,normal_pars_vertex:jM,normal_vertex:tS,normalmap_pars_fragment:eS,clearcoat_normal_fragment_begin:nS,clearcoat_normal_fragment_maps:iS,clearcoat_pars_fragment:rS,iridescence_pars_fragment:sS,opaque_fragment:oS,packing:aS,premultiplied_alpha_fragment:cS,project_vertex:lS,dithering_fragment:uS,dithering_pars_fragment:hS,roughnessmap_fragment:fS,roughnessmap_pars_fragment:dS,shadowmap_pars_fragment:pS,shadowmap_pars_vertex:mS,shadowmap_vertex:gS,shadowmask_pars_fragment:xS,skinbase_vertex:_S,skinning_pars_vertex:yS,skinning_vertex:vS,skinnormal_vertex:MS,specularmap_fragment:SS,specularmap_pars_fragment:bS,tonemapping_fragment:wS,tonemapping_pars_fragment:TS,transmission_fragment:AS,transmission_pars_fragment:ES,uv_pars_fragment:RS,uv_pars_vertex:IS,uv_vertex:CS,worldpos_vertex:PS,background_vert:DS,background_frag:LS,backgroundCube_vert:NS,backgroundCube_frag:BS,cube_vert:US,cube_frag:FS,depth_vert:OS,depth_frag:zS,distance_vert:VS,distance_frag:kS,equirect_vert:GS,equirect_frag:HS,linedashed_vert:WS,linedashed_frag:XS,meshbasic_vert:qS,meshbasic_frag:YS,meshlambert_vert:ZS,meshlambert_frag:JS,meshmatcap_vert:$S,meshmatcap_frag:KS,meshnormal_vert:QS,meshnormal_frag:jS,meshphong_vert:tb,meshphong_frag:eb,meshphysical_vert:nb,meshphysical_frag:ib,meshtoon_vert:rb,meshtoon_frag:sb,points_vert:ob,points_frag:ab,shadow_vert:cb,shadow_frag:lb,sprite_vert:ub,sprite_frag:hb},Da=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Jo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cr(5,5,5),s=new Ei({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Hr});s.uniforms.tEquirect.value=e;let o=new se(r,s),a=e.minFilter;return e.minFilter===Xr&&(e.minFilter=yn),new Xs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},mu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new se(new cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gu(i,t,e){return new Da(i,{minFilter:Xr,generateMipmaps:t,type:ai,colorSpace:Go,depthBuffer:e})}function js(i,t,e){return new Ei({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:ke,blending:Hr,depthTest:!1,depthWrite:!1})}function Fg(i){return js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Og(i){return js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fb=256,zg=256,db=512,ed=class{constructor(t){this._cubeMapGenerator=new mu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(fu(6/s),16),fb),a=Math.min(2*o,zg),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=gu(o,!1,!1),n.texture.minFilter=yn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pb());let p=this._blurMaterial.uniforms;return p.envMap.value=h.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(h.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Yi||t.mapping===dr?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(fu(r),zg),db);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pb(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Pi={basic:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:dn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:dn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new te(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:dn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:dn([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:dn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:dn([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:dn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:dn([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:dn([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:dn([Rt.lights,Rt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Pi.physical={uniforms:dn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var du={r:0,b:0,g:0},mb=new Pt,s0=new Jt;s0.set(-1,0,0,0,1,0,0,0,1);function gb(i,t,e,n,r,s){let o=new te(0),a=r===!0?0:1,c,l,u=null,h=0,p=null,g=new WeakMap,x=null;function S(M){let d=M.isScene===!0?M.background:null;if(d&&d.isTexture){let b=d.mapping;(b===Yi||b===dr||b===va||b===Ma)&&M.backgroundBlurriness>0&&d.isPMREMTexture===!1?d=_(M):d=t.get(d)}return d}function _(M){let d=M.background,b=g.get(M);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},g.set(M,b));let w=M.backgroundBlurriness;if(b.texture!==d||b.version!==d.pmremVersion||b.blurriness!==w){let A=d.image;if(!(A&&(d.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;x===null&&(x=new ed(i)),b.renderTarget=x.fromTexture(d,w,b.renderTarget),b.texture!==d&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),d.addEventListener("dispose",b.onTextureDispose),b.texture=d),b.version=d.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function y(M){let d=!1,b=S(M);b===null?m(o,a):b&&b.isColor&&(m(b,1),d=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||d)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,d){let b=S(d);b&&b.isCubeTexture?(l===void 0&&(l=new se(new cr(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Zr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mb.makeRotationFromEuler(d.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s0),l.material.toneMapped=he.getTransfer(b.colorSpace)!==Te,(u!==b||h!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new se(new qi(2,2),new Ei({name:"BackgroundMaterial",uniforms:Zr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=he.getTransfer(b.colorSpace)!==Te,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,d){M.getRGB(du,Jf(i)),e.buffers.color.setClear(du.r,du.g,du.b,d,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(M,d=1){o.set(M),a=d,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:y,addToRenderList:v,dispose:f}}function xb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(R,E,I,L,B){let O=!1,U=h(R,L,I,E);s!==U&&(s=U,l(s.object)),O=g(R,L,I,B),O&&x(R,L,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,f(R,E,I,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,E,I,L){let B=L.wireframe===!0,O=n[E.id];O===void 0&&(O={},n[E.id]=O);let U=R.isInstancedMesh===!0?R.id:0,G=O[U];G===void 0&&(G={},O[U]=G);let k=G[I.id];k===void 0&&(k={},G[I.id]=k);let Z=k[B];return Z===void 0&&(Z=p(c()),k[B]=Z),Z}function p(R){let E=[],I=[],L=[];for(let B=0;B<e;B++)E[B]=0,I[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:L,object:R,attributes:{},index:null}}function g(R,E,I,L){let B=s.attributes,O=E.attributes,U=0,G=I.getAttributes();for(let k in G)if(G[k].location>=0){let $=B[k],rt=O[k];if(rt===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),$===void 0||$.attribute!==rt||rt&&$.data!==rt.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function x(R,E,I,L){let B={},O=E.attributes,U=0,G=I.getAttributes();for(let k in G)if(G[k].location>=0){let $=O[k];$===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let rt={};rt.attribute=$,$&&$.data&&(rt.data=$.data),B[k]=rt,U++}s.attributes=B,s.attributesNum=U,s.index=L}function S(){let R=s.newAttributes;for(let E=0,I=R.length;E<I;E++)R[E]=0}function _(R){y(R,0)}function y(R,E){let I=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;I[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),B[R]!==E&&(i.vertexAttribDivisor(R,E),B[R]=E)}function v(){let R=s.newAttributes,E=s.enabledAttributes;for(let I=0,L=E.length;I<L;I++)E[I]!==R[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function m(R,E,I,L,B,O,U){U===!0?i.vertexAttribIPointer(R,E,I,B,O):i.vertexAttribPointer(R,E,I,L,B,O)}function f(R,E,I,L){S();let B=L.attributes,O=I.getAttributes(),U=E.defaultAttributeValues;for(let G in O){let k=O[G];if(k.location>=0){let Z=B[G];if(Z===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){let $=Z.normalized,rt=Z.itemSize,gt=t.get(Z);if(gt===void 0)continue;let H=gt.buffer,tt=gt.type,dt=gt.bytesPerElement,pt=tt===i.INT||tt===i.UNSIGNED_INT||Z.gpuType===Zi;if(Z.isInterleavedBufferAttribute){let ot=Z.data,ft=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Ot=Z.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let _t=0;_t<k.locationSize;_t++)y(k.location+_t,ot.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let _t=0;_t<k.locationSize;_t++)_(k.location+_t);i.bindBuffer(i.ARRAY_BUFFER,H);for(let _t=0;_t<k.locationSize;_t++)m(k.location+_t,rt/k.locationSize,tt,$,ft*dt,(Ot+rt/k.locationSize*_t)*dt,pt)}else{if(Z.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)y(k.location+ot,Z.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<k.locationSize;ot++)_(k.location+ot);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot,rt/k.locationSize,tt,$,rt*dt,rt/k.locationSize*ot*dt,pt)}}else if(U!==void 0){let $=U[G];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(k.location,$);break;case 3:i.vertexAttrib3fv(k.location,$);break;case 4:i.vertexAttrib4fv(k.location,$);break;default:i.vertexAttrib1fv(k.location,$)}}}}v()}function M(){A();for(let R in n){let E=n[R];for(let I in E){let L=E[I];for(let B in L){let O=L[B];for(let U in O)u(O[U].object),delete O[U];delete L[B]}}delete n[R]}}function d(R){if(n[R.id]===void 0)return;let E=n[R.id];for(let I in E){let L=E[I];for(let B in L){let O=L[B];for(let U in O)u(O[U].object),delete O[U];delete L[B]}}delete n[R.id]}function b(R){for(let E in n){let I=n[E];for(let L in I){let B=I[L];if(B[R.id]===void 0)continue;let O=B[R.id];for(let U in O)u(O[U].object),delete O[U];delete B[R.id]}}}function w(R){for(let E in n){let I=n[E],L=R.isInstancedMesh===!0?R.id:0,B=I[L];if(B!==void 0){for(let O in B){let U=B[O];for(let G in U)u(U[G].object),delete U[G];delete B[O]}delete I[L],Object.keys(I).length===0&&delete n[E]}}}function A(){T(),o=!0,s!==r&&(s=r,l(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:d,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:S,enableAttribute:_,disableUnusedAttributes:v}}function _b(i,t,e){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let g=0;g<u;g++)p+=l[g];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function yb(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Je&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==rn&&b!==Ne&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Zt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),f=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),d=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:f,maxSamples:M,samples:d}}function vb(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Ze,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let g=h.length!==0||p||n!==0||r;return r=p,n=h.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,g){let x=h.clippingPlanes,S=h.clipIntersection,_=h.clipShadows,y=i.get(h);if(!r||x===null||x.length===0||s&&!_)s?u(null):l();else{let v=s?0:n,m=v*4,f=y.clippingState||null;c.value=f,f=u(x,p,m,g);for(let M=0;M!==m;++M)f[M]=e[M];y.clippingState=f,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,g,x){let S=h!==null?h.length:0,_=null;if(S!==0){if(_=c.value,x!==!0||_===null){let y=g+S*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(_===null||_.length<y)&&(_=new Float32Array(y));for(let m=0,f=g;m!==S;++m,f+=4)o.copy(h[m]).applyMatrix4(v,a),o.normal.toArray(_,f),_[f+3]=o.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}var Vg=256,Mb=3,Sb=20,o0=256,a0=16,bb=3,wb=new D,Tb=new te,Qs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=wb}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(Tb));let _=new Xs(n,r,u);return _.position.copy(a),_.update(c,t),c.autoClear=h,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=x,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vg,fu(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===dr?this._setSize(t.image.length===0?Vg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gu(t,!1,!1),n=Math.log2(t)-Mb;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ab(),this._integrationMaterial=Eb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/a0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-bb)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(o0*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rb());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function Ab(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function Eb(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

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
	`)}function Rb(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sb}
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
	`)}function Ib(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,g=!1){return p==null?null:g?o(p):s(p)}function s(p){if(p&&p.isTexture){let g=p.mapping;if(g===va||g===Ma)if(t.has(p)){let x=t.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let S=new Da(x.height);return S.fromEquirectangularTexture(i,p),t.set(p,S),p.addEventListener("dispose",l),a(S.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,x=g===va||g===Ma,S=g===Yi||g===dr;if(x||S){let _=e.get(p),y=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new Qs(i)),_=x?n.fromEquirectangular(p,_):n.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),_.texture;if(_!==void 0)return _.texture;{let v=p.image;return x&&v&&v.height>0||S&&v&&c(v)?(n===null&&(n=new Qs(i)),_=x?n.fromEquirectangular(p):n.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),p.addEventListener("dispose",u),_.texture):null}}}return p}function a(p,g){return g===va?p.mapping=Yi:g===Ma&&(p.mapping=dr),p}function c(p){let g=0,x=6;for(let S=0;S<x;S++)p[S]!==void 0&&g++;return g===x}function l(p){let g=p.target;g.removeEventListener("dispose",l);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function u(p){let g=p.target;g.removeEventListener("dispose",u);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Cb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Yn("WebGLRenderer: "+n+" extension not supported."),r}}}function Pb(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let _ in x.attributes)t.remove(x.attributes[_]);x.removeEventListener("dispose",a),delete r[x.id],o.unregister(x);let S=s.get(x);S&&(t.remove(S),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function u(x){let S=x.attributes;for(let _ in S)t.update(S[_],i.ARRAY_BUFFER)}function h(x){let S=x.index,_=x.attributes.position,y=0;if(_===void 0)return;let v=S!==null?S.count:_.count-1,m=_.count>=65535?Ls:Ds,f=new m(Math.ceil(v/3)*6,1),M=f.array;if(S!==null){let b=S.array;y=S.version;for(let w=0,A=0;w<v;w+=3){let T=b[w+0],R=b[w+1],E=b[w+2];M[A++]=T,M[A++]=R,M[A++]=R,M[A++]=E,M[A++]=E,M[A++]=T}}else{y=_.version;for(let b=0,w=0;b<v;b+=3){let A=b+0,T=b+1,R=b+2;M[w++]=A,M[w++]=T,M[w++]=T,M[w++]=R,M[w++]=R,M[w++]=A}}f.version=y;let d=s.get(x);d&&t.remove(d),s.set(x,f)}function p(x){let S=s.get(x);if(S){let _=x.index;_!==null&&S.version<_.version&&h(x)}else h(x);return s.get(x)}function g(){for(let x in r){let S=r[x].deref();S!==void 0&&c(S)}}return{get:l,update:u,getWireframeAttribute:p,dispose:g}}function Db(i,t,e){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,p){i.drawElements(n,p,s,h*o),e.update(p,n,1)}function l(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*o,g),e.update(p,n,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let S=0;for(let _=0;_<g;_++)S+=p[_];e.update(S,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Lb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Nb(i,t,e){let n=new WeakMap,r=new ue;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let A=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],m=0;g===!0&&(m=1),x===!0&&(m=2),S===!0&&(m=3);let f=a.attributes.position.count*m,M=1;f>t.maxTextureSize&&(M=Math.ceil(f/t.maxTextureSize),f=t.maxTextureSize);let d=new Float32Array(f*M*4*h),b=new Xo(d,f,M,h);b.type=Ne,b.needsUpdate=!0;let w=m*4;for(let T=0;T<h;T++){let R=_[T],E=y[T],I=v[T],L=f*M*4*T;for(let B=0;B<R.count;B++){let O=B*w;g===!0&&(r.fromBufferAttribute(R,B),d[L+O+0]=r.x,d[L+O+1]=r.y,d[L+O+2]=r.z,d[L+O+3]=0),x===!0&&(r.fromBufferAttribute(E,B),d[L+O+4]=r.x,d[L+O+5]=r.y,d[L+O+6]=r.z,d[L+O+7]=0),S===!0&&(r.fromBufferAttribute(I,B),d[L+O+8]=r.x,d[L+O+9]=r.y,d[L+O+10]=r.z,d[L+O+11]=I.itemSize===4?r.w:1)}}p={count:h,texture:b,size:new et(f,M)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let S=0;S<l.length;S++)g+=l[S];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Bb(i,t,e,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,h=l.geometry,p=t.get(l,h);if(s.get(p)!==u&&(t.update(p),s.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return p}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Ub={[Rf]:"LINEAR_TONE_MAPPING",[If]:"REINHARD_TONE_MAPPING",[Cf]:"CINEON_TONE_MAPPING",[Pf]:"ACES_FILMIC_TONE_MAPPING",[Lf]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[Df]:"CUSTOM_TONE_MAPPING"};function Fb(i,t,e,n,r,s){let o=new Ln(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ge;u.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ce([0,2,0,0,2,0],2));let h=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new se(u,h),g=new _a(-1,1,1,-1,0,1),x=null,S=null,_=!1,y,v=null,m=[],f=!1,M=performance.now();this.setSize=function(d,b){o.setSize(d,b),a!==null&&a.setSize(d,b),c!==null&&c.setSize(d,b);for(let w=0;w<m.length;w++){let A=m[w];A.setSize&&A.setSize(d,b)}},this.setEffects=function(d){m=d,f=m.length>0&&m[0].isRenderPass===!0;let b=o.width,w=o.height;m.length>0&&a===null&&(a=new Ln(b,w,{type:ai,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(b,w,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let A=r===!0&&m.some(T=>T.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&l===null&&(l=new Xi(b,w),s===!0&&(l.format=Ri,l.type=qr)),o.dispose(),o.depthTexture=A?l:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let T=0;T<m.length;T++){let R=m[T];R.setSize&&R.setSize(b,w),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(d,b){if(_||d.toneMapping===Jn&&m.length===0)return!1;if(v=b,b!==null){let w=b.width,A=b.height;(o.width!==w||o.height!==A)&&this.setSize(w,A)}return f===!1&&d.setRenderTarget(o),y=d.toneMapping,d.toneMapping=Jn,!0},this.hasRenderPass=function(){return f},this.end=function(d){d.toneMapping=y,_=!0;let b=performance.now(),w=(b-M)/1e3;M=b;let A=o,T=a;for(let R=0;R<m.length;R++){let E=m[R];E.enabled!==!1&&(E.render(d,T,A,w),E.needsSwap!==!1&&(A=T,T=T===a?c:a))}if(x!==d.outputColorSpace||S!==d.toneMapping){x=d.outputColorSpace,S=d.toneMapping,h.defines={},he.getTransfer(x)===Te&&(h.defines.SRGB_TRANSFER="");let R=Ub[S];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,d.setRenderTarget(v),d.render(p,g),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var c0=new vn,l0=new Xi(1,1),u0=new Ko(1),h0=new Xo,f0=new ll,d0=new Jo,kg=[],Gg=[],Hg=new Float32Array(16),Wg=new Float32Array(9),Xg=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=kg[r];if(s===void 0&&(s=new Float32Array(r),kg[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _u(i,t){let e=Gg[t];e===void 0&&(e=new Int32Array(t),Gg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ob(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Gb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Xg.set(n),i.uniformMatrix2fv(this.addr,!1,Xg),je(e,n)}}function Hb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Wg.set(n),i.uniformMatrix3fv(this.addr,!1,Wg),je(e,n)}}function Wb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Hg.set(n),i.uniformMatrix4fv(this.addr,!1,Hg),je(e,n)}}function Xb(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Jb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $b(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function yu(i){return i.version===0&&(i.compareFunction=Wf,i.needsUpdate=!0),i}function jb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=yu(l0):s=c0,e.setTexture2D(t||s,r)}function t1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||f0,r)}function e1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=yu(u0):s=d0,e.setTextureCube(t||s,r)}function n1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||h0,r)}function i1(i){switch(i){case 5126:return Ob;case 35664:return zb;case 35665:return Vb;case 35666:return kb;case 35674:return Gb;case 35675:return Hb;case 35676:return Wb;case 5124:case 35670:return Xb;case 35667:case 35671:return qb;case 35668:case 35672:return Yb;case 35669:case 35673:return Zb;case 5125:return Jb;case 36294:return $b;case 36295:return Kb;case 36296:return Qb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}function r1(i,t){i.uniform1fv(this.addr,t)}function s1(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function o1(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function a1(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function c1(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l1(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u1(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h1(i,t){i.uniform1iv(this.addr,t)}function f1(i,t){i.uniform2iv(this.addr,t)}function d1(i,t){i.uniform3iv(this.addr,t)}function p1(i,t){i.uniform4iv(this.addr,t)}function m1(i,t){i.uniform1uiv(this.addr,t)}function g1(i,t){i.uniform2uiv(this.addr,t)}function x1(i,t){i.uniform3uiv(this.addr,t)}function _1(i,t){i.uniform4uiv(this.addr,t)}function y1(i,t,e){let n=this.cache,r=t.length,s=_u(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),je(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=yu(l0):o=c0;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function v1(i,t,e){let n=this.cache,r=t.length,s=_u(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||f0,s[o])}function M1(i,t,e){let n=this.cache,r=t.length,s=_u(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),je(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yu(u0):o=d0;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function S1(i,t,e){let n=this.cache,r=t.length,s=_u(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||h0,s[o])}function b1(i){switch(i){case 5126:return r1;case 35664:return s1;case 35665:return o1;case 35666:return a1;case 35674:return c1;case 35675:return l1;case 35676:return u1;case 5124:case 35670:return h1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}var nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}},id=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b1(e.type)}},rd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},jf=/(\w+)(\])?(\[|\.)?/g;function qg(i,t){i.seq.push(t),i.map[t.id]=t}function w1(i,t,e){let n=i.name,r=n.length;for(jf.lastIndex=0;;){let s=jf.exec(n),o=jf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){qg(e,l===void 0?new nd(a,i,t):new id(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new rd(a),qg(e,h)),e=h}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);w1(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Yg(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T1=37297,A1=0;function E1(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zg=new Jt;function R1(i){he._getMatrix(Zg,he.workingColorSpace,i);let t=`mat3( ${Zg.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Ho:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+E1(i.getShaderSource(t),a)}else return s}function I1(i,t){let e=R1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C1={[Rf]:"Linear",[If]:"Reinhard",[Cf]:"Cineon",[Pf]:"ACESFilmic",[Lf]:"AgX",[Nf]:"Neutral",[Df]:"Custom"};function P1(i,t){let e=C1[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pu=new D;function D1(){he.getLuminanceCoefficients(pu);let i=pu.x.toFixed(4),t=pu.y.toFixed(4),e=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function N1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pa(i){return i!==""}function $g(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(i){return i.replace(U1,F1)}function F1(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sd(e)}var O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qg(i){return i.replace(O1,z1)}function z1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jg(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var V1={[Gr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function k1(i){return V1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G1={[dr]:"ENVMAP_MODE_REFRACTION"};function H1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W1={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[dg]:"ENVMAP_BLENDING_MIX",[pg]:"ENVMAP_BLENDING_ADD"};function X1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W1[i.combine]||"ENVMAP_BLENDING_NONE"}function q1(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=k1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=H1(e),h=X1(e),p=L1(e),g=N1(s),x=r.createProgram(),S,_,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pa).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pa).join(`
`),_.length>0&&(_+=`
`)):(S=[jg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),_=[jg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Jn?P1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),D1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),o=sd(o),o=$g(o,e),o=Kg(o,e),a=sd(a),a=$g(a,e),a=Kg(a,e),o=Qg(o),a=Qg(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,S=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",e.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=y+S+o,m=y+_+a,f=Yg(r,r.VERTEX_SHADER,v),M=Yg(r,r.FRAGMENT_SHADER,m);r.attachShader(x,f),r.attachShader(x,M),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function d(T){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",E=r.getShaderInfoLog(f)||"",I=r.getShaderInfoLog(M)||"",L=R.trim(),B=E.trim(),O=I.trim(),U=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,f,M);else{let k=Jg(r,f,"vertex"),Z=Jg(r,M,"fragment");Yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+k+`
`+Z)}else L!==""?Zt("WebGLProgram: Program Info Log:",L):(B===""||O==="")&&(G=!1);G&&(T.diagnostics={runnable:U,programLog:L,vertexShader:{log:B,prefix:S},fragmentShader:{log:O,prefix:_}})}r.deleteShader(f),r.deleteShader(M),b=new Ks(r,x),w=B1(r,x)}let b;this.getUniforms=function(){return b===void 0&&d(this),b};let w;this.getAttributes=function(){return w===void 0&&d(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(x,T1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=f,this.fragmentShader=M,this}var Y1=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ad(t),e.set(t,n)),n}},ad=class{constructor(t){this.id=Y1++,this.code=t,this.usedTimes=0}};function Z1(i){return i===Ii||i===Ea||i===Ra}function J1(i,t,e,n,r,s){let o=new Cs,a=new od,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function x(b,w,A,T,R,E){let I=T.fog,L=R.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,O=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,U=t.get(b.envMap||B,O),G=p[b.type],k=n.precision;b.precision!==null&&(k=n.getMaxPrecision(b.precision),k!==b.precision&&Zt("WebGLProgram.getParameters:",b.precision,"not supported, using",k,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=Z!==void 0?Z.length:0,rt=0;L.morphAttributes.position!==void 0&&(rt=1),L.morphAttributes.normal!==void 0&&(rt=2),L.morphAttributes.color!==void 0&&(rt=3);let gt,H,tt,dt;if(G){let Et=Pi[G];gt=Et.vertexShader,H=Et.fragmentShader}else{gt=b.vertexShader,H=b.fragmentShader;let Et=a.getVertexShaderStage(b),oe=a.getFragmentShaderStage(b);a.update(b,Et,oe),tt=Et.id,dt=oe.id}let pt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),ft=R.isInstancedMesh===!0,Ot=R.isBatchedMesh===!0,_t=!!b.map,Ht=!!b.matcap,Dt=!!U,Y=Dt&&U.isPMREMTexture===!0,st=!!b.aoMap,nt=!!b.lightMap,ht=!!b.bumpMap&&b.wireframe===!1,xt=!!b.normalMap,Ct=!!b.displacementMap,yt=!!b.emissiveMap,Nt=!!b.metalnessMap,zt=!!b.roughnessMap,Gt=b.anisotropy>0,z=b.clearcoat>0,ne=b.diffuseRoughness>0,Bt=b.dispersion>0,qt=b.retroreflectivity>0,at=b.iridescence>0,jt=b.sheen>0,Xt=b.transmission>0,$t=Gt&&!!b.anisotropyMap,N=z&&!!b.clearcoatMap,C=z&&!!b.clearcoatNormalMap,W=z&&!!b.clearcoatRoughnessMap,ct=ne&&!!b.diffuseRoughnessMap,it=at&&!!b.iridescenceMap,vt=at&&!!b.iridescenceThicknessMap,St=jt&&!!b.sheenColorMap,Q=jt&&!!b.sheenRoughnessMap,j=!!b.specularMap,Mt=!!b.specularColorMap,Lt=!!b.specularIntensityMap,F=Xt&&!!b.transmissionMap,K=Xt&&!!b.thicknessMap,lt=!!b.gradientMap,mt=!!b.alphaMap,Tt=b.alphaTest>0,At=!!b.alphaHash,Kt=!!b.extensions,ut=Jn;b.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let re=Y?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,kt={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:gt,fragmentShader:H,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:dt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:k,batching:Ot,batchingColor:Ot&&R._colorsTexture!==null,instancing:ft,instancingColor:ft&&R.instanceColor!==null,instancingMorph:ft&&R.morphTexture!==null,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:_t,matcap:Ht,envMap:Dt,envMapMode:Dt&&U.mapping,envMapPMREM:Y,envMapMaxLod:Y?re.length-1:null,envMapSize:Y?re[0].width:null,aoMap:st,lightMap:nt,bumpMap:ht,normalMap:xt,displacementMap:Ct,emissiveMap:yt,normalMapObjectSpace:xt&&b.normalMapType===xg,normalMapTangentSpace:xt&&b.normalMapType===Ia,packedNormalMap:xt&&b.normalMapType===Ia&&Z1(b.normalMap.format),metalnessMap:Nt,roughnessMap:zt,anisotropy:Gt,anisotropyMap:$t,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:W,diffuseRoughness:ne,diffuseRoughnessMap:ct,dispersion:Bt,retroreflection:qt,iridescence:at,iridescenceMap:it,iridescenceThicknessMap:vt,sheen:jt,sheenColorMap:St,sheenRoughnessMap:Q,specularMap:j,specularColorMap:Mt,specularIntensityMap:Lt,transmission:Xt,transmissionMap:F,thicknessMap:K,gradientMap:lt,opaque:b.transparent===!1&&b.blending===Ys&&b.alphaToCoverage===!1,alphaMap:mt,alphaTest:Tt,alphaHash:At,combine:b.combine,mapUv:_t&&g(b.map.channel),aoMapUv:st&&g(b.aoMap.channel),lightMapUv:nt&&g(b.lightMap.channel),bumpMapUv:ht&&g(b.bumpMap.channel),normalMapUv:xt&&g(b.normalMap.channel),displacementMapUv:Ct&&g(b.displacementMap.channel),emissiveMapUv:yt&&g(b.emissiveMap.channel),metalnessMapUv:Nt&&g(b.metalnessMap.channel),roughnessMapUv:zt&&g(b.roughnessMap.channel),anisotropyMapUv:$t&&g(b.anisotropyMap.channel),clearcoatMapUv:N&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:C&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&g(b.diffuseRoughnessMap.channel),iridescenceMapUv:it&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(b.sheenRoughnessMap.channel),specularMapUv:j&&g(b.specularMap.channel),specularColorMapUv:Mt&&g(b.specularColorMap.channel),specularIntensityMapUv:Lt&&g(b.specularIntensityMap.channel),transmissionMapUv:F&&g(b.transmissionMap.channel),thicknessMapUv:K&&g(b.thicknessMap.channel),alphaMapUv:mt&&g(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xt||Gt),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(_t||mt),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&xt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ot,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(Et=>Et.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:_t&&b.map.isVideoTexture===!0&&he.getTransfer(b.map.colorSpace)===Te,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&he.getTransfer(b.emissiveMap.colorSpace)===Te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ge,flipSided:b.side===ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Kt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&b.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function S(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)w.push(A),w.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(w,b),y(w,b)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function v(b){let w=p[b.type],A;if(w){let T=Pi[w];A=Ng.clone(T.uniforms)}else A=b.uniforms;return A}function m(b,w){let A=u.get(w);return A!==void 0?++A.usedTimes:(A=new q1(i,w,b,r),l.push(A),u.set(w,A)),A}function f(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function d(){a.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:v,acquireProgram:m,releaseProgram:f,releaseShaderCache:M,programs:l,dispose:d}}function $1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function K1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function t0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function e0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,x,S,_,y){let v=i[t];return v===void 0?(v={id:p.id,object:p,geometry:g,material:x,materialVariant:o(p),groupOrder:S,renderOrder:p.renderOrder,z:_,group:y},i[t]=v):(v.id=p.id,v.object=p,v.geometry=g,v.material=x,v.materialVariant=o(p),v.groupOrder=S,v.renderOrder=p.renderOrder,v.z=_,v.group=y),t++,v}function c(p,g,x,S,_,y,v){v.reversedDepth===!0&&(_=-_);let m=a(p,g,x,S,_,y);x.transmission>0?n.push(m):x.transparent===!0?r.push(m):e.push(m)}function l(p,g,x,S,_,y){let v=a(p,g,x,S,_,y);x.transmission>0?n.unshift(v):x.transparent===!0?r.unshift(v):e.unshift(v)}function u(p,g){e.length>1&&e.sort(p||K1),n.length>1&&n.sort(g||t0),r.length>1&&r.sort(g||t0)}function h(){for(let p=t,g=i.length;p<g;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function Q1(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new e0,i.set(n,[o])):r>=s.length?(o=new e0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function j1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new te};break;case"SpotLight":e={position:new D,direction:new D,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function tw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ew=0;function nw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iw(i){let t=new j1,e=tw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new D,s=new Pt,o=new Pt;function a(l){let u=0,h=0,p=0,g=0,x=0,S=0,_=0,y=0,v=0,m=0,f=0,M=0,d=0,b=0,w=0,A=0;l.sort(nw);for(let R=0,E=l.length;R<E;R++){let I=l[R],L=I.color,B=I.intensity,O=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ii?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=L.r*B,h+=L.g*B,p+=L.b*B;else if(I.isSunLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,Z=e.get(I);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[x]=Z,n.sunShadowMap[x]=U;let $=k.getViewportCount();for(let rt=0;rt<$;rt++)n.sunShadowMatrix[S+rt]=k.getMatrix(rt),n.sunShadowCascade[S+rt]=k._cascadeData[rt];S+=$,x++}n.sun[g]=G,g++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,Z=e.get(I);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,n.directionalShadow[_]=Z,n.directionalShadowMap[_]=U,n.directionalShadowMatrix[_]=I.shadow.matrix,M++}n.directional[_]=G,_++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(L).multiplyScalar(B),G.distance=O,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[v]=G;let k=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,k.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=k.matrix,I.castShadow){let Z=e.get(I);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=U,b++}v++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(L).multiplyScalar(B),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let k=I.shadow,Z=e.get(I);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,n.pointShadow[y]=Z,n.pointShadowMap[y]=U,n.pointShadowMatrix[y]=I.shadow.matrix,d++}n.point[y]=G,y++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(B),G.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let T=n.hash;(T.sunLength!==g||T.directionalLength!==_||T.pointLength!==y||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==f||T.numSunShadows!==x||T.numDirectionalShadows!==M||T.numPointShadows!==d||T.numSpotShadows!==b||T.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=_,n.spot.length=v,n.rectArea.length=m,n.point.length=y,n.hemi.length=f,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=d,n.pointShadowMap.length=d,n.pointShadowMatrix.length=d,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,T.sunLength=g,T.directionalLength=_,T.pointLength=y,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=f,T.numSunShadows=x,T.numDirectionalShadows=M,T.numPointShadows=d,T.numSpotShadows=b,T.numSpotMaps=w,n.version=ew++)}function c(l,u){let h=0,p=0,g=0,x=0,S=0,_=0,y=u.matrixWorldInverse;for(let v=0,m=l.length;v<m;v++){let f=l[v];if(f.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(f.matrixWorld),M.direction.transformDirection(y),h++}else if(f.isDirectionalLight){let M=n.directional[p];M.direction.setFromMatrixPosition(f.matrixWorld),r.setFromMatrixPosition(f.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(y),p++}else if(f.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(f.matrixWorld),M.position.applyMatrix4(y),M.direction.setFromMatrixPosition(f.matrixWorld),r.setFromMatrixPosition(f.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(y),x++}else if(f.isRectAreaLight){let M=n.rectArea[S];M.position.setFromMatrixPosition(f.matrixWorld),M.position.applyMatrix4(y),o.identity(),s.copy(f.matrixWorld),s.premultiply(y),o.extractRotation(s),M.halfWidth.set(f.width*.5,0,0),M.halfHeight.set(0,f.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),S++}else if(f.isPointLight){let M=n.point[g];M.position.setFromMatrixPosition(f.matrixWorld),M.position.applyMatrix4(y),g++}else if(f.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(f.matrixWorld),M.direction.transformDirection(y),_++}}}return{setup:a,setupView:c,state:n}}function n0(i){let t=new iw(i),e=[],n=[],r=[];function s(h){u.camera=h,e.length=0,n.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),r.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function rw(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new n0(i),t.set(r,[a])):s>=o.length?(a=new n0(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ow=`uniform sampler2D shadow_pass;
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
}`,aw=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],cw=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],i0=new Pt,Ca=new D,td=new D;function lw(i,t,e){let n=new Wi,r=new et,s=new et,o=new ue,a=new Hs,c=new vl,l={},u=e.maxTextureSize,h={[Fn]:ke,[ke]:Fn,[Ge]:Ge},p=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:sw,fragmentShader:ow}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new ge;x.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new se(x,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let y=this.type;this.render=function(d,b,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||d.length===0)return;this.type===Zm&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Hr),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let I=y!==this.type;I&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=d.length;L<B;L++){let O=d[L],U=O.shadow;if(U===void 0){Zt("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let G=U.getFrameExtents();r.multiply(G),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,U.mapSize.y=s.y));let k=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===qs){if(O.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ln(r.x,r.y,{format:Ii,type:ai,minFilter:yn,magFilter:yn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new Xi(r.x,r.y,Ne),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=wi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Se,U.map.depthTexture.magFilter=Se}else O.isPointLight?(U.map=new Da(r.x),U.map.depthTexture=new Ko(r.x,Ke)):(U.map=new Ln(r.x,r.y),U.map.depthTexture=new Xi(r.x,r.y,Ke)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=wi,this.type===Gr?(U.map.depthTexture.compareFunction=k?Hf:Gf,U.map.depthTexture.minFilter=yn,U.map.depthTexture.magFilter=yn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Se,U.map.depthTexture.magFilter=Se);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,w);let $=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let rt=0;rt<Z;rt++){let gt=U.getCamera(rt);if(O.isPointLight){let H=U.camera,tt=U.matrix,dt=O.distance||H.far;dt!==H.far&&(H.far=dt,H.updateProjectionMatrix()),Ca.setFromMatrixPosition(O.matrixWorld),H.position.copy(Ca),td.copy(H.position),td.add(aw[rt]),H.up.copy(cw[rt]),H.lookAt(td),H.updateMatrixWorld(),tt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),i0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),U._frustum.setFromProjectionMatrix(i0,H.coordinateSystem,H.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(U.map),i.clear());let H=U.getViewport(rt);o.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),E.viewport(o)}n=U.getFrustum(rt),f(b,w,gt,O,$,this.type)}U.isPointLightShadow!==!0&&this.type===qs&&v(U,w),U.needsUpdate=!1}y=this.type,_.needsUpdate=!1,i.setRenderTarget(A,T,R)};function v(d,b){let w=t.update(S);p.defines.VSM_SAMPLES!==d.blurSamples&&(p.defines.VSM_SAMPLES=d.blurSamples,g.defines.VSM_SAMPLES=d.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),d.mapPass===null?d.mapPass=new Ln(r.x,r.y,{format:Ii,type:ai}):(d.mapPass.width!==d.map.width||d.mapPass.height!==d.map.height)&&d.mapPass.setSize(d.map.width,d.map.height),p.uniforms.shadow_pass.value=d.map.depthTexture,p.uniforms.resolution.value.set(d.map.width,d.map.height),p.uniforms.radius.value=d.radius,i.setRenderTarget(d.mapPass),i.clear(),i.renderBufferDirect(b,null,w,p,S,null),g.uniforms.shadow_pass.value=d.mapPass.texture,g.uniforms.resolution.value.set(d.map.width,d.map.height),g.uniforms.radius.value=d.radius,i.setRenderTarget(d.map),i.clear(),i.renderBufferDirect(b,null,w,g,S,null)}function m(d,b,w,A){let T=null,R=w.isPointLight===!0?d.customDistanceMaterial:d.customDepthMaterial;if(R!==void 0)T=R;else if(T=w.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let E=T.uuid,I=b.uuid,L=l[E];L===void 0&&(L={},l[E]=L);let B=L[I];B===void 0&&(B=T.clone(),L[I]=B,b.addEventListener("dispose",M)),T=B}if(T.visible=b.visible,T.wireframe=b.wireframe,A===qs?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:h[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let E=i.properties.get(T);E.light=w}return T}function f(d,b,w,A,T,R){if(d.visible===!1)return;if(d.layers.test(T)&&(d.isMesh||d.isLine||d.isPoints)&&(d.castShadow||d.receiveShadow&&R===qs)&&(!d.frustumCulled||d.intersectsFrustum(n))){d.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,d.matrixWorld);let L=t.update(d),B=d.material;if(Array.isArray(B)){let O=L.groups;for(let U=0,G=O.length;U<G;U++){let k=O[U],Z=B[k.materialIndex];if(Z&&Z.visible){let $=m(d,Z,A,R);d.onBeforeShadow(i,d,b,w,L,$,k),i.renderBufferDirect(w,null,L,$,d,k),d.onAfterShadow(i,d,b,w,L,$,k)}}}else if(B.visible){let O=m(d,B,A,R);d.onBeforeShadow(i,d,b,w,L,O,null),i.renderBufferDirect(w,null,L,O,d,null),d.onAfterShadow(i,d,b,w,L,O,null)}}let I=d.children;for(let L=0,B=I.length;L<B;L++)f(I[L],b,w,A,T,R)}function M(d){d.target.removeEventListener("dispose",M);for(let w in l){let A=l[w],T=d.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function uw(i,t){function e(){let F=!1,K=new ue,lt=null,mt=new ue(0,0,0,0);return{setMask:function(Tt){lt!==Tt&&!F&&(i.colorMask(Tt,Tt,Tt,Tt),lt=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,At,Kt,ut,re){re===!0&&(Tt*=ut,At*=ut,Kt*=ut),K.set(Tt,At,Kt,ut),mt.equals(K)===!1&&(i.clearColor(Tt,At,Kt,ut),mt.copy(K))},reset:function(){F=!1,lt=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,K=!1,lt=null,mt=null,Tt=null;return{setReversed:function(At){if(K!==At){let Kt=t.get("EXT_clip_control");At?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),K=At;let ut=Tt;Tt=null,this.setClear(ut)}},getReversed:function(){return K},setTest:function(At){At?ot(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(At){lt!==At&&!F&&(i.depthMask(At),lt=At)},setFunc:function(At){if(K&&(At=Rg[At]),mt!==At){switch(At){case $c:i.depthFunc(i.NEVER);break;case Kc:i.depthFunc(i.ALWAYS);break;case Qc:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=At}},setLocked:function(At){F=At},setClear:function(At){Tt!==At&&(Tt=At,K&&(At=1-At),i.clearDepth(At))},reset:function(){F=!1,lt=null,mt=null,Tt=null,K=!1}}}function r(){let F=!1,K=null,lt=null,mt=null,Tt=null,At=null,Kt=null,ut=null,re=null;return{setTest:function(kt){F||(kt?ot(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(kt){K!==kt&&!F&&(i.stencilMask(kt),K=kt)},setFunc:function(kt,Et,oe){(lt!==kt||mt!==Et||Tt!==oe)&&(i.stencilFunc(kt,Et,oe),lt=kt,mt=Et,Tt=oe)},setOp:function(kt,Et,oe){(At!==kt||Kt!==Et||ut!==oe)&&(i.stencilOp(kt,Et,oe),At=kt,Kt=Et,ut=oe)},setLocked:function(kt){F=kt},setClear:function(kt){re!==kt&&(i.clearStencil(kt),re=kt)},reset:function(){F=!1,K=null,lt=null,mt=null,Tt=null,At=null,Kt=null,ut=null,re=null}}}let s=new e,o=new n,a=new r,c={},l=new WeakMap,u={},h={},p={},g=new WeakMap,x=[],S=null,_=!1,y=null,v=null,m=null,f=null,M=null,d=null,b=null,w=new te(0,0,0),A=0,T=!1,R=null,E=null,I=null,L=null,B=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=G>=2);let Z=null,$={},rt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),H=new ue().fromArray(rt),tt=new ue().fromArray(gt);function dt(F,K,lt,mt){let Tt=new Uint8Array(4),At=i.createTexture();i.bindTexture(F,At),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<lt;Kt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(K+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return At}let pt={};pt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(As),xt(!1),Ct(Sf),ot(i.CULL_FACE),nt(Hr);function ot(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ft(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ot(F,K){return F===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===K&&p[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),p[i.DRAW_FRAMEBUFFER]=K,p[i.READ_FRAMEBUFFER]=K,!0):p[F]===K?!1:(i.bindFramebuffer(F,K),p[F]=K,!0)}function _t(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),p[F]||null}function Ht(F,K){let lt=x,mt=!1;if(F){lt=g.get(K),lt===void 0&&(lt=[],g.set(K,lt));let Tt=F.textures;if(lt.length!==Tt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Kt=Tt.length;At<Kt;At++)lt[At]=i.COLOR_ATTACHMENT0+At;lt.length=Tt.length,mt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,mt=!0);mt&&i.drawBuffers(lt)}function Dt(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let Y={[Wr]:i.FUNC_ADD,[$m]:i.FUNC_SUBTRACT,[Km]:i.FUNC_REVERSE_SUBTRACT};Y[Qm]=i.MIN,Y[jm]=i.MAX;let st={[tg]:i.ZERO,[eg]:i.ONE,[ng]:i.SRC_COLOR,[Af]:i.SRC_ALPHA,[cg]:i.SRC_ALPHA_SATURATE,[og]:i.DST_COLOR,[rg]:i.DST_ALPHA,[ig]:i.ONE_MINUS_SRC_COLOR,[Ef]:i.ONE_MINUS_SRC_ALPHA,[ag]:i.ONE_MINUS_DST_COLOR,[sg]:i.ONE_MINUS_DST_ALPHA,[lg]:i.CONSTANT_COLOR,[ug]:i.ONE_MINUS_CONSTANT_COLOR,[hg]:i.CONSTANT_ALPHA,[fg]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(F,K,lt,mt,Tt,At,Kt,ut,re,kt){if(F===Hr){_===!0&&(ft(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),F!==Jm){if(F!==y||kt!==T){if((v!==Wr||M!==Wr)&&(i.blendEquation(i.FUNC_ADD),v=Wr,M=Wr),kt)switch(F){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bf:i.blendFunc(i.ONE,i.ONE);break;case wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wf:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tf:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",F);break}m=null,f=null,d=null,b=null,w.set(0,0,0),A=0,y=F,T=kt}return}Tt=Tt||K,At=At||lt,Kt=Kt||mt,(K!==v||Tt!==M)&&(i.blendEquationSeparate(Y[K],Y[Tt]),v=K,M=Tt),(lt!==m||mt!==f||At!==d||Kt!==b)&&(i.blendFuncSeparate(st[lt],st[mt],st[At],st[Kt]),m=lt,f=mt,d=At,b=Kt),(ut.equals(w)===!1||re!==A)&&(i.blendColor(ut.r,ut.g,ut.b,re),w.copy(ut),A=re),y=F,T=!1}function ht(F,K){F.side===Ge?ft(i.CULL_FACE):ot(i.CULL_FACE);let lt=F.side===ke;K&&(lt=!lt),xt(lt),F.blending===Ys&&F.transparent===!1?nt(Hr):nt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let mt=F.stencilWrite;a.setTest(mt),mt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Nt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function Ct(F){F!==qm?(ot(i.CULL_FACE),F!==E&&(F===Sf?i.cullFace(i.BACK):F===Ym?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),E=F}function yt(F){F!==I&&(U&&i.lineWidth(F),I=F)}function Nt(F,K,lt){F?(ot(i.POLYGON_OFFSET_FILL),(L!==K||B!==lt)&&(L=K,B=lt,o.getReversed()&&(K=-K,lt=-lt),i.polygonOffset(K,lt))):ft(i.POLYGON_OFFSET_FILL)}function zt(F){F?ot(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function Gt(F){F===void 0&&(F=i.TEXTURE0+O-1),Z!==F&&(i.activeTexture(F),Z=F)}function z(F,K,lt){lt===void 0&&(Z===null?lt=i.TEXTURE0+O-1:lt=Z);let mt=$[lt];mt===void 0&&(mt={type:void 0,texture:void 0},$[lt]=mt),(mt.type!==F||mt.texture!==K)&&(Z!==lt&&(i.activeTexture(lt),Z=lt),i.bindTexture(F,K||pt[F]),mt.type=F,mt.texture=K)}function ne(){let F=$[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Bt(){try{i.compressedTexImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function at(){try{i.texSubImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function jt(){try{i.texSubImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function N(){try{i.texStorage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function ct(){try{i.texImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function it(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function vt(F,K){h[F]!==K&&(i.pixelStorei(F,K),h[F]=K)}function St(F){H.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),H.copy(F))}function Q(F){tt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function j(F,K){let lt=l.get(K);lt===void 0&&(lt=new WeakMap,l.set(K,lt));let mt=lt.get(F);mt===void 0&&(mt=i.getUniformBlockIndex(K,F.name),i.uniformBlockBinding(K,mt,mt),lt.set(F,mt))}function Mt(F,K,lt){let Tt=l.get(K).get(F);c[Tt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,lt),c[Tt]=lt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,$={},p={},c={},g=new WeakMap,x=[],S=null,_=!1,y=null,v=null,m=null,f=null,M=null,d=null,b=null,w=new te(0,0,0),A=0,T=!1,R=null,E=null,I=null,L=null,B=null,H.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ot,disable:ft,bindFramebuffer:Ot,getBoundFramebuffer:_t,drawBuffers:Ht,useProgram:Dt,setBlending:nt,setMaterial:ht,setFlipSided:xt,setCullFace:Ct,setLineWidth:yt,setPolygonOffset:Nt,setScissorTest:zt,activeTexture:Gt,bindTexture:z,unbindTexture:ne,compressedTexImage2D:Bt,compressedTexImage3D:qt,texImage2D:W,texImage3D:ct,pixelStorei:vt,getParameter:it,updateUBOMapping:j,uniformBlockBinding:Mt,texStorage2D:N,texStorage3D:C,texSubImage2D:at,texSubImage3D:jt,compressedTexSubImage2D:Xt,compressedTexSubImage3D:$t,scissor:St,viewport:Q,reset:Lt}}function hw(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,u=new WeakMap,h=new Set,p,g=new WeakMap,x=new Set,S=new FinalizationRegistry(N=>x.delete(N)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,C){return _?new OffscreenCanvas(N,C):Wo("canvas")}function v(N,C,W){let ct=1,it=$t(N);if((it.width>W||it.height>W)&&(ct=W/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let vt=Math.floor(ct*it.width),St=Math.floor(ct*it.height);p===void 0&&(p=y(vt,St));let Q=C?y(vt,St):p;return Q.width=vt,Q.height=St,Q.getContext("2d").drawImage(N,0,0,vt,St),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+vt+"x"+St+")."),Q}else return"data"in N&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function m(N){return N.type===Ne&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function f(N){i.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function d(N,C,W,ct,it,vt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let St;ct&&(St=t.get("EXT_texture_norm16"),St||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=C;if(C===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&St&&(Q=St.R16_EXT),W===i.SHORT&&St&&(Q=St.R16_SNORM_EXT)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),C===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&St&&(Q=St.RG16_EXT),W===i.SHORT&&St&&(Q=St.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),C===i.RGB&&(W===i.UNSIGNED_SHORT&&St&&(Q=St.RGB16_EXT),W===i.SHORT&&St&&(Q=St.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),C===i.RGBA){let j=vt?Ho:he.getTransfer(it);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=j===Te?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&St&&(Q=St.RGBA16_EXT),W===i.SHORT&&St&&(Q=St.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function b(N,C){let W;return N?C===null||C===Ke||C===qr?W=i.DEPTH24_STENCIL8:C===Ne?W=i.DEPTH32F_STENCIL8:C===pr&&(W=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ke||C===qr?W=i.DEPTH_COMPONENT24:C===Ne?W=i.DEPTH_COMPONENT32F:C===pr&&(W=i.DEPTH_COMPONENT16),W}function w(N,C){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Se&&N.minFilter!==yn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function A(N){let C=new WeakRef(N);n.get(N).__ref=C,x.add(C),S.register(N,C,C)}function T(N){let C=n.get(N).__ref;C!==void 0&&(x.delete(C),S.unregister(C))}function R(N){I(N.target)}function E(N){L(N.target)}function I(N){N.removeEventListener("dispose",R),T(N),O(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function L(N){N.removeEventListener("dispose",E),T(N),G(N)}function B(){for(let N of x){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):I(C))}x.clear(),h.clear()}function O(N){let C=n.get(N);if(C.__webglInit===void 0)return;let W=N.source,ct=g.get(W);if(ct){let it=ct[C.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(N),Object.keys(ct).length===0&&g.delete(W)}n.remove(N)}function U(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let W=N.source,ct=g.get(W);delete ct[C.__cacheKey],o.memory.textures--}function G(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&I(W),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(C.__webglFramebuffer[it]))for(let vt=0;vt<C.__webglFramebuffer[it].length;vt++)i.deleteFramebuffer(C.__webglFramebuffer[it][vt]);else i.deleteFramebuffer(C.__webglFramebuffer[it]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[it])}else{if(Array.isArray(C.__webglFramebuffer))for(let it=0;it<C.__webglFramebuffer.length;it++)i.deleteFramebuffer(C.__webglFramebuffer[it]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let it=0;it<C.__webglColorRenderbuffer.length;it++)C.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[it]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ct=N.textures;for(let it=0,vt=ct.length;it<vt;it++){let St=n.get(ct[it]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ct[it])}n.remove(N)}let k=0;function Z(){k=0}function $(){return k}function rt(N){k=N}function gt(){let N=k;return N>=r.maxTextures&&Zt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,N}function H(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function tt(N,C){let W=n.get(N);if(N.isVideoTexture&&jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let ct=N.image;if(ct===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(W,N,C);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function dt(N,C){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){nt(W,N,C);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function pt(N,C){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){nt(W,N,C);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function ot(N,C){let W=n.get(N);if(N.version>0&&W.__version!==N.version){ht(W,N,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}let ft={[il]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},Ot={[Se]:i.NEAREST,[Ll]:i.NEAREST_MIPMAP_NEAREST,[Uf]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[mg]:i.LINEAR_MIPMAP_NEAREST,[Xr]:i.LINEAR_MIPMAP_LINEAR},_t={[yg]:i.NEVER,[Wf]:i.ALWAYS,[vg]:i.LESS,[Gf]:i.LEQUAL,[Mg]:i.EQUAL,[Hf]:i.GEQUAL,[Sg]:i.GREATER,[bg]:i.NOTEQUAL};function Ht(N,C){let W=C.magFilter,ct=C.minFilter;if(C.type===Ne&&C.format!==wi&&C.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((W!==Se||ct!==Se&&ct!==Ll)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Se,ct=ct!==Se&&ct!==yn&&C.mipmaps.length>0?Ll:Se),i.texParameteri(N,i.TEXTURE_WRAP_S,ft[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ft[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ft[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ot[W]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ot[ct]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,_t[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Se||C.minFilter!==Uf&&C.minFilter!==Xr||C.type===Ne&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Dt(N,C){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",R),A(C));let ct=C.source,it=g.get(ct);it===void 0&&(it={},g.set(ct,it));let vt=H(C);if(vt!==N.__cacheKey){it[vt]===void 0&&(it[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[vt].usedTimes++;let St=it[N.__cacheKey];St!==void 0&&(it[N.__cacheKey].usedTimes--,St.usedTimes===0&&U(C)),N.__cacheKey=vt,N.__webglTexture=it[vt].texture}return W}function Y(N,C,W){return Math.floor(Math.floor(N/W)/C)}function st(N,C,W,ct){let vt=N.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,W,ct,C.data);else{vt.sort((Lt,F)=>Lt.start-F.start);let St=0;for(let Lt=1;Lt<vt.length;Lt++){let F=vt[St],K=vt[Lt],lt=F.start+F.count,mt=Y(K.start,C.width,4),Tt=Y(F.start,C.width,4);K.start<=lt+1&&mt===Tt&&Y(K.start+K.count-1,C.width,4)===mt?F.count=Math.max(F.count,K.start+K.count-F.start):(++St,vt[St]=K)}vt.length=St+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Lt=0,F=vt.length;Lt<F;Lt++){let K=vt[Lt],lt=Math.floor(K.start/4),mt=Math.ceil(K.count/4),Tt=lt%C.width,At=Math.floor(lt/C.width),Kt=mt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,Tt,At,Kt,ut,W,ct,C.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function nt(N,C,W){let ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ct=i.TEXTURE_3D);let it=Dt(N,C),vt=C.source;e.bindTexture(ct,N.__webglTexture,i.TEXTURE0+W);let St=n.get(vt);if(vt.version!==St.__version||it===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ut=he.getPrimaries(he.workingColorSpace),re=C.colorSpace===Ji?null:he.getPrimaries(C.colorSpace),kt=C.colorSpace===Ji||ut===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let j=v(C.image,!1,r.maxTextureSize);j=Xt(C,j);let Mt=s.convert(C.format,C.colorSpace),Lt=s.convert(C.type),F=d(C.internalFormat,Mt,Lt,C.normalized,C.colorSpace,C.isVideoTexture);Ht(ct,C);let K,lt=C.mipmaps,mt=C.isVideoTexture!==!0,Tt=St.__version===void 0||it===!0,At=vt.dataReady,Kt=w(C,j);if(C.isDepthTexture)F=b(C.format===Ri,C.type),Tt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,F,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,Mt,Lt,null));else if(C.isDataTexture)if(lt.length>0){mt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,lt[0].width,lt[0].height);for(let ut=0,re=lt.length;ut<re;ut++)K=lt[ut],mt?At&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,K.width,K.height,Mt,Lt,K.data):e.texImage2D(i.TEXTURE_2D,ut,F,K.width,K.height,0,Mt,Lt,K.data);C.generateMipmaps=!1}else mt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,j.width,j.height),At&&st(C,j,Mt,Lt)):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,Mt,Lt,j.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){mt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,F,lt[0].width,lt[0].height,j.depth);for(let ut=0,re=lt.length;ut<re;ut++)if(K=lt[ut],C.format!==Je)if(Mt!==null)if(mt){if(At)if(C.layerUpdates.size>0){let kt=Qf(K.width,K.height,C.format,C.type);for(let Et of C.layerUpdates){let oe=K.data.subarray(Et*kt/K.data.BYTES_PER_ELEMENT,(Et+1)*kt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Et,K.width,K.height,1,Mt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,K.width,K.height,j.depth,Mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,F,K.width,K.height,j.depth,0,K.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,K.width,K.height,j.depth,Mt,Lt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,F,K.width,K.height,j.depth,0,Mt,Lt,K.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{mt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,lt[0].width,lt[0].height);for(let ut=0,re=lt.length;ut<re;ut++)K=lt[ut],C.format!==Je?Mt!==null?mt?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,K.width,K.height,Mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,F,K.width,K.height,0,K.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?At&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,K.width,K.height,Mt,Lt,K.data):e.texImage2D(i.TEXTURE_2D,ut,F,K.width,K.height,0,Mt,Lt,K.data)}else if(C.isDataArrayTexture)if(mt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,F,j.width,j.height,j.depth),At)if(C.layerUpdates.size>0){let ut=Qf(j.width,j.height,C.format,C.type);for(let re of C.layerUpdates){let kt=j.data.subarray(re*ut/j.data.BYTES_PER_ELEMENT,(re+1)*ut/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,j.width,j.height,1,Mt,Lt,kt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Mt,Lt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,j.width,j.height,j.depth,0,Mt,Lt,j.data);else if(C.isData3DTexture)mt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Kt,F,j.width,j.height,j.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Mt,Lt,j.data)):e.texImage3D(i.TEXTURE_3D,0,F,j.width,j.height,j.depth,0,Mt,Lt,j.data);else if(C.isFramebufferTexture){if(Tt)if(mt)e.texStorage2D(i.TEXTURE_2D,Kt,F,j.width,j.height);else{let ut=j.width,re=j.height;for(let kt=0;kt<Kt;kt++)e.texImage2D(i.TEXTURE_2D,kt,F,ut,re,0,Mt,Lt,null),ut>>=1,re>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ut){ut.appendChild(j),h.add(C),ut.onpaint=oe=>{let Xe=oe.changedElements;for(let ei of h)Xe.includes(ei.image)&&(ei.needsUpdate=!0)},ut.requestPaint();return}let re;try{re=ut.getElementImageDefaultSize(j)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ut.requestPaint();return}let kt=Math.ceil(re.width),Et=Math.ceil(re.height);if(kt===0||Et===0)return;(Tt||N.__width!==kt||N.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=kt,N.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:kt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(mt&&Tt){let ut=$t(lt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,F,ut.width,ut.height)}for(let ut=0,re=lt.length;ut<re;ut++)K=lt[ut],mt?At&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt,Lt,K):e.texImage2D(i.TEXTURE_2D,ut,F,Mt,Lt,K);C.generateMipmaps=!1}else if(mt){if(Tt){let ut=$t(j);e.texStorage2D(i.TEXTURE_2D,Kt,F,ut.width,ut.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Lt,j)}else e.texImage2D(i.TEXTURE_2D,0,F,Mt,Lt,j);m(C)&&C.mipmapsAutoUpdate===!0&&f(ct),St.__version=vt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function ht(N,C,W){if(C.image.length!==6)return;let ct=Dt(N,C),it=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let vt=n.get(it);if(it.version!==vt.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);let St=he.getPrimaries(he.workingColorSpace),Q=C.colorSpace===Ji?null:he.getPrimaries(C.colorSpace),j=C.colorSpace===Ji||St===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Mt=C.isCompressedTexture||C.image[0].isCompressedTexture,Lt=C.image[0]&&C.image[0].isDataTexture,F=[];for(let Et=0;Et<6;Et++)!Mt&&!Lt?F[Et]=v(C.image[Et],!0,r.maxCubemapSize):F[Et]=Lt?C.image[Et].image:C.image[Et],F[Et]=Xt(C,F[Et]);let K=F[0],lt=s.convert(C.format,C.colorSpace),mt=s.convert(C.type),Tt=d(C.internalFormat,lt,mt,C.normalized,C.colorSpace),At=C.isVideoTexture!==!0,Kt=vt.__version===void 0||ct===!0,ut=it.dataReady,re=w(C,K);Ht(i.TEXTURE_CUBE_MAP,C);let kt;if(C.isDepthTexture){if(Tt=b(C.format===Ri,C.type),Kt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,K.width,K.height,0,lt,mt,null)}else if(Mt){At&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Tt,K.width,K.height);for(let Et=0;Et<6;Et++){kt=F[Et].mipmaps;for(let oe=0;oe<kt.length;oe++){let Xe=kt[oe];C.format!==Je?lt!==null?At?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,oe,0,0,Xe.width,Xe.height,lt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,oe,Tt,Xe.width,Xe.height,0,Xe.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,oe,0,0,Xe.width,Xe.height,lt,mt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,oe,Tt,Xe.width,Xe.height,0,lt,mt,Xe.data)}}}else{if(kt=C.mipmaps,At&&Kt){kt.length>0&&re++;let Et=$t(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Tt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Lt){At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,F[Et].width,F[Et].height,lt,mt,F[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,F[Et].width,F[Et].height,0,lt,mt,F[Et].data);for(let oe=0;oe<kt.length;oe++){let ei=kt[oe].image[Et].image;At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,oe+1,0,0,ei.width,ei.height,lt,mt,ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,oe+1,Tt,ei.width,ei.height,0,lt,mt,ei.data)}}else{At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,lt,mt,F[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,lt,mt,F[Et]);for(let oe=0;oe<kt.length;oe++){let Xe=kt[oe];At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,oe+1,0,0,lt,mt,Xe.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,oe+1,Tt,lt,mt,Xe.image[Et])}}}m(C)&&C.mipmapsAutoUpdate===!0&&f(i.TEXTURE_CUBE_MAP),vt.__version=it.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function xt(N,C,W,ct,it,vt){let St=s.convert(W.format,W.colorSpace),Q=s.convert(W.type),j=d(W.internalFormat,St,Q,W.normalized,W.colorSpace),Mt=n.get(C),Lt=n.get(W);if(Lt.__renderTarget=C,!Mt.__hasExternalTextures){let F=Math.max(1,C.width>>vt),K=Math.max(1,C.height>>vt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,vt,j,F,K,C.depth,0,St,Q,null):e.texImage2D(it,vt,j,F,K,0,St,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,it,Lt.__webglTexture,0,qt(C)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,it,Lt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(N,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let ct=C.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,vt=b(C.stencilBuffer,it),St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(C),vt,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(C),vt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,vt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,N)}else{let ct=C.textures;for(let it=0;it<ct.length;it++){let vt=ct[it],St=s.convert(vt.format,vt.colorSpace),Q=s.convert(vt.type),j=d(vt.internalFormat,St,Q,vt.normalized,vt.colorSpace);at(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(C),j,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(C),j,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,j,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(N,C,W){let ct=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(C.depthTexture);it.__renderTarget=C;let vt=ct?C.depthTexture.image[0]:C.depthTexture.image;(!it.__webglTexture||vt.width!==C.width||vt.height!==C.height)&&(vt.width=C.width,vt.height=C.height,C.depthTexture.needsUpdate=!0),ct?ot(C.depthTexture,0):tt(C.depthTexture,0);let St=it.__webglTexture,Q=qt(C),j=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Mt=C.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===wi)at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,j,St,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,j,St,0);else if(C.depthTexture.format===Ri)at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,j,St,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,j,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(N){let C=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let ct=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ct){let it=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),C.__depthDisposeCallback=it}C.__boundDepthTexture=ct}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)yt(C.__webglFramebuffer[ct],N,ct);else N.texture.mipmaps.length>0?yt(C.__webglFramebuffer[0],N,0):yt(C.__webglFramebuffer,N,0);else if(W){C.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ct]),C.__webglDepthbuffer[ct]===void 0)C.__webglDepthbuffer[ct]=i.createRenderbuffer(),Ct(C.__webglDepthbuffer[ct],N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,vt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ct(C.__webglDepthbuffer,N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(N,C,W){let ct=n.get(N);C!==void 0&&xt(ct.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Nt(N)}function Gt(N){let C=N.texture,W=n.get(N),ct=n.get(C);N.addEventListener("dispose",E),A(N);let it=N.textures,vt=N.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=C.version,o.memory.textures++),vt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<C.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(C.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<C.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(St)for(let Q=0,j=it.length;Q<j;Q++){let Mt=n.get(it[Q]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&at(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let j=it[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let Mt=s.convert(j.format,j.colorSpace),Lt=s.convert(j.type),F=d(j.internalFormat,Mt,Lt,j.normalized,j.colorSpace,N.isXRRenderTarget===!0),K=qt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,F,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(W.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,C);for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)xt(W.__webglFramebuffer[Q][j],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else xt(W.__webglFramebuffer[Q],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(C)?f(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(St){for(let Q=0,j=it.length;Q<j;Q++){let Mt=it[Q],Lt=n.get(Mt),F=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Lt.__webglTexture),Ht(F,Mt),xt(W.__webglFramebuffer,N,Mt,i.COLOR_ATTACHMENT0+Q,F,0),m(Mt)&&f(F)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ct.__webglTexture),Ht(Q,C),C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)xt(W.__webglFramebuffer[j],N,C,i.COLOR_ATTACHMENT0,Q,j);else xt(W.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,Q,0);m(C)?f(Q):C.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Nt(N)}function z(N){let C=N.textures;for(let W=0,ct=C.length;W<ct;W++){let it=C[W];if(m(it)&&it.mipmapsAutoUpdate===!0){let vt=M(N),St=n.get(it).__webglTexture;e.bindTexture(vt,St),f(vt),e.unbindTexture()}}}let ne=[];function Bt(N){if(N.samples>0){if(at(N)===!1){let C=N.textures,W=N.width,ct=N.height,it=i.COLOR_BUFFER_BIT,vt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(N),Q=C.length>1;if(Q)for(let Mt=0;Mt<C.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<C.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Lt=n.get(C[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,W,ct,0,0,W,ct,it,i.NEAREST),c===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ne.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Mt=0;Mt<C.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Lt=n.get(C[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function qt(N){return Math.min(r.maxSamples,N.samples)}function at(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function jt(N){let C=o.render.frame;u.get(N)!==C&&(u.set(N,C),N.update())}function Xt(N,C){let W=N.colorSpace,ct=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Go&&W!==Ji&&(he.getTransfer(W)===Te?(ct!==Je||it!==rn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),C}function $t(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=gt,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=rt,this.setTexture2D=tt,this.setTexture2DArray=dt,this.setTexture3D=pt,this.setTextureCube=ot,this.rebindTextures=zt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=at,this.dispose=B}function fw(i,t){function e(n,r=Ji){let s,o=he.getTransfer(r);if(n===rn)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zs)return i.BYTE;if(n===Sa)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Zi)return i.INT;if(n===Ke)return i.UNSIGNED_INT;if(n===Ne)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===zf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===Je)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===Js)return i.RED;if(n===Yr)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===mr)return i.RG_INTEGER;if(n===gr)return i.RGBA_INTEGER;if(n===ba||n===wa||n===Ta||n===Aa)if(o===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Ol||n===zl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ul)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===kl||n===Gl||n===Hl||n===Wl||n===Ea||n===Xl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vl||n===kl)return o===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return s.COMPRESSED_R11_EAC;if(n===Wl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return s.COMPRESSED_RG11_EAC;if(n===Xl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tu||n===eu||n===nu||n===iu||n===ru||n===su)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ql)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tu)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eu)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nu)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===iu)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ru)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ou||n===au||n===cu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ou)return o===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===au)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===uu||n===Ra||n===hu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===lu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pw=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ei({vertexShader:dw,fragmentShader:pw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends Ti{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,g=null,x=null,S=typeof XRWebGLBinding<"u",_=new cd,y={},v=e.getContextAttributes(),m=null,f=null,M=[],d=[],b=new et,w=null,A=null,T=new fn;T.viewport=new ue;let R=new fn;R.viewport=new ue;let E=[T,R],I=new Pl,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let tt=M[H];return tt===void 0&&(tt=new Ps,M[H]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(H){let tt=M[H];return tt===void 0&&(tt=new Ps,M[H]=tt),tt.getGripSpace()},this.getHand=function(H){let tt=M[H];return tt===void 0&&(tt=new Ps,M[H]=tt),tt.getHandSpace()};function O(H){let tt=d.indexOf(H.inputSource);if(tt===-1)return;let dt=M[tt];dt!==void 0&&(dt.update(H.inputSource,H.frame,l||o),dt.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let H=0;H<M.length;H++){let tt=d[H];tt!==null&&(d[H]=null,M[H].disconnect(tt))}L=null,B=null,_.reset();for(let H in y)delete y[H];if(t.setRenderTarget(m),g=null,p=null,h=null,r=null,f=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),A!==null){let H=A.camera;H.fov=A.fov,H.zoom=A.zoom,H.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,pt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=v.stencil?Ri:wi,pt=v.stencil?qr:Ke);let ft={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};h=this.getBinding(),p=h.createProjectionLayer(ft),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),f=new Ln(p.textureWidth,p.textureHeight,{format:Je,type:rn,depthTexture:new Xi(p.textureWidth,p.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),f=new Ln(g.framebufferWidth,g.framebufferHeight,{format:Je,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),gt.setContext(r),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(H){for(let tt=0;tt<H.removed.length;tt++){let dt=H.removed[tt],pt=d.indexOf(dt);pt>=0&&(d[pt]=null,M[pt].disconnect(dt))}for(let tt=0;tt<H.added.length;tt++){let dt=H.added[tt],pt=d.indexOf(dt);if(pt===-1){for(let ft=0;ft<M.length;ft++)if(ft>=d.length){d.push(dt),pt=ft;break}else if(d[ft]===null){d[ft]=dt,pt=ft;break}if(pt===-1)break}let ot=M[pt];ot&&ot.connect(dt)}}function k(H,tt){tt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(tt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let tt=H.near,dt=H.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(dt=_.depthFar)),I.near=R.near=T.near=tt,I.far=R.far=T.far=dt,(L!==I.near||B!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,B=I.far),I.layers.mask=H.layers.mask|6,T.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let pt=H.parent,ot=I.cameras;k(I,pt);for(let ft=0;ft<ot.length;ft++)k(ot[ft],pt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&H.isPerspectiveCamera&&(A={camera:H,fov:H.fov,zoom:H.zoom}),Z(H,I,pt)};function Z(H,tt,dt){dt===null?H.matrix.copy(tt.matrixWorld):(H.matrix.copy(dt.matrixWorld),H.matrix.invert(),H.matrix.multiply(tt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ol*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(H){c=H,p!==null&&(p.fixedFoveation=H),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(I)},this.getCameraTexture=function(H){return y[H]};let $=null;function rt(H,tt){if(u=tt.getViewerPose(l||o),x=tt,u!==null){let dt=u.views;g!==null&&(t.setRenderTargetFramebuffer(f,g.framebuffer),t.setRenderTarget(f));let pt=!1;dt.length!==I.cameras.length&&(I.cameras.length=0,pt=!0);for(let _t=0;_t<dt.length;_t++){let Ht=dt[_t],Dt=null;if(g!==null)Dt=g.getViewport(Ht);else{let st=h.getViewSubImage(p,Ht);Dt=st.viewport,_t===0&&(t.setRenderTargetTextures(f,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(f))}let Y=E[_t];Y===void 0&&(Y=new fn,Y.layers.enable(_t),Y.viewport=new ue,E[_t]=Y),Y.matrix.fromArray(Ht.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Ht.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),_t===0&&(I.matrix.copy(Y.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),pt===!0&&I.cameras.push(Y)}let ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let _t=h.getDepthInformation(dt[0]);_t&&_t.isValid&&_t.texture&&_.init(_t,r.renderState)}if(ot&&ot.includes("camera-access")&&S){t.state.unbindTexture(),h=n.getBinding();for(let _t=0;_t<dt.length;_t++){let Ht=dt[_t].camera;if(Ht){let Dt=y[Ht];Dt||(Dt=new Qo,y[Ht]=Dt);let Y=h.getCameraImage(Ht);Dt.sourceTexture=Y}}}}for(let dt=0;dt<M.length;dt++){let pt=d[dt],ot=M[dt];pt!==null&&ot!==void 0&&ot.update(pt,tt,l||o)}$&&$(H,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),x=null}let gt=new r0;gt.setAnimationLoop(rt),this.setAnimationLoop=function(H){$=H},this.dispose=function(){}}},mw=new Pt,p0=new Jt;p0.set(-1,0,0,0,1,0,0,0,1);function gw(i,t){function e(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function n(_,y){y.color.getRGB(_.fogColor.value,Jf(i)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function r(_,y,v,m,f){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(_,y):y.isMeshLambertMaterial?(s(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(_,y),h(_,y)):y.isMeshPhongMaterial?(s(_,y),u(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(_,y),p(_,y),y.isMeshPhysicalMaterial&&g(_,y,f)):y.isMeshMatcapMaterial?(s(_,y),x(_,y)):y.isMeshDepthMaterial?s(_,y):y.isMeshDistanceMaterial?(s(_,y),S(_,y)):y.isMeshNormalMaterial?s(_,y):y.isLineBasicMaterial?(o(_,y),y.isLineDashedMaterial&&a(_,y)):y.isPointsMaterial?c(_,y,v,m):y.isSpriteMaterial?l(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,e(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,e(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===ke&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,e(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===ke&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,e(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,e(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);let v=t.get(y),m=v.envMap,f=v.envMapRotation;m&&(_.envMap.value=m,_.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(f)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(p0),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,_.aoMapTransform))}function o(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,e(y.map,_.mapTransform))}function a(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function c(_,y,v,m){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*v,_.scale.value=m*.5,y.map&&(_.map.value=y.map,e(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function l(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,e(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function u(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function h(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function p(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function g(_,y,v){_.ior.value=y.ior,y.diffuseRoughness>0&&(_.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ke&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.retroreflectivity>0&&(_.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,y){y.matcap&&(_.matcap.value=y.matcap)}function S(_,y){let v=t.get(y).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function xw(i,t,e,n){let r={},s={};function o(v,m){let f=m.program;n.uniformBlockBinding(v,f,r[v.id])}function a(v,m){let f=r[v.id];f===void 0&&(x(v),f=c(v),r[v.id]=f,v.addEventListener("dispose",_));let M=m.program;n.updateUBOMapping(v,M);let d=t.render.frame;s[v.id]!==d&&(l(v),s[v.id]=d)}function c(v){let m=i.createBuffer(),f=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,f,M),i.bindBuffer(i.UNIFORM_BUFFER,null),m}function l(v){let m=r[v.id],f=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let d=0,b=f.length;d<b;d++){let w=f[d];if(Array.isArray(w))for(let A=0,T=w.length;A<T;A++)u(w[A],d,A,M);else u(w,d,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,m,f,M){if(p(v,m,f,M)===!0){let d=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let A=0;A<b.length;A++){let T=b[A],R=S(T,!0);h(T,v.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,d,v.__data)}}function h(v,m,f){typeof v=="number"||typeof v=="boolean"?m[f]=v:v.isMatrix3?(m[f]=v.elements[0],m[f+1]=v.elements[1],m[f+2]=v.elements[2],m[f+3]=0,m[f+4]=v.elements[3],m[f+5]=v.elements[4],m[f+6]=v.elements[5],m[f+7]=0,m[f+8]=v.elements[6],m[f+9]=v.elements[7],m[f+10]=v.elements[8],m[f+11]=0):ArrayBuffer.isView(v)?m.set(v.subarray(0,m.length-f),f):v.toArray(m,f)}function p(v,m,f,M){let d=v.value,b=m+"_"+f;if(Array.isArray(d)){M[b]===void 0&&(M[b]=[]);let w=M[b],A=!1;for(let T=0;T<d.length;T++)g(d[T],w,T)===!0&&(A=!0);return A}return g(d,M,b)}function g(v,m,f){if(m[f]===void 0)return typeof v=="number"||typeof v=="boolean"?m[f]=v:ArrayBuffer.isView(v)?m[f]=v.slice():m[f]=v.clone(),!0;{let M=m[f];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return m[f]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function x(v){let m=v.uniforms,f=0,M=16;for(let b=0,w=m.length;b<w;b++){let A=Array.isArray(m[b])?m[b]:[m[b]];for(let T=0,R=A.length;T<R;T++){let E=A[T],I=Array.isArray(E.value)?E.value:[E.value],L=Array.isArray(m[b])||Array.isArray(E.value),B=f;for(let U=0,G=I.length;U<G;U++){let k=I[U],Z=S(k,L),$=f%M,rt=$%Z.boundary,gt=$+rt;f+=rt,gt!==0&&M-gt<Z.storage&&(f+=M-gt),U===0&&(B=f),f+=Z.storage}let O=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new O((f-B)/Float32Array.BYTES_PER_ELEMENT),E.__offset=B}}let d=f%M;return d>0&&(f+=M-d),v.__size=f,v.__cache={},this}function S(v,m){let f={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(f.boundary=4,f.storage=4):v.isVector2?(f.boundary=8,f.storage=8):v.isVector3||v.isColor?(f.boundary=16,f.storage=12):v.isVector4?(f.boundary=16,f.storage=16):v.isMatrix3?(f.boundary=16,f.storage=48):v.isMatrix4?(f.boundary=16,f.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(f.boundary=16,f.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),m===!0&&(f.boundary=16,f.storage=Math.ceil(f.storage/16)*16),f}function _(v){let m=v.target;m.removeEventListener("dispose",_),i.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function y(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:y}}var _w=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function yw(){return Ci===null&&(Ci=new Dn(_w,16,16,Ii,ai),Ci.name="DFG_LUT",Ci.minFilter=yn,Ci.magFilter=yn,Ci.wrapS=Si,Ci.wrapT=Si,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var xu=class{constructor(t={}){let{canvas:e=Tg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:g=rn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=g,_=new Set([gr,mr,Yr]),y=new Set([rn,Ke,pr,qr,Nl,Bl]),v=new Uint32Array(4),m=new Int32Array(4),f={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,d=null,b=[],w=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,E=null,I=null,L=null,B=null;this._outputColorSpace=_n;let O=0,U=0,G=null,k=-1,Z=null,$=new ue,rt=new ue,gt=null,H=new te(0),tt=0,dt=e.width,pt=e.height,ot=1,ft=null,Ot=null,_t=new ue(0,0,dt,pt),Ht=new ue(0,0,dt,pt),Dt=!1,Y=new Wi,st=new Yo,nt=!1,ht=!1,xt=new Pt,Ct=new D,yt=new ue,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Gt(){return G===null?ot:1}let z=n;function ne(P,V){return e.getContext(P,V)}let Bt,qt,at,jt,Xt,$t,N,C,W,ct,it,vt,St,Q,j,Mt,Lt,F,K,lt,mt,Tt,At;try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),z===null){let V="webgl2";if(z=ne(V,P),z===null)throw ne(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(P){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Yt("WebGLRenderer: "+P.message),P}function Kt(){Bt=new Cb(z),Bt.init(),mt=new fw(z,Bt),qt=new yb(z,Bt,t,mt),at=new uw(z,Bt),qt.reversedDepthBuffer&&p&&at.buffers.depth.setReversed(!0),I=z.createFramebuffer(),L=z.createFramebuffer(),B=z.createFramebuffer(),jt=new Lb(z),Xt=new $1,$t=new hw(z,Bt,at,Xt,qt,mt,jt),N=new Ib(T),C=new Dv(z),Tt=new xb(z,C),W=new Pb(z,C,jt,Tt),ct=new Bb(z,W,C,Tt,jt),F=new Nb(z,qt,$t),j=new vb(Xt),it=new J1(T,N,Bt,qt,Tt,j),vt=new gw(T,Xt),St=new Q1,Q=new rw(Bt),Lt=new gb(T,N,at,ct,x,c),Mt=new lw(T,ct,qt),At=new xw(z,jt,qt,at),K=new _b(z,Bt,jt),lt=new Db(z,Bt,jt),jt.programs=it.programs,T.capabilities=qt,T.extensions=Bt,T.properties=Xt,T.renderLists=St,T.shadowMap=Mt,T.state=at,T.info=jt}S!==rn&&(A=new Fb(S,e.width,e.height,a,r,s));let ut=new ld(T,z);this.xr=ut,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=Bt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Bt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(P){P===void 0||P===ot||(ot=P,this.setSize(dt,pt,!1))},this.getSize=function(P){return P.set(dt,pt)},this.setSize=function(P,V,J=!0){if(ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=P,pt=V,e.width=Math.floor(P*ot),e.height=Math.floor(V*ot),J===!0&&(e.style.width=P+"px",e.style.height=V+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(dt*ot,pt*ot).floor()},this.setDrawingBufferSize=function(P,V,J){dt=P,pt=V,ot=J,e.width=Math.floor(P*J),e.height=Math.floor(V*J),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.setEffects=function(P){if(S===rn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let V=0;V<P.length;V++)if(P[V].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy($)},this.getViewport=function(P){return P.copy(_t)},this.setViewport=function(P,V,J,X){P.isVector4?_t.set(P.x,P.y,P.z,P.w):_t.set(P,V,J,X),at.viewport($.copy(_t).multiplyScalar(Gt()).round())},this.getScissor=function(P){return P.copy(Ht)},this.setScissor=function(P,V,J,X){P.isVector4?Ht.set(P.x,P.y,P.z,P.w):Ht.set(P,V,J,X),at.scissor(rt.copy(Ht).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){at.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){ft=P},this.setTransparentSort=function(P){Ot=P},this.getClearColor=function(P){return P.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,J=!0){let X=0;if(P){let q=!1;if(G!==null){let bt=G.texture.format;q=_.has(bt)}if(q){let bt=G.texture.type,Ut=y.has(bt),wt=Lt.getClearColor(),It=Lt.getClearAlpha(),Wt=wt.r,Qt=wt.g,de=wt.b;Ut?(v[0]=Wt,v[1]=Qt,v[2]=de,v[3]=It,z.clearBufferuiv(z.COLOR,0,v)):(m[0]=Wt,m[1]=Qt,m[2]=de,m[3]=It,z.clearBufferiv(z.COLOR,0,m))}else X|=z.COLOR_BUFFER_BIT}V&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),E=P},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),A!==null&&A.dispose(),Lt.dispose(),St.dispose(),Q.dispose(),$t.dispose(),Xt.dispose(),N.dispose(),ct.dispose(),W.dispose(),Tt.dispose(),At.dispose(),it.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Gp),ut.removeEventListener("sessionend",Hp),Er.stop()};function re(P){P.preventDefault(),qf("WebGLRenderer: Context Lost."),R=!0}function kt(){qf("WebGLRenderer: Context Restored."),R=!1;let P=jt.autoReset,V=Mt.enabled,J=Mt.autoUpdate,X=Mt.needsUpdate,q=Mt.type;Kt(),jt.autoReset=P,Mt.enabled=V,Mt.autoUpdate=J,Mt.needsUpdate=X,Mt.type=q}function Et(P){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function oe(P){let V=P.target;V.removeEventListener("dispose",oe),Xe(V)}function Xe(P){ei(P),Xt.remove(P)}function ei(P){let V=Xt.get(P).programs;V!==void 0&&(V.forEach(function(J){it.releaseProgram(J)}),(P.isShaderMaterial||P.isNodeMaterial)&&it.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,J,X,q,bt){V===null&&(V=Nt);let Ut=q.isMesh&&q.matrixWorld.determinantAffine()<0,wt=j_(P,V,J,X,q);at.setMaterial(X,Ut);let It=J.index,Wt=1;if(X.wireframe===!0){if(It=W.getWireframeAttribute(J),It===void 0)return;Wt=2}let Qt=J.drawRange,de=J.attributes.position,Vt=Qt.start*Wt,le=(Qt.start+Qt.count)*Wt;bt!==null&&(Vt=Math.max(Vt,bt.start*Wt),le=Math.min(le,(bt.start+bt.count)*Wt)),It!==null?(Vt=Math.max(Vt,0),le=Math.min(le,It.count)):de!=null&&(Vt=Math.max(Vt,0),le=Math.min(le,de.count));let Fe=le-Vt;if(Fe<0||Fe===1/0)return;Tt.setup(q,X,wt,J,It);let Ie,Re=K;if(It!==null&&(Ie=C.get(It),Re=lt,Re.setIndex(Ie)),q.isMesh)X.wireframe===!0?(at.setLineWidth(X.wireframeLinewidth*Gt()),Re.setMode(z.LINES)):Re.setMode(z.TRIANGLES);else if(q.isLine){let an=X.linewidth;an===void 0&&(an=1),at.setLineWidth(an*Gt()),q.isLineSegments?Re.setMode(z.LINES):q.isLineLoop?Re.setMode(z.LINE_LOOP):Re.setMode(z.LINE_STRIP)}else q.isPoints?Re.setMode(z.POINTS):q.isSprite&&Re.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let an=q._multiDrawStarts,Ft=q._multiDrawCounts,xn=q._multiDrawCount,Me=It?C.get(It).bytesPerElement:1,Rr=Xt.get(X).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)Rr.setValue(z,"_gl_DrawID",cn),Re.render(an[cn]/Me,Ft[cn])}else if(q.isInstancedMesh)Re.renderInstances(Vt,Fe,q.count);else if(J.isInstancedBufferGeometry){let an=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ft=Math.min(J.instanceCount,an);Re.renderInstances(Vt,Fe,Ft)}else Re.render(Vt,Fe)};function kp(P,V,J,X){E!==null&&P.isNodeMaterial&&E.setObject(X,P),nt===!0&&j.setState(P,J,!1),P.transparent===!0&&P.side===Ge&&P.forceSinglePass===!1?(P.side=ke,P.needsUpdate=!0,Co(P,V,X),P.side=Fn,P.needsUpdate=!0,Co(P,V,X),P.side=Ge):Co(P,V,X)}this.compile=function(P,V,J=null){J===null&&(J=P),E!==null&&E.renderStart(P,V,J),d=Q.get(J),d.init(V),w.push(d),J.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),P!==J&&P.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights(),E!==null&&E.updateLights(d.state.lightsArray),ht=this.localClippingEnabled,nt=j.init(this.clippingPlanes,ht),nt===!0&&j.setGlobalState(this.clippingPlanes,V),E!==null&&Mt.render(d.state.shadowsArray,J,V);let X=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){let wt=bt[Ut];kp(wt,J,V,q),X.add(wt)}else kp(bt,J,V,q),X.add(bt)}),d=w.pop(),E!==null&&E.renderEnd(),X},this.compileAsync=function(P,V,J=null){let X=this.compile(P,V,J);return new Promise(q=>{function bt(){if(X.forEach(function(Ut){let It=Xt.get(Ut).currentProgram;(It===void 0||It.isReady())&&X.delete(Ut)}),X.size===0){q(P);return}setTimeout(bt,10)}Bt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Rh=null;function K_(P){Rh&&Rh(P)}function Gp(){Er.stop()}function Hp(){Er.start()}let Er=new r0;Er.setAnimationLoop(K_),typeof self<"u"&&Er.setContext(self),this.setAnimationLoop=function(P){Rh=P,ut.setAnimationLoop(P),P===null?Er.stop():Er.start()},ut.addEventListener("sessionstart",Gp),ut.addEventListener("sessionend",Hp),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;E!==null&&E.renderStart(P,V);let J=ut.enabled===!0&&ut.isPresenting===!0,X=A!==null&&(G===null||J)&&A.begin(T,G);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,V,G),d=Q.get(P,w.length),d.init(V),d.state.textureUnits=$t.getTextureUnits(),w.push(d),xt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?st.setFromArrayCamera(V):Y.setFromProjectionMatrix(xt,qn,V.reversedDepth),ht=this.localClippingEnabled,nt=j.init(this.clippingPlanes,ht),M=St.get(P,b.length),M.init(),b.push(M),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ut=T.xr.getDepthSensingMesh();Ut!==null&&Ih(Ut,V,-1/0,T.sortObjects)}Ih(P,V,0,T.sortObjects),M.finish(),E!==null&&E.updateLights(d.state.lightsArray),T.sortObjects===!0&&M.sort(ft,Ot),zt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,zt&&Lt.addToRenderList(M,P),this.info.autoReset===!0&&this.info.reset(),nt===!0&&j.beginShadows();let q=d.state.shadowsArray;if(Mt.render(q,P,V),nt===!0&&j.endShadows(),(X&&A.hasRenderPass())===!1){let Ut=M.opaque,wt=M.transmissive;if(d.setupLights(),V.isArrayCamera){let It=V.cameras;if(wt.length>0)for(let Wt=0,Qt=It.length;Wt<Qt;Wt++){let de=It[Wt];Xp(Ut,wt,P,de)}zt&&Lt.render(P);for(let Wt=0,Qt=It.length;Wt<Qt;Wt++){let de=It[Wt];Wp(M,P,de,de.viewport)}}else wt.length>0&&Xp(Ut,wt,P,V),zt&&Lt.render(P),Wp(M,P,V)}G!==null&&U===0&&($t.updateMultisampleRenderTarget(G),$t.updateRenderTargetMipmap(G)),X&&A.end(T),P.isScene===!0&&P.onAfterRender(T,P,V),Tt.resetDefaultState(),k=-1,Z=null,w.pop(),w.length>0?(d=w[w.length-1],$t.setTextureUnits(d.state.textureUnits),nt===!0&&j.setGlobalState(T.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,E!==null&&E.renderEnd()};function Ih(P,V,J,X){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){let Ut=V.isArrayCamera?st:Y;if(!P.frustumCulled||P.intersectsFrustum(Ut)){X&&yt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(xt);let wt=ct.update(P),It=P.material;It.visible&&M.push(P,wt,It,J,yt.z,null,V)}}else if(P.isMesh||P.isLine||P.isPoints){let Ut=V.isArrayCamera?st:Y;if(!P.frustumCulled||P.intersectsFrustum(Ut)){let wt=ct.update(P),It=P.material;if(X&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),yt.copy(P.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),yt.copy(wt.boundingSphere.center)),yt.applyMatrix4(P.matrixWorld).applyMatrix4(xt)),Array.isArray(It)){let Wt=wt.groups;for(let Qt=0,de=Wt.length;Qt<de;Qt++){let Vt=Wt[Qt],le=It[Vt.materialIndex];le&&le.visible&&M.push(P,wt,le,J,yt.z,Vt,V)}}else It.visible&&M.push(P,wt,It,J,yt.z,null,V)}}}let bt=P.children;for(let Ut=0,wt=bt.length;Ut<wt;Ut++)Ih(bt[Ut],V,J,X)}function Wp(P,V,J,X){let{opaque:q,transmissive:bt,transparent:Ut}=P;d.setupLightsView(J),nt===!0&&j.setGlobalState(T.clippingPlanes,J),X&&at.viewport($.copy(X)),q.length>0&&hc(q,V,J),bt.length>0&&hc(bt,V,J),Ut.length>0&&hc(Ut,V,J),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Xp(P,V,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(d.state.transmissionRenderTarget[X.id]===void 0){let Vt=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");d.state.transmissionRenderTarget[X.id]=new Ln(1,1,{generateMipmaps:!0,type:Vt?ai:rn,minFilter:Xr,samples:Math.max(4,qt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let bt=d.state.transmissionRenderTarget[X.id],Ut=X.viewport||$;bt.setSize(Ut.z*T.transmissionResolutionScale,Ut.w*T.transmissionResolutionScale);let wt=T.getRenderTarget(),It=T.getActiveCubeFace(),Wt=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(H),tt=T.getClearAlpha(),tt<1&&T.setClearColor(16777215,.5),T.clear(),zt&&Lt.render(J);let Qt=T.toneMapping;T.toneMapping=Jn;let de=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),nt===!0&&j.setGlobalState(T.clippingPlanes,X),hc(P,J,X),$t.updateMultisampleRenderTarget(bt),$t.updateRenderTargetMipmap(bt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let le=0,Fe=V.length;le<Fe;le++){let Ie=V[le],{object:Re,geometry:an,material:Ft,group:xn}=Ie;if(Ft.side===Ge&&Re.layers.test(X.layers)){let Me=Ft.side;Ft.side=ke,Ft.needsUpdate=!0,qp(Re,J,X,an,Ft,xn),Ft.side=Me,Ft.needsUpdate=!0,Vt=!0}}Vt===!0&&($t.updateMultisampleRenderTarget(bt),$t.updateRenderTargetMipmap(bt))}T.setRenderTarget(wt,It,Wt),T.setClearColor(H,tt),de!==void 0&&(X.viewport=de),T.toneMapping=Qt}function hc(P,V,J){let X=V.isScene===!0?V.overrideMaterial:null;for(let q=0,bt=P.length;q<bt;q++){let Ut=P[q],{object:wt,geometry:It,group:Wt}=Ut,Qt=Ut.material;Qt.allowOverride===!0&&X!==null&&(Qt=X),wt.layers.test(J.layers)&&qp(wt,V,J,It,Qt,Wt)}}function qp(P,V,J,X,q,bt){E!==null&&q.isNodeMaterial&&E.setObject(P,q),P.onBeforeRender(T,V,J,X,q,bt),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(T,V,J,X,P,bt),q.transparent===!0&&q.side===Ge&&q.forceSinglePass===!1?(q.side=ke,q.needsUpdate=!0,T.renderBufferDirect(J,V,X,q,P,bt),q.side=Fn,q.needsUpdate=!0,T.renderBufferDirect(J,V,X,q,P,bt),q.side=Ge):T.renderBufferDirect(J,V,X,q,P,bt),P.onAfterRender(T,V,J,X,q,bt)}function Yp(P){let V=0;for(let J of P)J.texture!==null&&V++;return V}function Co(P,V,J){V.isScene!==!0&&(V=Nt);let X=Xt.get(P),q=d.state.lights,bt=d.state.shadowsArray,Ut=q.state.version,wt=it.getParameters(P,q.state,bt,V,J,d.state.lightProbeGridArray),It=it.getProgramCacheKey(wt),Wt=X.programs;X.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?V.environment:null,X.fog=V.fog;let Qt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;X.envMap=N.get(P.envMap||X.environment,Qt),X.envMapRotation=X.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",oe),Wt=new Map,X.programs=Wt,X.programVariants=new Map);let de=Wt.get(It);if(de!==void 0){if(X.currentProgram===de&&X.lightsStateVersion===Ut)return Jp(P,wt),de}else wt.uniforms=it.getUniforms(P),E!==null&&P.isNodeMaterial&&E.build(P,J,wt),P.onBeforeCompile(wt,T),de=it.acquireProgram(wt,It),Wt.set(It,de),X.uniforms=wt.uniforms;let Vt=X.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Vt.clippingPlanes=j.uniform),Jp(P,wt),X.needsLights=ey(P),X.lightsStateVersion=Ut,X.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.sunLights.value=q.state.sun,Vt.sunLightShadows.value=q.state.sunShadow,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.sunShadowMatrix.value=q.state.sunShadowMatrix,Vt.sunShadowCascade.value=q.state.sunShadowCascade,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Yp(d.state.lightProbeGridArray),X.currentProgram=de,X.uniformsList=null,de}function Q_(P,V,J,X,q){let bt=Xt.get(P),Ut=bt.currentProgram.id+","+X+","+q,wt=bt.programVariants.get(Ut);return wt===void 0?(wt=Co(P,V,J),bt.programVariants.set(Ut,wt)):(bt.currentProgram=wt,bt.uniformsList=null,bt.outputColorSpace=X,bt.toneMapping=q),wt}function Zp(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=Ks.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Jp(P,V){let J=Xt.get(P);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function j_(P,V,J,X,q){V.isScene!==!0&&(V=Nt),$t.resetTextureUnits();let bt=V.fog,Ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?V.environment:null,wt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:he.workingColorSpace,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Wt=N.get(X.envMap||Ut,It),Qt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,de=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Vt=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,Fe=!!J.morphAttributes.color,Ie=Jn;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ie=T.toneMapping);let Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,an=Re!==void 0?Re.length:0,Ft=Xt.get(X),xn=d.state.lights;if(nt===!0&&(ht===!0||P!==Z)){let Ce=P===Z&&X.id===k;j.setState(X,P,Ce)}let Me=!1,Rr=!1;X.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==xn.state.version||q.isBatchedMesh&&Ft.batching===!1||!q.isBatchedMesh&&Ft.batching===!0||q.isBatchedMesh&&Ft.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ft.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ft.instancing===!1||!q.isInstancedMesh&&Ft.instancing===!0||q.isSkinnedMesh&&Ft.skinning===!1||!q.isSkinnedMesh&&Ft.skinning===!0||q.isInstancedMesh&&Ft.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ft.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ft.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ft.instancingMorph===!1&&q.morphTexture!==null||Ft.envMap!==Wt||X.fog===!0&&Ft.fog!==bt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==j.numPlanes||Ft.numIntersection!==j.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==de||Ft.morphTargets!==Vt||Ft.morphNormals!==le||Ft.morphColors!==Fe||Ft.morphTargetsCount!==an||Ft.numLightProbeGrids!==Yp(d.state.lightProbeGridArray)?Me=!0:(Ft.outputColorSpace!==wt||Ft.toneMapping!==Ie)&&(Rr=!0):(Me=!0,Ft.__version=X.version);let cn=Ft.currentProgram;(Me===!0||Rr===!0)&&(cn=Rr===!0?Q_(X,V,q,wt,Ie):Co(X,V,q),E&&X.isNodeMaterial&&E.onUpdateProgram(X,cn,Ft));let fc=!1,nr=!1,Ir=!1,ye=cn.getUniforms(),tn=Ft.uniforms;if(at.useProgram(cn.program)&&(fc=!0,nr=!0,Ir=!0),X.id!==k&&(k=X.id,nr=!0),fc||Z!==P){at.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",P.projectionMatrix),ye.setValue(z,"viewMatrix",P.matrixWorldInverse);let Ye=ye.map.cameraPosition;Ye!==void 0&&Ye.setValue(z,Ct.setFromMatrixPosition(P.matrixWorld)),qt.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ye.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),Z!==P&&(Z=P,nr=!0,Ir=!0)}if(Ft.needsLights&&(xn.state.sunShadowMap.length>0&&ye.setValue(z,"sunShadowMap",xn.state.sunShadowMap,$t),xn.state.directionalShadowMap.length>0&&ye.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,$t),xn.state.spotShadowMap.length>0&&ye.setValue(z,"spotShadowMap",xn.state.spotShadowMap,$t),xn.state.pointShadowMap.length>0&&ye.setValue(z,"pointShadowMap",xn.state.pointShadowMap,$t)),q.isSkinnedMesh){ye.setOptional(z,q,"bindMatrix"),ye.setOptional(z,q,"bindMatrixInverse");let Ce=q.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ye.setValue(z,"boneTexture",Ce.boneTexture,$t))}q.isBatchedMesh&&(ye.setOptional(z,q,"batchingTexture"),ye.setValue(z,"batchingTexture",q._matricesTexture,$t),ye.setOptional(z,q,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",q._indirectTexture,$t),ye.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",q._colorsTexture,$t));let ni=J.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&F.update(q,J,cn),(nr||Ft.receiveShadow!==q.receiveShadow)&&(Ft.receiveShadow=q.receiveShadow,ye.setValue(z,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&V.environment!==null&&(tn.envMapIntensity.value=V.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=yw()),nr){if(ye.setValue(z,"toneMappingExposure",T.toneMappingExposure),Ft.needsLights&&ty(tn,Ir),bt&&X.fog===!0&&vt.refreshFogUniforms(tn,bt),vt.refreshMaterialUniforms(tn,X,ot,pt,d.state.transmissionRenderTarget[P.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ce=f,Ye=0;for(let xi of d.state.lightProbeGridArray)xi.texture!==null&&(Ce.textures[Ye]=xi.texture,Ce.min[Ye]=xi.boundingBox.min,Ce.max[Ye]=xi.boundingBox.max,Ce.resolution[Ye]=xi.resolution,Ce.intensity[Ye]=xi.intensity,Ye++);for(let xi in Ce)Ce[xi].length=Ye;tn.probesSH.value=Ce.textures,tn.probesMin.value=Ce.min,tn.probesMax.value=Ce.max,tn.probesResolution.value=Ce.resolution,tn.probesIntensity.value=Ce.intensity}Ks.upload(z,Zp(Ft),tn,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ks.upload(z,Zp(Ft),tn,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ye.setValue(z,"center",q.center),ye.setValue(z,"modelViewMatrix",q.modelViewMatrix),ye.setValue(z,"normalMatrix",q.normalMatrix),ye.setValue(z,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ce=X.uniformsGroups;for(let Ye=0,xi=Ce.length;Ye<xi;Ye++){let Kp=Ce[Ye];At.update(Kp,cn),At.bind(Kp,cn)}}return cn}function ty(P,V){P.ambientLightColor.needsUpdate=V,P.sunLights.needsUpdate=V,P.sunLightShadows.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function ey(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,V,J){let X=Xt.get(P);X.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xt.get(P.texture).__webglTexture=V,Xt.get(P.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){let J=Xt.get(P);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,J=0){G=P,O=V,U=J;let X=null,q=!1,bt=!1;if(P){let wt=Xt.get(P);if(wt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(z.FRAMEBUFFER,wt.__webglFramebuffer),$.copy(P.viewport),rt.copy(P.scissor),gt=P.scissorTest,at.viewport($),at.scissor(rt),at.setScissorTest(gt),k=-1;return}else if(wt.__webglFramebuffer===void 0)$t.setupRenderTarget(P);else if(wt.__hasExternalTextures)$t.rebindTextures(P,Xt.get(P.texture).__webglTexture,Xt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Qt=P.depthTexture;if(wt.__boundDepthTexture!==Qt){if(Qt!==null&&Xt.has(Qt)&&(P.width!==Qt.image.width||P.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(P)}}let It=P.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(bt=!0);let Wt=Xt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?X=Wt[V][J]:X=Wt[V],q=!0):P.samples>0&&$t.useMultisampledRTT(P)===!1?X=Xt.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?X=Wt[J]:X=Wt,$.copy(P.viewport),rt.copy(P.scissor),gt=P.scissorTest}else $.copy(_t).multiplyScalar(ot).round(),rt.copy(Ht).multiplyScalar(ot).round(),gt=Dt;if(J!==0&&(X=I),at.bindFramebuffer(z.FRAMEBUFFER,X)&&at.drawBuffers(P,X),at.viewport($),at.scissor(rt),at.setScissorTest(gt),q){let wt=Xt.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,wt.__webglTexture,J)}else if(bt){let wt=V;for(let It=0;It<P.textures.length;It++){let Wt=Xt.get(P.textures[It]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+It,Wt.__webglTexture,J,wt)}}else if(P!==null&&J!==0){let wt=Xt.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,J)}k=-1};function $p(P){let V=Xt.get(P);return(V.__readFormat!==P.format||V.__readType!==P.type)&&(V.__readFormat=P.format,V.__readType=P.type,V.__formatReadable=qt.textureFormatReadable(P.format),V.__typeReadable=qt.textureTypeReadable(P.type)),V}this.readRenderTargetPixels=function(P,V,J,X,q,bt,Ut,wt=0){if(!(P&&P.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It){let Wt=at.getBoundFramebuffer(z.READ_FRAMEBUFFER);at.bindFramebuffer(z.READ_FRAMEBUFFER,It);try{let Qt=P.textures[wt],de=Qt.format,Vt=Qt.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let le=$p(Qt);if(le.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-X&&J>=0&&J<=P.height-q&&z.readPixels(V,J,X,q,mt.convert(de),mt.convert(Vt),bt)}finally{at.bindFramebuffer(z.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,V,J,X,q,bt,Ut,wt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It)if(V>=0&&V<=P.width-X&&J>=0&&J<=P.height-q){let Wt=at.getBoundFramebuffer(z.READ_FRAMEBUFFER);at.bindFramebuffer(z.READ_FRAMEBUFFER,It);let Qt=P.textures[wt],de=Qt.format,Vt=Qt.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let le=$p(Qt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Fe),z.bufferData(z.PIXEL_PACK_BUFFER,bt.byteLength,z.STREAM_READ),z.readPixels(V,J,X,q,mt.convert(de),mt.convert(Vt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(z.READ_FRAMEBUFFER,Wt);let Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Eg(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Fe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Fe),z.deleteSync(Ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,J=0){let X=Math.pow(2,-J),q=Math.floor(P.image.width*X),bt=Math.floor(P.image.height*X),Ut=V!==null?V.x:0,wt=V!==null?V.y:0;$t.setTexture2D(P,0),at.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ut,wt,q,bt),at.unbindTexture()},this.copyTextureToTexture=function(P,V,J=null,X=null,q=0,bt=0){let Ut,wt,It,Wt,Qt,de,Vt,le,Fe,Ie=P.isCompressedTexture?P.mipmaps[bt]:P.image;if(J!==null)Ut=J.max.x-J.min.x,wt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Wt=J.min.x,Qt=J.min.y,de=J.isBox3?J.min.z:0;else{let ye=Math.pow(2,-q);Ut=Math.floor(P.width*ye),wt=Math.floor(P.height*ye),P.isDataArrayTexture?It=Ie.depth:P.isData3DTexture?It=Math.floor(Ie.depth*ye):It=1,Wt=0,Qt=0,de=0}X!==null?(Vt=X.x,le=X.y,Fe=X.z):(Vt=0,le=0,Fe=0);let Re=mt.convert(V.format),an=mt.convert(V.type),Ft;V.isData3DTexture?($t.setTexture3D(V,0),Ft=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?($t.setTexture2DArray(V,0),Ft=z.TEXTURE_2D_ARRAY):($t.setTexture2D(V,0),Ft=z.TEXTURE_2D),at.activeTexture(z.TEXTURE0),at.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),at.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),at.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let xn=at.getParameter(z.UNPACK_ROW_LENGTH),Me=at.getParameter(z.UNPACK_IMAGE_HEIGHT),Rr=at.getParameter(z.UNPACK_SKIP_PIXELS),cn=at.getParameter(z.UNPACK_SKIP_ROWS),fc=at.getParameter(z.UNPACK_SKIP_IMAGES);at.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),at.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),at.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),at.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),at.pixelStorei(z.UNPACK_SKIP_IMAGES,de);let nr=P.isDataArrayTexture||P.isData3DTexture,Ir=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){let ye=Xt.get(P),tn=Xt.get(V),ni=Xt.get(ye.__renderTarget),Ce=Xt.get(tn.__renderTarget);at.bindFramebuffer(z.READ_FRAMEBUFFER,ni.__webglFramebuffer),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ye=0;Ye<It;Ye++)nr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(P).__webglTexture,q,de+Ye),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(V).__webglTexture,bt,Fe+Ye)),z.blitFramebuffer(Wt,Qt,Wt+Ut,Qt+wt,Vt,le,Vt+Ut,le+wt,z.DEPTH_BUFFER_BIT,z.NEAREST);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||Xt.has(P)){let ye=Xt.get(P),tn=Xt.get(V);at.bindFramebuffer(z.READ_FRAMEBUFFER,L),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let ni=0;ni<It;ni++)nr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,q,de+ni):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,q),Ir?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,bt,Fe+ni):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,bt),q!==0?z.blitFramebuffer(Wt,Qt,Wt+Ut,Qt+wt,Vt,le,Vt+Ut,le+wt,z.COLOR_BUFFER_BIT,z.NEAREST):Ir?z.copyTexSubImage3D(Ft,bt,Vt,le,Fe+ni,Wt,Qt,Ut,wt):z.copyTexSubImage2D(Ft,bt,Vt,le,Wt,Qt,Ut,wt);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ir?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Ft,bt,Vt,le,Fe,Ut,wt,It,Re,an,Ie.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Ft,bt,Vt,le,Fe,Ie.width,Ie.height,It,Re,Ie.data):z.texSubImage3D(Ft,bt,Vt,le,Fe,Ut,wt,It,Re,an,Ie):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,bt,Vt,le,Ut,wt,Re,an,Ie.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,bt,Vt,le,Ie.width,Ie.height,Re,Ie.data):z.texSubImage2D(z.TEXTURE_2D,bt,Vt,le,Ut,wt,Re,an,Ie);at.pixelStorei(z.UNPACK_ROW_LENGTH,xn),at.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),at.pixelStorei(z.UNPACK_SKIP_PIXELS,Rr),at.pixelStorei(z.UNPACK_SKIP_ROWS,cn),at.pixelStorei(z.UNPACK_SKIP_IMAGES,fc),bt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap(Ft),at.unbindTexture()},this.initRenderTarget=function(P){Xt.get(P).__webglFramebuffer===void 0&&$t.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?$t.setTextureCube(P,0):P.isData3DTexture?$t.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?$t.setTexture2DArray(P,0):$t.setTexture2D(P,0),at.unbindTexture()},this.resetState=function(){O=0,U=0,G=null,at.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var vu=class extends Br{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new cr;t.deleteAttribute("uv");let e=new kr({side:ke}),n=new kr,r=new xa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new se(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new qo(t,n,6),a=new $e;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new se(t,eo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new se(t,eo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new se(t,eo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new se(t,eo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let p=new se(t,eo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new se(t,eo(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function eo(i){return new fa({color:0,emissive:16777215,emissiveIntensity:i})}var ap={};Qp(ap,{AVERAGE:()=>hd,BVH:()=>Jr,BVHHelper:()=>Jd,BVHShaderGLSL:()=>nh,CENTER:()=>ud,CONTAINED:()=>Mu,ExtendedTriangle:()=>De,FloatVertexAttributeTexture:()=>Qa,GeometryBVH:()=>hi,INTERSECTED:()=>ci,IntVertexAttributeTexture:()=>Kd,LineBVH:()=>zd,LineLoopBVH:()=>Yu,LineSegmentsBVH:()=>qu,MeshBVH:()=>fi,MeshBVHUniformStruct:()=>Qd,NOT_INTERSECTED:()=>Mn,ObjectBVH:()=>Za,OrientedBox:()=>Ue,PointsBVH:()=>kd,REVISION:()=>Pu,SAH:()=>fd,SKIP_GENERATION:()=>Di,STOP_TRAVERSAL:()=>g0,SkinnedMeshBVH:()=>qd,StaticGeometryGenerator:()=>np,UIntVertexAttributeTexture:()=>Ka,VertexAttributeTexture:()=>yo,acceleratedRaycast:()=>Qw,computeBatchedBoundsTree:()=>nT,computeBoundsTree:()=>tT,disposeBatchedBoundsTree:()=>iT,disposeBoundsTree:()=>eT,estimateMemoryInBytes:()=>Ix,generateIndirectBuffer:()=>E0,getBVHExtremes:()=>Rx,getJSONStructure:()=>Px,getTriangleHitPointInfo:()=>z0,shaderDistanceFunction:()=>dT,shaderIntersectFunction:()=>pT,shaderStructs:()=>fT,validateBounds:()=>Cx});var ud=0,hd=1,fd=2,Mn=0,ci=1,Mu=2,g0=3;var no=Math.pow(2,-24),Di=Symbol("SKIP_GENERATION"),Su={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Di]:!1};function _e(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function La(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>e&&(e=r,t=n)}return t}function dd(i,t,e){for(let n=0;n<3;n++){let r=t[i+2*n],s=t[i+2*n+1],o=r-s,a=r+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function bu(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function pe(i,t){return t[i+15]===65535}function ve(i,t){return t[i+6]}function Ee(i,t){return t[i+14]}function be(i){return i+8}function we(i,t){let e=t[i+6];return i+e*8}function xr(i,t){return t[i+7]}function wu(i,t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,p=1/0,g=1/0,x=-1/0,S=-1/0,_=-1/0,y=i.offset||0;for(let v=(t-y)*6,m=(t+e-y)*6;v<m;v+=6){let f=i[v+0],M=i[v+1],d=f-M,b=f+M;d<s&&(s=d),b>c&&(c=b),f<h&&(h=f),f>x&&(x=f);let w=i[v+2],A=i[v+3],T=w-A,R=w+A;T<o&&(o=T),R>l&&(l=R),w<p&&(p=w),w>S&&(S=w);let E=i[v+4],I=i[v+5],L=E-I,B=E+I;L<a&&(a=L),B>u&&(u=B),E<g&&(g=E),E>_&&(_=E)}n[0]=s,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,r[0]=h,r[1]=p,r[2]=g,r[3]=x,r[4]=S,r[5]=_}var Ni=8,gd=8,md=new Int32Array(Ni),Li=new Float32Array(Ni*6),io=new Float32Array(Ni*6),li=new Float32Array(6),Tu=new Float32Array(6),_r=new Int32Array(gd),_0=new Float32Array(gd*6);function Mw(i,t,e,n){for(let r=0;r<3;r++){let s=t[i+2*r],o=t[i+2*r+1],a=s-o,c=s+o;a<e[n+r]&&(e[n+r]=a),c>e[n+r+3]&&(e[n+r+3]=c)}}function y0(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],r=i[t+5]-i[t+2];return 2*(e*n+n*r+r*e)}function v0(i,t,e,n,r,s){let o=-1,a=0;if(s===0)o=La(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=La(i),o!==-1&&(a=Sw(e,n,r,o));else if(s===2){let c=bu(i),l=1.25*r,u=e.offset||0,h=(n-u)*6,p=(n+r-u)*6;for(let g=0;g<3;g++){let x=t[g],y=(t[g+3]-x)/Ni;if(r<gd){for(let v=0;v<r;v++){let m=h+v*6,f=e[m+2*g],M=v;for(;M>0&&e[_r[M-1]+2*g]>f;)_r[M]=_r[M-1],M--;_r[M]=m}for(let v=0;v<3;v++)li[v]=1/0,li[v+3]=-1/0,Tu[v]=1/0,Tu[v+3]=-1/0;for(let v=r-1;v>=0;v--)dd(_r[v],e,Tu),_0.set(Tu,v*6);for(let v=0;v<r-1;v++){dd(_r[v],e,li);let m=e[_r[v+1]+2*g];if(e[_r[v]+2*g]===m)continue;let f=v+1,M=r-f,d=bu(li)/c,b=y0(_0,f*6)/c,w=1+1.25*(d*f+b*M);w<l&&(o=g,l=w,a=m)}}else{for(let f=0;f<Ni;f++){md[f]=0;for(let M=0;M<3;M++)Li[f*6+M]=1/0,Li[f*6+M+3]=-1/0}for(let f=h;f<p;f+=6){let b=~~((e[f+2*g]-x)/y);b>=Ni&&(b=Ni-1),md[b]++,Mw(f,e,Li,b*6)}let v=(Ni-1)*6;for(let f=0;f<6;f++)io[v+f]=Li[v+f];for(let f=Ni-2;f>=0;f--){let M=f*6,d=M+6;for(let b=0;b<3;b++)io[M+b]=Math.min(Li[M+b],io[d+b]),io[M+b+3]=Math.max(Li[M+b+3],io[d+b+3])}let m=0;for(let f=0;f<Ni-1;f++){let M=f*6,d=md[f];if(d!==0)for(let R=0;R<3;R++)m===0?(li[R]=Li[M+R],li[R+3]=Li[M+R+3]):(li[R]=Math.min(li[R],Li[M+R]),li[R+3]=Math.max(li[R+3],Li[M+R+3]));m+=d;let b=0,w=0;m!==0&&(b=bu(li)/c);let A=r-m;A!==0&&(w=y0(io,M+6)/c);let T=1+1.25*(b*m+w*A);T<l&&(o=g,l=T,a=x+y+f*y)}}}}else typeof s=="function"?{axis:o,pos:a}=s(i,t,e,n,r,e.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function Sw(i,t,e,n){let r=0,s=i.offset;for(let o=t,a=t+e;o<a;o++)r+=i[(o-s)*6+n*2];return r/e}function M0(i,t,e,n,r,s){let o=n,a=n+r-1,c=s.pos,l=s.axis*2,u=e.offset||0;for(;;){for(;o<=a&&e[(o-u)*6+l]<c;)o++;for(;o<=a&&e[(a-u)*6+l]>=c;)a--;if(o<a){for(let h=0;h<t;h++){let p=i[o*t+h];i[o*t+h]=i[a*t+h],i[a*t+h]=p}for(let h=0;h<6;h++){let p=o-u,g=a-u,x=e[p*6+h];e[p*6+h]=e[g*6+h],e[g*6+h]=x}o++,a--}else return o}}var bw=Math.pow(2,32),ro=new Float32Array(6),Au=new Float32Array(6);function ww(i,t,e,n,r,s){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:h,useSharedArrayBuffer:p=!1}=r,g=i.primitiveBuffer,x=i.primitiveBufferStride,S=p?SharedArrayBuffer:ArrayBuffer,_=new S(32*Math.max(1,2*Math.ceil(n)-1)),y=new Float32Array(_),v=new Uint32Array(_),m=new Uint16Array(_),f=0,M=!1;return wu(t,e,n,ro,Au),w(e,n,0),_.slice(0,f*32);function d(A){h&&h((A-s.offset)/s.count)}function b(A,T,R){let E=A*2;v[A+6]=T,m[E+14]=R,m[E+15]=65535,d(T+R)}function w(A,T,R){let E=f++,I=E*8;y.set(ro,I),!M&&R>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let L=T>l;if(T<=c&&!L||R>=o){b(I,A,T);return}let B=v0(ro,Au,t,A,T,u),O=B.axis===-1?-1:M0(g,x,t,A,T,B);if(B.axis===-1||O===A||O===A+T){if(!L){b(I,A,T);return}B.axis=Math.max(0,La(ro)),O=A+Math.max(1,Math.floor(T/2))}v[I+7]=B.axis;let U=O-A;wu(t,A,U,ro,Au),w(A,U,R+1);let G=f-E;if(G>bw)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[I+6]=G;let k=T-U;wu(t,O,k,ro,Au),w(O,k,R+1)}}function S0(i,t){let e=i.getRootRanges(t.range),n=e[0],r=e[e.length-1],s={offset:n.offset,count:r.offset+r.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,i.computePrimitiveBounds(s.offset,s.count,o),i._roots=e.map(a=>ww(i,o,a.offset,a.count,t,s))}var $n=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var xd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},fe=new xd;var yr,oo,so=[],Eu=new $n(()=>new ie);function b0(i,t,e,n,r,s){yr=Eu.getPrimitive(),oo=Eu.getPrimitive(),so.push(yr,oo),fe.setBuffer(i._roots[t]);let o=_d(0,i.geometry,e,n,r,s);fe.clearBuffer(),Eu.releasePrimitive(yr),Eu.releasePrimitive(oo),so.pop(),so.pop();let a=so.length;return a>0&&(oo=so[a-1],yr=so[a-2]),o}function _d(i,t,e,n,r=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=fe,u=i*2;if(pe(u,c)){let p=ve(i,l),g=Ee(u,c);return _e(i,a,yr),n(p,g,!1,o,s+i/8,yr)}else{let T=function(E){let{uint16Array:I,uint32Array:L}=fe,B=E*2;for(;!pe(B,I);)E=be(E),B=E*2;return ve(E,L)},R=function(E){let{uint16Array:I,uint32Array:L}=fe,B=E*2;for(;!pe(B,I);)E=we(E,L),B=E*2;return ve(E,L)+Ee(B,I)},p=be(i),g=we(i,l),x=p,S=g,_,y,v,m;if(r&&(v=yr,m=oo,_e(x,a,v),_e(S,a,m),_=r(v),y=r(m),y<_)){x=g,S=p;let E=_;_=y,y=E,v=m}v||(v=yr,_e(x,a,v));let f=pe(x*2,c),M=e(v,f,_,o+1,s+x/8),d;if(M===2){let E=T(x),L=R(x)-E;d=n(E,L,!0,o+1,s+x/8,v)}else d=M&&_d(x,t,e,n,r,s,o+1);if(d)return!0;m=oo,_e(S,a,m);let b=pe(S*2,c),w=e(m,b,y,o+1,s+S/8),A;if(w===2){let E=T(S),L=R(S)-E;A=n(E,L,!0,o+1,s+S/8,m)}else A=w&&_d(S,t,e,n,r,s,o+1);return!!A}}var Na=new fe.constructor,Iu=new fe.constructor,vr=new $n(()=>new ie),ao=new ie,co=new ie,yd=new ie,vd=new ie,Md=!1;function w0(i,t,e,n){if(Md)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Md=!0;let r=i._roots,s=t._roots,o,a=0,c=0,l=new Pt().copy(e).invert();for(let u=0,h=r.length;u<h;u++){Na.setBuffer(r[u]),c=0;let p=vr.getPrimitive();_e(0,Na.float32Array,p),p.applyMatrix4(l);for(let g=0,x=s.length;g<x&&(Iu.setBuffer(s[g]),o=ui(0,0,e,l,n,a,c,0,0,p),Iu.clearBuffer(),c+=s[g].byteLength/32,!o);g++);if(vr.releasePrimitive(p),Na.clearBuffer(),a+=r[u].byteLength/32,o)break}return Md=!1,o}function ui(i,t,e,n,r,s=0,o=0,a=0,c=0,l=null,u=!1){let h,p;u?(h=Iu,p=Na):(h=Na,p=Iu);let g=h.float32Array,x=h.uint32Array,S=h.uint16Array,_=p.float32Array,y=p.uint32Array,v=p.uint16Array,m=i*2,f=t*2,M=pe(m,S),d=pe(f,v),b=!1;if(d&&M)u?b=r(ve(t,y),Ee(t*2,v),ve(i,x),Ee(i*2,S),c,o+t/8,a,s+i/8):b=r(ve(i,x),Ee(i*2,S),ve(t,y),Ee(t*2,v),a,s+i/8,c,o+t/8);else if(d){let w=vr.getPrimitive();_e(t,_,w),w.applyMatrix4(e);let A=be(i),T=we(i,x);_e(A,g,ao),_e(T,g,co);let R=w.intersectsBox(ao),E=w.intersectsBox(co);b=R&&ui(t,A,n,e,r,o,s,c,a+1,w,!u)||E&&ui(t,T,n,e,r,o,s,c,a+1,w,!u),vr.releasePrimitive(w)}else{let w=be(t),A=we(t,y);_e(w,_,yd),_e(A,_,vd);let T=l.intersectsBox(yd),R=l.intersectsBox(vd);if(T&&R)b=ui(i,w,e,n,r,s,o,a,c+1,l,u)||ui(i,A,e,n,r,s,o,a,c+1,l,u);else if(T)if(M)b=ui(i,w,e,n,r,s,o,a,c+1,l,u);else{let E=vr.getPrimitive();E.copy(yd).applyMatrix4(e);let I=be(i),L=we(i,x);_e(I,g,ao),_e(L,g,co);let B=E.intersectsBox(ao),O=E.intersectsBox(co);b=B&&ui(w,I,n,e,r,o,s,c,a+1,E,!u)||O&&ui(w,L,n,e,r,o,s,c,a+1,E,!u),vr.releasePrimitive(E)}else if(R)if(M)b=ui(i,A,e,n,r,s,o,a,c+1,l,u);else{let E=vr.getPrimitive();E.copy(vd).applyMatrix4(e);let I=be(i),L=we(i,x);_e(I,g,ao),_e(L,g,co);let B=E.intersectsBox(ao),O=E.intersectsBox(co);b=B&&ui(A,I,n,e,r,o,s,c,a+1,E,!u)||O&&ui(A,L,n,e,r,o,s,c,a+1,E,!u),vr.releasePrimitive(E)}}return b}var Cu=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=s._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!pe(o,e);)s=be(s),o=s*2;return ve(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!pe(o,e);)s=we(s,t),o=s*2;return ve(s,t)+Ee(o,e)};let r=(s,o,a)=>{let c=o*2,l=pe(c,e);if(!s(a,l,o)&&!l){let h=be(o),p=we(o,t);r(s,h,a+1),r(s,p,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{r(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,u=t[c+6],h=e[l+14];return s(o,a,new Float32Array(i,c*4,6),u,h)}else{let l=xr(c,t);return s(o,a,new Float32Array(i,c*4,6),l)}})}}};var Pu="0.10.1";var T0=new ie,lo=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Pu);var Jr=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Su,...t},S0(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0;for(let h=t,p=t+e;h<p;h++){this.writePrimitiveBounds(h,lo,0);let[g,x,S,_,y,v]=lo;g<s&&(s=g),_>c&&(c=_),x<o&&(o=x),y>l&&(l=y),S<a&&(a=S),v>u&&(u=v)}return n[r+0]=s,n[r+1]=o,n[r+2]=a,n[r+3]=c,n[r+4]=l,n[r+5]=u,n}computePrimitiveBounds(t,e,n){let r=n.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,lo,0);let[a,c,l,u,h,p]=lo,g=(a+u)/2,x=(c+h)/2,S=(l+p)/2,_=(u-a)/2,y=(h-c)/2,v=(p-l)/2,m=(s-r)*6;n[m+0]=g,n[m+1]=_+(Math.abs(g)+_)*no,n[m+2]=x,n[m+3]=y+(Math.abs(x)+y)*no,n[m+4]=S,n[m+5]=v+(Math.abs(S)+v)*no}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,r=e.length;n<r;n++)e[n]+=t}else{let n=this._roots;for(let r=0;r<n.length;r++){let s=n[r],o=new Uint32Array(s),a=new Uint16Array(s),c=s.byteLength/32;for(let l=0;l<c;l++){let u=8*l,h=2*u;pe(h,a)&&(o[u+6]+=t)}}}}traverse(t,e=0){Cu.setBVH(this,e),Cu.traverse(t),Cu.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let r=t[e],s=new Uint32Array(r),o=new Uint16Array(r),a=new Float32Array(r),c=r.byteLength/32;for(let l=c-1;l>=0;l--){let u=l*8,h=u*2;if(pe(h,o)){let g=ve(u,s),x=Ee(h,o);this.writePrimitiveRangeBounds(g,x,lo,0),a.set(lo,u)}else{let g=be(u),x=we(u,s);for(let S=0;S<3;S++){let _=a[g+S],y=a[g+S+3],v=a[x+S],m=a[x+S+3];a[u+S]=_<v?_:v,a[u+S+3]=y>m?y:m}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{_e(0,new Float32Array(n),T0),t.union(T0)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(r&&s){let h=r;r=(p,g,x,S,_)=>h(p,g,x,S,_)?!0:a(p,g,this,s,x,S,o)}else r||(s?r=(h,p,g,x)=>a(h,p,this,s,g,x,o):r=(h,p,g)=>g);let c=!1,l=0,u=this._roots;for(let h=0,p=u.length;h<p;h++){let g=u[h];if(c=b0(this,h,n,r,e,l),c)break;l+=g.byteLength/32}return c}bvhcast(t,e,n){let{intersectsRanges:r}=n;return w0(this,t,e,r)}};function Du(){return typeof SharedArrayBuffer<"u"}function Ba(i){return i.index?i.index.count:i.attributes.position.count}function Mr(i){return Ba(i)/3}function Sd(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function A0(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=Sd(e,n);i.setIndex(new xe(r,1));for(let s=0;s<e;s++)r[s]=s}}function bd(i,t,e){let n=Ba(i)/e,r=t||i.drawRange,s=r.start/e,o=(r.start+r.count)/e,a=Math.max(0,s),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function Tw(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function wd(i,t,e){let n=bd(i,t,e),r=Tw(i,e);if(!r.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,c=Ba(i)/e,l=[];for(let p of r){let{offset:g,count:x}=p,S=g,_=isFinite(x)?x:c-g,y=g+_;S<a&&y>o&&(l.push({pos:Math.max(o,S),isStart:!0}),l.push({pos:Math.min(a,y),isStart:!1}))}l.sort((p,g)=>p.pos!==g.pos?p.pos-g.pos:p.type==="end"?-1:1);let u=0,h=null;for(let p of l){let g=p.pos;u!==0&&g!==h&&s.push({offset:h,count:g-h}),u+=p.isStart?1:-1,h=g}return s}function E0(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,r=i.reduce((l,u)=>l+u.count,0),s=n?4:2,o=t?new SharedArrayBuffer(r*s):new ArrayBuffer(r*s),a=n?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<i.length;l++){let{offset:u,count:h}=i[l];for(let p=0;p<h;p++)a[c+p]=u+p;c+=h}return a}var hi=class extends Jr{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Du())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Su,...e},e[Di]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let r=wd(e,t.range,n),s=E0(r,t.useSharedArrayBuffer);this._indirectBuffer=s}else A0(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ie))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:wd(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var zn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let c=t[s][e];n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}setFromPoints(t,e){let n=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=t.dot(a);n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};zn.prototype.setFromBox=(function(){let i=new D;return function(e,n){let r=n.min,s=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=r.x*c+s.x*(1-c),i.y=r.y*l+s.y*(1-l),i.z=r.z*u+s.z*(1-u);let h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var Aw=(function(){let i=new D,t=new D,e=new D;return function(r,s,o){let a=r.start,c=i,l=s.start,u=t;e.subVectors(a,l),i.subVectors(r.end,r.start),t.subVectors(s.end,s.start);let h=e.dot(u),p=u.dot(c),g=u.dot(u),x=e.dot(c),_=c.dot(c)*g-p*p,y,v;_!==0?y=(h*p-x*g)/_:y=0,v=(h+y*p)/g,o.x=y,o.y=v}})(),Ua=(function(){let i=new et,t=new D,e=new D;return function(r,s,o,a){Aw(r,s,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){r.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=r.start:u=r.end;let h;l<0?h=s.start:h=s.end;let p=t,g=e;if(r.closestPointToPoint(h,!0,t),s.closestPointToPoint(u,!0,e),p.distanceToSquared(h)<=g.distanceToSquared(u)){o.copy(p),a.copy(h);return}else{o.copy(u),a.copy(g);return}}}})(),R0=(function(){let i=new D,t=new D,e=new Ze,n=new Ae;return function(s,o){let{radius:a,center:c}=s,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let S=o.getPlane(e);if(Math.abs(S.distanceToPoint(c))<=a){let y=S.projectPoint(c,t);if(o.containsPoint(y))return!0}return!1}})();var Ew=["x","y","z"],$i=1e-15,I0=$i*$i;function Kn(i){return Math.abs(i)<$i}var De=class extends me{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new zn),this.points=[this.a,this.b,this.c],this.plane=new Ze,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ae,this.needsUpdate=!0}intersectsSphere(t){return R0(t,this)}update(){let t=this.a,e=this.b,n=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,r);let l=s[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,r);let h=s[2],p=o[2];h.subVectors(e,n),p.setFromPoints(h,r);let g=s[3],x=o[3];g.subVectors(n,t),x.setFromPoints(g,r);let S=l.length(),_=h.length(),y=g.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,S<$i?_<$i||y<$i?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):_<$i?y<$i?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):y<$i&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};De.prototype.closestPointToSegment=(function(){let i=new D,t=new D,e=new Ae;return function(r,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:c}=r,l=this.points,u,h=1/0,p=this.plane.distanceToPoint(a),g=this.plane.distanceToPoint(c);if(p*g<0&&this.plane.intersectLine(r,i)!==null&&this.containsPoint(i))return s&&s.copy(i),o&&o.copy(i),0;for(let x=0;x<3;x++){let S=(x+1)%3;e.start.copy(l[x]),e.end.copy(l[S]),Ua(e,r,i,t),u=i.distanceToSquared(t),u<h&&(h=u,s&&s.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,s&&s.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,s&&s.copy(i),o&&o.copy(c)),Math.sqrt(h)}})();De.prototype.intersectsTriangle=(function(){let i=new De,t=new zn,e=new zn,n=new D,r=new D,s=new D,o=new D,a=new Ae,c=new Ae,l=new D,u=new et,h=new et;function p(m,f,M,d){let b=n;!m.isDegenerateIntoPoint&&!m.isDegenerateIntoSegment?b.copy(m.plane.normal):b.copy(f.plane.normal);let w=m.satBounds,A=m.satAxes;for(let E=1;E<4;E++){let I=w[E],L=A[E];if(t.setFromPoints(L,f.points),I.isSeparated(t)||(o.copy(b).cross(L),t.setFromPoints(o,m.points),e.setFromPoints(o,f.points),t.isSeparated(e)))return!1}let T=f.satBounds,R=f.satAxes;for(let E=1;E<4;E++){let I=T[E],L=R[E];if(t.setFromPoints(L,m.points),I.isSeparated(t)||(o.crossVectors(b,L),t.setFromPoints(o,m.points),e.setFromPoints(o,f.points),t.isSeparated(e)))return!1}return M&&(d||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function g(m,f,M,d,b,w,A,T,R,E,I){let L=A/(A-T);E.x=d+(b-d)*L,I.start.subVectors(f,m).multiplyScalar(L).add(m),L=A/(A-R),E.y=d+(w-d)*L,I.end.subVectors(M,m).multiplyScalar(L).add(m)}function x(m,f,M,d,b,w,A,T,R,E,I){if(b>0)g(m.c,m.a,m.b,d,f,M,R,A,T,E,I);else if(w>0)g(m.b,m.a,m.c,M,f,d,T,A,R,E,I);else if(T*R>0||A!=0)g(m.a,m.b,m.c,f,M,d,A,T,R,E,I);else if(T!=0)g(m.b,m.a,m.c,M,f,d,T,A,R,E,I);else if(R!=0)g(m.c,m.a,m.b,d,f,M,R,A,T,E,I);else return!0;return!1}function S(m,f,M,d){let b=f.degenerateSegment,w=m.plane.distanceToPoint(b.start),A=m.plane.distanceToPoint(b.end);return Kn(w)?Kn(A)?p(m,f,M,d):(M&&(M.start.copy(b.start),M.end.copy(b.start)),m.containsPoint(b.start)):Kn(A)?(M&&(M.start.copy(b.end),M.end.copy(b.end)),m.containsPoint(b.end)):m.plane.intersectLine(b,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),m.containsPoint(n)):!1}function _(m,f,M){let d=f.a;return Kn(m.plane.distanceToPoint(d))&&m.containsPoint(d)?(M&&(M.start.copy(d),M.end.copy(d)),!0):!1}function y(m,f,M){let d=m.degenerateSegment,b=f.a;return d.closestPointToPoint(b,!0,n),b.distanceToSquared(n)<I0?(M&&(M.start.copy(b),M.end.copy(b)),!0):!1}function v(m,f,M,d){if(m.isDegenerateIntoSegment)if(f.isDegenerateIntoSegment){let b=m.degenerateSegment,w=f.degenerateSegment,A=r,T=s;b.delta(A),w.delta(T);let R=n.subVectors(w.start,b.start),E=A.x*T.y-A.y*T.x;if(Kn(E))return!1;let I=(R.x*T.y-R.y*T.x)/E,L=-(A.x*R.y-A.y*R.x)/E;if(I<0||I>1||L<0||L>1)return!1;let B=b.start.z+A.z*I,O=w.start.z+T.z*L;return Kn(B-O)?(M&&(M.start.copy(b.start).addScaledVector(A,I),M.end.copy(b.start).addScaledVector(A,I)),!0):!1}else return f.isDegenerateIntoPoint?y(m,f,M):S(f,m,M,d);else{if(m.isDegenerateIntoPoint)return f.isDegenerateIntoPoint?f.a.distanceToSquared(m.a)<I0?(M&&(M.start.copy(m.a),M.end.copy(m.a)),!0):!1:f.isDegenerateIntoSegment?y(f,m,M):_(f,m,M);if(f.isDegenerateIntoPoint)return _(m,f,M);if(f.isDegenerateIntoSegment)return S(m,f,M,d)}}return function(f,M=null,d=!1){this.needsUpdate&&this.update(),f.isExtendedTriangle?f.needsUpdate&&f.update():(i.copy(f),i.update(),f=i);let b=v(this,f,M,d);if(b!==void 0)return b;let w=this.plane,A=f.plane,T=A.distanceToPoint(this.a),R=A.distanceToPoint(this.b),E=A.distanceToPoint(this.c);Kn(T)&&(T=0),Kn(R)&&(R=0),Kn(E)&&(E=0);let I=T*R,L=T*E;if(I>0&&L>0)return!1;let B=w.distanceToPoint(f.a),O=w.distanceToPoint(f.b),U=w.distanceToPoint(f.c);Kn(B)&&(B=0),Kn(O)&&(O=0),Kn(U)&&(U=0);let G=B*O,k=B*U;if(G>0&&k>0)return!1;r.copy(w.normal),s.copy(A.normal);let Z=r.cross(s),$=0,rt=Math.abs(Z.x),gt=Math.abs(Z.y);gt>rt&&(rt=gt,$=1),Math.abs(Z.z)>rt&&($=2);let tt=Ew[$],dt=this.a[tt],pt=this.b[tt],ot=this.c[tt],ft=f.a[tt],Ot=f.b[tt],_t=f.c[tt];if(x(this,dt,pt,ot,I,L,T,R,E,u,a))return p(this,f,M,d);if(x(f,ft,Ot,_t,G,k,B,O,U,h,c))return p(this,f,M,d);if(u.y<u.x){let Ht=u.y;u.y=u.x,u.x=Ht,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let Ht=h.y;h.y=h.x,h.x=Ht,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(M&&(h.x>u.x?M.start.copy(c.start):M.start.copy(a.start),h.y<u.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();De.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();De.prototype.distanceToTriangle=(function(){let i=new D,t=new D,e=["a","b","c"],n=new Ae,r=new Ae;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let p,g=e[h],x=o[g];this.closestPointToPoint(x,i),p=x.distanceToSquared(i),p<u&&(u=p,a&&a.copy(i),c&&c.copy(x));let S=this[g];o.closestPointToPoint(S,i),p=S.distanceToSquared(i),p<u&&(u=p,a&&a.copy(S),c&&c.copy(i))}for(let h=0;h<3;h++){let p=e[h],g=e[(h+1)%3];n.set(this[p],this[g]);for(let x=0;x<3;x++){let S=e[x],_=e[(x+1)%3];r.set(o[S],o[_]),Ua(n,r,i,t);let y=i.distanceToSquared(t);y<u&&(u=y,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var Ue=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Pt,this.invMatrix=new Pt,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new zn),this.alignedSatBounds=new Array(3).fill().map(()=>new zn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Ue.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,r=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let p=1*l|2*u|4*h,g=r[p];g.x=l?n.x:e.x,g.y=u?n.y:e.y,g.z=h?n.z:e.z,g.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let l=0;l<3;l++){let u=o[l],h=s[l],p=1<<l,g=r[p];u.subVectors(a,g),h.setFromPoints(u,r)}let c=this.alignedSatBounds;c[0].setFromPointsField(r,"x"),c[1].setFromPointsField(r,"y"),c[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ue.prototype.intersectsBox=(function(){let i=new zn;return function(e){this.needsUpdate&&this.update();let n=e.min,r=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=s[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();Ue.prototype.intersectsTriangle=(function(){let i=new De,t=new Array(3),e=new zn,n=new zn,r=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let p=0;p<3;p++){let g=a[p],x=c[p];if(e.setFromPoints(x,t),g.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let p=0;p<3;p++){let g=l[p],x=u[p];if(e.setFromPoints(x,h),g.isSeparated(e))return!1}for(let p=0;p<3;p++){let g=c[p];for(let x=0;x<4;x++){let S=u[x];if(r.crossVectors(g,S),e.setFromPoints(r,t),n.setFromPoints(r,h),e.isSeparated(n))return!1}}return!0}})();Ue.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Ue.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Ue.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new Ae),e=new Array(12).fill().map(()=>new Ae),n=new D,r=new D;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.clampPoint(n,r),c&&c.copy(n),l&&l.copy(r)),0;let u=a*a,h=o.min,p=o.max,g=this.points,x=1/0;for(let _=0;_<8;_++){let y=g[_];r.copy(y).clamp(h,p);let v=y.distanceToSquared(r);if(v<x&&(x=v,c&&c.copy(y),l&&l.copy(r),v<u))return Math.sqrt(v)}let S=0;for(let _=0;_<3;_++)for(let y=0;y<=1;y++)for(let v=0;v<=1;v++){let m=(_+1)%3,f=(_+2)%3,M=y<<m|v<<f,d=1<<_|y<<m|v<<f,b=g[M],w=g[d];t[S].set(b,w);let T=i[_],R=i[m],E=i[f],I=e[S],L=I.start,B=I.end;L[T]=h[T],L[R]=y?h[R]:p[R],L[E]=v?h[E]:p[E],B[T]=p[T],B[R]=y?h[R]:p[R],B[E]=v?h[E]:p[E],S++}for(let _=0;_<=1;_++)for(let y=0;y<=1;y++)for(let v=0;v<=1;v++){r.x=_?p.x:h.x,r.y=y?p.y:h.y,r.z=v?p.z:h.z,this.closestPointToPoint(r,n);let m=r.distanceToSquared(n);if(m<x&&(x=m,c&&c.copy(n),l&&l.copy(r),m<u))return Math.sqrt(m)}for(let _=0;_<12;_++){let y=t[_];for(let v=0;v<12;v++){let m=e[v];Ua(y,m,n,r);let f=n.distanceToSquared(r);if(f<x&&(x=f,c&&c.copy(n),l&&l.copy(r),f<u))return Math.sqrt(f)}}return Math.sqrt(x)}})();var Td=class extends $n{constructor(){super(()=>new De)}},bn=new Td;var Fa=new D,Ad=new D;function C0(i,t,e={},n=0,r=1/0){let s=n*n,o=r*r,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(Fa.copy(t).clamp(u.min,u.max),Fa.distanceToSquared(t)),intersectsBounds:(u,h,p)=>p<a&&p<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,Fa);let p=t.distanceToSquared(Fa);return p<a&&(Ad.copy(Fa),a=p,c=h),p<s}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Ad):e.point=Ad.clone(),e.distance=l,e.faceIndex=c,e}var Lu=parseInt("188")>=169,Rw=parseInt("188")<=161,$r=new D,Kr=new D,Qr=new D,Nu=new et,Bu=new et,Uu=new et,P0=new D,D0=new D,L0=new D,Oa=new D;function Iw(i,t,e,n,r,s,o,a){let c;if(s===ke?c=i.intersectTriangle(n,e,t,!0,r):c=i.intersectTriangle(t,e,n,s!==Ge,r),c===null)return null;let l=i.origin.distanceTo(r);return l<o||l>a?null:{distance:l,point:r.clone()}}function N0(i,t,e,n,r,s,o,a,c,l,u){$r.fromBufferAttribute(t,s),Kr.fromBufferAttribute(t,o),Qr.fromBufferAttribute(t,a);let h=Iw(i,$r,Kr,Qr,Oa,c,l,u);if(h){if(n){Nu.fromBufferAttribute(n,s),Bu.fromBufferAttribute(n,o),Uu.fromBufferAttribute(n,a),h.uv=new et;let g=me.getInterpolation(Oa,$r,Kr,Qr,Nu,Bu,Uu,h.uv);Lu||(h.uv=g)}if(r){Nu.fromBufferAttribute(r,s),Bu.fromBufferAttribute(r,o),Uu.fromBufferAttribute(r,a),h.uv1=new et;let g=me.getInterpolation(Oa,$r,Kr,Qr,Nu,Bu,Uu,h.uv1);Lu||(h.uv1=g),Rw&&(h.uv2=h.uv1)}if(e){P0.fromBufferAttribute(e,s),D0.fromBufferAttribute(e,o),L0.fromBufferAttribute(e,a),h.normal=new D;let g=me.getInterpolation(Oa,$r,Kr,Qr,P0,D0,L0,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),Lu||(h.normal=g)}let p={a:s,b:o,c:a,normal:new D,materialIndex:0};if(me.getNormal($r,Kr,Qr,p.normal),h.face=p,h.faceIndex=s,Lu){let g=new D;me.getBarycoord(Oa,$r,Kr,Qr,g),h.barycoord=g}}return h}function B0(i){return i&&i.isMaterial?i.side:i}function uo(i,t,e,n,r,s,o){let a=n*3,c=a+0,l=a+1,u=a+2,{index:h,groups:p}=i;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:g,normal:x,uv:S,uv1:_}=i.attributes;if(Array.isArray(t)){let y=n*3;for(let v=0,m=p.length;v<m;v++){let{start:f,count:M,materialIndex:d}=p[v];if(y>=f&&y<f+M){let b=B0(t[d]),w=N0(e,g,x,S,_,c,l,u,b,s,o);if(w)if(w.faceIndex=n,w.face.materialIndex=d,r)r.push(w);else return w}}}else{let y=B0(t),v=N0(e,g,x,S,_,c,l,u,y,s,o);if(v)if(v.faceIndex=n,v.face.materialIndex=0,r)r.push(v);else return v}return null}function Le(i,t,e,n){let r=i.a,s=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}var za=new D,Va=new D,ka=new D,U0=new et,F0=new et,O0=new et;function z0(i,t,e,n){let r=t.getIndex().array,s=t.getAttribute("position"),o=t.getAttribute("uv"),a=r[e*3],c=r[e*3+1],l=r[e*3+2];za.fromBufferAttribute(s,a),Va.fromBufferAttribute(s,c),ka.fromBufferAttribute(s,l);let u=0,h=t.groups,p=e*3;for(let S=0,_=h.length;S<_;S++){let y=h[S],{start:v,count:m}=y;if(p>=v&&p<v+m){u=y.materialIndex;break}}let g=n&&n.barycoord?n.barycoord:new D;me.getBarycoord(i,za,Va,ka,g);let x=null;return o&&(U0.fromBufferAttribute(o,a),F0.fromBufferAttribute(o,c),O0.fromBufferAttribute(o,l),n&&n.uv?x=n.uv:x=new et,me.getInterpolation(i,za,Va,ka,U0,F0,O0,x)),n?(n.face||(n.face={}),n.face.a=a,n.face.b=c,n.face.c=l,n.face.materialIndex=u,n.face.normal||(n.face.normal=new D),me.getNormal(za,Va,ka,n.face.normal),x&&(n.uv=x),n.barycoord=g,n):{face:{a,b:c,c:l,materialIndex:u,normal:me.getNormal(za,Va,ka,new D)},uv:x,barycoord:g}}function V0(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+r;u<h;u++)uo(c,t,e,u,s,o,a)}function k0(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,p=n+r;h<p;h++){let g;g=uo(a,t,e,h,null,s,o),g&&g.distance<l&&(u=g,l=g.distance)}return u}function G0(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let p;if(p=u,Le(o,p*3,c,l),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function H0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,u=i._roots;for(let p=0,g=u.length;p<g;p++)s=u[p],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),h(0,l),l+=s.byteLength;function h(p,g,x=!1){let S=p*2;if(pe(S,a)){let _=ve(p,o),y=Ee(S,a),v=1/0,m=1/0,f=1/0,M=-1/0,d=-1/0,b=-1/0;for(let w=3*_,A=3*(_+y);w<A;w++){let T=n[w],R=r.getX(T),E=r.getY(T),I=r.getZ(T);R<v&&(v=R),R>M&&(M=R),E<m&&(m=E),E>d&&(d=E),I<f&&(f=I),I>b&&(b=I)}return c[p+0]!==v||c[p+1]!==m||c[p+2]!==f||c[p+3]!==M||c[p+4]!==d||c[p+5]!==b?(c[p+0]=v,c[p+1]=m,c[p+2]=f,c[p+3]=M,c[p+4]=d,c[p+5]=b,!0):!1}else{let _=be(p),y=we(p,o),v=x,m=!1,f=!1;if(t){if(!v){let T=_/8+g/32,R=y/8+g/32;m=t.has(T),f=t.has(R),v=!m&&!f}}else m=!0,f=!0;let M=v||m,d=v||f,b=!1;M&&(b=h(_,g,v));let w=!1;d&&(w=h(y,g,v));let A=b||w;if(A)for(let T=0;T<3;T++){let R=_+T,E=y+T,I=c[R],L=c[R+3],B=c[E],O=c[E+3];c[p+T]=I<B?I:B,c[p+T+3]=L>O?L:O}return A}}}function pn(i,t,e,n,r){let s,o,a,c,l,u,h=1/e.direction.x,p=1/e.direction.y,g=1/e.direction.z,x=e.origin.x,S=e.origin.y,_=e.origin.z,y=t[i],v=t[i+3],m=t[i+1],f=t[i+3+1],M=t[i+2],d=t[i+3+2];return h>=0?(s=(y-x)*h,o=(v-x)*h):(s=(v-x)*h,o=(y-x)*h),p>=0?(a=(m-S)*p,c=(f-S)*p):(a=(f-S)*p,c=(m-S)*p),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),g>=0?(l=(M-_)*g,u=(d-_)*g):(l=(d-_)*g,u=(M-_)*g),s>u||l>o)?!1:((l>s||s!==s)&&(s=l),(u<o||o!==o)&&(o=u),s<=r&&o>=n)}function W0(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+r;u<h;u++){let p=l?l[u]:u;uo(c,t,e,p,s,o,a)}}function X0(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,p=n+r;h<p;h++){let g;g=uo(a,t,e,c?c[h]:h,null,s,o),g&&g.distance<l&&(u=g,l=g.distance)}return u}function q0(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let p;if(p=e.resolveTriangleIndex(u),Le(o,p*3,c,l),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function Y0(i,t,e,n,r,s,o){fe.setBuffer(i._roots[t]),pn(0,fe.float32Array,n,s,o)&&Ed(0,i,e,n,r,s,o),fe.clearBuffer()}function Ed(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=fe,u=i*2;if(pe(u,c)){let p=ve(i,l),g=Ee(u,c);V0(t,e,n,p,g,r,s,o)}else{let p=be(i);pn(p,a,n,s,o)&&Ed(p,t,e,n,r,s,o);let g=we(i,l);pn(g,a,n,s,o)&&Ed(g,t,e,n,r,s,o)}}var Cw=["x","y","z"];function Z0(i,t,e,n,r,s){fe.setBuffer(i._roots[t]);let o=null;return pn(0,fe.float32Array,n,r,s)&&(o=Rd(0,i,e,n,r,s)),fe.clearBuffer(),o}function Rd(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=fe,l=i*2;if(pe(l,a)){let h=ve(i,c),p=Ee(l,a);return k0(t,e,n,h,p,r,s)}else{let h=xr(i,c),p=Cw[h],x=n.direction[p]>=0,S,_;x?(S=be(i),_=we(i,c)):(S=we(i,c),_=be(i));let v=pn(S,o,n,r,s)?Rd(S,t,e,n,r,s):null;if(v){let M=v.point[p];if(x?M<=o[_+h]:M>=o[_+h+3])return v}let f=pn(_,o,n,r,s)?Rd(_,t,e,n,r,s):null;return v&&f?v.distance<=f.distance?v:f:v||f||null}}var Fu=new ie,ho=new De,fo=new De,Ga=new Pt,J0=new Ue,Ou=new Ue;function $0(i,t,e,n){fe.setBuffer(i._roots[t]);let r=Id(0,i,e,n);return fe.clearBuffer(),r}function Id(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=fe,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),J0.set(e.boundingBox.min,e.boundingBox.max,n),r=J0),pe(c,o)){let u=t.geometry,h=u.index,p=u.attributes.position,g=e.index,x=e.attributes.position,S=ve(i,a),_=Ee(c,o);if(Ga.copy(n).invert(),e.boundsTree)return _e(i,s,Ou),Ou.matrix.copy(Ga),Ou.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Ou.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let m=S*3,f=(_+S)*3;m<f;m+=3)if(Le(fo,m,h,p),fo.needsUpdate=!0,v.intersectsTriangle(fo))return!0;return!1}});{let y=Mr(e);for(let v=S*3,m=(_+S)*3;v<m;v+=3){Le(ho,v,h,p),ho.a.applyMatrix4(Ga),ho.b.applyMatrix4(Ga),ho.c.applyMatrix4(Ga),ho.needsUpdate=!0;for(let f=0,M=y*3;f<M;f+=3)if(Le(fo,f,g,x),fo.needsUpdate=!0,ho.intersectsTriangle(fo))return!0}}}else{let u=be(i),h=we(i,a);return _e(u,s,Fu),!!(r.intersectsBox(Fu)&&Id(u,t,e,n,r)||(_e(h,s,Fu),r.intersectsBox(Fu)&&Id(h,t,e,n,r)))}}var zu=new Pt,Cd=new Ue,Ha=new Ue,Pw=new D,Dw=new D,Lw=new D,Nw=new D;function K0(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Cd.set(t.boundingBox.min,t.boundingBox.max,e),Cd.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,p=bn.getPrimitive(),g=bn.getPrimitive(),x=Pw,S=Dw,_=null,y=null;r&&(_=Lw,y=Nw);let v=1/0,m=null,f=null;return zu.copy(e).invert(),Ha.matrix.copy(zu),i.shapecast({boundsTraverseOrder:M=>Cd.distanceToBox(M),intersectsBounds:(M,d,b)=>b<v&&b<o?(d&&(Ha.min.copy(M.min),Ha.max.copy(M.max),Ha.needsUpdate=!0),!0):!1,intersectsRange:(M,d)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:w=>Ha.distanceToBox(w),intersectsBounds:(w,A,T)=>T<v&&T<o,intersectsRange:(w,A)=>{for(let T=w,R=w+A;T<R;T++){Le(g,3*T,h,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let E=M,I=M+d;E<I;E++){Le(p,3*E,l,c),p.needsUpdate=!0;let L=p.distanceToTriangle(g,x,_);if(L<v&&(S.copy(x),y&&y.copy(_),v=L,m=E,f=T),L<s)return!0}}}});{let b=Mr(t);for(let w=0,A=b;w<A;w++){Le(g,3*w,h,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let T=M,R=M+d;T<R;T++){Le(p,3*T,l,c),p.needsUpdate=!0;let E=p.distanceToTriangle(g,x,_);if(E<v&&(S.copy(x),y&&y.copy(_),v=E,m=T,f=w),E<s)return!0}}}}}),bn.releasePrimitive(p),bn.releasePrimitive(g),v===1/0?null:(n.point?n.point.copy(S):n.point=S.clone(),n.distance=v,n.faceIndex=m,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(zu),S.applyMatrix4(zu),r.distance=S.sub(r.point).length(),r.faceIndex=f),n)}function Q0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,u=i._roots;for(let p=0,g=u.length;p<g;p++)s=u[p],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),h(0,l),l+=s.byteLength;function h(p,g,x=!1){let S=p*2;if(pe(S,a)){let _=ve(p,o),y=Ee(S,a),v=1/0,m=1/0,f=1/0,M=-1/0,d=-1/0,b=-1/0;for(let w=_,A=_+y;w<A;w++){let T=3*i.resolveTriangleIndex(w);for(let R=0;R<3;R++){let E=T+R;E=n?n[E]:E;let I=r.getX(E),L=r.getY(E),B=r.getZ(E);I<v&&(v=I),I>M&&(M=I),L<m&&(m=L),L>d&&(d=L),B<f&&(f=B),B>b&&(b=B)}}return c[p+0]!==v||c[p+1]!==m||c[p+2]!==f||c[p+3]!==M||c[p+4]!==d||c[p+5]!==b?(c[p+0]=v,c[p+1]=m,c[p+2]=f,c[p+3]=M,c[p+4]=d,c[p+5]=b,!0):!1}else{let _=be(p),y=we(p,o),v=x,m=!1,f=!1;if(t){if(!v){let T=_/8+g/32,R=y/8+g/32;m=t.has(T),f=t.has(R),v=!m&&!f}}else m=!0,f=!0;let M=v||m,d=v||f,b=!1;M&&(b=h(_,g,v));let w=!1;d&&(w=h(y,g,v));let A=b||w;if(A)for(let T=0;T<3;T++){let R=_+T,E=y+T,I=c[R],L=c[R+3],B=c[E],O=c[E+3];c[p+T]=I<B?I:B,c[p+T+3]=L>O?L:O}return A}}}function j0(i,t,e,n,r,s,o){fe.setBuffer(i._roots[t]),pn(0,fe.float32Array,n,s,o)&&Pd(0,i,e,n,r,s,o),fe.clearBuffer()}function Pd(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=fe,u=i*2;if(pe(u,c)){let p=ve(i,l),g=Ee(u,c);W0(t,e,n,p,g,r,s,o)}else{let p=be(i);pn(p,a,n,s,o)&&Pd(p,t,e,n,r,s,o);let g=we(i,l);pn(g,a,n,s,o)&&Pd(g,t,e,n,r,s,o)}}var Bw=["x","y","z"];function tx(i,t,e,n,r,s){fe.setBuffer(i._roots[t]);let o=null;return pn(0,fe.float32Array,n,r,s)&&(o=Dd(0,i,e,n,r,s)),fe.clearBuffer(),o}function Dd(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=fe,l=i*2;if(pe(l,a)){let h=ve(i,c),p=Ee(l,a);return X0(t,e,n,h,p,r,s)}else{let h=xr(i,c),p=Bw[h],x=n.direction[p]>=0,S,_;x?(S=be(i),_=we(i,c)):(S=we(i,c),_=be(i));let v=pn(S,o,n,r,s)?Dd(S,t,e,n,r,s):null;if(v){let M=v.point[p];if(x?M<=o[_+h]:M>=o[_+h+3])return v}let f=pn(_,o,n,r,s)?Dd(_,t,e,n,r,s):null;return v&&f?v.distance<=f.distance?v:f:v||f||null}}var Vu=new ie,po=new De,mo=new De,Wa=new Pt,ex=new Ue,ku=new Ue;function nx(i,t,e,n){fe.setBuffer(i._roots[t]);let r=Ld(0,i,e,n);return fe.clearBuffer(),r}function Ld(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=fe,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),ex.set(e.boundingBox.min,e.boundingBox.max,n),r=ex),pe(c,o)){let u=t.geometry,h=u.index,p=u.attributes.position,g=e.index,x=e.attributes.position,S=ve(i,a),_=Ee(c,o);if(Wa.copy(n).invert(),e.boundsTree)return _e(i,s,ku),ku.matrix.copy(Wa),ku.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>ku.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let m=S,f=_+S;m<f;m++)if(Le(mo,3*t.resolveTriangleIndex(m),h,p),mo.needsUpdate=!0,v.intersectsTriangle(mo))return!0;return!1}});{let y=Mr(e);for(let v=S,m=_+S;v<m;v++){let f=t.resolveTriangleIndex(v);Le(po,3*f,h,p),po.a.applyMatrix4(Wa),po.b.applyMatrix4(Wa),po.c.applyMatrix4(Wa),po.needsUpdate=!0;for(let M=0,d=y*3;M<d;M+=3)if(Le(mo,M,g,x),mo.needsUpdate=!0,po.intersectsTriangle(mo))return!0}}}else{let u=be(i),h=we(i,a);return _e(u,s,Vu),!!(r.intersectsBox(Vu)&&Ld(u,t,e,n,r)||(_e(h,s,Vu),r.intersectsBox(Vu)&&Ld(h,t,e,n,r)))}}var Gu=new Pt,Nd=new Ue,Xa=new Ue,Uw=new D,Fw=new D,Ow=new D,zw=new D;function ix(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Nd.set(t.boundingBox.min,t.boundingBox.max,e),Nd.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,p=bn.getPrimitive(),g=bn.getPrimitive(),x=Uw,S=Fw,_=null,y=null;r&&(_=Ow,y=zw);let v=1/0,m=null,f=null;return Gu.copy(e).invert(),Xa.matrix.copy(Gu),i.shapecast({boundsTraverseOrder:M=>Nd.distanceToBox(M),intersectsBounds:(M,d,b)=>b<v&&b<o?(d&&(Xa.min.copy(M.min),Xa.max.copy(M.max),Xa.needsUpdate=!0),!0):!1,intersectsRange:(M,d)=>{if(t.boundsTree){let b=t.boundsTree;return b.shapecast({boundsTraverseOrder:w=>Xa.distanceToBox(w),intersectsBounds:(w,A,T)=>T<v&&T<o,intersectsRange:(w,A)=>{for(let T=w,R=w+A;T<R;T++){let E=b.resolveTriangleIndex(T);Le(g,3*E,h,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let I=M,L=M+d;I<L;I++){let B=i.resolveTriangleIndex(I);Le(p,3*B,l,c),p.needsUpdate=!0;let O=p.distanceToTriangle(g,x,_);if(O<v&&(S.copy(x),y&&y.copy(_),v=O,m=I,f=T),O<s)return!0}}}})}else{let b=Mr(t);for(let w=0,A=b;w<A;w++){Le(g,3*w,h,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let T=M,R=M+d;T<R;T++){let E=i.resolveTriangleIndex(T);Le(p,3*E,l,c),p.needsUpdate=!0;let I=p.distanceToTriangle(g,x,_);if(I<v&&(S.copy(x),y&&y.copy(_),v=I,m=T,f=w),I<s)return!0}}}}}),bn.releasePrimitive(p),bn.releasePrimitive(g),v===1/0?null:(n.point?n.point.copy(S):n.point=S.clone(),n.distance=v,n.faceIndex=m,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(Gu),S.applyMatrix4(Gu),r.distance=S.sub(r.point).length(),r.faceIndex=f),n)}function Bd(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var Hu=new Ue,Wu=new Ve,rx=new D,sx=new Pt,ox=new D,Ud=["getX","getY","getZ"],fi=class i extends hi{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,r=t._roots,s=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=r.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=r,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:r,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let a=new i(e,{...n,[Di]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let u=new xe(t.index,1,!1);e.setIndex(u)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a;function c(l){for(let u=0;u<l.length;u++){let h=l[u],p=new Uint32Array(h),g=new Uint16Array(h);for(let x=0,S=h.byteLength/32;x<S;x++){let _=8*x,y=2*_;pe(y,g)||(p[_+6]=p[_+6]/8-x)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,l=(s?s[t]:t)*3,u=l+0,h=l+1,p=l+2;a&&(u=a[u],h=a[h],p=a[p]);for(let g=0;g<3;g++){let x=o[Ud[g]](u),S=o[Ud[g]](h),_=o[Ud[g]](p),y=x;S<y&&(y=S),_<y&&(y=_);let v=x;S>v&&(v=S),_>v&&(v=_),e[n+g]=y,e[n+g+3]=v}return e}computePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,u=o.offset||0,h=3;o.isInterleavedBufferAttribute&&(h=o.data.stride);let p=["getX","getY","getZ"],g=n.offset;for(let x=t,S=t+e;x<S;x++){let y=(s?s[x]:x)*3,v=(x-g)*6,m=y+0,f=y+1,M=y+2;a&&(m=a[m],f=a[f],M=a[M]),c||(m=m*h+u,f=f*h+u,M=M*h+u);for(let d=0;d<3;d++){let b,w,A;c?(b=o[p[d]](m),w=o[p[d]](f),A=o[p[d]](M)):(b=l[m+d],w=l[f+d],A=l[M+d]);let T=b;w<T&&(T=w),A<T&&(T=A);let R=b;w>R&&(R=w),A>R&&(R=A);let E=(R-T)/2,I=d*2;n[v+I+0]=T+E,n[v+I+1]=E+(Math.abs(T)+E)*no}}return n}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;sx.copy(t.matrixWorld).invert(),Wu.copy(e.ray).applyMatrix4(sx),ox.setFromMatrixScale(t.matrixWorld),rx.copy(Wu.direction).multiply(ox);let s=rx.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let c=this.raycastFirst(Wu,r,o,a);c=Bd(c,t,e),c&&n.push(c)}else{let c=this.raycast(Wu,r,o,a);for(let l=0,u=c.length;l<u;l++){let h=Bd(c[l],t,e);h&&n.push(h)}}return n}refit(t=null){return(this.indirect?Q0:H0)(this,t)}raycast(t,e=Fn,n=0,r=1/0){let s=this._roots,o=[],a=this.indirect?j0:Y0;for(let c=0,l=s.length;c<l;c++)a(this,c,e,t,o,n,r);return o}raycastFirst(t,e=Fn,n=0,r=1/0){let s=this._roots,o=null,a=this.indirect?tx:Z0;for(let c=0,l=s.length;c<l;c++){let u=a(this,c,e,t,n,r);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(t,e){let n=!1,r=this._roots,s=this.indirect?nx:$0;for(let o=0,a=r.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=bn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?q0:G0});return bn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:r,intersectsTriangles:s}=n,o=bn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=bn.getPrimitive(),u=t.geometry.index,h=t.geometry.attributes.position;if(s){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let p=(g,x,S,_,y,v,m,f)=>{for(let M=S,d=S+_;M<d;M++){let b=t.resolveTriangleIndex(M);Le(l,b*3,u,h),l.a.applyMatrix4(e),l.b.applyMatrix4(e),l.c.applyMatrix4(e),l.needsUpdate=!0;for(let w=g,A=g+x;w<A;w++){let T=this.resolveTriangleIndex(w);if(Le(o,T*3,a,c),o.needsUpdate=!0,s(o,l,T,b,y,v,m,f))return!0}}return!1};if(r){let g=r;r=function(x,S,_,y,v,m,f,M){return g(x,S,_,y,v,m,f,M)?!0:p(x,S,_,y,v,m,f,M)}}else r=p}return super.bvhcast(t,e,{intersectsRanges:r})}intersectsBox(t,e){return Hu.set(t.min,t.max,e),Hu.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Hu.intersectsBox(n),intersectsTriangle:n=>Hu.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},r={},s=0,o=1/0){return(this.indirect?ix:K0)(this,t,e,n,r,s,o)}closestPointToPoint(t,e={},n=0,r=1/0){return C0(this,t,e,n,r)}};var Vw=parseInt("188")>=188,ax=new Pt,go=new Ve,cx=new $n(()=>new Ae),Fd=new D,lx=new D,Xu=new ie,Od=new D,ux=["getX","getY","getZ"],qu=class extends hi{get primitiveStride(){return 2}writePrimitiveBounds(t,e,n){let r=this._indirectBuffer,{geometry:s,primitiveStride:o}=this,a=s.attributes.position,c=s.index,u=(r?r[t]:t)*o,h=hx(this,u);c&&(u=c.getX(u),h=c.getX(h));for(let p=0;p<3;p++){let g=a[ux[p]](u),x=a[ux[p]](h),S=g<x?g:x,_=g>x?g:x;e[n+p]=S,e[n+p+3]=_}return e}shapecast(t){let e=cx.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsLine,scratchPrimitive:e,iterate:kw});return cx.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{matrixWorld:r}=t,{firstHitOnly:s}=e;ax.copy(r).invert(),go.copy(e.ray).applyMatrix4(ax);let o=e.params.Line.threshold,a=Vw?r.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,c=o/a,l=c*c,u=null,h=1/0;return this.shapecast({boundsTraverseOrder:p=>p.distanceToPoint(go.origin),intersectsBounds:p=>{if(Xu.copy(p).expandByScalar(c),s){if(!go.intersectBox(Xu,Od))return 0;let g;return Xu.containsPoint(go.origin)?g=0:(Od.applyMatrix4(r),g=e.ray.origin.distanceTo(Od)),g<h?1:0}else return go.intersectsBox(Xu)?1:0},intersectsLine:(p,g)=>{if(go.distanceSqToSegment(p.start,p.end,Fd,lx)>l)return;Fd.applyMatrix4(t.matrixWorld);let S=e.ray.origin.distanceTo(Fd);S<e.near||S>e.far||s&&S>=h||(h=S,g=this.resolvePrimitiveIndex(g),u={distance:S,point:lx.clone().applyMatrix4(r),index:g*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:t},s||n.push(u))}}),s&&u&&n.push(u),n}},Yu=class extends qu{get primitiveStride(){return 1}constructor(t,e={}){e={...e,indirect:!0},super(t,e)}init(t){let{offset:e,count:n}=bd(this.geometry,t.range,1);this._loopStart=e,this._loopEnd=e+n,super.init(t)}},zd=class extends Yu{getRootRanges(...t){let e=super.getRootRanges(...t);return e.forEach(n=>n.count=Math.max(n.count-1,0)),e}};function kw(i,t,e,n,r,s,o){let{geometry:a,primitiveStride:c}=e,{index:l}=a,u=a.attributes.position;for(let h=i,p=t+i;h<p;h++){let x=e.resolvePrimitiveIndex(h)*c,S=hx(e,x);if(l&&(x=l.getX(x),S=l.getX(S)),o.start.fromBufferAttribute(u,x),o.end.fromBufferAttribute(u,S),n(o,h,r,s))return!0}return!1}function hx(i,t){let e=t+1;return e===i._loopEnd?i._loopStart:e}var Gw=parseInt("188")>=188,fx=new Pt,jr=new Ve,dx=new $n(()=>new D),Zu=new ie,Vd=new D,kd=class extends hi{get primitiveStride(){return 1}writePrimitiveBounds(t,e,n){let r=this._indirectBuffer,{geometry:s}=this,o=s.attributes.position,a=s.index,c=r?r[t]:t;a&&(c=a.getX(c));let l=o.getX(c),u=o.getY(c),h=o.getZ(c);return e[n+0]=l,e[n+1]=u,e[n+2]=h,e[n+3]=l,e[n+4]=u,e[n+5]=h,e}shapecast(t){let e=dx.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsPoint,scratchPrimitive:e,iterate:Hw});return dx.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{geometry:r}=this,{matrixWorld:s}=t,{firstHitOnly:o}=e;fx.copy(s).invert(),jr.copy(e.ray).applyMatrix4(fx);let a=e.params.Points.threshold,c=Gw?s.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,l=a/c,u=l*l,h=null,p=1/0;return this.shapecast({boundsTraverseOrder:g=>g.distanceToPoint(jr.origin),intersectsBounds:g=>{if(Zu.copy(g).expandByScalar(l),o){if(!jr.intersectBox(Zu,Vd))return 0;let x;return Zu.containsPoint(jr.origin)?x=0:(Vd.applyMatrix4(s),x=e.ray.origin.distanceTo(Vd)),x<p?1:0}else return jr.intersectsBox(Zu)?1:0},intersectsPoint:(g,x)=>{let S=jr.distanceSqToPoint(g);if(S<u){let _=new D;jr.closestPointToPoint(g,_),_.applyMatrix4(s);let y=e.ray.origin.distanceTo(_);if(y<e.near||y>e.far||o&&y>=p)return;p=y,x=this.resolvePrimitiveIndex(x),h={distance:y,distanceToRay:Math.sqrt(S),point:_,index:r.index?r.index.getX(x):x,face:null,faceIndex:null,barycoord:null,object:t},o||n.push(h)}}}),o&&h&&n.push(h),n}};function Hw(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let p=e.resolvePrimitiveIndex(u),g=c?c.array[p]:p;if(o.fromBufferAttribute(l,g),n(o,u,r,s))return!0}return!1}function px(i,t){if(i.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)t(e);else if(i.isBatchedMesh){let{instanceCount:e,maxInstanceCount:n}=i,r=0;for(let s=0;s<n&&r<e;s++)Ww(i,s)&&(t(s),r++)}else t(0)}function Ww(i,t){try{return i.getVisibleAt(t),!0}catch{return!1}}var Qn=new ge,nn=new Pt,qa=new Pt,mx=new ie,xo=new en,Ki=new D,Ya=new Ve,jn=new se,gx={},Za=class extends Jr{constructor(t,e={}){e={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(t)?new Pt:t.matrixWorld,targetLeafSize:1,...e},super();let n=new Set;_x(t,n);let r=Array.from(n),s=Math.ceil(Math.log2(r.length)),o=(1<<s)-1;this.objects=r,this.idBits=s,this.idMask=o,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=e.precise,this.includeInstances=e.includeInstances,this.matrixWorld=e.matrixWorld,this.init(e)}getObjectFromId(t){let{idMask:e,objects:n}=this,r=Hd(t,e);return n[r]}getInstanceFromId(t){let{idMask:e,idBits:n}=this;return Wd(t,n,e)}init(t){let{objects:e,idBits:n,matrixWorld:r}=this;qa.copy(r).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(e)),this._fillPrimitiveBuffer(e,n,this.primitiveBuffer),super.init(t)}refit(...t){qa.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,n){let{primitiveBuffer:r}=this;this._getPrimitiveBoundingBox(r[t],qa,mx);let{min:s,max:o}=mx;e[n+0]=s.x,e[n+1]=s.y,e[n+2]=s.z,e[n+3]=o.x,e[n+4]=o.y,e[n+5]=o.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(t){return super.shapecast({...t,intersectsPrimitive:t.intersectsObject,scratchPrimitive:null,iterate:Xw})}raycast(t,e=[]){let{matrixWorld:n,includeInstances:r}=this,{firstHitOnly:s}=t,o=[];qa.copy(n).invert(),Ya.copy(t.ray).applyMatrix4(qa);let a=1/0,c=null;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(Ya.origin),intersectsBounds:l=>{if(s){if(!Ya.intersectBox(l,Ki))return 0;let u;return l.containsPoint(Ya.origin)?u=0:(Ki.applyMatrix4(n),u=t.ray.origin.distanceTo(Ki)),u<a?1:0}else return Ya.intersectsBox(l)?1:0},intersectsObject(l,u){if(l.visible){if(o.length=0,l.isInstancedMesh&&r)jn.geometry=l.geometry,jn.material=l.material,l.getMatrixAt(u,jn.matrixWorld),jn.matrixWorld.premultiply(l.matrixWorld),jn.raycast(t,o),o.forEach(h=>{h.object=l,h.instanceId=u}),jn.material=null;else if(l.isBatchedMesh&&r){if(!l.getVisibleAt(u))return;let h=l.getGeometryIdAt(u),p=l.getGeometryRangeAt(h,gx);Qn.index=l.geometry.index,Qn.attributes=l.geometry.attributes,Qn.setDrawRange(p.start,p.count),jn.geometry=Qn,jn.material=l.material,l.getMatrixAt(u,jn.matrixWorld),jn.matrixWorld.premultiply(l.matrixWorld),jn.raycast(t,o),o.forEach(g=>{g.object=l,g.batchId=u}),jn.material=null,Qn.index=null,Qn.attributes=null,Qn.setDrawRange(0,1/0)}else l.raycast(t,o);s?o.forEach(h=>{h.distance<a&&(a=h.distance,c=h)}):e.push(...o)}}}),s&&c&&e.push(c),e}_getPrimitiveBoundingBox(t,e,n){let{objects:r,idMask:s,idBits:o,precise:a,includeInstances:c}=this,l=Hd(t,s),u=Wd(t,o,s),h=r[l];if(!c&&(h.isInstancedMesh||h.isBatchedMesh))h.boundingBox||h.computeBoundingBox(),h.boundingSphere||h.computeBoundingSphere(),nn.copy(h.matrixWorld).premultiply(e),xo.copy(h.boundingSphere).applyMatrix4(nn),n.copy(h.boundingBox).applyMatrix4(nn),Gd(n,xo);else if(a)if(h.isInstancedMesh)h.getMatrixAt(u,nn),nn.premultiply(h.matrixWorld).premultiply(e),xx(h.geometry,nn,n);else if(h.isBatchedMesh){let p=h.getGeometryIdAt(u),g=h.getGeometryRangeAt(p,gx);Qn.index=h.geometry.index,Qn.attributes=h.geometry.attributes,Qn.setDrawRange(g.start,g.count),h.getMatrixAt(u,nn),nn.premultiply(h.matrixWorld).premultiply(e),xx(Qn,nn,n),Qn.attributes=null}else nn.copy(h.matrixWorld).premultiply(e),n.setFromObject(h,!0).applyMatrix4(e);else if(h.isInstancedMesh)h.geometry.boundingBox||h.geometry.computeBoundingBox(),h.geometry.boundingSphere||h.geometry.computeBoundingSphere(),h.getMatrixAt(u,nn),nn.premultiply(h.matrixWorld).premultiply(e),xo.copy(h.geometry.boundingSphere).applyMatrix4(nn),n.copy(h.geometry.boundingBox).applyMatrix4(nn),Gd(n,xo);else if(h.isBatchedMesh){let p=h.getGeometryIdAt(u);h.getMatrixAt(u,nn),nn.premultiply(h.matrixWorld).premultiply(e),h.getBoundingSphereAt(p,xo).applyMatrix4(nn),h.getBoundingBoxAt(p,n).applyMatrix4(nn),Gd(n,xo)}else n.setFromObject(h,!1).applyMatrix4(e)}_countPrimitives(t){let{includeInstances:e}=this,n=0;return t.forEach(r=>{if(r.isInstancedMesh&&e)n+=r.count;else if(r.isBatchedMesh&&e){if(!("instanceCount"in r))throw new Error("ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.");n+=r.instanceCount}else n++}),n}_fillPrimitiveBuffer(t,e,n){let{includeInstances:r}=this,s=0;t.forEach((o,a)=>{r?px(o,c=>{n[s]=c<<e|a,s++}):(n[s]=a,s++)})}};function Hd(i,t){return i&t}function Wd(i,t,e){return(i&~e)>>>t}function _x(i,t=new Set){Array.isArray(i)?i.forEach(e=>_x(e,t)):i.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function xx(i,t,e){e.makeEmpty();let n=i.drawRange,r=i.index,s=i.attributes.position,o=n.start,a=r?r.count:s.count,c=Math.min(a-o,n.count);for(let l=o,u=o+c;l<u;l++){let h=l;r&&(h=r.getX(h)),Ki.fromBufferAttribute(s,h).applyMatrix4(t),e.expandByPoint(Ki)}return e}function Xw(i,t,e,n,r,s){let{primitiveBuffer:o,objects:a,idMask:c,idBits:l}=e;for(let u=i,h=t+i;u<h;u++){let p=o[u],g=Hd(p,c),x=Wd(p,l,c),S=a[g];if(n(S,x,r,s))return!0}return!1}function Gd(i,t){Ki.copy(t.center).addScalar(-t.radius),i.min.max(Ki),Ki.copy(t.center).addScalar(t.radius),i.max.min(Ki)}var yx=new D,vx=new D,Mx=new D,Qi=new Ve,Sx=new Pt,ts=new D,Xd=new D,qw=["x","y","z"],Ju=parseInt("188")>=169,Yw=parseInt("188")<=161,$u=new et,Ku=new et,Qu=new et,bx=new D,wx=new D,Tx=new D,qd=class extends hi{get primitiveStride(){return 3}constructor(t,e={}){if(!t.isMesh)throw new Error("SkinnedMeshBVH: First argument must be a Mesh.");super(t.geometry,{...e,[Di]:!0}),this.mesh=t,e[Di]||this.init(e)}writePrimitiveBounds(t,e,n){let{mesh:r,geometry:s}=this,o=this._indirectBuffer,a=s.index?s.index.array:null,l=(o?o[t]:t)*3,u=l+0,h=l+1,p=l+2;a&&(u=a[u],h=a[h],p=a[p]),r.getVertexPosition(u,yx),r.getVertexPosition(h,vx),r.getVertexPosition(p,Mx);for(let g=0;g<3;g++){let x=qw[g],S=yx[x],_=vx[x],y=Mx[x],v=S;_<v&&(v=_),y<v&&(v=y);let m=S;_>m&&(m=_),y>m&&(m=y),e[n+g]=v,e[n+g+3]=m}return e}shapecast(t){let e=new De;return super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:Zw})}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;let{matrixWorld:s}=t,{firstHitOnly:o}=e;Sx.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(Sx);let a=null,c=1/0;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(Qi.origin),intersectsBounds:l=>{if(o){if(!Qi.intersectBox(l,Xd))return 0;let u;return l.containsPoint(Qi.origin)?u=0:(Xd.applyMatrix4(s),u=e.ray.origin.distanceTo(Xd)),u<c?1:0}else return Qi.intersectsBox(l)?1:0},intersectsTriangle:(l,u)=>{let h=null;if(r.side===Fn?h=Qi.intersectTriangle(l.a,l.b,l.c,!0,ts):r.side===ke?h=Qi.intersectTriangle(l.c,l.b,l.a,!0,ts):h=Qi.intersectTriangle(l.a,l.b,l.c,!1,ts),!h)return;h=h.clone().applyMatrix4(s);let p=e.ray.origin.distanceTo(h);if(p>=e.near&&p<=e.far){if(o&&p>=c)return;let{geometry:g}=this,{index:x}=g,S=this.resolvePrimitiveIndex(u),_=S*3,y=_+0,v=_+1,m=_+2;x&&(y=x.array[y],v=x.array[v],m=x.array[m]);let f={distance:p,point:h.clone(),object:t,uv:null,uv1:null,normal:null,face:{a:y,b:v,c:m,normal:me.getNormal(l.a,l.b,l.c,new D),materialIndex:0},faceIndex:S};if(Ju){let w=new D;me.getBarycoord(ts,l.a,l.b,l.c,w),f.barycoord=w}let M=g.attributes.uv,d=g.attributes.uv1,b=g.attributes.normal;if(M){$u.fromBufferAttribute(M,y),Ku.fromBufferAttribute(M,v),Qu.fromBufferAttribute(M,m),f.uv=new et;let w=me.getInterpolation(ts,l.a,l.b,l.c,$u,Ku,Qu,f.uv);Ju||(f.uv=w)}if(d){$u.fromBufferAttribute(d,y),Ku.fromBufferAttribute(d,v),Qu.fromBufferAttribute(d,m),f.uv1=new et;let w=me.getInterpolation(ts,l.a,l.b,l.c,$u,Ku,Qu,f.uv1);Ju||(f.uv1=w),Yw&&(f.uv2=f.uv1)}if(b){bx.fromBufferAttribute(b,y),wx.fromBufferAttribute(b,v),Tx.fromBufferAttribute(b,m),f.normal=new D;let w=me.getInterpolation(ts,l.a,l.b,l.c,bx,wx,Tx,f.normal);f.normal.dot(Qi.direction)>0&&f.normal.multiplyScalar(-1),Ju||(f.normal=w)}c=f.distance,a=f,o||n.push(f)}}}),o&&a&&n.push(a),n}};function Zw(i,t,e,n,r,s,o){let{mesh:a,geometry:c}=e,l=c.index?c.index.array:null;for(let u=i,h=t+i;u<h;u++){let p=e.resolvePrimitiveIndex(u),g=3*p+0,x=3*p+1,S=3*p+2;if(l&&(g=l[g],x=l[x],S=l[S]),a.getVertexPosition(g,o.a),a.getVertexPosition(x,o.b),a.getVertexPosition(S,o.c),o.needsUpdate=!0,n(o,u,r,s))return!0}return!1}var Ja=new ie,Ax=new Pt,Yd=new D,Zd=class extends $e{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return se.prototype.getVertexPosition.call(this,...t)}constructor(t,e,n=10,r=0){super(),this.material=e,this.geometry=new ge,this.name="BVHRootHelper",this.depth=n,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=r}raycast(){}intersectsFrustum(t){return t.intersectsObject(this)}update(){let t=this.bvh;this.geometry.dispose(),this.visible=!1,t&&(this.geometry=this.getGeometry(t),this.visible=!0)}getGeometry(t){let e=this._group,n=null;if(e!==-1)n=this.getBVHBoundPositions(t,e);else{let o=t._roots.map((l,u)=>this.getBVHBoundPositions(t,u)),a=o.reduce((l,u)=>l+u.length,0);n=new Float32Array(a);let c=0;o.forEach(l=>{n.set(l,c),c+=l.length})}let r=this.getBVHBoundIndices(n),s=new ge;return s.setIndex(new xe(r,1,!1)),s.setAttribute("position",new xe(n,3,!1)),s}getBVHBoundIndices(t){let e=t.length/24,n,r;this.displayEdges?r=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):r=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),t.length>65535?n=new Uint32Array(r.length*e):n=new Uint16Array(r.length*e);let s=r.length;for(let o=0;o<e;o++){let a=o*8,c=o*s;for(let l=0;l<s;l++)n[c+l]=a+r[l]}return n}getBVHBoundPositions(t,e=0,n=null){let r=this.depth-1,s=this.displayParents,o=0;t.traverse((l,u,h)=>{if(_e(0,h,Ja),Ja.isEmpty())return!0;if(l>=r||u)return o++,!0;s&&o++},e);let a=0,c=new Float32Array(24*o);return t.traverse((l,u,h)=>{if(_e(0,h,Ja),Ja.isEmpty())return!0;let p=l>=r||u;if(p||s){let{min:g,max:x}=Ja;for(let S=-1;S<=1;S+=2){let _=S<0?g.x:x.x;for(let y=-1;y<=1;y+=2){let v=y<0?g.y:x.y;for(let m=-1;m<=1;m+=2){let f=m<0?g.z:x.z;Yd.set(_,v,f),n&&Yd.applyMatrix4(n),Yd.toArray(c,a),a+=3}}}return p}},e),c}},Jd=class i extends Oe{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}get objectIndex(){return console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId}set objectIndex(t){console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId=t}constructor(t=null,e=null,n=10){t instanceof fi&&(n=e||10,e=t,t=null),typeof e=="number"&&(n=e,e=null),super(),this.name="BVHHelper",this.depth=n,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this.displayChildBVHs=!1,this._roots=[],this._childHelpers=[];let r=new Us({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),s=new Ns({color:65416,transparent:!0,opacity:.3,depthWrite:!1});s.color=r.color,this.edgeMaterial=r,this.meshMaterial=s,this.update()}update(){let t=this.mesh,e=this.instanceId,n=this.bvh||t.boundsTree||t.geometry&&t.geometry.boundsTree||null;if(t&&t.isBatchedMesh&&t.boundsTrees&&!n&&e>=0){let c=(t._drawInfo||t._instanceInfo)[e];c&&(n=t.boundsTrees[c.geometryIndex]||n)}let r=n?n._roots.length:0;for(;this._roots.length>r;){let c=this._roots.pop();c.geometry.dispose(),this.remove(c)}for(let c=0;c<r;c++){let{depth:l,edgeMaterial:u,meshMaterial:h,displayParents:p,displayEdges:g}=this;if(c>=this._roots.length){let S=new Zd(n,u,l,c);this.add(S),this._roots.push(S)}let x=this._roots[c];x.bvh=n,x.depth=l,x.displayParents=p,x.displayEdges=g,x.material=g?u:h,x.update()}let s=this._childHelpers,o=this.displayChildBVHs&&n instanceof Za?n.primitiveBuffer:[],a=o.length;for(;s.length>a;){let c=s.pop();c._disposeGeometry(),this.remove(c)}for(let c=0;c<a;c++){let l=n.getObjectFromId(o[c]);if(c>=s.length){let h=new i(l,this.depth);h.edgeMaterial.dispose(),h.meshMaterial.dispose(),h.edgeMaterial=this.edgeMaterial,h.meshMaterial=this.meshMaterial,this.add(h),s.push(h)}let u=s[c];u.mesh=l,u.instanceId=n.getInstanceFromId(o[c]),u.depth=this.depth,u.displayParents=this.displayParents,u.displayEdges=this.displayEdges,u.update()}}updateMatrixWorld(...t){let e=this.mesh,n=this.parent,r=this.instanceId;e!==null&&(e.updateWorldMatrix(!0,!1),n?this.matrix.copy(n.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&r>=0&&(e.getMatrixAt(r,Ax),this.matrix.multiply(Ax)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new i().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose(),this._disposeGeometry()}_disposeGeometry(){this._roots.forEach(t=>t.geometry.dispose()),this._childHelpers.forEach(t=>t._disposeGeometry())}};var $d=new ie,$a=new ie;function Ex(i){switch(typeof i){case"number":return 8;case"string":return i.length*2;case"boolean":return 4;default:return 0}}function Jw(i){return/(Uint|Int|Float)(8|16|32)Array/.test(i.constructor.name)}function $w(i,t){let e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return i.traverse((n,r,s,o,a)=>{let c=s[3]-s[0],l=s[4]-s[1],u=s[5]-s[2],h=2*(c*l+l*u+u*c);e.nodeCount++,r?(e.leafNodeCount++,e.depth.min=Math.min(n,e.depth.min),e.depth.max=Math.max(n,e.depth.max),e.primitives.min=Math.min(a,e.primitives.min),e.primitives.max=Math.max(a,e.primitives.max),e.surfaceAreaScore+=h*1.25*a):(e.splits[o]++,e.surfaceAreaScore+=h*1)},t),e.primitives.min===1/0&&(e.primitives.min=0,e.primitives.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function Rx(i){return i._roots.map((t,e)=>$w(i,e))}function Ix(i){let t=new Set,e=[i],n=0;for(;e.length;){let r=e.pop();if(!t.has(r)){t.add(r);for(let s in r){if(!Object.hasOwn(r,s))continue;n+=Ex(s);let o=r[s];o&&(typeof o=="object"||typeof o=="function")?Jw(o)||Du()&&o instanceof SharedArrayBuffer||o instanceof ArrayBuffer?n+=o.byteLength:e.push(o):n+=Ex(o)}}}return n}function Cx(i){let t=[],e=new Float32Array(6),n=!0;return i.traverse((r,s,o,a,c)=>{let l={depth:r,isLeaf:s,boundingData:o,offset:a,count:c};t[r]=l,_e(0,o,$d);let u=t[r-1];if(s){i.writePrimitiveRangeBounds(a,c,e,0),$a.min.set(e[0],e[1],e[2]),$a.max.set(e[3],e[4],e[5]);let h=$d.containsBox($a);console.assert(h,"Leaf bounds does not fully contain primitives."),n=n&&h}if(u){_e(0,u.boundingData,$a);let h=$a.containsBox($d);console.assert(h,"Parent bounds does not fully contain child."),n=n&&h}}),n}function Px(i){let t=[];return i.traverse((e,n,r,s,o)=>{let a={bounds:_e(0,r,new ie)};n?(a.count=o,a.offset=s):(a.left=null,a.right=null),t[e]=a;let c=t[e-1];c&&(c.left===null?c.left=a:c.right=a)}),t[0]}var Kw=parseInt("188")>=166,_o={Mesh:se.prototype.raycast,Line:ar.prototype.raycast,LineSegments:Fs.prototype.raycast,LineLoop:Os.prototype.raycast,Points:zs.prototype.raycast,BatchedMesh:Zo.prototype.raycast},sn=new se,ju=[];function Qw(i,t){if(this.isBatchedMesh)jw.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof se)n=_o.Mesh;else if(this instanceof Fs)n=_o.LineSegments;else if(this instanceof Os)n=_o.LineLoop;else if(this instanceof ar)n=_o.Line;else if(this instanceof zs)n=_o.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function jw(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;sn.material=this.material,sn.geometry=this.geometry;let o=sn.geometry.boundsTree,a=sn.geometry.drawRange;sn.geometry.boundingSphere===null&&(sn.geometry.boundingSphere=new en);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if(sn.geometry.boundsTree=e[u],this.getMatrixAt(c,sn.matrixWorld).premultiply(s),!sn.geometry.boundsTree){this.getBoundingBoxAt(u,sn.geometry.boundingBox),this.getBoundingSphereAt(u,sn.geometry.boundingSphere);let h=r[u];sn.geometry.setDrawRange(h.start,h.count)}sn.raycast(i,ju);for(let h=0,p=ju.length;h<p;h++){let g=ju[h];g.object=this,g.batchId=c,t.push(g)}ju.length=0}sn.geometry.boundsTree=o,sn.geometry.drawRange=a,sn.material=null,sn.geometry=null}else _o.BatchedMesh.call(this,i,t)}function tT(i={}){let{type:t=fi}=i;return this.boundsTree=new t(this,i),this.boundsTree}function eT(){this.boundsTree=null}function nT(i=-1,t={}){if(!Kw)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t={...t,range:null};let e=this._drawRanges||this._geometryInfo,n=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(n).fill(null));let r=this.boundsTrees;for(;r.length<n;)r.push(null);if(i<0){for(let s=0;s<n;s++)t.range=e[s],r[s]=new fi(this.geometry,t);return r}else return i<e.length&&(t.range=e[i],r[i]=new fi(this.geometry,t)),r[i]||null}function iT(i=-1){i<0?this.boundsTrees.fill(null):i<this.boundsTrees.length&&(this.boundsTrees[i]=null)}function rT(i){switch(i){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function sT(i){switch(i){case 1:return Js;case 2:return Ii;case 3:return Je;case 4:return Je}}function Dx(i){switch(i){case 1:return Yr;case 2:return mr;case 3:return gr;case 4:return gr}}var yo=class extends Dn{constructor(){super(),this.minFilter=Se,this.magFilter=Se,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,n=t.itemSize,r=t.count;if(e!==null){if(n*r%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=r*n/e}let s=t.itemSize,o=t.count,a=t.normalized,c=t.array.constructor,l=c.BYTES_PER_ELEMENT,u=this._forcedType,h=s;if(u===null)switch(c){case Float32Array:u=Ne;break;case Uint8Array:case Uint16Array:case Uint32Array:u=Ke;break;case Int8Array:case Int16Array:case Int32Array:u=Zi;break}let p,g,x,S,_=rT(s);switch(u){case Ne:x=1,g=sT(s),a&&l===1?(S=c,_+="8",c===Uint8Array?p=rn:(p=Zs,_+="_SNORM")):(S=Float32Array,_+="32F",p=Ne);break;case Zi:_+=l*8+"I",x=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=Dx(s),l===1?(S=Int8Array,p=Zs):l===2?(S=Int16Array,p=Sa):(S=Int32Array,p=Zi);break;case Ke:_+=l*8+"UI",x=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=Dx(s),l===1?(S=Uint8Array,p=rn):l===2?(S=Uint16Array,p=pr):(S=Uint32Array,p=Ke);break}h===3&&(g===Je||g===gr)&&(h=4);let y=Math.ceil(Math.sqrt(o))||1,v=h*y*y,m=new S(v),f=t.normalized;t.normalized=!1;for(let M=0;M<o;M++){let d=h*M;m[d]=t.getX(M)/x,s>=2&&(m[d+1]=t.getY(M)/x),s>=3&&(m[d+2]=t.getZ(M)/x,h===4&&(m[d+3]=1)),s>=4&&(m[d+3]=t.getW(M)/x)}t.normalized=f,this.internalFormat=_,this.format=g,this.type=p,this.image.width=y,this.image.height=y,this.image.data=m,this.needsUpdate=!0,this.dispose(),t.itemSize=n,t.count=r}},Ka=class extends yo{constructor(){super(),this._forcedType=Ke}},Kd=class extends yo{constructor(){super(),this._forcedType=Zi}},Qa=class extends yo{constructor(){super(),this._forcedType=Ne}};var Qd=class{constructor(){this.index=new Ka,this.position=new Qa,this.bvhBounds=new Dn,this.bvhContents=new Dn,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(aT(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let n=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let r=Sd(Ba(e));this._cachedIndexAttr=new xe(r,1,!1)}oT(e,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:n,bvhContents:r}=this;t&&t.dispose(),e&&e.dispose(),n&&n.dispose(),r&&r.dispose()}};function oT(i,t,e){let n=e.array,r=i.index?i.index.array:null;for(let s=0,o=t.length;s<o;s++){let a=3*s,c=3*t[s];for(let l=0;l<3;l++)n[a+l]=r?r[c+l]:c+l}}function aT(i,t,e){let n=i._roots;if(n.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let r=n[0],s=new Uint16Array(r),o=new Uint32Array(r),a=new Float32Array(r),c=r.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*l*l),h=Math.ceil(Math.sqrt(c)),p=new Uint32Array(2*h*h);for(let g=0;g<c;g++){let x=g*32/4,S=x*2,_=x;for(let y=0;y<3;y++)u[8*g+0+y]=a[_+0+y],u[8*g+4+y]=a[_+3+y];if(pe(S,s)){let y=Ee(S,s),v=ve(x,o),m=-65536|y;p[g*2+0]=m,p[g*2+1]=v}else{let y=o[x+6],v=xr(x,o);p[g*2+0]=v,p[g*2+1]=y}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=Je,t.type=Ne,t.internalFormat="RGBA32F",t.minFilter=Se,t.magFilter=Se,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=p,e.image.width=h,e.image.height=h,e.format=mr,e.type=Ke,e.internalFormat="RG32UI",e.minFilter=Se,e.magFilter=Se,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}var es=new D,ns=new D,is=new D,Lx=new ue,th=new D,jd=new D,Nx=new ue,Bx=new ue,eh=new Pt,Ux=new Pt;function ja(i,t){if(!i&&!t)return;let e=i.count===t.count,n=i.normalized===t.normalized,r=i.array.constructor===t.array.constructor,s=i.itemSize===t.itemSize;if(!e||!n||!r||!s)throw new Error}function tc(i,t=null){let e=i.array.constructor,n=i.normalized,r=i.itemSize,s=t===null?i.count:t;return new xe(new e(r*s),r,n)}function Ox(i,t,e=0){if(i.isInterleavedBufferAttribute){let n=i.itemSize;for(let r=0,s=i.count;r<s;r++){let o=r+e;t.setX(o,i.getX(r)),n>=2&&t.setY(o,i.getY(r)),n>=3&&t.setZ(o,i.getZ(r)),n>=4&&t.setW(o,i.getW(r))}}else{let n=t.array,r=n.constructor,s=n.BYTES_PER_ELEMENT*i.itemSize*e;new r(n.buffer,s,i.array.length).set(i.array)}}function cT(i,t,e){let n=i.elements,r=t.elements;for(let s=0,o=r.length;s<o;s++)n[s]+=r[s]*e}function Fx(i,t,e){let n=i.skeleton,r=i.geometry,s=n.bones,o=n.boneInverses;Nx.fromBufferAttribute(r.attributes.skinIndex,t),Bx.fromBufferAttribute(r.attributes.skinWeight,t),eh.elements.fill(0);for(let a=0;a<4;a++){let c=Bx.getComponent(a);if(c!==0){let l=Nx.getComponent(a);Ux.multiplyMatrices(s[l].matrixWorld,o[l]),cT(eh,Ux,c)}}return eh.multiply(i.bindMatrix).premultiply(i.bindMatrixInverse),e.transformDirection(eh),e}function tp(i,t,e,n,r){th.set(0,0,0);for(let s=0,o=i.length;s<o;s++){let a=t[s],c=i[s];a!==0&&(jd.fromBufferAttribute(c,n),e?th.addScaledVector(jd,a):th.addScaledVector(jd.sub(r),a))}r.add(th)}function lT(i,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new ge){let n=i[0].index!==null,{useGroups:r=!1,updateIndex:s=!1,skipAttributes:o=[]}=t,a=new Set(Object.keys(i[0].attributes)),c={},l=0;e.clearGroups();for(let u=0;u<i.length;++u){let h=i[u],p=0;if(n!==(h.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let g in h.attributes){if(!a.has(g))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.');c[g]===void 0&&(c[g]=[]),c[g].push(h.attributes[g]),p++}if(p!==a.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(r){let g;if(n)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(l,g,u),l+=g}}if(n){let u=!1;if(!e.index){let h=0;for(let p=0;p<i.length;++p)h+=i[p].index.count;e.setIndex(new xe(new Uint32Array(h),1,!1)),u=!0}if(s||u){let h=e.index,p=0,g=0;for(let x=0;x<i.length;++x){let S=i[x],_=S.index;if(o[x]!==!0)for(let y=0;y<_.count;++y)h.setX(p,_.getX(y)+g),p++;g+=S.attributes.position.count}}}for(let u in c){let h=c[u];if(!(u in e.attributes)){let x=0;for(let S in h)x+=h[S].count;e.setAttribute(u,tc(c[u][0],x))}let p=e.attributes[u],g=0;for(let x=0,S=h.length;x<S;x++){let _=h[x];o[x]!==!0&&Ox(_,p,g),g+=_.count}}return e}function uT(i,t){if(i===null||t===null)return i===t;if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hT(i){let{index:t,attributes:e}=i;if(t)for(let n=0,r=t.count;n<r;n+=3){let s=t.getX(n),o=t.getX(n+2);t.setX(n,o),t.setX(n+2,s)}else for(let n in e){let r=e[n],s=r.itemSize;for(let o=0,a=r.count;o<a;o+=3)for(let c=0;c<s;c++){let l=r.getComponent(o,c),u=r.getComponent(o+2,c);r.setComponent(o,c,u),r.setComponent(o+2,c,l)}}return i}var ep=class{constructor(t){this.matrixWorld=new Pt,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){let t=this.mesh,e=t.geometry,n=t.skeleton,r=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=r,n){n.boneTexture||n.computeBoneTexture(),n.update();let s=n.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==s.length?this.boneMatrices=s.slice():this.boneMatrices.set(s)}else this.boneMatrices=null}didChange(){let t=this.mesh,e=t.geometry,n=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&uT(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===n)}},np=class{constructor(t){Array.isArray(t)||(t=[t]);let e=[];t.forEach(n=>{n.traverseVisible(r=>{r.isMesh&&e.push(r)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new ge),this._diffMap=new WeakMap}getMaterials(){let t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new ge){let e=[],{meshes:n,useGroups:r,_intermediateGeometry:s,_diffMap:o}=this;for(let a=0,c=n.length;a<c;a++){let l=n[a],u=s[a],h=o.get(l);!h||h.didChange(l)?(this._convertToStaticGeometry(l,u),e.push(!1),h?h.update():o.set(l,new ep(l))):e.push(!0)}if(s.length===0){t.setIndex(null);let a=t.attributes;for(let c in a)t.deleteAttribute(c);for(let c in this.attributes)t.setAttribute(this.attributes[c],new xe(new Float32Array(0),4,!1))}else lT(s,{useGroups:r,skipAttributes:e},t);for(let a in t.attributes)t.attributes[a].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new ge){let n=t.geometry,r=this.applyWorldTransforms,s=this.attributes.includes("normal"),o=this.attributes.includes("tangent"),a=n.attributes,c=e.attributes;!e.index&&n.index&&(e.index=n.index.clone()),c.position||e.setAttribute("position",tc(a.position)),s&&!c.normal&&a.normal&&e.setAttribute("normal",tc(a.normal)),o&&!c.tangent&&a.tangent&&e.setAttribute("tangent",tc(a.tangent)),ja(n.index,e.index),ja(a.position,c.position),s&&ja(a.normal,c.normal),o&&ja(a.tangent,c.tangent);let l=a.position,u=s?a.normal:null,h=o?a.tangent:null,p=n.morphAttributes.position,g=n.morphAttributes.normal,x=n.morphAttributes.tangent,S=n.morphTargetsRelative,_=t.morphTargetInfluences,y=new Jt;y.getNormalMatrix(t.matrixWorld),n.index&&e.index.array.set(n.index.array);for(let v=0,m=a.position.count;v<m;v++)es.fromBufferAttribute(l,v),u&&ns.fromBufferAttribute(u,v),h&&(Lx.fromBufferAttribute(h,v),is.fromBufferAttribute(h,v)),_&&(p&&tp(p,_,S,v,es),g&&tp(g,_,S,v,ns),x&&tp(x,_,S,v,is)),t.isSkinnedMesh&&(t.applyBoneTransform(v,es),u&&Fx(t,v,ns),h&&Fx(t,v,is)),r&&es.applyMatrix4(t.matrixWorld),c.position.setXYZ(v,es.x,es.y,es.z),u&&(r&&ns.applyNormalMatrix(y),c.normal.setXYZ(v,ns.x,ns.y,ns.z)),h&&(r&&is.transformDirection(t.matrixWorld),c.tangent.setXYZW(v,is.x,is.y,is.z,Lx.w));for(let v in this.attributes){let m=this.attributes[v];m==="position"||m==="tangent"||m==="normal"||!(m in a)||(c[m]||e.setAttribute(m,tc(a[m])),ja(a[m],c[m]),Ox(a[m],c[m]))}return t.matrixWorld.determinant()<0&&hT(e),e}};var nh={};Qp(nh,{bvh_distance_functions:()=>rp,bvh_ray_functions:()=>sp,bvh_struct_definitions:()=>op,common_functions:()=>ip});var ip=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var rp=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var sp=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var op=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var fT=op,dT=rp,pT=`
	${ip}
	${sp}
`;var zx=Math.pow(10,-Math.log10(1e-6)),mT=5e-7*zx;function di(i){return~~(i*zx+mT)}function Vx(i){return`${di(i.x)},${di(i.y)}`}function cp(i){return`${di(i.x)},${di(i.y)},${di(i.z)}`}function kx(i){return`${di(i.x)},${di(i.y)},${di(i.z)},${di(i.w)}`}function Gx(i,t,e){e.direction.subVectors(t,i).normalize();let n=i.dot(e.direction);return e.origin.copy(i).addScaledVector(e.direction,-n),e}function ih(){return typeof SharedArrayBuffer<"u"}function Hx(i){if(i.buffer instanceof SharedArrayBuffer)return i;let t=i.constructor,e=i.buffer,n=new SharedArrayBuffer(e.byteLength),r=new Uint8Array(e);return new Uint8Array(n).set(r,0),new t(n)}function gT(i){return i.index?i.index.count:i.attributes.position.count}function vo(i){return gT(i)/3}var xT=1e-8,_T=new D;function Xx(i){return~~(i/3)}function qx(i){return i%3}function Wx(i,t){return i.start-t.start}function lp(i,t){return _T.subVectors(t,i.origin).dot(i.direction)}function Yx(i,t,e,n=xT){i.sort(Wx),t.sort(Wx);for(let a=0;a<i.length;a++){let c=i[a];for(let l=0;l<t.length;l++){let u=t[l];if(!(u.start>c.end)){if(c.end<u.start||u.end<c.start)continue;if(c.start<=u.start&&c.end>=u.end)s(u.end,c.end)||i.splice(a+1,0,{start:u.end,end:c.end,index:c.index}),c.end=u.start,u.start=0,u.end=0;else if(c.start>=u.start&&c.end<=u.end)s(c.end,u.end)||t.splice(l+1,0,{start:c.end,end:u.end,index:u.index}),u.end=c.start,c.start=0,c.end=0;else if(c.start<=u.start&&c.end<=u.end){let h=c.end;c.end=u.start,u.start=h}else if(c.start>=u.start&&c.end>=u.end){let h=u.end;u.end=c.start,c.start=h}else throw new Error}if(e.has(c.index)||e.set(c.index,[]),e.has(u.index)||e.set(u.index,[]),e.get(c.index).push(u.index),e.get(u.index).push(c.index),o(u)&&(t.splice(l,1),l--),o(c)){i.splice(a,1),a--;break}}}r(i),r(t);function r(a){for(let c=0;c<a.length;c++)o(a[c])&&(a.splice(c,1),c--)}function s(a,c){return Math.abs(c-a)<n}function o(a){return Math.abs(a.end-a.start)<n}}var rh=class{constructor(){this._rays=[]}addRay(t){this._rays.push(t)}findClosestRay(t){let e=this._rays,n=t.clone();n.direction.multiplyScalar(-1);let r=1/0,s=null;for(let c=0,l=e.length;c<l;c++){let u=e[c];if(o(u,t)&&o(u,n))continue;let h=a(u,t),p=a(u,n),g=Math.min(h,p);g<r&&(r=g,s=u)}return s;function o(c,l){let u=c.origin.distanceTo(l.origin)>1e-5;return c.direction.angleTo(l.direction)>1e-4||u}function a(c,l){let u=c.origin.distanceTo(l.origin),h=c.direction.angleTo(l.direction);return u/1e-5+h/1e-4}}};var up=new D,hp=new D,sh=new Ve;function Zx(i,t,e){let n=i.attributes,r=i.index,s=n.position,o=new Map,a=new Map,c=Array.from(t),l=new rh;for(let u=0,h=c.length;u<h;u++){let p=c[u],g=Xx(p),x=qx(p),S=3*g+x,_=3*g+(x+1)%3;r&&(S=r.getX(S),_=r.getX(_)),up.fromBufferAttribute(s,S),hp.fromBufferAttribute(s,_),Gx(up,hp,sh);let y,v=l.findClosestRay(sh);v===null&&(v=sh.clone(),l.addRay(v)),a.has(v)||a.set(v,{forward:[],reverse:[],ray:v}),y=a.get(v);let m=lp(v,up),f=lp(v,hp);m>f&&([m,f]=[f,m]),sh.direction.dot(v.direction)<0?y.reverse.push({start:m,end:f,index:p}):y.forward.push({start:m,end:f,index:p})}return a.forEach(({forward:u,reverse:h},p)=>{Yx(u,h,o,e),u.length===0&&h.length===0&&a.delete(p)}),{disjointConnectivityMap:o,fragmentMap:a}}var yT=new et,fp=new D,vT=new ue,dp=["","",""],oh=class{constructor(){this.data=null,this.disjointConnections=null,this.unmatchedDisjointEdges=null,this.unmatchedEdges=-1,this.matchedEdges=-1,this.useDrawRange=!0,this.useAllAttributes=!1,this.matchDisjointEdges=!1,this.degenerateEpsilon=1e-8}getSiblingTriangleIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:~~(n/3)}getSiblingEdgeIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:n%3}getDisjointSiblingTriangleIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>~~(s/3)):[]}getDisjointSiblingEdgeIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>s%3):[]}isFullyConnected(){return this.unmatchedEdges===0}updateFrom(t){let{useAllAttributes:e,useDrawRange:n,matchDisjointEdges:r,degenerateEpsilon:s}=this,o=e?m:v,a=new Map,{attributes:c}=t,l=e?Object.keys(c):null,u=t.index,h=c.position,p=vo(t),g=p,x=0;n&&(x=t.drawRange.start,t.drawRange.count!==1/0&&(p=~~(t.drawRange.count/3)));let S=this.data;(!S||S.length<3*g)&&(S=new Int32Array(3*g)),S.fill(-1);let _=0,y=new Set;for(let f=x,M=p*3+x;f<M;f+=3){let d=f;for(let b=0;b<3;b++){let w=d+b;u&&(w=u.getX(w)),dp[b]=o(w)}for(let b=0;b<3;b++){let w=(b+1)%3,A=dp[b],T=dp[w],R=`${T}_${A}`;if(a.has(R)){let E=d+b,I=a.get(R);S[E]=I,S[I]=E,a.delete(R),_+=2,y.delete(I)}else{let E=`${A}_${T}`,I=d+b;a.set(E,I),y.add(I)}}}if(r){let{fragmentMap:f,disjointConnectivityMap:M}=Zx(t,y,s);y.clear(),f.forEach(({forward:d,reverse:b})=>{d.forEach(({index:w})=>y.add(w)),b.forEach(({index:w})=>y.add(w))}),this.unmatchedDisjointEdges=f,this.disjointConnections=M,_=p*3-y.size}this.matchedEdges=_,this.unmatchedEdges=y.size,this.data=S;function v(f){return fp.fromBufferAttribute(h,f),cp(fp)}function m(f){let M="";for(let d=0,b=l.length;d<b;d++){let w=c[l[d]],A;switch(w.itemSize){case 1:A=di(w.getX(f));break;case 2:A=Vx(yT.fromBufferAttribute(w,f));break;case 3:A=cp(fp.fromBufferAttribute(w,f));break;case 4:A=kx(vT.fromBufferAttribute(w,f));break}M!==""&&(M+="|"),M+=A}return M}}};var Sr=class extends se{constructor(...t){super(...t),this.isBrush=!0,this._previousMatrix=new Pt,this._previousMatrix.elements.fill(0),this._halfEdges=null,this._boundsTree=null,this._groupIndices=null,this._hash=null}markUpdated(){this._previousMatrix.copy(this.matrix)}isDirty(){let{matrix:t,_previousMatrix:e}=this,n=t.elements,r=e.elements;for(let s=0;s<16;s++)if(n[s]!==r[s])return!0;return!1}prepareGeometry(){let t=this.geometry,e=t.attributes,n=ih(),r=t.index,s=t.attributes.position,o=r?`${r.uuid}_${r.count}_${r.version}`:"-1_-1_-1",a=`${s.uuid}_${s.count}_${s.version}`,c=`${t.uuid}_${o}_${a}`;if(this._hash===c)return;if(this._hash=c,n)for(let p in e){let g=e[p];if(g.isInterleavedBufferAttribute)throw new Error("Brush: InterleavedBufferAttributes are not supported.");g.array=Hx(g.array)}t.boundsTree=new fi(t,{targetLeafSize:3,indirect:!0,useSharedArrayBuffer:n}),t.halfEdges||(t.halfEdges=new oh),t.halfEdges.updateFrom(t);let l=vo(t);(!t.groupIndices||t.groupIndices.length!==l)&&(t.groupIndices=new Uint16Array(l));let u=t.groupIndices,h=t.groups;for(let p=0,g=h.length;p<g;p++){let{start:x,count:S}=h[p];for(let _=x/3,y=(x+S)/3;_<y;_++)u[_]=p}}disposeCacheData(){let{geometry:t}=this;t.halfEdges=null,t.boundsTree=null,t.groupIndices=null}};var MT=Object.getOwnPropertyNames,Vn=(i,t)=>function(){return t||(0,i[MT(i)[0]])((t={exports:{}}).exports,t),t.exports},ah=Vn({"node_modules/binary-search-bounds/search-bounds.js"(i,t){"use strict";function e(c,l,u,h,p){for(var g=p+1;h<=p;){var x=h+p>>>1,S=c[x],_=u!==void 0?u(S,l):S-l;_>=0?(g=x,p=x-1):h=x+1}return g}function n(c,l,u,h,p){for(var g=p+1;h<=p;){var x=h+p>>>1,S=c[x],_=u!==void 0?u(S,l):S-l;_>0?(g=x,p=x-1):h=x+1}return g}function r(c,l,u,h,p){for(var g=h-1;h<=p;){var x=h+p>>>1,S=c[x],_=u!==void 0?u(S,l):S-l;_<0?(g=x,h=x+1):p=x-1}return g}function s(c,l,u,h,p){for(var g=h-1;h<=p;){var x=h+p>>>1,S=c[x],_=u!==void 0?u(S,l):S-l;_<=0?(g=x,h=x+1):p=x-1}return g}function o(c,l,u,h,p){for(;h<=p;){var g=h+p>>>1,x=c[g],S=u!==void 0?u(x,l):x-l;if(S===0)return g;S<=0?h=g+1:p=g-1}return-1}function a(c,l,u,h,p,g){return typeof u=="function"?g(c,l,u,h===void 0?0:h|0,p===void 0?c.length-1:p|0):g(c,l,void 0,u===void 0?0:u|0,h===void 0?c.length-1:h|0)}t.exports={ge:function(c,l,u,h,p){return a(c,l,u,h,p,e)},gt:function(c,l,u,h,p){return a(c,l,u,h,p,n)},lt:function(c,l,u,h,p){return a(c,l,u,h,p,r)},le:function(c,l,u,h,p){return a(c,l,u,h,p,s)},eq:function(c,l,u,h,p){return a(c,l,u,h,p,o)}}}}),pp=Vn({"node_modules/two-product/two-product.js"(i,t){"use strict";t.exports=n;var e=+(Math.pow(2,27)+1);function n(r,s,o){var a=r*s,c=e*r,l=c-r,u=c-l,h=r-u,p=e*s,g=p-s,x=p-g,S=s-x,_=a-u*x,y=_-h*x,v=y-u*S,m=h*S-v;return o?(o[0]=m,o[1]=a,o):[m,a]}}}),Jx=Vn({"node_modules/robust-sum/robust-sum.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,c=o-a,l=s-a,u=r-c,h=u+l;return h?[h,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],s[0]);var c=o+a,l=new Array(c),u=0,h=0,p=0,g=Math.abs,x=r[h],S=g(x),_=s[p],y=g(_),v,m;S<y?(m=x,h+=1,h<o&&(x=r[h],S=g(x))):(m=_,p+=1,p<a&&(_=s[p],y=g(_))),h<o&&S<y||p>=a?(v=x,h+=1,h<o&&(x=r[h],S=g(x))):(v=_,p+=1,p<a&&(_=s[p],y=g(_)));for(var f=v+m,M=f-v,d=m-M,b=d,w=f,A,T,R,E,I;h<o&&p<a;)S<y?(v=x,h+=1,h<o&&(x=r[h],S=g(x))):(v=_,p+=1,p<a&&(_=s[p],y=g(_))),m=b,f=v+m,M=f-v,d=m-M,d&&(l[u++]=d),A=w+f,T=A-w,R=A-T,E=f-T,I=w-R,b=I+E,w=A;for(;h<o;)v=x,m=b,f=v+m,M=f-v,d=m-M,d&&(l[u++]=d),A=w+f,T=A-w,R=A-T,E=f-T,I=w-R,b=I+E,w=A,h+=1,h<o&&(x=r[h]);for(;p<a;)v=_,m=b,f=v+m,M=f-v,d=m-M,d&&(l[u++]=d),A=w+f,T=A-w,R=A-T,E=f-T,I=w-R,b=I+E,w=A,p+=1,p<a&&(_=s[p]);return b&&(l[u++]=b),w&&(l[u++]=w),u||(l[u++]=0),l.length=u,l}}}),ST=Vn({"node_modules/two-sum/two-sum.js"(i,t){"use strict";t.exports=e;function e(n,r,s){var o=n+r,a=o-n,c=o-a,l=r-a,u=n-c;return s?(s[0]=u+l,s[1]=o,s):[u+l,o]}}}),$x=Vn({"node_modules/robust-scale/robust-scale.js"(i,t){"use strict";var e=pp(),n=ST();t.exports=r;function r(s,o){var a=s.length;if(a===1){var c=e(s[0],o);return c[0]?c:[c[1]]}var l=new Array(2*a),u=[.1,.1],h=[.1,.1],p=0;e(s[0],o,u),u[0]&&(l[p++]=u[0]);for(var g=1;g<a;++g){e(s[g],o,h);var x=u[1];n(x,h[0],u),u[0]&&(l[p++]=u[0]);var S=h[1],_=u[1],y=S+_,v=y-S,m=_-v;u[1]=y,m&&(l[p++]=m)}return u[1]&&(l[p++]=u[1]),p===0&&(l[p++]=0),l.length=p,l}}}),Kx=Vn({"node_modules/robust-subtract/robust-diff.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,c=o-a,l=s-a,u=r-c,h=u+l;return h?[h,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],-s[0]);var c=o+a,l=new Array(c),u=0,h=0,p=0,g=Math.abs,x=r[h],S=g(x),_=-s[p],y=g(_),v,m;S<y?(m=x,h+=1,h<o&&(x=r[h],S=g(x))):(m=_,p+=1,p<a&&(_=-s[p],y=g(_))),h<o&&S<y||p>=a?(v=x,h+=1,h<o&&(x=r[h],S=g(x))):(v=_,p+=1,p<a&&(_=-s[p],y=g(_)));for(var f=v+m,M=f-v,d=m-M,b=d,w=f,A,T,R,E,I;h<o&&p<a;)S<y?(v=x,h+=1,h<o&&(x=r[h],S=g(x))):(v=_,p+=1,p<a&&(_=-s[p],y=g(_))),m=b,f=v+m,M=f-v,d=m-M,d&&(l[u++]=d),A=w+f,T=A-w,R=A-T,E=f-T,I=w-R,b=I+E,w=A;for(;h<o;)v=x,m=b,f=v+m,M=f-v,d=m-M,d&&(l[u++]=d),A=w+f,T=A-w,R=A-T,E=f-T,I=w-R,b=I+E,w=A,h+=1,h<o&&(x=r[h]);for(;p<a;)v=_,m=b,f=v+m,M=f-v,d=m-M,d&&(l[u++]=d),A=w+f,T=A-w,R=A-T,E=f-T,I=w-R,b=I+E,w=A,p+=1,p<a&&(_=-s[p]);return b&&(l[u++]=b),w&&(l[u++]=w),u||(l[u++]=0),l.length=u,l}}}),bT=Vn({"node_modules/robust-orientation/orientation.js"(i,t){"use strict";var e=pp(),n=Jx(),r=$x(),s=Kx(),o=5,a=11102230246251565e-32,c=(3+16*a)*a,l=(7+56*a)*a;function u(f,M,d,b){return function(A,T,R){var E=f(f(M(T[1],R[0]),M(-R[1],T[0])),f(M(A[1],T[0]),M(-T[1],A[0]))),I=f(M(A[1],R[0]),M(-R[1],A[0])),L=b(E,I);return L[L.length-1]}}function h(f,M,d,b){return function(A,T,R,E){var I=f(f(d(f(M(R[1],E[0]),M(-E[1],R[0])),T[2]),f(d(f(M(T[1],E[0]),M(-E[1],T[0])),-R[2]),d(f(M(T[1],R[0]),M(-R[1],T[0])),E[2]))),f(d(f(M(T[1],E[0]),M(-E[1],T[0])),A[2]),f(d(f(M(A[1],E[0]),M(-E[1],A[0])),-T[2]),d(f(M(A[1],T[0]),M(-T[1],A[0])),E[2])))),L=f(f(d(f(M(R[1],E[0]),M(-E[1],R[0])),A[2]),f(d(f(M(A[1],E[0]),M(-E[1],A[0])),-R[2]),d(f(M(A[1],R[0]),M(-R[1],A[0])),E[2]))),f(d(f(M(T[1],R[0]),M(-R[1],T[0])),A[2]),f(d(f(M(A[1],R[0]),M(-R[1],A[0])),-T[2]),d(f(M(A[1],T[0]),M(-T[1],A[0])),R[2])))),B=b(I,L);return B[B.length-1]}}function p(f,M,d,b){return function(A,T,R,E,I){var L=f(f(f(d(f(d(f(M(E[1],I[0]),M(-I[1],E[0])),R[2]),f(d(f(M(R[1],I[0]),M(-I[1],R[0])),-E[2]),d(f(M(R[1],E[0]),M(-E[1],R[0])),I[2]))),T[3]),f(d(f(d(f(M(E[1],I[0]),M(-I[1],E[0])),T[2]),f(d(f(M(T[1],I[0]),M(-I[1],T[0])),-E[2]),d(f(M(T[1],E[0]),M(-E[1],T[0])),I[2]))),-R[3]),d(f(d(f(M(R[1],I[0]),M(-I[1],R[0])),T[2]),f(d(f(M(T[1],I[0]),M(-I[1],T[0])),-R[2]),d(f(M(T[1],R[0]),M(-R[1],T[0])),I[2]))),E[3]))),f(d(f(d(f(M(R[1],E[0]),M(-E[1],R[0])),T[2]),f(d(f(M(T[1],E[0]),M(-E[1],T[0])),-R[2]),d(f(M(T[1],R[0]),M(-R[1],T[0])),E[2]))),-I[3]),f(d(f(d(f(M(E[1],I[0]),M(-I[1],E[0])),T[2]),f(d(f(M(T[1],I[0]),M(-I[1],T[0])),-E[2]),d(f(M(T[1],E[0]),M(-E[1],T[0])),I[2]))),A[3]),d(f(d(f(M(E[1],I[0]),M(-I[1],E[0])),A[2]),f(d(f(M(A[1],I[0]),M(-I[1],A[0])),-E[2]),d(f(M(A[1],E[0]),M(-E[1],A[0])),I[2]))),-T[3])))),f(f(d(f(d(f(M(T[1],I[0]),M(-I[1],T[0])),A[2]),f(d(f(M(A[1],I[0]),M(-I[1],A[0])),-T[2]),d(f(M(A[1],T[0]),M(-T[1],A[0])),I[2]))),E[3]),f(d(f(d(f(M(T[1],E[0]),M(-E[1],T[0])),A[2]),f(d(f(M(A[1],E[0]),M(-E[1],A[0])),-T[2]),d(f(M(A[1],T[0]),M(-T[1],A[0])),E[2]))),-I[3]),d(f(d(f(M(R[1],E[0]),M(-E[1],R[0])),T[2]),f(d(f(M(T[1],E[0]),M(-E[1],T[0])),-R[2]),d(f(M(T[1],R[0]),M(-R[1],T[0])),E[2]))),A[3]))),f(d(f(d(f(M(R[1],E[0]),M(-E[1],R[0])),A[2]),f(d(f(M(A[1],E[0]),M(-E[1],A[0])),-R[2]),d(f(M(A[1],R[0]),M(-R[1],A[0])),E[2]))),-T[3]),f(d(f(d(f(M(T[1],E[0]),M(-E[1],T[0])),A[2]),f(d(f(M(A[1],E[0]),M(-E[1],A[0])),-T[2]),d(f(M(A[1],T[0]),M(-T[1],A[0])),E[2]))),R[3]),d(f(d(f(M(T[1],R[0]),M(-R[1],T[0])),A[2]),f(d(f(M(A[1],R[0]),M(-R[1],A[0])),-T[2]),d(f(M(A[1],T[0]),M(-T[1],A[0])),R[2]))),-E[3]))))),B=f(f(f(d(f(d(f(M(E[1],I[0]),M(-I[1],E[0])),R[2]),f(d(f(M(R[1],I[0]),M(-I[1],R[0])),-E[2]),d(f(M(R[1],E[0]),M(-E[1],R[0])),I[2]))),A[3]),d(f(d(f(M(E[1],I[0]),M(-I[1],E[0])),A[2]),f(d(f(M(A[1],I[0]),M(-I[1],A[0])),-E[2]),d(f(M(A[1],E[0]),M(-E[1],A[0])),I[2]))),-R[3])),f(d(f(d(f(M(R[1],I[0]),M(-I[1],R[0])),A[2]),f(d(f(M(A[1],I[0]),M(-I[1],A[0])),-R[2]),d(f(M(A[1],R[0]),M(-R[1],A[0])),I[2]))),E[3]),d(f(d(f(M(R[1],E[0]),M(-E[1],R[0])),A[2]),f(d(f(M(A[1],E[0]),M(-E[1],A[0])),-R[2]),d(f(M(A[1],R[0]),M(-R[1],A[0])),E[2]))),-I[3]))),f(f(d(f(d(f(M(R[1],I[0]),M(-I[1],R[0])),T[2]),f(d(f(M(T[1],I[0]),M(-I[1],T[0])),-R[2]),d(f(M(T[1],R[0]),M(-R[1],T[0])),I[2]))),A[3]),d(f(d(f(M(R[1],I[0]),M(-I[1],R[0])),A[2]),f(d(f(M(A[1],I[0]),M(-I[1],A[0])),-R[2]),d(f(M(A[1],R[0]),M(-R[1],A[0])),I[2]))),-T[3])),f(d(f(d(f(M(T[1],I[0]),M(-I[1],T[0])),A[2]),f(d(f(M(A[1],I[0]),M(-I[1],A[0])),-T[2]),d(f(M(A[1],T[0]),M(-T[1],A[0])),I[2]))),R[3]),d(f(d(f(M(T[1],R[0]),M(-R[1],T[0])),A[2]),f(d(f(M(A[1],R[0]),M(-R[1],A[0])),-T[2]),d(f(M(A[1],T[0]),M(-T[1],A[0])),R[2]))),-I[3])))),O=b(L,B);return O[O.length-1]}}function g(f){var M=f===3?u:f===4?h:p;return M(n,e,r,s)}var x=g(3),S=g(4),_=[function(){return 0},function(){return 0},function(M,d){return d[0]-M[0]},function(M,d,b){var w=(M[1]-b[1])*(d[0]-b[0]),A=(M[0]-b[0])*(d[1]-b[1]),T=w-A,R;if(w>0){if(A<=0)return T;R=w+A}else if(w<0){if(A>=0)return T;R=-(w+A)}else return T;var E=c*R;return T>=E||T<=-E?T:x(M,d,b)},function(M,d,b,w){var A=M[0]-w[0],T=d[0]-w[0],R=b[0]-w[0],E=M[1]-w[1],I=d[1]-w[1],L=b[1]-w[1],B=M[2]-w[2],O=d[2]-w[2],U=b[2]-w[2],G=T*L,k=R*I,Z=R*E,$=A*L,rt=A*I,gt=T*E,H=B*(G-k)+O*(Z-$)+U*(rt-gt),tt=(Math.abs(G)+Math.abs(k))*Math.abs(B)+(Math.abs(Z)+Math.abs($))*Math.abs(O)+(Math.abs(rt)+Math.abs(gt))*Math.abs(U),dt=l*tt;return H>dt||-H>dt?H:S(M,d,b,w)}];function y(f){var M=_[f.length];return M||(M=_[f.length]=g(f.length)),M.apply(void 0,f)}function v(f,M,d,b,w,A,T){return function(E,I,L,B,O){switch(arguments.length){case 0:case 1:return 0;case 2:return b(E,I);case 3:return w(E,I,L);case 4:return A(E,I,L,B);case 5:return T(E,I,L,B,O)}for(var U=new Array(arguments.length),G=0;G<arguments.length;++G)U[G]=arguments[G];return f(U)}}function m(){for(;_.length<=o;)_.push(g(_.length));t.exports=v.apply(void 0,[y].concat(_));for(var f=0;f<=o;++f)t.exports[f]=_[f]}m()}}),wT=Vn({"node_modules/cdt2d/lib/monotone.js"(i,t){"use strict";var e=ah(),n=bT()[3],r=0,s=1,o=2;t.exports=S;function a(_,y,v,m,f){this.a=_,this.b=y,this.idx=v,this.lowerIds=m,this.upperIds=f}function c(_,y,v,m){this.a=_,this.b=y,this.type=v,this.idx=m}function l(_,y){var v=_.a[0]-y.a[0]||_.a[1]-y.a[1]||_.type-y.type;return v||_.type!==r&&(v=n(_.a,_.b,y.b),v)?v:_.idx-y.idx}function u(_,y){return n(_.a,_.b,y)}function h(_,y,v,m,f){for(var M=e.lt(y,m,u),d=e.gt(y,m,u),b=M;b<d;++b){for(var w=y[b],A=w.lowerIds,R=A.length;R>1&&n(v[A[R-2]],v[A[R-1]],m)>0;)_.push([A[R-1],A[R-2],f]),R-=1;A.length=R,A.push(f);for(var T=w.upperIds,R=T.length;R>1&&n(v[T[R-2]],v[T[R-1]],m)<0;)_.push([T[R-2],T[R-1],f]),R-=1;T.length=R,T.push(f)}}function p(_,y){var v;return _.a[0]<y.a[0]?v=n(_.a,_.b,y.a):v=n(y.b,y.a,_.a),v||(y.b[0]<_.b[0]?v=n(_.a,_.b,y.b):v=n(y.b,y.a,_.b),v||_.idx-y.idx)}function g(_,y,v){var m=e.le(_,v,p),f=_[m],M=f.upperIds,d=M[M.length-1];f.upperIds=[d],_.splice(m+1,0,new a(v.a,v.b,v.idx,[d],M))}function x(_,y,v){var m=v.a;v.a=v.b,v.b=m;var f=e.eq(_,v,p),M=_[f],d=_[f-1];d.upperIds=M.upperIds,_.splice(f,1)}function S(_,y){for(var v=_.length,m=y.length,f=[],M=0;M<v;++M)f.push(new c(_[M],null,r,M));for(var M=0;M<m;++M){var d=y[M],b=_[d[0]],w=_[d[1]];b[0]<w[0]?f.push(new c(b,w,o,M),new c(w,b,s,M)):b[0]>w[0]&&f.push(new c(w,b,o,M),new c(b,w,s,M))}f.sort(l);for(var A=f[0].a[0]-(1+Math.abs(f[0].a[0]))*Math.pow(2,-52),T=[new a([A,1],[A,0],-1,[],[],[],[])],R=[],M=0,E=f.length;M<E;++M){var I=f[M],L=I.type;L===r?h(R,T,_,I.a,I.idx):L===o?g(T,_,I):x(T,_,I)}return R}}}),TT=Vn({"node_modules/cdt2d/lib/triangulation.js"(i,t){"use strict";var e=ah();t.exports=o;function n(a,c){this.stars=a,this.edges=c}var r=n.prototype;function s(a,c,l){for(var u=1,h=a.length;u<h;u+=2)if(a[u-1]===c&&a[u]===l){a[u-1]=a[h-2],a[u]=a[h-1],a.length=h-2;return}}r.isConstraint=(function(){var a=[0,0];function c(l,u){return l[0]-u[0]||l[1]-u[1]}return function(l,u){return a[0]=Math.min(l,u),a[1]=Math.max(l,u),e.eq(this.edges,a,c)>=0}})(),r.removeTriangle=function(a,c,l){var u=this.stars;s(u[a],c,l),s(u[c],l,a),s(u[l],a,c)},r.addTriangle=function(a,c,l){var u=this.stars;u[a].push(c,l),u[c].push(l,a),u[l].push(a,c)},r.opposite=function(a,c){for(var l=this.stars[c],u=1,h=l.length;u<h;u+=2)if(l[u]===a)return l[u-1];return-1},r.flip=function(a,c){var l=this.opposite(a,c),u=this.opposite(c,a);this.removeTriangle(a,c,l),this.removeTriangle(c,a,u),this.addTriangle(a,u,l),this.addTriangle(c,l,u)},r.edges=function(){for(var a=this.stars,c=[],l=0,u=a.length;l<u;++l)for(var h=a[l],p=0,g=h.length;p<g;p+=2)c.push([h[p],h[p+1]]);return c},r.cells=function(){for(var a=this.stars,c=[],l=0,u=a.length;l<u;++l)for(var h=a[l],p=0,g=h.length;p<g;p+=2){var x=h[p],S=h[p+1];l<Math.min(x,S)&&c.push([l,x,S])}return c};function o(a,c){for(var l=new Array(a),u=0;u<a;++u)l[u]=[];return new n(l,c)}}}),AT=Vn({"node_modules/robust-in-sphere/in-sphere.js"(i,t){"use strict";var e=pp(),n=Jx(),r=Kx(),s=$x(),o=6;function a(m){var f=m===3?h:m===4?p:m===5?g:x;return f(n,r,e,s)}function c(){return 0}function l(){return 0}function u(){return 0}function h(m,f,M,d){function b(w,A,T){var R=M(w[0],w[0]),E=d(R,A[0]),I=d(R,T[0]),L=M(A[0],A[0]),B=d(L,w[0]),O=d(L,T[0]),U=M(T[0],T[0]),G=d(U,w[0]),k=d(U,A[0]),Z=m(f(k,O),f(B,E)),$=f(G,I),rt=f(Z,$);return rt[rt.length-1]}return b}function p(m,f,M,d){function b(w,A,T,R){var E=m(M(w[0],w[0]),M(w[1],w[1])),I=d(E,A[0]),L=d(E,T[0]),B=d(E,R[0]),O=m(M(A[0],A[0]),M(A[1],A[1])),U=d(O,w[0]),G=d(O,T[0]),k=d(O,R[0]),Z=m(M(T[0],T[0]),M(T[1],T[1])),$=d(Z,w[0]),rt=d(Z,A[0]),gt=d(Z,R[0]),H=m(M(R[0],R[0]),M(R[1],R[1])),tt=d(H,w[0]),dt=d(H,A[0]),pt=d(H,T[0]),ot=m(m(d(f(pt,gt),A[1]),m(d(f(dt,k),-T[1]),d(f(rt,G),R[1]))),m(d(f(dt,k),w[1]),m(d(f(tt,B),-A[1]),d(f(U,I),R[1])))),ft=m(m(d(f(pt,gt),w[1]),m(d(f(tt,B),-T[1]),d(f($,L),R[1]))),m(d(f(rt,G),w[1]),m(d(f($,L),-A[1]),d(f(U,I),T[1])))),Ot=f(ot,ft);return Ot[Ot.length-1]}return b}function g(m,f,M,d){function b(w,A,T,R,E){var I=m(M(w[0],w[0]),m(M(w[1],w[1]),M(w[2],w[2]))),L=d(I,A[0]),B=d(I,T[0]),O=d(I,R[0]),U=d(I,E[0]),G=m(M(A[0],A[0]),m(M(A[1],A[1]),M(A[2],A[2]))),k=d(G,w[0]),Z=d(G,T[0]),$=d(G,R[0]),rt=d(G,E[0]),gt=m(M(T[0],T[0]),m(M(T[1],T[1]),M(T[2],T[2]))),H=d(gt,w[0]),tt=d(gt,A[0]),dt=d(gt,R[0]),pt=d(gt,E[0]),ot=m(M(R[0],R[0]),m(M(R[1],R[1]),M(R[2],R[2]))),ft=d(ot,w[0]),Ot=d(ot,A[0]),_t=d(ot,T[0]),Ht=d(ot,E[0]),Dt=m(M(E[0],E[0]),m(M(E[1],E[1]),M(E[2],E[2]))),Y=d(Dt,w[0]),st=d(Dt,A[0]),nt=d(Dt,T[0]),ht=d(Dt,R[0]),xt=m(m(m(d(m(d(f(ht,Ht),T[1]),m(d(f(nt,pt),-R[1]),d(f(_t,dt),E[1]))),A[2]),m(d(m(d(f(ht,Ht),A[1]),m(d(f(st,rt),-R[1]),d(f(Ot,$),E[1]))),-T[2]),d(m(d(f(nt,pt),A[1]),m(d(f(st,rt),-T[1]),d(f(tt,Z),E[1]))),R[2]))),m(d(m(d(f(_t,dt),A[1]),m(d(f(Ot,$),-T[1]),d(f(tt,Z),R[1]))),-E[2]),m(d(m(d(f(ht,Ht),A[1]),m(d(f(st,rt),-R[1]),d(f(Ot,$),E[1]))),w[2]),d(m(d(f(ht,Ht),w[1]),m(d(f(Y,U),-R[1]),d(f(ft,O),E[1]))),-A[2])))),m(m(d(m(d(f(st,rt),w[1]),m(d(f(Y,U),-A[1]),d(f(k,L),E[1]))),R[2]),m(d(m(d(f(Ot,$),w[1]),m(d(f(ft,O),-A[1]),d(f(k,L),R[1]))),-E[2]),d(m(d(f(_t,dt),A[1]),m(d(f(Ot,$),-T[1]),d(f(tt,Z),R[1]))),w[2]))),m(d(m(d(f(_t,dt),w[1]),m(d(f(ft,O),-T[1]),d(f(H,B),R[1]))),-A[2]),m(d(m(d(f(Ot,$),w[1]),m(d(f(ft,O),-A[1]),d(f(k,L),R[1]))),T[2]),d(m(d(f(tt,Z),w[1]),m(d(f(H,B),-A[1]),d(f(k,L),T[1]))),-R[2]))))),Ct=m(m(m(d(m(d(f(ht,Ht),T[1]),m(d(f(nt,pt),-R[1]),d(f(_t,dt),E[1]))),w[2]),d(m(d(f(ht,Ht),w[1]),m(d(f(Y,U),-R[1]),d(f(ft,O),E[1]))),-T[2])),m(d(m(d(f(nt,pt),w[1]),m(d(f(Y,U),-T[1]),d(f(H,B),E[1]))),R[2]),d(m(d(f(_t,dt),w[1]),m(d(f(ft,O),-T[1]),d(f(H,B),R[1]))),-E[2]))),m(m(d(m(d(f(nt,pt),A[1]),m(d(f(st,rt),-T[1]),d(f(tt,Z),E[1]))),w[2]),d(m(d(f(nt,pt),w[1]),m(d(f(Y,U),-T[1]),d(f(H,B),E[1]))),-A[2])),m(d(m(d(f(st,rt),w[1]),m(d(f(Y,U),-A[1]),d(f(k,L),E[1]))),T[2]),d(m(d(f(tt,Z),w[1]),m(d(f(H,B),-A[1]),d(f(k,L),T[1]))),-E[2])))),yt=f(xt,Ct);return yt[yt.length-1]}return b}function x(m,f,M,d){function b(w,A,T,R,E,I){var L=m(m(M(w[0],w[0]),M(w[1],w[1])),m(M(w[2],w[2]),M(w[3],w[3]))),B=d(L,A[0]),O=d(L,T[0]),U=d(L,R[0]),G=d(L,E[0]),k=d(L,I[0]),Z=m(m(M(A[0],A[0]),M(A[1],A[1])),m(M(A[2],A[2]),M(A[3],A[3]))),$=d(Z,w[0]),rt=d(Z,T[0]),gt=d(Z,R[0]),H=d(Z,E[0]),tt=d(Z,I[0]),dt=m(m(M(T[0],T[0]),M(T[1],T[1])),m(M(T[2],T[2]),M(T[3],T[3]))),pt=d(dt,w[0]),ot=d(dt,A[0]),ft=d(dt,R[0]),Ot=d(dt,E[0]),_t=d(dt,I[0]),Ht=m(m(M(R[0],R[0]),M(R[1],R[1])),m(M(R[2],R[2]),M(R[3],R[3]))),Dt=d(Ht,w[0]),Y=d(Ht,A[0]),st=d(Ht,T[0]),nt=d(Ht,E[0]),ht=d(Ht,I[0]),xt=m(m(M(E[0],E[0]),M(E[1],E[1])),m(M(E[2],E[2]),M(E[3],E[3]))),Ct=d(xt,w[0]),yt=d(xt,A[0]),Nt=d(xt,T[0]),zt=d(xt,R[0]),Gt=d(xt,I[0]),z=m(m(M(I[0],I[0]),M(I[1],I[1])),m(M(I[2],I[2]),M(I[3],I[3]))),ne=d(z,w[0]),Bt=d(z,A[0]),qt=d(z,T[0]),at=d(z,R[0]),jt=d(z,E[0]),Xt=m(m(m(d(m(m(d(m(d(f(jt,Gt),R[1]),m(d(f(at,ht),-E[1]),d(f(zt,nt),I[1]))),T[2]),d(m(d(f(jt,Gt),T[1]),m(d(f(qt,_t),-E[1]),d(f(Nt,Ot),I[1]))),-R[2])),m(d(m(d(f(at,ht),T[1]),m(d(f(qt,_t),-R[1]),d(f(st,ft),I[1]))),E[2]),d(m(d(f(zt,nt),T[1]),m(d(f(Nt,Ot),-R[1]),d(f(st,ft),E[1]))),-I[2]))),A[3]),m(d(m(m(d(m(d(f(jt,Gt),R[1]),m(d(f(at,ht),-E[1]),d(f(zt,nt),I[1]))),A[2]),d(m(d(f(jt,Gt),A[1]),m(d(f(Bt,tt),-E[1]),d(f(yt,H),I[1]))),-R[2])),m(d(m(d(f(at,ht),A[1]),m(d(f(Bt,tt),-R[1]),d(f(Y,gt),I[1]))),E[2]),d(m(d(f(zt,nt),A[1]),m(d(f(yt,H),-R[1]),d(f(Y,gt),E[1]))),-I[2]))),-T[3]),d(m(m(d(m(d(f(jt,Gt),T[1]),m(d(f(qt,_t),-E[1]),d(f(Nt,Ot),I[1]))),A[2]),d(m(d(f(jt,Gt),A[1]),m(d(f(Bt,tt),-E[1]),d(f(yt,H),I[1]))),-T[2])),m(d(m(d(f(qt,_t),A[1]),m(d(f(Bt,tt),-T[1]),d(f(ot,rt),I[1]))),E[2]),d(m(d(f(Nt,Ot),A[1]),m(d(f(yt,H),-T[1]),d(f(ot,rt),E[1]))),-I[2]))),R[3]))),m(m(d(m(m(d(m(d(f(at,ht),T[1]),m(d(f(qt,_t),-R[1]),d(f(st,ft),I[1]))),A[2]),d(m(d(f(at,ht),A[1]),m(d(f(Bt,tt),-R[1]),d(f(Y,gt),I[1]))),-T[2])),m(d(m(d(f(qt,_t),A[1]),m(d(f(Bt,tt),-T[1]),d(f(ot,rt),I[1]))),R[2]),d(m(d(f(st,ft),A[1]),m(d(f(Y,gt),-T[1]),d(f(ot,rt),R[1]))),-I[2]))),-E[3]),d(m(m(d(m(d(f(zt,nt),T[1]),m(d(f(Nt,Ot),-R[1]),d(f(st,ft),E[1]))),A[2]),d(m(d(f(zt,nt),A[1]),m(d(f(yt,H),-R[1]),d(f(Y,gt),E[1]))),-T[2])),m(d(m(d(f(Nt,Ot),A[1]),m(d(f(yt,H),-T[1]),d(f(ot,rt),E[1]))),R[2]),d(m(d(f(st,ft),A[1]),m(d(f(Y,gt),-T[1]),d(f(ot,rt),R[1]))),-E[2]))),I[3])),m(d(m(m(d(m(d(f(jt,Gt),R[1]),m(d(f(at,ht),-E[1]),d(f(zt,nt),I[1]))),A[2]),d(m(d(f(jt,Gt),A[1]),m(d(f(Bt,tt),-E[1]),d(f(yt,H),I[1]))),-R[2])),m(d(m(d(f(at,ht),A[1]),m(d(f(Bt,tt),-R[1]),d(f(Y,gt),I[1]))),E[2]),d(m(d(f(zt,nt),A[1]),m(d(f(yt,H),-R[1]),d(f(Y,gt),E[1]))),-I[2]))),w[3]),d(m(m(d(m(d(f(jt,Gt),R[1]),m(d(f(at,ht),-E[1]),d(f(zt,nt),I[1]))),w[2]),d(m(d(f(jt,Gt),w[1]),m(d(f(ne,k),-E[1]),d(f(Ct,G),I[1]))),-R[2])),m(d(m(d(f(at,ht),w[1]),m(d(f(ne,k),-R[1]),d(f(Dt,U),I[1]))),E[2]),d(m(d(f(zt,nt),w[1]),m(d(f(Ct,G),-R[1]),d(f(Dt,U),E[1]))),-I[2]))),-A[3])))),m(m(m(d(m(m(d(m(d(f(jt,Gt),A[1]),m(d(f(Bt,tt),-E[1]),d(f(yt,H),I[1]))),w[2]),d(m(d(f(jt,Gt),w[1]),m(d(f(ne,k),-E[1]),d(f(Ct,G),I[1]))),-A[2])),m(d(m(d(f(Bt,tt),w[1]),m(d(f(ne,k),-A[1]),d(f($,B),I[1]))),E[2]),d(m(d(f(yt,H),w[1]),m(d(f(Ct,G),-A[1]),d(f($,B),E[1]))),-I[2]))),R[3]),d(m(m(d(m(d(f(at,ht),A[1]),m(d(f(Bt,tt),-R[1]),d(f(Y,gt),I[1]))),w[2]),d(m(d(f(at,ht),w[1]),m(d(f(ne,k),-R[1]),d(f(Dt,U),I[1]))),-A[2])),m(d(m(d(f(Bt,tt),w[1]),m(d(f(ne,k),-A[1]),d(f($,B),I[1]))),R[2]),d(m(d(f(Y,gt),w[1]),m(d(f(Dt,U),-A[1]),d(f($,B),R[1]))),-I[2]))),-E[3])),m(d(m(m(d(m(d(f(zt,nt),A[1]),m(d(f(yt,H),-R[1]),d(f(Y,gt),E[1]))),w[2]),d(m(d(f(zt,nt),w[1]),m(d(f(Ct,G),-R[1]),d(f(Dt,U),E[1]))),-A[2])),m(d(m(d(f(yt,H),w[1]),m(d(f(Ct,G),-A[1]),d(f($,B),E[1]))),R[2]),d(m(d(f(Y,gt),w[1]),m(d(f(Dt,U),-A[1]),d(f($,B),R[1]))),-E[2]))),I[3]),d(m(m(d(m(d(f(at,ht),T[1]),m(d(f(qt,_t),-R[1]),d(f(st,ft),I[1]))),A[2]),d(m(d(f(at,ht),A[1]),m(d(f(Bt,tt),-R[1]),d(f(Y,gt),I[1]))),-T[2])),m(d(m(d(f(qt,_t),A[1]),m(d(f(Bt,tt),-T[1]),d(f(ot,rt),I[1]))),R[2]),d(m(d(f(st,ft),A[1]),m(d(f(Y,gt),-T[1]),d(f(ot,rt),R[1]))),-I[2]))),w[3]))),m(m(d(m(m(d(m(d(f(at,ht),T[1]),m(d(f(qt,_t),-R[1]),d(f(st,ft),I[1]))),w[2]),d(m(d(f(at,ht),w[1]),m(d(f(ne,k),-R[1]),d(f(Dt,U),I[1]))),-T[2])),m(d(m(d(f(qt,_t),w[1]),m(d(f(ne,k),-T[1]),d(f(pt,O),I[1]))),R[2]),d(m(d(f(st,ft),w[1]),m(d(f(Dt,U),-T[1]),d(f(pt,O),R[1]))),-I[2]))),-A[3]),d(m(m(d(m(d(f(at,ht),A[1]),m(d(f(Bt,tt),-R[1]),d(f(Y,gt),I[1]))),w[2]),d(m(d(f(at,ht),w[1]),m(d(f(ne,k),-R[1]),d(f(Dt,U),I[1]))),-A[2])),m(d(m(d(f(Bt,tt),w[1]),m(d(f(ne,k),-A[1]),d(f($,B),I[1]))),R[2]),d(m(d(f(Y,gt),w[1]),m(d(f(Dt,U),-A[1]),d(f($,B),R[1]))),-I[2]))),T[3])),m(d(m(m(d(m(d(f(qt,_t),A[1]),m(d(f(Bt,tt),-T[1]),d(f(ot,rt),I[1]))),w[2]),d(m(d(f(qt,_t),w[1]),m(d(f(ne,k),-T[1]),d(f(pt,O),I[1]))),-A[2])),m(d(m(d(f(Bt,tt),w[1]),m(d(f(ne,k),-A[1]),d(f($,B),I[1]))),T[2]),d(m(d(f(ot,rt),w[1]),m(d(f(pt,O),-A[1]),d(f($,B),T[1]))),-I[2]))),-R[3]),d(m(m(d(m(d(f(st,ft),A[1]),m(d(f(Y,gt),-T[1]),d(f(ot,rt),R[1]))),w[2]),d(m(d(f(st,ft),w[1]),m(d(f(Dt,U),-T[1]),d(f(pt,O),R[1]))),-A[2])),m(d(m(d(f(Y,gt),w[1]),m(d(f(Dt,U),-A[1]),d(f($,B),R[1]))),T[2]),d(m(d(f(ot,rt),w[1]),m(d(f(pt,O),-A[1]),d(f($,B),T[1]))),-R[2]))),I[3]))))),$t=m(m(m(d(m(m(d(m(d(f(jt,Gt),R[1]),m(d(f(at,ht),-E[1]),d(f(zt,nt),I[1]))),T[2]),d(m(d(f(jt,Gt),T[1]),m(d(f(qt,_t),-E[1]),d(f(Nt,Ot),I[1]))),-R[2])),m(d(m(d(f(at,ht),T[1]),m(d(f(qt,_t),-R[1]),d(f(st,ft),I[1]))),E[2]),d(m(d(f(zt,nt),T[1]),m(d(f(Nt,Ot),-R[1]),d(f(st,ft),E[1]))),-I[2]))),w[3]),m(d(m(m(d(m(d(f(jt,Gt),R[1]),m(d(f(at,ht),-E[1]),d(f(zt,nt),I[1]))),w[2]),d(m(d(f(jt,Gt),w[1]),m(d(f(ne,k),-E[1]),d(f(Ct,G),I[1]))),-R[2])),m(d(m(d(f(at,ht),w[1]),m(d(f(ne,k),-R[1]),d(f(Dt,U),I[1]))),E[2]),d(m(d(f(zt,nt),w[1]),m(d(f(Ct,G),-R[1]),d(f(Dt,U),E[1]))),-I[2]))),-T[3]),d(m(m(d(m(d(f(jt,Gt),T[1]),m(d(f(qt,_t),-E[1]),d(f(Nt,Ot),I[1]))),w[2]),d(m(d(f(jt,Gt),w[1]),m(d(f(ne,k),-E[1]),d(f(Ct,G),I[1]))),-T[2])),m(d(m(d(f(qt,_t),w[1]),m(d(f(ne,k),-T[1]),d(f(pt,O),I[1]))),E[2]),d(m(d(f(Nt,Ot),w[1]),m(d(f(Ct,G),-T[1]),d(f(pt,O),E[1]))),-I[2]))),R[3]))),m(m(d(m(m(d(m(d(f(at,ht),T[1]),m(d(f(qt,_t),-R[1]),d(f(st,ft),I[1]))),w[2]),d(m(d(f(at,ht),w[1]),m(d(f(ne,k),-R[1]),d(f(Dt,U),I[1]))),-T[2])),m(d(m(d(f(qt,_t),w[1]),m(d(f(ne,k),-T[1]),d(f(pt,O),I[1]))),R[2]),d(m(d(f(st,ft),w[1]),m(d(f(Dt,U),-T[1]),d(f(pt,O),R[1]))),-I[2]))),-E[3]),d(m(m(d(m(d(f(zt,nt),T[1]),m(d(f(Nt,Ot),-R[1]),d(f(st,ft),E[1]))),w[2]),d(m(d(f(zt,nt),w[1]),m(d(f(Ct,G),-R[1]),d(f(Dt,U),E[1]))),-T[2])),m(d(m(d(f(Nt,Ot),w[1]),m(d(f(Ct,G),-T[1]),d(f(pt,O),E[1]))),R[2]),d(m(d(f(st,ft),w[1]),m(d(f(Dt,U),-T[1]),d(f(pt,O),R[1]))),-E[2]))),I[3])),m(d(m(m(d(m(d(f(jt,Gt),T[1]),m(d(f(qt,_t),-E[1]),d(f(Nt,Ot),I[1]))),A[2]),d(m(d(f(jt,Gt),A[1]),m(d(f(Bt,tt),-E[1]),d(f(yt,H),I[1]))),-T[2])),m(d(m(d(f(qt,_t),A[1]),m(d(f(Bt,tt),-T[1]),d(f(ot,rt),I[1]))),E[2]),d(m(d(f(Nt,Ot),A[1]),m(d(f(yt,H),-T[1]),d(f(ot,rt),E[1]))),-I[2]))),w[3]),d(m(m(d(m(d(f(jt,Gt),T[1]),m(d(f(qt,_t),-E[1]),d(f(Nt,Ot),I[1]))),w[2]),d(m(d(f(jt,Gt),w[1]),m(d(f(ne,k),-E[1]),d(f(Ct,G),I[1]))),-T[2])),m(d(m(d(f(qt,_t),w[1]),m(d(f(ne,k),-T[1]),d(f(pt,O),I[1]))),E[2]),d(m(d(f(Nt,Ot),w[1]),m(d(f(Ct,G),-T[1]),d(f(pt,O),E[1]))),-I[2]))),-A[3])))),m(m(m(d(m(m(d(m(d(f(jt,Gt),A[1]),m(d(f(Bt,tt),-E[1]),d(f(yt,H),I[1]))),w[2]),d(m(d(f(jt,Gt),w[1]),m(d(f(ne,k),-E[1]),d(f(Ct,G),I[1]))),-A[2])),m(d(m(d(f(Bt,tt),w[1]),m(d(f(ne,k),-A[1]),d(f($,B),I[1]))),E[2]),d(m(d(f(yt,H),w[1]),m(d(f(Ct,G),-A[1]),d(f($,B),E[1]))),-I[2]))),T[3]),d(m(m(d(m(d(f(qt,_t),A[1]),m(d(f(Bt,tt),-T[1]),d(f(ot,rt),I[1]))),w[2]),d(m(d(f(qt,_t),w[1]),m(d(f(ne,k),-T[1]),d(f(pt,O),I[1]))),-A[2])),m(d(m(d(f(Bt,tt),w[1]),m(d(f(ne,k),-A[1]),d(f($,B),I[1]))),T[2]),d(m(d(f(ot,rt),w[1]),m(d(f(pt,O),-A[1]),d(f($,B),T[1]))),-I[2]))),-E[3])),m(d(m(m(d(m(d(f(Nt,Ot),A[1]),m(d(f(yt,H),-T[1]),d(f(ot,rt),E[1]))),w[2]),d(m(d(f(Nt,Ot),w[1]),m(d(f(Ct,G),-T[1]),d(f(pt,O),E[1]))),-A[2])),m(d(m(d(f(yt,H),w[1]),m(d(f(Ct,G),-A[1]),d(f($,B),E[1]))),T[2]),d(m(d(f(ot,rt),w[1]),m(d(f(pt,O),-A[1]),d(f($,B),T[1]))),-E[2]))),I[3]),d(m(m(d(m(d(f(zt,nt),T[1]),m(d(f(Nt,Ot),-R[1]),d(f(st,ft),E[1]))),A[2]),d(m(d(f(zt,nt),A[1]),m(d(f(yt,H),-R[1]),d(f(Y,gt),E[1]))),-T[2])),m(d(m(d(f(Nt,Ot),A[1]),m(d(f(yt,H),-T[1]),d(f(ot,rt),E[1]))),R[2]),d(m(d(f(st,ft),A[1]),m(d(f(Y,gt),-T[1]),d(f(ot,rt),R[1]))),-E[2]))),w[3]))),m(m(d(m(m(d(m(d(f(zt,nt),T[1]),m(d(f(Nt,Ot),-R[1]),d(f(st,ft),E[1]))),w[2]),d(m(d(f(zt,nt),w[1]),m(d(f(Ct,G),-R[1]),d(f(Dt,U),E[1]))),-T[2])),m(d(m(d(f(Nt,Ot),w[1]),m(d(f(Ct,G),-T[1]),d(f(pt,O),E[1]))),R[2]),d(m(d(f(st,ft),w[1]),m(d(f(Dt,U),-T[1]),d(f(pt,O),R[1]))),-E[2]))),-A[3]),d(m(m(d(m(d(f(zt,nt),A[1]),m(d(f(yt,H),-R[1]),d(f(Y,gt),E[1]))),w[2]),d(m(d(f(zt,nt),w[1]),m(d(f(Ct,G),-R[1]),d(f(Dt,U),E[1]))),-A[2])),m(d(m(d(f(yt,H),w[1]),m(d(f(Ct,G),-A[1]),d(f($,B),E[1]))),R[2]),d(m(d(f(Y,gt),w[1]),m(d(f(Dt,U),-A[1]),d(f($,B),R[1]))),-E[2]))),T[3])),m(d(m(m(d(m(d(f(Nt,Ot),A[1]),m(d(f(yt,H),-T[1]),d(f(ot,rt),E[1]))),w[2]),d(m(d(f(Nt,Ot),w[1]),m(d(f(Ct,G),-T[1]),d(f(pt,O),E[1]))),-A[2])),m(d(m(d(f(yt,H),w[1]),m(d(f(Ct,G),-A[1]),d(f($,B),E[1]))),T[2]),d(m(d(f(ot,rt),w[1]),m(d(f(pt,O),-A[1]),d(f($,B),T[1]))),-E[2]))),-R[3]),d(m(m(d(m(d(f(st,ft),A[1]),m(d(f(Y,gt),-T[1]),d(f(ot,rt),R[1]))),w[2]),d(m(d(f(st,ft),w[1]),m(d(f(Dt,U),-T[1]),d(f(pt,O),R[1]))),-A[2])),m(d(m(d(f(Y,gt),w[1]),m(d(f(Dt,U),-A[1]),d(f($,B),R[1]))),T[2]),d(m(d(f(ot,rt),w[1]),m(d(f(pt,O),-A[1]),d(f($,B),T[1]))),-R[2]))),E[3]))))),N=f(Xt,$t);return N[N.length-1]}return b}var S=[c,l,u];function _(m){var f=S[m.length];return f||(f=S[m.length]=a(m.length)),f.apply(void 0,m)}function y(m,f,M,d,b,w,A,T){function R(E,I,L,B,O,U){switch(arguments.length){case 0:case 1:return 0;case 2:return d(E,I);case 3:return b(E,I,L);case 4:return w(E,I,L,B);case 5:return A(E,I,L,B,O);case 6:return T(E,I,L,B,O,U)}for(var G=new Array(arguments.length),k=0;k<arguments.length;++k)G[k]=arguments[k];return m(G)}return R}function v(){for(;S.length<=o;)S.push(a(S.length));t.exports=y.apply(void 0,[_].concat(S));for(var m=0;m<=o;++m)t.exports[m]=S[m]}v()}}),ET=Vn({"node_modules/cdt2d/lib/delaunay.js"(i,t){"use strict";var e=AT()[4],n=ah();t.exports=s;function r(o,a,c,l,u,h){var p=a.opposite(l,u);if(!(p<0)){if(u<l){var g=l;l=u,u=g,g=h,h=p,p=g}a.isConstraint(l,u)||e(o[l],o[u],o[h],o[p])<0&&c.push(l,u)}}function s(o,a){for(var c=[],l=o.length,u=a.stars,h=0;h<l;++h)for(var p=u[h],g=1;g<p.length;g+=2){var x=p[g];if(!(x<h)&&!a.isConstraint(h,x)){for(var S=p[g-1],_=-1,y=1;y<p.length;y+=2)if(p[y-1]===x){_=p[y];break}_<0||e(o[h],o[x],o[S],o[_])<0&&c.push(h,x)}}for(;c.length>0;){for(var x=c.pop(),h=c.pop(),S=-1,_=-1,p=u[h],v=1;v<p.length;v+=2){var m=p[v-1],f=p[v];m===x?_=f:f===x&&(S=m)}S<0||_<0||e(o[h],o[x],o[S],o[_])>=0||(a.flip(h,x),r(o,a,c,S,h,_),r(o,a,c,h,_,S),r(o,a,c,_,x,S),r(o,a,c,x,S,_))}}}}),RT=Vn({"node_modules/cdt2d/lib/filter.js"(i,t){"use strict";var e=ah();t.exports=c;function n(l,u,h,p,g,x,S){this.cells=l,this.neighbor=u,this.flags=p,this.constraint=h,this.active=g,this.next=x,this.boundary=S}var r=n.prototype;function s(l,u){return l[0]-u[0]||l[1]-u[1]||l[2]-u[2]}r.locate=(function(){var l=[0,0,0];return function(u,h,p){var g=u,x=h,S=p;return h<p?h<u&&(g=h,x=p,S=u):p<u&&(g=p,x=u,S=h),g<0?-1:(l[0]=g,l[1]=x,l[2]=S,e.eq(this.cells,l,s))}})();function o(l,u){for(var h=l.cells(),p=h.length,g=0;g<p;++g){var x=h[g],S=x[0],_=x[1],y=x[2];_<y?_<S&&(x[0]=_,x[1]=y,x[2]=S):y<S&&(x[0]=y,x[1]=S,x[2]=_)}h.sort(s);for(var v=new Array(p),g=0;g<v.length;++g)v[g]=0;var m=[],f=[],M=new Array(3*p),d=new Array(3*p),b=null;u&&(b=[]);for(var w=new n(h,M,d,v,m,f,b),g=0;g<p;++g)for(var x=h[g],A=0;A<3;++A){var S=x[A],_=x[(A+1)%3],T=M[3*g+A]=w.locate(_,S,l.opposite(_,S)),R=d[3*g+A]=l.isConstraint(S,_);T<0&&(R?f.push(g):(m.push(g),v[g]=1),u&&b.push([_,S,-1]))}return w}function a(l,u,h){for(var p=0,g=0;g<l.length;++g)u[g]===h&&(l[p++]=l[g]);return l.length=p,l}function c(l,u,h){var p=o(l,h);if(u===0)return h?p.cells.concat(p.boundary):p.cells;for(var g=1,x=p.active,S=p.next,_=p.flags,y=p.cells,v=p.constraint,m=p.neighbor;x.length>0||S.length>0;){for(;x.length>0;){var f=x.pop();if(_[f]!==-g){_[f]=g;for(var M=y[f],d=0;d<3;++d){var b=m[3*f+d];b>=0&&_[b]===0&&(v[3*f+d]?S.push(b):(x.push(b),_[b]=g))}}}var w=S;S=x,x=w,S.length=0,g=-g}var A=a(y,_,u);return h?A.concat(p.boundary):A}}}),IT=Vn({"node_modules/cdt2d/cdt2d.js"(i,t){var e=wT(),n=TT(),r=ET(),s=RT();t.exports=u;function o(h){return[Math.min(h[0],h[1]),Math.max(h[0],h[1])]}function a(h,p){return h[0]-p[0]||h[1]-p[1]}function c(h){return h.map(o).sort(a)}function l(h,p,g){return p in h?h[p]:g}function u(h,p,g){Array.isArray(p)?(g=g||{},p=p||[]):(g=p||{},p=[]);var x=!!l(g,"delaunay",!0),S=!!l(g,"interior",!0),_=!!l(g,"exterior",!0),y=!!l(g,"infinity",!1);if(!S&&!_||h.length===0)return[];var v=e(h,p);if(x||S!==_||y){for(var m=n(h.length,c(p)),f=0;f<v.length;++f){var M=v[f];m.addTriangle(M[0],M[1],M[2])}return x&&r(h,m),_?S?y?s(m,0,y):m.cells():s(m,1,y):s(m,-1)}else return v}}}),Qx=IT();var kn=class{constructor(t){this.createFn=t,this._pool=[],this._index=0}getInstance(){return this._index>=this._pool.length&&this._pool.push(this.createFn()),this._pool[this._index++]}clear(){this._index=0}reset(){this._pool.length=0,this._index=0}};var jx=1e-16,CT=1e-16,rs=new D,t_=new D,e_=new kn(()=>({param:0,index:0})),PT=new kn(()=>new D);function DT(i,t,e,n){e_.clear(),t.length=0,e.length=0;for(let l=0,u=i.length;l<u;l++){let h=i[l];c(h.start),c(h.end)}for(let l=0,u=i.length;l<u;l++){let h=i[l];for(let p=l+1;p<u;p++){let g=i[p];h.distanceSqToLine3(g,rs,t_)<jx*n&&c(t_)}}let r=[];for(let l=0,u=i.length;l<u;l++){r.length=0;let h=i[l];for(let p=0,g=t.length;p<g;p++){let x=t[p],S=h.closestPointToPointParameter(x,!0);if(h.at(S,rs),x.distanceToSquared(rs)<jx*n){let _=e_.getInstance();_.param=S,_.index=p,r.push(_)}}r.sort(a);for(let p=0,g=r.length-1;p<g;p++){let x=r[p].index,S=r[p+1].index;x!==S&&e.push([x,S])}}let s=new Set,o=0;for(let l=0,u=e.length;l<u;l++){let h=e[l],p=Math.min(h[0],h[1]),g=Math.max(h[0],h[1]),x=p+","+g;s.has(x)||(s.add(x),e[o++]=h)}e.length=o;function a(l,u){return l.param-u.param}function c(l){for(let u=0;u<t.length;u++){let h=t[u];if(l===h||l.distanceToSquared(h)<CT*n)return u}return t.push(PT.getInstance().copy(l)),t.length-1}}var ec=class{constructor(){this.trianglePool=new kn(()=>new De),this.linePool=new kn(()=>new Ae),this.triangles=[],this.triangleIndices=[],this.constrainedEdges=[],this.triangleConnectivity=[],this.normal=new D,this.projOrigin=new D,this.projU=new D,this.projV=new D,this.baseTri=new De,this.baseIndices=new Array(3)}initialize(t,e=null,n=null,r=null){this.reset();let{normal:s,baseTri:o,projU:a,projV:c,projOrigin:l,constrainedEdges:u,linePool:h,baseIndices:p}=this;t.getNormal(s),o.copy(t),o.update(),p[0]=e,p[1]=n,p[2]=r,u.length=0;let g=h.getInstance();g.start.copy(o.a),g.end.copy(o.b);let x=h.getInstance();x.start.copy(o.b),x.end.copy(o.c);let S=h.getInstance();S.start.copy(o.c),S.end.copy(o.a),u.push(g,x,S),l.copy(o.a),a.subVectors(o.b,o.a).normalize(),c.crossVectors(s,a).normalize()}addConstraintEdge(t){let{constrainedEdges:e,linePool:n}=this,r=n.getInstance().copy(t);e.push(r)}_to2D(t,e){let{projOrigin:n,projU:r,projV:s}=this;return rs.subVectors(t,n),e.set(rs.dot(r),rs.dot(s),0)}_from2D(t,e,n){let{projOrigin:r,projU:s,projV:o}=this;return n.copy(r).addScaledVector(s,t).addScaledVector(o,e),n}triangulate(){let{triangles:t,trianglePool:e,triangleConnectivity:n,triangleIndices:r,linePool:s,baseTri:o,constrainedEdges:a,baseIndices:c}=this;t.length=0,e.clear();let l=[];for(let y=0,v=a.length;y<v;y++){let m=a[y],f=s.getInstance();this._to2D(m.start,f.start),this._to2D(m.end,f.end),l.push(f)}let u=0;for(let y=0;y<3;y++){let v=this._to2D(o.points[y],rs);u=Math.max(u,Math.abs(v.x),Math.abs(v.y))}let h=[],p=[];DT(l,h,p,u);let g=[];for(let y=0,v=h.length;y<v;y++){let m=h[y];g.push([m.x,m.y])}let x=Qx(g,p,{exterior:!1}),S=new Map;for(let y=0,v=p.length;y<v;y++){let m=p[y];S.set(`${m[0]}_${m[1]}`,-1),S.set(`${m[1]}_${m[0]}`,-1)}let _=`${c[0]}_${c[1]}_${c[2]}_`;for(let y=0,v=x.length;y<v;y++){let m=x[y],[f,M,d]=m,b=e.getInstance();this._from2D(g[f][0],g[f][1],b.a),this._from2D(g[M][0],g[M][1],b.b),this._from2D(g[d][0],g[d][1],b.c),t.push(b);let w=[];n.push(w);let A=[];r.push(A);for(let T=0;T<3;T++){let R=m[T];A.push(R<3?c[R]:_+R);let E=m[(T+1)%3],I=`${R}_${E}`;if(S.has(I)){let L=S.get(I);L!==-1&&(w.push(L),n[L].push(y))}else{let L=`${E}_${R}`;S.set(L,y)}}}}reset(){this.trianglePool.clear(),this.linePool.clear(),this.triangles.length=0,this.triangleIndices.length=0,this.triangleConnectivity.length=0,this.constrainedEdges.length=0}};var LT=1e-14,mp=new D,n_=new D,i_=new D;function pi(i,t=LT){mp.subVectors(i.b,i.a),n_.subVectors(i.c,i.a),i_.subVectors(i.b,i.c);let e=mp.angleTo(n_),n=mp.angleTo(i_),r=Math.PI-e-n;return Math.abs(e)<t||Math.abs(n)<t||Math.abs(r)<t||i.a.distanceToSquared(i.b)<t||i.a.distanceToSquared(i.c)<t||i.b.distanceToSquared(i.c)<t}var gp=1e-10,nc=1e-10,ji=new Ae,We=new Ae,tr=new D,r_=new D,s_=new D,ch=new Ze,xp=new De,ic=class{constructor(){this.trianglePool=new kn(()=>new me),this.triangles=[],this.normal=new D}initialize(t){this.reset();let{triangles:e,trianglePool:n,normal:r}=this;if(Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];if(s===0)a.getNormal(r);else if(Math.abs(1-a.getNormal(tr).dot(r))>gp)throw new Error("Triangle Splitter: Cannot initialize with triangles that have different normals.");let c=n.getInstance();c.copy(a),e.push(c)}else{t.getNormal(r);let s=n.getInstance();s.copy(t),e.push(s)}}splitByTriangle(t,e){let{triangles:n}=this;if(e){for(let s=0,o=n.length;s<o;s++){let a=n[s];a.coplanarCount=0}let r=[t.a,t.b,t.c];for(let s=0;s<3;s++){let o=(s+1)%3,a=r[s],c=r[o];t.getNormal(r_).normalize(),tr.subVectors(c,a).normalize(),s_.crossVectors(r_,tr),ch.setFromNormalAndCoplanarPoint(s_,a),this.splitByPlane(ch,t)}}else t.getPlane(ch),this.splitByPlane(ch,t)}splitByPlane(t,e){let{triangles:n,trianglePool:r}=this;xp.copy(e),xp.needsUpdate=!0;for(let s=0,o=n.length;s<o;s++){let a=n[s];if(!xp.intersectsTriangle(a,ji,!0))continue;let{a:c,b:l,c:u}=a,h=0,p=-1,g=!1,x=[],S=[],_=[c,l,u];for(let y=0;y<3;y++){let v=(y+1)%3;ji.start.copy(_[y]),ji.end.copy(_[v]);let m=t.distanceToPoint(ji.start),f=t.distanceToPoint(ji.end);if(Math.abs(m)<nc&&Math.abs(f)<nc){g=!0;break}if(m>0?x.push(y):S.push(y),Math.abs(m)<nc)continue;let M=!!t.intersectLine(ji,tr);!M&&Math.abs(f)<nc&&(tr.copy(ji.end),M=!0),M&&!(tr.distanceTo(ji.start)<gp)&&(tr.distanceTo(ji.end)<gp&&(p=y),h===0?We.start.copy(tr):We.end.copy(tr),h++)}if(!g&&h===2&&We.distance()>nc)if(p!==-1){p=(p+1)%3;let y=0;y===p&&(y=(y+1)%3);let v=y+1;v===p&&(v=(v+1)%3);let m=r.getInstance();m.a.copy(_[v]),m.b.copy(We.end),m.c.copy(We.start),pi(m)||n.push(m),a.a.copy(_[y]),a.b.copy(We.start),a.c.copy(We.end),pi(a)&&(n.splice(s,1),s--,o--)}else{let y=x.length>=2?S[0]:x[0];if(y===0){let d=We.start;We.start=We.end,We.end=d}let v=(y+1)%3,m=(y+2)%3,f=r.getInstance(),M=r.getInstance();_[v].distanceToSquared(We.start)<_[m].distanceToSquared(We.end)?(f.a.copy(_[v]),f.b.copy(We.start),f.c.copy(We.end),M.a.copy(_[v]),M.b.copy(_[m]),M.c.copy(We.start)):(f.a.copy(_[m]),f.b.copy(We.start),f.c.copy(We.end),M.a.copy(_[v]),M.b.copy(_[m]),M.c.copy(We.end)),a.a.copy(_[y]),a.b.copy(We.end),a.c.copy(We.start),pi(f)||n.push(f),pi(M)||n.push(M),pi(a)&&(n.splice(s,1),s--,o--)}else h===3&&console.warn("TriangleClipper: Coplanar clip not handled")}}reset(){this.triangles.length=0,this.trianglePool.clear()}};var rc=class{constructor(){this.coplanarSet=new Map,this.intersectionSet=new Map,this.edgeSet=new Map,this.ids=[]}add(t,e,n=!1){let{intersectionSet:r,coplanarSet:s,ids:o}=this;r.has(t)||(r.set(t,[]),o.push(t)),r.get(t).push(e),n&&(s.has(t)||s.set(t,new Set),s.get(t).add(e))}addIntersectionEdge(t,e){let{edgeSet:n}=this;n.has(t)||n.set(t,new Set),n.get(t).add(e)}getIntersectionEdges(t){return this.edgeSet.get(t)||null}};var _p=1e-10,NT=1e-15,BT=1e-10,UT=1e-10,o_=new Ae,Mo=new Ae,a_=new D,c_=new D,l_=new D,yp=new Ze,So=new D,lh=new D;function h_(i,t){i.getNormal(So),t.getNormal(lh);let e=So.dot(lh);if(Math.abs(1-Math.abs(e))>=BT)return!1;let n=So.dot(i.a),r=So.dot(t.a);return Math.abs(n-r)<UT}function u_(i,t,e,n){let r=0,s=1;i.delta(a_);let o=[t.a,t.b,t.c];for(let a=0;a<3;a++){let c=o[a],l=o[(a+1)%3];c_.subVectors(l,c),l_.crossVectors(e,c_),yp.setFromNormalAndCoplanarPoint(l_,c);let u=yp.distanceToPoint(i.start),h=yp.normal.dot(a_);if(Math.abs(h)<NT){if(u<-_p)return null;continue}let p=-u/h;if(h>0?r=Math.max(r,p):s=Math.min(s,p),r>s+_p)return null}return s-r<_p?null:(i.at(r,n.start),i.at(s,n.end),n)}function vp(i,t,e){let n=0;i.getNormal(So),t.getNormal(lh);let r=[t.a,t.b,t.c];for(let o=0;o<3;o++){Mo.start.copy(r[o]),Mo.end.copy(r[(o+1)%3]);let a=u_(Mo,i,So,o_);a!==null&&(n>=e.length&&e.push(new Ae),e[n].copy(a),n++)}let s=[i.a,i.b,i.c];for(let o=0;o<3;o++){Mo.start.copy(s[o]),Mo.end.copy(s[(o+1)%3]);let a=u_(Mo,t,lh,o_);a!==null&&(n>=e.length&&e.push(new Ae),e[n].copy(a),n++)}return n}var f_=!("REVISION"in ap),bo=new Ve,d_=new Pt,uh=new Ae,Mp=[],hh=new kn(()=>new Ae),wo=-1,To=1,sc=-2,oc=2,Ao=0,ss=1,dh=2,fh=null;function Sp(i){fh=i}function bp(i,t,e=null){i.getMidpoint(bo.origin),i.getNormal(bo.direction),e&&(bo.origin.applyMatrix4(e),bo.direction.transformDirection(e));let n=t.raycastFirst(bo,Ge);return!!(n&&bo.direction.dot(n.face.normal)>0)?wo:To}function m_(i,t){let e=new rc,n=new rc;return hh.clear(),d_.copy(i.matrixWorld).invert().multiply(t.matrixWorld),i.geometry.boundsTree.bvhcast(t.geometry.boundsTree,d_,{intersectsTriangles(r,s,o,a){if(!pi(r)&&!pi(s)){let l=(h_(r,s)?vp(r,s,Mp):0)>2;if(l||r.intersectsTriangle(s,uh,!0)){let h=f_?i.geometry.boundsTree.resolveTriangleIndex(o):o,p=f_?t.geometry.boundsTree.resolveTriangleIndex(a):a;if(e.add(h,p,l),n.add(p,h,l),l){let g=vp(r,s,Mp);for(let x=0;x<g;x++){let S=hh.getInstance().copy(Mp[x]);e.addIntersectionEdge(h,S),n.addIntersectionEdge(p,S)}}else{let g=hh.getInstance().copy(uh),x=hh.getInstance().copy(uh);e.addIntersectionEdge(h,g),n.addIntersectionEdge(p,x)}fh&&(fh.addEdge(uh),fh.addIntersectingTriangles(o,r,a,s))}}return!1}}),{aIntersections:e,bIntersections:n}}function wp(i,t,e=!1){switch(i){case 0:if(t===To||t===oc&&!e)return ss;break;case 1:if(e){if(t===wo)return Ao}else if(t===To||t===sc)return ss;break;case 2:if(e){if(t===To||t===sc)return ss}else if(t===wo)return Ao;break;case 4:if(t===wo)return Ao;if(t===To)return ss;break;case 3:if(t===wo||t===oc&&!e)return ss;break;case 5:if(!e&&(t===To||t===sc))return ss;break;case 6:if(!e&&(t===wo||t===oc))return ss;break;default:throw new Error(`Unrecognized CSG operation enum "${i}".`)}return dh}var Tp=class{constructor(t){this.triangle=new me().copy(t),this.intersects={}}addTriangle(t,e){this.intersects[t]=new me().copy(e)}getIntersectArray(){let t=[],{intersects:e}=this;for(let n in e)t.push(e[n]);return t}},ph=class{constructor(){this.data={}}addTriangleIntersection(t,e,n,r){let{data:s}=this;s[t]||(s[t]=new Tp(e)),s[t].addTriangle(n,r)}getTrianglesAsArray(t=null){let{data:e}=this,n=[];if(t!==null)t in e&&n.push(e[t].triangle);else for(let r in e)n.push(e[r].triangle);return n}getTriangleIndices(){return Object.keys(this.data).map(t=>parseInt(t))}getIntersectionIndices(t){let{data:e}=this;return e[t]?Object.keys(e[t].intersects).map(n=>parseInt(n)):[]}getIntersectionsAsArray(t=null,e=null){let{data:n}=this,r=new Set,s=[],o=a=>{if(n[a])if(e!==null)n[a].intersects[e]&&s.push(n[a].intersects[e]);else{let c=n[a].intersects;for(let l in c)r.has(l)||(r.add(l),s.push(c[l]))}};if(t!==null)o(t);else for(let a in n)o(a);return s}reset(){this.data={}}},mh=class{constructor(){this.enabled=!1,this.triangleIntersectsA=new ph,this.triangleIntersectsB=new ph,this.intersectionEdges=[]}addIntersectingTriangles(t,e,n,r){let{triangleIntersectsA:s,triangleIntersectsB:o}=this;s.addTriangleIntersection(t,e,n,r),o.addTriangleIntersection(n,r,t,e)}addEdge(t){this.intersectionEdges.push(t.clone())}reset(){this.triangleIntersectsA.reset(),this.triangleIntersectsB.reset(),this.intersectionEdges=[]}init(){this.enabled&&(this.reset(),Sp(this))}complete(){this.enabled&&Sp(null)}};var Gn=new Pt,os=new Pt,En=new Pt,wr=new Jt,mi=new me,as=new me,gi=new me,br=new me,cs=[],Bi=[],gh=new Set,g_=new D,x_=new D,__=new kn(()=>new me),y_=new D,xh=[];function S_(i,t,e,n,r,s={}){let{useGroups:o=!0}=s,{aIntersections:a,bIntersections:c}=m_(i,t),l=[],u=null,h;return h=o?0:-1,M_(i,t,a,e,!1,r,h),v_(i,t,a,e,!1,n,r,h),e.findIndex(g=>g!==6&&g!==5)!==-1&&(r.forEach(g=>g.clearIndexMap()),h=o?i.geometry.groups.length||1:-1,M_(t,i,c,e,!0,r,h),v_(t,i,c,e,!0,n,r,h)),r.forEach(g=>g.clearIndexMap()),cs.length=0,{groups:l,materials:u}}function v_(i,t,e,n,r,s,o,a=0){Gn.copy(t.matrixWorld).invert().multiply(i.matrixWorld),os.copy(Gn).invert(),r?En.copy(Gn):En.identity();let c=En.determinant()<0;wr.getNormalMatrix(En).multiplyScalar(c?-1:1);let l=i.geometry.groupIndices,u=i.geometry.index,h=i.geometry.attributes.position,p=t.geometry.boundsTree,g=t.geometry.index,x=t.geometry.attributes.position,S=e.ids;for(let _=0,y=S.length;_<y;_++){let v=S[_],m=a===-1?0:l[v]+a,f=3*v,M=f+0,d=f+1,b=f+2;u&&(M=u.getX(M),d=u.getX(d),b=u.getX(b)),mi.a.fromBufferAttribute(h,M),mi.b.fromBufferAttribute(h,d),mi.c.fromBufferAttribute(h,b),r&&(mi.a.applyMatrix4(Gn),mi.b.applyMatrix4(Gn),mi.c.applyMatrix4(Gn)),s.reset(),s.initialize(mi,M,d,b),xh.length=0,__.clear(),mi.getNormal(x_);let w=e.coplanarSet.get(v);if(w)for(let E of w){let I=3*E,L=I+0,B=I+1,O=I+2;g&&(L=g.getX(L),B=g.getX(B),O=g.getX(O));let U=__.getInstance();U.a.fromBufferAttribute(x,L),U.b.fromBufferAttribute(x,B),U.c.fromBufferAttribute(x,O),r||(U.a.applyMatrix4(os),U.b.applyMatrix4(os),U.c.applyMatrix4(os)),xh.push(U)}if(s.addConstraintEdge){let E=e.getIntersectionEdges(v);if(E)for(let I of E)s.addConstraintEdge(I);s.triangulate()}else{let I=e.intersectionSet.get(v);for(let L=0,B=I.length;L<B;L++){let O=I[L],U=w&&w.has(O),G=3*O,k=G+0,Z=G+1,$=G+2;g&&(k=g.getX(k),Z=g.getX(Z),$=g.getX($)),as.a.fromBufferAttribute(x,k),as.b.fromBufferAttribute(x,Z),as.c.fromBufferAttribute(x,$),r||(as.a.applyMatrix4(os),as.b.applyMatrix4(os),as.c.applyMatrix4(os)),s.splitByTriangle(as,U)}}let{triangles:A,triangleIndices:T=[],triangleConnectivity:R=[]}=s;for(let E=0,I=o.length;E<I;E++)o[E].initInterpolatedAttributeData(i.geometry,En,wr,M,d,b);gh.clear();for(let E=0,I=A.length;E<I;E++){if(gh.has(E))continue;let L=A[E],B=r?null:Gn,O=null;L.getMidpoint(g_);for(let U=0,G=xh.length;U<G;U++){let k=xh[U];if(k.containsPoint(g_)){k.getNormal(y_),O=x_.dot(y_)>0?oc:sc;break}}O===null&&(O=bp(L,p,B)),cs.length=0,Bi.length=0;for(let U=0,G=n.length;U<G;U++){let k=wp(n[U],O,r);k!==dh&&(cs.push(k),Bi.push(o[U]))}if(Bi.length!==0){let U=[E];for(;U.length>0;){let G=U.pop();if(gh.has(G))continue;gh.add(G);let k=T[G],Z=null,$=null,rt=null;k&&(Z=k[0],$=k[1],rt=k[2]);let gt=A[G];mi.getBarycoord(gt.a,br.a),mi.getBarycoord(gt.b,br.b),mi.getBarycoord(gt.c,br.c);for(let H=0,tt=Bi.length;H<tt;H++){let dt=Bi[H],ot=cs[H]===Ao,ft=c!==ot;dt.appendInterpolatedAttributeData(m,br.a,Z,ft),ft?(dt.appendInterpolatedAttributeData(m,br.c,rt,ft),dt.appendInterpolatedAttributeData(m,br.b,$,ft)):(dt.appendInterpolatedAttributeData(m,br.b,$,ft),dt.appendInterpolatedAttributeData(m,br.c,rt,ft))}}}}}return S.length}function M_(i,t,e,n,r,s,o=0){Gn.copy(t.matrixWorld).invert().multiply(i.matrixWorld),r?En.copy(Gn):En.identity();let a=En.determinant()<0;wr.getNormalMatrix(En).multiplyScalar(a?-1:1);let c=t.geometry.boundsTree,l=i.geometry.groupIndices,u=i.geometry.index,p=i.geometry.attributes.position,g=[],x=i.geometry.halfEdges,S=new Set(e.ids),_=vo(i.geometry);for(let y=0;y<_&&S.size!==_;y++){if(S.has(y))continue;S.add(y),g.push(y);let v=3*y,m=v+0,f=v+1,M=v+2;u&&(m=u.getX(m),f=u.getX(f),M=u.getX(M)),gi.a.fromBufferAttribute(p,m),gi.b.fromBufferAttribute(p,f),gi.c.fromBufferAttribute(p,M),r&&(gi.a.applyMatrix4(Gn),gi.b.applyMatrix4(Gn),gi.c.applyMatrix4(Gn));let d=bp(gi,c,r?null:Gn);cs.length=0,Bi.length=0;for(let b=0,w=n.length;b<w;b++){let A=wp(n[b],d,r);A!==dh&&(cs.push(A),Bi.push(s[b]))}for(;g.length>0;){let b=g.pop();for(let w=0;w<3;w++){let A=x.getSiblingTriangleIndex(b,w);A!==-1&&!S.has(A)&&(g.push(A),S.add(A))}if(Bi.length!==0){let w=3*b,A=w+0,T=w+1,R=w+2;u&&(A=u.getX(A),T=u.getX(T),R=u.getX(R));let E=o===-1?0:l[b]+o;if(gi.a.fromBufferAttribute(p,A),gi.b.fromBufferAttribute(p,T),gi.c.fromBufferAttribute(p,R),!pi(gi))for(let I=0,L=Bi.length;I<L;I++){let B=Bi[I],G=cs[I]===Ao!==a;B.appendIndexFromGeometry(i.geometry,En,wr,E,A,G),G?(B.appendIndexFromGeometry(i.geometry,En,wr,E,R,G),B.appendIndexFromGeometry(i.geometry,En,wr,E,T,G)):(B.appendIndexFromGeometry(i.geometry,En,wr,E,T,G),B.appendIndexFromGeometry(i.geometry,En,wr,E,R,G))}}}}}function zT(i){return i=~~i,i+4-i%4}var _h=class{constructor(t,e=500){this.expansionFactor=1.5,this.type=t,this.length=0,this.array=null,this.setSize(e)}setType(t){if(t===this.type)return;if(this.length!==0)throw new Error("TypeBackedArray: Cannot change the type while there is used data in the buffer.");let e=this.array.buffer;this.array=new t(e),this.type=t}setSize(t){if(this.array&&t===this.array.length)return;let e=this.type,n=ih()?SharedArrayBuffer:ArrayBuffer,r=new e(new n(zT(t*e.BYTES_PER_ELEMENT)));this.array&&r.set(this.array,0),this.array=r}expand(){let{array:t,expansionFactor:e}=this;this.setSize(t.length*e)}push(...t){let{array:e,length:n}=this;n+t.length>e.length&&(this.expand(),e=this.array);for(let r=0,s=t.length;r<s;r++)e[n+r]=t[r];this.length+=t.length}clear(){this.length=0}};var Rn=new D,Ap=new D,Ep=new D,Rp=new D,yh=new ue,VT=new ue,kT=new ue,GT=new ue;function HT(i,t,e,n,r,s=!1,o=!1){return r.set(0,0,0,0).addScaledVector(i,n.x).addScaledVector(t,n.y).addScaledVector(e,n.z),s&&r.normalize(),o&&r.multiplyScalar(-1),r}function b_(i,t,e){switch(t){case 1:e.push(i.x);break;case 2:e.push(i.x,i.y);break;case 3:e.push(i.x,i.y,i.z);break;case 4:e.push(i.x,i.y,i.z,i.w);break}}var ac=class extends _h{get count(){return this.length/this.itemSize}constructor(...t){super(...t),this.itemSize=1,this.normalized=!1}},vh=class{constructor(){this.attributeData={},this.groupIndices=[],this.forwardIndexMap=new Map,this.invertedIndexMap=new Map,this.interpolatedFields={}}initFromGeometry(t,e){this.clear();let{attributeData:n}=this,r=t.attributes;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=r[a],l=c.array.constructor;n[a]||(n[a]=new ac(l)),n[a].setType(l),n[a].itemSize=c.itemSize,n[a].normalized=c.normalized}for(let s in n)e.includes(s)||delete n[s]}initInterpolatedAttributeData(t,e,n,r,s,o){let{attributeData:a,interpolatedFields:c}=this,{attributes:l}=t;for(let u in a){let h=l[u];if(!h)throw new Error(`CSG Operations: Attribute ${u} not available on geometry.`);let p,g,x;if(u==="position"?(p=Ap.fromBufferAttribute(h,r).applyMatrix4(e),g=Ep.fromBufferAttribute(h,s).applyMatrix4(e),x=Rp.fromBufferAttribute(h,o).applyMatrix4(e)):u==="normal"?(p=Ap.fromBufferAttribute(h,r).applyNormalMatrix(n),g=Ep.fromBufferAttribute(h,s).applyNormalMatrix(n),x=Rp.fromBufferAttribute(h,o).applyNormalMatrix(n)):u==="tangent"?(p=Ap.fromBufferAttribute(h,r).transformDirection(e),g=Ep.fromBufferAttribute(h,s).transformDirection(e),x=Rp.fromBufferAttribute(h,o).transformDirection(e)):(p=VT.fromBufferAttribute(h,r),g=kT.fromBufferAttribute(h,s),x=GT.fromBufferAttribute(h,o)),!c[u])c[u]=[p.clone(),g.clone(),x.clone()];else{let S=c[u];S[0].copy(p),S[1].copy(g),S[2].copy(x)}}}appendInterpolatedAttributeData(t,e,n=null,r=!1){let{groupIndices:s,attributeData:o,interpolatedFields:a,forwardIndexMap:c,invertedIndexMap:l}=this;for(;s.length<=t;)s.push(new ac(Uint32Array));let u=r?l:c,h=s[t];if(n!==null&&u.has(n))h.push(u.get(n));else{u.set(n,o.position.count),h.push(o.position.count);for(let p in a){let g=o[p],x=p==="normal"||p==="tangent",S=r&&x,_=g.itemSize,[y,v,m]=a[p];HT(y,v,m,e,yh,x,S),b_(yh,_,g)}}}appendIndexFromGeometry(t,e,n,r,s,o=!1){let{groupIndices:a,attributeData:c,forwardIndexMap:l,invertedIndexMap:u}=this;for(;a.length<=r;)a.push(new ac(Uint32Array));let h=o?u:l,p=a[r];if(s!==null&&h.has(s))p.push(h.get(s));else{h.set(s,c.position.count),p.push(c.position.count);let{attributes:g}=t;for(let x in c){let S=c[x],_=g[x];if(!_)throw new Error(`CSG Operations: Attribute ${x} not available on geometry.`);let y=_.itemSize;x==="position"?(Rn.fromBufferAttribute(_,s).applyMatrix4(e),S.push(Rn.x,Rn.y,Rn.z)):x==="normal"?(Rn.fromBufferAttribute(_,s).applyNormalMatrix(n),o&&Rn.multiplyScalar(-1),S.push(Rn.x,Rn.y,Rn.z)):x==="tangent"?(Rn.fromBufferAttribute(_,s).transformDirection(e),o&&Rn.multiplyScalar(-1),S.push(Rn.x,Rn.y,Rn.z)):(yh.fromBufferAttribute(_,s),b_(yh,y,S))}}}buildGeometry(t,e){let n=!1,{groupIndices:r,attributeData:s}=this,{attributes:o,index:a}=t;for(let u in s){let h=s[u],{type:p,itemSize:g,normalized:x,length:S,count:_}=h,y=h.array.buffer,v=o[u];(!v||v.count<_||v.array.type!==p)&&(v=new xe(new p(S),g,x),t.setAttribute(u,v),n=!0),v.array.set(new p(y,0,S),0),v.needsUpdate=!0}let c=r.reduce((u,h)=>h.count+u,0);(!t.index||a.count<c||a.array.type!==Uint32Array)&&(t.setIndex(new xe(new Uint32Array(c),1)),n=!0),t.clearGroups();let l=0;for(let u=0,h=Math.min(e.length,r.length);u<h;u++){let{index:p,materialIndex:g}=e[u],{count:x}=r[p],S=r[p].array.buffer;x!==0&&(t.index.array.set(new Uint32Array(S,0,x),l),t.addGroup(l,x,g),l+=x)}t.setDrawRange(0,l),t.boundsTree=null,t.boundingBox=null,t.boundingSphere=null,n&&t.dispose()}clearIndexMap(){this.forwardIndexMap.clear(),this.invertedIndexMap.clear()}clear(){let{groupIndices:t,attributeData:e}=this;this.interpolatedFields={};for(let n in e)e[n].clear();t.forEach(n=>{n.clear()}),this.clearIndexMap()}};function w_(i,t){for(let e in i.attributes)t.includes(e)||(i.deleteAttribute(e),i.dispose());return i}function T_(i,t){let e=[];for(let n=0,r=i.length;n<r;n++){let s=i[n],o=t[s.materialIndex];e.push({...s,materialIndex:t.indexOf(o)})}return e}function A_(i,t){let e=[],n=new Map;for(let r=0,s=i.length;r<s;r++){let o=i[r];n.has(o.materialIndex)||(n.set(o.materialIndex,e.length),e.push(t[o.materialIndex])),o.materialIndex=n.get(o.materialIndex)}return e}function E_(i){for(let t=0;t<i.length-1;t++){let e=i[t],n=i[t+1];if(e.materialIndex===n.materialIndex){let r=e.start,s=n.start+n.count;n.start=r,n.count=s-r,i.splice(t,1),t--}}}function Ip(i,t){let e=t;return Array.isArray(t)||(e=[],i.forEach(n=>{e[n.materialIndex]=t})),e}var Mh=class{get useCDTClipping(){return this.triangleSplitter instanceof ec}set useCDTClipping(t){t!==this.useCDTClipping&&(this.triangleSplitter=t?new ec:new ic)}constructor(){this.triangleSplitter=new ic,this.geometryBuilders=[],this.attributes=["position","uv","normal"],this.useGroups=!0,this.consolidateGroups=!0,this.removeUnusedMaterials=!0,this.debug=new mh}getGroupRanges(t){return!this.useGroups||t.groups.length===0?[{start:0,count:1/0,materialIndex:0}]:t.groups.map(n=>({...n}))}evaluate(t,e,n,r=new Sr){let s=!0;if(Array.isArray(n)||(n=[n]),Array.isArray(r)||(r=[r],s=!1),r.length!==n.length)throw new Error("Evaluator: operations and target array passed as different sizes.");t.prepareGeometry(),e.prepareGeometry();let{triangleSplitter:o,geometryBuilders:a,attributes:c,useGroups:l,consolidateGroups:u,removeUnusedMaterials:h,debug:p}=this;for(;a.length<r.length;)a.push(new vh);r.forEach((m,f)=>{a[f].initFromGeometry(t.geometry,c),w_(m.geometry,c)}),p.init(),S_(t,e,n,o,a,{useGroups:l}),p.complete();let g=this.getGroupRanges(t.geometry),x=Ip(g,t.material),S=this.getGroupRanges(e.geometry),_=Ip(S,e.material);S.forEach(m=>m.materialIndex+=x.length);let y=[...x,..._],v=[...g,...S].map((m,f)=>({...m,index:f}));return l?l&&u&&(v=T_(v,y),v.sort((m,f)=>m.materialIndex-f.materialIndex)):v=[{start:0,count:1/0,index:0,materialIndex:0}],r.forEach((m,f)=>{let M=m.geometry;a[f].buildGeometry(M,v),t.matrixWorld.decompose(m.position,m.quaternion,m.scale),m.updateMatrix(),m.matrixWorld.copy(t.matrixWorld),l?(m.material=y,u&&E_(M.groups),h&&(m.material=A_(M.groups,y))):m.material=y[0]}),s?r:r[0]}evaluateHierarchy(t,e=new Sr){t.updateMatrixWorld(!0);let n=(s,o)=>{let a=s.children;for(let c=0,l=a.length;c<l;c++){let u=a[c];u.isOperationGroup?n(u,o):o(u)}},r=s=>{let o=s.children,a=!1;for(let l=0,u=o.length;l<u;l++){let h=o[l];a=r(h)||a}let c=s.isDirty();if(c&&s.markUpdated(),a&&!s.isOperationGroup){let l;return n(s,u=>{l?l=this.evaluate(l,u,u.operation):l=this.evaluate(s,u,u.operation)}),s._cachedGeometry=l.geometry,s._cachedMaterials=l.material,!0}else return a||c};return r(t),e.geometry=t._cachedGeometry,e.material=t._cachedMaterials,e}reset(){this.triangleSplitter.reset()}};function Cp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ge;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],p=0,g=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in h.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(h.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in h.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,u),l+=x}}if(e){let u=0,h=[];for(let p=0;p<i.length;++p){let g=i[p].index;for(let x=0;x<g.count;++x)h.push(g.getX(x)+u);u+=i[p].attributes.position.count}c.setIndex(h)}for(let u in s){let h=R_(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<h;++p){let g=[];for(let S=0;S<o[u].length;++S)g.push(o[u][S][p]);let x=R_(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}}return c}function R_(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Ne:u.gpuType;if(r===-1&&(r=h),r!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let p=0,g=u.count;p<g;p++)for(let x=0;x<e;x++){let S=u.getComponent(p,x);a.setComponent(p+h,x,S)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}var XT=new Float64Array(1),ND=new Int32Array(XT.buffer);var bh=globalThis.matchMedia?.("(max-width: 760px)").matches,wh=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ti=i=>new te(i),Ui=(i,t)=>new et((i-495)/100,(502-t)/100),wn={uA:{value:0},uB:{value:0},uPh:{value:0},uC:{value:0},uDir:{value:new et(1,0)}},qT=`
uniform float uA,uB,uPh,uC; uniform vec2 uDir;
float bz(vec2 p){ float d=dot(p,uDir); float c=max(0.,dot(p-vec2(1.3,-2.6),normalize(vec2(.62,-.78))));
 return uA*d*d*.06+uB*sin(d*.85+uPh)*.55+uC*c*c*.42; }
`;function Pp(i){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,wn),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+qT).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        { float e=.02; vec2 q=position.xy; float gx=(bz(q+vec2(e,0.))-bz(q-vec2(e,0.)))/(2.*e), gy=(bz(q+vec2(0.,e))-bz(q-vec2(0.,e)))/(2.*e);
          objectNormal=normalize(objectNormal+vec3(-gx,-gy,0.)*objectNormal.z+vec3(0.,0.,gx*objectNormal.x+gy*objectNormal.y)); }`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=bz(position.xy);`)},i.customProgramCacheKey=()=>"bend"+i.type,i}var I_=(i={})=>Pp(new Hs({depthPacking:kf,side:Ge,...i}));function YT(i){let t=bh?1.6:2.2,e=660,n=880,r=165,s=62,o=document.createElement("canvas");o.width=e*t,o.height=n*t;let a=o.getContext("2d");a.scale(t,t),a.translate(-r,-s),a.beginPath(),a.moveTo(196,80),a.lineTo(795,80),a.lineTo(795,921),a.lineTo(196,921);for(let h=0;h<15;h++){let p=921-h*56.07;a.lineTo(177.5,p-28),a.lineTo(196,p-56.07)}a.closePath(),a.save(),a.clip(),a.fillStyle="#FEFEFA",a.fillRect(100,0,900,1e3);let c=wh(5);for(let h=0;h<5200;h++)a.fillStyle=c()>.5?"rgba(120,110,80,.035)":"rgba(255,255,255,.5)",a.fillRect(170+c()*640,70+c()*860,1+c()*3.5,.7);a.strokeStyle="#C6D9E8",a.lineWidth=4.2;for(let h=0;h<11;h++)a.beginPath(),a.moveTo(196.5+h*56.15,70),a.lineTo(196.5+h*56.15,930),a.stroke();for(let h=0;h<16;h++)a.beginPath(),a.moveTo(196,80+h*56.1),a.lineTo(800,80+h*56.1),a.stroke();a.strokeStyle="rgba(240,120,108,.68)",a.lineWidth=7;let l=i?727.5:264;a.beginPath(),a.moveTo(l,70),a.lineTo(l,930),a.stroke(),a.restore(),a.globalCompositeOperation="destination-out";for(let h of[239,763])a.beginPath(),a.arc(233,h,24.5,0,7),a.fill();let u=new $o(o);return u.colorSpace=_n,u.anisotropy=8,u.generateMipmaps=!0,{t:u,w:e/100,h:n/100,cx:(r+e/2-495)/100,cy:(502-s-n/2)/100}}function C_(){let i=new Oe,t=YT(!0),e=new qi(t.w,t.h,60,80);e.translate(t.cx,t.cy,0);let n=Pp(new An({map:t.t,alphaTest:.5,roughness:.86,side:Ge,sheen:.2})),r=new se(e,n);return r.castShadow=r.receiveShadow=!0,r.customDepthMaterial=I_({map:t.t,alphaTest:.5}),i.add(r),i}var P_="#F0593F",ZT="#1D2F6B",JT=(i,t={})=>Pp(new An({color:i,roughness:.42,clearcoat:.35,clearcoatRoughness:.3,...t}));function cc(i,t){let e=new se(new ge,JT(i,t));return e.castShadow=e.receiveShadow=!0,e.customDepthMaterial=I_(),e}function $T(i,t,e,n,r){let s=Math.max(i.distanceTo(t),.001),o=new jo(e/2,s,10,20,Math.max(1,Math.ceil(s*5)));return o.scale(1,1,n/e*1),o.rotateZ(Math.atan2(t.y-i.y,t.x-i.x)-Math.PI/2),o.translate((i.x+t.x)/2,(i.y+t.y)/2,r),o}function Th(i,t,e,n,r=.02){let s=0;for(let c=1;c<i.length;c++)s+=i[c].distanceTo(i[c-1]);let o=s*t,a=[];for(let c=1;c<i.length&&o>0;c++){let l=i[c].distanceTo(i[c-1]),u=Math.min(1,o/l);a.push($T(i[c-1],i[c-1].clone().lerp(i[c],u),e,n,r)),o-=l}return a.length?Cp(a):new ge}function D_(i,t){let e=0;for(let r=1;r<i.length;r++)e+=i[r].distanceTo(i[r-1]);let n=e*t;for(let r=1;r<i.length;r++){let s=i[r].distanceTo(i[r-1]);if(n<=s)return i[r-1].clone().lerp(i[r],n/s);n-=s}return i[i.length-1].clone()}var Dp=i=>[Ui(301,256+242*i),Ui(346,304+242*i),Ui(441,178+242*i)],Lp=i=>[Ui(451,266+242*i),Ui(722,254+242*i)],L_=i=>new Fr(Ui(463,266+242*i),Ui(575,226+242*i),Ui(612,298+242*i),Ui(718,262+242*i)).getPoints(22),N_=()=>cc(P_),B_=()=>cc(P_);function U_(){return cc("#33437C",{roughness:.5,clearcoat:.35})}var Np=i=>Ui(345.5,258+242*i);function F_(i){let t=(u,h,p)=>{let g=h/2;return u.moveTo(-g+p,-g),u.lineTo(g-p,-g),u.absarc(g-p,-g+p,p,-Math.PI/2,0),u.lineTo(g,g-p),u.absarc(g-p,g-p,p,0,Math.PI/2),u.lineTo(-g+p,g),u.absarc(-g+p,g-p,p,Math.PI/2,Math.PI),u.lineTo(-g,-g+p),u.absarc(-g+p,-g+p,p,Math.PI,Math.PI*1.5),u},e=t(new lr,1.4,.28),n=t(new Or,1.13,.14);e.holes.push(n);let r=new aa(e,{depth:.05,bevelEnabled:!0,bevelThickness:.045,bevelSize:.03,bevelSegments:5,curveSegments:14}),s=new ua(t(new lr,1.2,.16),8);s.translate(0,0,.012);let o=Np(i);r.translate(o.x,o.y,.03),s.translate(o.x,o.y,0);let a=new Oe,c=cc(ZT);c.geometry=r;let l=cc("#ffffff",{roughness:.8,clearcoat:0});return l.geometry=s,l.castShadow=!1,l.material.side=Ge,a.add(c,l),a}var Bp=i=>{let t=(i+2.25)/4.45;if(t<=0||t>=1)return 0;let e=.8*Math.pow(t,.82)*(1-.1*t);return t>.93&&(e*=Math.sqrt(Math.max(0,1-Math.pow((t-.93)/.07,2)*.82))),t<.03&&(e*=Math.sqrt(t/.03)),e},Sh=wh(11),KT=Array.from({length:34},()=>({y:-2+Sh()*4,a:Sh()*6.283,w:.35+Sh()*.7,d:.5+Sh()*.5}));function QT(){let i=bh?64:88,t=bh?84:116,e=[],n=[],r=[],s=ti("#F57A12"),o=ti("#FF9429"),a=ti("#B4480A"),c=ti("#C4580C");for(let u=0;u<=t;u++)for(let h=0;h<i;h++){let p=-2.25+4.45*u/t,g=h/i*2*Math.PI,x=Bp(p),S=0;for(let y of KT){let v=Math.atan2(Math.sin(g-y.a),Math.cos(g-y.a));if(Math.abs(v)>y.w)continue;let m=p-y.y+.1*v*v/y.w;S=Math.max(S,Math.exp(-Math.pow(m/.028,2))*Math.pow(Math.cos(v/y.w*Math.PI/2),.7)*y.d)}x*=1+.012*Math.sin(p*7+Math.sin(g*2))+.012*Math.sin(g*3+p*2),x=Math.max(0,x-S*.06),(u===0||u===t)&&(x=0),e.push(x*Math.cos(g),p,x*Math.sin(g));let _=s.clone().lerp(o,.5+.5*Math.sin(p*3.1+g*2));_.lerp(a,S*.95),p>1.95&&_.lerp(c,(p-1.95)/.25*.8),n.push(_.r,_.g,_.b)}for(let u=0;u<t;u++)for(let h=0;h<i;h++){let p=u*i+h,g=u*i+(h+1)%i,x=p+i,S=g+i;u>0&&r.push(p,x,g),u<t-1&&r.push(g,x,S)}let l=new ge;return l.setAttribute("position",new ce(e,3)),l.setAttribute("color",new ce(n,3)),l.setIndex(r),l.computeVertexNormals(),l.setAttribute("uv",new ce(new Float32Array(e.length/3*2),2)),l}var jT=new An({vertexColors:!0,roughness:.42,emissive:"#F06400",emissiveIntensity:.16,clearcoat:.5,clearcoatRoughness:.3,side:Ge}),O_=new An({vertexColors:!0,roughness:.5,emissive:"#FFA83A",emissiveIntensity:.42,clearcoat:.4,clearcoatRoughness:.35,side:Ge}),z_=(i,t,e)=>{let n=Math.sin(i*12.99+t*78.23+e*37.7)*43758.5;return n-Math.floor(n)};function tA(i){let t=[],e=(o,a,c,l,u=40)=>{let h=new Vr(l,u,u),p=h.attributes.position;for(let x=0;x<p.count;x++){let S=new D().fromBufferAttribute(p,x),_=S.clone().normalize(),y=1+.018*Math.sin(_.x*23+_.y*9)*Math.sin(_.y*21+_.z*13);p.setXYZ(x,S.x*y,S.y*y,S.z*y)}h.setAttribute("color",new xe(new Float32Array(p.count*3).fill(1),3));let g=new Sr(h,O_);g.position.set(o,a,c),g.updateMatrixWorld(),t.push(g)},n=Bp(i),r=n+.2,s=.26;e(r,i,s,.6,bh?28:40);for(let o=-2;o<=2;o++){let a=Math.PI+o*.5;e(r+.56*Math.cos(a),i+.56*Math.sin(a),s+.06,.17,16)}return t}function V_(){let i=new Oe,t=new Mh;t.useGroups=!0,t.attributes=["position","normal","uv","color"];let e=x=>{let S=x.geometry,_=S.attributes.position,y=S.attributes.color,v=ti("#FFC65C"),m=ti("#FF9A2E"),f=ti("#FFB04A"),M=ti("#F57F1A"),d=Array.isArray(x.material)?x.material:[x.material];for(let b of S.groups)if(d[b.materialIndex]===O_)for(let w=b.start;w<b.start+b.count;w++){let A=S.index?S.index.getX(w):w,T=_.getX(A),R=_.getY(A),E=_.getZ(A),I=Math.hypot(T,E)/Math.max(.2,Bp(R)),L=I<.42?v.clone().lerp(m,Math.pow(I/.42,4)):m.clone().lerp(f,Math.min(1,(I-.42)/.25));I>.86&&L.lerp(M,(I-.86)/.14),L.offsetHSL(0,0,(z_(T*9|0,R*9|0,E*9|0)-.5)*.03),y.setXYZ(A,L.r,L.g,L.b)}return x},n=new Sr(QT(),jT);n.updateMatrixWorld();let r=n,s=[n];for(let x of[1.05,0]){for(let S of tA(x))r=t.evaluate(r,S,1);s.push(e(r))}s.forEach(x=>{x.castShadow=x.receiveShadow=!0,i.add(x)});let o=new Oe;o.position.set(0,2.08,0),i.add(o);let a=[],c=wh(3),l=()=>{let x=new Vr(1,10,8),S=x.attributes.position;for(let _=0;_<S.count;_++){let y=S.getX(_),v=S.getY(_),m=S.getZ(_),f=Math.sqrt(Math.max(0,1-v*v)),M=(v+1)/2;S.setXYZ(_,y*.36*(1.1-.35*M),M,m*.13+.1*M*M-Math.abs(y)*-.12)}return x.computeVertexNormals(),x},u=(x,S)=>{let _=x.attributes.position.count,y=new Float32Array(_*3),v=x.attributes.position;for(let m=0;m<_;m++)y[m*3]=S.r,y[m*3+1]=S.g,y[m*3+2]=S.b;return x.setAttribute("color",new xe(y,3)),x};[[.46,2.2,-.15,0],[.18,2.35,-.25,.1],[-.2,2.15,-.1,-.1],[-.58,2.05,-.05,0],[-.02,1.75,.55,.2],[.3,1.5,.5,.1],[-.38,1.55,.5,0]].forEach(([x,S,_,y],v)=>{let m=new D(-Math.sin(x),Math.cos(x),_*.5).normalize(),f=[0,.33,.66,1].map(b=>new D(m.x*S*b+-x*.35*b*b*.5,m.y*S*b,m.z*S*b+.12*b*b)),M=new Ur(f);a.push(u(new Gs(M,16,.042,8),ti("#4E8F26")));let d=7;for(let b=0;b<d;b++){let w=.36+.62*b/(d-1),A=M.getPoint(Math.min(1,w)),T=M.getTangent(Math.min(1,w)),R=Math.atan2(-T.x,T.y);for(let E of b===d-1?[-1,0,1]:[-1,1]){let I=l(),L=(.46-.16*b/d)*(.9+c()*.2);I.scale(L,L,L),I.rotateX(.25+c()*.25),I.rotateY(E*.35),I.rotateZ(R-E*(.95-.25*b/d)),I.translate(A.x,A.y,A.z);let B=ti("#3E9A33").lerp(ti("#7CC552"),c()*.75+(v>3?.1:0));a.push(u(I,B))}}});let p=u(new Vr(.3,24,12),ti("#5C8F26"));p.scale(1,.28,1),p.translate(0,.06,0),a.push(p);let g=new se(Cp(a.map(x=>(x=x.index?x.toNonIndexed():x,x))),new An({vertexColors:!0,roughness:.5,emissive:"#3E8F2A",emissiveIntensity:.1,clearcoat:.3,clearcoatRoughness:.4,side:Ge}));return g.castShadow=g.receiveShadow=!0,o.add(g),{root:i,leaves:o,setBites:x=>s.forEach((S,_)=>S.visible=_===x)}}function Up(i,t){let e=new Oe,n=wh(t),r=[];for(let s=0;s<i;s++){let o=new ca(1,1),a=o.attributes.position;for(let h=0;h<a.count;h++){let p=a.getX(h),g=a.getY(h),x=a.getZ(h),S=.7+.6*z_(Math.round(p*50)+s,Math.round(g*50),Math.round(x*50));a.setXYZ(h,p*S,g*S*.75,x*S)}o.computeVertexNormals();let c=new se(o,new An({color:["#FF9A2E","#FFB955","#F57A12","#FFA63A"][s%4],roughness:.5,clearcoat:.4}));c.castShadow=s<7,e.add(c);let l=n()*6.283,u=3+n()*8;r.push({m:c,v:new D(Math.cos(l)*u+2.2,Math.sin(l)*u+3.5,-1+n()*9),s:s<7?.13+n()*.13:.03+n()*.08,w:new D(n()*18-9,n()*18-9,n()*18-9)})}return{g:e,at(s,o){r.forEach(({m:a,v:c,s:l,w:u})=>{if(a.visible=s>0&&s<1.3,!a.visible)return;let h=(1-Math.exp(-1.6*s))/1.6;a.position.set(o.x+c.x*h,o.y+c.y*h-15*s*s*.5,o.z+c.z*h),a.scale.setScalar(l*Math.min(1,s*30+.2)*(1-Math.max(0,(s-.8)/.5))),a.rotation.set(u.x*s,u.y*s,u.z*s)})}}}function k_(){let i=new Oe,t=(l,u)=>{let h=new se(new la(l.map(([p,g])=>new et(p,g)),56),u);return h.castShadow=h.receiveShadow=!0,i.add(h),h},e=new An({color:"#24387A",roughness:.22,clearcoat:1,clearcoatRoughness:.05}),n=new An({color:"#F0593F",roughness:.25,clearcoat:1,clearcoatRoughness:.08}),r=new An({color:"#E9E4D8",metalness:1,roughness:.18}),s=new An({color:"#F1C56B",metalness:1,roughness:.2});t([[0,0],[.05,.01],[.085,.06],[.1,.16],[.1,.26]],n),t([[.1,.24],[.13,.26],[.24,.72],[.275,.95],[.275,.98]],r),t([[.275,.98],[.305,1],[.305,1.08],[.275,1.1]],s),t([[.28,1.1],[.315,1.3],[.335,2],[.34,3.4],[.335,3.5]],e),t([[.335,3.5],[.365,3.52],[.365,3.68],[.335,3.7]],s),t([[.335,3.7],[.34,3.9],[.325,5.2],[.29,5.45],[.29,5.5]],n),t([[.29,5.5],[.3,5.52],[.29,5.68],[.18,5.78],[0,5.8]],s);let o=new Ur([[0,5.35,.3],[0,5.36,.47],[0,5.2,.5],[0,4.4,.47],[0,3.95,.4]].map(l=>new D(...l))),a=new Gs(o,40,.06,12);a.scale(1.5,1,1);let c=new se(a,s);return c.castShadow=!0,i.add(c),i}var Eh=26,H_=matchMedia("(max-width: 760px)").matches,Tr=new Br;Tr.environmentIntensity=.34;var Fi=new fn(28,1,.5,120),er=new Ws("#FFF6E8",1.62);er.position.set(-7,11,17);er.castShadow=!0;er.shadow.mapSize.setScalar(H_?1024:2048);Object.assign(er.shadow.camera,{left:-10,right:10,top:14,bottom:-14,near:1,far:60});er.shadow.bias=-6e-4;er.shadow.normalBias=.03;er.shadow.radius=6;Tr.add(er,er.target);var W_=new Ws("#DDE9FF",.22);W_.position.set(10,-4,14);Tr.add(W_);var zp=new se(new qi(300,300),new ha({color:"#16261D",opacity:.3}));zp.receiveShadow=!0;zp.position.z=-.7;Tr.add(zp);var Hn=new Oe;Tr.add(Hn);var gn=new Oe;Hn.add(gn);gn.add(C_());var nA=[0,1,2].map(i=>{let t=F_(i),e=new Oe;e.add(t);let n=Np(i);return e.userData.c=n,t.position.set(-n.x,-n.y,0),e.position.set(n.x,n.y,0),gn.add(e),e}),iA=[0,1,2].map(i=>{let t=U_();return gn.add(t),t}),rA=[0,1].map(()=>{let i=N_();return gn.add(i),i}),sA=[0,1].map(()=>{let i=B_();return gn.add(i),i}),Vp=(i,t,e)=>{i.userData.k!==t&&(i.userData.k=t,i.geometry.dispose(),i.geometry=e(),i.visible=i.geometry.attributes.position!=null)},oA=(i,t)=>Vp(rA[i],t.toFixed(3),()=>Th(Dp(i),t,.345,.17,.1)),aA=(i,t)=>Vp(sA[i],t.toFixed(3),()=>Th(Lp(i),t,.125,.11,.1)),cA=(i,t)=>Vp(iA[i],t.toFixed(3),()=>Th(L_(i),t,.195,.07,.02)),X_=k_(),Eo=new Oe;Eo.add(X_);gn.add(Eo);var mn=V_(),on=new Oe;on.add(mn.root);Hn.add(on);on.rotation.order="ZXY";var Ro=[Up(46,21),Up(40,77)];Ro.forEach(i=>Hn.add(i.g));var lA=i=>Math.min(1,Math.max(0,i)),In=(i,t,e)=>lA((i-t)/(e-t)),Wn=(i,t,e)=>i+(t-i)*e,q_=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Io=i=>1-Math.pow(1-i,3),Y_=i=>i*i*i,Ar=i=>i*i*(3-2*i);var uA=(i,t=1.5)=>1+(t+1)*Math.pow(i-1,3)+t*Math.pow(i-1,2),ze=(i,t,e)=>new D(i,t,e),Ah=(i,t,e)=>i.clone().lerp(t,e),Z_=-9.05*Math.PI/180,Op=ze(1.81,-2.02,.95),J_=-30*Math.PI/180,uc=(i,t,e,n)=>Ah(Ah(i,t,n),Ah(t,e,n),n);function hA(i,t,e,n,r,s){let o=(u,h)=>ze(u.x,u.y,h),a,c=0;if(i<=t[0].a){let u=Io(In(i,r,t[0].a)),h=o(t[0].p[0],.16);a=uc(e,ze(h.x+1.2,h.y+1.6,3),h,u)}else for(let u=0;u<t.length;u++){let h=t[u];if(i<=h.b){a=o(D_(h.p,h.e(In(i,h.a,h.b))),.16);break}let p=t[u+1];if(p&&i<p.a){let g=Ar(In(i,h.b,p.a)),x=o(h.p[h.p.length-1],.16),S=o(p.p[0],.16);a=Ah(x,S,g),a.z+=Math.sin(Math.PI*g)*.7;break}if(!p){let g=o(h.p[h.p.length-1],.16);a=uc(g,ze(g.x+1.2,g.y+1,3.2),n,Y_(In(i,h.b,s))*.6+.4*In(i,h.b,s))}}Eo.position.copy(a),Eo.visible=i>r&&i<s;let l=ze(.5+.1*Math.sin(a.y*1.1+a.x*.8),.62+.08*Math.sin(a.x*1.7),.62+.06*Math.sin(i*9)).normalize();Eo.quaternion.setFromUnitVectors(ze(0,1,0),l),X_.rotation.y=2.3;for(let u of t)u.set(u.e(In(i,u.a,u.b)))}var fA=(i,t)=>{let[e,n,r,s]=t,o=[],a=i;for(let c of[0,1])o.push({a,b:a+e,p:Dp(c),e:l=>l<.3?.32*Ar(l/.3):.32+.68*Io((l-.3)/.7),set:l=>oA(c,l)}),a+=e+n,o.push({a,b:a+r,p:Lp(c),e:Ar,set:l=>aA(c,l)}),a+=r+s;return o},dA=i=>{nA.forEach(t=>{t.position.set(t.userData.c.x,t.userData.c.y,0),t.rotation.set(0,0,0),t.scale.setScalar(1),t.visible=!0}),[0,1,2].forEach(t=>cA(t,1))};function $_(i,t){Fi.position.copy(i),Fi.lookAt(t)}function Fp(){Hn.position.set(0,0,0),Hn.rotation.set(0,0,0),Hn.scale.setScalar(1),gn.position.set(-.17,.1,0),gn.rotation.set(0,0,Z_),wn.uA.value=wn.uB.value=wn.uC.value=0,wn.uDir.value.set(1,0),on.visible=!1,on.scale.setScalar(1),mn.root.rotation.set(0,0,0),mn.leaves.rotation.set(0,0,0),mn.root.scale.setScalar(1),$_(ze(0,0,Eh),ze(0,0,0)),Eo.visible=!1,gn.visible=!0,dA()}function pA(i,t,e,n,r){if(on.visible=i>t.in,!on.visible){Ro.forEach(S=>S.at(-1,n));return}let s=Io(In(i,t.in,t.stop)),o=uc(e,ze((e.x+n.x)/2,Math.max(e.y,n.y)+2.2,n.z+1.5),n,s),a=Wn(r+5.2,r,s),c=Wn(-7,0,s),l=Wn(.9,0,s),u=1.27,h=S=>{let _=i-S;return _<0?0:Math.exp(-_*13)*Math.sin(_*46)},p=h(t.b1)+h(t.b2);if(o.x-=p*.28,o.y-=p*.1,a+=p*.13,mn.leaves.rotation.z=-p*.35+.35*(1-s),mn.root.scale.set(1+p*.06,1-p*.05,1+p*.06),i>t.go){let S=In(i,t.go,t.land),_=q_(S),y=Y_(S)*.5+S*.5,v=ze(n.x*.4+Op.x*.6+.6,n.y+1.6,n.z+2.4);o=uc(n,v,Op,y),a=Wn(r,J_,_),c=Math.PI*4*Ar(S),u=Wn(1.27,1,_),mn.leaves.rotation.z=-.3*Math.sin(Math.PI*S)}let g=i-t.land;if(g>0){let S=Math.exp(-g*11)*Math.cos(g*34);mn.root.scale.set(1+S*.09,1-S*.07,1+S*.09),mn.leaves.rotation.z=Math.exp(-g*7)*Math.sin(g*26)*.22,o.z-=S*.1}on.position.copy(o),on.rotation.set(l,c,a),on.scale.setScalar(u),mn.setBites(i<t.b1?0:i<t.b2?1:i<t.go+(t.land-t.go)*.45?2:0);let x=S=>ze(.55,S,.55).applyEuler(new Nn(0,0,r)).multiplyScalar(1.27).add(n);Ro[0].at(i-t.b1,x(1.05)),Ro[1].at(i-t.b2,x(0))}var mA=(i,t)=>{let e=i-t;if(e>0){let n=Math.exp(-e*9)*Math.sin(e*30);gn.rotation.x+=n*.1,gn.rotation.y+=n*.09,wn.uB.value+=n*.35,wn.uPh.value=e*20}},G_={T:{in:1.95,stop:2.38,b1:2.42,b2:2.68,go:2.86,land:3.2},S:fA(.98,[.23,.06,.15,.09]),pose(i){let t=In(i,0,.95),e=Io(t),n=uc(ze(-3.5,9,-26),ze(4.5,3,-4),ze(-.17,.1,0),e);gn.position.copy(n),gn.rotation.set(Wn(-1.1,0,uA(t,1)),Wn(-Math.PI*4,0,Io(t)),Wn(1.2,Z_,Io(t))),wn.uA.value=Wn(1.5,0,Ar(t)),wn.uB.value=(1-e)*1.1+.25*Math.exp(-Math.max(0,i-.7)*6)*Math.sin(i*22)*(i>.7?1:0),wn.uPh.value=i*13,wn.uC.value=Wn(1.1,.38,t)*(1-Ar(In(i,2.86,3.3))),wn.uDir.value.set(.8,.6);let r=In(i,.9,2);gn.rotation.y+=Math.sin(r*Math.PI)*-.1,gn.rotation.x+=Math.sin(r*Math.PI)*-.13,hA(i,this.S,ze(9,7,9),ze(10,9,10),.62,2.32),pA(i,this.T,ze(8,-9,10),ze(-.45,-.1,5),-.55),mA(i,this.T.land);let s=Ar(In(i,.9,2.9));$_(ze(Math.sin(s*Math.PI)*2.2,Math.sin(s*Math.PI)*-1.6,Eh),ze(0,0,0))}},lc=3.2;function VD({host:i,canvas:t,layout:e,onLand:n,onBite:r,still:s}){let o=new xu({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});o.setClearColor(0,0),o.shadowMap.enabled=!0,o.shadowMap.type=Gr,o.toneMapping=Jn;let a=new Qs(o);Tr.environment=a.fromScene(new vu,.03).texture;let c=1,l=1,u=null,h=null,p=!1,g=!0,x=0,S=null,_=()=>{c=i.clientWidth,l=i.clientHeight,o.setPixelRatio(Math.min(devicePixelRatio,H_?2:1.75)),o.setSize(c,l,!1);let E=c/l;Fi.aspect=E,Fi.fov=2*Math.atan(Math.max(6.2,5.4/E)/Eh)*180/Math.PI},y={x:0,y:0,sx:0,sy:0};addEventListener("pointermove",E=>{E.pointerType!=="touch"&&(y.x=E.clientX/innerWidth*2-1,y.y=E.clientY/innerHeight*2-1)},{passive:!0});let v={n:0,at:-9,back:-9},m=ze(0,0,0);function f(E){if(!p||E-v.back<.9||E-v.at<.18||v.n>1)return!1;let I=v.n?0:1.05;return m.copy(ze(-.3,I,.8).applyEuler(new Nn(0,0,J_)).add(Op)),v.n++,v.at=E,mn.setBites(v.n),r?.(v.n),!0}function M(E){y.sx+=(y.x-y.sx)*.06,y.sy+=(y.y-y.sy)*.06,Hn.rotation.y+=y.sx*.32,Hn.rotation.x+=y.sy*.22,s||(Hn.position.y+=Math.sin(E*1.1)*.08,wn.uB.value+=.05*Math.sin(E*.9),wn.uPh.value=E*1.2,on.rotation.z+=Math.sin(E*1.3+1)*.02);let I=E-v.at;if(I<1){let B=Math.exp(-I*11)*Math.sin(I*44);on.position.x-=B*.3,on.rotation.z+=B*.16,mn.leaves.rotation.z-=B*.4,mn.root.scale.set(1+B*.07,1-B*.06,1+B*.07)}Ro[0].at(v.n===1?I:-1,m),Ro[1].at(v.n===2?I:-1,m),v.n===2&&I>1.5&&(v.back=E,v.n=3);let L=In(E,v.back,v.back+.85);if(v.n===3){let B=Math.sin(Math.PI*L);on.position.z+=B*3,on.position.y+=B*1.1,on.rotation.y+=Math.PI*4*Ar(L),L>.5?mn.setBites(0):mn.setBites(2),L>=1&&(v.n=0)}else mn.setBites(v.n)}function d(E){let I=S??(s?9:h?h():u===null?0:E-u);!p&&I>=lc&&(p=!0,n?.()),Fp(),G_.pose(Math.max(.001,I)),I>lc&&M(E);let L=e(),B=s?1:q_(In(I,lc-.28,lc+.62)),O=Math.min(1,Math.max(0,-i.getBoundingClientRect().top/l));Hn.rotation.x-=O*.75,Hn.rotation.y+=O*.9,Hn.position.z+=O*5;let U=2*Eh*Math.tan(Fi.fov*Math.PI/360);Fi.zoom=Wn(1,L.h*U/9,B),Fi.setViewOffset(c,l,Wn(0,.5-L.x,B)*c,Wn(0,.5-L.y,B)*l,c,l),o.render(Tr,Fi)}let b=E=>{x=0,!(!g||document.hidden)&&(d(E/1e3),s||(x=requestAnimationFrame(b)))},w=()=>{x||(x=requestAnimationFrame(b))};_(),new ResizeObserver(()=>{_(),w()}).observe(i),new IntersectionObserver(E=>{g=E[0].isIntersecting,g&&w()}).observe(i),document.addEventListener("visibilitychange",w),Fp(),[2.5,2.75,1.2,.3].forEach(E=>{Fp(),G_.pose(E),o.render(Tr,Fi)});let A=new ya,T=new et;return{play(E){h=E||null,u=performance.now()/1e3,p=!1,v.n=0,w()},skip(){p||(h=null,u=performance.now()/1e3-lc+.02)},bite:()=>f(performance.now()/1e3),over:E=>{if(!p)return!1;let I=t.getBoundingClientRect();return T.set((E.clientX-I.left)/I.width*2-1,1-(E.clientY-I.top)/I.height*2),A.setFromCamera(T,Fi),A.intersectObjects([on],!0).length>0},seek(E){S=E,d(performance.now()/1e3)},get landed(){return p}}}export{lc as LAND,VD as mount};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
