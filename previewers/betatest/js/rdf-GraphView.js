import{g as Wi,t as qt,j as I,a as j,r as ee,M as pa,b as Oi,c as hr,d as Bi,f as va}from"./rdf.js";var Ct={exports:{}},cr;function $i(){if(cr)return Ct.exports;cr=1;var r=typeof Reflect=="object"?Reflect:null,n=r&&typeof r.apply=="function"?r.apply:function(y,_,E){return Function.prototype.apply.call(y,_,E)},t;r&&typeof r.ownKeys=="function"?t=r.ownKeys:Object.getOwnPropertySymbols?t=function(y){return Object.getOwnPropertyNames(y).concat(Object.getOwnPropertySymbols(y))}:t=function(y){return Object.getOwnPropertyNames(y)};function e(x){console&&console.warn&&console.warn(x)}var a=Number.isNaN||function(y){return y!==y};function i(){i.init.call(this)}Ct.exports=i,Ct.exports.once=p,i.EventEmitter=i,i.prototype._events=void 0,i.prototype._eventsCount=0,i.prototype._maxListeners=void 0;var o=10;function s(x){if(typeof x!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof x)}Object.defineProperty(i,"defaultMaxListeners",{enumerable:!0,get:function(){return o},set:function(x){if(typeof x!="number"||x<0||a(x))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+x+".");o=x}}),i.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0},i.prototype.setMaxListeners=function(y){if(typeof y!="number"||y<0||a(y))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+y+".");return this._maxListeners=y,this};function l(x){return x._maxListeners===void 0?i.defaultMaxListeners:x._maxListeners}i.prototype.getMaxListeners=function(){return l(this)},i.prototype.emit=function(y){for(var _=[],E=1;E<arguments.length;E++)_.push(arguments[E]);var S=y==="error",k=this._events;if(k!==void 0)S=S&&k.error===void 0;else if(!S)return!1;if(S){var A;if(_.length>0&&(A=_[0]),A instanceof Error)throw A;var P=new Error("Unhandled error."+(A?" ("+A.message+")":""));throw P.context=A,P}var L=k[y];if(L===void 0)return!1;if(typeof L=="function")n(L,this,_);else for(var F=L.length,R=v(L,F),E=0;E<F;++E)n(R[E],this,_);return!0};function u(x,y,_,E){var S,k,A;if(s(_),k=x._events,k===void 0?(k=x._events=Object.create(null),x._eventsCount=0):(k.newListener!==void 0&&(x.emit("newListener",y,_.listener?_.listener:_),k=x._events),A=k[y]),A===void 0)A=k[y]=_,++x._eventsCount;else if(typeof A=="function"?A=k[y]=E?[_,A]:[A,_]:E?A.unshift(_):A.push(_),S=l(x),S>0&&A.length>S&&!A.warned){A.warned=!0;var P=new Error("Possible EventEmitter memory leak detected. "+A.length+" "+String(y)+" listeners added. Use emitter.setMaxListeners() to increase limit");P.name="MaxListenersExceededWarning",P.emitter=x,P.type=y,P.count=A.length,e(P)}return x}i.prototype.addListener=function(y,_){return u(this,y,_,!1)},i.prototype.on=i.prototype.addListener,i.prototype.prependListener=function(y,_){return u(this,y,_,!0)};function d(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function h(x,y,_){var E={fired:!1,wrapFn:void 0,target:x,type:y,listener:_},S=d.bind(E);return S.listener=_,E.wrapFn=S,S}i.prototype.once=function(y,_){return s(_),this.on(y,h(this,y,_)),this},i.prototype.prependOnceListener=function(y,_){return s(_),this.prependListener(y,h(this,y,_)),this},i.prototype.removeListener=function(y,_){var E,S,k,A,P;if(s(_),S=this._events,S===void 0)return this;if(E=S[y],E===void 0)return this;if(E===_||E.listener===_)--this._eventsCount===0?this._events=Object.create(null):(delete S[y],S.removeListener&&this.emit("removeListener",y,E.listener||_));else if(typeof E!="function"){for(k=-1,A=E.length-1;A>=0;A--)if(E[A]===_||E[A].listener===_){P=E[A].listener,k=A;break}if(k<0)return this;k===0?E.shift():g(E,k),E.length===1&&(S[y]=E[0]),S.removeListener!==void 0&&this.emit("removeListener",y,P||_)}return this},i.prototype.off=i.prototype.removeListener,i.prototype.removeAllListeners=function(y){var _,E,S;if(E=this._events,E===void 0)return this;if(E.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):E[y]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete E[y]),this;if(arguments.length===0){var k=Object.keys(E),A;for(S=0;S<k.length;++S)A=k[S],A!=="removeListener"&&this.removeAllListeners(A);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(_=E[y],typeof _=="function")this.removeListener(y,_);else if(_!==void 0)for(S=_.length-1;S>=0;S--)this.removeListener(y,_[S]);return this};function f(x,y,_){var E=x._events;if(E===void 0)return[];var S=E[y];return S===void 0?[]:typeof S=="function"?_?[S.listener||S]:[S]:_?m(S):v(S,S.length)}i.prototype.listeners=function(y){return f(this,y,!0)},i.prototype.rawListeners=function(y){return f(this,y,!1)},i.listenerCount=function(x,y){return typeof x.listenerCount=="function"?x.listenerCount(y):c.call(x,y)},i.prototype.listenerCount=c;function c(x){var y=this._events;if(y!==void 0){var _=y[x];if(typeof _=="function")return 1;if(_!==void 0)return _.length}return 0}i.prototype.eventNames=function(){return this._eventsCount>0?t(this._events):[]};function v(x,y){for(var _=new Array(y),E=0;E<y;++E)_[E]=x[E];return _}function g(x,y){for(;y+1<x.length;y++)x[y]=x[y+1];x.pop()}function m(x){for(var y=new Array(x.length),_=0;_<y.length;++_)y[_]=x[_].listener||x[_];return y}function p(x,y){return new Promise(function(_,E){function S(A){x.removeListener(y,k),E(A)}function k(){typeof x.removeListener=="function"&&x.removeListener("error",S),_([].slice.call(arguments))}T(x,y,k,{once:!0}),y!=="error"&&b(x,S,{once:!0})})}function b(x,y,_){typeof x.on=="function"&&T(x,"error",y,_)}function T(x,y,_,E){if(typeof x.on=="function")E.once?x.once(y,_):x.on(y,_);else if(typeof x.addEventListener=="function")x.addEventListener(y,function S(k){E.once&&x.removeEventListener(y,S),_(k)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof x)}return Ct.exports}function _n(r,n){(n==null||n>r.length)&&(n=r.length);for(var t=0,e=Array(n);t<n;t++)e[t]=r[t];return e}function zn(r,n){if(r){if(typeof r=="string")return _n(r,n);var t={}.toString.call(r).slice(8,-1);return t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set"?Array.from(r):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?_n(r,n):void 0}}function Hi(r,n){var t=r==null?null:typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(Array.isArray(r)&&(t==null||t===(typeof Symbol<"u"&&[][Symbol.iterator])||t===[]["@@iterator"]))return r;if(t!=null){var e,a,i,o,s=[],l=!0,u=!1;try{if(i=(t=t.call(r)).next,n===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(e=i.call(t)).done)&&(s.push(e.value),s.length!==n);l=!0);}catch(d){u=!0,a=d}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(u)throw a}}return s}}function ji(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function te(r,n){return Hi(r,n)||zn(r,n)||ji()}function U(r,n){var t=typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(!t){if(Array.isArray(r)||(t=zn(r))||n){t&&(r=t);var e=0,a=function(){};return{s:a,n:function(){return e>=r.length?{done:!0}:{done:!1,value:r[e++]}},e:function(l){throw l},f:a}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){t=t.call(r)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{if(!o&&t.return!=null){var l=t.return();if(Object(l)!==l)throw TypeError("iterator result is not an object")}}finally{if(s)throw i}}}}function _e(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Pt(r,n,t){return r[0]=n,r[4]=typeof t=="number"?t:n,r}function fr(r,n){var t=Math.sin(n),e=Math.cos(n);return r[0]=e,r[1]=t,r[3]=-t,r[4]=e,r}function gr(r,n,t){return r[6]=n,r[7]=t,r}function Ne(r,n){var t=r[0],e=r[1],a=r[2],i=r[3],o=r[4],s=r[5],l=r[6],u=r[7],d=r[8],h=n[0],f=n[1],c=n[2],v=n[3],g=n[4],m=n[5],p=n[6],b=n[7],T=n[8];return r[0]=h*t+f*i+c*l,r[1]=h*e+f*o+c*u,r[2]=h*a+f*s+c*d,r[3]=v*t+g*i+m*l,r[4]=v*e+g*o+m*u,r[5]=v*a+g*s+m*d,r[6]=p*t+b*i+T*l,r[7]=p*e+b*o+T*u,r[8]=p*a+b*s+T*d,r}function ma(r,n){var t=Math.cos(n),e=Math.sin(n);return{x:t*r.x+e*r.y,y:-e*r.x+t*r.y}}function wt(r,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,e=r[0],a=r[1],i=r[3],o=r[4],s=r[6],l=r[7],u=n.x,d=n.y;return{x:u*e+d*i+s*t,y:u*a+d*o+l*t}}function Vi(r,n){var t=r.height/r.width,e=n.height/n.width;return t<1&&e>1||t>1&&e<1?1:Math.min(Math.max(e,1/e),Math.max(1/t,t))}function He(r,n,t,e,a){var i=r.angle,o=r.ratio,s=r.x,l=r.y,u=n.width,d=n.height,h=_e(),f=Math.min(u,d)-2*e,c=Vi(n,t);return a?(Ne(h,gr(_e(),s,l)),Ne(h,Pt(_e(),o)),Ne(h,fr(_e(),i)),Ne(h,Pt(_e(),u/f/2/c,d/f/2/c))):(Ne(h,Pt(_e(),2*(f/u)*c,2*(f/d)*c)),Ne(h,fr(_e(),-i)),Ne(h,Pt(_e(),1/o)),Ne(h,gr(_e(),-s,-l))),h}function qi(r,n,t){var e=wt(r,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),a=e.x,i=e.y;return 1/Math.sqrt(Math.pow(a,2)+Math.pow(i,2))/t.width}function ya(r,n,t,e,a){var i=Math.floor(n/a*e),o=Math.floor(r.drawingBufferHeight/a-t/a*e);return[i,o]}var mt={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},ba=new Int8Array(4),$t=new Int32Array(ba.buffer,0,1),xa=new Float32Array(ba.buffer,0,1),Xi=/^\s*rgba?\s*\(/,Yi=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Mn(r){var n=0,t=0,e=0,a=1,i=r.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in mt)return Mn(mt[i]);if(r[0]==="#")r.length===4||r.length===5?(n=parseInt(r.charAt(1)+r.charAt(1),16),t=parseInt(r.charAt(2)+r.charAt(2),16),e=parseInt(r.charAt(3)+r.charAt(3),16),r.length===5&&(a=parseInt(r.charAt(4)+r.charAt(4),16)/255)):(n=parseInt(r.charAt(1)+r.charAt(2),16),t=parseInt(r.charAt(3)+r.charAt(4),16),e=parseInt(r.charAt(5)+r.charAt(6),16)),r.length===9&&(a=parseInt(r.charAt(7)+r.charAt(8),16)/255);else if(Xi.test(r)){var o=r.match(Yi);o&&(n=+o[1],t=+o[2],e=+o[3],o[4]&&(a=+o[4]))}return{r:n,g:t,b:e,a}}var et={};for(var Gt in mt)et[Gt]=Ae(mt[Gt]),et[mt[Gt]]=et[Gt];function Ki(r,n,t,e,a){return $t[0]=e<<24|t<<16|n<<8|r,$t[0]=$t[0]&4278190079,xa[0]}function Ae(r){if(r=r.toLowerCase(),typeof et[r]<"u")return et[r];var n=Mn(r),t=n.r,e=n.g,a=n.b,i=n.a;i=i*255|0;var o=Ki(t,e,a,i);return et[r]=o,o}function yt(r,n){xa[0]=Ae(r);var t=$t[0],e=t&255,a=t>>8&255,i=t>>16&255,o=t>>24&255;return[e,a,i,o]}function Xt(r){var n=r>>>8&255,t=r>>>16&255,e=r>>>24&255,a=r&255;return(a<<24|e<<16|t<<8|n)>>>0}function _a(r,n,t,e){return(t<<24|n<<16|r<<8|e)>>>0}function Zi(r,n,t,e,a,i){var o=ya(r,t,e,a,i),s=te(o,2),l=s[0],u=s[1],d=new Uint8Array(4);r.bindFramebuffer(r.FRAMEBUFFER,n),r.readPixels(l,u,1,1,r.RGBA,r.UNSIGNED_BYTE,d);var h=te(d,4),f=h[0],c=h[1],v=h[2],g=h[3];return[f,c,v,g]}function Qi(r){var n=Mn(r),t=n.r,e=n.g,a=n.b,i=n.a,o=(t/255).toFixed(6),s=(e/255).toFixed(6),l=(a/255).toFixed(6),u=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(u,")")}function Ta(r,n){if(typeof r!="object"&&typeof r!="function"||!r)return r;for(var t,e,a=Ta.call,i=typeof Symbol<"u"&&(t=r[Symbol.toPrimitive])!=null,o=i?1:2;o--;)if((i||typeof(t=n==="string"==!o?r.valueOf:r.toString)=="function")&&(typeof(e=i?a.call(t,r,n||"default"):a.call(t,r))!="object"&&typeof e!="function"||!e))return e;throw new TypeError(i?"@@toPrimitive must return a primitive value.":"Cannot convert object to primitive value")}function Sa(r){var n=Ta(r,"string");return typeof n=="symbol"?n:n+""}function w(r,n,t){return(n=Sa(n))in r?Object.defineProperty(r,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[n]=t,r}function pr(r,n){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var e=Object.getOwnPropertySymbols(r);n&&(e=e.filter(function(a){return Object.getOwnPropertyDescriptor(r,a).enumerable})),t.push.apply(t,e)}return t}function W(r){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?pr(Object(t),!0).forEach(function(e){w(r,e,t[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):pr(Object(t)).forEach(function(e){Object.defineProperty(r,e,Object.getOwnPropertyDescriptor(t,e))})}return r}function Ji(r){var n=typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(Array.isArray(r)&&(n==null||n===(typeof Symbol<"u"&&[][Symbol.iterator])||n===[]["@@iterator"]))return r;if(n!=null){for(var t,e=[],a=n.call(r);!(t=a.next()).done;)e.push(t.value);return e}}function eo(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function q(r){var n=Ji(r);return n===r?_n(r):n||zn(r)||eo()}function K(r,n){if(!(r instanceof n))throw new TypeError("Cannot call a class as a function")}function vr(r,n){for(var t=0;t<n.length;t++){var e=n[t];e.enumerable=e.enumerable||!1,e.configurable=!0,"value"in e&&(e.writable=!0),Object.defineProperty(r,Sa(e.key),e)}}function Z(r,n,t){return n&&vr(r.prototype,n),t&&vr(r,t),Object.defineProperty(r,"prototype",{writable:!1}),r}function tt(r){return tt=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},tt(r)}function Ea(){try{var r=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Ea=function(){return!!r})()}function to(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function no(r,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return to(r)}function se(r,n,t){return n=tt(n),no(r,Ea()?Reflect.construct(n,t||[],tt(r).constructor):n.apply(r,t))}function Tn(r,n){return Tn=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},Tn(r,n)}function le(r,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");r.prototype=Object.create(n&&n.prototype,{constructor:{value:r,writable:!0,configurable:!0}}),Object.defineProperty(r,"prototype",{writable:!1}),n&&Tn(r,n)}function J(r){"@babel/helpers - typeof";return J=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},J(r)}function Fe(r){return J(r)==="object"&&r!==null&&"attribute"in r}function wa(){var r=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:r,uniforms:[]}}function Aa(r){var n,t=WebGL2RenderingContext,e=t.UNSIGNED_BYTE,a=(n=void 0)!==null&&n!==void 0?n:{attribute:"color"};if(!Fe(a)){var i=a,o=`
vec4 layer_fill() {
  return `.concat(Qi(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=a.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:e,normalized:!0,source:s}],glsl:l}}function Rt(r){{var n=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:n,uniforms:[],attributes:[]}}}function Da(){var r=`
// Position at parameter t ∈ [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:r,uniforms:[],attributes:[]}}function Ra(r){var n={},t=n.segments,e=t===void 0?32:t,a=`
const float LOOP_PI = 3.141592653589793;

float loopWorldRadius() {
  float nodeWorldRadius = v_sourceNodeSize * u_correctionRatio / u_sizeRatio;
  return max(v_loopRadius * nodeWorldRadius, 0.001);
}

// Cubic Bézier with P0 = P3 = source.
// Control points extend outward orthogonal to the node surface at exit/entry angles.
vec2 path_loop_position(float t, vec2 source, vec2 target) {
  float R = loopWorldRadius();
  float angle = v_loopAngle + (v_loopFixedOrientation > 0.5 ? u_cameraAngle : 0.0);
  float halfSpread = v_loopSpread * 0.5;

  float exitAngle = angle - halfSpread;
  float entryAngle = angle + halfSpread;

  // Control point distance: at t=0.5 the Bézier reaches 0.75 * cpDist * cos(halfSpread)
  // from source. Solve for cpDist so the loop tip reaches exactly R.
  float cpDist = R / (0.75 * cos(halfSpread));

  vec2 cp1 = source + cpDist * vec2(cos(exitAngle), sin(exitAngle));
  vec2 cp2 = source + cpDist * vec2(cos(entryAngle), sin(entryAngle));

  float u = 1.0 - t;
  vec2 d1 = cp1 - source;
  vec2 d2 = cp2 - source;
  return source + 3.0 * t * u * (u * d1 + t * d2);
}

// Approximate arc length via chord sampling
float path_loop_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_loop_position(0.0, source, target);
  const int STEPS = 16;
  for (int i = 1; i <= STEPS; i++) {
    float t = float(i) / float(STEPS);
    vec2 cur = path_loop_position(t, source, target);
    len += length(cur - prev);
    prev = cur;
  }
  return len;
}
`;return{name:"loop",segments:e,glsl:a,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var Un=$i();function ro(r){return J(r)==="object"&&"glsl"in r&&!("attributes"in r)}function ao(r){return J(r)==="object"&&"glsl"in r&&!("attributes"in r)}var Sn={shapes:[wa()],variables:{},layers:[Aa()],label:{},backdrop:{},labelAttachments:{}},Ht={paths:[Da(),Ra()],extremities:[],variables:{},layers:[Rt()],defaultHead:"none",defaultTail:"none",label:{}},En=["nodes","topNodes"],wn=["edges","topEdges"],An=[].concat(wn,En),io={nodes:Sn,edges:Ht,depthLayers:q(An)},oo=function(n){return n},so=function(n){return n*n},lo=function(n){return n*(2-n)},uo=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},ho=function(n){return n*n*n},co=function(n){return--n*n*n+1},fo=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},go=function(n){return n===0?0:Math.pow(2,10*(n-1))},po=function(n){return n===1?1:1-Math.pow(2,-10*n)},vo=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},mr={linear:oo,quadraticIn:so,quadraticOut:lo,quadraticInOut:uo,cubicIn:ho,cubicOut:co,cubicInOut:fo,exponentialIn:go,exponentialOut:po,exponentialInOut:vo};function ka(r){return r?typeof r=="function"?r:mr[r]:mr.linear}function Wn(r){return J(r)==="object"&&r!==null&&"attribute"in r}function La(r){return typeof r=="function"}function Ca(r){return J(r)==="object"&&r!==null&&"when"in r&&typeof r.when=="function"&&"then"in r}function Pa(r){return J(r)==="object"&&r!==null&&"whenState"in r&&"then"in r}function Ga(r){return J(r)==="object"&&r!==null&&"whenData"in r&&"then"in r}var mo={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},yo={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},bo={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function yr(r){return W(W({},mo),r)}function br(r){return W(W({},yo),r)}function xr(r){return W(W({},bo),r)}var xo={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},_o={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}},Yt={nodes:W(W({},xo),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:W(W({},_o),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function Na(r){return"min"in r||"max"in r||"minValue"in r||"maxValue"in r||"easing"in r}function Fa(r){return"dict"in r}function On(r){if(typeof r=="string")return function(t){return t[r]===!0};if(Array.isArray(r))return function(t){return r.every(function(e){return t[e]===!0})};if(J(r)==="object"&&r!==null){var n=Object.entries(r);return function(t){return n.every(function(e){var a=te(e,2),i=a[0],o=a[1];return t[i]===o})}}return function(){return!1}}function Ia(r){if(typeof r=="string")return function(t){return!!t[r]};if(Array.isArray(r))return function(t){return r.every(function(e){return!!t[e]})};if(J(r)==="object"&&r!==null){var n=Object.entries(r);return function(t){return n.every(function(e){var a=te(e,2),i=a[0],o=a[1];return t[i]===o})}}return function(){return!1}}function za(r,n){return On(r)(n)}function To(r){var n,t,e=r.attribute,a=r.defaultValue,i=r.minValue,o=r.maxValue,s=r.min!==void 0||r.max!==void 0,l=ka(r.easing),u=r.min,d=(n=r.min)!==null&&n!==void 0?n:0,h=(t=r.max)!==null&&t!==void 0?t:1;return function(f,c,v,g,m){var p=f[e];if(p===void 0)return a??m;var b=Number(p);if(isNaN(b))return a??m;if(!s)return b;var T=i??b,x=o??b;if(x===T)return u??b;var y=Math.max(0,Math.min(1,(b-T)/(x-T)));return d+l(y)*(h-d)}}function So(r){if(Fa(r)){var n=r.attribute,t=r.dict,e=r.defaultValue;return function(s,l,u,d,h){var f,c=s[n];if(c===void 0)return e??h;var v=String(c);return(f=v in t?t[v]:e)!==null&&f!==void 0?f:h}}if(Na(r))return To(r);var a=r,i=a.attribute,o=a.defaultValue;return function(s,l,u,d,h){var f,c=s[i];return(f=c===void 0?o:c)!==null&&f!==void 0?f:h}}function Be(r){if(r==null)return function(h,f,c,v,g){return g};if(J(r)!=="object"&&typeof r!="function")return function(){return r};if(Ca(r)){var n=r.when,t=Be(r.then),e=Be(r.else);return function(h,f,c,v,g){return(n(h,f,c,v)?t:e)(h,f,c,v,g)}}if(Pa(r)){var a=On(r.whenState),i=Be(r.then),o=Be(r.else);return function(h,f,c,v,g){return(a(f)?i:o)(h,f,c,v,g)}}if(Ga(r)){var s=Ia(r.whenData),l=Be(r.then),u=Be(r.else);return function(h,f,c,v,g){return(s(h)?l:u)(h,f,c,v,g)}}if(La(r)){var d=r;return function(h,f,c,v,g){var m;return(m=d(h,f,c,v))!==null&&m!==void 0?m:g}}return Wn(r)?So(r):function(){return r}}function Te(r){if(r==null)return"static";if(Ca(r))return"graph-state";if(Pa(r)){var n=Te(r.then),t=r.else!==void 0?Te(r.else):"static";return me("item-state",me(n,t))}if(Ga(r)){var e=Te(r.then),a=r.else!==void 0?Te(r.else):"static";return me(e,a)}return La(r)?"graph-state":(Wn(r),"static")}function me(r,n){return r==="graph-state"||n==="graph-state"?"graph-state":r==="item-state"||n==="item-state"?"item-state":"static"}function on(r){var n=r?Array.isArray(r)?r:[r]:[],t="static",e=null,a=null,i=!0,o=function(Ee){return!!Ee&&J(Ee)==="object"&&("x"in Ee||"y"in Ee)},s=U(n),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;if("cases"in u&&Object.values(u.cases).some(o)&&(i=!1),"then"in u&&(o(u.then)||o(u.else))&&(i=!1),"matchData"in u&&"cases"in u)for(var d=u.cases,h=0,f=Object.values(d);h<f.length;h++)for(var c=f[h],v=0,g=Object.values(c);v<g.length;v++){var m=g[v];t=me(t,Te(m))}else if("matchState"in u&&"cases"in u){t=me(t,"item-state");for(var p=u.cases,b=0,T=Object.values(p);b<T.length;b++)for(var x=T[b],y=0,_=Object.values(x);y<_.length;y++){var E=_[y];t=me(t,Te(E))}}else if("when"in u&&"then"in u)t="graph-state";else if("whenState"in u){t=me(t,"item-state");var S=u.then;if(S&&J(S)==="object")for(var k=0,A=Object.values(S);k<A.length;k++){var P=A[k];t=me(t,Te(P))}var L=u.else;if(L&&J(L)==="object")for(var F=0,R=Object.values(L);F<R.length;F++){var C=R[F];t=me(t,Te(C))}}else if("whenData"in u){var M=u.then;if(M&&J(M)==="object")for(var D=0,G=Object.values(M);D<G.length;D++){var N=G[D];t=me(t,Te(N))}var z=u.else;if(z&&J(z)==="object")for(var B=0,$=Object.values(z);B<$.length;B++){var Q=$[B];t=me(t,Te(Q))}}else for(var V=0,Y=Object.entries(u);V<Y.length;V++){var ue=te(Y[V],2),re=ue[0],ce=ue[1];if(!Bn.has(re))if(t=me(t,Te(ce)),(re==="x"||re==="y")&&Wn(ce)){var Se=ce.attribute,Pe=re==="x"?e:a;(Na(ce)||Fa(ce)||Pe&&Pe!==Se)&&(i=!1),re==="x"&&!e&&(e=Se),re==="y"&&!a&&(a=Se)}else(re==="x"||re==="y")&&(i=!1)}}}catch(Ge){s.e(Ge)}finally{s.f()}return{dependency:t,xAttribute:e,yAttribute:a,positionsFromAttributes:i&&!!e&&!!a}}var Re={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Dn=12,Kt={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelSize:Dn,labelVisibility:"auto",labelDepth:"edges"},Bn=new Set(["when","whenState","whenData","then","else"]),_r=Object.keys(Re),Eo=Object.values(Re),Tr=Object.keys(Kt),wo=Object.values(Kt),Sr=Symbol("not constant");function Zt(r,n){var t=[],e=[],a=[];for(var i in r)if(!Bn.has(i)){var o=r[i];t.push(i),e.push(Be(o));var s=o!=null&&J(o)!=="object"&&typeof o!="function";a.push(s?o:Sr)}var l="depth"in r&&!("labelDepth"in r),u=t.length;return function(d,h,f,c,v){for(var g=0;g<u;g++){var m,p=t[g],b=a[g];d[p]=b!==Sr?b:e[g](h,f,c,v,(m=d[p])!==null&&m!==void 0?m:n[p])}l&&(d.labelDepth=d.depth)}}function Er(r,n){var t=new Map;for(var e in r)t.set(e,Zt(r[e],n));return t}function sn(r,n,t){var e=Zt(r.then,n),a=r.else?Zt(r.else,n):null;return function(i,o,s,l,u){t(o,s,l,u)?e(i,o,s,l,u):a==null||a(i,o,s,l,u)}}function Ao(r,n){if("matchData"in r&&"cases"in r){var t=r.matchData,e=Er(r.cases,n);return function(u,d,h,f,c){var v,g;return(v=e.get(String((g=d[t])!==null&&g!==void 0?g:"")))===null||v===void 0?void 0:v(u,d,h,f,c)}}if("matchState"in r&&"cases"in r){var a=r.matchState,i=Er(r.cases,n);return function(u,d,h,f,c){var v,g;return(v=i.get(String((g=h[a])!==null&&g!==void 0?g:"")))===null||v===void 0?void 0:v(u,d,h,f,c)}}if("when"in r&&"then"in r){var o=r.when;return sn(r,n,o)}if("whenState"in r&&"then"in r){var s=On(r.whenState);return sn(r,n,function(u,d){return s(d)})}if("whenData"in r&&"then"in r){var l=Ia(r.whenData);return sn(r,n,function(u){return l(u)})}return Zt(r,n)}function Ma(r,n){var t=(Array.isArray(r)?r:[r]).map(function(a){return Ao(a,n)}),e=t.length;return function(a,i,o,s,l){for(var u=0;u<e;u++)t[u](a,i,o,s,l)}}function Do(r){var n=r?Ma(r,Re):null;return function(t,e,a,i,o){var s;if(o){s=o;for(var l=0,u=_r.length;l<u;l++)s[_r[l]]=Eo[l]}else s=W({},Re);if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!n){var d,h,f,c,v;return s.x=(d=t.x)!==null&&d!==void 0?d:0,s.y=(h=t.y)!==null&&h!==void 0?h:0,s.size=(f=t.size)!==null&&f!==void 0?f:10,s.color=(c=t.color)!==null&&c!==void 0?c:"#666",s.label=(v=t.label)!==null&&v!==void 0?v:"",s}return n(s,t,e,a,i),s}}function Ro(r){var n=r?Ma(r,Kt):null;return function(t,e,a,i,o){var s;if(o){s=o;for(var l=0,u=Tr.length;l<u;l++)s[Tr[l]]=wo[l]}else s=W({},Kt);if(!n){var d,h,f;return s.size=(d=t.size)!==null&&d!==void 0?d:1,s.color=(h=t.color)!==null&&h!==void 0?h:"#ccc",s.label=(f=t.label)!==null&&f!==void 0?f:"",s}return n(s,t,e,a,i),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),s}}function ko(r,n,t){var e,a;if(r==null)return t;if(typeof r=="function")return(e=r(n))!==null&&e!==void 0?e:t;if(J(r)==="object"&&"when"in r){var i,o=r,s=o.when(n),l=s?o.then:o.else;return l===void 0?t:typeof l=="function"?(i=l(n))!==null&&i!==void 0?i:t:l??t}if(J(r)==="object"&&"whenState"in r){var u,d=r,h=za(d.whenState,n),f=h?d.then:d.else;return f===void 0?t:typeof f=="function"?(u=f(n))!==null&&u!==void 0?u:t:f??t}return(a=r)!==null&&a!==void 0?a:t}function Lo(r,n){var t={};if(!r)return t;var e=Array.isArray(r)?r:[r],a=U(e),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;if("when"in o){var s=o.when(n)?o.then:o.else;s&&ln(t,s,n)}else if("whenState"in o){var l=za(o.whenState,n)?o.then:o.else;l&&ln(t,l,n)}else ln(t,o,n)}}catch(u){a.e(u)}finally{a.f()}return t}function ln(r,n,t){for(var e=0,a=Object.entries(n);e<a.length;e++){var i=te(a[e],2),o=i[0],s=i[1];Bn.has(o)||(r[o]=ko(s,t))}}var $n=(function(r){function n(){var t;return K(this,n),t=se(this,n),t.rawEmitter=t,t}return le(n,r),Z(n)})(Un.EventEmitter),Co=io;function wr(r,n){var t=n.size;if(t!==0){var e=r.length;r.length+=t;var a=0;n.forEach(function(i){r[e+a]=i,a++})}}function Po(r){r=r||{};for(var n=0,t=arguments.length<=1?0:arguments.length-1;n<t;n++){var e=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];e&&Object.assign(r,e)}return r}function dt(r,n){for(var t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&n[t]!==r[t])return!0;return!1}function Go(r,n){var t=r,e=n;for(var a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&t[a]!==e[a])return!1;for(var i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&e[i]!==t[i])return!1;return!0}function Ye(r,n,t){t?r.add(n):r.size>0&&r.delete(n)}var un,Ar;function No(){return Ar||(Ar=1,un=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}),un}var Fo=No();const Io=Wi(Fo);var zo={easing:"quadraticInOut",duration:150};function je(r){return r.labelVisibility==="visible"&&r.visibility!=="hidden"}function Dr(r){return r.backdropVisibility==="visible"&&r.visibility!=="hidden"}function dn(r){return[r.rotationAlignment==="graph"?1:0,r.labelRotationAlignment==="graph"?1:0]}function Rr(r,n,t){var e=r[n];if(e)for(var a=0;a<e.length;a++){var i=e[a];if(!(t<i.offset||t>=i.offset+i.count)){if(i.count===1)e.splice(a,1);else if(t===i.offset)i.offset++,i.count--;else if(t===i.offset+i.count-1)i.count--;else{var o=t+1,s=i.offset+i.count-o;i.count=t-i.offset,e.splice(a+1,0,{offset:o,count:s})}return}}}function kr(r,n,t){if(!r[n]){r[n]=[{offset:t,count:1}];return}for(var e=r[n],a=e.length,i=0;i<e.length;i++)if(t<e[i].offset){a=i;break}var o=a>0?e[a-1]:null,s=a<e.length?e[a]:null,l=o&&o.offset+o.count===t,u=s&&t+1===s.offset;l&&u?(o.count+=1+s.count,e.splice(a,1)):l?o.count++:u?(s.offset--,s.count++):e.splice(a,0,{offset:t,count:1})}function Mo(r){if(!Io(r))throw new Error("Sigma: invalid graph instance.")}function Rn(r){var n=te(r.x,2),t=n[0],e=n[1],a=te(r.y,2),i=a[0],o=a[1],s=Math.max(e-t,o-i),l=(e+t)/2,u=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(u)&&(u=0);var d=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-u)/s}};return d.applyTo=function(h){h.x=.5+(h.x-l)/s,h.y=.5+(h.y-u)/s},d.inverse=function(h){return{x:l+s*(h.x-.5),y:u+s*(h.y-.5)}},d.ratio=s,d}var Hn={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,minNodeSize:0,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},getNodeDragPosition:null,setNodeDragPosition:null,dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use ⌘ + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function hn(r){if(typeof r.labelDensity!="number"||r.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=r.minCameraRatio,t=r.maxCameraRatio;if(typeof n=="number"&&typeof t=="number"&&t<n)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.");if(r.setNodeDragPosition&&r.dragPositionToAttributes)throw new Error("Settings: `setNodeDragPosition` and `dragPositionToAttributes` cannot be used together. Apply the transform inside `setNodeDragPosition` instead.")}function Uo(r){return Po({},Hn,r)}var Wo=new Set(["italic","oblique"]),Oo=new Set(["bold","bolder","lighter"]);function cn(r){for(var n="normal",t="normal",e=r.trim(),a=e.split(/\s+/),i=0,o=0;o<a.length;o++){var s=a[o].toLowerCase();if(Wo.has(s))t=s,i=o+1;else if(Oo.has(s)||/^\d{3}$/.test(s))n=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=a.slice(i).join(" ");return{family:l||e,weight:n,style:t}}function At(r,n,t){var e=document.createElement(r);if(n)for(var a in n)e.style[a]=n[a];if(t)for(var i in t)e.setAttribute(i,t[i]);return e}function kn(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}function Bo(r){var n=r.type===WebGL2RenderingContext.FLOAT&&!r.normalized,t=r.type===WebGL2RenderingContext.UNSIGNED_BYTE&&r.size===4&&r.normalized;if(!n&&!t)throw new Error('Attribute "'.concat(r.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return r.normalized?1:r.size}function fn(r){var n=0;return r.forEach(function(t){return n+=Bo(t)}),n}function Ua(r,n,t){var e=r==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,a=n.createShader(e);if(a===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(a,t),n.compileShader(a);var i=n.getShaderParameter(a,n.COMPILE_STATUS);if(!i){var o=n.getShaderInfoLog(a);throw n.deleteShader(a),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return a}function jn(r,n){return Ua("VERTEX",r,n)}function Vn(r,n){return Ua("FRAGMENT",r,n)}function qn(r,n){var t=r.createProgram();if(t===null)throw new Error("loadProgram: error while creating the program.");var e,a;for(e=0,a=n.length;e<a;e++)r.attachShader(t,n[e]);r.linkProgram(t);var i=r.getProgramParameter(t,r.LINK_STATUS);if(!i){var o=r.getProgramInfoLog(t);throw r.deleteProgram(t),new Error("loadProgram: error while linking the program: ".concat(o))}return t}function Lr(r){var n=r.gl,t=r.buffer,e=r.program,a=r.vertexShader,i=r.fragmentShader;n.deleteShader(a),n.deleteShader(i),n.deleteProgram(e),n.deleteBuffer(t)}function ae(r){return r%1===0?r.toFixed(1):r.toString()}var Qt=new Map,Wa=new Map,$o=0;function Oa(r,n){var t,e=(t=r.variables)===null||t===void 0||(t=t[n.source||n.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,a=typeof e=="number"?e:typeof n.defaultValue=="number"?n.defaultValue:0;return ae(a)}function Jt(r,n,t){var e,a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[n,t].concat(q(r.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return ae((s=o.value)!==null&&s!==void 0?s:0)})),q(((e=r.attributes)!==null&&e!==void 0?e:[]).map(a)));return"sdf_".concat(r.name,"(").concat(i.join(", "),")")}function Ho(r){var n,t=r.name,e=r.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),a=((n=r.attributes)!==null&&n!==void 0?n:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(Oa(r,o))}),i=[].concat(q(e),q(a));return i.length>0&&(t+="#"+i.join("#")),t}function jo(r){var n=Ho(r);if(!Qt.has(n)){var t={},e=U(r.uniforms),a;try{for(e.s();!(a=e.n()).done;){var i=a.value;i.type==="float"&&i.value!==void 0&&(t[i.name]=i.value)}}catch(o){e.e(o)}finally{e.f()}Qt.set(n,{shape:r,uniformValues:t,slug:n}),Wa.set(n,$o++)}return n}function jt(r){var n;return(n=Wa.get(r))!==null&&n!==void 0?n:-1}function Ba(r){var n=[],t=new Set,e=new Set,a=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=U(r),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!e.has(s.name)){e.add(s.name);var l=s.glsl;a.test(l)&&(t.has("rotate2D")?l=l.replace(a,""):t.add("rotate2D")),n.push(l)}}}catch(u){i.e(u)}finally{i.f()}return n.join(`
`)}function Vo(){return Ba(Array.from(Qt.values()).map(function(r){return r.shape}))}function qo(r){var n=Array.from(Qt.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=n.map(function(e,a){var i=te(e,2),o=i[0],s=i[1].shape,l=Jt(s,"uv","size",function(u){var d=u.name.replace(/^a_/,"");return r!=null&&r.has(d)?"g_".concat(d):Oa(s,u)});return"    case ".concat(a,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function Xn(r){return Ba(r)}function kt(r){return q(new Map(r.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function Xo(r,n){if(r.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(h){return Jt(h,"uv","size")},e=function(h){var f,c;return(f=h.inradiusFactorGLSL)!==null&&f!==void 0?f:ae((c=h.inradiusFactor)!==null&&c!==void 0?c:1)};if(r.length===1){var a=r[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(t(a),`;
  context.inradiusFactor = `).concat(e(a),`;
}
`)}var i=r.map(function(d,h){return"    case ".concat(h,": // ").concat(d.name,`
      context.sdf = `).concat(t(d),`;
      context.inradiusFactor = `).concat(e(d),`;
      break;`)}).join(`
`),o=r[0],s="",l="shapeId";if(n&&n.length>1){var u=n.map(function(d,h){return"    case ".concat(d,": return ").concat(h,"; // ").concat(r[h].name)}).join(`
`);s=`
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(u,`
    default: return 0;
  }
}
`),l="globalToLocalShapeId(shapeId)"}return"".concat(s,`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  switch (`).concat(l,`) {
`).concat(i,`
    default:
      context.sdf = `).concat(t(o),`;
      context.inradiusFactor = `).concat(e(o),`;
  }
}
`)}var bt={right:0,left:1,above:2,below:3,over:4},Dt=5,Cr=3,$a=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,Yn=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,Ha=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Yo=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Ko=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Zo=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Qo=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,ja=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Kn=2,Le=`
uniform float u_minNodeSize;
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kn,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 data = texelFetch(nodeDataTexture, coord, 0);
  data.z = max(data.z, u_minNodeSize);
  return data;
}
`),qe=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kn,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Jo=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kn,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),it=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function es(r,n){var t=function(o){return Jt(o,"uv","size")};if(r.length===1)return{code:Pr(t(r[0])),multiShape:!1};var e=r.map(function(i,o){return"    case ".concat(n?n[o]:o,": return ").concat(t(i),";")}).join(`
`),a=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(e,`
    default: return `).concat(t(r[0]),`;
  }
}
int g_shapeId;
`).concat(Pr("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:a,multiShape:!0}}function Pr(r){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(r,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function ts(r,n){for(;!{}.hasOwnProperty.call(r,n)&&(r=tt(r))!==null;);return r}function Ln(){return Ln=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(r,n,t){var e=ts(r,n);if(e){var a=Object.getOwnPropertyDescriptor(e,n);return a.get?a.get.call(arguments.length<3?r:t):a.value}},Ln.apply(null,arguments)}function oe(r,n,t,e){var a=Ln(tt(r.prototype),n,t);return typeof a=="function"?function(i){return a.apply(t,i)}:a}var ns=1024,rs=1.5,Va=-1,Zn=(function(){function r(n,t){var e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ns;K(this,r),w(this,"texture",null),w(this,"dirty",!1),w(this,"dirtyRangeStart",1/0),w(this,"dirtyRangeEnd",-1),w(this,"indexMap",new Map),w(this,"keys",[]),w(this,"freeIndices",[]),w(this,"nextIndex",0),this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(e);var a=this.computeTextureDimensions(this.capacity);this.textureWidth=a.width,this.textureHeight=a.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return Z(r,[{key:"computeTextureDimensions",value:function(t){var e=t*this.TEXELS_PER_ITEM,a=Math.min(e,this.maxTextureSize),i=Math.ceil(e/a);return{width:a,height:i}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(!(t<=this.capacity)){var e=this.roundUpToPowerOfTwo(Math.ceil(t*rs)),a=this.gl,i=this.computeTextureDimensions(e),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&a.deleteTexture(this.texture),this.data=o,this.capacity=e,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(t){var e=this.indexMap.get(t);if(e!==void 0)return e;var a;return this.freeIndices.length>0?a=this.freeIndices.pop():(a=this.nextIndex++,a>=this.capacity&&this.resize(a+1)),this.indexMap.set(t,a),this.keys[a]=t,a}},{key:"free",value:function(t){var e=this.indexMap.get(t);if(e!==void 0){this.indexMap.delete(t),this.keys[e]=void 0,this.freeIndices.push(e);for(var a=e*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[a+i]=0;this.markDirty(e)}}},{key:"getKeyAt",value:function(t){return this.keys[t]}},{key:"getIndex",value:function(t){var e;return(e=this.indexMap.get(t))!==null&&e!==void 0?e:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var t=this.gl,e=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var a=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(a<i)for(var o=Math.floor(a/e),s=Math.floor((i-1)/e),l=o;l<=s;l++){var u=l*e,d=Math.min(u+e,this.capacity*this.TEXELS_PER_ITEM),h=Math.max(a,u),f=Math.min(i,d);if(h<f){var c=h-u,v=f-h,g=this.data.subarray(h*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,c,l,v,1,t.RGBA,t.FLOAT,g)}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(t){var e=this.gl;e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.keys=[],this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.keys=[],this.freeIndices=[]}}])})();function be(r){var n={},t={},e=0,a=U(r),i;try{for(a.s();!(i=a.n()).done;){var o=i.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.name.replace(/^a_/,"");d in n||(n[d]=e,t[d]=u,e+=u.size)}}catch(h){s.e(h)}finally{s.f()}}}catch(h){a.e(h)}finally{a.f()}return{floatsPerItem:e,texelsPerItem:Math.max(1,Math.ceil(e/4)),offsets:n,specs:t}}var en=(function(r){function n(t,e,a){var i;return K(this,n),i=se(this,n,[t,e.texelsPerItem,a]),i.floatsPerItem=e.floatsPerItem,i}return le(n,r),Z(n,[{key:"updateAllAttributes",value:function(e,a){var i=this.indexMap.get(e);i===void 0&&(i=this.allocate(e));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(a.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=a[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(e,a){e>=this.capacity&&this.resize(e+1);for(var i=e*this.TEXELS_PER_ITEM*4,o=Math.min(a.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=a[s];this.markDirty(e)}}])})(Zn);function tn(r,n,t){for(var e=[],a=new Set,i=0;i<r.length;i++){var o=r[i],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.name.replace(/^a_/,"");if(!a.has(d)){a.add(d);var h=n.offsets[d];if(h!==void 0){var f=t==null?void 0:t.get(i);e.push({sourceKey:u.source||d,packedOffset:h,size:u.size,isColor:u.size===4&&!!u.normalized,defaultNum:typeof u.defaultValue=="number"?u.defaultValue:u.defaultValue===!0?1:0,defaultColor:typeof u.defaultValue=="string"?u.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(c){s.e(c)}finally{s.f()}}return e}function nn(r,n,t,e,a,i){t.fill(0);for(var o=0,s=r.length;o<s;o++){var l=r[o],u=l.packedOffset,d=void 0;if(l.hasLifecycleHook){var h=a.get(l.sourceIndex-i);d=h.getAttributeData(n,l.sourceKey),d===null&&(d=n[l.sourceKey])}else d=n[l.sourceKey];if(l.isColor){var f=typeof d=="string"?d:l.defaultColor||e,c=yt(f),v=te(c,4),g=v[0],m=v[1],p=v[2],b=v[3];t[u]=g/255,t[u+1]=m/255,t[u+2]=p/255,t[u+3]=b/255}else if(l.size===1)t[u]=typeof d=="number"?d:typeof d=="boolean"?d?1:0:l.defaultNum;else{var T=Array.isArray(d)?d:null;if(T)for(var x=0;x<l.size;x++){var y;t[u+x]=(y=T[x])!==null&&y!==void 0?y:0}}}}var Nt=["r","g","b","a"];function nt(r,n){var t=r.offsets,e=r.specs,a=r.texelsPerItem,i=r.floatsPerItem,o=Object.keys(t);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,u=n.textureWidthUniform,d=n.textureSamplerUniform,h=n.outputPrefix,f=h===void 0?"v_":h,c=[];c.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),c.push("");for(var v=0;v<a;v++)c.push("  ivec2 ".concat(s,"Coord").concat(v," = ivec2((").concat(s,"BaseTexel + ").concat(v,") % ").concat(u,", (").concat(s,"BaseTexel + ").concat(v,") / ").concat(u,");")),c.push("  vec4 ".concat(s,"Texel").concat(v," = texelFetch(").concat(d,", ").concat(s,"Coord").concat(v,", 0);"));c.push("");for(var g=[],m=function(){var x=b[p],y=e[x],_=t[x],E=Math.floor(_/4),S=_%4,k="".concat(s,"Texel").concat(E),A="".concat(s,"Texel").concat(E+1),P="".concat(s,"Fetched_").concat(x);if(y.size===1)c.push("  float ".concat(P," = ").concat(k,".").concat(Nt[S],";"));else if(y.size===4&&S===0)c.push("  vec4 ".concat(P," = ").concat(k,";"));else{var L=S+y.size;if(L<=4){var F="vec".concat(y.size),R=Nt.slice(S,L).join("");c.push("  ".concat(F," ").concat(P," = ").concat(k,".").concat(R,";"))}else{var C=y.size===4?"vec4":"vec".concat(y.size),M=Nt.slice(S).map(function(N){return"".concat(k,".").concat(N)}),D=Nt.slice(0,L-4).map(function(N){return"".concat(A,".").concat(N)}),G=[].concat(q(M),q(D)).join(", ");c.push("  ".concat(C," ").concat(P," = ").concat(C,"(").concat(G,");"))}}g.push("  ".concat(f).concat(x," = ").concat(P,";"))},p=0,b=o;p<b.length;p++)m();return{fetchCode:c.join(`
`),varyingAssignments:g.join(`
`)}}function Qn(r,n,t){if(!(!n||t.type==="sampler2D"))switch(t.type){case"float":r.uniform1f(n,t.value);break;case"int":case"bool":r.uniform1i(n,t.value);break;case"vec2":r.uniform2fv(n,t.value);break;case"vec3":r.uniform3fv(n,t.value);break;case"vec4":r.uniform4fv(n,t.value);break;case"mat3":r.uniformMatrix3fv(n,!1,t.value);break;case"mat4":r.uniformMatrix4fv(n,!1,t.value);break}}var as=w(w(w(w(w(w(w(w({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function Ft(r){var n=r.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+r.slice(n[1].length):`#define PICKING_MODE
`+r}var Xe=(function(){function r(n,t,e){K(this,r),w(this,"floats",new Float32Array),w(this,"ints",new Uint32Array),w(this,"constantArray",new Float32Array),w(this,"capacity",0),w(this,"verticesCount",0),w(this,"bufferGeneration",0),w(this,"uploadedGeneration",new Map),w(this,"constantBufferGeneration",0),w(this,"uploadedConstantGeneration",new Map),w(this,"renderOffset",0),w(this,"renderCount",-1),w(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),w(this,"shadersLogged",!1),w(this,"pickProgram",null);var a=this.getDefinition();if(this.VERTICES=a.VERTICES,this.VERTEX_SHADER_SOURCE=a.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=a.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=a.UNIFORMS,this.ATTRIBUTES=a.ATTRIBUTES,this.METHOD=a.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in a?a.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in a?a.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in a,this.ATTRIBUTES_ITEMS_COUNT=fn(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=e,this.normalProgram=this.getProgramInfo("normal",n,a.VERTEX_SHADER_SOURCE,a.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,Ft(a.VERTEX_SHADER_SOURCE),Ft(a.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=fn(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return Z(r,[{key:"kill",value:function(){Lr(this.normalProgram),this.pickProgram&&Lr(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,e,a,i,o){var s=e.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=jn(e,a),u=Vn(e,i),d=qn(e,[l,u]),h={};this.UNIFORMS.forEach(function(v){var g=e.getUniformLocation(d,v);g&&(h[v]=g)});var f={};this.ATTRIBUTES.forEach(function(v){f[v.name]=e.getAttribLocation(d,v.name)});var c;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(v){f[v.name]=e.getAttribLocation(d,v.name)}),c=e.createBuffer(),c===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:t,program:d,gl:e,frameBuffer:o,buffer:s,constantBuffer:c||{},uniformLocations:h,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:u}}},{key:"bindProgram",value:function(t){var e=this,a=0,i=t.gl,o=t.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,t.constantBuffer),a=0,this.CONSTANT_ATTRIBUTES.forEach(function(d){return a+=e.bindAttribute(d,t,a,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,t.buffer),a=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(d){return a+=e.bindAttribute(d,t,a,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var u;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(u=this.renderer)!==null&&u!==void 0&&u.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.bindBuffer(i.ARRAY_BUFFER,o),a=0,this.ATTRIBUTES.forEach(function(d){return a+=e.bindAttribute(d,t,a)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var e=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(a){return e.unbindAttribute(a,t,!1)}),this.ATTRIBUTES.forEach(function(a){return e.unbindAttribute(a,t,!0)})):this.ATTRIBUTES.forEach(function(a){return e.unbindAttribute(a,t)})}},{key:"bindAttribute",value:function(t,e,a,i){var o=as[t.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=e.attributeLocations[t.name],l=e.gl;if(s!==-1){l.enableVertexAttribArray(s);var u=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:fn(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,u,a),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,e,a){var i=e.attributeLocations[t.name],o=e.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&a&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(t){t!==this.capacity&&(this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,e){var a;Qn(e.gl,(a=e.uniformLocations[t.name])!==null&&a!==void 0?a:null,t)}},{key:"renderProgram",value:function(t,e){var a=e.gl,i=e.program,o=e.isPicking;o?a.disable(a.BLEND):a.enable(a.BLEND),a.useProgram(i),this.setUniforms(t,e),this.drawWebGL(this.METHOD,e)}},{key:"render",value:function(t,e,a){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:Ft(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:Ft(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=e??0,this.renderCount=a??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}}},{key:"drawWebGL",value:function(t,e){var a,i=e.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(a=this.renderer)!==null&&a!==void 0&&a.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(t,0,this.VERTICES,o):i.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),$e=2,Jn=7,is={below:0,above:1,left:2,right:3};function os(){var r=`#version 300 es
precision highp float;

uniform mat3 u_matrix;
uniform vec2 u_resolution;
uniform float u_labelPixelSnapping;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;

uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

// Atlas size is fixed at 2048×2048 — matches AttachmentManager.ATLAS_SIZE.
uniform sampler2D u_atlasTexture;
const vec2 u_atlasSize = vec2(2048.0);

// Per-instance
in float a_nodeIndex;           // node-data texture index
in vec4 a_atlasRect;            // x, y, width, height in atlas pixels
in vec2 a_attachmentSize;       // attachment dimensions (CSS px)
in float a_positionMode;        // label position: 0=right 1=left 2=above 3=below 4=over
in float a_attachmentPlacement; // 0=below 1=above 2=left 3=right (relative to label)
in float a_labelWidth;          // label width (CSS px)
in float a_labelHeight;         // label height: font line box (CSS px)
in float a_textHeight;          // actual glyph height (CSS px)
in float a_labelAngle;          // label rotation angle (radians)

// Per-vertex (constant)
in vec2 a_quadCorner;           // [-1,-1], [1,-1], [-1,1], [1,1]

out vec2 v_texCoord;

`.concat(Le,`
`).concat(qe,`
`).concat(it,`
`).concat(ja,`
`).concat(Yn,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePos = nodeData.xy;
  float nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; we just read the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  vec3 nodeClip = u_matrix * vec3(nodePos, 1.0);

  // Node radius in physical pixels (matches label/background).
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusPixels = nodeRadiusGraphSpace * matrixScaleX * u_resolution.x / 2.0;

  // CSS-px inputs -> physical px, scaled by the zoom-dependent label ratio, so
  // the attachment stays glued to the label box exactly as the label scales.
  float zoomScale = u_zoomLabelSizeRatio;
  vec2 labelHalf = vec2(a_labelWidth, a_labelHeight) * 0.5 * zoomScale * u_pixelRatio;
  vec2 attachHalf = a_attachmentSize * 0.5 * zoomScale * u_pixelRatio;
  float gap = `).concat($e.toFixed(1),` * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Graph-aligned labels add the camera angle so the attachment orbits with the box.
  mat2 labelRotMat = rotate2D(a_labelAngle - labelRotation * u_cameraAngle);

  // Label box center relative to the node center (pre-rotation). The shape-aware
  // edge distance comes from the frame texture, so placement matches the label.
  vec2 boxCenter = vec2(0.0);
  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * 0.5 * zoomScale * u_pixelRatio;
    boxCenter = labelBoxCenter(a_positionMode, labelStart, labelHalf, textHalf);
  }

  // Horizontal anchor of below/above attachments tracks the label position, so
  // the attachment hangs from the label edge nearest the node (or is centered
  // when the label itself is node-centered): right->left, left->right, else center.
  float anchorX = 0.0;
  if (a_positionMode < 0.5) anchorX = -labelHalf.x + attachHalf.x;       // right label
  else if (a_positionMode < 1.5) anchorX = labelHalf.x - attachHalf.x;   // left label

  // Attachment center relative to the box (pre-rotation, Y-down). This offset
  // depends only on the box, the gap and the attachment size — never the shape.
  vec2 attachCenter;
  if (a_attachmentPlacement < 0.5) {
    // below
    attachCenter = boxCenter + vec2(anchorX, labelHalf.y + gap + attachHalf.y);
  } else if (a_attachmentPlacement < 1.5) {
    // above
    attachCenter = boxCenter + vec2(anchorX, -(labelHalf.y + gap + attachHalf.y));
  } else if (a_attachmentPlacement < 2.5) {
    // left, top-aligned
    attachCenter = boxCenter + vec2(-(labelHalf.x + gap + attachHalf.x), -labelHalf.y + attachHalf.y);
  } else {
    // right, top-aligned
    attachCenter = boxCenter + vec2(labelHalf.x + gap + attachHalf.x, -labelHalf.y + attachHalf.y);
  }

  // Rotate the whole assembly by the label angle, around the node center.
  vec2 rotatedCenter = labelRotMat * attachCenter;
  vec2 cornerOffset = labelRotMat * (a_quadCorner * attachHalf);

  // Node center in screen px (Y-down).
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;

  // Snap node center to the pixel grid so label/backdrop/attachment move as one.
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Snap the quad's top-left to integer pixels so atlas texels map 1:1.
  vec2 centerScreen = nodeScreen + rotatedCenter + snapDelta;
  vec2 topLeft = centerScreen - attachHalf;
  topLeft = mix(topLeft, round(topLeft), u_labelPixelSnapping);
  centerScreen = topLeft + attachHalf;

  vec2 vertexScreen = centerScreen + cornerOffset;
  gl_Position = vec4(
    vertexScreen.x * 2.0 / u_resolution.x - 1.0,
    1.0 - vertexScreen.y * 2.0 / u_resolution.y,
    0.0, 1.0
  );

  vec2 texOrigin = a_atlasRect.xy / u_atlasSize;
  vec2 texSize = a_atlasRect.zw / u_atlasSize;
  vec2 uv = (a_quadCorner + 1.0) / 2.0;
  v_texCoord = texOrigin + uv * texSize;
}
`);return r}var ss=`#version 300 es
precision highp float;

uniform sampler2D u_atlasTexture;

in vec2 v_texCoord;

layout(location = 0) out vec4 fragColor;
#ifdef PICKING_MODE
layout(location = 1) out vec4 pickColor;
#endif

void main() {
  // Canvas textures are premultiplied; output directly for (ONE, 1-SRC_ALPHA) blending
  vec4 color = texture(u_atlasTexture, v_texCoord);
  if (color.a < 0.01) discard;
  fragColor = color;
#ifdef PICKING_MODE
  pickColor = vec4(0.0); // Attachments are not pickable
#endif
}
`;function ls(r,n,t,e){var a,i,o=e.label,s=o===void 0?{}:o,l=(a=s.margin)!==null&&a!==void 0?a:Dt,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=os(),h=ss,f=(function(c){function v(){var g;K(this,v);for(var m=arguments.length,p=new Array(m),b=0;b<m;b++)p[b]=arguments[b];return g=se(this,v,q(p)),w(g,"totalCount",0),w(g,"bufferCapacity",0),g}return le(v,c),Z(v,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,p=m.FLOAT,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:h,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:p},{name:"a_atlasRect",size:4,type:p},{name:"a_attachmentSize",size:2,type:p},{name:"a_positionMode",size:1,type:p},{name:"a_attachmentPlacement",size:1,type:p},{name:"a_labelWidth",size:1,type:p},{name:"a_labelHeight",size:1,type:p},{name:"a_textHeight",size:1,type:p},{name:"a_labelAngle",size:1,type:p}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:p}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(m,p){var b=this.floats,T=m*this.STRIDE;b[T++]=p.nodeIndex,b[T++]=p.atlasX,b[T++]=p.atlasY,b[T++]=p.atlasW,b[T++]=p.atlasH,b[T++]=p.attachWidth,b[T++]=p.attachHeight,b[T++]=p.positionMode,b[T++]=p.attachmentPlacement,b[T++]=p.labelWidth,b[T++]=p.labelHeight,b[T++]=p.textHeight,b[T++]=p.labelAngle}},{key:"setUniforms",value:function(m,p){var b=p.gl,T=p.uniformLocations;b.uniformMatrix3fv(T.u_matrix,!1,m.matrix),b.uniform2f(T.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),b.uniform1f(T.u_labelPixelSnapping,m.labelPixelSnapping),b.uniform1f(T.u_sizeRatio,m.sizeRatio),b.uniform1f(T.u_correctionRatio,m.correctionRatio),b.uniform1f(T.u_cameraAngle,m.cameraAngle),b.uniform1f(T.u_pixelRatio,m.pixelRatio),b.uniform1f(T.u_labelMargin,v.labelMargin),b.uniform1f(T.u_zoomLabelSizeRatio,1/u(m.zoomRatio)),b.uniform1i(T.u_nodeDataTexture,m.nodeDataTextureUnit),b.uniform1i(T.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.uniform1f(T.u_minNodeSize,m.minNodeSize*m.sizeRatio),b.uniform1i(T.u_nodeFrameTexture,m.nodeFrameTextureUnit),b.uniform1i(T.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),b.uniform1i(T.u_atlasTexture,Jn)}},{key:"reallocateAttachments",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),oe(v,"reallocate",this)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,p){var b=p.gl;this.totalCount!==0&&b.drawArraysInstanced(m,0,this.VERTICES,this.totalCount)}}])})(Xe);return w(f,"labelMargin",l),new f(r,n,t)}var ze=5;function rn(r,n){return[].concat(q(n),q(r.map(function(t){var e;return{attributes:(e=t.attributes)!==null&&e!==void 0?e:[]}})))}function ot(r,n){var t=be(rn(r,n)),e=new Set(r.flatMap(function(u){var d;return(d=u.attributes)!==null&&d!==void 0?d:[]}).map(function(u){return u.name.replace(/^a_/,"")})),a={},i={},o=U(e),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;a[l]=t.offsets[l],i[l]=t.specs[l]}}catch(u){o.e(u)}finally{o.f()}return W(W({},t),{},{offsets:a,specs:i})}function us(r,n){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),e=new Set,a=r.flatMap(function(c){return c.uniforms}).filter(function(c){return t.has(c.name)||e.has(c.name)?!1:(e.add(c.name),!0)}).map(function(c){return"uniform ".concat(c.type," ").concat(c.name,";")}).join(`
`),i=n.flatMap(function(c){return c.uniforms}).filter(function(c){return t.has(c.name)||e.has(c.name)?!1:(e.add(c.name),!0)}).map(function(c){return"uniform ".concat(c.type," ").concat(c.name,";")}).join(`
`),o=rn(r,n),s=new Set,l=o.flatMap(function(c){return c.attributes}).filter(function(c){var v=c.name.replace(/^a_/,"");return s.has(v)?!1:(s.add(v),!0)}).map(function(c){var v=c.name.replace(/^a_/,""),g=c.size===1?"float":"vec".concat(c.size);return"out ".concat(g," v_").concat(v,";")}).join(`
`),u=nt(be(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,h=u.varyingAssignments,f=`#version 300 es

// Standard node attributes (per instance) - minimal buffer usage
in float a_nodeIndex;  // Index into node data texture AND layer attribute texture
in vec4 a_id;          // Node ID for picking
in float a_opacity;    // Node opacity, applied once to the final fragment

// Constant attributes (per vertex, same for all instances)
in vec2 a_quadCorner;  // (-1,-1), (1,-1), (1,1), (-1,1) for quad corners

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;

// Layer attribute texture uniforms
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

`.concat(a,`
`).concat(i,`

// Standard varyings
out vec2 v_uv;                    // Normalized coordinates [-1, 1]
out vec4 v_id;
out float v_opacity;
out float v_antialiasingWidth;    // Width for antialiasing in UV space
out float v_pixelSize;            // Node size in pixels (for pixel-mode borders)
out float v_pixelToUV;            // Conversion factor: multiply by this to convert screen pixels to UV units
out float v_shapeId;              // Shape ID for multi-shape programs

// Layer varyings
`).concat(l,`

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Le,`
`).concat(qe,`

void main() {
  // Fetch node geometry: vec4(x, y, size, shapeId).
  int nodeIdx = int(a_nodeIndex);

  // Hidden nodes are flagged with a negative row by NodeProgram.process(). Push
  // the whole quad outside the clip volume: every vertex lands at the same
  // out-of-range position, so the primitive is fully clipped and rasterizes
  // nothing — neither to the frame buffer nor to the picking buffer.
  if (nodeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    return;
  }

  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_position = nodeData.xy;
  float a_size = nodeData.z;
  v_shapeId = nodeData.w;  // Pass shape ID to fragment shader

  // Per-node rotation alignment: 0 = viewport (screen-upright), 1 = graph.
  float nodeRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).r;

`).concat(d,`

  // Calculate the actual size in pixels
  float size = a_size * u_correctionRatio / u_sizeRatio * 2.0;

  // In PICKING_MODE, inflate the quad by nodePickingPadding pixels on each side
  #ifdef PICKING_MODE
    float paddedSize = size + u_pickingPadding * u_correctionRatio;
    vec2 offset = a_quadCorner * paddedSize;
  #else
    vec2 offset = a_quadCorner * size;
  #endif
  // Counter-rotate the quad offset so viewport-aligned nodes stay upright as the
  // camera turns. Graph-aligned nodes (nodeRotation=1) skip it and turn with the
  // camera. The angle scales by (1 - nodeRotation) so both fall out of one path.
  {
    float ca = u_cameraAngle * (1.0 - nodeRotation);
    float c = cos(ca);
    float s = sin(ca);
    offset = mat2(c, s, -s, c) * offset;
  }
  vec2 position = a_position + offset;

  gl_Position = vec4(
    (u_matrix * vec3(position, 1)).xy,
    0,
    1
  );

  // In PICKING_MODE, UV is scaled beyond [-1, 1] to match the inflated quad
  #ifdef PICKING_MODE
    v_uv = a_quadCorner * (paddedSize / size);
  #else
    v_uv = a_quadCorner;
  #endif

  // Pass ID to fragment shader
  v_id = a_id;
  v_opacity = a_opacity;

  // Pass pixel size for layers that need pixel-mode calculations
  // Multiply by 2 because 'size' is half-width (offset from center), not full diameter
  v_pixelSize = size * 2.0;

  // Conversion factor from screen pixels to UV units
  // Same derivation as v_antialiasingWidth which represents ~1 pixel in UV space
  // P pixels in UV space = P * u_correctionRatio / size
  v_pixelToUV = u_correctionRatio / size;

  // We use an antialiasing width of 1px (so v_pixelToUV)
  v_antialiasingWidth = v_pixelToUV;

  // Pass layer attributes to fragment shader (fetched from texture)
`).concat(h,`
}
`);return f}function ds(r,n,t){var e=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,a=n.map(function(v,g){var m="layer_".concat(v.name),p=[].concat(q(v.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),q(v.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(g+1,": ").concat(v.name,`
  color = blendOver(color, `).concat(m,"(").concat(p,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=r.flatMap(function(v){return v.uniforms}).filter(function(v){return i.has(v.name)||o.has(v.name)?!1:(o.add(v.name),!0)}).map(function(v){return"uniform ".concat(v.type," ").concat(v.name,";")}).join(`
`),l=n.flatMap(function(v){return v.uniforms}).filter(function(v){return i.has(v.name)||o.has(v.name)?!1:(o.add(v.name),!0)}).map(function(v){return"uniform ".concat(v.type," ").concat(v.name,";")}).join(`
`),u=new Set,d=rn(r,n).flatMap(function(v){return v.attributes}).filter(function(v){var g=v.name.replace(/^a_/,"");return u.has(g)?!1:(u.add(g),!0)}).map(function(v){var g=v.name.replace(/^a_/,""),m=v.size===1?"float":"vec".concat(v.size);return"in ".concat(m," v_").concat(g,";")}).join(`
`),h=Xn(r),f=Xo(r,t),c=`#version 300 es
precision highp float;

// Standard varyings
in vec2 v_uv;
in vec4 v_id;
in float v_opacity;
in float v_antialiasingWidth;
in float v_pixelSize;
in float v_pixelToUV;
in float v_shapeId;  // Shape ID for multi-shape programs

// Standard uniforms (needed for some layer calculations like pixel-mode borders)
uniform float u_correctionRatio;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Shape uniforms
`.concat(s,`

// Layer uniforms
`).concat(l,`

// Layer varyings
`).concat(d,`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

// LayerContext struct - provides rendering context to all layers
struct LayerContext {
  float sdf;             // Signed distance from shape boundary (negative inside)
  vec2 uv;               // UV coordinates [-1, 1], center at (0,0)
  float shapeSize;       // Effective shape size (~diameter) in UV space (1.0 - aaWidth)
  float shapeHalfSize;   // Effective shape half size (~radius) in UV space
  float pixelSize;       // Node full size (~diameter) in screen pixels
  float aaWidth;         // Anti-aliasing width for smooth transitions
  float correctionRatio; // Scaling factor for consistent rendering across zoom levels
  float pixelToUV;       // Conversion factor: multiply screen pixels by this to get UV units
  float inradiusFactor;  // Ratio of inradius to circumradius (shape depth factor)
};

LayerContext context;  // Global instance, populated before layer calls

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// SDF shape functions
`).concat(h,`

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(f,`

// Layer functions
`).concat(n.map(function(v){return v.glsl}).join(`

`),`

void main() {
  // 1. Setup LayerContext (available to all layer functions)
  context.shapeSize = 1.0 - v_antialiasingWidth;
  context.shapeHalfSize = context.shapeSize * 0.5;
  context.pixelSize = v_pixelSize;
  context.uv = v_uv;
  context.aaWidth = v_antialiasingWidth;
  context.correctionRatio = u_correctionRatio;
  context.pixelToUV = v_pixelToUV;

  // Query shape SDF based on shapeId (sets context.sdf and context.inradiusFactor)
  queryNodeSDF(int(v_shapeId), v_uv, context.shapeSize);

  // 2. Early discard for pixels fully outside the shape (with AA margin)
  // In PICKING_MODE, allow extra fragments up to the picking padding distance
  #ifdef PICKING_MODE
    if (context.sdf > u_pickingPadding * v_pixelToUV + context.aaWidth) discard;
  #else
    if (context.sdf > context.aaWidth) discard;
  #endif

  // 3. Apply layers sequentially with "over" compositing
  vec4 color = vec4(0.0);

`).concat(a,`

  #ifdef PICKING_MODE
    // Picking pass: output node ID for pixels within the picking area.
    if (context.sdf > u_pickingPadding * v_pixelToUV) discard;
    fragColor = v_id;
  #else
`).concat(e?`    // Visual pass: apply antialiasing at shape boundary, node opacity once
    // smoothstep provides smooth transition from opaque to transparent
    float alpha = smoothstep(context.aaWidth, -context.aaWidth, context.sdf) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) shape boundary, node opacity applied once
    float alpha = (context.sdf < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    // Mix with transparent to fade both color AND alpha together (avoids bright halo)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return c}function hs(r,n){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_minNodeSize"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),r.forEach(function(e){e.uniforms.forEach(function(a){return t.add(a.name)})}),n.forEach(function(e){e.uniforms.forEach(function(a){return t.add(a.name)})}),Array.from(t)}function cs(r){var n=WebGL2RenderingContext,t=n.UNSIGNED_BYTE,e=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:e},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:e}]}function Gr(r){var n=r.shapes,t=r.layers,e=r.shapeGlobalIds,a=r.antialias,i=a===void 0?!0:a;return{vertexShader:us(n,t),fragmentShader:ds(n,t,e,i),uniforms:hs(n,t),attributes:cs()}}function qa(r,n,t){var e=ot(r,n),a=e.specs;return Object.keys(a).map(function(i){return"flat ".concat(t," ").concat(a[i].size===1?"float":"vec".concat(a[i].size)," v_").concat(i,";")}).join(`
`)}function fs(r){var n,t,e=r.shapes,a=r.layers,i=r.shapeGlobalIds,o=nt(ot(e,a),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=e.length===1?"float inradiusFactor = ".concat(ae((n=e[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(ae((t=e[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
  switch (int(shapeId)) {
`).concat(e.map(function(u,d){var h,f=i?i[d]:d;return"    case ".concat(f,": inradiusFactor = ").concat(ae((h=u.inradiusFactor)!==null&&h!==void 0?h:1),"; break;")}).join(`
`),`
    default: break;
  }`),l=`#version 300 es

in float a_nodeIndex;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in vec4 a_backdropColor;
in vec4 a_backdropShadowColor;
in float a_backdropShadowBlur;
in float a_backdropPadding;
in vec4 a_backdropBorderColor;
in vec4 a_backdropExtra; // [borderWidth, cornerRadius, labelPadding, area]
in vec2 a_labelBoxOffset;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

out vec2 v_uv;
out vec2 v_nodeCenter;
out float v_nodeRadius;
out vec2 v_labelCenter;
out vec2 v_labelHalfSize;
out float v_aaWidth;
out float v_shapeId;
out float v_nodeRotation;
out float v_labelAngle;
out vec4 v_backdropColor;
out vec4 v_backdropShadowColor;
out float v_backdropShadowBlur;
out float v_backdropPadding;
out vec4 v_backdropBorderColor;
out float v_backdropBorderWidth;
out float v_backdropCornerRadius;
out float v_backdropArea;
`.concat(qa(e,a,"out"),`

`).concat(Le,`
`).concat(qe,`
`).concat(it,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(o.fetchCode,`
`).concat(o.varyingAssignments,`

  // Node data: (x, y, size, shapeId). shapeId (global) is forwarded to the
  // fragment shader, which keeps the shape SDF for the outline.
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;
  float shapeId = nodeData.w;

  // Per-node rotation alignment (0 = viewport, 1 = graph). nodeRotation drives
  // the fragment's shape outline; labelRotation turns the label box with camera.
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;
  v_nodeRotation = nodeRotation;

  `).concat($a,`
  // CSS pixel attributes are multiplied by u_pixelRatio to match nodeRadiusPixels,
  // which is already in physical pixels (nodeRadiusNDC * u_resolution.x / 2.0).
  float padding = a_backdropPadding * u_pixelRatio;
  float shadowBlur = a_backdropShadowBlur * u_pixelRatio;
  // Unpack a_backdropExtra: [borderWidth, cornerRadius, labelPadding, area]
  float borderWidth = a_backdropExtra.x * u_pixelRatio;
  float cornerRadius = a_backdropExtra.y * u_pixelRatio;
  float labelPad = a_backdropExtra.z * u_pixelRatio;
  float backdropArea = a_backdropExtra.w;
  // Use 2x shadowBlur so the Gaussian fully decays before the quad edge
  float totalExpansion = shadowBlur * 2.0 + borderWidth;
  float enlargedRadius = nodeRadiusPixels + padding;

  // Circumscribed radius for the quad bounds. Non-circular shapes reach past
  // their inradius out to their circumradius (= enlargedRadius / inradiusFactor),
  // in any direction once rotated. The axis-aligned quad must contain that, or
  // the fill/shadow gets clipped (square corners, triangle tip, etc.).
  `).concat(s,`
  float boundRadius = enlargedRadius / inradiusFactor;

  // Apply zoom-dependent label size scaling
  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Only apply labelPad when a label is actually present
  float effectiveLabelPad = labelW > 0.0 ? labelPad : 0.0;
  vec2 labelHalfSize = vec2(labelW * 0.5 + effectiveLabelPad, labelH * 0.5 + effectiveLabelPad);
  vec2 labelOffset = vec2(0.0);

  // Effective label angle: intrinsic angle plus the camera angle when the label
  // is graph-aligned, so the box orbits the node in lockstep with the frame-pass.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 snapDelta = vec2(0.0);

  if (labelW > 0.0) {
    // labelW > 0.0 means this node's label is displayed, so the frame-pass wrote
    // its edge distance this frame.
    float edgeDistPixels = nodeRadiusPixels * readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;
    // labelMargin matches the label shader's margin (gap from node edge to text)
    float labelStart = edgeDistPixels + labelMargin;
    // Above/below center on the actual glyph height, not the font line box, so
    // the box stays aligned with the rendered text (matches labelBoxCenter()).
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;

    // Snap node center to pixel grid so label/backdrop/attachment move as a unit
    vec2 nodeScreen = vec2(
      (nodeClip.x + 1.0) * u_resolution.x,
      (1.0 - nodeClip.y) * u_resolution.y
    ) * 0.5;
    snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

    if (a_positionMode < 0.5) {
      // Right: box spans from node center to text end + padding
      float boxRightEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(boxRightEdge * 0.5, 0.0);
      labelHalfSize.x = boxRightEdge * 0.5;
    } else if (a_positionMode < 1.5) {
      // Left: mirror of right
      float boxLeftEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(-boxLeftEdge * 0.5, 0.0);
      labelHalfSize.x = boxLeftEdge * 0.5;
    } else if (a_positionMode < 2.5) {
      // Above: text bottom at labelStart, centered horizontally
      labelOffset = vec2(0.0, -(labelStart + textHalf));
    } else if (a_positionMode < 3.5) {
      // Below: text top at labelStart, centered horizontally
      labelOffset = vec2(0.0, labelStart + textHalf);
    }
    // over (>=4): labelOffset stays (0,0) — text centered on the node.

    // The attachment-cover shift is in label space (like the attachment itself),
    // so rotate it together with the position offset — otherwise the box drifts
    // off the attachment as the label angle grows.
    labelOffset = labelRotMat * (labelOffset + a_labelBoxOffset * zoomScale * u_pixelRatio);
  }

  // For node-only mode, zero out label dimensions
  if (backdropArea > 0.5 && backdropArea < 1.5) {
    labelHalfSize = vec2(0.0);
    labelOffset = vec2(0.0);
  }

  vec2 minBound, maxBound;

  bool hasLabelBounds = labelW > 0.0 && (backdropArea > 1.5 || backdropArea < 0.5);

  if (hasLabelBounds) {
    // Union with label bounds (area=both) or label-only bounds (area=label)
    vec2 labelMin, labelMax;

    if (a_labelAngle != 0.0) {
      vec2 corner1 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, -labelHalfSize.y);
      vec2 corner2 = labelOffset + labelRotMat * vec2(labelHalfSize.x, -labelHalfSize.y);
      vec2 corner3 = labelOffset + labelRotMat * vec2(labelHalfSize.x, labelHalfSize.y);
      vec2 corner4 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, labelHalfSize.y);
      labelMin = min(min(corner1, corner2), min(corner3, corner4));
      labelMax = max(max(corner1, corner2), max(corner3, corner4));
    } else {
      labelMin = labelOffset - labelHalfSize;
      labelMax = labelOffset + labelHalfSize;
    }

    if (backdropArea > 1.5) {
      // Label-only: bounds from label rect only
      minBound = labelMin - totalExpansion;
      maxBound = labelMax + totalExpansion;
    } else {
      // Both: union of node + label
      minBound = min(-vec2(boundRadius), labelMin) - totalExpansion;
      maxBound = max(vec2(boundRadius), labelMax) + totalExpansion;
    }
  } else {
    // Node-only or no visible label
    float totalRadius = boundRadius + totalExpansion;
    minBound = -vec2(totalRadius);
    maxBound = vec2(totalRadius);
  }

  vec2 quadSize = maxBound - minBound;
  vec2 quadCenter = (minBound + maxBound) * 0.5;

  vec2 localPos = quadCenter + a_quadCorner * quadSize * 0.5 + snapDelta;
  vec2 ndcOffset = localPos * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);

  v_uv = localPos;
  v_nodeCenter = vec2(0.0);
  v_nodeRadius = nodeRadiusPixels;
  v_labelCenter = labelOffset;
  v_labelHalfSize = labelHalfSize;
  v_aaWidth = 1.0;
  v_shapeId = shapeId;
  v_labelAngle = labelAngle;
  v_backdropColor = a_backdropColor;
  v_backdropShadowColor = a_backdropShadowColor;
  v_backdropShadowBlur = a_backdropShadowBlur;
  v_backdropPadding = a_backdropPadding;
  v_backdropBorderColor = a_backdropBorderColor;
  v_backdropBorderWidth = borderWidth;
  v_backdropCornerRadius = cornerRadius;
  v_backdropArea = backdropArea;
}
`);return l}function gs(r){var n=r.shapes,t=r.layers,e=r.shapeGlobalIds,a=Xn(n),i=kt(n).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(c){return Jt(c,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(f,c){var v=e?e[c]:c;return"    case ".concat(v,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
`),u=o(n[0]);s=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(l,`
    default: nodeSdfNormalized = `).concat(u,`;
  }`)}var d=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,h=`#version 300 es
precision highp float;

in vec2 v_uv;
in vec2 v_nodeCenter;
in float v_nodeRadius;
in vec2 v_labelCenter;
in vec2 v_labelHalfSize;
in float v_aaWidth;
in float v_shapeId;
in float v_nodeRotation;
in float v_labelAngle;
in vec4 v_backdropColor;
in vec4 v_backdropShadowColor;
in float v_backdropShadowBlur;
in float v_backdropPadding;
in vec4 v_backdropBorderColor;
in float v_backdropBorderWidth;
in float v_backdropCornerRadius;
in float v_backdropArea;
`.concat(qa(n,t,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(a,`
`).concat(Yo,`
`).concat(Ko,`
`).concat(Zo,`
`).concat(Qo,`

void main() {
  vec4 backdropColor = v_backdropColor;
  vec4 shadowColor = v_backdropShadowColor;
  float shadowBlur = v_backdropShadowBlur;
  float padding = v_backdropPadding;
  vec4 borderColor = v_backdropBorderColor;
  float borderWidth = v_backdropBorderWidth;
  float cornerRadius = v_backdropCornerRadius;

  float enlargedRadius = v_nodeRadius + padding;
  vec2 screenUV = v_uv - v_nodeCenter;
  `).concat(d,`

  // Query the correct shape SDF based on shapeId
  `).concat(s,`
  float nodeSdfPixels = nodeSdfNormalized * effectiveRadius - cornerRadius;

  // Label SDF with optional corner radius and rotation
  float labelSdfPixels;
  if (v_labelHalfSize.x > 0.0) {
    vec2 labelP = v_uv - v_labelCenter;
    labelSdfPixels = sdfRoundedRotatedBox(labelP, v_labelHalfSize, v_labelAngle, cornerRadius);
  } else {
    labelSdfPixels = 10000.0;
  }

  // Select area: 0=both, 1=node, 2=label
  float combinedSdf;
  if (v_backdropArea > 1.5) {
    combinedSdf = labelSdfPixels;
  } else if (v_backdropArea > 0.5) {
    combinedSdf = nodeSdfPixels;
  } else {
    combinedSdf = min(nodeSdfPixels, labelSdfPixels);
  }

  // Fill + border composite
  float outerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf);
  vec4 background;
  if (borderWidth > 0.5) {
    float innerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf + borderWidth);
    float fillAlpha = innerEdge * backdropColor.a;
    vec4 fill = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
    float borderAlpha = (outerEdge - innerEdge) * borderColor.a;
    vec4 border = vec4(borderColor.rgb * borderAlpha, borderAlpha);
    background = fill + border * (1.0 - fill.a);
  } else {
    float fillAlpha = outerEdge * backdropColor.a;
    background = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
  }

  // Gaussian-like shadow falloff (mimics canvas shadowBlur)
  vec4 shadow = vec4(0.0);
  float sigma = shadowBlur / 2.5;
  if (sigma > 0.001) {
    float shadowDist = max(0.0, combinedSdf);
    float shadowAlpha = exp(-(shadowDist * shadowDist) / (2.0 * sigma * sigma)) * shadowColor.a;
    shadow = vec4(shadowColor.rgb * shadowAlpha, shadowAlpha);
  }

  fragColor = background + shadow * (1.0 - background.a);
  fragPicking = vec4(0.0);
}
`);return h}function ps(r){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=U(kt(r)),e;try{for(t.s();!(e=t.n()).done;){var a=e.value;n.includes(a.name)||n.push(a.name)}}catch(i){t.e(i)}finally{t.f()}return n}function vs(r){return{vertexShader:fs(r),fragmentShader:gs(r),uniforms:ps(r.shapes)}}function ms(r,n,t,e){var a,i,o=e.label,s=o===void 0?{}:o,l=e.shapes,u=e.layers,d=e.getAttributeTexture,h=e.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(a=s.margin)!==null&&a!==void 0?a:5,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},v={shapes:l,layers:u,shapeGlobalIds:h},g=vs(v),m=(function(p){function b(){var T;K(this,b);for(var x=arguments.length,y=new Array(x),_=0;_<x;_++)y[_]=arguments[_];return T=se(this,b,q(y)),w(T,"totalBackdropCount",0),w(T,"bufferCapacity",0),T}return le(b,p),Z(b,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,y=x.FLOAT,_=x.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:_,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_backdropColor",size:4,type:y},{name:"a_backdropShadowColor",size:4,type:y},{name:"a_backdropShadowBlur",size:1,type:y},{name:"a_backdropPadding",size:1,type:y},{name:"a_backdropBorderColor",size:4,type:y},{name:"a_backdropExtra",size:4,type:y},{name:"a_labelBoxOffset",size:2,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(x,y){var _=this.floats,E=this.STRIDE,S=x*E;_[S++]=y.nodeIndex,_[S++]=y.labelWidth,_[S++]=y.labelHeight,_[S++]=y.textHeight,_[S++]=bt[y.position],_[S++]=y.labelAngle,_[S++]=y.backdropColor[0],_[S++]=y.backdropColor[1],_[S++]=y.backdropColor[2],_[S++]=y.backdropColor[3],_[S++]=y.backdropShadowColor[0],_[S++]=y.backdropShadowColor[1],_[S++]=y.backdropShadowColor[2],_[S++]=y.backdropShadowColor[3],_[S++]=y.backdropShadowBlur,_[S++]=y.backdropPadding,_[S++]=y.backdropBorderColor[0],_[S++]=y.backdropBorderColor[1],_[S++]=y.backdropBorderColor[2],_[S++]=y.backdropBorderColor[3],_[S++]=y.backdropBorderWidth,_[S++]=y.backdropCornerRadius,_[S++]=y.backdropLabelPadding,_[S++]=y.backdropArea,_[S++]=y.labelBoxOffset[0],_[S++]=y.labelBoxOffset[1]}},{key:"setUniforms",value:function(x,y){var _=y.gl,E=y.uniformLocations;_.uniformMatrix3fv(E.u_matrix,!1,x.matrix),_.uniform1f(E.u_sizeRatio,x.sizeRatio),_.uniform1f(E.u_correctionRatio,x.correctionRatio),_.uniform1f(E.u_cameraAngle,x.cameraAngle),_.uniform2f(E.u_resolution,x.width*x.pixelRatio,x.height*x.pixelRatio),_.uniform1f(E.u_pixelRatio,x.pixelRatio),_.uniform1f(E.u_labelMargin,b.labelMargin),_.uniform1f(E.u_zoomLabelSizeRatio,1/c(x.zoomRatio)),_.uniform1f(E.u_labelPixelSnapping,x.labelPixelSnapping),_.uniform1i(E.u_nodeDataTexture,x.nodeDataTextureUnit),_.uniform1i(E.u_nodeDataTextureWidth,x.nodeDataTextureWidth),_.uniform1f(E.u_minNodeSize,x.minNodeSize*x.sizeRatio),_.uniform1i(E.u_nodeFrameTexture,x.nodeFrameTextureUnit),_.uniform1i(E.u_nodeFrameTextureWidth,x.nodeFrameTextureWidth);var S=d();E.u_layerAttributeTexture&&S&&(S.bind(ze),_.uniform1i(E.u_layerAttributeTexture,ze),_.uniform1i(E.u_layerAttributeTextureWidth,S.getTextureWidth()),_.uniform1i(E.u_layerAttributeTexelsPerNode,S.getTexelsPerItem()));var k=U(kt(l)),A;try{for(k.s();!(A=k.n()).done;){var P=A.value;this.setTypedUniform(P,y)}}catch(L){k.e(L)}finally{k.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(x,y){var _=y.gl;this.totalBackdropCount!==0&&(this.isInstanced?_.drawArraysInstanced(x,0,this.VERTICES,this.totalBackdropCount):_.drawArrays(x,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(x){this.totalBackdropCount=x,x>this.bufferCapacity&&(this.bufferCapacity=Math.max(x,Math.ceil(this.bufferCapacity*1.5)||10),oe(b,"reallocate",this)([this.bufferCapacity]))}}])})(Xe);return w(m,"labelMargin",f),new m(r,n,t)}var Xa=(function(r){function n(){var t;K(this,n);for(var e=arguments.length,a=new Array(e),i=0;i<e;i++)a[i]=arguments[i];return t=se(this,n,q(a)),w(t,"totalCharacterCount",0),w(t,"bufferCapacity",0),t}return le(n,r),Z(n,[{key:"processLabel",value:function(e,a,i){if(i.hidden||!i.text)return 0;for(var o=i.text,s=o.length,l=0;l<s;l++){var u=o[l];this.processCharacter(a+l,i,u,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(e,a){var i=a.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(e,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(e,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(e){this.totalCharacterCount=e,e>this.bufferCapacity&&(this.bufferCapacity=Math.max(e,Math.ceil(this.bufferCapacity*1.5)||1e3),oe(n,"reallocate",this)([this.bufferCapacity]))}}])})(Xe);function ys(){var r=`#version 300 es

in float a_nodeIndex;
in vec4 a_id;
in vec4 a_color;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in float a_padding;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pickingPadding;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

out vec4 v_id;
out vec4 v_color;

`.concat(Le,`
`).concat(qe,`
`).concat(it,`
`).concat(ja,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;

  // Shape-aware edge distance, read once from the shared frame texture.
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  `).concat($a,`

  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;
#ifdef PICKING_MODE
  float padding = u_pickingPadding * u_pixelRatio;
#else
  float padding = a_padding * u_pixelRatio;
#endif

  if (labelW <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    v_color = vec4(0.0);
    return;
  }

  vec2 labelHalfSize = vec2(labelW * 0.5 + padding, labelH * 0.5 + padding);
  vec2 labelOffset = vec2(0.0);

  // Graph-aligned labels add the camera angle so the rect orbits with the text.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;
    // Box center uses the text half-size; the padding expands the quad below.
    labelOffset = labelRotMat * labelBoxCenter(a_positionMode, labelStart, vec2(labelW * 0.5, labelH * 0.5), textHalf);
  }

  // Rotate the rect with the label so it stays aligned with the (rotated) text.
  vec2 localPos = labelOffset + labelRotMat * (a_quadCorner * labelHalfSize);
  vec2 ndcOffset = (localPos + snapDelta) * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);
  v_id = a_id;
  v_color = a_color;
}
`);return r}var bs=`#version 300 es
precision highp float;

in vec4 v_id;
in vec4 v_color;

out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    fragColor = v_id;
  #else
    if (v_color.a <= 0.0) discard;
    // v_color is non-premultiplied RGBA (0-1); convert to premultiplied for blending
    fragColor = vec4(v_color.rgb * v_color.a, v_color.a);
  #endif
}
`;function xs(r,n,t,e){var a,i,o=e.label,s=o===void 0?{}:o,l=(a=s.margin)!==null&&a!==void 0?a:Dt,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=ys(),h=(function(f){function c(){var v;K(this,c);for(var g=arguments.length,m=new Array(g),p=0;p<g;p++)m[p]=arguments[p];return v=se(this,c,q(m)),w(v,"totalCount",0),w(v,"bufferCapacity",0),v}return le(c,f),Z(c,[{key:"getDefinition",value:function(){var g=WebGL2RenderingContext,m=g.FLOAT,p=g.UNSIGNED_BYTE,b=g.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:bs,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_id",size:4,type:p,normalized:!0},{name:"a_color",size:4,type:p,normalized:!0},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelAngle",size:1,type:m},{name:"a_padding",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(g,m){var p=this.floats,b=this.ints,T=g*this.STRIDE;p[T++]=m.nodeIndex,b[T++]=m.id,p[T++]=m.color,p[T++]=m.labelWidth,p[T++]=m.labelHeight,p[T++]=m.textHeight,p[T++]=m.positionMode,p[T++]=m.labelAngle,p[T++]=m.padding}},{key:"setUniforms",value:function(g,m){var p=m.gl,b=m.uniformLocations;p.uniformMatrix3fv(b.u_matrix,!1,g.matrix),p.uniform1f(b.u_sizeRatio,g.sizeRatio),p.uniform1f(b.u_correctionRatio,g.correctionRatio),p.uniform1f(b.u_cameraAngle,g.cameraAngle),p.uniform2f(b.u_resolution,g.width*g.pixelRatio,g.height*g.pixelRatio),p.uniform1f(b.u_pixelRatio,g.pixelRatio),p.uniform1f(b.u_labelMargin,c.labelMargin),p.uniform1f(b.u_zoomLabelSizeRatio,1/u(g.zoomRatio)),p.uniform1f(b.u_labelPixelSnapping,g.labelPixelSnapping),p.uniform1f(b.u_pickingPadding,g.labelPickingPadding),p.uniform1i(b.u_nodeDataTexture,g.nodeDataTextureUnit),p.uniform1i(b.u_nodeDataTextureWidth,g.nodeDataTextureWidth),p.uniform1f(b.u_minNodeSize,g.minNodeSize*g.sizeRatio),p.uniform1i(b.u_nodeFrameTexture,g.nodeFrameTextureUnit),p.uniform1i(b.u_nodeFrameTextureWidth,g.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(g,m){var p=m.gl;this.totalCount!==0&&p.drawArraysInstanced(p.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(g){this.totalCount=g,g>this.bufferCapacity&&(this.bufferCapacity=Math.max(g,Math.ceil(this.bufferCapacity*1.5)||10),oe(c,"reallocate",this)([this.bufferCapacity]))}}])})(Xe);return w(h,"labelMargin",l),new h(r,n,t)}var De={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},ht=2,xt=1e20;function _s(r,n,t,e,a){var i=r+a*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(e," ").concat(t," ").concat(r,"px ").concat(n),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function Ts(r,n,t,e,a){var i=r.ctx,o=r.canvasSize,s=i.measureText(n),l=s.width,u=s.actualBoundingBoxAscent,d=s.actualBoundingBoxDescent,h=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,c=Math.ceil(u),v=Math.ceil(h),g=Math.max(0,Math.min(o-t,Math.ceil(h)+Math.ceil(f))),m=Math.min(o-t,c+Math.ceil(d)),p=g+2*t,b=m+2*t,T=Math.max(p*b,0),x=new Uint8ClampedArray(T),y={data:x,width:p,height:b,glyphWidth:g,glyphHeight:m,glyphTop:c,glyphLeft:v,glyphAdvance:l};if(g===0||m===0)return y;var _=r.gridInner,E=r.gridOuter;i.clearRect(t,t,g,m),i.fillText(n,t+v,t+c);var S=i.getImageData(t,t,g,m);E.fill(xt,0,T),_.fill(0,0,T);for(var k=0;k<m;k++)for(var A=0;A<g;A++){var P=S.data[4*(k*g+A)+3]/255;if(P!==0){var L=(k+t)*p+A+t;if(P===1)E[L]=0,_[L]=xt;else{var F=.5-P;E[L]=F>0?F*F:0,_[L]=F<0?F*F:0}}}Nr(E,0,0,p,b,p,r.f,r.v,r.z),Nr(_,t,t,g,m,p,r.f,r.v,r.z);for(var R=0;R<T;R++){var C=Math.sqrt(E[R])-Math.sqrt(_[R]);x[R]=Math.round(255-255*(C/e+a))}return y}function Nr(r,n,t,e,a,i,o,s,l){for(var u=n;u<n+e;u++)Fr(r,t*i+u,i,a,o,s,l);for(var d=t;d<t+a;d++)Fr(r,d*i+n,1,e,o,s,l)}function Fr(r,n,t,e,a,i,o){i[0]=0,o[0]=-xt,o[1]=xt,a[0]=r[n];for(var s=1,l=0,u=0;s<e;s++){a[s]=r[n+s*t];var d=s*s;do{var h=i[l];u=(a[s]-a[h]+d-h*h)/(s-h)/2}while(u<=o[l]&&--l>-1);l++,i[l]=s,o[l]=u,o[l+1]=xt}for(var f=0,c=0;f<e;f++){for(;o[c+1]<f;)c++;var v=i[c],g=f-v;r[n+f*t]=a[v]+g*g}}var rt=(function(r){function n(){var t,e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return K(this,n),t=se(this,n),w(t,"fonts",new Map),w(t,"textures",[]),w(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),w(t,"pendingGlyphs",[]),w(t,"debounceTimer",null),t.options=W(W({},De),e),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return le(n,r),Z(n,[{key:"getFontKey",value:function(e){return"".concat(e.family,"-").concat(e.weight,"-").concat(e.style)}},{key:"registerFont",value:function(e){var a=this.getFontKey(e);if(this.fonts.has(a))return a;var i=_s(this.options.fontSize,e.family,e.weight,e.style,this.options.buffer);return this.fonts.set(a,{descriptor:e,generator:i,glyphs:new Map}),a}},{key:"ensureGlyphs",value:function(e,a){var i=this.fonts.get(a);if(!i)throw new Error('Font "'.concat(a,'" is not registered. Call registerFont() first.'));var o=!1,s=U(e),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.codePointAt(0);d!==void 0&&(i.glyphs.has(d)||(this.pendingGlyphs.push({fontKey:a,charCode:d}),o=!0))}}catch(h){s.e(h)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(e,a){var i=this.fonts.get(a);if(!i)throw new Error('Font "'.concat(a,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,u=o.style;return this.measureCtx.font="".concat(u," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(e).width}},{key:"getGlyph",value:function(e,a){var i=this.fonts.get(a);if(i)return i.glyphs.get(e)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var e=0,a=U(this.fonts.values()),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;e+=o.glyphs.size}}catch(s){a.e(s)}finally{a.f()}return e}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var e=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){e.debounceTimer=null,e.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var e=this.options,a=e.maxTextureSize,i=e.buffer,o=e.radius,s=e.cutoff,l=U(this.pendingGlyphs),u;try{for(l.s();!(u=l.n()).done;){var d=u.value,h=d.fontKey,f=d.charCode,c=this.fonts.get(h);if(!(!c||c.glyphs.has(f))){var v=String.fromCodePoint(f),g=Ts(c.generator,v,i,o,s),m=g.width,p=g.height;this.cursor.x+m+ht>a&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+ht,this.cursor.rowHeight=0),this.cursor.y+p+ht>a&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,a,a));for(var b=g.data,T=new Uint8ClampedArray(m*p*4),x=0;x<b.length;x++){var y=x*4;T[y]=255,T[y+1]=255,T[y+2]=255,T[y+3]=b[x]}var _=new ImageData(T,m,p);this.ctx.putImageData(_,this.cursor.x,this.cursor.y);var E={charCode:f,width:g.glyphWidth,height:g.glyphHeight,bearingX:-g.glyphLeft-i,bearingY:g.glyphTop+i,advance:g.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:m,atlasHeight:p,atlasIndex:this.cursor.atlasIndex};c.glyphs.set(f,E),this.cursor.x+=m+ht,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,p)}}}catch(S){l.e(S)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var e=this.options.maxTextureSize,a=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(e,Math.max(this.cursor.x,a?e:1)),o=Math.min(e,this.cursor.y+this.cursor.rowHeight+ht),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(Un.EventEmitter);w(rt,"ATLAS_UPDATED_EVENT","atlasUpdated");function Ya(r){var n=r.createTexture();return n?(r.bindTexture(r.TEXTURE_2D_ARRAY,n),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MAG_FILTER,r.LINEAR),r.bindTexture(r.TEXTURE_2D_ARRAY,null),n):null}function er(r){var n=1,t=1,e=U(r),a;try{for(e.s();!(a=e.n()).done;){var i=a.value;n=Math.max(n,i.width),t=Math.max(t,i.height)}}catch(o){e.e(o)}finally{e.f()}return[n,t]}function Ka(r,n,t){var e=er(t),a=te(e,2),i=a[0],o=a[1];r.bindTexture(r.TEXTURE_2D_ARRAY,n),r.texImage3D(r.TEXTURE_2D_ARRAY,0,r.RGBA,i,o,t.length,0,r.RGBA,r.UNSIGNED_BYTE,null),t.forEach(function(s,l){r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,l,s.width,s.height,1,r.RGBA,r.UNSIGNED_BYTE,s.data)}),r.bindTexture(r.TEXTURE_2D_ARRAY,null)}var Ss=De.fontSize;function Es(){var r=`  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`,n=`#version 300 es

// ============================================================================
// Attributes
// ============================================================================

// Per-character (instanced)
in float a_nodeIndex;        // Index into node data texture
in vec2 a_charOffset;        // Character offset from label origin (pixels)
in vec2 a_charSize;          // Character dimensions (pixels)
in vec4 a_texCoords;         // Atlas coords: (x, y, width, height) in pixels
in float a_atlasLayer;       // Atlas page holding the glyph
in vec4 a_color;             // Text color (RGBA)
in float a_margin;           // Gap between node edge and label (pixels)
in float a_positionMode;     // Position: 0=right, 1=left, 2=above, 3=below, 4=over
in float a_labelWidth;       // Total label width (pixels)
in float a_labelHeight;      // Label height (pixels)
in float a_verticalCenter;   // Vertical center offset from baseline (pixels)
in float a_textHeight;       // Actual text height: maxAscent + maxDescent (pixels)
in float a_labelAngle;       // Label rotation angle (radians)

// Per-vertex (constant quad corners)
in vec2 a_quadCorner;        // Quad corner: [-1,-1], [1,-1], [-1,1], [1,1]

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pixelRatio;

// ============================================================================
// Varyings
// ============================================================================

out vec3 v_texCoord;
out vec4 v_color;
out float v_fontScale;

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float ATLAS_FONT_SIZE = `.concat(ae(Ss),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(Le,`
`).concat(qe,`
`).concat(it,`
`).concat(Ha,`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Step 0: Fetch node data + shared edge distance from textures
  // -------------------------------------------------------------------------
  // Node-data texture format: vec4(x, y, size, shapeId)
  // 2D texture layout: texCoord = (index % width, index / width)
  int nodeIdx = int(a_nodeIndex);
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_anchorPosition = nodeData.xy;
  float a_nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; the label just reads the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  // Apply zoom-dependent label size scaling
  // Positional values are in CSS pixels; multiply by u_pixelRatio to convert to
  // physical pixels, which is what the NDC conversion (/ u_resolution) expects.
  float zoomScale = u_zoomLabelSizeRatio;
  float margin = a_margin * zoomScale * u_pixelRatio;
  vec2 charOffset = a_charOffset * zoomScale * u_pixelRatio;
  vec2 charSize = a_charSize * zoomScale * u_pixelRatio;
  float labelWidth = a_labelWidth * zoomScale * u_pixelRatio;
  float labelHeight = a_labelHeight * zoomScale;

  // Font scale: ratio of CSS label size to the base atlas font size.
  // Divided by u_pixelRatio because the atlas is generated at ATLAS_FONT_SIZE * pixelRatio,
  // which cancels out the u_pixelRatio in the fragment shader's gamma formula and keeps
  // the anti-aliasing band width consistent across pixel densities.
  v_fontScale = a_labelHeight * zoomScale / (ATLAS_FONT_SIZE * u_pixelRatio);

  // -------------------------------------------------------------------------
  // Step 1: Transform node position to clip space
  // -------------------------------------------------------------------------
  vec3 anchorClip = u_matrix * vec3(a_anchorPosition, 1.0);

  // -------------------------------------------------------------------------
  // Step 2: Convert node size to screen pixels
  // -------------------------------------------------------------------------
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = a_nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
  float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;

`).concat(r,`

  // -------------------------------------------------------------------------
  // Step 4: Calculate final vertex position
  // -------------------------------------------------------------------------
  vec2 cornerOffset = (a_quadCorner + 1.0) * 0.5;
  vec2 charPixelPos = positionOffset + charOffset + cornerOffset * charSize;

  // Apply text alignment based on position mode
  float verticalCenter = a_verticalCenter * zoomScale * u_pixelRatio;
  float textHeight = a_textHeight * zoomScale * u_pixelRatio;
  float baselineToDescent = textHeight / 2.0 - verticalCenter;
  float baselineToAscent = textHeight / 2.0 + verticalCenter;

  if (a_positionMode < 0.5) {
    // Right: vertically center
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 1.5) {
    // Left: right-align and vertically center
    charPixelPos.x -= labelWidth;
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 2.5) {
    // Above: center horizontally, bottom of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y -= baselineToDescent;
  } else if (a_positionMode < 3.5) {
    // Below: center horizontally, top of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += baselineToAscent;
  } else {
    // Over: center both
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += verticalCenter;
  }

  // Apply label angle rotation. Graph-aligned labels add the camera angle so the
  // whole label orbits the node in lockstep with the frame-pass edge distance.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);
  charPixelPos = labelRotMat * charPixelPos;

  // Snap node center to pixel grid so label/backdrop/attachment move as a unit
  vec2 nodeScreen = vec2(
    (anchorClip.x + 1.0) * u_resolution.x,
    (1.0 - anchorClip.y) * u_resolution.y
  ) * 0.5;
  charPixelPos += (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Convert to NDC (flip Y: screen Y-down -> clip Y-up)
  vec2 ndcOffset = vec2(charPixelPos.x, -charPixelPos.y) * 2.0 / u_resolution;
  gl_Position = vec4(anchorClip.xy + ndcOffset, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 5: Texture coordinates
  // -------------------------------------------------------------------------
  v_texCoord = vec3((a_texCoords.xy + cornerOffset * a_texCoords.zw) / u_atlasSize, a_atlasLayer);

  // -------------------------------------------------------------------------
  // Step 6: Pass color
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
}
`);return n}function ws(){var r=`#version 300 es
precision highp float;

in vec3 v_texCoord;
in vec4 v_color;
in float v_fontScale;

uniform mediump sampler2DArray u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
    // Sample SDF value from atlas (high = inside glyph, low = outside)
    float sdfValue = texture(u_atlas, v_texCoord).a;

    // Edge threshold: 1.0 - cutoff = 0.75 for default cutoff=0.25
    // This is where the glyph edge is located in the SDF
    float edgeThreshold = 1.0 - u_sdfBuffer;

    // Gamma controls the anti-aliasing band width.
    // Scale inversely with font scale so small labels get a wider AA band
    // (smoother) and large labels get a tighter band (sharper).
    float gamma = u_gamma / (u_pixelRatio * v_fontScale);

    // Pure gamma-based anti-aliasing using smoothstep
    // The AA band extends from (threshold - gamma) to (threshold + gamma)
    float alpha = smoothstep(edgeThreshold - gamma, edgeThreshold + gamma, sdfValue);

    // Premultiplied alpha output for correct blending
    float finalAlpha = v_color.a * alpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  #endif
}
`;return r}function As(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function Ds(){return{vertexShader:Es(),fragmentShader:ws(),uniforms:As()}}function Rs(r,n,t,e){var a,i,o=e.label,s=o===void 0?{}:o,l=(a=s.margin)!==null&&a!==void 0?a:Dt,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=Ds(),h=(function(f){function c(v,g,m){var p,b,T,x;if(K(this,c),x=se(this,c,[v,g,m]),w(x,"atlasTexture",null),w(x,"atlasNeedsUpdate",!1),w(x,"labelGlyphCache",new Map),x.atlasFontSize=De.fontSize*kn(),x.atlasManager=new rt({fontSize:x.atlasFontSize}),x.gamma=.025,x.sdfBuffer=De.cutoff,x.atlasTexture=Ya(v),!x.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");x.atlasManager.on(rt.ATLAS_UPDATED_EVENT,function(){x.atlasNeedsUpdate=!0});var y={family:((p=s.font)===null||p===void 0?void 0:p.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((T=s.font)===null||T===void 0?void 0:T.style)||"normal"};return x.defaultFontKey=x.atlasManager.registerFont(y),x}return le(c,f),Z(c,[{key:"getDefinition",value:function(){var g=WebGL2RenderingContext,m=g.FLOAT,p=g.UNSIGNED_BYTE,b=g.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d.vertexShader,FRAGMENT_SHADER_SOURCE:d.fragmentShader,METHOD:b,UNIFORMS:d.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_charOffset",size:2,type:m},{name:"a_charSize",size:2,type:m},{name:"a_texCoords",size:4,type:m},{name:"a_atlasLayer",size:1,type:m},{name:"a_color",size:4,type:p,normalized:!0},{name:"a_margin",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_verticalCenter",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(g,m){if(m.hidden||!m.text){this.labelGlyphCache.delete(g);return}var p=m.text,b=m.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(p,b);var T=[],x=[],y=0,_=0,E=0,S=U(p),k;try{for(S.s();!(k=S.n()).done;){var A=k.value,P=A.codePointAt(0);if(P===void 0){T.push(void 0),x.push(y);continue}var L=this.atlasManager.getGlyph(P,b);T.push(L),x.push(y),L&&(y+=L.advance,_=Math.max(_,L.bearingY),E=Math.max(E,L.atlasHeight-L.bearingY))}}catch(F){S.e(F)}finally{S.f()}this.labelGlyphCache.set(g,{glyphs:T,xOffsets:x,totalWidth:y,totalHeight:_+E,verticalCenterOffset:(_-E)/2})}},{key:"processCharacter",value:function(g,m,p,b){var T=this.floats,x=this.STRIDE,y=g*x,_=this.labelGlyphCache.get(m.parentKey);if(!_||!_.glyphs[b]){for(var E=0;E<x;E++)T[y+E]=0;return}var S=_.glyphs[b],k=_.xOffsets[b],A=m.size/this.atlasFontSize,P=Ae(m.color),L=y;T[L++]=m.nodeIndex,T[L++]=(k+S.bearingX)*A,T[L++]=-S.bearingY*A,T[L++]=S.atlasWidth*A,T[L++]=S.atlasHeight*A,T[L++]=S.atlasX,T[L++]=S.atlasY,T[L++]=S.atlasWidth,T[L++]=S.atlasHeight,T[L++]=S.atlasIndex,T[L++]=P,T[L++]=m.margin,T[L++]=bt[m.position],T[L++]=_.totalWidth*A,T[L++]=m.size,T[L++]=_.verticalCenterOffset*A,T[L++]=_.totalHeight*A,T[L++]=m.labelAngle}},{key:"processLabel",value:function(g,m,p){return this.prepareLabelGlyphs(g,p),oe(c,"processLabel",this)([g,m,p])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var g=this.atlasManager.getTextures();g.length===0||!this.atlasTexture||(Ka(this.normalProgram.gl,this.atlasTexture,g),this.atlasNeedsUpdate=!1)}}},{key:"setUniforms",value:function(g,m){var p=m.gl,b=m.uniformLocations;p.uniformMatrix3fv(b.u_matrix,!1,g.matrix),p.uniform1f(b.u_sizeRatio,g.sizeRatio),p.uniform1f(b.u_correctionRatio,g.correctionRatio),p.uniform1f(b.u_cameraAngle,g.cameraAngle),p.uniform2f(b.u_resolution,g.width*g.pixelRatio,g.height*g.pixelRatio);var T=er(this.atlasManager.getTextures()),x=te(T,2),y=x[0],_=x[1];p.uniform2f(b.u_atlasSize,y,_),p.activeTexture(p.TEXTURE0),p.bindTexture(p.TEXTURE_2D_ARRAY,this.atlasTexture),p.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&p.uniform1i(b.u_nodeDataTexture,g.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&p.uniform1i(b.u_nodeDataTextureWidth,g.nodeDataTextureWidth),b.u_minNodeSize!==void 0&&p.uniform1f(b.u_minNodeSize,g.minNodeSize*g.sizeRatio),p.uniform1i(b.u_nodeFrameTexture,g.nodeFrameTextureUnit),p.uniform1i(b.u_nodeFrameTextureWidth,g.nodeFrameTextureWidth),p.uniform1f(b.u_gamma,this.gamma),p.uniform1f(b.u_sdfBuffer,this.sdfBuffer),p.uniform1f(b.u_pixelRatio,g.pixelRatio),p.uniform1f(b.u_zoomLabelSizeRatio,1/c.zoomToLabelSizeRatioFunction(g.zoomRatio)),p.uniform1f(b.u_labelPixelSnapping,g.labelPixelSnapping)}},{key:"renderProgram",value:function(g,m){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),oe(c,"renderProgram",this)([g,m])}},{key:"registerFont",value:function(g){var m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",p=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:g,weight:m,style:p})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(g,m,p){var b=p||this.defaultFontKey;this.atlasManager.ensureGlyphs(g,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var T=0,x=0,y=0,_=U(g),E;try{for(_.s();!(E=_.n()).done;){var S=E.value,k=S.codePointAt(0);if(k!==void 0){var A=this.atlasManager.getGlyph(k,b);A&&(T+=A.advance,x=Math.max(x,A.bearingY),y=Math.max(y,A.atlasHeight-A.bearingY))}}}catch(L){_.e(L)}finally{_.f()}var P=m/this.atlasFontSize;return{width:T*P,height:m,textHeight:(x+y)*P}}},{key:"ensureGlyphsReady",value:function(g,m){var p=m||this.defaultFontKey,b=U(g),T;try{for(b.s();!(T=b.n()).done;){var x=T.value;this.atlasManager.ensureGlyphs(x,p)}}catch(y){b.e(y)}finally{b.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var g=this.normalProgram.gl;this.atlasTexture&&(g.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),oe(c,"kill",this)([])}}])})(Xa);return w(h,"labelMargin",l),w(h,"zoomToLabelSizeRatioFunction",u),new h(r,n,t)}var ks=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function Ls(r,n,t){var e=Xn(r),a=kt(r).map(function(v){return"uniform ".concat(v.type," ").concat(v.name,";")}).join(`
`),i=es(r,t),o=i.code,s=i.multiShape,l=ot(r,n),u=Object.keys(l.specs).map(function(v){return"float v_".concat(v,";")}).join(`
`),d=nt(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),h=d.fetchCode,f=d.varyingAssignments,c=`#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;
`.concat(a,`

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

// Shape attributes (plain globals: this pass is vertex-only)
`).concat(u,`

`).concat(Le,`
`).concat(qe,`
`).concat(e,`
`).concat(o,`
`).concat(Ha,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(h,`
`).concat(f,`
  `).concat(s?`// Multi-shape: the shape id lives in the node-data texture's .w channel:
  g_shapeId = int(readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).w);`:"// Single-shape mode, shape id not needed",`

  // Per-node rotation alignment (0 = viewport, 1 = graph).
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;

  // Effective angle: intrinsic (style-given) plus the camera angle when the label
  // is graph-aligned. The companions place the box at this same angle.
  float effectiveAngle = a_labelAngle - labelRotation * u_cameraAngle;

  // The "over" mode (4) sits on the node center, so it has no edge distance.
  float edgeDist = 0.0;
  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    // Rotate by the effective label angle. Inlined rather than via rotate2D()
    // because the shape SDFs (getShapeGLSLForShapes) already define that helper
    // for multi-shape programs, and redefining it would be a GLSL error.
    float ea_c = cos(effectiveAngle);
    float ea_s = sin(effectiveAngle);
    vec2 rotatedScreenDir = mat2(ea_c, -ea_s, ea_s, ea_c) * screenDir;
    // Screen (Y-down) -> SDF (Y-up).
    vec2 sdfDir = vec2(rotatedScreenDir.x, -rotatedScreenDir.y);
    // Counter-rotate into the shape's local frame for graph-aligned nodes, so the
    // boundary is queried against the shape's actual on-screen orientation.
    float nodeCa = -u_cameraAngle * nodeRotation;
    float nc = cos(nodeCa), ns = sin(nodeCa);
    sdfDir = mat2(nc, -ns, ns, nc) * sdfDir;
    edgeDist = findEdgeDistance(sdfDir, 1.0);
  }
  v_edgeDist = edgeDist;

  // Scatter to this node's texel center in the frame texture.
  float x = mod(a_nodeIndex, u_frameTextureWidth);
  float y = floor(a_nodeIndex / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return c}var Za=(function(){function r(n,t){K(this,r),w(this,"uniformLocations",{});var e=t.shapes,a=t.layers,i=t.shapeGlobalIds;if(e.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=kt(e),this.hasAttributeData=Object.keys(ot(e,a).offsets).length>0,this.vertexShader=jn(n,Ls(e,a,i)),this.fragmentShader=Vn(n,ks),this.program=qn(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(q(this.shapeUniforms.map(function(p){return p.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;this.uniformLocations[u]=n.getUniformLocation(this.program,u)}}catch(p){s.e(p)}finally{s.f()}var d=r.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);var h=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(h.s();!(f=h.n()).done;){var c=te(f.value,2),v=c[0],g=c[1],m=n.getAttribLocation(this.program,v);m>=0&&(n.enableVertexAttribArray(m),n.vertexAttribPointer(m,1,n.FLOAT,!1,d,g))}}catch(p){h.e(p)}finally{h.f()}n.bindVertexArray(null)}return Z(r,[{key:"run",value:function(t,e,a,i,o){if(e!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,e*r.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_minNodeSize,i.minNodeSize*i.sizeRatio),s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(ze),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,ze),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var u=U(this.shapeUniforms),d;try{for(u.s();!(d=u.n()).done;){var h=d.value;Qn(s,this.uniformLocations[h.name],h)}}catch(f){u.e(f)}finally{u.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,e),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])})();w(Za,"FLOATS_PER_POINT",3);function Cs(r,n,t,e,a){var i,o=e.label,s=o===void 0?{}:o,l=e.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var u={},d=[],h;l.forEach(function(E,S){var k=jo(E);S===0&&(h=k),u[E.name]=S,d[S]=jt(k)});var f=q(e.layers),c=Gr({shapes:l,layers:f,shapeGlobalIds:l.length>1?d:void 0,antialias:a}),v=Rs(r,null,t,{label:s}),g=ms(r,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return _.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?d:void 0}),m=xs(r,n,t,{label:s}),p=e.labelAttachments&&Object.keys(e.labelAttachments).length>0?ls(r,null,t,{label:s}):null,b=new Za(r,{shapes:l,layers:f,shapeGlobalIds:l.length>1?d:void 0}),T=rn(l,f),x=be(T),y=(i=(function(E){function S(k,A,P){var L;K(this,S),L=se(this,S,[k,A,P]),w(L,"layerLifecycles",new Map),w(L,"layersNeedingRegeneration",new Set),w(L,"attrDescriptors",[]),L._pickingBuffer=A;var F=y.layerTextures.get(k);F||(F=new en(k,x),y.layerTextures.set(k,F)),L.layerAttributeTexture=F;var R=y.textureRefCounts.get(k)||0;y.textureRefCounts.set(k,R+1),L.packedAttributeData=new Float32Array(x.floatsPerItem),f.forEach(function(M,D){if(M.lifecycle){var G={gl:k,renderer:{refresh:function(){return P.refresh()}},getUniformLocation:function(B){return k.getUniformLocation(L.normalProgram.program,B)},requestShaderRegeneration:function(){L.layersNeedingRegeneration.add(D)},requestRefresh:function(){P.refresh()}},N=M.lifecycle(G);L.layerLifecycles.set(D,N)}}),L.layerLifecycles.forEach(function(M){var D;(D=M.init)===null||D===void 0||D.call(M)});var C=new Map;return L.layerLifecycles.forEach(function(M,D){M.getAttributeData&&C.set(D,M)}),L.attrDescriptors=tn(T,x,C),L}return le(S,E),Z(S,[{key:"getDefinition",value:function(){var A=WebGL2RenderingContext,P=A.FLOAT,L=A.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c.vertexShader,FRAGMENT_SHADER_SOURCE:c.fragmentShader,METHOD:L,UNIFORMS:c.uniforms,ATTRIBUTES:c.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:P}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var A=this;if(this.layersNeedingRegeneration.size!==0){f=f.map(function(D,G){if(A.layersNeedingRegeneration.has(G)){var N=A.layerLifecycles.get(G);if(N!=null&&N.regenerate){var z=N.regenerate();return W(W({},z),{},{lifecycle:D.lifecycle})}}return D}),this.layersNeedingRegeneration.clear(),c=Gr({shapes:l,layers:f,shapeGlobalIds:l.length>1?d:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var P=this.normalProgram.gl,L=this.normalProgram,F=L.program,R=L.buffer,C=L.vertexShader,M=L.fragmentShader;P.deleteProgram(F),P.deleteBuffer(R),P.deleteShader(C),P.deleteShader(M),this.normalProgram=this.getProgramInfo("normal",P,c.vertexShader,c.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(A,P,L,F){var R=P*this.STRIDE;if(L.visibility==="hidden"){for(var C=R+this.STRIDE;R<C;R++)this.floats[R]=0;this.floats[P*this.STRIDE]=Va;return}this.processVisibleItem(Xt(A),R,L,F)}},{key:"processVisibleItem",value:function(A,P,L,F){var R,C=this.floats,M=this.ints;if(C[P++]=F,M[P++]=A,C[P++]=(R=L.opacity)!==null&&R!==void 0?R:1,x.floatsPerItem!==0){var D=this.packedAttributeData;nn(this.attrDescriptors,L,D,L.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(F,D)}}},{key:"setUniforms",value:function(A,P){var L=this,F=P.gl,R=P.uniformLocations;R.u_matrix&&F.uniformMatrix3fv(R.u_matrix,!1,A.matrix),R.u_sizeRatio&&F.uniform1f(R.u_sizeRatio,A.sizeRatio),R.u_correctionRatio&&F.uniform1f(R.u_correctionRatio,A.correctionRatio),R.u_pickingPadding&&F.uniform1f(R.u_pickingPadding,A.nodePickingPadding),R.u_cameraAngle&&F.uniform1f(R.u_cameraAngle,A.cameraAngle),R.u_nodeDataTexture&&F.uniform1i(R.u_nodeDataTexture,A.nodeDataTextureUnit),R.u_nodeDataTextureWidth&&F.uniform1i(R.u_nodeDataTextureWidth,A.nodeDataTextureWidth),R.u_minNodeSize&&F.uniform1f(R.u_minNodeSize,A.minNodeSize*A.sizeRatio),R.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(ze),F.uniform1i(R.u_layerAttributeTexture,ze)),R.u_layerAttributeTextureWidth&&F.uniform1i(R.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),R.u_layerAttributeTexelsPerNode&&F.uniform1i(R.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(C){C.uniforms.forEach(function(M){L.setTypedUniform(M,P)})}),f.forEach(function(C){C.uniforms.forEach(function(M){L.setTypedUniform(M,P)})})}},{key:"render",value:function(A,P,L){this.maybeRegenerateShaders(),oe(S,"render",this)([A,P,L])}},{key:"renderProgram",value:function(A,P){var L=P.gl,F=P.program;L.useProgram(F),P===this.normalProgram&&this.layerLifecycles.forEach(function(R){var C;(C=R.beforeRender)===null||C===void 0||C.call(R)}),oe(S,"renderProgram",this)([A,P])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(L){var F;(F=L.kill)===null||F===void 0||F.call(L)}),this.layerLifecycles.clear();var A=this.normalProgram.gl,P=(y.textureRefCounts.get(A)||1)-1;P<=0?(this.layerAttributeTexture.kill(),y.layerTextures.delete(A),y.textureRefCounts.delete(A)):y.textureRefCounts.set(A,P),oe(S,"kill",this)([])}}])})(Xe),w(i,"layerTextures",new WeakMap),w(i,"textureRefCounts",new WeakMap),i),_=new y(r,null,t);return{nodeProgram:_,labelProgram:v,backdropProgram:g,labelBackgroundProgram:m,attachmentProgram:p,framePass:b,shapeSlug:h,shapeNameToIndex:l.length>1?u:void 0,shapeGlobalIds:l.length>1?d:void 0}}function _t(r,n,t){return r.apply(n,t)}var Me=6;function Lt(r){var n=r.offsets,t=r.specs,e=r.floatsPerItem,a=Object.keys(n);if(a.length===0||e===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=a.map(function(c){var v=t[c].size===1?"float":"vec".concat(t[c].size);return"".concat(v," v_").concat(c,";")}),l=s.map(function(c){return"out ".concat(c)}).join(`
`),u=s.map(function(c){return"in ".concat(c)}).join(`
`),d=nt(r,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),h=d.fetchCode,f=d.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:u,fetchCode:h,varyingAssignments:f}}function Ps(r){return`
float findSourceClampT_`.concat(r,`(vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  float lo = 0.0, hi = 0.5;
  float nodeExtent = sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // Counter-rotate the query point so viewport-aligned nodes (rotateAlign=0) are
  // clamped against their on-screen orientation; graph-aligned nodes skip it.
  float ca = u_cameraAngle * (1.0 - sourceRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(r,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - source) / nodeExtent);
    float sdf = querySDF(sourceShapeId, localPos, effectiveSize);
    if (sdf < 0.0) lo = mid;
    else hi = mid;
  }

  float pathLen = path_`).concat(r,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 + marginT;
}
`)}function Gs(r){return`
float findTargetClampT_`.concat(r,`(vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  float lo = 0.5, hi = 1.0;
  float nodeExtent = targetSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // See findSourceClampT_ for the rotation rationale.
  float ca = u_cameraAngle * (1.0 - targetRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(r,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - target) / nodeExtent);
    float sdf = querySDF(targetShapeId, localPos, effectiveSize);
    if (sdf < 0.0) hi = mid;
    else lo = mid;
  }

  float pathLen = path_`).concat(r,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 - marginT;
}
`)}function Qa(r){return`
// Auto-generated numerical tangent (from position via finite differences)
vec2 path_`.concat(r,`_tangent(float t, vec2 source, vec2 target) {
  float epsilon = 0.001;
  float t1 = max(0.0, t - epsilon);
  float t2 = min(1.0, t + epsilon);
  vec2 p1 = path_`).concat(r,`_position(t1, source, target);
  vec2 p2 = path_`).concat(r,`_position(t2, source, target);
  return normalize(p2 - p1);
}

// Auto-generated normal (perpendicular to tangent)
vec2 path_`).concat(r,`_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_`).concat(r,`_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`)}function Ns(r){return`
// Auto-generated path length (samples position 16 times)
float path_`.concat(r,`_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_`).concat(r,`_position(0.0, source, target);
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 curr = path_`).concat(r,`_position(t, source, target);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}
`)}function Fs(r){return`
// Auto-generated closest_t (coarse sample + ternary search)
float path_`.concat(r,`_closest_t(vec2 p, vec2 source, vec2 target) {
  // Coarse search: find best among 10 samples
  float bestT = 0.0;
  float bestDist = 1e10;
  for (int i = 0; i <= 10; i++) {
    float t = float(i) / 10.0;
    vec2 pos = path_`).concat(r,`_position(t, source, target);
    float d = length(p - pos);
    if (d < bestDist) {
      bestDist = d;
      bestT = t;
    }
  }

  // Refine with ternary search
  float lo = max(0.0, bestT - 0.1);
  float hi = min(1.0, bestT + 0.1);
  for (int i = 0; i < 10; i++) {
    float mid1 = lo + (hi - lo) / 3.0;
    float mid2 = hi - (hi - lo) / 3.0;
    float d1 = length(p - path_`).concat(r,`_position(mid1, source, target));
    float d2 = length(p - path_`).concat(r,`_position(mid2, source, target));
    if (d1 < d2) {
      hi = mid2;
    } else {
      lo = mid1;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function Is(r){return`
// Auto-generated signed distance (via closest_t + normal)
float path_`.concat(r,`_distance(vec2 p, vec2 source, vec2 target) {
  float closestT = path_`).concat(r,`_closest_t(p, source, target);
  vec2 closest = path_`).concat(r,`_position(closestT, source, target);
  vec2 diff = p - closest;
  float dist = length(diff);
  if (dist < 0.0001) return 0.0;

  // Get normal at closest point
  vec2 normal = path_`).concat(r,`_normal(closestT, source, target);
  return dist * sign(dot(diff, normal));
}
`)}function zs(r){return`
// Auto-generated t_at_distance (binary search)
float path_`.concat(r,`_t_at_distance(float targetDist, vec2 source, vec2 target) {
  if (targetDist <= 0.0) return 0.0;

  float totalLen = path_`).concat(r,`_length(source, target);
  if (targetDist >= totalLen) return 1.0;

  // Binary search for t
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;

    // Compute arc length from 0 to mid
    float arcLen = 0.0;
    vec2 prev = path_`).concat(r,`_position(0.0, source, target);
    for (int j = 1; j <= 8; j++) {
      float t = mid * float(j) / 8.0;
      vec2 curr = path_`).concat(r,`_position(t, source, target);
      arcLen += length(curr - prev);
      prev = curr;
    }

    if (arcLen < targetDist) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function It(r,n){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return t.test(r)}function Ja(r,n){var t=[];return It(n,"path_".concat(r,"_length"))||t.push(Ns(r)),It(n,"path_".concat(r,"_closest_t"))||t.push(Fs(r)),It(n,"path_".concat(r,"_distance"))||t.push(Is(r)),It(n,"path_".concat(r,"_t_at_distance"))||t.push(zs(r)),t.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`)):""}function ei(r){var n,t,e,a=r.paths,i=r.layers,o=(n=r.extremities)!==null&&n!==void 0?n:[];if(a.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(t=r.defaultHead)!==null&&t!==void 0?t:"none",l=(e=r.defaultTail)!==null&&e!==void 0?e:"none";return{paths:a,extremities:o,layers:i,path:a[0],layer:i[0],defaultHead:s,defaultTail:l}}var ti=WebGL2RenderingContext,Tt=ti.FLOAT,Ir=ti.UNSIGNED_BYTE;function Ms(r,n,t){var e=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),a=new Set(e);return r.forEach(function(i){return i.uniforms.forEach(function(o){return a.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return a.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return a.add(o.name)})}),Array.from(a)}function tr(r){var n=new Set,t=[],e=U(r),a;try{for(e.s();!(a=e.n()).done;){var i=a.value;n.has(i.name)||(n.add(i.name),t.push("// Path: ".concat(i.name)),t.push(i.glsl),t.push(Qa(i.name)),t.push(Ja(i.name,i.glsl)))}}catch(o){e.e(o)}finally{e.f()}return t.join(`

`)}function Us(r){var n=[],t=U(r),e;try{for(t.s();!(e=t.n()).done;){var a=e.value;n.push("// Extremity: ".concat(a.name)),n.push(a.glsl)}}catch(i){t.e(i)}finally{t.f()}return n.join(`

`)}var Ws=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function Os(r,n){var t=n.queryName,e=n.pathFunc,a=n.returnType,i=n.params,o=n.args;if(r.length===1)return"".concat(a," ").concat(t,"(int pathId, ").concat(i,`) {
  return path_`).concat(r[0].name,"_").concat(e,"(").concat(o,`);
}`);var s=r.map(function(l,u){return"    case ".concat(u,": return path_").concat(l.name,"_").concat(e,"(").concat(o,");")}).join(`
`);return"".concat(a," ").concat(t,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(r[0].name,"_").concat(e,"(").concat(o,`);
  }
}`)}function nr(r){return Ws.map(function(n){return Os(r,n)}).join(`

`)}function Bs(r){if(r.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(r[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=r.map(function(t,e){return"    case ".concat(e,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(r[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function $s(r){var n=[],t=U(r),e;try{for(t.s();!(e=t.n()).done;){var a=e.value;n.push(Ps(a.name)),n.push(Gs(a.name))}}catch(s){t.e(s)}finally{t.f()}if(r.length===1)n.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(r[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(r[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var i=r.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),o=r.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);n.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(i,`
    default: return findSourceClampT_`).concat(r[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(o,`
    default: return findTargetClampT_`).concat(r[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return n.join(`

`)}function Hs(r,n,t,e,a){var i=be([].concat(q(r),q(t))),o=Lt(i),s=ot(e,a),l=Object.keys(s.offsets),u=function(E){var S=s.specs[E].size;return S===1?"float":"vec".concat(S)},d=l.map(function(_){return"".concat(u(_)," v_source_").concat(_,`;
`).concat(u(_)," v_target_").concat(_,";")}).join(`
`),h=nt(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=nt(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),c=l.map(function(_){return"".concat(u(_)," g_").concat(_,";")}).join(`
`),v=l.map(function(_){return"  g_".concat(_," = v_source_").concat(_,";")}).join(`
`),g=l.map(function(_){return"  g_".concat(_," = v_target_").concat(_,";")}).join(`
`),m=new Set,p=[],b=function(E){m.has(E.name)||(m.add(E.name),p.push("uniform ".concat(E.type," ").concat(E.name,";")))};r.forEach(function(_){return _.uniforms.forEach(b)}),n.forEach(function(_){return _.uniforms.forEach(b)});var T=n.map(function(_){return ae(_.widthFactor)}).join(", "),x=_t(Math.max,Math,q(r.map(function(_){return _.minBodyLengthRatio||0}))),y=`#version 300 es

// Node and edge data textures
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;

// Edge attribute texture (for path-specific attributes like curvature)
`.concat(o.uniformDeclarations,`

// Node attribute texture (for node shape attributes)
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

// Render params needed for clamping
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;

// Edge-frame texture dimensions, for scattering each point to its texel
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;

// Custom path/extremity uniforms
`).concat(p.join(`
`),`

// Path attribute varyings — assigned so path functions can read them as globals
`).concat(o.vertexVaryingDeclarations,`

// Node size varyings — read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(d,`
`).concat(c,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(T,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Le,`
`).concat(qe,`

// Shape SDFs for node boundary clamping
`).concat(Vo(),`
`).concat(qo(new Set(l)),`

// Path functions
`).concat(tr(r),`
`).concat(nr(r),`
`).concat($s(r),`

void main() {
  // One point per edge-data row; the row index is the edge-frame texel target.
  int edgeIdx = gl_VertexID;
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes and assign to path-function globals
`).concat(o.fetchCode,`
`).concat(o.varyingAssignments,`

  // Fetch node shape attributes for both endpoints
`).concat(h.fetchCode,`
`).concat(h.varyingAssignments,`
`).concat(f.fetchCode,`
`).concat(f.varyingAssignments,`

  // Fetch node geometry (texel 0) and rotation flags (texel 1).
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
  float a_sourceSize = srcNodeData.z;
  float a_targetSize = tgtNodeData.z;
  float a_sourceShapeId = srcNodeData.w;
  float a_targetShapeId = tgtNodeData.w;
  // Per-node rotation alignment (0 = viewport, 1 = graph), for boundary clamping.
  float a_sourceRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx).r;
  float a_targetRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx).r;

  v_sourceNodeSize = a_sourceSize;
  v_targetNodeSize = a_targetSize;

  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(ae(x),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(v,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(g,`
  float tEnd = queryFindTargetClampT(pathId, a_source, a_target, a_targetSize, int(a_targetShapeId), a_targetRotateAlign, 0.0);

  // straightenFactor (frame .z) is consumed only by the body, which runs to the
  // node center when an extremity is absent. Derive the straightening math from
  // these gated clamps — not the ungated boundary ones above — so it matches the
  // geometry it drives. The ungated tStart/tEnd remain what labels read.
  float bodyTStart = tailLengthRatio > 0.0 ? tStart : 0.0;
  float bodyTEnd = headLengthRatio > 0.0 ? tEnd : 1.0;

  // Path length and zone boundaries (needed for straightening check)
  float pathLength = queryPathLength(pathId, a_source, a_target);
  float visibleLength = pathLength * (bodyTEnd - bodyTStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  float tTailEnd = bodyTStart + tailLengthT;
  float tHeadStart = bodyTEnd - headLengthT;
  if (tTailEnd > tHeadStart) {
    float mid = (bodyTStart + bodyTEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Straighten factor: blend toward straight line when path twists in extremity zones
  float straightenFactor = 0.0;
  {
    float maxDeviation = 0.0;
    if (tailLengthT > 0.0001) {
      vec2 tailTang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
      vec2 tailChord = queryPathPosition(pathId, bodyTStart, a_source, a_target)
                     - queryPathPosition(pathId, tTailEnd, a_source, a_target);
      float tailChordLen = length(tailChord);
      if (tailChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(-tailTang, tailChord / tailChordLen));
      }
    }
    if (headLengthT > 0.0001) {
      vec2 headTang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
      vec2 headChord = queryPathPosition(pathId, bodyTEnd, a_source, a_target)
                     - queryPathPosition(pathId, tHeadStart, a_source, a_target);
      float headChordLen = length(headChord);
      if (headChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(headTang, headChord / headChordLen));
      }
    }
    straightenFactor = smoothstep(0.035, 0.5, maxDeviation);
  }

  // When straightening, blend the ungated tStart/tEnd (the label-facing clamps)
  // toward straight-line clamp positions.
  if (straightenFactor > 0.001) {
    if (tailLengthRatio > 0.0) {
`).concat(v,`
      float srcExtent = a_sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
      float srcEffective = 1.0 - u_correctionRatio / srcExtent;
      float srcCa = u_cameraAngle * (1.0 - a_sourceRotateAlign);
      mat2 srcRot = mat2(cos(srcCa), -sin(srcCa), sin(srcCa), cos(srcCa));
      float lo = 0.0, hi = 0.5;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = srcRot * ((pos - a_source) / srcExtent);
        float sdf = querySDF(int(a_sourceShapeId), localPos, srcEffective);
        if (sdf < 0.0) lo = mid; else hi = mid;
      }
      tStart = mix(tStart, (lo + hi) * 0.5, straightenFactor);
    }
    if (headLengthRatio > 0.0) {
`).concat(g,`
      float tgtExtent = a_targetSize * u_correctionRatio / u_sizeRatio * 2.0;
      float tgtEffective = 1.0 - u_correctionRatio / tgtExtent;
      float tgtCa = u_cameraAngle * (1.0 - a_targetRotateAlign);
      mat2 tgtRot = mat2(cos(tgtCa), -sin(tgtCa), sin(tgtCa), cos(tgtCa));
      float lo = 0.5, hi = 1.0;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = tgtRot * ((pos - a_target) / tgtExtent);
        float sdf = querySDF(int(a_targetShapeId), localPos, tgtEffective);
        if (sdf < 0.0) hi = mid; else lo = mid;
      }
      tEnd = mix(tEnd, (lo + hi) * 0.5, straightenFactor);
    }
  }

  v_clamp = vec4(tStart, tEnd, straightenFactor, pathLength);

  // Scatter this point to its edge's texel center in the frame texture.
  float x = mod(float(edgeIdx), u_frameTextureWidth);
  float y = floor(float(edgeIdx) / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return y}var zt=0,zr=1,Mt=2;function js(r,n,t){var e=[];t&&(e.push([zt,0,-1],[zt,0,1]),e.push([zt,1,-1],[zt,1,1]));for(var a=0;a<=r;a++){var i=a/r;e.push([zr,i,-1],[zr,i,1])}return n&&(e.push([Mt,0,-1],[Mt,0,1]),e.push([Mt,1,-1],[Mt,1,1])),{data:e,attributes:[{name:"a_zone",size:1,type:Tt},{name:"a_zoneT",size:1,type:Tt},{name:"a_side",size:1,type:Tt}],verticesPerEdge:e.length}}function Vs(r,n,t,e){var a=be([].concat(q(r),q(t))),i=Lt(a),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],u=function(p){!o.has(p.name)&&!s.has(p.name)&&(s.add(p.name),l.push("uniform ".concat(p.type," ").concat(p.name,";")))};r.forEach(function(m){return m.uniforms.forEach(u)}),n.forEach(function(m){return m.uniforms.forEach(u)}),t.forEach(function(m){return m.uniforms.forEach(u)});var d=e.map(function(m){var p=m.size===1?"float":"vec".concat(m.size);return"in ".concat(p," ").concat(m.name,";")}).join(`
`),h=n.map(function(m){return ae(m.widthFactor)}).join(", "),f=_t(Math.max,Math,q(r.map(function(m){return m.minBodyLengthRatio||0}))),c=t.some(function(m){return m.needsNodeColors}),v=r.some(function(m){return m.needsNodeSize}),g=`#version 300 es

// Constant attributes (per vertex)
`.concat(d,`

// Per-edge attributes
// Edge data (source/target indices, thickness, extremity ratios, path/extremity IDs)
// is fetched from edge data texture via edge index
in float a_edgeIndex;   // Index into edge data texture
in vec4 a_color;        // Edge color
in vec4 a_id;           // Edge ID for picking
in float a_opacity;     // Edge opacity

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_zoomRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture;
uniform int u_edgeFrameTextureWidth;

// Edge path attribute texture uniforms
`).concat(i.uniformDeclarations,`

// Custom uniforms
`).concat(l.join(`
`),`

// Standard varyings
out vec4 v_color;
out float v_opacity;
out vec4 v_id;
out float v_thickness;       // Edge body thickness (in consistent units)
out float v_t;
out float v_tStart;
out float v_tEnd;
out float v_side;
out float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
out vec2 v_source;
out vec2 v_target;
out float v_edgeLength;
`).concat(v?`
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(c?`
out vec4 v_sourceColor;
out vec4 v_targetColor;`:"",`
// Zone varyings
out float v_zone;            // 0=tail, 1=body, 2=head
out float v_zoneT;           // Position within zone [0,1]
out float v_headLengthRatio; // Head length as ratio of thickness
out float v_tailLengthRatio; // Tail length as ratio of thickness
out float v_headWidthRatio;  // Head width factor
out float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat out int v_pathId;
flat out int v_headId;
flat out int v_tailId;

// Path/layer attribute varyings (fetched from edge attribute texture)
`).concat(i.vertexVaryingDeclarations,`

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(h,`);

// All path functions
`).concat(tr(r),`

// Path selector functions
`).concat(nr(r),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(Le,`
`).concat(c?Jo:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(it,`

void main() {
  // Fetch edge data from edge texture (2 texels per edge)
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, (headId << 4) | tailId
  int edgeIdx = int(a_edgeIndex);

  // Hidden edges are flagged with a negative row by EdgeProgram.process(). Push
  // the whole primitive outside the clip volume: every vertex lands at the same
  // out-of-range position, so it is fully clipped and rasterizes nothing —
  // neither to the frame buffer nor to the picking buffer.
  if (edgeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    return;
  }

  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  // edgeData0.w is now reserved (curvature moved to path attribute texture)
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes from edge attribute texture
`).concat(i.fetchCode,`

  // Assign path/layer attribute varyings
`).concat(i.varyingAssignments,`

  // Fetch source and target node geometry (texel 0 of the two-texel node stride)
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
`).concat(v?`
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;`:"",`
`).concat(c?`
  v_sourceColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  v_targetColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);`:"",`

  // Convert thickness to WebGL units
  float minThickness = u_minEdgeThickness;
  float pixelsThickness = max(a_thickness, minThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Extremity parameters from ID lookups (shared pool)
  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(ae(f),`;

  // Per-edge values from the frame-pass texture (read by edge index).
  // tStart/tEnd are the ungated boundary clamps: re-apply the body's extremity
  // gating here (no extremity → body runs to the node center, 0/1).
  vec4 frameClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  float tStart           = a_tailLengthRatio > 0.0 ? frameClamp.x : 0.0;
  float tEnd             = a_headLengthRatio > 0.0 ? frameClamp.y : 1.0;
  float straightenFactor = frameClamp.z;
  float pathLength       = frameClamp.w;

  // Anti-aliasing width (~1 pixel, normalized by thickness)
  float antialiasingWidth = u_correctionRatio / webGLThickness;

  float visibleLength = pathLength * (tEnd - tStart);

  // Compute extremity lengths in world units
  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  // Handle short edges: scale down extremities if needed
  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  // Convert lengths to t-values
  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  // Zone boundaries in t-space
  float tTailEnd = tStart + tailLengthT;
  float tHeadStart = tEnd - headLengthT;

  // Ensure body has non-negative length
  if (tTailEnd > tHeadStart) {
    float mid = (tStart + tEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Convert to webGL units for geometry expansion
  float aaWidthWebGL = antialiasingWidth * webGLThickness;

  // Extra geometry width for picking padding (0 in visual mode)
  #ifdef PICKING_MODE
    float pickingPaddingWebGL = u_pickingPadding * u_correctionRatio;
  #else
    float pickingPaddingWebGL = 0.0;
  #endif

  // Straight-line direction and normal (for blending when straightenFactor > 0)
  vec2 straightDir = length(a_target - a_source) > 0.0001
    ? normalize(a_target - a_source) : vec2(1.0, 0.0);
  vec2 straightNormal = vec2(-straightDir.y, straightDir.x);

  // Zone-based vertex processing using path selectors
  vec2 position;
  vec2 normal;
  float t;
  float zone = a_zone;
  float zoneT = a_zoneT;
  float side = a_side;

  // Scaled extremity width factors (geometry must be at least as wide as body)
  float scaledTailWidth = max(tailWidthFactor * extremityScale, 1.0);
  float scaledHeadWidth = max(headWidthFactor * extremityScale, 1.0);

  if (zone < 0.5) {
    // TAIL ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tStart, a_source, a_target),
                         queryPathPosition(pathId, tTailEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tStart, tTailEnd, zoneT);

  } else if (zone < 1.5) {
    // BODY ZONE: follows path curvature with width = 1.0
    t = mix(tTailEnd, tHeadStart, zoneT);
    normal = queryPathNormal(pathId, t, a_source, a_target);
    float halfWidth = webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = queryPathPosition(pathId, t, a_source, a_target) + normal * side * halfWidth;

  } else {
    // HEAD ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tHeadStart, a_source, a_target),
                         queryPathPosition(pathId, tEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tHeadStart, tEnd, zoneT);
  }

  // Blend toward straight line based on path twist in extremity zones
  if (straightenFactor > 0.001) {
    float zoneWidth = zone < 0.5 ? webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      zone < 1.5 ? webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    vec2 straightPos = mix(a_source, a_target, t) + straightNormal * side * zoneWidth;
    position = mix(position, straightPos, straightenFactor);
  }

  gl_Position = vec4((u_matrix * vec3(position, 1.0)).xy, 0.0, 1.0);

  // Pass varyings to fragment shader
  v_color = a_color;
  v_color.a *= bias;
  v_opacity = a_opacity;
  v_id = a_id;
  v_thickness = webGLThickness;
  v_t = t;
  v_tStart = tStart;
  v_tEnd = tEnd;
  v_side = side;
  v_antialiasingWidth = antialiasingWidth;
  v_source = a_source;
  v_target = a_target;
  v_edgeLength = pathLength;

  // Zone varyings
  v_zone = zone;
  v_zoneT = zoneT;
  v_headLengthRatio = headLengthRatio * extremityScale;
  v_tailLengthRatio = tailLengthRatio * extremityScale;
  // Scale extremity width proportionally with length when crushed
  v_headWidthRatio = headWidthFactor * extremityScale;
  v_tailWidthRatio = tailWidthFactor * extremityScale;

  // Multi-path varyings
  v_pathId = pathId;
  v_headId = headId;
  v_tailId = tailId;
}
`);return g}function qs(r,n,t,e){var a=be([].concat(q(r),q(t))),i=Lt(a),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],u=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};r.forEach(function(p){return p.uniforms.forEach(u)}),n.forEach(function(p){return p.uniforms.forEach(u)}),t.forEach(function(p){return p.uniforms.forEach(u)});var d=n.map(function(p){var b;return ae((b=p.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),h=function(b){var T,x;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):ae((T=(x=n[0])===null||x===void 0?void 0:x.baseRatio)!==null&&T!==void 0?T:.5)},f=n.some(function(p){return Fe(p.length)?!0:p.length>0}),c=t.some(function(p){return p.needsNodeColors}),v=r.some(function(p){return p.needsNodeSize}),g=t.map(function(p,b){return"  // Layer ".concat(b+1,": ").concat(p.name,`
  color = blendOver(color, layer_`).concat(p.name,"(context));")}).join(`

`),m=`#version 300 es
precision highp float;

// Standard varyings
in vec4 v_color;
in float v_opacity;
in vec4 v_id;
in float v_thickness;       // Edge body thickness
in float v_t;
in float v_tStart;
in float v_tEnd;
in float v_side;
in float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
in vec2 v_source;
in vec2 v_target;
in float v_edgeLength;
`.concat(v?`
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(c?`
in vec4 v_sourceColor;
in vec4 v_targetColor;`:"",`
// Zone varyings
in float v_zone;            // 0=tail, 1=body, 2=head
in float v_zoneT;           // Position within zone [0,1]
in float v_headLengthRatio; // Head length as ratio of thickness (scaled for short edges)
in float v_tailLengthRatio; // Tail length as ratio of thickness (scaled for short edges)
in float v_headWidthRatio;  // Head width factor
in float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat in int v_pathId;
flat in int v_headId;
flat in int v_tailId;

// Path/layer attribute varyings (from vertex shader texture fetch)
`).concat(i.fragmentVaryingDeclarations,`

// Standard uniforms (needed by some path types)
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Custom uniforms
`).concat(l.join(`
`),`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

`).concat(n.length>1?`// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(n.length,"] = float[](").concat(d,");"):"",`

// EdgeContext struct
struct EdgeContext {
  float t;                   // Position along path [0, 1]
  float sdf;                 // Signed distance from centerline
  vec2 position;             // World position
  vec2 tangent;              // Path tangent
  vec2 normal;               // Path normal
  float thickness;           // Edge thickness
  float aaWidth;             // Anti-aliasing width
  float edgeLength;          // Total path length
  float tStart;              // Clamped start t
  float tEnd;                // Clamped end t
  float distanceFromSource;  // Arc distance from source
  float distanceToTarget;    // Arc distance to target
};

EdgeContext context;

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// All path functions
`).concat(tr(r),`

// Path selector functions
`).concat(nr(r),`

// All extremity functions
`).concat(Us(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(Bs(n),`

// Layer functions
`).concat(t.map(function(p){return p.glsl}).join(`

`),`

// Helper: Compute arc length using path selector
float computeArcLengthMulti(int pathId, float t0, float t1, vec2 source, vec2 target, int samples) {
  float arcLen = 0.0;
  vec2 prev = queryPathPosition(pathId, t0, source, target);
  for (int i = 1; i <= samples; i++) {
    float t = t0 + (t1 - t0) * float(i) / float(samples);
    vec2 curr = queryPathPosition(pathId, t, source, target);
    arcLen += length(curr - prev);
    prev = curr;
  }
  return arcLen;
}

void main() {
  // Compute normalized t within visible edge (0 = start, 1 = end)
  float tNorm = (v_t - v_tStart) / max(v_tEnd - v_tStart, 0.0001);

  // Edge body half-thickness
  float halfThickness = v_thickness * 0.5;

  // Convert normalized AA width to webGL units (~1 pixel)
  float aaWidthWebGL = v_antialiasingWidth * v_thickness;

  // Distance from centerline based on v_side interpolation
  float zoneWidthFactor = v_zone < 0.5 ? v_tailWidthRatio :
                          v_zone < 1.5 ? 1.0 :
                          v_headWidthRatio;
  // In PICKING_MODE, inflate halfGeometryWidth to match the inflated vertex geometry
  #ifdef PICKING_MODE
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL + u_pickingPadding * aaWidthWebGL;
  #else
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL;
  #endif
  float distFromCenter = abs(v_side) * halfGeometryWidth;

  // Populate EdgeContext (for layer functions)
  context.t = tNorm;
  context.sdf = distFromCenter - halfThickness;
  context.position = queryPathPosition(v_pathId, v_t, v_source, v_target);
  context.tangent = queryPathTangent(v_pathId, v_t, v_source, v_target);
  context.normal = vec2(-context.tangent.y, context.tangent.x);
  context.thickness = v_thickness;
  context.aaWidth = aaWidthWebGL;
  context.edgeLength = v_edgeLength;
  context.tStart = v_tStart;
  context.tEnd = v_tEnd;

  // Compute arc distances
  float visibleLength = v_edgeLength * (v_tEnd - v_tStart);
  float pathT = v_t;
  float pathTNorm = tNorm;
`).concat(r.every(function(p){return p.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:r.every(function(p){return!p.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(r.filter(function(p){return p.linearParameterization}).map(function(p){return"v_pathId == ".concat(r.indexOf(p))}).join(" || "),`) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`),`

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(f?`  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(h("v_headId"),`;
  float tailBaseRatio = `).concat(h("v_tailId"),`;

  if (v_zone < 0.5) {
    // TAIL ZONE: v_zoneT goes 0 (tip) to 1 (base)
    vec2 uv = vec2((1.0 - v_zoneT) * v_tailLengthRatio, v_side * v_tailWidthRatio * 0.5);
    float tailSDF = queryExtremitySDF(v_tailId, uv, v_tailLengthRatio, v_tailWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT > 1 - baseRatio)
    if (v_zoneT > 1.0 - tailBaseRatio) {
      finalSDF = min(tailSDF, bodySDF);
    } else {
      finalSDF = tailSDF;
    }
  } else if (v_zone < 1.5) {
    // BODY ZONE: distance from centerline
    finalSDF = bodySDF;
  } else {
    // HEAD ZONE: v_zoneT goes 0 (base) to 1 (tip)
    vec2 uv = vec2(v_zoneT * v_headLengthRatio, v_side * v_headWidthRatio * 0.5);
    float headSDF = queryExtremitySDF(v_headId, uv, v_headLengthRatio, v_headWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT < baseRatio)
    if (v_zoneT < headBaseRatio) {
      finalSDF = min(headSDF, bodySDF);
    } else {
      finalSDF = headSDF;
    }
  }`):`  // No extremity draws tail/head geometry, so every vertex is body zone.
  finalSDF = bodySDF;`,`

  #ifdef PICKING_MODE
    // Picking pass: output edge ID for pixels within the picking area
    if (finalSDF > u_pickingPadding * aaWidthWebGL) discard;
    fragColor = v_id;
  #else
`).concat(e?`    // Visual pass: anti-aliased edge with layers, edge opacity applied once
    float alpha = smoothstep(aaWidthWebGL, -aaWidthWebGL, finalSDF) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) edge with layers, edge opacity applied once
    float alpha = (finalSDF < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    if (alpha < 0.01) discard;

    // Apply layers sequentially with "over" compositing
    vec4 color = vec4(0.0);

`).concat(g,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return m}function Xs(r,n,t){var e=Fe(n.length)?!0:n.length>0,a=Fe(t.length)?!0:t.length>0;if(r.generateConstantData){var i=r.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return js(r.segments,e,a)}function Mr(r){var n,t=ei(r),e=t.paths,a=t.extremities,i=t.layers,o=(n=r.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,u=new Map,d=U(e),h;try{for(d.s();!(h=d.n()).done;){var f=h.value,c=U(a),v;try{for(c.s();!(v=c.n()).done;){var g=v.value,m=U(a),p;try{for(m.s();!(p=m.n()).done;){var b=p.value,T="".concat(f.name,":").concat(g.name,":").concat(b.name),x=Xs(f,g,b);s.set(T,x.verticesPerEdge),l.set(T,x.data);var y=U(x.attributes),_;try{for(y.s();!(_=y.n()).done;){var E=_.value;u.has(E.name)||u.set(E.name,E)}}catch(V){y.e(V)}finally{y.f()}}}catch(V){m.e(V)}finally{m.f()}}}catch(V){c.e(V)}finally{c.f()}}}catch(V){d.e(V)}finally{d.f()}var S=Array.from(u.values()),k={};S.forEach(function(V,Y){k[V.name]=Y});var A=0,P="",L=U(s),F;try{for(L.s();!(F=L.n()).done;){var R=te(F.value,2),C=R[0],M=R[1];M>A&&(A=M,P=C)}}catch(V){L.e(V)}finally{L.f()}var D=l.get(P)||[],G=P.split(":"),N=te(G,1),z=N[0],B=e.find(function(V){return V.name===z}),$=[];B!=null&&B.generateConstantData?$=B.generateConstantData().attributes:$=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var Q=D.map(function(V){var Y=new Array(S.length).fill(0);return $.forEach(function(ue,re){var ce=k[ue.name];ce!==void 0&&re<V.length&&(Y[ce]=V[re])}),Y});return{vertexShader:Vs(e,a,i,S),fragmentShader:qs(e,a,i,o),uniforms:Ms(e,a,i),attributes:Ys(),verticesPerEdge:A,constantData:Q,constantAttributes:S,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Ys(r,n,t){return[{name:"a_edgeIndex",size:1,type:Tt},{name:"a_color",size:4,type:Ir,normalized:!0},{name:"a_id",size:4,type:Ir,normalized:!0},{name:"a_opacity",size:1,type:Tt}]}var Ks=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,Zs=(function(){function r(n,t){K(this,r),w(this,"uniformLocations",{});var e=t.paths,a=t.extremities,i=t.layers,o=t.nodeShapes,s=t.nodeLayers;this.gl=n,this.hasAttributeData=be([].concat(q(e),q(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(ot(o,s).offsets).length>0,this.vertexShader=jn(n,Hs(e,a,i,o,s)),this.fragmentShader=Vn(n,Ks),this.program=qn(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var u=0,d=[].concat(q(e),q(a));u<d.length;u++){var h=d[u],f=U(h.uniforms),c;try{for(f.s();!(c=f.n()).done;){var v=c.value;l.has(v.name)||(l.add(v.name),this.customUniforms.push(v))}}catch(T){f.e(T)}finally{f.f()}}var g=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(q(this.customUniforms.map(function(T){return T.name}))),m=U(g),p;try{for(m.s();!(p=m.n()).done;){var b=p.value;this.uniformLocations[b]=n.getUniformLocation(this.program,b)}}catch(T){m.e(T)}finally{m.f()}this.vao=n.createVertexArray()}return Z(r,[{key:"run",value:function(t,e,a,i,o){if(a!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,t.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,t.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,t.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth),l.u_minNodeSize&&s.uniform1f(l.u_minNodeSize,t.minNodeSize*t.sizeRatio),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,t.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,e.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,e.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Me),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Me),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(ze),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,ze),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var u=U(this.customUniforms),d;try{for(u.s();!(d=u.n()).done;){var h=d.value;Qn(s,this.uniformLocations[h.name],h)}}catch(f){u.e(f)}finally{u.f()}e.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])})();function ct(r,n,t,e,a,i){if(r.length===1)return"".concat(e," ").concat(n,"(int pathId, ").concat(a,`) {
  return path_`).concat(r[0].name,"_").concat(t,"(").concat(i,`);
}`);var o=r.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(i,");")}).join(`
`);return"".concat(e," ").concat(n,"(int pathId, ").concat(a,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(r[0].name,"_").concat(t,"(").concat(i,`);
  }
}`)}var Qs=`
vec3 computeEdgeLabelBodyBounds(
  float tStart, float tEnd, float pathLength,
  float webGLThickness, float headLengthRatio, float tailLengthRatio
) {
  float visibleLength = pathLength * (tEnd - tStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float totalNeededLength = headLength + tailLength;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    float extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float bodyStartDist = tStart * pathLength + tailLength;
  float bodyEndDist = tEnd * pathLength - headLength;
  return vec3(bodyStartDist, bodyEndDist, max(bodyEndDist - bodyStartDist, 0.0));
}
`;function Js(r,n){var t=ae(r),e=ae(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(e,") return (ratio - ").concat(t,") / (").concat(e," - ").concat(t,`);
  return 1.0;
}
`)}var el=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,tl=`
float computeEdgeLabelPerpOffset(
  float positionMode,
  float halfThickness, float marginWebGL, float halfTextHeight,
  float readingSign, float screenDir
) {
  float magnitude = halfThickness + marginWebGL + halfTextHeight;
  if (positionMode == 1.0) return magnitude * readingSign;
  if (positionMode == 2.0) return -magnitude * readingSign;
  if (positionMode == 3.0) return magnitude * screenDir;
  return 0.0;
}
`;function ni(r){var n=r.paths,t=r.minVisibilityThreshold,e=r.fullVisibilityThreshold,a=n.some(function(s){return s.hasSharpCorners}),i=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Qa(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Ja(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=a?`// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(n.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerTs(source, target);"):"    case ".concat(l,": return vec2(-1.0, -1.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(n.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerConcavity(source, target, perpOffset);"):"    case ".concat(l,": return vec2(0.0, 0.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(0.0, 0.0);
  }
}`):"";return`
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(Le,`
`).concat(it,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(ct(n,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(ct(n,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(ct(n,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(ct(n,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(ct(n,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Qs,`
`).concat(Js(t,e),`
`).concat(el,`
`).concat(tl,`
`)}var nl=De.fontSize,rl=new Map,ri=24,Ur=(ri+1)*2;function al(r){var n=r.paths,t=r.fontSizeMode,e=r.headLengthRatio,a=r.tailLengthRatio,i=r.minVisibilityThreshold,o=r.fullVisibilityThreshold,s=r.keepUpright,l=t==="scaled",u=Rt(),d=be([].concat(q(n),[u])),h=Lt(d),f=`#version 300 es

// Per-instance attributes
in float a_edgeIndex;
in float a_edgeAttrIndex;
in float a_baseFontSize;
in float a_totalTextWidth;
in float a_positionMode;
in float a_margin;
in float a_padding;
in vec4 a_color;
in vec4 a_id;

// Per-vertex (constant) attribute: strip vertex index
in float a_vertexIndex;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`.concat(l?"uniform float u_zoomSizeRatio;":"",`

`).concat(h.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(ae(nl),`;
const float HEAD_RATIO = `).concat(ae(e),`;
const float TAIL_RATIO = `).concat(ae(a),`;
const int RIBBON_SEGMENTS = `).concat(ri,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(h.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(ni({paths:n,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

void main() {
  int vIdx = int(a_vertexIndex);
  int pairIdx = vIdx / 2;
  int side = vIdx - pairIdx * 2; // 0 = left/bottom, 1 = right/top

  // --- Fetch edge data (2 texels per edge) ---
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 e0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 e1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, e0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, e1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  int pathId = int(edgeData1.z);

  // --- Fetch path attributes (curvature, etc.) ---
  {
    int edgeIdx = int(a_edgeAttrIndex);
`).concat(h.fetchCode,`
`).concat(h.varyingAssignments,`
  }

  // --- Fetch node data: geometry (texel 0) + rotation flags (texel 1) ---
  vec4 srcN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcN.xy;
  vec2 target = tgtN.xy;
  float sourceSize = srcN.z;
  float targetSize = tgtN.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;

  // --- Pixel-to-graph and label-size-to-graph conversions ---
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);
  // Label sizes are in pixels, and scaled ones follow the zoom.
  float sizeToGraph = `).concat(l?"pixelToGraph * u_zoomSizeRatio":"pixelToGraph",`;

  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // --- Body bounds (shared with edge label shader) ---
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, HEAD_RATIO, TAIL_RATIO
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // --- Text dimensions ---
  float baseFontSize = a_baseFontSize;
  float textWidthWebGL = a_totalTextWidth * baseFontSize / ATLAS_FONT_SIZE * sizeToGraph;
  float halfTextHeight = baseFontSize * 0.35 * sizeToGraph;
  float marginWebGL = a_margin * sizeToGraph;
  float paddingWebGL = a_padding * pixelToGraph;

  // --- Alpha modifier (shared with edge label shader) ---
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);
  if (alphaModifier <= 0.0 || textWidthWebGL <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    v_alphaModifier = 0.0;
    return;
  }

  // --- Perpendicular offset (shared with edge label shader) ---
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;
  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);
  float readingSign = `).concat(s?"screenDir":"1.0",`;
  float halfThickness = webGLThickness * 0.5;
  float perpOffset = computeEdgeLabelPerpOffset(
    a_positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // --- Ribbon span (clipped to body) ---
  float halfTextWebGL = textWidthWebGL * 0.5;
  float labelStartDist = max(bodyCenterDist - halfTextWebGL, bodyStartDist);
  float labelEndDist = min(bodyCenterDist + halfTextWebGL, bodyEndDist);

  // Sample centerline at this pair, then apply perpendicular offset.
  // The ribbon follows the centerline path (simple & robust); for curved edges
  // this closely matches the offset path the characters sit on.
  float u = float(pairIdx) / float(RIBBON_SEGMENTS);
  float arcDist = mix(labelStartDist, labelEndDist, u);
  float t = queryPathTAtDistance(pathId, arcDist, source, target);
  vec2 pos = queryPathPosition(pathId, t, source, target);
  vec2 tan = queryPathTangent(pathId, t, source, target);
  vec2 perp = vec2(-tan.y, tan.x);

  vec2 centerPos = pos + perp * perpOffset;

  float halfRibbon = halfTextHeight + paddingWebGL;
  float sideSign = side == 0 ? -1.0 : 1.0;
  vec2 ribbonPos = centerPos + perp * (sideSign * halfRibbon);

  vec3 clipPos = u_matrix * vec3(ribbonPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  v_color = a_color;
  v_id = a_id;
  v_alphaModifier = alphaModifier;
}
`);return f}var il=`#version 300 es
precision highp float;

in vec4 v_color;
in vec4 v_id;
in float v_alphaModifier;

out vec4 fragColor;

void main() {
#ifdef PICKING_MODE
  if (v_alphaModifier <= 0.0) discard;
  fragColor = v_id;
#else
  float alpha = v_color.a * v_alphaModifier;
  if (alpha <= 0.0) discard;
  fragColor = vec4(v_color.rgb * alpha, alpha);
#endif
}
`;function ol(r,n,t,e){var a=e.shaderConfig,i=a.paths,o=a.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Rt(),l=be([].concat(q(i),[s])),u=tn([].concat(q(i),[s]),l),d=al(a),h=(function(f){function c(v,g,m){var p;return K(this,c),p=se(this,c,[v,g,m]),w(p,"totalCount",0),w(p,"bufferCapacity",0),w(p,"edgeAttributeTexture",null),p.edgeAttributeTexture=new en(v,l),p.packedAttributeData=new Float32Array(l.floatsPerItem),p}return le(c,f),Z(c,[{key:"getDefinition",value:function(){for(var g=WebGL2RenderingContext,m=g.FLOAT,p=g.UNSIGNED_BYTE,b=g.TRIANGLE_STRIP,T=[],x=0;x<Ur;x++)T.push([x]);var y=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&y.push("u_zoomSizeRatio"),l.floatsPerItem>0&&y.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:Ur,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:il,METHOD:b,UNIFORMS:y,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:m},{name:"a_edgeAttrIndex",size:1,type:m},{name:"a_baseFontSize",size:1,type:m},{name:"a_totalTextWidth",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_margin",size:1,type:m},{name:"a_padding",size:1,type:m},{name:"a_color",size:4,type:p,normalized:!0},{name:"a_id",size:4,type:p,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:m}],CONSTANT_DATA:T}}},{key:"processEdgeLabelBackground",value:function(g,m,p){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(m);var T=this.packedAttributeData;nn(u,p.edgeAttributes,T,"",rl,0),this.edgeAttributeTexture.updateAllAttributes(m,T)}var x=this.floats,y=this.ints,_=g*this.STRIDE;x[_++]=p.edgeIndex,x[_++]=b,x[_++]=p.baseFontSize,x[_++]=p.totalTextWidth,x[_++]=p.positionMode,x[_++]=p.margin,x[_++]=p.padding,x[_++]=p.color,y[_++]=p.id}},{key:"setUniforms",value:function(g,m){var p=m.gl,b=m.uniformLocations;if(p.uniformMatrix3fv(b.u_matrix,!1,g.matrix),p.uniform1f(b.u_sizeRatio,g.sizeRatio),p.uniform1f(b.u_correctionRatio,g.correctionRatio),p.uniform1f(b.u_pixelRatio,g.pixelRatio),p.uniform1f(b.u_cameraAngle,g.cameraAngle),p.uniform2f(b.u_resolution,g.width,g.height),b.u_nodeDataTexture!==void 0&&p.uniform1i(b.u_nodeDataTexture,g.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&p.uniform1i(b.u_nodeDataTextureWidth,g.nodeDataTextureWidth),b.u_minNodeSize!==void 0&&p.uniform1f(b.u_minNodeSize,g.minNodeSize*g.sizeRatio),b.u_edgeDataTexture!==void 0&&p.uniform1i(b.u_edgeDataTexture,g.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&p.uniform1i(b.u_edgeDataTextureWidth,g.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&p.uniform1i(b.u_edgeFrameTexture,g.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&p.uniform1i(b.u_edgeFrameTextureWidth,g.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var T=this.renderer.getSetting("zoomToSizeRatioFunction");p.uniform1f(b.u_zoomSizeRatio,1/T(g.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Me),p.uniform1i(b.u_edgeAttributeTexture,Me),p.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),p.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(g,m){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),oe(c,"renderProgram",this)([g,m])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),oe(c,"kill",this)([])}},{key:"drawWebGL",value:function(g,m){var p=m.gl;this.totalCount!==0&&p.drawArraysInstanced(p.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(g){this.totalCount=g,g>this.bufferCapacity&&(this.bufferCapacity=Math.max(g,Math.ceil(this.bufferCapacity*1.5)||10),oe(c,"reallocate",this)([this.bufferCapacity]))}}])})(Xe);return new h(r,n,t)}function ai(r){var n,t,e,a,i,o;return{paths:r.paths,headLengthRatio:(n=r.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(t=r.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(e=r.fontSizeMode)!==null&&e!==void 0?e:"fixed",minVisibilityThreshold:(a=r.minVisibilityThreshold)!==null&&a!==void 0?a:.7,fullVisibilityThreshold:(i=r.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=r.keepUpright)!==null&&o!==void 0?o:!0}}var sl=De.fontSize,ll=17/64;function ul(r){var n=r.paths,t=r.hasBorder,e=t===void 0?!1:t,a=r.fontSizeMode,i=a===void 0?"fixed":a,o=r.minVisibilityThreshold,s=o===void 0?.5:o,l=r.fullVisibilityThreshold,u=l===void 0?.6:l,d=r.keepUpright,h=d===void 0?!0:d,f=i==="scaled",c=n.some(function(b){return b.hasSharpCorners}),v=Rt(),g=be([].concat(q(n),[v])),m=Lt(g),p=`#version 300 es

// ============================================================================
// Attributes - Per Character (Instanced)
// ============================================================================

// Edge geometry: indices for texture lookup
// Edge data (source/target node indices, thickness, head/tail ratios) is fetched from edge data texture
// Edge path attributes (curvature, etc.) are fetched from edge attribute texture
in float a_edgeIndex;       // Index into edge data texture
in float a_edgeAttrIndex;   // Index into edge attribute texture (for curvature, etc.)
in float a_baseFontSize;    // Base font size in pixels (per-label)

// Character metrics (in glyph units = atlas font size pixels)
in vec4 a_charMetrics;      // (charTextOffset, charAdvance, totalTextWidth, positionMode)
in vec4 a_charDims;         // (charSize.x, charSize.y, charOffset.x, charOffset.y)

// Atlas texture coordinates
in vec4 a_texCoords;        // (x, y, width, height) in atlas pixels

// Label parameters
in vec2 a_labelParams;      // (margin, atlas layer)

// Appearance
in vec4 a_color;            // Character color (RGBA, normalized)
`.concat(e?"in vec4 a_borderColor;      // Border color (RGBA, normalized)":"",`

// ============================================================================
// Attributes - Per Vertex (Constant)
// ============================================================================

in vec2 a_quadCorner;       // Quad corner: (0,0), (1,0), (0,1), (1,1)

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;    // Required by node shape SDFs
// u_sdfBufferPixels kept for ABI compatibility but unused in shader
uniform float u_sdfBufferPixels;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture; // Shared texture with node position/size/shape data
uniform int u_nodeDataTextureWidth;  // Width of 2D node data texture for coordinate calculation
uniform sampler2D u_edgeDataTexture; // Shared texture with edge data
uniform int u_edgeDataTextureWidth;  // Width of 2D edge data texture for coordinate calculation
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`).concat(f?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(m.uniformDeclarations,`

// ============================================================================
// Varyings
// ============================================================================

out vec3 v_texCoord;
out vec4 v_color;
`).concat(e?"out vec4 v_borderColor;":"",`
out float v_edgeFade;  // 0 = fully visible, 1 = fully faded (outside body)
out float v_alphaModifier;  // 0-1 based on label visibility ratio
out float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(e?"out float v_positionMode;  // Position mode for conditional border (0=over needs border)":"",`

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float FADE_WIDTH_PIXELS = 15.0;  // Width of fade gradient in pixels
const float ATLAS_FONT_SIZE = `).concat(ae(sl),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(ae(ll),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(m.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(ni({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:u}),`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Fetch edge data from edge texture (2 texels per edge)
  // -------------------------------------------------------------------------
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, extremityIds
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  // edgeData0.w is reserved
  float headLengthRatio = edgeData1.x;
  float tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);  // Path type for multi-path support
  float baseFontSize = a_baseFontSize;

  // -------------------------------------------------------------------------
  // Fetch path attributes from edge attribute texture
  // -------------------------------------------------------------------------
  // Note: The fetch code uses 'edgeIdx' variable, so we set it to the attribute texture index
  {
    int edgeIdx = int(a_edgeAttrIndex);  // Use attribute texture index for path attributes
`).concat(m.fetchCode,`
`).concat(m.varyingAssignments,`
  }

  // -------------------------------------------------------------------------
  // Fetch node data from node texture (geometry texel + rotation-flags texel)
  // -------------------------------------------------------------------------
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcNodeData.xy;
  vec2 target = tgtNodeData.xy;
  float sourceSize = srcNodeData.z;
  float targetSize = tgtNodeData.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;
  float charTextOffset = a_charMetrics.x;
  float charAdvance = a_charMetrics.y;
  float totalTextWidth = a_charMetrics.z;
  float positionMode = a_charMetrics.w;
  vec2 charSize = a_charDims.xy;
  vec2 charOffset = a_charDims.zw;
  float margin = a_labelParams.x;

  // -------------------------------------------------------------------------
  // Compute pixel-to-graph and label-size-to-graph conversions
  // -------------------------------------------------------------------------
  // This converts screen pixels to graph units such that N pixels on screen
  // becomes N pixels regardless of zoom level.
  // matrixScaleX is how much the matrix scales graph units to clip space
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);
  // Label sizes are in pixels, and scaled ones follow the zoom.
  float zoomScale = `).concat(f?"u_zoomSizeRatio":"1.0",`;
  float sizeToGraph = pixelToGraph * zoomScale;

  // -------------------------------------------------------------------------
  // Step 1: Convert thickness to WebGL units
  // -------------------------------------------------------------------------
  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // -------------------------------------------------------------------------
  // Step 2: Compute body bounds (truncated at node boundaries + extremities)
  // -------------------------------------------------------------------------
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, headLengthRatio, tailLengthRatio
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // -------------------------------------------------------------------------
  // Step 3: Compute font scale and text dimensions
  // -------------------------------------------------------------------------
  // fontScale is in screen pixels per atlas pixel
  float fontScale = baseFontSize / ATLAS_FONT_SIZE * zoomScale;
  float textWidthWebGL = totalTextWidth * fontScale * pixelToGraph;
  float charOffsetWebGL = charTextOffset * fontScale * pixelToGraph;
  float charAdvanceWebGL = charAdvance * fontScale * pixelToGraph;

  // Font scale varying for fragment shader gamma scaling.
  // Ratio of rendered font size to atlas font size — used to tighten the
  // anti-aliasing band for large labels so they stay sharp.
  v_fontScale = fontScale;

  // -------------------------------------------------------------------------
  // Step 4: Alpha modifier from how much of the label fits in the body
  // -------------------------------------------------------------------------
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);

  // -------------------------------------------------------------------------
  // Step 5: Compute character center offset (truncation check moved to after curvature adjustment)
  // -------------------------------------------------------------------------
  // Body center in arc distance
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;

  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);

  // Reversed labels lay their characters out from target to source
  float readingSign = `).concat(h?"screenDir":"1.0",`;

  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = readingSign * (charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5);

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  float marginWebGL = margin * sizeToGraph;
  float halfTextHeight = baseFontSize * 0.35 * sizeToGraph;
  float perpOffset = computeEdgeLabelPerpOffset(
    positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // -------------------------------------------------------------------------
  // Step 7: Position character on path using offset path traversal
  // -------------------------------------------------------------------------
  // For "over" mode (perpOffset = 0), use simple centerline placement
  // For above/below modes, walk along the offset path to find correct position
  float charT;

  if (perpOffset == 0.0) {
    // Simple case: place on centerline
    float charArcDist = bodyCenterDist + charCenterOffset;
    charT = queryPathTAtDistance(pathId, charArcDist, source, target);
  } else {
    // Offset path traversal: walk along the offset curve to find character position
    // This ensures even character spacing regardless of curvature

    `).concat(c?`// -----------------------------------------------------------------------
    // Corner skip setup for step/taxi edges with above/below labels
    // -----------------------------------------------------------------------
    // At concave corners (inner side of the bend), characters would bunch up
    // because the offset path has near-zero arc length. We detect corner
    // crossings during the offset path traversal and add skip distance.

    // Get corner t values and concavity
    vec2 cornerTs = queryGetCornerTs(pathId, source, target);
    vec2 concavity = queryGetCornerConcavity(pathId, source, target, perpOffset);

    // Skip distance in graph units, proportional to on-screen font size
    float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * sizeToGraph;

    // Corner t values for detecting crossings during traversal
    float corner1T = cornerTs.x;
    float corner2T = cornerTs.y;
    bool corner1IsConcave = concavity.x > 0.5;
    bool corner2IsConcave = concavity.y > 0.5;`:"",`

    // Target distance along offset path from center
    float targetOffsetDist = abs(charCenterOffset);

    // Handle center character (charCenterOffset ≈ 0) - no search needed
    if (targetOffsetDist < 0.0001) {
      charT = centerT;
    } else {
      vec2 centerPos = queryPathPosition(pathId, centerT, source, target);
      vec2 centerNormal = queryPathNormal(pathId, centerT, source, target);
      vec2 offsetCenter = centerPos + centerNormal * perpOffset;

      float searchDir = charCenterOffset > 0.0 ? 1.0 : -1.0;

      // Search bounds (t values for body start and end)
      float tBodyStart = queryPathTAtDistance(pathId, bodyStartDist, source, target);
      float tBodyEnd = queryPathTAtDistance(pathId, bodyEndDist, source, target);

      // Walk along offset path to find character position
      float accumDist = 0.0;
      vec2 prevOffsetPos = offsetCenter;
      float prevT = centerT;
      float foundT = centerT;

      // Search range depends on direction
      float tSearchEnd = searchDir > 0.0 ? tBodyEnd : tBodyStart;

      `).concat(c?`// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;`:"",`

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(c?`// Check for concave corner crossings and add skip distance
        // Corner 1 crossing check
        if (corner1IsConcave && !crossedCorner1) {
          bool crossingCorner1 = (searchDir > 0.0)
            ? (prevT < corner1T && stepT >= corner1T)
            : (prevT > corner1T && stepT <= corner1T);
          if (crossingCorner1) {
            crossedCorner1 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }

        // Corner 2 crossing check
        if (corner2IsConcave && !crossedCorner2) {
          bool crossingCorner2 = (searchDir > 0.0)
            ? (prevT < corner2T && stepT >= corner2T)
            : (prevT > corner2T && stepT <= corner2T);
          if (crossingCorner2) {
            crossedCorner2 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }`:"",`

        // Compute offset position at this t
        vec2 stepPos = queryPathPosition(pathId, stepT, source, target);
        vec2 stepNormal = queryPathNormal(pathId, stepT, source, target);
        vec2 offsetPos = stepPos + stepNormal * perpOffset;

        // Distance along offset path
        float segDist = length(offsetPos - prevOffsetPos);

        `).concat(c?`if (accumDist + segDist >= effectiveTargetDist) {
          // Interpolate within segment to find exact t
          float remaining = effectiveTargetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`:`if (accumDist + segDist >= targetOffsetDist) {
          // Interpolate within segment to find exact t
          float remaining = targetOffsetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`,`

        accumDist += segDist;
        prevOffsetPos = offsetPos;
        prevT = stepT;
        // Update foundT to last valid position in case loop exhausts without finding target
        foundT = stepT;
      }

      charT = foundT;
    }
  }

  // Get position and tangent at final character position
  vec2 pathPos = queryPathPosition(pathId, charT, source, target);
  vec2 tangent = queryPathTangent(pathId, charT, source, target);

  // Compute perpendicular direction (90 degrees from tangent)
  vec2 perpDir = vec2(-tangent.y, tangent.x);

  // Apply perpendicular offset to path position
  vec2 offsetPathPos = pathPos + perpDir * perpOffset;

  // -------------------------------------------------------------------------
  // Step 8: Build character quad
  // -------------------------------------------------------------------------
  // Character size in screen pixels
  vec2 charSizePixels = charSize * fontScale;

  // Character offset from origin to the atlas region's top-left corner.
  // bearingX/bearingY already include the SDF buffer.
  vec2 charOffsetPixels = charOffset * fontScale;

  // The character's local X offset from pathPos (which is at character center)
  float charLocalX = -charAdvance * 0.5 * fontScale;

  // Build quad position:
  // - Start at character origin (charLocalX on X axis, 0 on Y axis = baseline)
  // - Add bearing offset to get to atlas region corner
  // - Add quad corner * size to get vertex position
  vec2 quadPos;
  quadPos.x = charLocalX + charOffsetPixels.x + a_quadCorner.x * charSizePixels.x;
  // charOffset.y = -bearingY (negated), so -charOffsetPixels.y = bearingY * fontScale
  // (distance from baseline to atlas region top, positive = upward)
  // Quad corner (0,0) = bottom-left, (1,1) = top-right
  quadPos.y = -charOffsetPixels.y - charSizePixels.y * (1.0 - a_quadCorner.y);

  // Center vertically on the path by offsetting by half the visual text height
  // VERTICAL_CENTER_RATIO is the distance from baseline to visual center as a ratio of atlas font size
  float verticalCenterOffset = VERTICAL_CENTER_RATIO * ATLAS_FONT_SIZE * fontScale;
  quadPos.y -= verticalCenterOffset;

  // -------------------------------------------------------------------------
  // Step 9: Rotate quad to align with tangent
  // -------------------------------------------------------------------------
  // Rotation matrix from the reading direction
  // readingDir = (cos(angle), sin(angle)), so we can build rotation directly
  vec2 readingDir = tangent * readingSign;
  mat2 rotation = mat2(readingDir.x, readingDir.y, -readingDir.y, readingDir.x);

  // Convert pixel offset to WebGL units for rotation
  vec2 quadPosWebGL = quadPos * pixelToGraph;

  // Rotate around character center on path
  vec2 rotatedOffset = rotation * quadPosWebGL;

  // Final position in graph space (using offset path position for above/below modes)
  vec2 worldPos = offsetPathPos + rotatedOffset;

  // -------------------------------------------------------------------------
  // Step 10: Transform to clip space
  // -------------------------------------------------------------------------
  vec3 clipPos = u_matrix * vec3(worldPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 11: Texture coordinates
  // -------------------------------------------------------------------------
  // Flip Y for texture coordinates (texture Y goes down, quad Y goes up)
  vec2 texCorner = vec2(a_quadCorner.x, 1.0 - a_quadCorner.y);
  v_texCoord = vec3((a_texCoords.xy + texCorner * a_texCoords.zw) / u_atlasSize, a_labelParams.y);

  // -------------------------------------------------------------------------
  // Step 12: Pass color, border color, and alpha modifier
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
`).concat(e?`  v_borderColor = a_borderColor;
  v_borderColor.a *= bias;
  v_positionMode = positionMode;`:"",`
  v_alphaModifier = alphaModifier;

  // -------------------------------------------------------------------------
  // Step 13: Compute edge fade for soft truncation
  // -------------------------------------------------------------------------
  // Convert fade width from pixels to WebGL units
  float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;

  // Compute the arc position of THIS VERTEX (not just character center)
  // The quad extends from charCenter - advance/2 to charCenter + advance/2
  // a_quadCorner.x is 0 for left edge, 1 for right edge
  float vertexLocalOffset = readingSign * (a_quadCorner.x - 0.5) * charAdvanceWebGL;
  float vertexArcOffset = charCenterOffset + vertexLocalOffset;

  // Compute distance from body edges (positive = inside body, negative = outside)
  float halfBody = bodyLength * 0.5;
  float distFromStart = vertexArcOffset + halfBody;  // Distance from body start edge
  float distFromEnd = halfBody - vertexArcOffset;    // Distance from body end edge
  float distFromEdge = min(distFromStart, distFromEnd);

  // Compute fade: 0 = fully visible (deep inside body), 1 = fully faded (at body edge)
  // Fade goes from 0 (at 2*fadeWidth inside) to 1 (at body edge)
  // This ensures text is fully transparent before reaching extremities
  v_edgeFade = 1.0 - smoothstep(0.0, fadeWidthWebGL * 2.0, distFromEdge);
}
`);return p}function dl(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=r.hasBorder,t=n===void 0?!1:n,e=`#version 300 es
precision highp float;

in vec3 v_texCoord;
in vec4 v_color;
`.concat(t?"in vec4 v_borderColor;":"",`
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(t?"in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)":"",`

uniform mediump sampler2DArray u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;
`).concat(t?"uniform float u_borderWidth;  // Border width in SDF units (normalized)":"",`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Edge labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
  // SDF stores normalized distance: 0.5 = on edge, >0.5 = inside glyph
  float sdfValue = texture(u_atlas, v_texCoord).a;

  // Edge threshold accounting for SDF buffer padding
  float edge = 1.0 - u_sdfBuffer;

  // Scale gamma inversely with font scale so small labels get a wider AA band
  // (smoother) and large labels get a tighter band (sharper).
  float aaWidth = u_gamma / (u_pixelRatio * v_fontScale);

  // Apply edge fade for soft truncation at body boundaries
  // Also apply visibility-based alpha modifier for short edge labels
  float edgeAlpha = (1.0 - v_edgeFade) * v_alphaModifier;

`).concat(t?`  // Fill alpha: fully opaque inside the glyph
  float fillAlpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Only apply border for "over" position mode (v_positionMode == 0.0)
  // Labels positioned above/below/auto don't overlap the edge line and don't need borders
  if (v_positionMode < 0.5) {
    // Border rendering: compute alpha for both fill and border regions
    // Border extends from (edge - borderWidth) to edge
    float borderEdge = edge - u_borderWidth;

    // Border alpha: opaque in the border region (between borderEdge and edge)
    float borderAlpha = smoothstep(borderEdge - aaWidth, borderEdge + aaWidth, sdfValue);

    // Composite: fill on top of border
    // Border is visible where borderAlpha > 0 but fillAlpha < 1
    vec3 borderColorPremult = v_borderColor.rgb * v_borderColor.a * borderAlpha * edgeAlpha;
    vec3 fillColorPremult = v_color.rgb * v_color.a * fillAlpha * edgeAlpha;

    // Blend fill over border (fill replaces border where fill is opaque)
    float finalBorderAlpha = borderAlpha * (1.0 - fillAlpha);
    vec3 finalColor = fillColorPremult + v_borderColor.rgb * v_borderColor.a * finalBorderAlpha * edgeAlpha;
    float finalAlpha = (v_color.a * fillAlpha + v_borderColor.a * finalBorderAlpha) * edgeAlpha;

    fragColor = vec4(finalColor, finalAlpha);
  } else {
    // No border for above/below/auto positions - simple text rendering
    float finalAlpha = v_color.a * fillAlpha * edgeAlpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  }`:`  // Smooth transition from transparent to opaque at glyph edge
  float alpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Premultiplied alpha output
  float finalAlpha = v_color.a * alpha * edgeAlpha;
  fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);`,`
  #endif
}
`);return e}function hl(r){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",e=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];t==="scaled"&&e.push("u_zoomSizeRatio"),n&&e.push("u_borderWidth");var a=U(r),i;try{for(a.s();!(i=a.n()).done;){var o=i.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;e.includes(u.name)||e.push(u.name)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){a.e(d)}finally{a.f()}return e}function cl(r){var n=r.hasBorder,t=n===void 0?!1:n,e=r.fontSizeMode,a=e===void 0?"fixed":e;return{vertexShader:ul(r),fragmentShader:dl({hasBorder:t}),uniforms:hl(r.paths,t,a)}}var fl=new Map;function gl(r){switch(r){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function pl(r,n,t,e){var a=e.color,i=e.margin,o=e.textBorder,s=ai(e),l=s.paths,u=s.fontSizeMode,d=s.minVisibilityThreshold,h=s.fullVisibilityThreshold,f=s.keepUpright,c=!!o,v=cl({paths:l,hasBorder:c,fontSizeMode:u,minVisibilityThreshold:d,fullVisibilityThreshold:h,keepUpright:f}),g=(function(m){function p(b,T,x){var y;K(this,p),y=se(this,p,[b,T,x]),w(y,"atlasTexture",null),w(y,"atlasNeedsUpdate",!1),w(y,"refreshTimeout",null),w(y,"labelGlyphCache",new Map),w(y,"edgeAttributeTexture",null);var _=Rt();if(y.attributeLayout=be([].concat(q(l),[_])),y.attrDescriptors=tn([].concat(q(l),[_]),y.attributeLayout),y.edgeAttributeTexture=new en(b,y.attributeLayout),y.packedAttributeData=new Float32Array(y.attributeLayout.floatsPerItem),y.atlasManager=new rt,y.gamma=.025,y.sdfBuffer=De.cutoff,y.atlasTexture=Ya(b),!y.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");y.atlasManager.on(rt.ATLAS_UPDATED_EVENT,function(){y.atlasNeedsUpdate=!0,y.refreshTimeout!==null&&clearTimeout(y.refreshTimeout),y.refreshTimeout=setTimeout(function(){y.refreshTimeout=null,y.renderer.refresh()},0)});var E={family:"sans-serif",weight:"normal",style:"normal"};return y.defaultFontKey=y.atlasManager.registerFont(E),y}return le(p,m),Z(p,[{key:"getDefinition",value:function(){var T=WebGL2RenderingContext,x=T.FLOAT,y=T.UNSIGNED_BYTE,_=T.TRIANGLE_STRIP,E=new Set,S=[],k=U(l),A;try{for(k.s();!(A=k.n()).done;){var P=A.value,L=U(P.attributes),F;try{for(L.s();!(F=L.n()).done;){var R=F.value,C=R.name.startsWith("a_")?R.name:"a_".concat(R.name);E.has(C)||(E.add(C),S.push({name:C,size:R.size,type:R.type}))}}catch(M){L.e(M)}finally{L.f()}}}catch(M){k.e(M)}finally{k.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:v.vertexShader,FRAGMENT_SHADER_SOURCE:v.fragmentShader,METHOD:_,UNIFORMS:v.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:x},{name:"a_edgeAttrIndex",size:1,type:x},{name:"a_baseFontSize",size:1,type:x},{name:"a_charMetrics",size:4,type:x},{name:"a_charDims",size:4,type:x},{name:"a_texCoords",size:4,type:x},{name:"a_labelParams",size:2,type:x},{name:"a_color",size:4,type:y,normalized:!0}].concat(q(c?[{name:"a_borderColor",size:4,type:y,normalized:!0}]:[]),q(S.filter(function(M){return!["a_curvature","curvature"].includes(M.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:x}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(T,x){if(x.hidden||!x.text){this.labelGlyphCache.delete(T);return}var y=x.text,_=x.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,_);var E=[],S=[],k=0,A=U(y),P;try{for(A.s();!(P=A.n()).done;){var L=P.value,F=L.codePointAt(0);if(F===void 0){E.push(void 0),S.push(k);continue}var R=this.atlasManager.getGlyph(F,_);E.push(R),S.push(k),R&&(k+=R.advance)}}catch(C){A.e(C)}finally{A.f()}this.labelGlyphCache.set(T,{glyphs:E,xOffsets:S,totalWidth:k})}},{key:"processCharacter",value:function(T,x,y,_){var E,S,k,A=this.floats,P=this.STRIDE,L=T*P,F=this.labelGlyphCache.get(x.parentKey);if(!F||!F.glyphs[_]){for(var R=0;R<P;R++)A[L+R]=0;return}var C=F.glyphs[_],M=F.xOffsets[_],D=p.labelColor,G=D&&J(D)==="object"&&"color"in D&&D.color?D.color:x.color,N=Ae(G),z=L;A[z++]=x.edgeIndex,A[z++]=(E=(S=this.edgeAttributeTexture)===null||S===void 0?void 0:S.getIndex(x.parentKey))!==null&&E!==void 0?E:0,A[z++]=x.size,A[z++]=M,A[z++]=C.advance,A[z++]=F.totalWidth,A[z++]=gl(x.position),A[z++]=C.atlasWidth,A[z++]=C.atlasHeight,A[z++]=C.bearingX,A[z++]=-C.bearingY,A[z++]=C.atlasX,A[z++]=C.atlasY,A[z++]=C.atlasWidth,A[z++]=C.atlasHeight;var B=(k=p.labelMargin)!==null&&k!==void 0?k:x.margin;if(A[z++]=B,A[z++]=C.atlasIndex,A[z++]=N,c&&o){var $;typeof o.color=="string"?$=o.color:$=o.color.color||"#ffffff",A[z++]=Ae($)}var Q=new Set,V=U(l),Y;try{for(V.s();!(Y=V.n()).done;){var ue=Y.value,re=U(ue.attributes),ce;try{for(re.s();!(ce=re.n()).done;){var Se=ce.value,Pe=Se.name.startsWith("a_")?Se.name.slice(2):Se.name;if(Pe!=="curvature"&&!Q.has(Pe)){Q.add(Pe);for(var Ge=0;Ge<Se.size;Ge++)A[z++]=0}}}catch(Ee){re.e(Ee)}finally{re.f()}}}catch(Ee){V.e(Ee)}finally{V.f()}}},{key:"processEdgeLabel",value:function(T,x,y){if(this.prepareLabelGlyphs(T,y),this.edgeAttributeTexture&&!y.hidden&&y.text){this.edgeAttributeTexture.allocate(T);var _=this.packedAttributeData;nn(this.attrDescriptors,y.edgeAttributes,_,"",fl,0),this.edgeAttributeTexture.updateAllAttributes(T,_)}return oe(p,"processLabel",this)([T,x,y])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var T=this.atlasManager.getTextures();T.length===0||!this.atlasTexture||(Ka(this.normalProgram.gl,this.atlasTexture,T),this.atlasNeedsUpdate=!1)}}},{key:"setUniforms",value:function(T,x){var y=x.gl,_=x.uniformLocations,E=er(this.atlasManager.getTextures());if(y.uniformMatrix3fv(_.u_matrix,!1,T.matrix),y.uniform1f(_.u_sizeRatio,T.sizeRatio),y.uniform1f(_.u_correctionRatio,T.correctionRatio),y.uniform1f(_.u_pixelRatio,T.pixelRatio),y.uniform1f(_.u_cameraAngle,T.cameraAngle),y.uniform1f(_.u_sdfBufferPixels,De.buffer),y.uniform2f(_.u_resolution,T.width,T.height),y.uniform2f(_.u_atlasSize,E[0],E[1]),y.uniform1f(_.u_gamma,this.gamma),y.uniform1f(_.u_sdfBuffer,this.sdfBuffer),y.activeTexture(y.TEXTURE0),y.bindTexture(y.TEXTURE_2D_ARRAY,this.atlasTexture),y.uniform1i(_.u_atlas,0),_.u_nodeDataTexture!==void 0&&y.uniform1i(_.u_nodeDataTexture,T.nodeDataTextureUnit),_.u_nodeDataTextureWidth!==void 0&&y.uniform1i(_.u_nodeDataTextureWidth,T.nodeDataTextureWidth),_.u_minNodeSize!==void 0&&y.uniform1f(_.u_minNodeSize,T.minNodeSize*T.sizeRatio),_.u_edgeDataTexture!==void 0&&y.uniform1i(_.u_edgeDataTexture,T.edgeDataTextureUnit),_.u_edgeDataTextureWidth!==void 0&&y.uniform1i(_.u_edgeDataTextureWidth,T.edgeDataTextureWidth),_.u_edgeFrameTexture!==void 0&&y.uniform1i(_.u_edgeFrameTexture,T.edgeFrameTextureUnit),_.u_edgeFrameTextureWidth!==void 0&&y.uniform1i(_.u_edgeFrameTextureWidth,T.edgeFrameTextureWidth),c&&o&&_.u_borderWidth!==void 0){var S=o.width/De.buffer*this.sdfBuffer;y.uniform1f(_.u_borderWidth,S)}if(this.edgeAttributeTexture&&_.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Me),y.uniform1i(_.u_edgeAttributeTexture,Me),y.uniform1i(_.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),y.uniform1i(_.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),u==="scaled"&&_.u_zoomSizeRatio!==void 0){var k=this.renderer.getSetting("zoomToSizeRatioFunction"),A=1/k(T.zoomRatio);y.uniform1f(_.u_zoomSizeRatio,A)}}},{key:"renderProgram",value:function(T,x){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),oe(p,"renderProgram",this)([T,x])}},{key:"registerFont",value:function(T){var x=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",y=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:T,weight:x,style:y})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(T,x){var y=x||this.defaultFontKey,_=U(T),E;try{for(_.s();!(E=_.n()).done;){var S=E.value;this.atlasManager.ensureGlyphs(S,y)}}catch(k){_.e(k)}finally{_.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(T,x){var y=x||this.defaultFontKey;this.atlasManager.ensureGlyphs(T,y),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var _=0,E=U(T),S;try{for(E.s();!(S=E.n()).done;){var k=S.value,A=k.codePointAt(0);if(A!==void 0){var P=this.atlasManager.getGlyph(A,y);P&&(_+=P.advance)}}}catch(L){E.e(L)}finally{E.f()}return _}},{key:"measureLabel",value:function(T,x,y){var _=this.measureLabelAtlasWidth(T,y),E=x/De.fontSize;return{width:_*E,height:x,textHeight:x}}},{key:"kill",value:function(){var T=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(T.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),oe(p,"kill",this)([])}}])})(Xa);return w(g,"labelColor",a),w(g,"labelMargin",i),new g(r,n,t)}function vl(){var r=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:r,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function ml(r,n,t,e,a,i,o){var s,l,u=ei(e),d=u.paths,h=u.layers,f=u.defaultHead,c=u.defaultTail,v=[vl()].concat(q(u.extremities)),g={},m={};d.forEach(function(L,F){return g[L.name]=F}),v.forEach(function(L,F){return m[L.name]=F});var p=(s=m[f])!==null&&s!==void 0?s:0,b=(l=m[c])!==null&&l!==void 0?l:0,T=null,x=be([].concat(q(d),q(h))),y=(function(L){function F(R,C,M){var D;K(this,F),T||(T=Mr({paths:d,extremities:v,layers:h,antialias:a})),D=se(this,F,[R,C,M]),w(D,"layerLifecycles",new Map),w(D,"needsShaderRegeneration",!1),w(D,"edgeAttributeTexture",null),w(D,"layout",x),w(D,"attrDescriptors",[]),w(D,"lifecycleIndexOffset",d.length),D._pickingBuffer=C,D.edgeAttributeTexture=new en(R,D.layout),D.packedAttributeData=new Float32Array(D.layout.floatsPerItem),h.forEach(function(N,z){if(N.lifecycle){var B={gl:R,renderer:{refresh:function(){return M.refresh()}},getUniformLocation:function(Q){return R.getUniformLocation(D.normalProgram.program,Q)},requestShaderRegeneration:function(){D.needsShaderRegeneration=!0},requestRefresh:function(){M.refresh()}};D.layerLifecycles.set(z,N.lifecycle(B))}}),D.layerLifecycles.forEach(function(N){var z;return(z=N.init)===null||z===void 0?void 0:z.call(N)});var G=new Map;return D.layerLifecycles.forEach(function(N,z){N.getAttributeData&&G.set(d.length+z,N)}),D.attrDescriptors=tn([].concat(q(d),q(h)),D.layout,G),D}return le(F,L),Z(F,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(C,M,D){var G=C,N=0,z=p,B=b,$=M?G.selfLoopPath:D&&G.parallelPath?G.parallelPath:G.path;$&&g[$]!==void 0&&(N=g[$]),G.head&&G.head!=="none"&&m[G.head]!==void 0&&(z=m[G.head]),G.tail&&G.tail!=="none"&&m[G.tail]!==void 0&&(B=m[G.tail]);var Q=v[z],V=v[B];return{pathId:N,headId:z,tailId:B,headLengthRatio:Fe(Q.length)?0:Q.length,tailLengthRatio:Fe(V.length)?0:V.length}}},{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,M=C.TRIANGLE_STRIP,D=M,G=T;return{VERTICES:G.verticesPerEdge,VERTEX_SHADER_SOURCE:G.vertexShader,FRAGMENT_SHADER_SOURCE:G.fragmentShader,METHOD:D,UNIFORMS:G.uniforms,ATTRIBUTES:G.attributes,CONSTANT_ATTRIBUTES:G.constantAttributes,CONSTANT_DATA:G.constantData}}},{key:"maybeRegenerateShaders",value:function(){var C=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var M=h.map(function(Q,V){var Y=C.layerLifecycles.get(V);return Y!=null&&Y.regenerate?Y.regenerate():Q});T=Mr({paths:d,extremities:v,layers:M,antialias:this.renderer.getSetting("antialiasEdges")});var D=this.normalProgram.gl,G=this.normalProgram,N=G.program,z=G.buffer,B=G.vertexShader,$=G.fragmentShader;D.deleteProgram(N),D.deleteBuffer(z),D.deleteShader(B),D.deleteShader($),this.normalProgram=this.getProgramInfo("normal",D,T.vertexShader,T.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(C,M,D,G,N,z){var B=M*this.STRIDE;if(N.visibility==="hidden"||D.visibility==="hidden"||G.visibility==="hidden"){for(var $=B+this.STRIDE;B<$;B++)this.floats[B]=0;this.floats[M*this.STRIDE]=Va;return}this.processVisibleItem(Xt(C),B,D,G,N,z)}},{key:"processVisibleItem",value:function(C,M,D,G,N,z){var B,$=this.floats,Q=this.ints;$[M++]=z,$[M++]=Ae(N.color),Q[M++]=C,$[M++]=(B=N.opacity)!==null&&B!==void 0?B:1;var V=this.packedAttributeData;nn(this.attrDescriptors,N,V,N.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(z,V)}},{key:"setUniforms",value:function(C,M){var D=this,G=M.gl,N=M.uniformLocations;N.u_matrix&&G.uniformMatrix3fv(N.u_matrix,!1,C.matrix),N.u_sizeRatio&&G.uniform1f(N.u_sizeRatio,C.sizeRatio),N.u_correctionRatio&&G.uniform1f(N.u_correctionRatio,C.correctionRatio),N.u_zoomRatio&&G.uniform1f(N.u_zoomRatio,C.zoomRatio),N.u_pixelRatio&&G.uniform1f(N.u_pixelRatio,C.pixelRatio),N.u_cameraAngle&&G.uniform1f(N.u_cameraAngle,C.cameraAngle),N.u_feather&&G.uniform1f(N.u_feather,C.antiAliasingFeather),N.u_minEdgeThickness&&G.uniform1f(N.u_minEdgeThickness,C.minEdgeThickness),N.u_pickingPadding&&G.uniform1f(N.u_pickingPadding,C.edgePickingPadding),N.u_nodeDataTexture&&G.uniform1i(N.u_nodeDataTexture,C.nodeDataTextureUnit),N.u_nodeDataTextureWidth&&G.uniform1i(N.u_nodeDataTextureWidth,C.nodeDataTextureWidth),N.u_minNodeSize&&G.uniform1f(N.u_minNodeSize,C.minNodeSize*C.sizeRatio),N.u_edgeDataTexture&&G.uniform1i(N.u_edgeDataTexture,C.edgeDataTextureUnit),N.u_edgeDataTextureWidth&&G.uniform1i(N.u_edgeDataTextureWidth,C.edgeDataTextureWidth),N.u_edgeFrameTexture&&G.uniform1i(N.u_edgeFrameTexture,C.edgeFrameTextureUnit),N.u_edgeFrameTextureWidth&&G.uniform1i(N.u_edgeFrameTextureWidth,C.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Me),N.u_edgeAttributeTexture&&G.uniform1i(N.u_edgeAttributeTexture,Me),N.u_edgeAttributeTextureWidth&&G.uniform1i(N.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),N.u_edgeAttributeTexelsPerEdge&&G.uniform1i(N.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var z=new Set;d.forEach(function(B){B.uniforms.forEach(function($){z.has($.name)||(z.add($.name),D.setTypedUniform($,M))})}),v.forEach(function(B){B.uniforms.forEach(function($){z.has($.name)||(z.add($.name),D.setTypedUniform($,M))})}),h.forEach(function(B){B.uniforms.forEach(function($){z.has($.name)||(z.add($.name),D.setTypedUniform($,M))})})}},{key:"render",value:function(C,M,D){this.maybeRegenerateShaders(),oe(F,"render",this)([C,M,D])}},{key:"renderProgram",value:function(C,M){this.layerLifecycles.forEach(function(D){var G;return(G=D.beforeRender)===null||G===void 0?void 0:G.call(D)}),oe(F,"renderProgram",this)([C,M])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(C){var M;return(M=C.kill)===null||M===void 0?void 0:M.call(C)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),oe(F,"kill",this)([])}}])})(Xe),_=v[p],E=v[b],S=W({paths:d,headLengthRatio:Fe(_.length)?0:_.length,tailLengthRatio:Fe(E.length)?0:E.length},e.label),k=ai(S),A=function(){return{labelProgram:pl(r,null,t,S),labelBackgroundProgram:ol(r,n,t,{shaderConfig:k})}},P=new Zs(r,{paths:d,extremities:v,layers:h,nodeShapes:i,nodeLayers:o});return{edgeProgram:new y(r,null,t),createLabelPrograms:A,framePass:P}}function yl(r){return J(r)==="object"&&"uniforms"in r&&Array.isArray(r.uniforms)}function bl(r){return J(r)==="object"&&"uniforms"in r&&"attributes"in r&&"glsl"in r}function xl(r){return J(r)==="object"&&"uniforms"in r&&"attributes"in r&&"segments"in r}function _l(r){return J(r)==="object"&&"uniforms"in r&&"attributes"in r&&"length"in r}function Tl(r){return J(r)==="object"&&"uniforms"in r&&"attributes"in r&&"glsl"in r}function Sl(r){return J(r)==="object"&&"glsl"in r&&"name"in r&&!("uniforms"in r)}function El(r){return J(r)==="object"&&"glsl"in r&&"name"in r&&!("uniforms"in r)}function wl(r){return J(r)==="object"&&"glsl"in r&&"name"in r&&!("uniforms"in r)}function Al(r){if(yl(r))return r;if(Sl(r))return{name:r.name,glsl:r.glsl,inradiusFactor:r.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(r)))}function Dl(r){if(bl(r))return r;if(ro(r))return{name:r.name,glsl:r.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(r)))}function Rl(r){if(xl(r))return r;if(El(r))return{name:r.name,glsl:r.glsl,segments:r.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(r)))}function kl(r){if(Tl(r))return r;if(ao(r))return{name:r.name,glsl:r.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(r)))}function Ll(r){if(_l(r))return r;if(wl(r))return{name:r.name,glsl:r.glsl,length:r.length,widthFactor:r.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(r)))}function ii(r){var n,t,e=(n=r==null?void 0:r.shapes)!==null&&n!==void 0?n:Sn.shapes,a=(t=r==null?void 0:r.layers)!==null&&t!==void 0?t:Sn.layers,i=e.map(Al),o=a.map(Dl);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function Cl(r){var n,t,e,a=(n=r==null?void 0:r.paths)!==null&&n!==void 0?n:Ht.paths,i=(t=r==null?void 0:r.extremities)!==null&&t!==void 0?t:Ht.extremities,o=(e=r==null?void 0:r.layers)!==null&&e!==void 0?e:Ht.layers,s=a.map(Rl),l=i.map(Ll).filter(function(d){return d!==null}),u=o.map(kl);if(s.length===0)throw new Error("At least one edge path must be specified.");if(u.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:u}}function oi(r,n){var t={},e=U(r),a;try{for(e.s();!(a=e.n()).done;){var i=a.value;i.variables&&Object.assign(t,i.variables)}}catch(o){e.e(o)}finally{e.f()}return Object.assign(t,n||{}),t}function Pl(r,n,t,e,a){var i=ii(e),o=i.shapes,s=i.layers,l=oi(o,e==null?void 0:e.variables),u=Cs(r,n,t,{shapes:o,layers:s,label:e==null?void 0:e.label,backdrop:e==null?void 0:e.backdrop,labelAttachments:e==null?void 0:e.labelAttachments},a);return W(W({},u),{},{variables:l})}function Gl(r,n,t,e,a,i){var o=Cl(e),s=o.paths,l=o.extremities,u=o.layers,d=ii(i),h=d.shapes,f=d.layers,c=oi(s,e==null?void 0:e.variables),v=ml(r,n,t,{paths:s,extremities:l,layers:u,defaultHead:e==null?void 0:e.defaultHead,defaultTail:e==null?void 0:e.defaultTail,label:e==null?void 0:e.label},a,h,f);return W(W({},v),{},{variables:c,paths:s})}var Nl=2;function Fl(r,n,t){var e=arguments.length>3&&arguments[3]!==void 0?arguments[3]:Nl,a=n.canvas,i=a.width,o=a.height,s=t.x,l=t.y,u=t.rowHeight,d=t.maxRowWidth,h={},f=[],c=U(r),v;try{for(c.s();!(v=c.n()).done;){var g=v.value,m=g.width+e,p=g.height+e,b=s+m>i,T=b?l+u:l;if(m>i||T+p>o){f.push(g);continue}b&&(d=Math.max(d,s),s=0,l+=u,u=p),g.draw(n,s,l),h[g.key]={x:s,y:l,width:g.width,height:g.height},s+=m,u=Math.max(u,p)}}catch(x){c.e(x)}finally{c.f()}return d=Math.max(d,s),{atlas:h,cursor:{x:s,y:l,rowHeight:u,maxRowWidth:d},remaining:f}}function fe(r,n,t,e){var a=Object.defineProperty;try{a({},"",{})}catch{a=0}fe=function(i,o,s,l){function u(d,h){fe(i,d,function(f){return this._invoke(d,h,f)})}o?a?a(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(u("next",0),u("throw",1),u("return",2))},fe(r,n,t,e)}function pe(){/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */var r,n,t=typeof Symbol=="function"?Symbol:{},e=t.iterator||"@@iterator",a=t.toStringTag||"@@toStringTag";function i(c,v,g,m){var p=v&&v.prototype instanceof s?v:s,b=Object.create(p.prototype);return fe(b,"_invoke",(function(T,x,y){var _,E,S,k=0,A=y||[],P=!1,L={p:0,n:0,v:r,a:F,f:F.bind(r,4),d:function(R,C){return _=R,E=0,S=r,L.n=C,o}};function F(R,C){for(E=R,S=C,n=0;!P&&k&&!M&&n<A.length;n++){var M,D=A[n],G=L.p,N=D[2];R>3?(M=N===C)&&(S=D[(E=D[4])?5:(E=3,3)],D[4]=D[5]=r):D[0]<=G&&((M=R<2&&G<D[1])?(E=0,L.v=C,L.n=D[1]):G<N&&(M=R<3||D[0]>C||C>N)&&(D[4]=R,D[5]=C,L.n=N,E=0))}if(M||R>1)return o;throw P=!0,C}return function(R,C,M){if(k>1)throw TypeError("Generator is already running");for(P&&C===1&&F(C,M),E=C,S=M;(n=E<2?r:S)||!P;){_||(E?(E>1&&(L.n=E<3?-1:S),F(E,S)):L.v=S);try{if(k=2,_){if(E||(R="next"),n=_[R]){if(!(n=n.call(_,S)))throw TypeError("iterator result is not an object");if(!n.done)return n;S=n.value,E<2&&(E=0)}else E===1&&(n=_.return)&&n.call(_),E<2&&(S=TypeError("The iterator does not provide a '"+R+"' method"),E=1);_=r}else if((n=(P=L.n<0)?S:T.call(x,L))!==o)break}catch(D){_=r,E=1,S=D}finally{k=1}}return{value:n,done:P}}})(c,g,m),!0),b}var o={};function s(){}function l(){}function u(){}n=Object.getPrototypeOf;var d=[][e]?n(n([][e]())):(fe(n={},e,function(){return this}),n),h=u.prototype=s.prototype=Object.create(d);function f(c){return Object.setPrototypeOf?Object.setPrototypeOf(c,u):(c.__proto__=u,fe(c,a,"GeneratorFunction")),c.prototype=Object.create(h),c}return l.prototype=u,fe(h,"constructor",u),fe(u,"constructor",l),l.displayName="GeneratorFunction",fe(u,a,"GeneratorFunction"),fe(h),fe(h,a,"Generator"),fe(h,e,function(){return this}),fe(h,"toString",function(){return"[object Generator]"}),(pe=function(){return{w:i,m:f}})()}function Wr(r,n,t,e,a,i,o){try{var s=r[i](o),l=s.value}catch(u){return void t(u)}s.done?n(l):Promise.resolve(l).then(e,a)}function at(r){return function(){var n=this,t=arguments;return new Promise(function(e,a){var i=r.apply(n,t);function o(l){Wr(i,e,a,o,s,"next",l)}function s(l){Wr(i,e,a,o,s,"throw",l)}o(void 0)})}}var Ut=new Map,Or=!1;function Il(r){return new Promise(function(n,t){var e=new FileReader;e.onload=function(){return n(e.result)},e.onerror=t,e.readAsDataURL(r)})}function zl(r){if(!Ut.has(r)){var n=fetch(r).then(function(t){return t.blob()}).then(Il).catch(function(){return Ut.delete(r),null});Ut.set(r,n)}return Ut.get(r)}function Ml(r){return Cn.apply(this,arguments)}function Cn(){return Cn=at(pe().m(function r(n){var t,e,a;return pe().w(function(i){for(;;)switch(i.n){case 0:return t=document.createElement("div"),t.innerHTML=n,e=Array.from(t.querySelectorAll("img[src]")),a=e.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(a.map((function(){var o=at(pe().m(function s(l){var u;return pe().w(function(d){for(;;)switch(d.n){case 0:return d.n=1,zl(l.getAttribute("src"));case 1:u=d.v,u&&l.setAttribute("src",u);case 2:return d.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,t.innerHTML)}},r)})),Cn.apply(this,arguments)}function si(r){return Pn.apply(this,arguments)}function Pn(){return Pn=at(pe().m(function r(n){var t,e,a,i,o,s,l,u,d,h,f,c,v,g=arguments;return pe().w(function(m){for(;;)switch(m.n){case 0:if(t=g.length>1&&g[1]!==void 0?g[1]:1,e=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,a=new DOMParser,i=a.parseFromString(e,"image/svg+xml"),o=i.querySelector("svg"),o){m.n=1;break}return m.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(u=o.getAttribute("viewBox"),u&&(d=u.trim().split(/[\s,]+/),s=parseFloat(d[2]),l=parseFloat(d[3]))),!(!(s>0)||!(l>0))){m.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions — skipped."),m.a(2,null);case 2:return h=Math.ceil(s*t),f=Math.ceil(l*t),c=new Blob([e],{type:"image/svg+xml"}),v=URL.createObjectURL(c),m.a(2,new Promise(function(p){var b=new Image;b.onload=function(){var T=document.createElement("canvas");T.width=h,T.height=f,T.getContext("2d").drawImage(b,0,0,h,f),URL.revokeObjectURL(v);try{T.getContext("2d").getImageData(0,0,1,1)}catch(x){if(x instanceof DOMException&&x.name==="SecurityError"){Or||(Or=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),p(null);return}throw x}p(T)},b.onerror=function(){URL.revokeObjectURL(v),p(null)},b.src=v}))}},r)})),Pn.apply(this,arguments)}function Ul(r,n){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(n?"<style>".concat(n,"</style>"):"")+r,document.body.appendChild(t);var e=t.getBoundingClientRect(),a=e.width,i=e.height;return document.body.removeChild(t),{width:Math.ceil(a),height:Math.ceil(i)}}function Wl(r,n,t,e){return Gn.apply(this,arguments)}function Gn(){return Gn=at(pe().m(function r(n,t,e,a){var i,o,s,l,u,d,h,f,c=arguments;return pe().w(function(v){for(;;)switch(v.n){case 0:return i=c.length>4&&c[4]!==void 0?c[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,v.n=1,Ml(o);case 1:return s=v.v,(e==null||a==null)&&(l=Ul(s,t),e=e??l.width,a=a??l.height),u=Math.ceil(e*i),d=Math.ceil(a*i),h=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(u,'" height="').concat(d,'" viewBox="0 0 ').concat(e," ").concat(a,'">')+'<foreignObject width="'.concat(e,'" height="').concat(a,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(h).concat(s,"</body>")+"</foreignObject></svg>",v.a(2,si(f,1))}},r)})),Gn.apply(this,arguments)}function Ol(r){return Nn.apply(this,arguments)}function Nn(){return Nn=at(pe().m(function r(n){var t,e=arguments,a;return pe().w(function(i){for(;;)switch(i.n){case 0:t=e.length>1&&e[1]!==void 0?e[1]:1,a=n.type,i.n=a==="canvas"?1:a==="svg"?2:a==="html"?3:4;break;case 1:return i.a(2,n.canvas);case 2:return i.a(2,si(n.svg,t));case 3:return i.a(2,Wl(n.html,n.css,n.width,n.height,t));case 4:return i.a(2)}},r)})),Nn.apply(this,arguments)}var Ke=2048,Bl=(function(){function r(n,t,e){K(this,r),w(this,"cache",new Map),w(this,"pending",new Set),w(this,"atlas",{}),w(this,"glTexture",null),w(this,"dirty",!0),this.gl=n,this.renderers=t,this.scheduleRender=e,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=Ke,this.packCanvas.height=Ke,this.packCtx=this.packCanvas.getContext("2d")}return Z(r,[{key:"renderAttachment",value:function(t,e,a){var i=this,o="".concat(t,":").concat(e);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[e];if(s){var l=s(a);if(l){this.pending.add(o);var u=a.pixelRatio;Promise.resolve(l).then((function(){var d=at(pe().m(function h(f){var c;return pe().w(function(v){for(;;)switch(v.n){case 0:if(i.pending.has(o)){v.n=1;break}return v.a(2);case 1:if(i.pending.delete(o),f){v.n=2;break}return v.a(2);case 2:return v.n=3,Ol(f,u);case 3:if(c=v.v,!(!c||c.width===0||c.height===0)){v.n=4;break}return v.a(2);case 4:i.cache.set(o,{image:c,width:c.width,height:c.height}),i.dirty=!0,i.scheduleRender();case 5:return v.a(2)}},h)}));return function(h){return d.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var t=[];if(this.cache.forEach(function(u,d){t.push({key:d,width:u.width,height:u.height,draw:function(f,c,v){f.drawImage(u.image,c,v)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var e={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,Ke,Ke);var a=Fl(t,this.packCtx,e),i=a.atlas,o=a.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(Ke,"x").concat(Ke," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Jn),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(t){if(this.glTexture){var e=this.gl;e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(t,e){var a="".concat(t,":").concat(e);return this.atlas[a]||null}},{key:"invalidateNode",value:function(t){var e="".concat(t,":"),a=U(this.cache.keys()),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;o.startsWith(e)&&(this.cache.delete(o),this.dirty=!0)}}catch(d){a.e(d)}finally{a.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;u.startsWith(e)&&this.pending.delete(u)}}catch(d){s.e(d)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),$l=(function(){function r(n){K(this,r),w(this,"buckets",new Map),w(this,"keyDepth",new Map);var t=U(n),e;try{for(t.s();!(e=t.n()).done;){var a=e.value;this.buckets.set(a,new Set)}}catch(i){t.e(i)}finally{t.f()}}return Z(r,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,e){var a,i=this.keyDepth.get(t);if(i!==e){var o=this.buckets.get(e);if(!o)throw new Error('Sigma: "'.concat(e,'" is not a declared depth layer'));i!==void 0&&((a=this.buckets.get(i))===null||a===void 0||a.delete(t)),o.add(t),this.keyDepth.set(t,e)}}},{key:"remove",value:function(t){var e=this.keyDepth.get(t);e!==void 0&&(this.buckets.get(e).delete(t),this.keyDepth.delete(t))}},{key:"clearAll",value:function(){var t=U(this.buckets.values()),e;try{for(t.s();!(e=t.n()).done;){var a=e.value;a.clear()}}catch(i){t.e(i)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,e){var a=this.buckets.get(t);if(!a||a.size===0)return[];for(var i=q(a),o=!1,s=e(i[0]),l=1,u=i.length;l<u;l++)if(e(i[l])!==s){o=!0;break}return o&&i.sort(function(d,h){return e(d)-e(h)}),i}}])})(),Hl=(function(r){function n(t,e){return K(this,n),se(this,n,[t,2,e])}return le(n,r),Z(n,[{key:"updateNode",value:function(e,a,i,o,s,l,u,d){var h=this.indexMap.get(e);if(h===void 0)throw new Error('Node "'.concat(e,'" not allocated in NodeDataTexture'));var f=yt(d),c=te(f,4),v=c[0],g=c[1],m=c[2],p=c[3],b=h*2*4;this.data[b]=a,this.data[b+1]=i,this.data[b+2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=u,this.data[b+6]=v*65536+g*256+m,this.data[b+7]=p/255,this.markDirty(h)}}])})(Zn),jl=1024,Vl=1.5,Br=(function(){function r(n,t){var e;if(K(this,r),w(this,"texture",null),w(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((e=t.initialCapacity)!==null&&e!==void 0?e:jl);var a=this.computeDimensions(this.capacity);this.textureWidth=a.width,this.textureHeight=a.height,this.create()}return Z(r,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var e=Math.min(t,this.maxTextureSize),a=Math.ceil(t/e);return{width:e,height:a}}},{key:"create",value:function(){var t=this.gl,e=this.channels===1?t.R32F:t.RGBA32F,a=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,e,this.textureWidth,this.textureHeight,0,a,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(!(t<=this.capacity)){var e=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*Vl));var a=this.computeDimensions(this.capacity);this.textureWidth=a.width,this.textureHeight=a.height,this.texture&&e.deleteTexture(this.texture),this.framebuffer&&e.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var e=this.gl;e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;this.texture&&(t.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(t.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),ql=(function(r){function n(t,e){return K(this,n),se(this,n,[t,2,e])}return le(n,r),Z(n,[{key:"setExtremities",value:function(e,a,i){var o=e*this.TEXELS_PER_ITEM*4;this.data[o+0]=a,this.data[o+1]=i,this.markDirty(e)}},{key:"getSourceIndex",value:function(e){return this.data[e*this.TEXELS_PER_ITEM*4]}},{key:"getTargetIndex",value:function(e){return this.data[e*this.TEXELS_PER_ITEM*4+1]}},{key:"updateEdge",value:function(e,a,i,o){var s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0,l=arguments.length>5&&arguments[5]!==void 0?arguments[5]:0,u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,d=e*this.TEXELS_PER_ITEM*4;this.data[d+2]=a,this.data[d+3]=0,this.data[d+4]=i,this.data[d+5]=o,this.data[d+6]=s,this.data[d+7]=(l&15)<<4|u&15,this.markDirty(e)}}])})(Zn);function Xl(r,n){if(r==null)return{};var t={};for(var e in r)if({}.hasOwnProperty.call(r,e)){if(n.indexOf(e)!==-1)continue;t[e]=r[e]}return t}function $r(r,n){if(r==null)return{};var t,e,a=Xl(r,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(r);for(e=0;e<i.length;e++)t=i[e],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(r,t)&&(a[t]=r[t])}return a}var Yl=["factor"],Kl=["factor"],Hr=1.5,gn={x:.5,y:.5,angle:0,ratio:1},jr=(function(r){function n(){var t;K(this,n);for(var e=arguments.length,a=new Array(e),i=0;i<e;i++)a[i]=arguments[i];return t=se(this,n,q(a)),w(t,"minRatio",null),w(t,"maxRatio",null),w(t,"enabled",!0),w(t,"enabledZooming",!0),w(t,"enabledPanning",!0),w(t,"enabledRotation",!0),w(t,"constrainState",null),w(t,"state",W({},gn)),w(t,"previousState",W({},gn)),w(t,"nextFrame",null),w(t,"currentAnimationFrom",null),w(t,"currentAnimationTo",null),w(t,"animationCallback",null),t}return le(n,r),Z(n,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return W({},this.state)}},{key:"getPreviousState",value:function(){return W({},this.previousState)}},{key:"getBoundedRatio",value:function(e){var a=e;return typeof this.minRatio=="number"&&(a=Math.max(a,this.minRatio)),typeof this.maxRatio=="number"&&(a=Math.min(a,this.maxRatio)),a}},{key:"validateState",value:function(e){var a=this.getState();return this.enabledPanning&&typeof e.x=="number"&&(a.x=e.x),this.enabledPanning&&typeof e.y=="number"&&(a.y=e.y),this.enabledZooming&&typeof e.ratio=="number"&&(a.ratio=this.getBoundedRatio(e.ratio)),this.enabledRotation&&typeof e.angle=="number"&&(a.angle=e.angle),this.constrainState?this.constrainState(a):a}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(e){if(!this.enabled)return this;var a=this.validateState(e);return Go(this.state,a)?this:(this.previousState=this.state,this.state=a,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(e){return this.setState(e(this.getState())),this}},{key:"animate",value:function(e,a){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(e,W(W({},zo),a),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=e.factor,i=a===void 0?Hr:a,o=$r(e,Yl);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=e.factor,i=a===void 0?Hr:a,o=$r(e,Kl);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(e){return this.animate(gn,e)}},{key:"runAnimation",value:function(e,a,i){var o=this,s=ka(a.easing),l=Date.now(),u=this.getState(),d=this.validateState(e),h=function(){if(!o.enabled){o.cancelAnimation();return}var c=a.duration>0?(Date.now()-l)/a.duration:1;if(c>=1){o.nextFrame=null,o.setState(d),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var v=s(c);o.setState({x:u.x+(d.x-u.x)*v,y:u.y+(d.y-u.y)*v,angle:u.angle+(d.angle-u.angle)*v,ratio:u.ratio+(d.ratio-u.ratio)*v}),o.nextFrame=requestAnimationFrame(h)};this.cancelAnimation(),this.currentAnimationFrom=u,this.currentAnimationTo=d,this.animationCallback=i,this.emit("animationStart",{from:u,to:d}),h()}},{key:"resolveAnimation",value:function(){var e=this.animationCallback;this.animationCallback=null,e&&e()}},{key:"emitAnimationEnd",value:function(e){var a=this.currentAnimationFrom,i=this.currentAnimationTo;!a||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:a,to:i,completed:e}))}}],[{key:"from",value:function(e){var a=new n;return a.setState(e)}}])})($n);function ge(r,n){var t=n.getBoundingClientRect();return{x:r.clientX-t.left,y:r.clientY-t.top}}function we(r,n){var t=W(W({},ge(r,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:r});return t}function We(r){var n="x"in r?r:W(W({},r.touches[0]||r.previousTouches[0]),{},{original:r.original,sigmaDefaultPrevented:r.sigmaDefaultPrevented,preventSigmaDefault:function(){r.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function Zl(r,n){var t=we(r,n);return t.delta=li(r),t}var Ql=2;function Vt(r){for(var n=[],t=0,e=Math.min(r.length,Ql);t<e;t++)n.push(r[t]);return n}function ft(r,n,t){var e={touches:Vt(r.touches).map(function(a){return ge(a,t)}),previousTouches:n.map(function(a){return ge(a,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0},original:r};return e}function li(r){if(typeof r.deltaY<"u")return r.deltaY*-3/360;if(typeof r.detail<"u")return r.detail/-9;throw new Error("Captor: could not extract delta from event.")}var ui=(function(r){function n(t,e){var a;return K(this,n),a=se(this,n),a.container=t,a.renderer=e,a}return le(n,r),Z(n)})($n),Jl=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],eu=Jl.reduce(function(r,n){return W(W({},r),{},w({},n,Hn[n]))},{});function gt(r){return r instanceof PointerEvent&&r.pointerType==="touch"}var tu=(function(r){function n(t,e){var a;return K(this,n),a=se(this,n,[t,e]),w(a,"enabled",!0),w(a,"draggedEvents",0),w(a,"downStartTime",null),w(a,"lastMouseX",null),w(a,"lastMouseY",null),w(a,"isMouseDown",!1),w(a,"isMoving",!1),w(a,"isPanningStage",!1),w(a,"movingTimeout",null),w(a,"startCameraState",null),w(a,"clicks",0),w(a,"doubleClickTimeout",null),w(a,"isRightMouseDown",!1),w(a,"startRotationAngle",null),w(a,"startCameraAngle",null),w(a,"currentWheelDirection",0),w(a,"lastWheelAnimationId",0),w(a,"settings",eu),a.handleRightClick=a.handleRightClick.bind(a),a.handleDown=a.handleDown.bind(a),a.handleUp=a.handleUp.bind(a),a.handleMove=a.handleMove.bind(a),a.handleWheel=a.handleWheel.bind(a),a.handleLeave=a.handleLeave.bind(a),a.handleEnter=a.handleEnter.bind(a),t.addEventListener("contextmenu",a.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",a.handleDown,{capture:!1}),t.addEventListener("wheel",a.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",a.handleLeave,{capture:!1}),t.addEventListener("pointerenter",a.handleEnter,{capture:!1}),document.addEventListener("pointermove",a.handleMove,{capture:!1}),document.addEventListener("pointerup",a.handleUp,{capture:!1}),a}return le(n,r),Z(n,[{key:"kill",value:function(){var e=this.container;e.removeEventListener("contextmenu",this.handleRightClick),e.removeEventListener("pointerdown",this.handleDown),e.removeEventListener("wheel",this.handleWheel),e.removeEventListener("pointerleave",this.handleLeave),e.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(e){var a=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(e);setTimeout(function(){a.clicks=0,a.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",we(e,this.container))}}},{key:"handleRightClick",value:function(e){this.enabled&&(this.settings.enableCameraMouseRotation&&e.preventDefault(),this.emit("rightClick",we(e,this.container)))}},{key:"handleDoubleClick",value:function(e){if(this.enabled){e.preventDefault(),e.stopPropagation();var a=we(e,this.container);if(this.emit("doubleClick",a),!a.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(ge(e,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(e){if(!(!this.enabled||gt(e))){if(e.button===0){this.startCameraState=this.renderer.getCamera().getState();var a=ge(e,this.container),i=a.x,o=a.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(e.button===2&&this.settings.enableCameraMouseRotation){var s=ge(e,this.container),l=s.x,u=s.y,d=this.container.offsetWidth/2,h=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(u-h,l-d),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",we(e,this.container))}}},{key:"handleUp",value:function(e){var a=this;if(!(!this.enabled||gt(e)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",we(e,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=ge(e,this.container),s=o.x,l=o.y,u=i.getState(),d=i.getPreviousState();this.isMoving?i.animate({x:u.x+this.settings.inertiaRatio*(u.x-d.x),y:u.y+this.settings.inertiaRatio*(u.y-d.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&i.setState({x:u.x,y:u.y}),this.isMoving=!1,setTimeout(function(){var h=a.draggedEvents>0;a.draggedEvents=0;var f=a.renderer.getSetting("hideEdgesOnMove")||a.renderer.getSetting("hideLabelsOnMove");h&&f&&a.renderer.refresh()},0),this.emit("mouseup",we(e,this.container)),(e.target===this.container||e.composedPath()[0]===this.container)&&this.handleClick(e)}}},{key:"handleMove",value:function(e){var a=this;if(!(!this.enabled||gt(e))){var i=we(e,this.container);if(this.emit("mousemovebody",i),(e.target===this.container||e.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){a.movingTimeout=null,a.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=ge(e,this.container),l=s.x,u=s.y,d=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),h=this.renderer.viewportToFramedGraph({x:l,y:u}),f=d.x-h.x,c=d.y-h.y,v=o.getState(),g=v.x+f,m=v.y+c;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:g,y:m}),this.lastMouseX=l,this.lastMouseY=u,e.preventDefault(),e.stopPropagation()}if(this.isRightMouseDown){var p=ge(e,this.container),b=p.x,T=p.y,x=this.container.offsetWidth/2,y=this.container.offsetHeight/2,_=Math.atan2(T-y,b-x),E=_-this.startRotationAngle,S=this.renderer.getCamera();S.setState({angle:this.startCameraAngle+E}),e.preventDefault(),e.stopPropagation()}}}}},{key:"handleLeave",value:function(e){gt(e)||this.emit("mouseleave",we(e,this.container))}},{key:"handleEnter",value:function(e){gt(e)||this.emit("mouseenter",we(e,this.container))}},{key:"handleWheel",value:function(e){var a=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=Zl(e,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!e.ctrlKey&&!e.metaKey){this.renderer._showGestureHint("wheel");return}var l=li(e);if(l){e.preventDefault(),e.stopPropagation();var u=i.getState().ratio,d=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,h=i.getBoundedRatio(u*d),f=l>0?1:-1,c=Date.now();if(u!==h&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&c-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var v=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(ge(e,this.container),h),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){a.lastWheelAnimationId===v&&(a.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=c}}}}}}},{key:"setSettings",value:function(e){this.settings=e}}])})(ui),nu=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],ru=nu.reduce(function(r,n){return W(W({},r),{},w({},n,Hn[n]))},{}),au=(function(r){function n(t,e){var a;return K(this,n),a=se(this,n,[t,e]),w(a,"enabled",!0),w(a,"isMoving",!1),w(a,"hasMoved",!1),w(a,"isPanningStage",!1),w(a,"isZoomingStage",!1),w(a,"touchMode",0),w(a,"startTouchesPositions",[]),w(a,"lastTouches",[]),w(a,"lastTap",null),w(a,"settings",ru),a.handleStart=a.handleStart.bind(a),a.handleLeave=a.handleLeave.bind(a),a.handleMove=a.handleMove.bind(a),t.addEventListener("touchstart",a.handleStart,{capture:!1}),t.addEventListener("touchcancel",a.handleLeave,{capture:!1}),document.addEventListener("touchend",a.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",a.handleMove,{capture:!1,passive:!1}),a}return le(n,r),Z(n,[{key:"kill",value:function(){var e=this.container;e.removeEventListener("touchstart",this.handleStart),e.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(e){var a=this.settings.gestureTarget;return a==="graph"?!0:a==="page"?!1:e>=2}},{key:"syncStageFlags",value:function(){var e=this.touchMode===1&&this.hasMoved,a=this.touchMode===2;e!==this.isPanningStage&&(this.isPanningStage=e,this.renderer._setPanning(e)),a!==this.isZoomingStage&&(this.isZoomingStage=a,this.renderer._setZooming(a))}},{key:"handleStart",value:function(e){var a=this;if(this.enabled){var i=Vt(e.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(c){return ge(c,a.container)}),this.touchMode===2){var o=te(this.startTouchesPositions,2),s=o[0],l=s.x,u=s.y,d=o[1],h=d.x,f=d.y;this.startTouchesAngle=Math.atan2(f-u,h-l),this.startTouchesDistance=Math.sqrt(Math.pow(h-l,2)+Math.pow(f-u,2))}this.syncStageFlags(),this.emit("touchdown",ft(e,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,e.cancelable&&(this.doesCapture(e.touches.length)||this.renderer._hasNodeDrag())&&e.preventDefault()}}},{key:"handleLeave",value:function(e){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(e.cancelable&&this.doesCapture(this.touchMode)&&e.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(e.touches.length===1){this.handleStart(e);break}case 1:if(this.isMoving){var a=this.renderer.getCamera(),i=a.getState(),o=a.getPreviousState();a.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",ft(e,this.lastTouches,this.container)),!e.touches.length){var s=ge(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],u=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!e.touches.length&&u<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var d=ft(e,this.lastTouches,this.container);if(this.emit("doubletap",d),this.lastTap=null,!d.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var h=this.renderer.getCamera(),f=h.getBoundedRatio(h.getState().ratio/this.settings.doubleClickZoomingRatio);h.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var c=ft(e,this.lastTouches,this.container);this.emit("tap",c),this.lastTap={time:Date.now(),position:c.touches[0]||c.previousTouches[0]}}}this.lastTouches=Vt(e.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(e){var a=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(e.touches.length);i&&e.preventDefault();var o=Vt(e.touches),s=o.map(function($){return ge($,a.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var u=ft(e,l,this.container);if(this.emit("touchmove",u),!u.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function($,Q){var V=a.startTouchesPositions[Q];return V&&($.x!==V.x||$.y!==V.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){a.isMoving=!1},this.settings.dragTimeout);var d=this.renderer.getCamera(),h=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var c=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),v=c.x,g=c.y,m=this.renderer.viewportToFramedGraph(s[0]),p=m.x,b=m.y;d.setState({x:h.x+v-p,y:h.y+g-b});break}case 2:{var T={x:.5,y:.5,angle:0,ratio:1},x=s[0],y=x.x,_=x.y,E=s[1],S=E.x,k=E.y,A=Math.atan2(k-_,S-y)-this.startTouchesAngle,P=Math.hypot(k-_,S-y)/this.startTouchesDistance,L=d.getBoundedRatio(h.ratio/P);T.ratio=L,T.angle=h.angle+A;var F=this.getDimensions(),R=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:h}),C=Math.min(F.width,F.height)-2*f,M=C/F.width,D=C/F.height,G=L/C,N=y-C/2/M,z=_-C/2/D,B=ma({x:N,y:z},T.angle);N=B.x,z=B.y,T.x=R.x-N*G,T.y=R.y+z*G,d.setState(T);break}}}}}},{key:"setSettings",value:function(e){this.settings=e}}])})(ui),iu=(function(){function r(n,t,e,a){K(this,r),w(this,"pendingNode",null),w(this,"session",null),this.graph=n,this.viewportToGraph=t,this.setNodesState=e,this.emit=a}return Z(r,[{key:"start",value:function(t,e,a,i,o){var s,l,u=a.getDraggedNodes(t),d=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:u,event:e,preventSigmaDefault:function(){d=!0}}),d)return!1;var h=this.graph,f=(s=a.getNodeDragPosition)!==null&&s!==void 0?s:function(T){return{x:h.getNodeAttribute(T,i),y:h.getNodeAttribute(T,o)}},c=new Map,v=U(u),g;try{for(v.s();!(g=v.n()).done;){var m=g.value;c.set(m,f(m))}}catch(T){v.e(T)}finally{v.f()}var p=a.dragPositionToAttributes,b=(l=a.setNodeDragPosition)!==null&&l!==void 0?l:p?function(T,x){return h.mergeNodeAttributes(T,p(x,T))}:function(T,x){h.setNodeAttribute(T,i,x.x),h.setNodeAttribute(T,o,x.y)};return this.session={node:t,allNodes:u,startPosition:this.viewportToGraph(e),startNodePositions:c,setPosition:b},this.setNodesState(u,{isDragged:!0}),!0}},{key:"applyMove",value:function(t){var e=this.session,a=e.allNodes,i=e.startNodePositions,o=e.startPosition,s=e.setPosition,l=this.viewportToGraph(t),u={x:l.x-o.x,y:l.y-o.y},d=U(a),h;try{for(d.s();!(h=d.n()).done;){var f=h.value,c=i.get(f);!c||!this.graph.hasNode(f)||s(f,{x:c.x+u.x,y:c.y+u.y})}}catch(v){d.e(v)}finally{d.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,e=t.node,a=t.allNodes;return this.setNodesState(a,{isDragged:!1}),this.session=null,{node:e,allNodes:a}}},{key:"removeNode",value:function(t){t===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===t?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(t)&&(this.session.allNodes=this.session.allNodes.filter(function(e){return e!==t}),this.session.startNodePositions.delete(t)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})(),ou=(function(){function r(n,t){K(this,r),w(this,"groups",new Map),this.graph=n,this.onGroupChanged=t}return Z(r,[{key:"getGroup",value:function(t,e){var a;return(a=this.groups.get(t<e?t:e))===null||a===void 0?void 0:a.get(t<e?e:t)}},{key:"setGroup",value:function(t,e,a){var i=t<e?t:e,o=t<e?e:t,s=this.groups.get(i);a?(s||this.groups.set(i,s=new Map),s.set(o,a)):s&&(s.delete(o),s.size===0&&this.groups.delete(i))}},{key:"sortGroup",value:function(t,e){var a=this;t.sort(function(i,o){var s=a.graph.source(i)===e||!a.graph.isDirected(i)?0:1,l=a.graph.source(o)===e||!a.graph.isDirected(o)?0:1;return s-l})}},{key:"register",value:function(t,e,a){var i,o=(i=this.getGroup(e,a))!==null&&i!==void 0?i:this.graph.edges(e,a).filter(function(s){return s!==t});o.includes(t)||o.push(t),!(o.length<2)&&(this.sortGroup(o,e<a?e:a),this.setGroup(e,a,o),this.onGroupChanged(o,o.length))}},{key:"unregister",value:function(t,e,a){var i=this.getGroup(e,a);if(i){var o=i.indexOf(t);o!==-1&&(i.splice(o,1),i.length<2&&this.setGroup(e,a,null),i.length>0&&this.onGroupChanged(i,i.length))}}},{key:"getSiblings",value:function(t,e,a){var i;return((i=this.getGroup(e,a))!==null&&i!==void 0?i:[]).filter(function(o){return o!==t})}},{key:"rebuild",value:function(t,e){this.groups.clear();for(var a=t.slice().sort(),i=new Set,o=1,s=a.length;o<s;o++)a[o]===a[o-1]&&i.add(a[o]);if(i.size!==0){for(var l=new Map,u=0,d=t.length;u<d;u++){var h=t[u];if(i.has(h)){var f=l.get(h);f||l.set(h,f=[]),f.push(e(u))}}var c=U(l.values()),v;try{for(c.s();!(v=c.n()).done;){var g=v.value,m=this.graph.source(g[0]),p=this.graph.target(g[0]);this.sortGroup(g,m<p?m:p),this.setGroup(m,p,g),this.onGroupChanged(g,g.length)}}catch(b){c.e(b)}finally{c.f()}}}},{key:"clear",value:function(){this.groups.clear()}}])})();function Vr(r,n){var t;if(r===!1||r==="extend"||r==="separate")return r;var e=r[n];return e!==void 0?e:(t=r.default)!==null&&t!==void 0?t:!1}function qr(r){return r===!1?!1:r==="extend"||r==="separate"?!0:Object.values(r).some(function(n){return n==="extend"||n==="separate"})}function Xr(r){return r==="separate"?!0:r===!1||r==="extend"?!1:r.default==="separate"?!0:Object.values(r).includes("separate")}var he={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,t,e){return n.setNodeState(t,{isHovered:e})},getCursor:function(n,t){var e;return(e=n.nodeDataCache[t])===null||e===void 0?void 0:e.cursor},isHitValid:function(n,t){var e;return((e=n.nodeDataCache[t])===null||e===void 0?void 0:e.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,t,e){return n.setEdgeState(t,{isHovered:e})},getCursor:function(n,t){var e,a,i;return(e=n.edgeData[(a=(i=n.edgeDataTexture)===null||i===void 0?void 0:i.getIndex(t))!==null&&a!==void 0?a:-1])===null||e===void 0?void 0:e.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return Xr(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return qr(n.settings.nodeLabelEvents)},setHover:function(n,t,e){return n.setNodeState(t,{isLabelHovered:e})},getCursor:function(n,t){var e;return(e=n.nodeDataCache[t])===null||e===void 0?void 0:e.labelCursor},resolveForVerb:function(n,t,e){var a=Vr(e.settings.nodeLabelEvents,t);return a===!1?null:a==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return Xr(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return qr(n.settings.edgeLabelEvents)},setHover:function(n,t,e){return n.setEdgeState(t,{isLabelHovered:e})},getCursor:function(n,t){var e,a,i;return(e=n.edgeData[(a=(i=n.edgeDataTexture)===null||i===void 0?void 0:i.getIndex(t))!==null&&a!==void 0?a:-1])===null||e===void 0?void 0:e.labelCursor},resolveForVerb:function(n,t,e){var a=Vr(e.settings.edgeLabelEvents,t);return a===!1?null:a==="extend"?{kind:"edge",key:n.key}:n}}},Ve=["node","edge","nodeLabel","edgeLabel"];function su(r){return{offsets:{node:1,edge:1,nodeLabel:1,edgeLabel:1},keys:{node:[],edge:[],nodeLabel:[],edgeLabel:[]},indexOf:r}}function Ie(r,n,t){var e,a=r.keys[n];if(a.length===0)return 0;var i=r.indexOf[(e=he[n].parent)!==null&&e!==void 0?e:n](t);return i>=0&&a[i]===t?r.offsets[n]+i:0}function Yr(r,n){var t=U(Ve),e;try{for(t.s();!(e=t.n()).done;){var a=e.value,i=n-r.offsets[a],o=r.keys[a];if(!(i<0||i>=o.length)){var s=o[i];return s===void 0?null:{kind:a,key:s}}}}catch(l){t.e(l)}finally{t.f()}return null}function Wt(r,n){var t=U(Ve),e;try{for(t.s();!(e=t.n()).done;){var a=e.value;(a===n||he[a].parent===n)&&(r.keys[a]=[])}}catch(u){t.e(u)}finally{t.f()}var i=1,o=U(Ve),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;if(l===n)break;i+=r.keys[l].length}}catch(u){o.e(u)}finally{o.f()}r.offsets[n]=i}function Kr(r,n,t){var e=r.keys[n];return e.push(t),r.offsets[n]+e.length-1}function Zr(r,n,t){var e=r.indexOf[n](t),a=r.keys[n];e>=0&&a[e]===t&&(a[e]=void 0)}function lu(r,n){var t=1,e=U(Ve),a;try{for(e.s();!(a=e.n()).done;){var i=a.value;he[i].parent===null&&(t=Math.max(t,r.offsets[i]+r.keys[i].length))}}catch(d){e.e(d)}finally{e.f()}var o=U(Ve),s;try{for(o.s();!(s=o.n()).done;){var l=s.value,u=he[l];u.parent!==null&&(r.offsets[l]=t,r.keys[l]=u.isEnabled(n)?r.keys[u.parent]:[],t+=r.keys[l].length)}}catch(d){o.e(d)}finally{o.f()}}function uu(r){return{offsets:W({},r.offsets),keys:W({},r.keys)}}function du(r,n){var t=U(Ve),e;try{for(t.s();!(e=t.n()).done;){var a=e.value,i=r.keys[a],o=n.keys[a];if(i.length!==o.length)return!1;if(i.length!==0){if(r.offsets[a]!==n.offsets[a])return!1;if(i!==o){for(var s=0,l=i.length;s<l;s++)if(i[s]!==o[s])return!1}}}}catch(u){t.e(u)}finally{t.f()}return!0}function Qr(r,n,t){he[n.kind].setHover(r,n.key,t)}function hu(r,n){return he[n.kind].getCursor(r,n.key)}function St(r,n){return"".concat(n).concat(he[r].eventSuffix)}function Et(r,n){return W(W({},n),{},w({},he[r.kind].payloadKey,r.key))}function cu(r,n,t){var e=he[n.kind].resolveForVerb;return e?e(n,t,r):n}function fu(r,n){var t=he[n.kind].isHitValid;return t?t(r,n.key):!0}function pn(r){return Ve.filter(function(n){return n===r||he[n].parent===r})}function di(r,n,t){return n&&(n=cu(r,n,t)),n&&!fu(r,n)&&(n=null),n}function vn(r,n,t){var e=t==="wheel"?r.stateManager.hovered:r.getHitAtPosition(n);return di(r,e,t)}function gu(r,n){return!r||!n?r===n:r.kind===n.kind&&r.key===n.key}function hi(r,n,t){var e={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},a=r.dragManager.session,i=a?{kind:"node",key:a.node}:di(r,n,"enter"),o=r.stateManager,s=o.hovered;gu(s,i)||(s&&(Qr(r,s,!1),r.emit(St(s.kind,"leave"),Et(s,e))),o.setHovered(i),i&&(Qr(r,i,!0),r.emit(St(i.kind,"enter"),Et(i,e))),r.updateContainerCursor())}function pu(r,n,t,e){e.handleResize=function(){return r.scheduleRender()},window.addEventListener("resize",e.handleResize),e.handleMove=function(i){r.hoverResolver.pointerMoved(We(i))},e.handleMoveBody=function(i){var o=We(i),s=r.dragManager;if(s.pendingNode&&!s.session){var l=r.nodeStyleAnalysis,u=l.xAttribute,d=l.yAttribute,h=r.settings;s.start(s.pendingNode,o,h,u||"x",d||"y"),s.pendingNode=null}s.session&&(s.applyMove(o),r.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),r.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},e.handleLeave=function(i){var o=We(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};r.hoverResolver.pointerLeft(),hi(r,null,o),r.emit("leaveStage",s)},e.handleEnter=function(i){var o=We(i);r.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var a=function(o){return function(s){var l=We(s),u={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},d=vn(r,l,o);if(d){r.emit(St(d.kind,o),Et(d,u));return}r.emit("".concat(o,"Stage"),u)}};e.handleClick=a("click"),e.handleRightClick=a("rightClick"),e.handleDoubleClick=a("doubleClick"),e.handleWheel=a("wheel"),e.handleDown=function(i){var o=We(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=vn(r,o,"down");if(l){l.kind==="node"&&r.settings.enableNodeDrag&&(r.dragManager.pendingNode=l.key),r.emit(St(l.kind,"down"),Et(l,s));return}r.emit("downStage",s)},e.handleUp=function(i){var o=We(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=r.dragManager.end();l&&r.emit("nodeDragEnd",W({node:l.node,allDraggedNodes:l.allNodes},s));var u=vn(r,o,"up");if(u){r.emit(St(u.kind,"up"),Et(u,s));return}r.emit("upStage",s)},n.on("mousemove",e.handleMove),n.on("mousemovebody",e.handleMoveBody),n.on("click",e.handleClick),n.on("rightClick",e.handleRightClick),n.on("doubleClick",e.handleDoubleClick),n.on("wheel",e.handleWheel),n.on("mousedown",e.handleDown),n.on("mouseup",e.handleUp),n.on("mouseleave",e.handleLeave),n.on("mouseenter",e.handleEnter),t.on("touchdown",e.handleDown),t.on("touchdown",e.handleMove),t.on("touchup",e.handleUp),t.on("touchmove",e.handleMove),t.on("tap",e.handleClick),t.on("doubletap",e.handleDoubleClick),t.on("touchmove",e.handleMoveBody)}function vu(r,n){var t=r.graph,e=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(a){var i,o=(i=a.hints)===null||i===void 0?void 0:i.attributes;if(!(o&&r.moveNodes(t.nodes(),o))){var s=!o||o.some(function(l){return e.has(l)});r.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})}},n.eachEdgeAttributesUpdatedGraphUpdate=function(a){var i,o=(i=a.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o==null?void 0:o.includes(l)});r.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(a){r.refresh({partialGraph:{nodes:[a.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(a){r.refresh({partialGraph:{nodes:[a.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(a){r.removeNode(a.key),r.scheduleProcess()},n.addEdgeGraphUpdate=function(a){var i=a.key;r.markNodesDirty([a.source,a.target]),r.edgeGroups.register(i,a.source,a.target);var o=r.edgeGroups.getSiblings(i,a.source,a.target);r.refresh({partialGraph:{edges:[i].concat(q(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(a){r.refresh({partialGraph:{edges:[a.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(a){var i=a.key;r.markNodesDirty([a.source,a.target]);var o=r.edgeGroups.getSiblings(i,a.source,a.target);r.edgeGroups.unregister(i,a.source,a.target),r.removeEdge(i);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;r.addEdge(u)}}catch(d){s.e(d)}finally{s.f()}r.scheduleProcess()},n.clearEdgesGraphUpdate=function(){r.clearEdgeState(),r.clearEdgeIndices(),r.refresh({schedule:!0})},n.clearGraphUpdate=function(){r.clearEdgeState(),r.clearNodeState(),r.clearEdgeIndices(),r.clearNodeIndices(),r.refresh({schedule:!0})},t.on("nodeAdded",n.addNodeGraphUpdate),t.on("nodeDropped",n.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",n.addEdgeGraphUpdate),t.on("edgeDropped",n.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",n.clearEdgesGraphUpdate),t.on("cleared",n.clearGraphUpdate)}function mu(r,n){r.removeListener("nodeAdded",n.addNodeGraphUpdate),r.removeListener("nodeDropped",n.dropNodeGraphUpdate),r.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),r.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),r.removeListener("edgeAdded",n.addEdgeGraphUpdate),r.removeListener("edgeDropped",n.dropEdgeGraphUpdate),r.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),r.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),r.removeListener("edgesCleared",n.clearEdgesGraphUpdate),r.removeListener("cleared",n.clearGraphUpdate)}var yu={x:.5,y:.5,angle:0,ratio:1},bu=8,xu=.001;function _u(r){var n=r.coords,t=r.nodeData,e=r.dimensions,a=r.stagePadding,i=r.zoomToSizeRatioFunction,o=r.itemSizesReference,s=r.minNodeSize,l=r.fitLabels,u=r.nodeLabelBox,d=Object.keys(n);if(!d.length)return r.extent;for(var h=i(1)||1,f=o==="positions",c=e.width,v=e.height,g=r.extent,m=0;m<bu;m++){for(var p=Rn(g),b={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},T=He(yu,e,b,a),x=Jr(T,p({x:0,y:0}),c,v),y=Jr(T,p({x:1,y:0}),c,v),_=Math.hypot(y.x-x.x,y.y-x.y)||1,E=1/0,S=-1/0,k=1/0,A=-1/0,P=0,L=d.length;P<L;P++){var F=d[P],R=t[F],C=Math.max(R.size/h*(f?_:1),s),M=-C,D=C,G=-C,N=C;if(l){var z=u(R,C);z&&(z.minX<M&&(M=z.minX),z.maxX>D&&(D=z.maxX),z.minY<G&&(G=z.minY),z.maxY>N&&(N=z.maxY))}var B=n[F],$=B.x,Q=B.y;E=Math.min(E,$+M/_),S=Math.max(S,$+D/_),k=Math.min(k,Q-N/_),A=Math.max(A,Q-G/_)}var V={x:[E,S],y:[k,A]},Y=Math.max(V.x[1]-V.x[0],V.y[1]-V.y[0])||1,ue=Math.max(Math.abs(V.x[0]-g.x[0]),Math.abs(V.x[1]-g.x[1]),Math.abs(V.y[0]-g.y[0]),Math.abs(V.y[1]-g.y[1]));if(g=V,ue/Y<xu)break}return g}function Jr(r,n,t,e){var a=wt(r,n);return{x:(1+a.x)*t/2,y:(1-a.y)*e/2}}var Tu=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),Su=1500,Eu=`.sigma-gesture-hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1em;
  background: #00000066;
  color: #ffffff;
  font-size: 1em;
  pointer-events: none;
  transition: opacity 0.1s;
}`;function ea(r){var n,t,e=At("style");e.textContent=r,document.head.appendChild(e);var a=((n=(t=e.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&n!==void 0?n:0)>0;return e.remove(),a}var Oe=null;function wu(){return Oe===null&&(Oe=Eu,ea("@scope {}")&&(Oe=`@scope {
`.concat(Oe,`
}`)),ea("@layer sigma-gesture-hint {}")&&(Oe=`@layer sigma-gesture-hint {
`.concat(Oe,`
}`))),Oe}var Au=(function(){function r(n){K(this,r),w(this,"hideTimeout",null),this.styleElement=At("style"),this.styleElement.textContent=wu(),n.appendChild(this.styleElement),this.element=At("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return Z(r,[{key:"show",value:function(t,e){var a=this,i=t==="touch"?e.sharedGestureTouchMessage:Tu?e.sharedGestureAppleWheelMessage:e.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){a.hideTimeout=null,a.element.style.opacity="0"},Su))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),Du=(function(){function r(n){K(this,r),w(this,"readBuffer",null),w(this,"fence",null),w(this,"result",new Uint8Array(4)),w(this,"generation",0),w(this,"readGeneration",0),w(this,"lastEvent",null),w(this,"active",!1),w(this,"dirty",!1),w(this,"rafId",null),w(this,"killed",!1),this.options=n}return Z(r,[{key:"pointerMoved",value:function(t){this.lastEvent=t,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var t=this.options,e=t.gl,a=t.getFrameBuffer,i=t.getPixelRatio,o=t.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=ya(e,s.x,s.y,i(),o()),u=te(l,2),d=u[0],h=u[1];this.readBuffer||(this.readBuffer=e.createBuffer()),e.bindFramebuffer(e.FRAMEBUFFER,a()),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.readBuffer),e.bufferData(e.PIXEL_PACK_BUFFER,4,e.STREAM_READ),e.readPixels(d,h,1,1,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.fence=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var e=this;this.rafId=requestAnimationFrame(function(){e.rafId=null,e.poll(t)})}},{key:"poll",value:function(t){var e=this.options,a=e.gl,i=e.onIndex;if(!(this.killed||!this.fence)){var o=a.clientWaitSync(this.fence,0,0);if(o===a.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(a.deleteSync(this.fence),this.fence=null,o!==a.WAIT_FAILED&&this.readGeneration===this.generation){a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.getBufferSubData(a.PIXEL_PACK_BUFFER,0,this.result),a.bindBuffer(a.PIXEL_PACK_BUFFER,null);var s=te(this.result,4),l=s[0],u=s[1],d=s[2],h=s[3];this.active&&i(_a(l,u,d,h),t)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var t=this.options.gl;this.fence&&t.deleteSync(this.fence),this.fence=null,this.readBuffer&&t.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),ta=(function(){function r(n,t){K(this,r),this.key=n,this.size=t}return Z(r,null,[{key:"compare",value:function(t,e){return t.size>e.size?-1:t.size<e.size||t.key>e.key?1:-1}}])})(),Ot=(function(){function r(){K(this,r),w(this,"width",0),w(this,"height",0),w(this,"cellSize",0),w(this,"columns",0),w(this,"rows",0),w(this,"cells",{})}return Z(r,[{key:"resizeAndClear",value:function(t,e){this.width=t.width,this.height=t.height,this.cellSize=e,this.columns=Math.ceil(t.width/e),this.rows=Math.ceil(t.height/e),this.cells={}}},{key:"getIndex",value:function(t){var e=Math.floor(t.x/this.cellSize),a=Math.floor(t.y/this.cellSize);return a*this.columns+e}},{key:"add",value:function(t,e,a){var i=new ta(t,e),o=this.getIndex(a),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var t in this.cells){var e=this.cells[t];e.sort(ta.compare)}}},{key:"getLabelsToDisplay",value:function(t,e,a){var i=this.cellSize*this.cellSize,o=i/t/t,s=o*e/i,l=Math.ceil(s),u=[];if(a)for(var d=Math.max(0,Math.floor(a.x1/this.cellSize)),h=Math.min(this.columns-1,Math.floor(a.x2/this.cellSize)),f=Math.max(0,Math.floor(a.y1/this.cellSize)),c=Math.min(this.rows-1,Math.floor(a.y2/this.cellSize)),v=f;v<=c;v++)for(var g=d;g<=h;g++){var m=v*this.columns+g,p=this.cells[m];if(p)for(var b=0;b<Math.min(l,p.length);b++)u.push(p[b].key)}else for(var T in this.cells)for(var x=this.cells[T],y=0;y<Math.min(l,x.length);y++)u.push(x[y].key);return u}}])})();function Ru(r){var n=r.graph,t=r.hoveredNode,e=r.highlightedNodes,a=r.displayedNodeLabels,i=new Set,o=new Set(e);t&&o.add(t);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;n.hasNode(u)&&n.forEachEdge(u,function(c){i.add(c)})}}catch(c){s.e(c)}finally{s.f()}var d=U(a),h;try{var f=function(){var v=h.value;if(o.has(v))return 1;n.forEachEdge(v,function(g,m,p,b){var T=p===v?b:p;a.has(T)&&i.add(g)})};for(d.s();!(h=d.n()).done;)f()}catch(c){d.e(c)}finally{d.f()}return Array.from(i)}var Ze=150,Qe=50,ku={both:0,node:1,label:2},Lu={over:0,above:1,below:2,auto:3},Cu=3,Pu=(function(){function r(n){K(this,r),w(this,"labelGrid",new Ot),w(this,"edgeAnchorGrid",new Ot),w(this,"displayedNodeLabels",new Set),w(this,"displayedEdgeLabels",new Set),w(this,"edgeLabelCandidates",[]),w(this,"renderedNodeLabels",new Set),w(this,"labelSizeCache",new Map),w(this,"framePassPoints",new Float32Array(0)),w(this,"labelsDirty",!0),this.internals=n}return Z(r,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Ot,this.edgeAnchorGrid=new Ot}},{key:"processWebGLLabels",value:function(t){for(var e,a=this.internals,i=a.labelProgram,o=a.primitives,s=a.nodeDataCache,l=(o==null||(e=o.nodes)===null||e===void 0||(e=e.label)===null||e===void 0||(e=e.font)===null||e===void 0?void 0:e.family)||"sans-serif",u=new Map,d=0,h=t.length;d<h;d++){var f=t[d],c=s[f];if(!(c.visibility==="hidden"||!c.label)){var v=c.labelFont||l,g=u.get(v);g?g.push(c.label):u.set(v,[c.label])}}var m=U(u),p;try{for(m.s();!(p=m.n()).done;){var b=te(p.value,2),T=b[0],x=b[1],y=cn(T),_=y.family,E=y.weight,S=y.style,k=i.registerFont(_,E,S);i.ensureGlyphsReady(x,k)}}catch(A){m.e(A)}finally{m.f()}}},{key:"measureNodeLabel",value:function(t){var e,a;if(!t.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(e=t.labelSize)!==null&&e!==void 0?e:14,u=t.labelFont||(s==null||(a=s.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",d="".concat(t.label,"|").concat(l,"|").concat(u);if(this.labelSizeCache.has(d))return this.labelSizeCache.get(d);var h=cn(u),f=h.family,c=h.weight,v=h.style,g=o.registerFont(f,c,v),m=o.measureLabel(t.label,l,g);return this.labelSizeCache.set(d,m),m}},{key:"nodeLabelBox",value:function(t,e){var a,i,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var u=this.measureNodeLabel(t),d=u.width,h=u.height,f=u.textHeight;if(!d)return null;var c=(a=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&a!==void 0?a:Dt,v=e+c,g=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:Cr:0,m=d/2,p=h/2,b=m+g,T=p+g,x=f/2,y=0,_=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":y=-(v+m);break;case"above":_=-(v+x);break;case"below":_=v+x;break;case"over":break;default:y=v+m}var E=(l=t.labelAngle)!==null&&l!==void 0?l:0,S=ma({x:y,y:_},E),k=S.x,A=S.y,P=Math.abs(Math.cos(E)),L=Math.abs(Math.sin(E)),F=P*b+L*T,R=L*b+P*T;return{minX:k-F,maxX:k+F,minY:A-R,maxY:A+R}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),e=this.internals.getDimensions(),a=e.width,i=e.height,o=this.internals.viewportToFramedGraph({x:-Ze,y:-Qe}),s=this.internals.viewportToFramedGraph({x:a+Ze,y:-Qe}),l=this.internals.viewportToFramedGraph({x:-Ze,y:i+Qe}),u=this.internals.viewportToFramedGraph({x:a+Ze,y:i+Qe}),d=Math.min(o.x,s.x,l.x,u.x),h=Math.max(o.x,s.x,l.x,u.x),f=Math.min(o.y,s.y,l.y,u.y),c=Math.max(o.y,s.y,l.y,u.y),v=He({x:.5,y:.5,ratio:1,angle:0},{width:a,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),g=function(N){var z=wt(v,N);return{x:(1+z.x)*a/2,y:(1-z.y)*i/2}},m=g({x:d,y:f}),p=g({x:h,y:f}),b=g({x:d,y:c}),T=g({x:h,y:c}),x={x1:Math.min(m.x,p.x,b.x,T.x),y1:Math.min(m.y,p.y,b.y,T.y),x2:Math.max(m.x,p.x,b.x,T.x),y2:Math.max(m.y,p.y,b.y,T.y)},y=this.internals,_=y.settings,E=y.nodeDataCache,S=y.nodesWithForcedLabels,k=this.labelGrid.getLabelsToDisplay(t.ratio,_.labelDensity,x);wr(k,S);for(var A=0,P=k.length;A<P;A++){var L=k[A],F=E[L];if(!this.displayedNodeLabels.has(L)&&!(F.visibility==="hidden"||F.labelVisibility==="hidden")&&F.label&&!(F.x<d||F.x>h||F.y<f||F.y>c)){var R=this.internals.framedGraphToViewport(F),C=R.x,M=R.y,D=Math.max(this.internals.scaleSize(F.size),_.minNodeSize);!je(F)&&D<_.labelRenderedSizeThreshold||C<-Ze-D||C>a+Ze+D||M<-Qe-D||M>i+Qe+D||this.displayedNodeLabels.add(L)}}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,e=t.nodeDataCache,a=t.nodeDataTexture;if(!a)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),u;try{for(l.s();!(u=l.n()).done;){var d,h,f=u.value,c=e[f];if(c){var v=a.getIndex(f);v<0||(o[s*3]=v,o[s*3+1]=(d=bt[c.labelPosition||Re.labelPosition])!==null&&d!==void 0?d:0,o[s*3+2]=(h=c.labelAngle)!==null&&h!==void 0?h:0,s++)}}}catch(g){l.e(g)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,e){var a=this.internals,i=a.nodeDataCache,o=a.labelProgram,s=a.primitives,l=a.nodeDataTexture,u=[],d=U(this.displayedNodeLabels),h;try{for(d.s();!(h=d.n()).done;){var f=h.value;if(!this.renderedNodeLabels.has(f)){var c=i[f];e&&c.labelDepth!==e||(this.renderedNodeLabels.add(f),u.push(f))}}}catch(re){d.e(re)}finally{d.f()}if(u.length!==0){if(this.labelsDirty){for(var v,g,m,p=0,b=0,T=u.length;b<T;b++){var x=i[u[b]];p+=x.label.length}o.reallocate(p);for(var y=14,_=(v=s==null||(g=s.nodes)===null||g===void 0||(g=g.label)===null||g===void 0?void 0:g.margin)!==null&&v!==void 0?v:Dt,E=Re.labelPosition,S=(s==null||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0||(m=m.font)===null||m===void 0?void 0:m.family)||"sans-serif",k=new Map,A=0,P=0,L=u.length;P<L;P++){var F,R,C,M,D=u[P],G=i[D],N=G.labelFont||S,z=k.get(N);if(z===void 0){var B=cn(N),$=B.family,Q=B.weight,V=B.style;z=o.registerFont($,Q,V),k.set(N,z)}var Y={text:G.label,x:G.x,y:G.y,size:(F=G.labelSize)!==null&&F!==void 0?F:y,color:G.labelColor,nodeSize:G.size,margin:_,position:(R=G.labelPosition)!==null&&R!==void 0?R:E,hidden:!1,forceLabel:je(G),type:"default",zIndex:(C=G.zIndex)!==null&&C!==void 0?C:0,parentType:"node",parentKey:D,fontKey:z,labelAngle:(M=G.labelAngle)!==null&&M!==void 0?M:0,nodeIndex:l.getIndex(D)},ue=o.processLabel(D,A,Y);A+=ue}o.invalidateBuffers()}o.render(t)}}},{key:"renderBackdrops",value:function(t,e){var a=this.internals,i=a.backdropProgram,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.attachmentManager,u=a.pixelRatio,d=a.nodeDataTexture,h=[],f=U(s),c;try{for(f.s();!(c=f.n()).done;){var v,g=c.value,m=o[g];if(!(!m||m.visibility==="hidden")&&!(e&&m.depth!==e)){var p=(v=d==null?void 0:d.getIndex(g))!==null&&v!==void 0?v:-1;p<0||h.push({key:g,nodeIndex:p})}}}catch(Ue){f.e(Ue)}finally{f.f()}if(h.length!==0){i.reallocate(h.length);for(var b=0;b<h.length;b++){var T,x,y,_,E,S,k,A,P=h[b],L=P.key,F=P.nodeIndex,R=o[L],C=this.displayedNodeLabels.has(L),M=C?this.measureNodeLabel(R):{width:0,height:0,textHeight:0},D=M.textHeight,G=M.width,N=M.height,z=0,B=0;if(C&&R.labelAttachment&&l){var $=l.getEntry(L,R.labelAttachment);if($){var Q=R.labelAttachmentPlacement||"below";if(Q==="below"||Q==="above"){var V=$.height/u;N+=V+$e,G=Math.max(G,$.width/u),B=Q==="below"?(V+$e)/2:-(V+$e)/2}else{var Y=$.width/u;G+=Y+$e,N=Math.max(N,$.height/u),z=Q==="right"?(Y+$e)/2:-(Y+$e)/2}}}var ue=R.backdropColor?yt(R.backdropColor):[255,255,255,255],re=R.backdropShadowColor?yt(R.backdropShadowColor):[0,0,0,128],ce=ue.map(function(Ue){return Ue/255}),Se=re.map(function(Ue){return Ue/255}),Pe=(T=R.backdropShadowBlur)!==null&&T!==void 0?T:12,Ge=(x=R.backdropPadding)!==null&&x!==void 0?x:6,Ee=R.backdropBorderColor?yt(R.backdropBorderColor):[0,0,0,0],Ni=Ee.map(function(Ue){return Ue/255}),Fi=(y=R.backdropBorderWidth)!==null&&y!==void 0?y:0,Ii=(_=R.backdropCornerRadius)!==null&&_!==void 0?_:0,dr=(E=R.backdropLabelPadding)!==null&&E!==void 0?E:-1,zi=dr<0?Ge:dr,Mi=(S=ku[(k=R.backdropArea)!==null&&k!==void 0?k:"both"])!==null&&S!==void 0?S:0,Ui={key:L,nodeIndex:F,label:R.label,labelWidth:G,labelHeight:N,textHeight:D,type:"default",position:R.labelPosition||Re.labelPosition,labelAngle:(A=R.labelAngle)!==null&&A!==void 0?A:0,backdropColor:ce,backdropShadowColor:Se,backdropShadowBlur:Pe,backdropPadding:Ge,backdropBorderColor:Ni,backdropBorderWidth:Fi,backdropCornerRadius:Ii,backdropLabelPadding:zi,backdropArea:Mi,labelBoxOffset:[z,B]};i.processBackdrop(b,Ui)}i.invalidateBuffers(),i.render(t)}}},{key:"renderLabelBackgrounds",value:function(t,e){var a=this.internals,i=a.labelBackgroundProgram,o=a.nodeDataCache,s=a.nodeDataTexture,l=he.nodeLabel.writesPickingThisFrame(this.internals),u=[],d=U(this.displayedNodeLabels),h;try{for(d.s();!(h=d.n()).done;){var f=h.value,c=o[f];!c||c.visibility==="hidden"||e&&c.labelDepth!==e||!l&&!c.labelBackgroundColor||u.push(f)}}catch(F){d.e(F)}finally{d.f()}if(u.length!==0){i.reallocate(u.length);for(var v=0;v<u.length;v++){var g,m,p,b,T=u[v],x=o[T],y=(g=s==null?void 0:s.getIndex(T))!==null&&g!==void 0?g:-1;if(!(y<0)){var _=this.measureNodeLabel(x),E=_.width,S=_.height,k=_.textHeight,A=Ie(this.internals.pickingState,"nodeLabel",T)||Ie(this.internals.pickingState,"node",T),P=x.labelBackgroundColor?Ae(x.labelBackgroundColor):Ae("transparent"),L={nodeIndex:y,id:Xt(A),color:P,labelWidth:E,labelHeight:S,textHeight:k,positionMode:(m=bt[x.labelPosition||Re.labelPosition])!==null&&m!==void 0?m:0,labelAngle:(p=x.labelAngle)!==null&&p!==void 0?p:0,padding:(b=x.labelBackgroundPadding)!==null&&b!==void 0?b:Cr};i.processLabelBackground(v,L)}}i.invalidateBuffers(),i.render(t)}}},{key:"cacheAttachments",value:function(t){var e=this.internals,a=e.attachmentManager,i=e.pixelRatio,o=e.nodeDataCache,s=e.nodesWithBackdrop,l=e.graph;if(a){var u=U(s),d;try{for(u.s();!(d=u.n()).done;){var h=d.value;if(this.displayedNodeLabels.has(h)){var f=o[h];if(!(!f||f.visibility==="hidden")&&!(t&&f.depth!==t)&&f.labelAttachment){var c=l.getNodeAttributes(h),v=this.measureNodeLabel(f),g=v.width,m=v.height,p={node:h,attributes:c,pixelRatio:i,labelWidth:g,labelHeight:m};a.renderAttachment(h,f.labelAttachment,p)}}}}catch(b){u.e(b)}finally{u.f()}a.regenerateAtlas()}}},{key:"renderAttachments",value:function(t,e){var a=this.internals,i=a.attachmentManager,o=a.attachmentProgram,s=a.nodeDataCache,l=a.nodesWithBackdrop,u=a.pixelRatio,d=a.nodeDataTexture;if(!(!i||!o)){var h=0;o.reallocateAttachments(l.size);var f=U(l),c;try{for(f.s();!(c=f.n()).done;){var v,g,m,p,b=c.value;if(this.displayedNodeLabels.has(b)){var T=s[b];if(!(!T||T.visibility==="hidden")&&!(e&&T.labelDepth!==e)&&T.labelAttachment){var x=i.getEntry(b,T.labelAttachment);if(x){var y=(v=d==null?void 0:d.getIndex(b))!==null&&v!==void 0?v:-1;if(!(y<0)){var _=this.measureNodeLabel(T),E=_.width,S=_.height,k=_.textHeight,A=(g=is[T.labelAttachmentPlacement||"below"])!==null&&g!==void 0?g:0;o.processAttachment(h,{nodeIndex:y,atlasX:x.x,atlasY:x.y,atlasW:x.width,atlasH:x.height,attachWidth:x.width/u,attachHeight:x.height/u,positionMode:(m=bt[T.labelPosition||Re.labelPosition])!==null&&m!==void 0?m:0,attachmentPlacement:A,labelWidth:E,labelHeight:S,textHeight:k,labelAngle:(p=T.labelAngle)!==null&&p!==void 0?p:0}),h++}}}}}}catch(P){f.e(P)}finally{f.f()}h!==0&&(o.reallocateAttachments(h),i.bindTexture(Jn),o.invalidateBuffers(),o.render(t))}}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,e=t.graph,a=t.stateManager,i=t.settings,o=t.edgesWithForcedLabels,s=a.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,u=a.hovered,d=Ru({graph:e,hoveredNode:(u==null?void 0:u.kind)==="node"?u.key:null,displayedNodeLabels:l,highlightedNodes:s});wr(d,o),this.edgeLabelCandidates=d,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){for(var e=this.internals,a=e.graph,i=e.nodeDataCache,o=e.edgeData,s=e.edgeDataTexture,l=[],u=new Set,d=0,h=this.edgeLabelCandidates.length;d<h;d++){var f,c=this.edgeLabelCandidates[d];if(!u.has(c)){u.add(c);var v=a.extremities(c),g=i[v[0]],m=i[v[1]],p=o[(f=s==null?void 0:s.getIndex(c))!==null&&f!==void 0?f:-1];!p||!g||!m||p.visibility==="hidden"||p.labelVisibility==="hidden"||g.visibility==="hidden"||m.visibility==="hidden"||t&&p.labelDepth!==t||p.label&&l.push(c)}}return l}},{key:"renderEdgeLabels",value:function(t,e){var a=this.internals,i=a.graph,o=a.nodeDataCache,s=a.edgeData,l=a.primitives,u=a.edgeLabelProgram,d=a.nodeDataTexture,h=a.edgeDataTexture;if(u){var f=this.filterEdgeLabelsForDepth(e),c=U(f),v;try{for(c.s();!(v=c.n()).done;){var g=v.value;this.displayedEdgeLabels.add(g)}}catch(ue){c.e(ue)}finally{c.f()}if(f.length!==0){if(this.labelsDirty){var m,p,b=0,T=U(f),x;try{for(T.s();!(x=T.n()).done;){var y=x.value;b+=s[h.getIndex(y)].label.length}}catch(ue){T.e(ue)}finally{T.f()}u.reallocate(b);var _=(m=l==null||(p=l.edges)===null||p===void 0||(p=p.label)===null||p===void 0?void 0:p.margin)!==null&&m!==void 0?m:5,E="over",S=0,k=U(f),A;try{for(k.s();!(A=k.n()).done;){var P,L,F,R=A.value,C=i.extremities(R),M=C[0],D=C[1],G=o[M],N=o[D],z=h.getIndex(R),B=s[z],$=d.getIndex(M),Q=d.getIndex(D),V={text:B.label,x:(G.x+N.x)/2,y:(G.y+N.y)/2,size:(P=B.labelSize)!==null&&P!==void 0?P:Dn,color:B.labelColor,nodeSize:0,nodeIndex:-1,margin:_,position:(L=B.labelPosition)!==null&&L!==void 0?L:E,hidden:!1,forceLabel:je(B),type:"default",zIndex:(F=B.zIndex)!==null&&F!==void 0?F:0,parentType:"edge",parentKey:R,fontKey:"",labelAngle:0,sourceX:G.x,sourceY:G.y,targetX:N.x,targetY:N.y,sourceSize:G.size,targetSize:N.size,sourceShape:G.shape||"circle",targetShape:N.shape||"circle",edgeSize:B.size,offset:0,edgeAttributes:B,sourceNodeIndex:$,targetNodeIndex:Q,edgeIndex:z},Y=u.processEdgeLabel(R,S,V);S+=Y}}catch(ue){k.e(ue)}finally{k.f()}u.invalidateBuffers()}u.render(t)}}}},{key:"renderEdgeLabelBackgrounds",value:function(t,e){var a,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,u=o.edgeData,d=o.primitives,h=o.edgeDataTexture;if(!(!h||!l||!s)){var f=he.edgeLabel.writesPickingThisFrame(this.internals),c=(a=d==null||(i=d.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&a!==void 0?a:5,v="over",g=this.filterEdgeLabelsForDepth(e),m=[],p=U(g),b;try{for(p.s();!(b=p.n()).done;){var T=b.value;!f&&!u[h.getIndex(T)].labelBackgroundColor||m.push(T)}}catch(N){p.e(N)}finally{p.f()}if(m.length!==0){s.reallocate(m.length);for(var x=0;x<m.length;x++){var y,_,E,S,k=m[x],A=h.getIndex(k),P=u[A],L=P.label,F=l.measureLabelAtlasWidth(L),R=(y=P.labelPosition)!==null&&y!==void 0?y:v,C=typeof R=="string"&&(_=Lu[R])!==null&&_!==void 0?_:0,M=Ie(this.internals.pickingState,"edgeLabel",k)||Ie(this.internals.pickingState,"edge",k),D=P.labelBackgroundColor?Ae(P.labelBackgroundColor):Ae("transparent"),G={edgeIndex:A,baseFontSize:(E=P.labelSize)!==null&&E!==void 0?E:Dn,totalTextWidth:F,positionMode:C,margin:c,padding:(S=P.labelBackgroundPadding)!==null&&S!==void 0?S:Cu,color:D,id:Xt(M),edgeAttributes:P};s.processEdgeLabelBackground(x,k,G)}s.invalidateBuffers(),s.render(t)}}}}])})(),Gu=(function(){function r(n,t,e,a){K(this,r),w(this,"nodeStates",new Map),w(this,"edgeStates",new Map),w(this,"hovered",null),w(this,"dirtyNodes",new Set),w(this,"dirtyEdges",new Set),w(this,"graphStateChanged",!1),w(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=e,this.customGraphStateDefaults=a,this.graphState=xr(a),this.defaultNodeState=Object.freeze(yr(t)),this.defaultEdgeState=Object.freeze(br(e))}return Z(r,[{key:"getNodeState",value:function(t){t=""+t;var e=this.nodeStates.get(t);return e||(e=yr(this.customNodeStateDefaults),this.nodeStates.set(t,e)),e}},{key:"getEdgeState",value:function(t){t=""+t;var e=this.edgeStates.get(t);return e||(e=br(this.customEdgeStateDefaults),this.edgeStates.set(t,e)),e}},{key:"peekNodeState",value:function(t){var e;return this.nodeStates.size===0?this.defaultNodeState:(e=this.nodeStates.get(""+t))!==null&&e!==void 0?e:this.defaultNodeState}},{key:"peekEdgeState",value:function(t){var e;return this.edgeStates.size===0?this.defaultEdgeState:(e=this.edgeStates.get(""+t))!==null&&e!==void 0?e:this.defaultEdgeState}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,e=U(this.nodeStates),a;try{for(e.s();!(a=e.n()).done;){var i=te(a.value,2),o=i[0],s=i[1];s.isHighlighted&&t.add(o)}}catch(l){e.e(l)}finally{e.f()}return t}},{key:"setNodeState",value:function(t,e){t=""+t;var a=this.peekNodeState(t);if(dt(a,e)){var i=W(W({},a),e);this.nodeStates.set(t,i),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,a,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(t,e){t=""+t;var a=this.peekEdgeState(t);if(dt(a,e)){var i=W(W({},a),e);this.edgeStates.set(t,i),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,a,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setParallelState",value:function(t,e,a){var i=this.peekEdgeState(t);i.parallelIndex===e&&i.parallelCount===a||this.edgeStates.set(""+t,W(W({},i),{},{parallelIndex:e,parallelCount:a}))}},{key:"setGraphState",value:function(t){if(dt(this.graphState,t)){var e=W(W({},this.graphState),t);e.isIdle=!e.isPanning&&!e.isZooming&&!e.isDragging,this.graphState=e,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(t,e){var a=!1,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.peekNodeState(s);if(dt(l,e)){var u=W(W({},l),e);this.nodeStates.set(s,u),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,u),a=!0}}}catch(d){i.e(d)}finally{i.f()}a&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(t,e){var a=!1,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.peekEdgeState(s);if(dt(l,e)){var u=W(W({},l),e);this.edgeStates.set(s,u),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,u),a=!0}}}catch(d){i.e(d)}finally{i.f()}a&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(t){var e=U(t),a;try{for(e.s();!(a=e.n()).done;){var i=a.value;this.dirtyNodes.add(i)}}catch(o){e.e(o)}finally{e.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){var e=U(this.nodeStates.keys()),a;try{for(e.s();!(a=e.n()).done;){var i=a.value;t(i)||this.removeNode(i)}}catch(o){e.e(o)}finally{e.f()}}},{key:"pruneEdges",value:function(t){var e=U(this.edgeStates.keys()),a;try{for(e.s();!(a=e.n()).done;){var i=a.value;t(i)||this.removeEdge(i)}}catch(o){e.e(o)}finally{e.f()}}},{key:"resetParallelStates",value:function(){var t=U(this.edgeStates.keys()),e;try{for(t.s();!(e=t.n()).done;){var a=e.value;this.setParallelState(a,0,1)}}catch(i){t.e(i)}finally{t.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(pn("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(pn("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=xr(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,e){this.hovered&&this.hovered.key===e&&pn(t).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(t){this.hovered&&t.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var t,e=!1,a=!1,i=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=te(s.value,2),u=l[1];if(u.isHovered&&(e=!0),u.isHighlighted&&(a=!0),u.isDragged&&(i=!0),e&&a&&i)break}}catch(h){o.e(h)}finally{o.f()}!e&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge"&&(e=!0);var d=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==e||this.graphState.hasHighlighted!==a||this.graphState.isDragging!==i||this.graphState.isIdle!==d)&&(this.graphStateChanged=!0),this.graphState=W(W({},this.graphState),{},{hasHovered:e,hasHighlighted:a,isDragging:i,isIdle:d})}},{key:"updateGraphStateFromEdges",value:function(){var t,e=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!e){var a=U(this.edgeStates),i;try{for(a.s();!(i=a.n()).done;){var o=te(i.value,2),s=o[1];if(s.isHovered){e=!0;break}}}catch(l){a.e(l)}finally{a.f()}}this.graphState.hasHovered!==e&&(this.graphStateChanged=!0),this.graphState=W(W({},this.graphState),{},{hasHovered:e})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(t,e,a){var i;if(e.isHovered!==a.isHovered)if(a.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.peekNodeState(s);this.nodeStates.set(s,W(W({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===t&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(t,e,a){var i;if(e.isHovered!==a.isHovered)if(a.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.peekEdgeState(s);this.edgeStates.set(s,W(W({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===t&&(this.hovered=null)}}])})(),na=1,ra=2,aa=3,ia=4;function Nu(r,n,t,e){for(var a=e[r[n]].zIndex,i=n+1;i<t&&e[r[i]].zIndex===a;)i++;if(i!==t){var o=Array.from(r.subarray(n,t)).sort(function(s,l){return e[s].zIndex-e[l].zIndex});r.set(o,n)}}var Fu=(function(r){function n(t,e){var a,i,o,s=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};K(this,n),o=se(this,n),w(o,"nodeReducer",null),w(o,"edgeReducer",null),w(o,"stageCanvas",null),w(o,"mouseLayer",null),w(o,"gestureHint",null),w(o,"extraElements",{}),w(o,"webGLContext",null),w(o,"pickingFrameBuffer",null),w(o,"pickingTexture",null),w(o,"pickingDepthBuffer",null),w(o,"activeListeners",{}),w(o,"nodeVariableEntries",[]),w(o,"edgeVariableEntries",[]),w(o,"edgePathsByName",new Map),w(o,"nodeProgramIndex",{}),w(o,"nodeGraphCoords",{}),w(o,"nodeExtent",{x:[0,1],y:[0,1]}),w(o,"matrix",_e()),w(o,"invMatrix",_e()),w(o,"correctionRatio",1),w(o,"frameId",0),w(o,"customBBox",null),w(o,"gpuTimerExt",void 0),w(o,"activeGpuTimerQuery",null),w(o,"pendingGpuTimerQueries",[]),w(o,"normalizationFunction",Rn({x:[0,1],y:[0,1]})),w(o,"graphToViewportRatio",1),w(o,"pickingState",su({node:function(C){var M;return(M=o.nodeProgramIndex[C])!==null&&M!==void 0?M:-1},edge:function(C){var M,D,G;return(M=o.edgePositions[(D=(G=o.internals.edgeDataTexture)===null||G===void 0?void 0:G.getIndex(C))!==null&&D!==void 0?D:-1])!==null&&M!==void 0?M:-1}})),w(o,"prevNodeVisibilities",{}),w(o,"width",0),w(o,"height",0),w(o,"autoRescaleFrozen",!1),w(o,"resolvedStageStyle",{}),w(o,"renderFrame",null),w(o,"contextLost",!1),w(o,"pendingProcess","full"),w(o,"needToRefreshState",!1),w(o,"checkEdgesEventsFrame",null),w(o,"edgeStyleAnalysis",on(void 0)),w(o,"depthLayers",q(An)),w(o,"customLayerPrograms",new Map),w(o,"nodeShapeSlug",null),w(o,"sdfAtlas",null),w(o,"depthRanges",{nodes:{},edges:{}}),w(o,"depthLayerIndex",new Map),w(o,"edgeIsParallel",[]),w(o,"edgeDepths",[]),w(o,"edgePositions",[]),w(o,"nodeDataByRow",[]);var l=s.primitives,u=s.styles,d=s.settings,h=d===void 0?{}:d,f=s.nodeReducer,c=s.edgeReducer,v=s.customNodeState,g=s.customEdgeState,m=s.customGraphState;o.stateManager=new Gu(function(){return o.scheduleStateRefresh()},v,g,m);var p=l??Co;o.nodeReducer=f??null,o.edgeReducer=c??null;var b=Uo(h);o.depthLayers=(a=p.depthLayers)!==null&&a!==void 0?a:q(An),hn(b);var T=o.installStyles(u,b);if(Mo(t),!(e instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");o.container=e,o.edgeGroups=new ou(t,function(R,C){R.forEach(function(M,D){return o.stateManager.setParallelState(M,D,C)})});var x=new iu(t,o.viewportToGraph.bind(o),o.setNodesState.bind(o),function(R,C){return o.emit(R,C)});o.nodeBuckets=new $l(o.depthLayers),o.depthLayers.forEach(function(R,C){return o.depthLayerIndex.set(R,C)}),o.initWebGLContext(),o.mouseLayer=At("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),o.container.appendChild(o.mouseLayer),o.refreshStageStyle();var y=new Hl(o.webGLContext),_=new Br(o.webGLContext,{channels:1}),E=new ql(o.webGLContext),S=new Br(o.webGLContext,{channels:4}),k=o.webGLContext,A=new Du({gl:k,getFrameBuffer:function(){return o.pickingFrameBuffer},getPixelRatio:function(){return o.internals.pixelRatio},getDownSizingRatio:function(){return o.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return o.renderFrame!==null},onIndex:function(C,M){return hi(o.internals,Yr(o.pickingState,C),M)}}),P=o.initPrograms(p,b),L=p==null||(i=p.nodes)===null||i===void 0?void 0:i.labelAttachments,F=null;return L&&Object.keys(L).length>0&&(F=new Bl(k,L,function(){return o.scheduleRender()})),o.internals=W(W({nodeDataCache:{},edgeData:[],nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:b,primitives:p,pixelRatio:kn(),graph:t,stateManager:o.stateManager,dragManager:x,hoverResolver:A,nodeStyleAnalysis:T,pickingState:o.pickingState},P),{},{attachmentManager:F,nodeDataTexture:y,nodeFrameTexture:_,edgeDataTexture:E,edgeFrameTexture:S,getDimensions:function(){return o.getDimensions()},getGraphDimensions:function(){return o.getGraphDimensions()},getStagePadding:function(){return o.getStagePadding()},getCameraState:function(){return o.camera.getState()},getHitAtPosition:function(C){return o.getHitAtPosition(C)},setNodeState:function(C,M){return o.setNodeState(C,M)},setEdgeState:function(C,M){return o.setEdgeState(C,M)},updateContainerCursor:function(){return o.updateContainerCursor()},scheduleRender:function(){return o.scheduleRender()},viewportToFramedGraph:function(C){return o.viewportToFramedGraph(C)},viewportToGraph:function(C){return o.viewportToGraph(C)},framedGraphToViewport:function(C){return o.framedGraphToViewport(C)},scaleSize:function(C){return o.scaleSize(C)},emit:function(C,M){return o.emit(C,M)}}),o.labelRenderer=new Pu(o.internals),o.resize(),o.initializeWebGLLabels(),o.camera=new jr,o.bindCameraHandlers(),o.mouseCaptor=new tu(o.mouseLayer,o),o.mouseCaptor.setSettings(o.internals.settings),o.touchCaptor=new au(o.mouseLayer,o),o.touchCaptor.setSettings(o.internals.settings),o.bindEventHandlers(),o.bindGraphHandlers(),o.handleSettingsUpdate(),o.refresh(),o}return le(n,r),Z(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new rt,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var e=this.webGLContext;if(!this.pickingFrameBuffer)return this;var a=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);e.bindFramebuffer(e.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&e.deleteTexture(this.pickingTexture);var o=e.createTexture();o&&(e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,a,i,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&e.deleteRenderbuffer(this.pickingDepthBuffer);var s=e.createRenderbuffer();return s&&(e.bindRenderbuffer(e.RENDERBUFFER,s),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,a,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,s),this.pickingDepthBuffer=s),e.bindFramebuffer(e.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var e=this;return this.activeListeners.camera=function(){e.refreshMatrices(),e.labelRenderer.labelsDirty=!0,e.scheduleRender()},this.activeListeners.cameraAnimationStart=function(a){var i=a.from,o=a.to;i.ratio!==o.ratio&&e.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){e.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(e){if(this.contextLost)return null;var a=this.webGLContext;a.bindFramebuffer(a.FRAMEBUFFER,this.pickingFrameBuffer);var i=Zi(a,this.pickingFrameBuffer,e.x,e.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),o=_a.apply(void 0,q(i));return Yr(this.pickingState,o)}},{key:"bindEventHandlers",value:function(){return pu(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var e=this;return vu({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),moveNodes:this.moveNodes.bind(this),scheduleProcess:function(){e.pendingProcess="full",e.scheduleRender()},markNodesDirty:function(i){e.internals.nodeStyleAnalysis.dependency==="graph-state"&&e.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){mu(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(e){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&e.shape&&e.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[e.shape]]:jt(e.shape||"circle")}},{key:"processNodes",value:function(){var e=this,a=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,u=this.nodeExtent;if(s===!1){var d=o.width,h=o.height;u={x:[-d/2,d/2],y:[-h/2,h/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(u=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(u=_u({extent:u,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,minNodeSize:i.minNodeSize,fitLabels:l==="labels",nodeLabelBox:function(B,$){return e.labelRenderer.nodeLabelBox(B,$)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=u,this.normalizationFunction=Rn(this.customBBox||this.nodeExtent);var f=new jr,c=He(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var v=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",g=!1;Wt(this.pickingState,"node");for(var m=a.nodes(),p=0,b=m.length;p<b;p++){var T=m[p],x=this.internals.nodeDataCache[T],y=this.nodeGraphCoords[T];x.x=y.x,x.y=y.y,this.normalizationFunction.applyTo(x),x.visibility!==this.prevNodeVisibilities[T]&&(g=!0),typeof x.label=="string"&&x.visibility!=="hidden"&&x.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(T,x.size,this.framedGraphToViewport(x,{matrix:c})),v&&x.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(T,x.size,this.framedGraphToViewport(x,{matrix:c}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(m.length);var _=0;this.depthRanges.nodes={};var E=this.internals.nodeDataCache,S=U(this.depthLayers),k;try{for(S.s();!(k=S.n()).done;){var A=k.value,P=this.nodeBuckets.getSorted(A,function(z){return E[z].zIndex});if(P.length!==0){this.depthRanges.nodes[A]=[{offset:_,count:P.length}];var L=U(P),F;try{for(L.s();!(F=L.n()).done;){var R=F.value;this.addNodeToProgram(R,_++,Kr(this.pickingState,"node",R))}}catch(z){L.e(z)}finally{L.f()}}}}catch(z){S.e(z)}finally{S.f()}this.nodeProgram.invalidateBuffers();for(var C=0,M=m.length;C<M;C++)this.prevNodeVisibilities[m[C]]=this.internals.nodeDataCache[m[C]].visibility;this.labelRenderer.processWebGLLabels(m);var D=U(this.customLayerPrograms.values()),G;try{for(D.s();!(G=D.n()).done;){var N=G.value.program;N.cacheData&&N.cacheData()}}catch(z){D.e(z)}finally{D.f()}return g}},{key:"processEdges",value:function(){var e=this.internals.edgeDataTexture,a=this.internals.edgeData,i=e.getHighWaterMark(),o=this.depthLayers.length;this.edgeProgram.reallocate(e.getCount()),Wt(this.pickingState,"edge");for(var s=new Array(o+1).fill(0),l=0;l<i;l++)a[l]&&s[this.edgeDepths[l]+1]++;for(var u=0;u<o;u++)s[u+1]+=s[u];for(var d=new Uint32Array(s[o]),h=s.slice(0,o),f=0;f<i;f++)a[f]&&(d[h[this.edgeDepths[f]]++]=f);this.depthRanges.edges={};for(var c=0;c<o;c++){var v=s[c],g=s[c+1];if(v!==g){Nu(d,v,g,a),this.depthRanges.edges[this.depthLayers[c]]=[{offset:v,count:g-v}];for(var m=v;m<g;m++){var p=d[m],b=Kr(this.pickingState,"edge",e.getKeyAt(p));this.addEdgeToProgram(p,m,b)}}}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(e,a,i){var o=this.nodeProgramIndex[e];o!==void 0&&(Rr(this.depthRanges.nodes,a,o),kr(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(e,a,i){var o,s=(o=this.edgePositions[e])!==null&&o!==void 0?o:-1;s<0||(Rr(this.depthRanges.edges,a,s),kr(this.depthRanges.edges,i,s))}},{key:"handleSettingsUpdate",value:function(){var e=this,a=this.internals.settings;return this.camera.minRatio=a.minCameraRatio,this.camera.maxRatio=a.maxCameraRatio,this.camera.enabledZooming=a.enableCameraZooming,this.camera.enabledPanning=a.enableCameraPanning,this.camera.enabledRotation=a.enableCameraRotation,a.cameraPanBoundaries?this.camera.constrainState=function(i){return e.cleanCameraState(i,a.cameraPanBoundaries&&J(a.cameraPanBoundaries)==="object"?a.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=a.gestureTarget==="graph"?"none":a.gestureTarget==="shared"?"pan-x pan-y":"auto",a.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=a.tolerance,o=i===void 0?0:i,s=a.boundaries,l=W({},e),u=s||this.nodeExtent,d=te(u.x,2),h=d[0],f=d[1],c=te(u.y,2),v=c[0],g=c[1],m=[this.graphToViewport({x:h,y:v},{cameraState:e}),this.graphToViewport({x:f,y:v},{cameraState:e}),this.graphToViewport({x:h,y:g},{cameraState:e}),this.graphToViewport({x:f,y:g},{cameraState:e})],p=1/0,b=-1/0,T=1/0,x=-1/0;m.forEach(function(R){var C=R.x,M=R.y;p=Math.min(p,C),b=Math.max(b,C),T=Math.min(T,M),x=Math.max(x,M)});var y=b-p,_=x-T,E=this.getDimensions(),S=E.width,k=E.height,A=0,P=0;if(y>=S?b<S-o?A=b-(S-o):p>o&&(A=p-o):b>S+o?A=b-(S+o):p<-o&&(A=p+o),_>=k?x<k-o?P=x-(k-o):T>o&&(P=T-o):x>k+o?P=x-(k+o):T<-o&&(P=T+o),A||P){var L=this.viewportToFramedGraph({x:0,y:0},{cameraState:e}),F=this.viewportToFramedGraph({x:A,y:P},{cameraState:e});A=F.x-L.x,P=F.y-L.y,l.x+=A,l.y+=P}return l}},{key:"refreshMatrices",value:function(){var e=this.camera.getState(),a=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=He(e,a,i,o),this.invMatrix=He(e,a,i,o,!0),this.correctionRatio=qi(this.matrix,e,a),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var e;this.emit("beforeProcess"),(e=this.internals.attachmentManager)===null||e===void 0||e.clear();var a=uu(this.pickingState),i=this.processNodes(),o=this.pickingState.keys.node.length!==a.keys.node.length;(this.pendingProcess==="full"||i||o)&&this.processEdges(),lu(this.pickingState,this.internals),du(a,this.pickingState)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var e=this;if(this.contextLost)return this;this.emit("beforeRender");var a=function(){return e.internals.hoverResolver.frameRendered(),e.emit("afterRender"),e};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return a();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,u=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=u}var d=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;d&&d.forEach(function(Y){return Y.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var h=this.getRenderParams(),f=he.edge.writesPickingThisFrame(this.internals)?h:W(W({},h),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var c=this.webGLContext,v=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),g=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(c.bindFramebuffer(c.FRAMEBUFFER,this.pickingFrameBuffer),c.viewport(0,0,v,g),c.clear(c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT),c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),c.clear(c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(aa),this.internals.edgeDataTexture.bind(ia),this.edgeFramePass.run(h,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(na),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var m=this.labelRenderer.buildFramePassPoints(),p=m.data,b=m.count;this.nodeFramePass.run(p,b,this.internals.nodeFrameTexture,h,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(ra)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var T=U(this.customLayerPrograms.values()),x;try{for(T.s();!(x=T.n()).done;){var y=x.value.program;y.preRender&&y.preRender(h)}}catch(Y){T.e(Y)}finally{T.f()}c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA);var _=!this.internals.settings.hideLabelsOnMove||!o,E=U(this.depthLayers),S;try{for(E.s();!(S=E.n()).done;){var k=S.value,A=U(this.customLayerPrograms.values()),P;try{for(A.s();!(P=A.n()).done;){var L=P.value;L.depth===k&&L.program.render(h)}}catch(Y){A.e(Y)}finally{A.f()}var F=this.depthRanges.edges[k];if(F&&(!this.internals.settings.hideEdgesOnMove||!o)){var R=U(F),C;try{for(R.s();!(C=R.n()).done;){var M=C.value,D=M.offset,G=M.count;G>0&&this.edgeProgram.render(f,D,G)}}catch(Y){R.e(Y)}finally{R.f()}}this.internals.settings.renderEdgeLabels&&_&&(this.labelRenderer.renderEdgeLabelBackgrounds(he.edgeLabel.writesPickingThisFrame(this.internals)?h:W(W({},h),{},{pickingFrameBuffer:null}),k),this.labelRenderer.renderEdgeLabels(h,k)),this.labelRenderer.cacheAttachments(k),this.labelRenderer.renderBackdrops(W(W({},h),{},{pickingFrameBuffer:null}),k);var N=this.depthRanges.nodes[k];if(N){var z=U(N),B;try{for(z.s();!(B=z.n()).done;){var $=B.value,Q=$.offset,V=$.count;V>0&&this.nodeProgram.render(h,Q,V)}}catch(Y){z.e(Y)}finally{z.f()}}_&&(this.labelRenderer.renderAttachments(W(W({},h),{},{pickingFrameBuffer:null}),k),this.labelRenderer.renderLabelBackgrounds(he.nodeLabel.writesPickingThisFrame(this.internals)?h:W(W({},h),{},{pickingFrameBuffer:null}),k),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(h,k))}}catch(Y){E.e(Y)}finally{E.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(c.bindFramebuffer(c.READ_FRAMEBUFFER,this.pickingFrameBuffer),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),c.blitFramebuffer(0,0,v,g,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,c.COLOR_BUFFER_BIT,c.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),d&&this.logRenderStats(d),a()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(e){return e!==null})}},{key:"logRenderStats",value:function(e){var a={},i=U(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;a[s.constructor.name]=W({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(a)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var e=this.getGpuTimerExtension();if(e){var a=this.webGLContext,i=a.createQuery();i&&(a.beginQuery(e.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var e=this.webGLContext,a=this.gpuTimerExt;if(!a){this.pendingGpuTimerQueries.forEach(function(h){var f=h.query;return e.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=e.getParameter(a.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;if(!e.getQueryParameter(u.query,e.QUERY_RESULT_AVAILABLE)){o.push(u);continue}if(!i){var d=e.getQueryParameter(u.query,e.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(u.frameId," GPU time = ").concat((d/1e6).toFixed(2),"ms"))}e.deleteQuery(u.query)}}catch(h){s.e(h)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(e,a,i){var o=e;o.x===void 0&&(o.x=a.x),o.y===void 0&&(o.y=a.y),e.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var u,d,h=te(this.nodeVariableEntries[s],2),f=h[0],c=h[1];o[f]=(u=(d=o[f])!==null&&d!==void 0?d:a[f])!==null&&u!==void 0?u:c.default}}},{key:"addNode",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.internals.graph.getNodeAttributes(e),i=this.stateManager.peekNodeState(e),o=this.nodeStyle(a,i,this.stateManager.graphState,this.internals.graph,this.internals.nodeDataCache[e]);if(this.postEvaluateNode(o,a,i),this.nodeReducer){var s=this.nodeReducer(e,o,a,i,this.stateManager.graphState,this.internals.graph);o=W(W({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(e,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[e]=o,this.nodeDataByRow[this.internals.nodeDataTexture.allocate(e)]=o,this.nodeGraphCoords[e]={x:o.x,y:o.y},Ye(this.internals.nodesWithForcedLabels,e,je(o)),Ye(this.internals.nodesWithBackdrop,e,Dr(o)),this.nodeBuckets.set(e,o.depth)}},{key:"updateNode",value:function(e){this.addNode(e);var a=this.internals.nodeDataCache[e];this.normalizationFunction.applyTo(a)}},{key:"moveNodes",value:function(e,a){var i=this.internals.nodeStyleAnalysis,o=i.dependency,s=i.xAttribute,l=i.yAttribute,u=i.positionsFromAttributes;if(!u||o==="graph-state"||!a.every(function(p){return p===s||p===l}))return!1;for(var d=this.internals.graph,h=0,f=e.length;h<f;h++){var c=""+e[h],v=d.getNodeAttributes(c),g=v[s],m=v[l];typeof g=="number"&&typeof m=="number"?this.nodeGraphCoords[c]={x:g,y:m}:this.updateNode(c)}return this.pendingProcess==="none"&&(this.pendingProcess="nodes"),this.scheduleRender(),!0}},{key:"removeNode",value:function(e){Zr(this.pickingState,"node",e),this.nodeBuckets.remove(e),delete this.internals.nodeDataCache[e],delete this.nodeGraphCoords[e],delete this.nodeProgramIndex[e];var a=this.internals.nodeDataTexture.getIndex(e);a>=0&&(this.nodeDataByRow[a]=void 0),this.internals.nodeDataTexture.free(e),this.internals.dragManager.removeNode(e),this.stateManager.removeNode(e),this.internals.nodesWithForcedLabels.delete(e),this.internals.nodesWithBackdrop.delete(e)}},{key:"postEvaluateEdge",value:function(e,a){for(var i=e,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,u,d=te(this.edgeVariableEntries[o],2),h=d[0],f=d[1];i[h]=(l=(u=i[h])!==null&&u!==void 0?u:a[h])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(e,a,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(e),l=this.internals.graph.target(e),u=s===l,d=u?a.selfLoopPath||a.path:a.parallelPath||a.path,h=d?this.edgePathsByName.get(d):void 0;if(h!=null&&h.spread){var f=(o=a.parallelSpread)!==null&&o!==void 0?o:.25,c=h.spread.compute(i.parallelIndex,i.parallelCount,f);!u&&this.internals.graph.isDirected(e)&&s>l&&(c=-c),a[h.spread.variable]=c}}}},{key:"addEdge",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.internals.graph.getEdgeAttributes(e),i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:this.allocateEdge(e,this.internals.graph.source(e),this.internals.graph.target(e)),o=this.stateManager.peekEdgeState(e),s=this.edgeStyle(a,o,this.stateManager.graphState,this.internals.graph);if(this.postEvaluateEdge(s,a),this.edgeReducer){var l=this.edgeReducer(e,s,a,o,this.stateManager.graphState,this.internals.graph);s=W(W({},s),l)}this.applyEdgeSpread(e,s,o);var u=this.getDepthLayerIndex(s.depth);this.internals.edgeData[i]=s,this.edgeIsParallel[i]=o.parallelCount>1,this.edgeDepths[i]=u,Ye(this.internals.edgesWithForcedLabels,e,je(s))}},{key:"addAllEdges",value:function(){var e=this,a=this.internals.graph,i=this.internals.edgeDataTexture,o=this.internals.nodeDataTexture.getHighWaterMark(),s=new Float64Array(a.size);a.forEachEdge(function(u,d,h,f){var c=e.allocateEdge(u,h,f),v=i.getSourceIndex(c),g=i.getTargetIndex(c);s[c]=v<g?v*o+g:g*o+v}),this.stateManager.resetParallelStates(),this.edgeGroups.rebuild(s,function(u){return i.getKeyAt(u)});var l=0;a.forEachEdge(function(u,d){return e.addEdge(u,d,l++)})}},{key:"allocateEdge",value:function(e,a,i){var o=this.internals.edgeDataTexture,s=this.internals.nodeDataTexture,l=o.allocate(e);return o.setExtremities(l,s.getIndex(a),s.getIndex(i)),l}},{key:"getDepthLayerIndex",value:function(e){var a=this.depthLayerIndex.get(e);if(a===void 0)throw new Error('Sigma: "'.concat(e,'" is not a declared depth layer'));return a}},{key:"updateEdge",value:function(e){this.addEdge(e)}},{key:"removeEdge",value:function(e){Zr(this.pickingState,"edge",e);var a=this.internals.edgeDataTexture.getIndex(e);a>=0&&(this.internals.edgeData[a]=void 0,this.edgePositions[a]=-1),this.internals.edgeDataTexture.free(e),this.stateManager.removeEdge(e),this.internals.edgesWithForcedLabels.delete(e)}},{key:"clearNodeIndices",value:function(){var e;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},this.nodeDataByRow=[],(e=this.internals.nodeDataTexture)===null||e===void 0||e.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.nodeBuckets.clearAll(),this.depthRanges.nodes={}}},{key:"clearEdgeIndices",value:function(){var e;this.internals.edgeData=[],this.edgeIsParallel=[],this.edgeDepths=[],this.edgePositions=[],(e=this.internals.edgeDataTexture)===null||e===void 0||e.clear(),this.internals.edgesWithForcedLabels.clear(),this.depthRanges.edges={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),Wt(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),Wt(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(e,a){var i,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Ie(this.pickingState,"node",e),s=this.internals.nodeDataCache[e];_t((i=this.internals.nodeDataTexture).updateNode,i,[e,s.x,s.y,s.size,this.getNodeShapeId(s)].concat(q(dn(s)),[s.color]));var l=this.internals.nodeDataTexture.getIndex(e);this.nodeProgram.process(o,a,s,l),this.nodeProgramIndex[e]=a}},{key:"addEdgeToProgram",value:function(e,a,i){var o=this.internals.edgeData[e],s=this.internals.edgeDataTexture,l=s.getSourceIndex(e),u=s.getTargetIndex(e),d=l===u,h=this.edgeProgram.resolveEdgeIds(o,d,!d&&this.edgeIsParallel[e]),f=h.pathId,c=h.headId,v=h.tailId,g=h.headLengthRatio,m=h.tailLengthRatio;s.updateEdge(e,o.size,g,m,f,c,v),this.edgeProgram.process(i,a,this.nodeDataByRow[l],this.nodeDataByRow[u],o,e),this.edgePositions[e]=a}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,minNodeSize:this.internals.settings.minNodeSize,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:aa,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:ra,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:ia,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:na,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var e=this.internals.settings,a=e.stagePadding,i=e.autoRescale;return i&&a||0}},{key:"getLayerElement",value:function(e){if(e==="mouse")return this.mouseLayer;var a=this.extraElements[e];if(!a)throw new Error('Sigma: layer "'.concat(e,'" does not exist'));return a}},{key:"initWebGLContext",value:function(){var e=this,a=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=a,this.stageCanvas.addEventListener("webglcontextlost",function(i){e.webGLContext&&(i.preventDefault(),e.contextLost=!0,e.renderFrame&&(cancelAnimationFrame(e.renderFrame),e.renderFrame=null),e.gpuTimerExt=void 0,e.activeGpuTimerQuery=null,e.pendingGpuTimerQueries=[],e.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){e.webGLContext&&!e.webGLContext.isContextLost()&&e.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var e=this.webGLContext,a=e.createFramebuffer();if(!a)throw new Error("Sigma: cannot create picking frame buffer");e.bindFramebuffer(e.FRAMEBUFFER,a);var i=e.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0);var o=e.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(e.bindRenderbuffer(e.RENDERBUFFER,o),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,o),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");e.bindFramebuffer(e.FRAMEBUFFER,null),this.pickingFrameBuffer=a,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(e,a){var i=this,o=this.webGLContext,s=Pl(o,this.pickingFrameBuffer,i,e==null?void 0:e.nodes,a.antialiasNodes),l=s.nodeProgram,u=s.labelProgram,d=s.backdropProgram,h=s.labelBackgroundProgram,f=s.attachmentProgram,c=s.framePass,v=s.shapeSlug,g=s.shapeNameToIndex,m=s.shapeGlobalIds,p=s.variables;this.nodeProgram=l,this.nodeFramePass=c,this.nodeVariableEntries=Object.entries(p),v&&(this.nodeShapeSlug=v);var b=Gl(o,this.pickingFrameBuffer,i,e==null?void 0:e.edges,a.antialiasEdges,e==null?void 0:e.nodes),T=b.edgeProgram,x=b.createLabelPrograms,y=b.framePass,_=b.variables,E=b.paths;return this.createEdgeLabelPrograms=x,this.edgeProgram=T,this.edgeFramePass=y,this.edgeVariableEntries=Object.entries(_),this.edgePathsByName=new Map(E.map(function(S){return[S.name,S]})),{labelProgram:u,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:d,labelBackgroundProgram:h,attachmentProgram:f,nodeShapeMap:g??null,nodeGlobalShapeIds:m??null}}},{key:"restoreWebGLContext",value:function(){var e,a,i,o,s,l=this.internals;this.initPickingFramebuffer(),(e=l.nodeDataTexture)===null||e===void 0||e.restore(),(a=l.nodeFrameTexture)===null||a===void 0||a.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var u=U(this.customLayerPrograms.values()),d;try{for(u.s();!(d=u.n()).done;){var h=d.value;h.program.kill(),h.program=h.factory(this.webGLContext)}}catch(f){u.e(f)}finally{u.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(e,a){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[e])throw new Error('Sigma: a layer named "'.concat(e,'" already exists'));var o=At(a,{position:"absolute"},{class:"sigma-".concat(e)});return i.style&&Object.assign(o.style,i.style),this.extraElements[e]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(e,"canvas",a)}},{key:"createWebGLContext",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(e,a);a.hidden&&i.remove();var o=i.getContext("webgl2",W({preserveDrawingBuffer:!1,antialias:!1,depth:!0},a));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(e){if(e==="stage"||e==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(e,'"'));var a=this.extraElements[e];if(!a)throw new Error("Sigma: cannot kill layer ".concat(e,", which does not exist"));return a.remove(),delete this.extraElements[e],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(e,a,i){var o;if(!this.depthLayers.includes(a))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(a,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(e))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(e,{depth:a,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(e){var a=this.customLayerPrograms.get(e);return a&&(a.program.kill(),this.customLayerPrograms.delete(e),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(e){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=e,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(e){return e===this.internals.graph?this:(this.stateManager.pruneNodes(function(a){return e.hasNode(a)}),this.stateManager.pruneEdges(function(a){return e.hasEdge(a)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=e,this.edgeGroups.graph=e,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var e=this.customBBox||this.nodeExtent;return{width:e.x[1]-e.x[0]||1,height:e.y[1]-e.y[0]||1}}},{key:"getNodeDisplayData",value:function(e){var a=this.internals.nodeDataCache[e];return a?Object.assign({},a):void 0}},{key:"getEdgeDisplayData",value:function(e){var a,i,o=this.internals.edgeData[(a=(i=this.internals.edgeDataTexture)===null||i===void 0?void 0:i.getIndex(""+e))!==null&&a!==void 0?a:-1];return o?Object.assign({},o):void 0}},{key:"getNodeState",value:function(e){return this.stateManager.getNodeState(e)}},{key:"getEdgeState",value:function(e){return this.stateManager.getEdgeState(e)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(e,a){return this.stateManager.setNodeState(e,a),this}},{key:"setEdgeState",value:function(e,a){return this.stateManager.setEdgeState(e,a),this}},{key:"setGraphState",value:function(e){return this.stateManager.setGraphState(e),this}},{key:"_setPanning",value:function(e){this.stateManager.setGraphState({isPanning:e})}},{key:"_setZooming",value:function(e){this.stateManager.setGraphState({isZooming:e})}},{key:"_hasNodeDrag",value:function(){var e=this.internals.dragManager;return!!(e.pendingNode||e.session)}},{key:"_showGestureHint",value:function(e){var a=this.internals.settings;a.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new Au(this.container),this.gestureHint.show(e,a))}},{key:"setNodesState",value:function(e,a){return this.stateManager.setNodesState(e,a),this}},{key:"setEdgesState",value:function(e,a){return this.stateManager.setEdgesState(e,a),this}},{key:"updateContainerCursor",value:function(){var e=this.stateManager.hovered,a=this.resolvedStageStyle.cursor||"";this.container.style.cursor=e&&hu(this.internals,e)||a}},{key:"installStyles",value:function(e,a){var i,o,s=this,l={nodes:(i=e==null?void 0:e.nodes)!==null&&i!==void 0?i:Yt.nodes,edges:(o=e==null?void 0:e.edges)!==null&&o!==void 0?o:Yt.edges,stage:e==null?void 0:e.stage},u=Do(l.nodes),d=Ro(l.edges),h=on(l.nodes);this.nodeReducer&&(h.dependency="graph-state");var f=on(l.edges);if(this.edgeReducer&&(f.dependency="graph-state"),a.enableNodeDrag){var c=h.xAttribute,v=h.yAttribute;if((!c||!v)&&!a.dragPositionToAttributes&&!a.setNodeDragPosition)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` or `setNodeDragPosition` setting.')}if(!(e!=null&&e.nodes)&&!En.every(function(g){return s.depthLayers.includes(g)}))throw new Error("Sigma: depthLayers must include ".concat(En.join(", ")," for the built-in node styles."));if(!(e!=null&&e.edges)&&!wn.every(function(g){return s.depthLayers.includes(g)}))throw new Error("Sigma: depthLayers must include ".concat(wn.join(", ")," for the built-in edge styles."));return this.stylesDeclaration=l,this.nodeStyle=u,this.edgeStyle=d,this.edgeStyleAnalysis=f,h}},{key:"refreshStageStyle",value:function(){var e=this.resolvedStageStyle.background;this.resolvedStageStyle=Lo(this.stylesDeclaration.stage,this.stateManager.graphState);var a=this.resolvedStageStyle.background;a!==e&&(this.container.style.backgroundColor=a??""),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return W({},this.internals.settings)}},{key:"getSetting",value:function(e){return this.internals.settings[e]}},{key:"getStyles",value:function(){return W({},this.stylesDeclaration)}},{key:"setStyles",value:function(e){return this.internals.nodeStyleAnalysis=this.installStyles(e,this.internals.settings),this.refreshStageStyle(),this.refresh(),this}},{key:"getPrimitives",value:function(){return W({},this.internals.primitives)}},{key:"setSetting",value:function(e,a){return this.internals.settings[e]=a,hn(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(e,a){return this.setSetting(e,a(this.internals.settings[e])),this}},{key:"setSettings",value:function(e){return this.internals.settings=W(W({},this.internals.settings),e),hn(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(e){var a=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=kn(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!e&&a===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0,this.pendingProcess==="none"&&(this.pendingProcess="nodes");for(var o=0,s=[this.mouseLayer].concat(q(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var e=this;this.stateManager.flushGraphStateFlags();var a=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",i=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",o=!1;if(a)this.internals.graph.forEachNode(function(c){e.refreshNodeState(c)&&(o=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var s=U(this.stateManager.dirtyNodes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;this.refreshNodeState(u)&&(o=!0)}}catch(c){s.e(c)}finally{s.f()}}if(i)this.internals.graph.forEachEdge(function(c){e.refreshEdgeState(c)&&(o=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),h;try{for(d.s();!(h=d.n()).done;){var f=h.value;this.refreshEdgeState(f)&&(o=!0)}}catch(c){d.e(c)}finally{d.f()}}this.stateManager.graphStateChanged&&this.stylesDeclaration.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),o&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(e){var a=this.internals.nodeDataCache[e];if(!a||this.nodeReducer){var i,o,s,l,u=(i=this.internals.nodeDataCache[e])===null||i===void 0?void 0:i.depth,d=(o=this.internals.nodeDataCache[e])===null||o===void 0?void 0:o.zIndex,h=(s=this.internals.nodeDataCache[e])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(e);var f=this.internals.nodeDataCache[e];this.internals.attachmentManager&&f.labelAttachment!==h&&this.internals.attachmentManager.invalidateNode(e);var c;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?c=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:c=jt(f.shape||"circle"),_t((l=this.internals.nodeDataTexture).updateNode,l,[e,f.x,f.y,f.size,c].concat(q(dn(f)),[f.color])),u&&f.depth!==u&&this.updateNodeDepthRanges(e,u,f.depth);var v=this.nodeProgramIndex[e];return v!==void 0&&(this.addNodeToProgram(e,v),this.nodeProgram.invalidateBuffers()),d!==void 0&&f.zIndex!==d}var g=this.internals.graph.getNodeAttributes(e),m=this.stateManager.peekNodeState(e),p=a.size,b=a.shape,T=a.depth,x=a.zIndex,y=a.labelAttachment,_=a.rotationAlignment,E=a.labelRotationAlignment,S=a.color;this.nodeStyle(g,m,this.stateManager.graphState,this.internals.graph,a),this.postEvaluateNode(a,g,m);var k=this.nodeGraphCoords[e],A=a.x!==k.x||a.y!==k.y;if(A&&(k.x=a.x,k.y=a.y),this.normalizationFunction.applyTo(a),this.internals.nodeShapeMap?(!a.shape||!(a.shape in this.internals.nodeShapeMap))&&(a.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(a.shape=this.nodeShapeSlug),this.internals.attachmentManager&&a.labelAttachment!==y&&this.internals.attachmentManager.invalidateNode(e),Ye(this.internals.nodesWithForcedLabels,e,je(a)),Ye(this.internals.nodesWithBackdrop,e,Dr(a)),A||a.size!==p||a.shape!==b||a.rotationAlignment!==_||a.labelRotationAlignment!==E||a.color!==S){var P,L;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?L=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[a.shape]]:L=jt(a.shape||"circle"),_t((P=this.internals.nodeDataTexture).updateNode,P,[e,a.x,a.y,a.size,L].concat(q(dn(a)),[a.color]))}this.nodeBuckets.set(e,a.depth),a.depth!==T&&this.updateNodeDepthRanges(e,T,a.depth);var F=this.nodeProgramIndex[e];return F!==void 0&&(this.addNodeToProgram(e,F),this.nodeProgram.invalidateBuffers()),a.zIndex!==x}},{key:"refreshEdgeState",value:function(e){var a,i=this.internals.edgeDataTexture,o=i.getIndex(e),s=this.internals.edgeData[o];if(!s||this.edgeReducer){var l,u=s==null?void 0:s.depth,d=s==null?void 0:s.zIndex;this.updateEdge(e);var h=i.getIndex(e),f=this.internals.edgeData[h];u&&f.depth!==u&&this.updateEdgeDepthRanges(h,u,f.depth);var c=(l=this.edgePositions[h])!==null&&l!==void 0?l:-1;return c>=0&&(this.addEdgeToProgram(h,c,Ie(this.pickingState,"edge",e)),this.edgeProgram.invalidateBuffers()),d!==void 0&&f.zIndex!==d}var v=this.internals.graph.getEdgeAttributes(e),g=this.stateManager.peekEdgeState(e),m=s.depth,p=s.zIndex,b=s.size,T=s.path,x=s.selfLoopPath,y=s.parallelPath,_=s.head,E=s.tail;this.edgeStyle(v,g,this.stateManager.graphState,this.internals.graph,s),this.postEvaluateEdge(s,v),this.applyEdgeSpread(e,s,g),Ye(this.internals.edgesWithForcedLabels,e,je(s)),this.edgeDepths[o]=this.getDepthLayerIndex(s.depth),this.edgeIsParallel[o]=g.parallelCount>1,s.depth!==m&&this.updateEdgeDepthRanges(o,m,s.depth);var S=(a=this.edgePositions[o])!==null&&a!==void 0?a:-1;if(S>=0){var k=s.size!==b||s.path!==T||s.selfLoopPath!==x||s.parallelPath!==y||s.head!==_||s.tail!==E,A=Ie(this.pickingState,"edge",e);k?(this.addEdgeToProgram(o,S,A),this.edgeProgram.invalidateBuffers()):(this.edgeProgram.process(A,S,this.nodeDataByRow[i.getSourceIndex(o)],this.nodeDataByRow[i.getTargetIndex(o)],s,o),this.edgeProgram.invalidateBuffers())}return s.zIndex!==p}},{key:"refresh",value:function(e){var a=this,i=(e==null?void 0:e.skipIndexation)!==void 0?e==null?void 0:e.skipIndexation:!1,o=(e==null?void 0:e.schedule)!==void 0?e.schedule:!1,s=!e||!e.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(k,A){return a.addNode(k,A)}),this.addAllEdges(),this.pendingProcess="full";else{for(var l,u,d=((l=e.partialGraph)===null||l===void 0?void 0:l.nodes)||[],h=0,f=(d==null?void 0:d.length)||0;h<f;h++){var c,v,g=""+d[h],m=(c=this.internals.nodeDataCache[g])===null||c===void 0?void 0:c.labelAttachment;if(this.updateNode(g),this.internals.attachmentManager&&((v=this.internals.nodeDataCache[g])!==null&&v!==void 0&&v.labelAttachment||m)&&this.internals.attachmentManager.invalidateNode(g),i){var p=this.nodeProgramIndex[g];if(p===void 0)throw new Error('Sigma: node "'.concat(g,`" can't be repaint`));this.addNodeToProgram(g,p)}}i&&d.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(e==null||(u=e.partialGraph)===null||u===void 0?void 0:u.edges)||[],T=0,x=b.length;T<x;T++){var y=""+b[T];if(this.updateEdge(y),i){var _,E=this.internals.edgeDataTexture.getIndex(y),S=(_=this.edgePositions[E])!==null&&_!==void 0?_:-1;if(S<0)throw new Error('Sigma: edge "'.concat(y,`" can't be repaint`));this.addEdgeToProgram(E,S,Ie(this.pickingState,"edge",y))}}i&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var e=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){e.render()})),this}},{key:"scheduleRefresh",value:function(e){return this.refresh(W(W({},e),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(e,a){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,u=i.y,d=this.internals.settings,h=d.minCameraRatio,f=d.maxCameraRatio;typeof f=="number"&&(a=Math.min(a,f)),typeof h=="number"&&(a=Math.max(a,h));var c=a/o,v={x:this.width/2,y:this.height/2},g=this.viewportToFramedGraph(e),m=this.viewportToFramedGraph(v);return{angle:s,x:(g.x-m.x)*(1-c)+l,y:(g.y-m.y)*(1-c)+u,ratio:a}}},{key:"viewRectangle",value:function(){var e=this.viewportToFramedGraph({x:0,y:0}),a=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:e.x,y1:e.y,x2:a.x,y2:a.y,height:a.y-i.y}}},{key:"framedGraphToViewport",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!a.cameraState||!!a.viewportDimensions||!!a.graphDimensions||!!a.padding,o=a.matrix||(i?He(a.cameraState||this.camera.getState(),a.viewportDimensions||this.getDimensions(),a.graphDimensions||this.getGraphDimensions(),a.padding||this.getStagePadding()):this.matrix),s=wt(o,e);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!a.cameraState||!!a.viewportDimensions||!!a.graphDimensions||!!a.padding,o=a.matrix||(i?He(a.cameraState||this.camera.getState(),a.viewportDimensions||this.getDimensions(),a.graphDimensions||this.getGraphDimensions(),a.padding||this.getStagePadding(),!0):this.invMatrix),s=wt(o,{x:e.x/this.width*2-1,y:1-e.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(e,a))}},{key:"graphToViewport",value:function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(e),a)}},{key:"graphToFramedGraph",value:function(e){return this.normalizationFunction(e)}},{key:"framedGraphToGraph",value:function(e){return this.normalizationFunction.inverse(e)}},{key:"getGraphToViewportRatio",value:function(){var e={x:0,y:0},a={x:1,y:1},i=Math.sqrt(Math.pow(e.x-a.x,2)+Math.pow(e.y-a.y,2)),o=this.graphToViewport(e),s=this.graphToViewport(a),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var e=this.nodeGraphCoords,a=Object.keys(e);if(!a.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,u=0,d=a.length;u<d;u++){var h=e[a[u]],f=h.x,c=h.y;f<i&&(i=f),f>o&&(o=f),c<s&&(s=c),c>l&&(l=c)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(e){return this.customBBox=e,this.scheduleRender(),this}},{key:"kill",value:function(){var e,a,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeData=[],this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(e=this.internals.edgeLabelProgram)===null||e===void 0||e.kill(),(a=this.internals.edgeLabelBackgroundProgram)===null||a===void 0||a.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var u=U(this.customLayerPrograms.values()),d;try{for(u.s();!(d=u.n()).done;){var h=d.value.program;h.kill()}}catch(v){u.e(v)}finally{u.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var c in this.extraElements)this.extraElements[c].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return e/this.internals.settings.zoomToSizeRatioFunction(a)*(this.getSetting("itemSizesReference")==="positions"?a*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})($n),Iu=Fu;function oa(r,n){return typeof r=="number"?r:(J(r)==="object"&&r!==null&&"attribute"in r,n)}function zu(r){var n={},t=n.cornerRadius,e=n.rotation,a=oa(t,0),i=oa(e,0),o=`
`.concat(Yn,`
float sdf_square(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Distance to box with given corner radius
  // Based on Inigo Quilez's box SDF: https://iquilezles.org/articles/distfunctions2d/
  vec2 d = abs(p) - vec2(size - cornerRadius);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - cornerRadius;
}
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:a},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function sa(r,n){return typeof r=="number"?r:(J(r)==="object"&&r!==null&&"attribute"in r,n)}function Mu(r){var n={},t=n.cornerRadius,e=n.rotation,a=sa(t,0),i=sa(e,0),o=`
`.concat(Yn,`
float sdf_diamond(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Diamond SDF - using rhombus formula from Inigo Quilez
  // https://iquilezles.org/articles/distfunctions2d/
  // For a diamond (square rotated 45°), b = (size, size)
  vec2 b = vec2(size, -size);
  p = abs(p);
  float h = clamp((dot(b, p) + b.y * b.y) / dot(b, b), 0.0, 1.0);
  p -= b * vec2(h, h - 1.0);
  float d = length(p) * sign(p.x);

  // Apply corner radius if specified
  if (cornerRadius > 0.0) {
    d = d + cornerRadius;
  }

  return d;
}
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:a},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function Uu(r){var n={},t=n.segments,e=t===void 0?16:t,a=`
// Compute control point from curvature
// Control point is placed perpendicular to the midpoint of source-target line
vec2 computeControlPoint(vec2 source, vec2 target, float curvature) {
  vec2 midpoint = 0.5 * (source + target);
  vec2 delta = target - source;
  // Perpendicular direction (rotated 90 degrees)
  vec2 perp = vec2(-delta.y, delta.x);
  float len = length(perp);
  if (len < 0.0001) return midpoint;
  perp = perp / len;
  // Offset by curvature * edge length
  return midpoint + perp * curvature * len;
}

// Position at parameter t ∈ [0, 1]
vec2 path_curved_position(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  float u = 1.0 - t;
  return u * u * source + 2.0 * u * t * control + t * t * target;
}

// Derivative of quadratic Bezier (for efficient arc length computation)
vec2 path_curved_derivative(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  // B'(t) = 2(1-t)(P1-P0) + 2t(P2-P1)
  return 2.0 * (1.0 - t) * (control - source) + 2.0 * t * (target - control);
}

// Approximate arc length using 5-point Gauss-Legendre quadrature
float path_curved_length(vec2 source, vec2 target) {
  // Gauss-Legendre 5-point weights and abscissae
  const float x1 = 0.9061798459, x2 = 0.5384693101;
  const float w1 = 0.2369268850, w2 = 0.4786286705, w3 = 0.5688888889;

  // Transform from [-1,1] to [0,1]: t = 0.5 * (x + 1)
  float t1a = 0.5 * (-x1 + 1.0), t1b = 0.5 * (x1 + 1.0);
  float t2a = 0.5 * (-x2 + 1.0), t2b = 0.5 * (x2 + 1.0);

  // Evaluate derivative magnitudes at sample points
  float d1a = length(path_curved_derivative(t1a, source, target));
  float d1b = length(path_curved_derivative(t1b, source, target));
  float d2a = length(path_curved_derivative(t2a, source, target));
  float d2b = length(path_curved_derivative(t2b, source, target));
  float d3 = length(path_curved_derivative(0.5, source, target));

  // Sum weighted samples (factor of 0.5 for interval transformation)
  return 0.5 * (w1 * (d1a + d1b) + w2 * (d2a + d2b) + w3 * d3);
}
`;return{name:"curved",segments:e,glsl:a,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Wu(r){var n={},t=n.lengthRatio,e=t===void 0?5:t,a=n.widthRatio,i=a===void 0?4:a,o=n.margin,s=o===void 0?0:o,l=`
// Arrow SDF: triangle with base at x=0, tip at x=lengthRatio
// uv.x: 0 (base) to lengthRatio (tip), uv.y: [-halfW, +halfW]
// Returns signed distance (negative inside, positive outside)
float extremity_arrow(vec2 uv, float lengthRatio, float widthRatio) {
  float x = uv.x;
  float y = abs(uv.y);
  float halfW = widthRatio * 0.5;

  // Past the tip: euclidean distance to tip point
  if (x > lengthRatio) {
    return length(vec2(x - lengthRatio, y));
  }

  // Back edge: signed distance to x=0 line
  float backDist = -x;

  // Side edge: signed distance to sloped triangle edge
  float clampedX = max(0.0, x);
  float maxY = halfW * (1.0 - clampedX / lengthRatio);
  float sideDist = y - maxY;

  // Convex shape SDF = max of half-plane distances
  return max(backDist, sideDist);
}
`;return{name:"arrow",glsl:l,length:e,widthFactor:i,margin:s,uniforms:[],attributes:[]}}function Ou(){const r=arguments[0];for(let n=1,t=arguments.length;n<t;n++)if(arguments[n])for(const e in arguments[n])r[e]=arguments[n][e];return r}let ie=Ou;typeof Object.assign=="function"&&(ie=Object.assign);function ye(r,n,t,e){const a=r._nodes.get(n);let i=null;return a&&(e==="mixed"?i=a.out&&a.out[t]||a.undirected&&a.undirected[t]:e==="directed"?i=a.out&&a.out[t]:i=a.undirected&&a.undirected[t]),i}function de(r){return typeof r=="object"&&r!==null}function ci(r){let n;for(n in r)return!1;return!0}function ve(r,n,t){Object.defineProperty(r,n,{enumerable:!1,configurable:!1,writable:!0,value:t})}function xe(r,n,t){const e={enumerable:!0,configurable:!0};typeof t=="function"?e.get=t:(e.value=t,e.writable=!1),Object.defineProperty(r,n,e)}function la(r){return!(!de(r)||r.attributes&&!Array.isArray(r.attributes))}function Bu(){let r=Math.floor(Math.random()*256)&255;return()=>r++}function ke(){const r=arguments;let n=null,t=-1;return{[Symbol.iterator](){return this},next(){let e=null;do{if(n===null){if(t++,t>=r.length)return{done:!0};n=r[t][Symbol.iterator]()}if(e=n.next(),e.done){n=null;continue}break}while(!0);return e}}}function st(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}class rr extends Error{constructor(n){super(),this.name="GraphError",this.message=n}}class H extends rr{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,H.prototype.constructor)}}class O extends rr{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,O.prototype.constructor)}}class X extends rr{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,X.prototype.constructor)}}function fi(r,n){this.key=r,this.attributes=n,this.clear()}fi.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function gi(r,n){this.key=r,this.attributes=n,this.clear()}gi.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function pi(r,n){this.key=r,this.attributes=n,this.clear()}pi.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function lt(r,n,t,e,a){this.key=n,this.attributes=a,this.undirected=r,this.source=t,this.target=e}lt.prototype.attach=function(){let r="out",n="in";this.undirected&&(r=n="undirected");const t=this.source.key,e=this.target.key;this.source[r][e]=this,!(this.undirected&&t===e)&&(this.target[n][t]=this)};lt.prototype.attachMulti=function(){let r="out",n="in";const t=this.source.key,e=this.target.key;this.undirected&&(r=n="undirected");const a=this.source[r],i=a[e];if(typeof i>"u"){a[e]=this,this.undirected&&t===e||(this.target[n][t]=this);return}i.previous=this,this.next=i,a[e]=this,this.target[n][t]=this};lt.prototype.detach=function(){const r=this.source.key,n=this.target.key;let t="out",e="in";this.undirected&&(t=e="undirected"),delete this.source[t][n],delete this.target[e][r]};lt.prototype.detachMulti=function(){const r=this.source.key,n=this.target.key;let t="out",e="in";this.undirected&&(t=e="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][n],delete this.target[e][r]):(this.next.previous=void 0,this.source[t][n]=this.next,this.target[e][r]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};const vi=0,mi=1,$u=2,yi=3;function Ce(r,n,t,e,a,i,o){let s,l,u,d;if(e=""+e,t===vi){if(s=r._nodes.get(e),!s)throw new O(`Graph.${n}: could not find the "${e}" node in the graph.`);u=a,d=i}else if(t===yi){if(a=""+a,l=r._edges.get(a),!l)throw new O(`Graph.${n}: could not find the "${a}" edge in the graph.`);const h=l.source.key,f=l.target.key;if(e===h)s=l.target;else if(e===f)s=l.source;else throw new O(`Graph.${n}: the "${e}" node is not attached to the "${a}" edge (${h}, ${f}).`);u=i,d=o}else{if(l=r._edges.get(e),!l)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`);t===mi?s=l.source:s=l.target,u=a,d=i}return[s,u,d]}function Hu(r,n,t){r.prototype[n]=function(e,a,i){const[o,s]=Ce(this,n,t,e,a,i);return o.attributes[s]}}function ju(r,n,t){r.prototype[n]=function(e,a){const[i]=Ce(this,n,t,e,a);return i.attributes}}function Vu(r,n,t){r.prototype[n]=function(e,a,i){const[o,s]=Ce(this,n,t,e,a,i);return o.attributes.hasOwnProperty(s)}}function qu(r,n,t){r.prototype[n]=function(e,a,i,o){const[s,l,u]=Ce(this,n,t,e,a,i,o);return s.attributes[l]=u,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Xu(r,n,t){r.prototype[n]=function(e,a,i,o){const[s,l,u]=Ce(this,n,t,e,a,i,o);if(typeof u!="function")throw new H(`Graph.${n}: updater should be a function.`);const d=s.attributes,h=u(d[l]);return d[l]=h,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Yu(r,n,t){r.prototype[n]=function(e,a,i){const[o,s]=Ce(this,n,t,e,a,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function Ku(r,n,t){r.prototype[n]=function(e,a,i){const[o,s]=Ce(this,n,t,e,a,i);if(!de(s))throw new H(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function Zu(r,n,t){r.prototype[n]=function(e,a,i){const[o,s]=Ce(this,n,t,e,a,i);if(!de(s))throw new H(`Graph.${n}: provided attributes are not a plain object.`);return ie(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Qu(r,n,t){r.prototype[n]=function(e,a,i){const[o,s]=Ce(this,n,t,e,a,i);if(typeof s!="function")throw new H(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}const Ju=[{name:r=>`get${r}Attribute`,attacher:Hu},{name:r=>`get${r}Attributes`,attacher:ju},{name:r=>`has${r}Attribute`,attacher:Vu},{name:r=>`set${r}Attribute`,attacher:qu},{name:r=>`update${r}Attribute`,attacher:Xu},{name:r=>`remove${r}Attribute`,attacher:Yu},{name:r=>`replace${r}Attributes`,attacher:Ku},{name:r=>`merge${r}Attributes`,attacher:Zu},{name:r=>`update${r}Attributes`,attacher:Qu}];function ed(r){Ju.forEach(function({name:n,attacher:t}){t(r,n("Node"),vi),t(r,n("Source"),mi),t(r,n("Target"),$u),t(r,n("Opposite"),yi)})}function td(r,n,t){r.prototype[n]=function(e,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const o=""+e,s=""+a;if(a=arguments[2],i=ye(this,o,s,t),!i)throw new O(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}return i.attributes[a]}}function nd(r,n,t){r.prototype[n]=function(e){let a;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const i=""+e,o=""+arguments[1];if(a=ye(this,i,o,t),!a)throw new O(`Graph.${n}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,a=this._edges.get(e),!a)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}return a.attributes}}function rd(r,n,t){r.prototype[n]=function(e,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const o=""+e,s=""+a;if(a=arguments[2],i=ye(this,o,s,t),!i)throw new O(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}return i.attributes.hasOwnProperty(a)}}function ad(r,n,t){r.prototype[n]=function(e,a,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const s=""+e,l=""+a;if(a=arguments[2],i=arguments[3],o=ye(this,s,l,t),!o)throw new O(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,o=this._edges.get(e),!o)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}return o.attributes[a]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:a}),this}}function id(r,n,t){r.prototype[n]=function(e,a,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const s=""+e,l=""+a;if(a=arguments[2],i=arguments[3],o=ye(this,s,l,t),!o)throw new O(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,o=this._edges.get(e),!o)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}if(typeof i!="function")throw new H(`Graph.${n}: updater should be a function.`);return o.attributes[a]=i(o.attributes[a]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:a}),this}}function od(r,n,t){r.prototype[n]=function(e,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const o=""+e,s=""+a;if(a=arguments[2],i=ye(this,o,s,t),!i)throw new O(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}return delete i.attributes[a],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:a}),this}}function sd(r,n,t){r.prototype[n]=function(e,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const o=""+e,s=""+a;if(a=arguments[2],i=ye(this,o,s,t),!i)throw new O(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}if(!de(a))throw new H(`Graph.${n}: provided attributes are not a plain object.`);return i.attributes=a,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function ld(r,n,t){r.prototype[n]=function(e,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const o=""+e,s=""+a;if(a=arguments[2],i=ye(this,o,s,t),!i)throw new O(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}if(!de(a))throw new H(`Graph.${n}: provided attributes are not a plain object.`);return ie(i.attributes,a),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:a}),this}}function ud(r,n,t){r.prototype[n]=function(e,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);const o=""+e,s=""+a;if(a=arguments[2],i=ye(this,o,s,t),!i)throw new O(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new O(`Graph.${n}: could not find the "${e}" edge in the graph.`)}if(typeof a!="function")throw new H(`Graph.${n}: provided updater is not a function.`);return i.attributes=a(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}const dd=[{name:r=>`get${r}Attribute`,attacher:td},{name:r=>`get${r}Attributes`,attacher:nd},{name:r=>`has${r}Attribute`,attacher:rd},{name:r=>`set${r}Attribute`,attacher:ad},{name:r=>`update${r}Attribute`,attacher:id},{name:r=>`remove${r}Attribute`,attacher:od},{name:r=>`replace${r}Attributes`,attacher:sd},{name:r=>`merge${r}Attributes`,attacher:ld},{name:r=>`update${r}Attributes`,attacher:ud}];function hd(r){dd.forEach(function({name:n,attacher:t}){t(r,n("Edge"),"mixed"),t(r,n("DirectedEdge"),"directed"),t(r,n("UndirectedEdge"),"undirected")})}const cd=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function fd(r,n,t,e){let a=!1;for(const i in n){if(i===e)continue;const o=n[i];if(a=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),r&&a)return o.key}}function gd(r,n,t,e){let a,i,o,s=!1;for(const l in n)if(l!==e){a=n[l];do{if(i=a.source,o=a.target,s=t(a.key,a.attributes,i.key,o.key,i.attributes,o.attributes,a.undirected),r&&s)return a.key;a=a.next}while(a!==void 0)}}function mn(r,n){const t=Object.keys(r),e=t.length;let a,i=0;return{[Symbol.iterator](){return this},next(){do if(a)a=a.next;else{if(i>=e)return{done:!0};const o=t[i++];if(o===n){a=void 0;continue}a=r[o]}while(!a);return{done:!1,value:{edge:a.key,attributes:a.attributes,source:a.source.key,target:a.target.key,sourceAttributes:a.source.attributes,targetAttributes:a.target.attributes,undirected:a.undirected}}}}}function pd(r,n,t,e){const a=n[t];if(!a)return;const i=a.source,o=a.target;if(e(a.key,a.attributes,i.key,o.key,i.attributes,o.attributes,a.undirected)&&r)return a.key}function vd(r,n,t,e){let a=n[t];if(!a)return;let i=!1;do{if(i=e(a.key,a.attributes,a.source.key,a.target.key,a.source.attributes,a.target.attributes,a.undirected),r&&i)return a.key;a=a.next}while(a!==void 0)}function yn(r,n){let t=r[n];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};const a={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:a}}};let e=!1;return{[Symbol.iterator](){return this},next(){return e===!0?{done:!0}:(e=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function md(r,n){if(r.size===0)return[];if(n==="mixed"||n===r.type)return Array.from(r._edges.keys());const t=n==="undirected"?r.undirectedSize:r.directedSize,e=new Array(t),a=n==="undirected",i=r._edges.values();let o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===a&&(e[o++]=l.key);return e}function bi(r,n,t,e){if(n.size===0)return;const a=t!=="mixed"&&t!==n.type,i=t==="undirected";let o,s,l=!1;const u=n._edges.values();for(;o=u.next(),o.done!==!0;){if(s=o.value,a&&s.undirected!==i)continue;const{key:d,attributes:h,source:f,target:c}=s;if(l=e(d,h,f.key,c.key,f.attributes,c.attributes,s.undirected),r&&l)return d}}function yd(r,n){if(r.size===0)return st();const t=n!=="mixed"&&n!==r.type,e=n==="undirected",a=r._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=a.next(),i.done)return i;if(o=i.value,!(t&&o.undirected!==e))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function ar(r,n,t,e,a,i){const o=n?gd:fd;let s;if(t!=="undirected"&&(e!=="out"&&(s=o(r,a.in,i),r&&s)||e!=="in"&&(s=o(r,a.out,i,e?void 0:a.key),r&&s))||t!=="directed"&&(s=o(r,a.undirected,i),r&&s))return s}function bd(r,n,t,e){const a=[];return ar(!1,r,n,t,e,function(i){a.push(i)}),a}function xd(r,n,t){let e=st();return r!=="undirected"&&(n!=="out"&&typeof t.in<"u"&&(e=ke(e,mn(t.in))),n!=="in"&&typeof t.out<"u"&&(e=ke(e,mn(t.out,n?void 0:t.key)))),r!=="directed"&&typeof t.undirected<"u"&&(e=ke(e,mn(t.undirected))),e}function ir(r,n,t,e,a,i,o){const s=t?vd:pd;let l;if(n!=="undirected"&&(typeof a.in<"u"&&e!=="out"&&(l=s(r,a.in,i,o),r&&l)||typeof a.out<"u"&&e!=="in"&&(e||a.key!==i)&&(l=s(r,a.out,i,o),r&&l))||n!=="directed"&&typeof a.undirected<"u"&&(l=s(r,a.undirected,i,o),r&&l))return l}function _d(r,n,t,e,a){const i=[];return ir(!1,r,n,t,e,a,function(o){i.push(o)}),i}function Td(r,n,t,e){let a=st();return r!=="undirected"&&(typeof t.in<"u"&&n!=="out"&&e in t.in&&(a=ke(a,yn(t.in,e))),typeof t.out<"u"&&n!=="in"&&e in t.out&&(n||t.key!==e)&&(a=ke(a,yn(t.out,e)))),r!=="directed"&&typeof t.undirected<"u"&&e in t.undirected&&(a=ke(a,yn(t.undirected,e))),a}function Sd(r,n){const{name:t,type:e,direction:a}=n;r.prototype[t]=function(i,o){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return[];if(!arguments.length)return md(this,e);if(arguments.length===1){i=""+i;const s=this._nodes.get(i);if(typeof s>"u")throw new O(`Graph.${t}: could not find the "${i}" node in the graph.`);return bd(this.multi,e==="mixed"?this.type:e,a,s)}if(arguments.length===2){i=""+i,o=""+o;const s=this._nodes.get(i);if(!s)throw new O(`Graph.${t}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new O(`Graph.${t}:  could not find the "${o}" target node in the graph.`);return _d(e,this.multi,a,s,o)}throw new H(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Ed(r,n){const{name:t,type:e,direction:a}=n,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[i]=function(u,d,h){if(!(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)){if(arguments.length===1)return h=u,bi(!1,this,e,h);if(arguments.length===2){u=""+u,h=d;const f=this._nodes.get(u);if(typeof f>"u")throw new O(`Graph.${i}: could not find the "${u}" node in the graph.`);return ar(!1,this.multi,e==="mixed"?this.type:e,a,f,h)}if(arguments.length===3){u=""+u,d=""+d;const f=this._nodes.get(u);if(!f)throw new O(`Graph.${i}:  could not find the "${u}" source node in the graph.`);if(!this._nodes.has(d))throw new O(`Graph.${i}:  could not find the "${d}" target node in the graph.`);return ir(!1,e,this.multi,a,f,d,h)}throw new H(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};const o="map"+t[0].toUpperCase()+t.slice(1);r.prototype[o]=function(){const u=Array.prototype.slice.call(arguments),d=u.pop();let h;if(u.length===0){let f=0;e!=="directed"&&(f+=this.undirectedSize),e!=="undirected"&&(f+=this.directedSize),h=new Array(f);let c=0;u.push((v,g,m,p,b,T,x)=>{h[c++]=d(v,g,m,p,b,T,x)})}else h=[],u.push((f,c,v,g,m,p,b)=>{h.push(d(f,c,v,g,m,p,b))});return this[i].apply(this,u),h};const s="filter"+t[0].toUpperCase()+t.slice(1);r.prototype[s]=function(){const u=Array.prototype.slice.call(arguments),d=u.pop(),h=[];return u.push((f,c,v,g,m,p,b)=>{d(f,c,v,g,m,p,b)&&h.push(f)}),this[i].apply(this,u),h};const l="reduce"+t[0].toUpperCase()+t.slice(1);r.prototype[l]=function(){let u=Array.prototype.slice.call(arguments);if(u.length<2||u.length>4)throw new H(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${u.length}).`);if(typeof u[u.length-1]=="function"&&typeof u[u.length-2]!="function")throw new H(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let d,h;u.length===2?(d=u[0],h=u[1],u=[]):u.length===3?(d=u[1],h=u[2],u=[u[0]]):u.length===4&&(d=u[2],h=u[3],u=[u[0],u[1]]);let f=h;return u.push((c,v,g,m,p,b,T)=>{f=d(f,c,v,g,m,p,b,T)}),this[i].apply(this,u),f}}function wd(r,n){const{name:t,type:e,direction:a}=n,i="find"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[i]=function(l,u,d){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return!1;if(arguments.length===1)return d=l,bi(!0,this,e,d);if(arguments.length===2){l=""+l,d=u;const h=this._nodes.get(l);if(typeof h>"u")throw new O(`Graph.${i}: could not find the "${l}" node in the graph.`);return ar(!0,this.multi,e==="mixed"?this.type:e,a,h,d)}if(arguments.length===3){l=""+l,u=""+u;const h=this._nodes.get(l);if(!h)throw new O(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(u))throw new O(`Graph.${i}:  could not find the "${u}" target node in the graph.`);return ir(!0,e,this.multi,a,h,u,d)}throw new H(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};const o="some"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[o]=function(){const l=Array.prototype.slice.call(arguments),u=l.pop();return l.push((h,f,c,v,g,m,p)=>u(h,f,c,v,g,m,p)),!!this[i].apply(this,l)};const s="every"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[s]=function(){const l=Array.prototype.slice.call(arguments),u=l.pop();return l.push((h,f,c,v,g,m,p)=>!u(h,f,c,v,g,m,p)),!this[i].apply(this,l)}}function Ad(r,n){const{name:t,type:e,direction:a}=n,i=t.slice(0,-1)+"Entries";r.prototype[i]=function(o,s){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return st();if(!arguments.length)return yd(this,e);if(arguments.length===1){o=""+o;const l=this._nodes.get(o);if(!l)throw new O(`Graph.${i}: could not find the "${o}" node in the graph.`);return xd(e,a,l)}if(arguments.length===2){o=""+o,s=""+s;const l=this._nodes.get(o);if(!l)throw new O(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new O(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return Td(e,a,l,s)}throw new H(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Dd(r){cd.forEach(n=>{Sd(r,n),Ed(r,n),wd(r,n),Ad(r,n)})}const Rd=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function an(){this.A=null,this.B=null}an.prototype.wrap=function(r){this.A===null?this.A=r:this.B===null&&(this.B=r)};an.prototype.has=function(r){return this.A!==null&&r in this.A||this.B!==null&&r in this.B};function pt(r,n,t,e,a){for(const i in e){const o=e[i],s=o.source,l=o.target,u=s===t?l:s;if(n&&n.has(u.key))continue;const d=a(u.key,u.attributes);if(r&&d)return u.key}}function or(r,n,t,e,a){if(n!=="mixed"){if(n==="undirected")return pt(r,null,e,e.undirected,a);if(typeof t=="string")return pt(r,null,e,e[t],a)}const i=new an;let o;if(n!=="undirected"){if(t!=="out"){if(o=pt(r,null,e,e.in,a),r&&o)return o;i.wrap(e.in)}if(t!=="in"){if(o=pt(r,i,e,e.out,a),r&&o)return o;i.wrap(e.out)}}if(n!=="directed"&&(o=pt(r,i,e,e.undirected,a),r&&o))return o}function kd(r,n,t){if(r!=="mixed"){if(r==="undirected")return Object.keys(t.undirected);if(typeof n=="string")return Object.keys(t[n])}const e=[];return or(!1,r,n,t,function(a){e.push(a)}),e}function vt(r,n,t){const e=Object.keys(t),a=e.length;let i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=a)return r&&r.wrap(t),{done:!0};const s=t[e[i++]],l=s.source,u=s.target;if(o=l===n?u:l,r&&r.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function Ld(r,n,t){if(r!=="mixed"){if(r==="undirected")return vt(null,t,t.undirected);if(typeof n=="string")return vt(null,t,t[n])}let e=st();const a=new an;return r!=="undirected"&&(n!=="out"&&(e=ke(e,vt(a,t,t.in))),n!=="in"&&(e=ke(e,vt(a,t,t.out)))),r!=="directed"&&(e=ke(e,vt(a,t,t.undirected))),e}function Cd(r,n){const{name:t,type:e,direction:a}=n;r.prototype[t]=function(i){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return[];i=""+i;const o=this._nodes.get(i);if(typeof o>"u")throw new O(`Graph.${t}: could not find the "${i}" node in the graph.`);return kd(e==="mixed"?this.type:e,a,o)}}function Pd(r,n){const{name:t,type:e,direction:a}=n,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[i]=function(u,d){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return;u=""+u;const h=this._nodes.get(u);if(typeof h>"u")throw new O(`Graph.${i}: could not find the "${u}" node in the graph.`);or(!1,e==="mixed"?this.type:e,a,h,d)};const o="map"+t[0].toUpperCase()+t.slice(1);r.prototype[o]=function(u,d){const h=[];return this[i](u,(f,c)=>{h.push(d(f,c))}),h};const s="filter"+t[0].toUpperCase()+t.slice(1);r.prototype[s]=function(u,d){const h=[];return this[i](u,(f,c)=>{d(f,c)&&h.push(f)}),h};const l="reduce"+t[0].toUpperCase()+t.slice(1);r.prototype[l]=function(u,d,h){if(arguments.length<3)throw new H(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=h;return this[i](u,(c,v)=>{f=d(f,c,v)}),f}}function Gd(r,n){const{name:t,type:e,direction:a}=n,i=t[0].toUpperCase()+t.slice(1,-1),o="find"+i;r.prototype[o]=function(u,d){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return;u=""+u;const h=this._nodes.get(u);if(typeof h>"u")throw new O(`Graph.${o}: could not find the "${u}" node in the graph.`);return or(!0,e==="mixed"?this.type:e,a,h,d)};const s="some"+i;r.prototype[s]=function(u,d){return!!this[o](u,d)};const l="every"+i;r.prototype[l]=function(u,d){return!this[o](u,(f,c)=>!d(f,c))}}function Nd(r,n){const{name:t,type:e,direction:a}=n,i=t.slice(0,-1)+"Entries";r.prototype[i]=function(o){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return st();o=""+o;const s=this._nodes.get(o);if(typeof s>"u")throw new O(`Graph.${i}: could not find the "${o}" node in the graph.`);return Ld(e==="mixed"?this.type:e,a,s)}}function Fd(r){Rd.forEach(n=>{Cd(r,n),Pd(r,n),Gd(r,n),Nd(r,n)})}function Bt(r,n,t,e,a){const i=e._nodes.values(),o=e.type;let s,l,u,d,h,f;for(;s=i.next(),s.done!==!0;){let c=!1;if(l=s.value,o!=="undirected"){d=l.out;for(u in d){h=d[u];do f=h.target,c=!0,a(l.key,f.key,l.attributes,f.attributes,h.key,h.attributes,h.undirected),h=h.next;while(h)}}if(o!=="directed"){d=l.undirected;for(u in d)if(!(n&&l.key>u)){h=d[u];do f=h.target,f.key!==u&&(f=h.source),c=!0,a(l.key,f.key,l.attributes,f.attributes,h.key,h.attributes,h.undirected),h=h.next;while(h)}}t&&!c&&a(l.key,null,l.attributes,null,null,null,null)}}function Id(r,n){const t={key:r};return ci(n.attributes)||(t.attributes=ie({},n.attributes)),t}function zd(r,n,t){const e={key:n,source:t.source.key,target:t.target.key};return ci(t.attributes)||(e.attributes=ie({},t.attributes)),r==="mixed"&&t.undirected&&(e.undirected=!0),e}function Md(r){if(!de(r))throw new H('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in r))throw new H("Graph.import: serialized node is missing its key.");if("attributes"in r&&(!de(r.attributes)||r.attributes===null))throw new H("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function Ud(r){if(!de(r))throw new H('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in r))throw new H("Graph.import: serialized edge is missing its source.");if(!("target"in r))throw new H("Graph.import: serialized edge is missing its target.");if("attributes"in r&&(!de(r.attributes)||r.attributes===null))throw new H("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in r&&typeof r.undirected!="boolean")throw new H("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}const Wd=Bu(),Od=new Set(["directed","undirected","mixed"]),ua=new Set(["domain","_events","_eventsCount","_maxListeners"]),Bd=[{name:r=>`${r}Edge`,generateKey:!0},{name:r=>`${r}DirectedEdge`,generateKey:!0,type:"directed"},{name:r=>`${r}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:r=>`${r}EdgeWithKey`},{name:r=>`${r}DirectedEdgeWithKey`,type:"directed"},{name:r=>`${r}UndirectedEdgeWithKey`,type:"undirected"}],$d={allowSelfLoops:!0,multi:!1,type:"mixed"};function Hd(r,n,t){if(t&&!de(t))throw new H(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(n=""+n,t=t||{},r._nodes.has(n))throw new X(`Graph.addNode: the "${n}" node already exist in the graph.`);const e=new r.NodeDataClass(n,t);return r._nodes.set(n,e),r.emit("nodeAdded",{key:n,attributes:t}),e}function da(r,n,t){const e=new r.NodeDataClass(n,t);return r._nodes.set(n,e),r.emit("nodeAdded",{key:n,attributes:t}),e}function xi(r,n,t,e,a,i,o,s){if(!e&&r.type==="undirected")throw new X(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(e&&r.type==="directed")throw new X(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!de(s))throw new H(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!r.allowSelfLoops&&i===o)throw new X(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);const l=r._nodes.get(i),u=r._nodes.get(o);if(!l)throw new O(`Graph.${n}: source node "${i}" not found.`);if(!u)throw new O(`Graph.${n}: target node "${o}" not found.`);const d={key:null,undirected:e,source:i,target:o,attributes:s};if(t)a=r._edgeKeyGenerator();else if(a=""+a,r._edges.has(a))throw new X(`Graph.${n}: the "${a}" edge already exists in the graph.`);if(!r.multi&&(e?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new X(`Graph.${n}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);const h=new lt(e,a,l,u,s);r._edges.set(a,h);const f=i===o;return e?(l.undirectedDegree++,u.undirectedDegree++,f&&(l.undirectedLoops++,r._undirectedSelfLoopCount++)):(l.outDegree++,u.inDegree++,f&&(l.directedLoops++,r._directedSelfLoopCount++)),r.multi?h.attachMulti():h.attach(),e?r._undirectedSize++:r._directedSize++,d.key=a,r.emit("edgeAdded",d),a}function jd(r,n,t,e,a,i,o,s,l){if(!e&&r.type==="undirected")throw new X(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(e&&r.type==="directed")throw new X(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new H(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!de(s))throw new H(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let u;if(l&&(u=s,s=void 0),!r.allowSelfLoops&&i===o)throw new X(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let d=r._nodes.get(i),h=r._nodes.get(o),f,c;if(!t&&(f=r._edges.get(a),f)){if((f.source.key!==i||f.target.key!==o)&&(!e||f.source.key!==o||f.target.key!==i))throw new X(`Graph.${n}: inconsistency detected when attempting to merge the "${a}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);c=f}if(!c&&!r.multi&&d&&(c=e?d.undirected[o]:d.out[o]),c){const b=[c.key,!1,!1,!1];if(l?!u:!s)return b;if(l){const T=c.attributes;c.attributes=u(T),r.emit("edgeAttributesUpdated",{type:"replace",key:c.key,attributes:c.attributes})}else ie(c.attributes,s),r.emit("edgeAttributesUpdated",{type:"merge",key:c.key,attributes:c.attributes,data:s});return b}s=s||{},l&&u&&(s=u(s));const v={key:null,undirected:e,source:i,target:o,attributes:s};if(t)a=r._edgeKeyGenerator();else if(a=""+a,r._edges.has(a))throw new X(`Graph.${n}: the "${a}" edge already exists in the graph.`);let g=!1,m=!1;d||(d=da(r,i,{}),g=!0,i===o&&(h=d,m=!0)),h||(h=da(r,o,{}),m=!0),f=new lt(e,a,d,h,s),r._edges.set(a,f);const p=i===o;return e?(d.undirectedDegree++,h.undirectedDegree++,p&&(d.undirectedLoops++,r._undirectedSelfLoopCount++)):(d.outDegree++,h.inDegree++,p&&(d.directedLoops++,r._directedSelfLoopCount++)),r.multi?f.attachMulti():f.attach(),e?r._undirectedSize++:r._directedSize++,v.key=a,r.emit("edgeAdded",v),[a,!0,g,m]}function Je(r,n){r._edges.delete(n.key);const{source:t,target:e,attributes:a}=n,i=n.undirected,o=t===e;i?(t.undirectedDegree--,e.undirectedDegree--,o&&(t.undirectedLoops--,r._undirectedSelfLoopCount--)):(t.outDegree--,e.inDegree--,o&&(t.directedLoops--,r._directedSelfLoopCount--)),r.multi?n.detachMulti():n.detach(),i?r._undirectedSize--:r._directedSize--,r.emit("edgeDropped",{key:n.key,attributes:a,source:t.key,target:e.key,undirected:i})}class ne extends Un.EventEmitter{constructor(n){if(super(),n=ie({},$d,n),typeof n.multi!="boolean")throw new H(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!Od.has(n.type))throw new H(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new H(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);const t=n.type==="mixed"?fi:n.type==="directed"?gi:pi;ve(this,"NodeDataClass",t);const e="geid_"+Wd()+"_";let a=0;const i=()=>{let o;do o=e+a++;while(this._edges.has(o));return o};ve(this,"_attributes",{}),ve(this,"_nodes",new Map),ve(this,"_edges",new Map),ve(this,"_directedSize",0),ve(this,"_undirectedSize",0),ve(this,"_directedSelfLoopCount",0),ve(this,"_undirectedSelfLoopCount",0),ve(this,"_edgeKeyGenerator",i),ve(this,"_options",n),ua.forEach(o=>ve(this,o,this[o])),xe(this,"order",()=>this._nodes.size),xe(this,"size",()=>this._edges.size),xe(this,"directedSize",()=>this._directedSize),xe(this,"undirectedSize",()=>this._undirectedSize),xe(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),xe(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),xe(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),xe(this,"multi",this._options.multi),xe(this,"type",this._options.type),xe(this,"allowSelfLoops",this._options.allowSelfLoops),xe(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,t){if(this.type==="undirected")return!1;if(arguments.length===1){const e=""+n,a=this._edges.get(e);return!!a&&!a.undirected}else if(arguments.length===2){n=""+n,t=""+t;const e=this._nodes.get(n);return e?e.out.hasOwnProperty(t):!1}throw new H(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,t){if(this.type==="directed")return!1;if(arguments.length===1){const e=""+n,a=this._edges.get(e);return!!a&&a.undirected}else if(arguments.length===2){n=""+n,t=""+t;const e=this._nodes.get(n);return e?e.undirected.hasOwnProperty(t):!1}throw new H(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,t){if(arguments.length===1){const e=""+n;return this._edges.has(e)}else if(arguments.length===2){n=""+n,t=""+t;const e=this._nodes.get(n);return e?typeof e.out<"u"&&e.out.hasOwnProperty(t)||typeof e.undirected<"u"&&e.undirected.hasOwnProperty(t):!1}throw new H(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,t){if(this.type==="undirected")return;if(n=""+n,t=""+t,this.multi)throw new X("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");const e=this._nodes.get(n);if(!e)throw new O(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new O(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);const a=e.out&&e.out[t]||void 0;if(a)return a.key}undirectedEdge(n,t){if(this.type==="directed")return;if(n=""+n,t=""+t,this.multi)throw new X("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");const e=this._nodes.get(n);if(!e)throw new O(`Graph.undirectedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new O(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);const a=e.undirected&&e.undirected[t]||void 0;if(a)return a.key}edge(n,t){if(this.multi)throw new X("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,t=""+t;const e=this._nodes.get(n);if(!e)throw new O(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new O(`Graph.edge: could not find the "${t}" target node in the graph.`);const a=e.out&&e.out[t]||e.undirected&&e.undirected[t]||void 0;if(a)return a.key}areDirectedNeighbors(n,t){n=""+n,t=""+t;const e=this._nodes.get(n);if(!e)throw new O(`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in e.in||t in e.out}areOutNeighbors(n,t){n=""+n,t=""+t;const e=this._nodes.get(n);if(!e)throw new O(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in e.out}areInNeighbors(n,t){n=""+n,t=""+t;const e=this._nodes.get(n);if(!e)throw new O(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in e.in}areUndirectedNeighbors(n,t){n=""+n,t=""+t;const e=this._nodes.get(n);if(!e)throw new O(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:t in e.undirected}areNeighbors(n,t){n=""+n,t=""+t;const e=this._nodes.get(n);if(!e)throw new O(`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(t in e.in||t in e.out)||this.type!=="directed"&&t in e.undirected}areInboundNeighbors(n,t){n=""+n,t=""+t;const e=this._nodes.get(n);if(!e)throw new O(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in e.in||this.type!=="directed"&&t in e.undirected}areOutboundNeighbors(n,t){n=""+n,t=""+t;const e=this._nodes.get(n);if(!e)throw new O(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in e.out||this.type!=="directed"&&t in e.undirected}inDegree(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree}outDegree(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree}inboundDegree(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let e=0;return this.type!=="directed"&&(e+=t.undirectedDegree),this.type!=="undirected"&&(e+=t.inDegree),e}outboundDegree(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let e=0;return this.type!=="directed"&&(e+=t.undirectedDegree),this.type!=="undirected"&&(e+=t.outDegree),e}degree(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.degree: could not find the "${n}" node in the graph.`);let e=0;return this.type!=="directed"&&(e+=t.undirectedDegree),this.type!=="undirected"&&(e+=t.inDegree+t.outDegree),e}inDegreeWithoutSelfLoops(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let e=0,a=0;return this.type!=="directed"&&(e+=t.undirectedDegree,a+=t.undirectedLoops*2),this.type!=="undirected"&&(e+=t.inDegree,a+=t.directedLoops),e-a}outboundDegreeWithoutSelfLoops(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let e=0,a=0;return this.type!=="directed"&&(e+=t.undirectedDegree,a+=t.undirectedLoops*2),this.type!=="undirected"&&(e+=t.outDegree,a+=t.directedLoops),e-a}degreeWithoutSelfLoops(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let e=0,a=0;return this.type!=="directed"&&(e+=t.undirectedDegree,a+=t.undirectedLoops*2),this.type!=="undirected"&&(e+=t.inDegree+t.outDegree,a+=t.directedLoops*2),e-a}source(n){n=""+n;const t=this._edges.get(n);if(!t)throw new O(`Graph.source: could not find the "${n}" edge in the graph.`);return t.source.key}target(n){n=""+n;const t=this._edges.get(n);if(!t)throw new O(`Graph.target: could not find the "${n}" edge in the graph.`);return t.target.key}extremities(n){n=""+n;const t=this._edges.get(n);if(!t)throw new O(`Graph.extremities: could not find the "${n}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(n,t){n=""+n,t=""+t;const e=this._edges.get(t);if(!e)throw new O(`Graph.opposite: could not find the "${t}" edge in the graph.`);const a=e.source.key,i=e.target.key;if(n===a)return i;if(n===i)return a;throw new O(`Graph.opposite: the "${n}" node is not attached to the "${t}" edge (${a}, ${i}).`)}hasExtremity(n,t){n=""+n,t=""+t;const e=this._edges.get(n);if(!e)throw new O(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return e.source.key===t||e.target.key===t}isUndirected(n){n=""+n;const t=this._edges.get(n);if(!t)throw new O(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return t.undirected}isDirected(n){n=""+n;const t=this._edges.get(n);if(!t)throw new O(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!t.undirected}isSelfLoop(n){n=""+n;const t=this._edges.get(n);if(!t)throw new O(`Graph.isSelfLoop: could not find the "${n}" edge in the graph.`);return t.source===t.target}addNode(n,t){return Hd(this,n,t).key}mergeNode(n,t){if(t&&!de(t))throw new H(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);n=""+n,t=t||{};let e=this._nodes.get(n);return e?(t&&(ie(e.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:e.attributes,data:t})),[n,!1]):(e=new this.NodeDataClass(n,t),this._nodes.set(n,e),this.emit("nodeAdded",{key:n,attributes:t}),[n,!0])}updateNode(n,t){if(t&&typeof t!="function")throw new H(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);n=""+n;let e=this._nodes.get(n);if(e){if(t){const i=e.attributes;e.attributes=t(i),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:e.attributes})}return[n,!1]}const a=t?t({}):{};return e=new this.NodeDataClass(n,a),this._nodes.set(n,e),this.emit("nodeAdded",{key:n,attributes:a}),[n,!0]}dropNode(n){n=""+n;const t=this._nodes.get(n);if(!t)throw new O(`Graph.dropNode: could not find the "${n}" node in the graph.`);let e;if(this.type!=="undirected"){for(const a in t.out){e=t.out[a];do Je(this,e),e=e.next;while(e)}for(const a in t.in){e=t.in[a];do Je(this,e),e=e.next;while(e)}}if(this.type!=="directed")for(const a in t.undirected){e=t.undirected[a];do Je(this,e),e=e.next;while(e)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:t.attributes})}dropEdge(n){let t;if(arguments.length>1){const e=""+arguments[0],a=""+arguments[1];if(t=ye(this,e,a,this.type),!t)throw new O(`Graph.dropEdge: could not find the "${e}" -> "${a}" edge in the graph.`)}else if(n=""+n,t=this._edges.get(n),!t)throw new O(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return Je(this,t),this}dropDirectedEdge(n,t){if(arguments.length<2)throw new X("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new X("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,t=""+t;const e=ye(this,n,t,"directed");if(!e)throw new O(`Graph.dropDirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return Je(this,e),this}dropUndirectedEdge(n,t){if(arguments.length<2)throw new X("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new X("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");const e=ye(this,n,t,"undirected");if(!e)throw new O(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return Je(this,e),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){const n=this._nodes.values();let t;for(;t=n.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,t){return this._attributes[n]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,t){if(typeof t!="function")throw new H("Graph.updateAttribute: updater should be a function.");const e=this._attributes[n];return this._attributes[n]=t(e),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!de(n))throw new H("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!de(n))throw new H("Graph.mergeAttributes: provided attributes are not a plain object.");return ie(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:n}),this}updateAttributes(n){if(typeof n!="function")throw new H("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,t){if(typeof n!="function")throw new H("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!la(t))throw new H("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");const e=this._nodes.values();let a,i;for(;a=e.next(),a.done!==!0;)i=a.value,i.attributes=n(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(n,t){if(typeof n!="function")throw new H("Graph.updateEachEdgeAttributes: expecting an updater function.");if(t&&!la(t))throw new H("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");const e=this._edges.values();let a,i,o,s;for(;a=e.next(),a.done!==!0;)i=a.value,o=i.source,s=i.target,i.attributes=n(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new H("Graph.forEachAdjacencyEntry: expecting a callback.");Bt(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new H("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Bt(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new H("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");Bt(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new H("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Bt(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new H("Graph.forEachNode: expecting a callback.");const t=this._nodes.values();let e,a;for(;e=t.next(),e.done!==!0;)a=e.value,n(a.key,a.attributes)}findNode(n){if(typeof n!="function")throw new H("Graph.findNode: expecting a callback.");const t=this._nodes.values();let e,a;for(;e=t.next(),e.done!==!0;)if(a=e.value,n(a.key,a.attributes))return a.key}mapNodes(n){if(typeof n!="function")throw new H("Graph.mapNode: expecting a callback.");const t=this._nodes.values();let e,a;const i=new Array(this.order);let o=0;for(;e=t.next(),e.done!==!0;)a=e.value,i[o++]=n(a.key,a.attributes);return i}someNode(n){if(typeof n!="function")throw new H("Graph.someNode: expecting a callback.");const t=this._nodes.values();let e,a;for(;e=t.next(),e.done!==!0;)if(a=e.value,n(a.key,a.attributes))return!0;return!1}everyNode(n){if(typeof n!="function")throw new H("Graph.everyNode: expecting a callback.");const t=this._nodes.values();let e,a;for(;e=t.next(),e.done!==!0;)if(a=e.value,!n(a.key,a.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new H("Graph.filterNodes: expecting a callback.");const t=this._nodes.values();let e,a;const i=[];for(;e=t.next(),e.done!==!0;)a=e.value,n(a.key,a.attributes)&&i.push(a.key);return i}reduceNodes(n,t){if(typeof n!="function")throw new H("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new H("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let e=t;const a=this._nodes.values();let i,o;for(;i=a.next(),i.done!==!0;)o=i.value,e=n(e,o.key,o.attributes);return e}nodeEntries(){const n=this._nodes.values();return{[Symbol.iterator](){return this},next(){const t=n.next();if(t.done)return t;const e=t.value;return{value:{node:e.key,attributes:e.attributes},done:!1}}}}export(){const n=new Array(this._nodes.size);let t=0;this._nodes.forEach((a,i)=>{n[t++]=Id(i,a)});const e=new Array(this._edges.size);return t=0,this._edges.forEach((a,i)=>{e[t++]=zd(this.type,i,a)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:e}}import(n,t=!1){if(n instanceof ne)return n.forEachNode((l,u)=>{t?this.mergeNode(l,u):this.addNode(l,u)}),n.forEachEdge((l,u,d,h,f,c,v)=>{t?v?this.mergeUndirectedEdgeWithKey(l,d,h,u):this.mergeDirectedEdgeWithKey(l,d,h,u):v?this.addUndirectedEdgeWithKey(l,d,h,u):this.addDirectedEdgeWithKey(l,d,h,u)}),this;if(!de(n))throw new H("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!de(n.attributes))throw new H("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let e,a,i,o,s;if(n.nodes){if(i=n.nodes,!Array.isArray(i))throw new H("Graph.import: invalid nodes. Expecting an array.");for(e=0,a=i.length;e<a;e++){o=i[e],Md(o);const{key:l,attributes:u}=o;t?this.mergeNode(l,u):this.addNode(l,u)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=n.edges,!Array.isArray(i))throw new H("Graph.import: invalid edges. Expecting an array.");for(e=0,a=i.length;e<a;e++){s=i[e],Ud(s);const{source:u,target:d,attributes:h,undirected:f=l}=s;let c;"key"in s?(c=t?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,c.call(this,s.key,u,d,h)):(c=t?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,c.call(this,u,d,h))}}return this}nullCopy(n){const t=new ne(ie({},this._options,n));return t.replaceAttributes(ie({},this.getAttributes())),t}emptyCopy(n){const t=this.nullCopy(n);return this._nodes.forEach((e,a)=>{const i=ie({},e.attributes);e=new t.NodeDataClass(a,i),t._nodes.set(a,e)}),t}copy(n){if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new X(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new X("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new X("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");const t=this.emptyCopy(n),e=this._edges.values();let a,i;for(;a=e.next(),a.done!==!0;)i=a.value,xi(t,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,ie({},i.attributes));return t}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){const n={};this._nodes.forEach((i,o)=>{n[o]=i.attributes});const t={},e={};this._edges.forEach((i,o)=>{const s=i.undirected?"--":"->";let l="",u=i.source.key,d=i.target.key,h;i.undirected&&u>d&&(h=u,u=d,d=h);const f=`(${u})${s}(${d})`;o.startsWith("geid_")?this.multi&&(typeof e[f]>"u"?e[f]=0:e[f]++,l+=`${e[f]}. `):l+=`[${o}]: `,l+=f,t[l]=i.attributes});const a={};for(const i in this)this.hasOwnProperty(i)&&!ua.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(a[i]=this[i]);return a.attributes=this._attributes,a.nodes=n,a.edges=t,ve(a,"constructor",this.constructor),a}}typeof Symbol<"u"&&(ne.prototype[Symbol.for("nodejs.util.inspect.custom")]=ne.prototype.inspect);Bd.forEach(r=>{["add","merge","update"].forEach(n=>{const t=r.name(n),e=n==="add"?xi:jd;r.generateKey?ne.prototype[t]=function(a,i,o){return e(this,t,!0,(r.type||this.type)==="undirected",null,a,i,o,n==="update")}:ne.prototype[t]=function(a,i,o,s){return e(this,t,!1,(r.type||this.type)==="undirected",a,i,o,s,n==="update")}})});ed(ne);hd(ne);Dd(ne);Fd(ne);class _i extends ne{constructor(n){const t=ie({type:"directed"},n);if("multi"in t&&t.multi!==!1)throw new H("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new H('DirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}}class Ti extends ne{constructor(n){const t=ie({type:"undirected"},n);if("multi"in t&&t.multi!==!1)throw new H("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new H('UndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}}class Si extends ne{constructor(n){const t=ie({multi:!0},n);if("multi"in t&&t.multi!==!0)throw new H("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}}class sr extends ne{constructor(n){const t=ie({type:"directed",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new H("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="directed")throw new H('MultiDirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}}class Ei extends ne{constructor(n){const t=ie({type:"undirected",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new H("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new H('MultiUndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}}function ut(r){r.from=function(n,t){const e=ie({},n.options,t),a=new r(e);return a.import(n),a}}ut(ne);ut(_i);ut(Ti);ut(Si);ut(sr);ut(Ei);ne.Graph=ne;ne.DirectedGraph=_i;ne.UndirectedGraph=Ti;ne.MultiGraph=Si;ne.MultiDirectedGraph=sr;ne.MultiUndirectedGraph=Ei;ne.InvalidArgumentsGraphError=H;ne.NotFoundGraphError=O;ne.UsageGraphError=X;const Fn=60,wi=50,Vd=8,Ai="http://www.w3.org/1999/02/22-rdf-syntax-ns#type",ha=["#2a9d5c","#d1495b","#3d5a80","#9c6644","#0f9d9a","#b5179e","#6a994e","#e07a5f"],ca={resource:{label:"Untyped resource",color:"#1184a9",shape:"circle"},class:{label:"Class (object of rdf:type)",color:"#253d4a",shape:"circle"},"typed-other":{label:"Other typed resource",color:"#5f7a87",shape:"circle"},literal:{label:"Literal",color:"#d58a20",shape:"square"},blank:{label:"Blank node",color:"#8652ac",shape:"diamond"}};function Di(r,n){const t=new Map;for(const{id:d,term:h}of r.nodes){const f=qt(h,n);t.set(d,{id:d,term:h,label:f,search:`${f}
${h.value}`.toLowerCase(),edges:[],types:[]})}const e=new Map,a=new Set;r.edges.forEach((d,h)=>{const f=t.get(d.source);f.edges.push(h),d.target!==d.source&&t.get(d.target).edges.push(h),d.predicate.value===Ai&&d.target.startsWith("NamedNode:")&&(f.types.includes(d.target)||(f.types.push(d.target),e.set(d.target,(e.get(d.target)??0)+1)),a.add(d.target))});const i=[...e.entries()].sort(([d,h],[f,c])=>c-h||d.localeCompare(f)).map(([d])=>d),o=new Map(i.map((d,h)=>[d,h])),s={...ca};i.slice(0,ha.length).forEach((d,h)=>{s[`type:${d}`]={label:t.get(d).label,color:ha[h],shape:"circle",title:t.get(d).term.value}});const l=new Map;for(const d of t.values()){d.types.sort((v,g)=>o.get(v)-o.get(g));const h=d.term.termType==="Literal"?"literal":d.term.termType==="BlankNode"?"blank":"resource",f=d.types[0];let c=h;h!=="literal"&&f?c=s[`type:${f}`]?`type:${f}`:"typed-other":h==="resource"&&a.has(d.id)&&(c="class"),d.styleKey=c,d.color=s[c].color,d.shape=ca[h].shape,d.size=Math.min(16,6+Math.log2(d.edges.length+1)*2)+(a.has(d.id)?3:0),l.set(c,(l.get(c)??0)+1)}const u=Object.entries(s).filter(([d])=>l.has(d)).map(([d,h])=>({key:d,...h,count:l.get(d)})).sort((d,h)=>Number(h.key.startsWith("type:"))-Number(d.key.startsWith("type:"))||(d.key.startsWith("type:")?h.count-d.count:0));return{model:r,prefixes:n,nodes:t,legend:u}}function qd(r,n,t="",e="circular",a=Di(r,n)){const i=t.trim().toLowerCase(),o=r.nodes.filter(({id:u})=>!i||a.nodes.get(u).label.toLowerCase().includes(i)),s=e==="full"?o:o.slice(0,Fn),l=new sr;return s.forEach(({id:u},d)=>{const h=Math.PI/2-d/s.length*Math.PI*2;l.addNode(u,ur(a.nodes.get(u),Math.cos(h),Math.sin(h)))}),a.model.edges.forEach((u,d)=>{l.hasNode(u.source)&&l.hasNode(u.target)&&Li(l,a,d)}),{graph:l,truncated:o.length>s.length}}function lr(r,n){var e;const t=new Set;for(const a of((e=r.nodes.get(n))==null?void 0:e.edges)??[]){const{source:i,target:o}=r.model.edges[a];t.add(i===n?o:i)}return t.delete(n),[...t]}function Ri(r,n,t){return lr(n,t).filter(e=>!r.hasNode(e)).length}function Xd(r,n,t,e,a){return t.edges.slice(e,e+a).map(i=>{const{source:o,target:s,predicate:l,graphName:u}=n.model.edges[i],d=ki(i),h=o===t.id;return{key:d,direction:o===s?"Self-loop":h?"Outgoing":"Incoming",other:n.nodes.get(h?s:o),predicate:l,graphName:u,shown:r.hasEdge(d)}})}function Yd(r,n,t,e=wi){if(!r.hasNode(t))return[];const a=lr(n,t).filter(l=>!r.hasNode(l)).slice(0,e);if(!a.length)return a;const{x:i,y:o}=r.getNodeAttributes(t),s=Pi(r)*Math.min(.25,.08+a.length*.003);return a.forEach((l,u)=>{const d=u/a.length*Math.PI*2;r.addNode(l,ur(n.nodes.get(l),i+Math.cos(d)*s,o+Math.sin(d)*s))}),Ci(r,n,a),a}function Kd(r,n,t){if(r.hasNode(t))return!1;const e=n.nodes.get(t);if(!e)return!1;const a=lr(n,t).find(l=>r.hasNode(l)),i=Pi(r);let o=0,s=0;if(a){const l=r.getNodeAttributes(a),u=Math.random()*Math.PI*2;o=l.x+Math.cos(u)*i*.08,s=l.y+Math.sin(u)*i*.08}else r.order&&r.forEachNode((l,u)=>{o+=u.x/r.order,s+=u.y/r.order});return r.addNode(t,ur(e,o,s)),Ci(r,n,[t]),!0}function Zd(r,n,t=Vd){const e=n.trim().toLowerCase();if(!e)return[];const a=[];for(const i of r.nodes.values())if(i.search.includes(e)&&(a.push(i),a.length===t))break;return a}function ur(r,n,t){return{x:n,y:t,label:r.label.length>32?`${r.label.slice(0,31)}…`:r.label,title:r.term.value,size:r.size,color:r.color,shape:r.shape,styleKey:r.styleKey}}function ki(r){return`e${r}`}function Li(r,n,t){const e=ki(t);if(r.hasEdge(e))return;const a=n.model.edges[t],i=a.predicate.value===Ai;r.addDirectedEdgeWithKey(e,a.source,a.target,{label:qt(a.predicate,n.prefixes),title:a.predicate.value,size:i?1:1.2,color:i?"#c8d3d9":"#aabac2",...a.graphName===void 0?{}:{graphName:a.graphName}})}function Ci(r,n,t){for(const e of t)for(const a of n.nodes.get(e).edges){const{source:i,target:o}=n.model.edges[a];r.hasNode(i)&&r.hasNode(o)&&Li(r,n,a)}}function Pi(r){let n=1/0,t=1/0,e=-1/0,a=-1/0;r.forEachNode((o,{x:s,y:l})=>{n=Math.min(n,s),t=Math.min(t,l),e=Math.max(e,s),a=Math.max(a,l)});const i=Math.max(e-n,a-t);return Number.isFinite(i)&&i>0?i:2}const Gi='function wt(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Le={exports:{}},qe;function bt(){if(qe)return Le.exports;qe=1;var r=typeof Reflect=="object"?Reflect:null,e=r&&typeof r.apply=="function"?r.apply:function(g,E,_){return Function.prototype.apply.call(g,E,_)},t;r&&typeof r.ownKeys=="function"?t=r.ownKeys:Object.getOwnPropertySymbols?t=function(g){return Object.getOwnPropertyNames(g).concat(Object.getOwnPropertySymbols(g))}:t=function(g){return Object.getOwnPropertyNames(g)};function n(w){console&&console.warn&&console.warn(w)}var i=Number.isNaN||function(g){return g!==g};function o(){o.init.call(this)}Le.exports=o,Le.exports.once=j,o.EventEmitter=o,o.prototype._events=void 0,o.prototype._eventsCount=0,o.prototype._maxListeners=void 0;var s=10;function u(w){if(typeof w!="function")throw new TypeError(\'The "listener" argument must be of type Function. Received type \'+typeof w)}Object.defineProperty(o,"defaultMaxListeners",{enumerable:!0,get:function(){return s},set:function(w){if(typeof w!="number"||w<0||i(w))throw new RangeError(\'The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received \'+w+".");s=w}}),o.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0},o.prototype.setMaxListeners=function(g){if(typeof g!="number"||g<0||i(g))throw new RangeError(\'The value of "n" is out of range. It must be a non-negative number. Received \'+g+".");return this._maxListeners=g,this};function h(w){return w._maxListeners===void 0?o.defaultMaxListeners:w._maxListeners}o.prototype.getMaxListeners=function(){return h(this)},o.prototype.emit=function(g){for(var E=[],_=1;_<arguments.length;_++)E.push(arguments[_]);var L=g==="error",S=this._events;if(S!==void 0)L=L&&S.error===void 0;else if(!L)return!1;if(L){var I;if(E.length>0&&(I=E[0]),I instanceof Error)throw I;var V=new Error("Unhandled error."+(I?" ("+I.message+")":""));throw V.context=I,V}var T=S[g];if(T===void 0)return!1;if(typeof T=="function")e(T,this,E);else for(var d=T.length,ue=U(T,d),_=0;_<d;++_)e(ue[_],this,E);return!0};function a(w,g,E,_){var L,S,I;if(u(E),S=w._events,S===void 0?(S=w._events=Object.create(null),w._eventsCount=0):(S.newListener!==void 0&&(w.emit("newListener",g,E.listener?E.listener:E),S=w._events),I=S[g]),I===void 0)I=S[g]=E,++w._eventsCount;else if(typeof I=="function"?I=S[g]=_?[E,I]:[I,E]:_?I.unshift(E):I.push(E),L=h(w),L>0&&I.length>L&&!I.warned){I.warned=!0;var V=new Error("Possible EventEmitter memory leak detected. "+I.length+" "+String(g)+" listeners added. Use emitter.setMaxListeners() to increase limit");V.name="MaxListenersExceededWarning",V.emitter=w,V.type=g,V.count=I.length,n(V)}return w}o.prototype.addListener=function(g,E){return a(this,g,E,!1)},o.prototype.on=o.prototype.addListener,o.prototype.prependListener=function(g,E){return a(this,g,E,!0)};function f(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function l(w,g,E){var _={fired:!1,wrapFn:void 0,target:w,type:g,listener:E},L=f.bind(_);return L.listener=E,_.wrapFn=L,L}o.prototype.once=function(g,E){return u(E),this.on(g,l(this,g,E)),this},o.prototype.prependOnceListener=function(g,E){return u(E),this.prependListener(g,l(this,g,E)),this},o.prototype.removeListener=function(g,E){var _,L,S,I,V;if(u(E),L=this._events,L===void 0)return this;if(_=L[g],_===void 0)return this;if(_===E||_.listener===E)--this._eventsCount===0?this._events=Object.create(null):(delete L[g],L.removeListener&&this.emit("removeListener",g,_.listener||E));else if(typeof _!="function"){for(S=-1,I=_.length-1;I>=0;I--)if(_[I]===E||_[I].listener===E){V=_[I].listener,S=I;break}if(S<0)return this;S===0?_.shift():O(_,S),_.length===1&&(L[g]=_[0]),L.removeListener!==void 0&&this.emit("removeListener",g,V||E)}return this},o.prototype.off=o.prototype.removeListener,o.prototype.removeAllListeners=function(g){var E,_,L;if(_=this._events,_===void 0)return this;if(_.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):_[g]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete _[g]),this;if(arguments.length===0){var S=Object.keys(_),I;for(L=0;L<S.length;++L)I=S[L],I!=="removeListener"&&this.removeAllListeners(I);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(E=_[g],typeof E=="function")this.removeListener(g,E);else if(E!==void 0)for(L=E.length-1;L>=0;L--)this.removeListener(g,E[L]);return this};function y(w,g,E){var _=w._events;if(_===void 0)return[];var L=_[g];return L===void 0?[]:typeof L=="function"?E?[L.listener||L]:[L]:E?R(L):U(L,L.length)}o.prototype.listeners=function(g){return y(this,g,!0)},o.prototype.rawListeners=function(g){return y(this,g,!1)},o.listenerCount=function(w,g){return typeof w.listenerCount=="function"?w.listenerCount(g):v.call(w,g)},o.prototype.listenerCount=v;function v(w){var g=this._events;if(g!==void 0){var E=g[w];if(typeof E=="function")return 1;if(E!==void 0)return E.length}return 0}o.prototype.eventNames=function(){return this._eventsCount>0?t(this._events):[]};function U(w,g){for(var E=new Array(g),_=0;_<g;++_)E[_]=w[_];return E}function O(w,g){for(;g+1<w.length;g++)w[g]=w[g+1];w.pop()}function R(w){for(var g=new Array(w.length),E=0;E<g.length;++E)g[E]=w[E].listener||w[E];return g}function j(w,g){return new Promise(function(E,_){function L(I){w.removeListener(g,S),_(I)}function S(){typeof w.removeListener=="function"&&w.removeListener("error",L),E([].slice.call(arguments))}P(w,g,S,{once:!0}),g!=="error"&&C(w,L,{once:!0})})}function C(w,g,E){typeof w.on=="function"&&P(w,"error",g,E)}function P(w,g,E,_){if(typeof w.on=="function")_.once?w.once(g,E):w.on(g,E);else if(typeof w.addEventListener=="function")w.addEventListener(g,function L(S){_.once&&w.removeEventListener(g,L),E(S)});else throw new TypeError(\'The "emitter" argument must be of type EventEmitter. Received type \'+typeof w)}return Le.exports}var mt=bt();function vt(){const r=arguments[0];for(let e=1,t=arguments.length;e<t;e++)if(arguments[e])for(const n in arguments[e])r[n]=arguments[e][n];return r}let B=vt;typeof Object.assign=="function"&&(B=Object.assign);function J(r,e,t,n){const i=r._nodes.get(e);let o=null;return i&&(n==="mixed"?o=i.out&&i.out[t]||i.undirected&&i.undirected[t]:n==="directed"?o=i.out&&i.out[t]:o=i.undirected&&i.undirected[t]),o}function q(r){return typeof r=="object"&&r!==null}function nt(r){let e;for(e in r)return!1;return!0}function Z(r,e,t){Object.defineProperty(r,e,{enumerable:!1,configurable:!1,writable:!0,value:t})}function Q(r,e,t){const n={enumerable:!0,configurable:!0};typeof t=="function"?n.get=t:(n.value=t,n.writable=!1),Object.defineProperty(r,e,n)}function Ne(r){return!(!q(r)||r.attributes&&!Array.isArray(r.attributes))}function Et(){let r=Math.floor(Math.random()*256)&255;return()=>r++}function te(){const r=arguments;let e=null,t=-1;return{[Symbol.iterator](){return this},next(){let n=null;do{if(e===null){if(t++,t>=r.length)return{done:!0};e=r[t][Symbol.iterator]()}if(n=e.next(),n.done){e=null;continue}break}while(!0);return n}}}function le(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}class Ke extends Error{constructor(e){super(),this.name="GraphError",this.message=e}}class G extends Ke{constructor(e){super(e),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,G.prototype.constructor)}}class b extends Ke{constructor(e){super(e),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,b.prototype.constructor)}}class $ extends Ke{constructor(e){super(e),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,$.prototype.constructor)}}function it(r,e){this.key=r,this.attributes=e,this.clear()}it.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function rt(r,e){this.key=r,this.attributes=e,this.clear()}rt.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function ot(r,e){this.key=r,this.attributes=e,this.clear()}ot.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function pe(r,e,t,n,i){this.key=e,this.attributes=i,this.undirected=r,this.source=t,this.target=n}pe.prototype.attach=function(){let r="out",e="in";this.undirected&&(r=e="undirected");const t=this.source.key,n=this.target.key;this.source[r][n]=this,!(this.undirected&&t===n)&&(this.target[e][t]=this)};pe.prototype.attachMulti=function(){let r="out",e="in";const t=this.source.key,n=this.target.key;this.undirected&&(r=e="undirected");const i=this.source[r],o=i[n];if(typeof o>"u"){i[n]=this,this.undirected&&t===n||(this.target[e][t]=this);return}o.previous=this,this.next=o,i[n]=this,this.target[e][t]=this};pe.prototype.detach=function(){const r=this.source.key,e=this.target.key;let t="out",n="in";this.undirected&&(t=n="undirected"),delete this.source[t][e],delete this.target[n][r]};pe.prototype.detachMulti=function(){const r=this.source.key,e=this.target.key;let t="out",n="in";this.undirected&&(t=n="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][e],delete this.target[n][r]):(this.next.previous=void 0,this.source[t][e]=this.next,this.target[n][r]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};const st=0,ut=1,Gt=2,at=3;function ne(r,e,t,n,i,o,s){let u,h,a,f;if(n=""+n,t===st){if(u=r._nodes.get(n),!u)throw new b(`Graph.${e}: could not find the "${n}" node in the graph.`);a=i,f=o}else if(t===at){if(i=""+i,h=r._edges.get(i),!h)throw new b(`Graph.${e}: could not find the "${i}" edge in the graph.`);const l=h.source.key,y=h.target.key;if(n===l)u=h.target;else if(n===y)u=h.source;else throw new b(`Graph.${e}: the "${n}" node is not attached to the "${i}" edge (${l}, ${y}).`);a=o,f=s}else{if(h=r._edges.get(n),!h)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`);t===ut?u=h.source:u=h.target,a=i,f=o}return[u,a,f]}function _t(r,e,t){r.prototype[e]=function(n,i,o){const[s,u]=ne(this,e,t,n,i,o);return s.attributes[u]}}function $t(r,e,t){r.prototype[e]=function(n,i){const[o]=ne(this,e,t,n,i);return o.attributes}}function Dt(r,e,t){r.prototype[e]=function(n,i,o){const[s,u]=ne(this,e,t,n,i,o);return s.attributes.hasOwnProperty(u)}}function kt(r,e,t){r.prototype[e]=function(n,i,o,s){const[u,h,a]=ne(this,e,t,n,i,o,s);return u.attributes[h]=a,this.emit("nodeAttributesUpdated",{key:u.key,type:"set",attributes:u.attributes,name:h}),this}}function At(r,e,t){r.prototype[e]=function(n,i,o,s){const[u,h,a]=ne(this,e,t,n,i,o,s);if(typeof a!="function")throw new G(`Graph.${e}: updater should be a function.`);const f=u.attributes,l=a(f[h]);return f[h]=l,this.emit("nodeAttributesUpdated",{key:u.key,type:"set",attributes:u.attributes,name:h}),this}}function Lt(r,e,t){r.prototype[e]=function(n,i,o){const[s,u]=ne(this,e,t,n,i,o);return delete s.attributes[u],this.emit("nodeAttributesUpdated",{key:s.key,type:"remove",attributes:s.attributes,name:u}),this}}function St(r,e,t){r.prototype[e]=function(n,i,o){const[s,u]=ne(this,e,t,n,i,o);if(!q(u))throw new G(`Graph.${e}: provided attributes are not a plain object.`);return s.attributes=u,this.emit("nodeAttributesUpdated",{key:s.key,type:"replace",attributes:s.attributes}),this}}function Ut(r,e,t){r.prototype[e]=function(n,i,o){const[s,u]=ne(this,e,t,n,i,o);if(!q(u))throw new G(`Graph.${e}: provided attributes are not a plain object.`);return B(s.attributes,u),this.emit("nodeAttributesUpdated",{key:s.key,type:"merge",attributes:s.attributes,data:u}),this}}function Ot(r,e,t){r.prototype[e]=function(n,i,o){const[s,u]=ne(this,e,t,n,i,o);if(typeof u!="function")throw new G(`Graph.${e}: provided updater is not a function.`);return s.attributes=u(s.attributes),this.emit("nodeAttributesUpdated",{key:s.key,type:"update",attributes:s.attributes}),this}}const It=[{name:r=>`get${r}Attribute`,attacher:_t},{name:r=>`get${r}Attributes`,attacher:$t},{name:r=>`has${r}Attribute`,attacher:Dt},{name:r=>`set${r}Attribute`,attacher:kt},{name:r=>`update${r}Attribute`,attacher:At},{name:r=>`remove${r}Attribute`,attacher:Lt},{name:r=>`replace${r}Attributes`,attacher:St},{name:r=>`merge${r}Attributes`,attacher:Ut},{name:r=>`update${r}Attributes`,attacher:Ot}];function Ct(r){It.forEach(function({name:e,attacher:t}){t(r,e("Node"),st),t(r,e("Source"),ut),t(r,e("Target"),Gt),t(r,e("Opposite"),at)})}function Rt(r,e,t){r.prototype[e]=function(n,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const s=""+n,u=""+i;if(i=arguments[2],o=J(this,s,u,t),!o)throw new b(`Graph.${e}: could not find an edge for the given path ("${s}" - "${u}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}return o.attributes[i]}}function jt(r,e,t){r.prototype[e]=function(n){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const o=""+n,s=""+arguments[1];if(i=J(this,o,s,t),!i)throw new b(`Graph.${e}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}return i.attributes}}function Tt(r,e,t){r.prototype[e]=function(n,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const s=""+n,u=""+i;if(i=arguments[2],o=J(this,s,u,t),!o)throw new b(`Graph.${e}: could not find an edge for the given path ("${s}" - "${u}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}return o.attributes.hasOwnProperty(i)}}function zt(r,e,t){r.prototype[e]=function(n,i,o){let s;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const u=""+n,h=""+i;if(i=arguments[2],o=arguments[3],s=J(this,u,h,t),!s)throw new b(`Graph.${e}: could not find an edge for the given path ("${u}" - "${h}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,s=this._edges.get(n),!s)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}return s.attributes[i]=o,this.emit("edgeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:i}),this}}function Wt(r,e,t){r.prototype[e]=function(n,i,o){let s;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const u=""+n,h=""+i;if(i=arguments[2],o=arguments[3],s=J(this,u,h,t),!s)throw new b(`Graph.${e}: could not find an edge for the given path ("${u}" - "${h}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,s=this._edges.get(n),!s)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}if(typeof o!="function")throw new G(`Graph.${e}: updater should be a function.`);return s.attributes[i]=o(s.attributes[i]),this.emit("edgeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:i}),this}}function Pt(r,e,t){r.prototype[e]=function(n,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const s=""+n,u=""+i;if(i=arguments[2],o=J(this,s,u,t),!o)throw new b(`Graph.${e}: could not find an edge for the given path ("${s}" - "${u}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}return delete o.attributes[i],this.emit("edgeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:i}),this}}function Kt(r,e,t){r.prototype[e]=function(n,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const s=""+n,u=""+i;if(i=arguments[2],o=J(this,s,u,t),!o)throw new b(`Graph.${e}: could not find an edge for the given path ("${s}" - "${u}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}if(!q(i))throw new G(`Graph.${e}: provided attributes are not a plain object.`);return o.attributes=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function xt(r,e,t){r.prototype[e]=function(n,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const s=""+n,u=""+i;if(i=arguments[2],o=J(this,s,u,t),!o)throw new b(`Graph.${e}: could not find an edge for the given path ("${s}" - "${u}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}if(!q(i))throw new G(`Graph.${e}: provided attributes are not a plain object.`);return B(o.attributes,i),this.emit("edgeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:i}),this}}function Ft(r,e,t){r.prototype[e]=function(n,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${e}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${e}: cannot use a {source,target} combo when asking about an edge\'s attributes in a MultiGraph since we cannot infer the one you want information about.`);const s=""+n,u=""+i;if(i=arguments[2],o=J(this,s,u,t),!o)throw new b(`Graph.${e}: could not find an edge for the given path ("${s}" - "${u}").`)}else{if(t!=="mixed")throw new $(`Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new b(`Graph.${e}: could not find the "${n}" edge in the graph.`)}if(typeof i!="function")throw new G(`Graph.${e}: provided updater is not a function.`);return o.attributes=i(o.attributes),this.emit("edgeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}const Ht=[{name:r=>`get${r}Attribute`,attacher:Rt},{name:r=>`get${r}Attributes`,attacher:jt},{name:r=>`has${r}Attribute`,attacher:Tt},{name:r=>`set${r}Attribute`,attacher:zt},{name:r=>`update${r}Attribute`,attacher:Wt},{name:r=>`remove${r}Attribute`,attacher:Pt},{name:r=>`replace${r}Attributes`,attacher:Kt},{name:r=>`merge${r}Attributes`,attacher:xt},{name:r=>`update${r}Attributes`,attacher:Ft}];function Bt(r){Ht.forEach(function({name:e,attacher:t}){t(r,e("Edge"),"mixed"),t(r,e("DirectedEdge"),"directed"),t(r,e("UndirectedEdge"),"undirected")})}const qt=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Nt(r,e,t,n){let i=!1;for(const o in e){if(o===n)continue;const s=e[o];if(i=t(s.key,s.attributes,s.source.key,s.target.key,s.source.attributes,s.target.attributes,s.undirected),r&&i)return s.key}}function Vt(r,e,t,n){let i,o,s,u=!1;for(const h in e)if(h!==n){i=e[h];do{if(o=i.source,s=i.target,u=t(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected),r&&u)return i.key;i=i.next}while(i!==void 0)}}function Re(r,e){const t=Object.keys(r),n=t.length;let i,o=0;return{[Symbol.iterator](){return this},next(){do if(i)i=i.next;else{if(o>=n)return{done:!0};const s=t[o++];if(s===e){i=void 0;continue}i=r[s]}while(!i);return{done:!1,value:{edge:i.key,attributes:i.attributes,source:i.source.key,target:i.target.key,sourceAttributes:i.source.attributes,targetAttributes:i.target.attributes,undirected:i.undirected}}}}}function Yt(r,e,t,n){const i=e[t];if(!i)return;const o=i.source,s=i.target;if(n(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected)&&r)return i.key}function Zt(r,e,t,n){let i=e[t];if(!i)return;let o=!1;do{if(o=n(i.key,i.attributes,i.source.key,i.target.key,i.source.attributes,i.target.attributes,i.undirected),r&&o)return i.key;i=i.next}while(i!==void 0)}function je(r,e){let t=r[e];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};const i={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:i}}};let n=!1;return{[Symbol.iterator](){return this},next(){return n===!0?{done:!0}:(n=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function Jt(r,e){if(r.size===0)return[];if(e==="mixed"||e===r.type)return Array.from(r._edges.keys());const t=e==="undirected"?r.undirectedSize:r.directedSize,n=new Array(t),i=e==="undirected",o=r._edges.values();let s=0,u,h;for(;u=o.next(),u.done!==!0;)h=u.value,h.undirected===i&&(n[s++]=h.key);return n}function ht(r,e,t,n){if(e.size===0)return;const i=t!=="mixed"&&t!==e.type,o=t==="undirected";let s,u,h=!1;const a=e._edges.values();for(;s=a.next(),s.done!==!0;){if(u=s.value,i&&u.undirected!==o)continue;const{key:f,attributes:l,source:y,target:v}=u;if(h=n(f,l,y.key,v.key,y.attributes,v.attributes,u.undirected),r&&h)return f}}function Qt(r,e){if(r.size===0)return le();const t=e!=="mixed"&&e!==r.type,n=e==="undirected",i=r._edges.values();return{[Symbol.iterator](){return this},next(){let o,s;for(;;){if(o=i.next(),o.done)return o;if(s=o.value,!(t&&s.undirected!==n))break}return{value:{edge:s.key,attributes:s.attributes,source:s.source.key,target:s.target.key,sourceAttributes:s.source.attributes,targetAttributes:s.target.attributes,undirected:s.undirected},done:!1}}}}function xe(r,e,t,n,i,o){const s=e?Vt:Nt;let u;if(t!=="undirected"&&(n!=="out"&&(u=s(r,i.in,o),r&&u)||n!=="in"&&(u=s(r,i.out,o,n?void 0:i.key),r&&u))||t!=="directed"&&(u=s(r,i.undirected,o),r&&u))return u}function Xt(r,e,t,n){const i=[];return xe(!1,r,e,t,n,function(o){i.push(o)}),i}function Mt(r,e,t){let n=le();return r!=="undirected"&&(e!=="out"&&typeof t.in<"u"&&(n=te(n,Re(t.in))),e!=="in"&&typeof t.out<"u"&&(n=te(n,Re(t.out,e?void 0:t.key)))),r!=="directed"&&typeof t.undirected<"u"&&(n=te(n,Re(t.undirected))),n}function Fe(r,e,t,n,i,o,s){const u=t?Zt:Yt;let h;if(e!=="undirected"&&(typeof i.in<"u"&&n!=="out"&&(h=u(r,i.in,o,s),r&&h)||typeof i.out<"u"&&n!=="in"&&(n||i.key!==o)&&(h=u(r,i.out,o,s),r&&h))||e!=="directed"&&typeof i.undirected<"u"&&(h=u(r,i.undirected,o,s),r&&h))return h}function en(r,e,t,n,i){const o=[];return Fe(!1,r,e,t,n,i,function(s){o.push(s)}),o}function tn(r,e,t,n){let i=le();return r!=="undirected"&&(typeof t.in<"u"&&e!=="out"&&n in t.in&&(i=te(i,je(t.in,n))),typeof t.out<"u"&&e!=="in"&&n in t.out&&(e||t.key!==n)&&(i=te(i,je(t.out,n)))),r!=="directed"&&typeof t.undirected<"u"&&n in t.undirected&&(i=te(i,je(t.undirected,n))),i}function nn(r,e){const{name:t,type:n,direction:i}=e;r.prototype[t]=function(o,s){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return[];if(!arguments.length)return Jt(this,n);if(arguments.length===1){o=""+o;const u=this._nodes.get(o);if(typeof u>"u")throw new b(`Graph.${t}: could not find the "${o}" node in the graph.`);return Xt(this.multi,n==="mixed"?this.type:n,i,u)}if(arguments.length===2){o=""+o,s=""+s;const u=this._nodes.get(o);if(!u)throw new b(`Graph.${t}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new b(`Graph.${t}:  could not find the "${s}" target node in the graph.`);return en(n,this.multi,i,u,s)}throw new G(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function rn(r,e){const{name:t,type:n,direction:i}=e,o="forEach"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[o]=function(a,f,l){if(!(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)){if(arguments.length===1)return l=a,ht(!1,this,n,l);if(arguments.length===2){a=""+a,l=f;const y=this._nodes.get(a);if(typeof y>"u")throw new b(`Graph.${o}: could not find the "${a}" node in the graph.`);return xe(!1,this.multi,n==="mixed"?this.type:n,i,y,l)}if(arguments.length===3){a=""+a,f=""+f;const y=this._nodes.get(a);if(!y)throw new b(`Graph.${o}:  could not find the "${a}" source node in the graph.`);if(!this._nodes.has(f))throw new b(`Graph.${o}:  could not find the "${f}" target node in the graph.`);return Fe(!1,n,this.multi,i,y,f,l)}throw new G(`Graph.${o}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};const s="map"+t[0].toUpperCase()+t.slice(1);r.prototype[s]=function(){const a=Array.prototype.slice.call(arguments),f=a.pop();let l;if(a.length===0){let y=0;n!=="directed"&&(y+=this.undirectedSize),n!=="undirected"&&(y+=this.directedSize),l=new Array(y);let v=0;a.push((U,O,R,j,C,P,w)=>{l[v++]=f(U,O,R,j,C,P,w)})}else l=[],a.push((y,v,U,O,R,j,C)=>{l.push(f(y,v,U,O,R,j,C))});return this[o].apply(this,a),l};const u="filter"+t[0].toUpperCase()+t.slice(1);r.prototype[u]=function(){const a=Array.prototype.slice.call(arguments),f=a.pop(),l=[];return a.push((y,v,U,O,R,j,C)=>{f(y,v,U,O,R,j,C)&&l.push(y)}),this[o].apply(this,a),l};const h="reduce"+t[0].toUpperCase()+t.slice(1);r.prototype[h]=function(){let a=Array.prototype.slice.call(arguments);if(a.length<2||a.length>4)throw new G(`Graph.${h}: invalid number of arguments (expecting 2, 3 or 4 and got ${a.length}).`);if(typeof a[a.length-1]=="function"&&typeof a[a.length-2]!="function")throw new G(`Graph.${h}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f,l;a.length===2?(f=a[0],l=a[1],a=[]):a.length===3?(f=a[1],l=a[2],a=[a[0]]):a.length===4&&(f=a[2],l=a[3],a=[a[0],a[1]]);let y=l;return a.push((v,U,O,R,j,C,P)=>{y=f(y,v,U,O,R,j,C,P)}),this[o].apply(this,a),y}}function on(r,e){const{name:t,type:n,direction:i}=e,o="find"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[o]=function(h,a,f){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return!1;if(arguments.length===1)return f=h,ht(!0,this,n,f);if(arguments.length===2){h=""+h,f=a;const l=this._nodes.get(h);if(typeof l>"u")throw new b(`Graph.${o}: could not find the "${h}" node in the graph.`);return xe(!0,this.multi,n==="mixed"?this.type:n,i,l,f)}if(arguments.length===3){h=""+h,a=""+a;const l=this._nodes.get(h);if(!l)throw new b(`Graph.${o}:  could not find the "${h}" source node in the graph.`);if(!this._nodes.has(a))throw new b(`Graph.${o}:  could not find the "${a}" target node in the graph.`);return Fe(!0,n,this.multi,i,l,a,f)}throw new G(`Graph.${o}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};const s="some"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[s]=function(){const h=Array.prototype.slice.call(arguments),a=h.pop();return h.push((l,y,v,U,O,R,j)=>a(l,y,v,U,O,R,j)),!!this[o].apply(this,h)};const u="every"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[u]=function(){const h=Array.prototype.slice.call(arguments),a=h.pop();return h.push((l,y,v,U,O,R,j)=>!a(l,y,v,U,O,R,j)),!this[o].apply(this,h)}}function sn(r,e){const{name:t,type:n,direction:i}=e,o=t.slice(0,-1)+"Entries";r.prototype[o]=function(s,u){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return le();if(!arguments.length)return Qt(this,n);if(arguments.length===1){s=""+s;const h=this._nodes.get(s);if(!h)throw new b(`Graph.${o}: could not find the "${s}" node in the graph.`);return Mt(n,i,h)}if(arguments.length===2){s=""+s,u=""+u;const h=this._nodes.get(s);if(!h)throw new b(`Graph.${o}:  could not find the "${s}" source node in the graph.`);if(!this._nodes.has(u))throw new b(`Graph.${o}:  could not find the "${u}" target node in the graph.`);return tn(n,i,h,u)}throw new G(`Graph.${o}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function un(r){qt.forEach(e=>{nn(r,e),rn(r,e),on(r,e),sn(r,e)})}const an=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function Ue(){this.A=null,this.B=null}Ue.prototype.wrap=function(r){this.A===null?this.A=r:this.B===null&&(this.B=r)};Ue.prototype.has=function(r){return this.A!==null&&r in this.A||this.B!==null&&r in this.B};function be(r,e,t,n,i){for(const o in n){const s=n[o],u=s.source,h=s.target,a=u===t?h:u;if(e&&e.has(a.key))continue;const f=i(a.key,a.attributes);if(r&&f)return a.key}}function He(r,e,t,n,i){if(e!=="mixed"){if(e==="undirected")return be(r,null,n,n.undirected,i);if(typeof t=="string")return be(r,null,n,n[t],i)}const o=new Ue;let s;if(e!=="undirected"){if(t!=="out"){if(s=be(r,null,n,n.in,i),r&&s)return s;o.wrap(n.in)}if(t!=="in"){if(s=be(r,o,n,n.out,i),r&&s)return s;o.wrap(n.out)}}if(e!=="directed"&&(s=be(r,o,n,n.undirected,i),r&&s))return s}function hn(r,e,t){if(r!=="mixed"){if(r==="undirected")return Object.keys(t.undirected);if(typeof e=="string")return Object.keys(t[e])}const n=[];return He(!1,r,e,t,function(i){n.push(i)}),n}function me(r,e,t){const n=Object.keys(t),i=n.length;let o=0;return{[Symbol.iterator](){return this},next(){let s=null;do{if(o>=i)return r&&r.wrap(t),{done:!0};const u=t[n[o++]],h=u.source,a=u.target;if(s=h===e?a:h,r&&r.has(s.key)){s=null;continue}}while(s===null);return{done:!1,value:{neighbor:s.key,attributes:s.attributes}}}}}function dn(r,e,t){if(r!=="mixed"){if(r==="undirected")return me(null,t,t.undirected);if(typeof e=="string")return me(null,t,t[e])}let n=le();const i=new Ue;return r!=="undirected"&&(e!=="out"&&(n=te(n,me(i,t,t.in))),e!=="in"&&(n=te(n,me(i,t,t.out)))),r!=="directed"&&(n=te(n,me(i,t,t.undirected))),n}function cn(r,e){const{name:t,type:n,direction:i}=e;r.prototype[t]=function(o){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return[];o=""+o;const s=this._nodes.get(o);if(typeof s>"u")throw new b(`Graph.${t}: could not find the "${o}" node in the graph.`);return hn(n==="mixed"?this.type:n,i,s)}}function fn(r,e){const{name:t,type:n,direction:i}=e,o="forEach"+t[0].toUpperCase()+t.slice(1,-1);r.prototype[o]=function(a,f){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return;a=""+a;const l=this._nodes.get(a);if(typeof l>"u")throw new b(`Graph.${o}: could not find the "${a}" node in the graph.`);He(!1,n==="mixed"?this.type:n,i,l,f)};const s="map"+t[0].toUpperCase()+t.slice(1);r.prototype[s]=function(a,f){const l=[];return this[o](a,(y,v)=>{l.push(f(y,v))}),l};const u="filter"+t[0].toUpperCase()+t.slice(1);r.prototype[u]=function(a,f){const l=[];return this[o](a,(y,v)=>{f(y,v)&&l.push(y)}),l};const h="reduce"+t[0].toUpperCase()+t.slice(1);r.prototype[h]=function(a,f,l){if(arguments.length<3)throw new G(`Graph.${h}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let y=l;return this[o](a,(v,U)=>{y=f(y,v,U)}),y}}function ln(r,e){const{name:t,type:n,direction:i}=e,o=t[0].toUpperCase()+t.slice(1,-1),s="find"+o;r.prototype[s]=function(a,f){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return;a=""+a;const l=this._nodes.get(a);if(typeof l>"u")throw new b(`Graph.${s}: could not find the "${a}" node in the graph.`);return He(!0,n==="mixed"?this.type:n,i,l,f)};const u="some"+o;r.prototype[u]=function(a,f){return!!this[s](a,f)};const h="every"+o;r.prototype[h]=function(a,f){return!this[s](a,(y,v)=>!f(y,v))}}function pn(r,e){const{name:t,type:n,direction:i}=e,o=t.slice(0,-1)+"Entries";r.prototype[o]=function(s){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return le();s=""+s;const u=this._nodes.get(s);if(typeof u>"u")throw new b(`Graph.${o}: could not find the "${s}" node in the graph.`);return dn(n==="mixed"?this.type:n,i,u)}}function gn(r){an.forEach(e=>{cn(r,e),fn(r,e),ln(r,e),pn(r,e)})}function Se(r,e,t,n,i){const o=n._nodes.values(),s=n.type;let u,h,a,f,l,y;for(;u=o.next(),u.done!==!0;){let v=!1;if(h=u.value,s!=="undirected"){f=h.out;for(a in f){l=f[a];do y=l.target,v=!0,i(h.key,y.key,h.attributes,y.attributes,l.key,l.attributes,l.undirected),l=l.next;while(l)}}if(s!=="directed"){f=h.undirected;for(a in f)if(!(e&&h.key>a)){l=f[a];do y=l.target,y.key!==a&&(y=l.source),v=!0,i(h.key,y.key,h.attributes,y.attributes,l.key,l.attributes,l.undirected),l=l.next;while(l)}}t&&!v&&i(h.key,null,h.attributes,null,null,null,null)}}function yn(r,e){const t={key:r};return nt(e.attributes)||(t.attributes=B({},e.attributes)),t}function wn(r,e,t){const n={key:e,source:t.source.key,target:t.target.key};return nt(t.attributes)||(n.attributes=B({},t.attributes)),r==="mixed"&&t.undirected&&(n.undirected=!0),n}function bn(r){if(!q(r))throw new G(\'Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.\');if(!("key"in r))throw new G("Graph.import: serialized node is missing its key.");if("attributes"in r&&(!q(r.attributes)||r.attributes===null))throw new G("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function mn(r){if(!q(r))throw new G(\'Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.\');if(!("source"in r))throw new G("Graph.import: serialized edge is missing its source.");if(!("target"in r))throw new G("Graph.import: serialized edge is missing its target.");if("attributes"in r&&(!q(r.attributes)||r.attributes===null))throw new G("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in r&&typeof r.undirected!="boolean")throw new G("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}const vn=Et(),En=new Set(["directed","undirected","mixed"]),Ve=new Set(["domain","_events","_eventsCount","_maxListeners"]),Gn=[{name:r=>`${r}Edge`,generateKey:!0},{name:r=>`${r}DirectedEdge`,generateKey:!0,type:"directed"},{name:r=>`${r}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:r=>`${r}EdgeWithKey`},{name:r=>`${r}DirectedEdgeWithKey`,type:"directed"},{name:r=>`${r}UndirectedEdgeWithKey`,type:"undirected"}],_n={allowSelfLoops:!0,multi:!1,type:"mixed"};function $n(r,e,t){if(t&&!q(t))throw new G(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(e=""+e,t=t||{},r._nodes.has(e))throw new $(`Graph.addNode: the "${e}" node already exist in the graph.`);const n=new r.NodeDataClass(e,t);return r._nodes.set(e,n),r.emit("nodeAdded",{key:e,attributes:t}),n}function Ye(r,e,t){const n=new r.NodeDataClass(e,t);return r._nodes.set(e,n),r.emit("nodeAdded",{key:e,attributes:t}),n}function dt(r,e,t,n,i,o,s,u){if(!n&&r.type==="undirected")throw new $(`Graph.${e}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(n&&r.type==="directed")throw new $(`Graph.${e}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(u&&!q(u))throw new G(`Graph.${e}: invalid attributes. Expecting an object but got "${u}"`);if(o=""+o,s=""+s,u=u||{},!r.allowSelfLoops&&o===s)throw new $(`Graph.${e}: source & target are the same ("${o}"), thus creating a loop explicitly forbidden by this graph \'allowSelfLoops\' option set to false.`);const h=r._nodes.get(o),a=r._nodes.get(s);if(!h)throw new b(`Graph.${e}: source node "${o}" not found.`);if(!a)throw new b(`Graph.${e}: target node "${s}" not found.`);const f={key:null,undirected:n,source:o,target:s,attributes:u};if(t)i=r._edgeKeyGenerator();else if(i=""+i,r._edges.has(i))throw new $(`Graph.${e}: the "${i}" edge already exists in the graph.`);if(!r.multi&&(n?typeof h.undirected[s]<"u":typeof h.out[s]<"u"))throw new $(`Graph.${e}: an edge linking "${o}" to "${s}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the \'multi\' option.`);const l=new pe(n,i,h,a,u);r._edges.set(i,l);const y=o===s;return n?(h.undirectedDegree++,a.undirectedDegree++,y&&(h.undirectedLoops++,r._undirectedSelfLoopCount++)):(h.outDegree++,a.inDegree++,y&&(h.directedLoops++,r._directedSelfLoopCount++)),r.multi?l.attachMulti():l.attach(),n?r._undirectedSize++:r._directedSize++,f.key=i,r.emit("edgeAdded",f),i}function Dn(r,e,t,n,i,o,s,u,h){if(!n&&r.type==="undirected")throw new $(`Graph.${e}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(n&&r.type==="directed")throw new $(`Graph.${e}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(u){if(h){if(typeof u!="function")throw new G(`Graph.${e}: invalid updater function. Expecting a function but got "${u}"`)}else if(!q(u))throw new G(`Graph.${e}: invalid attributes. Expecting an object but got "${u}"`)}o=""+o,s=""+s;let a;if(h&&(a=u,u=void 0),!r.allowSelfLoops&&o===s)throw new $(`Graph.${e}: source & target are the same ("${o}"), thus creating a loop explicitly forbidden by this graph \'allowSelfLoops\' option set to false.`);let f=r._nodes.get(o),l=r._nodes.get(s),y,v;if(!t&&(y=r._edges.get(i),y)){if((y.source.key!==o||y.target.key!==s)&&(!n||y.source.key!==s||y.target.key!==o))throw new $(`Graph.${e}: inconsistency detected when attempting to merge the "${i}" edge with "${o}" source & "${s}" target vs. ("${y.source.key}", "${y.target.key}").`);v=y}if(!v&&!r.multi&&f&&(v=n?f.undirected[s]:f.out[s]),v){const C=[v.key,!1,!1,!1];if(h?!a:!u)return C;if(h){const P=v.attributes;v.attributes=a(P),r.emit("edgeAttributesUpdated",{type:"replace",key:v.key,attributes:v.attributes})}else B(v.attributes,u),r.emit("edgeAttributesUpdated",{type:"merge",key:v.key,attributes:v.attributes,data:u});return C}u=u||{},h&&a&&(u=a(u));const U={key:null,undirected:n,source:o,target:s,attributes:u};if(t)i=r._edgeKeyGenerator();else if(i=""+i,r._edges.has(i))throw new $(`Graph.${e}: the "${i}" edge already exists in the graph.`);let O=!1,R=!1;f||(f=Ye(r,o,{}),O=!0,o===s&&(l=f,R=!0)),l||(l=Ye(r,s,{}),R=!0),y=new pe(n,i,f,l,u),r._edges.set(i,y);const j=o===s;return n?(f.undirectedDegree++,l.undirectedDegree++,j&&(f.undirectedLoops++,r._undirectedSelfLoopCount++)):(f.outDegree++,l.inDegree++,j&&(f.directedLoops++,r._directedSelfLoopCount++)),r.multi?y.attachMulti():y.attach(),n?r._undirectedSize++:r._directedSize++,U.key=i,r.emit("edgeAdded",U),[i,!0,O,R]}function fe(r,e){r._edges.delete(e.key);const{source:t,target:n,attributes:i}=e,o=e.undirected,s=t===n;o?(t.undirectedDegree--,n.undirectedDegree--,s&&(t.undirectedLoops--,r._undirectedSelfLoopCount--)):(t.outDegree--,n.inDegree--,s&&(t.directedLoops--,r._directedSelfLoopCount--)),r.multi?e.detachMulti():e.detach(),o?r._undirectedSize--:r._directedSize--,r.emit("edgeDropped",{key:e.key,attributes:i,source:t.key,target:n.key,undirected:o})}class K extends mt.EventEmitter{constructor(e){if(super(),e=B({},_n,e),typeof e.multi!="boolean")throw new G(`Graph.constructor: invalid \'multi\' option. Expecting a boolean but got "${e.multi}".`);if(!En.has(e.type))throw new G(`Graph.constructor: invalid \'type\' option. Should be one of "mixed", "directed" or "undirected" but got "${e.type}".`);if(typeof e.allowSelfLoops!="boolean")throw new G(`Graph.constructor: invalid \'allowSelfLoops\' option. Expecting a boolean but got "${e.allowSelfLoops}".`);const t=e.type==="mixed"?it:e.type==="directed"?rt:ot;Z(this,"NodeDataClass",t);const n="geid_"+vn()+"_";let i=0;const o=()=>{let s;do s=n+i++;while(this._edges.has(s));return s};Z(this,"_attributes",{}),Z(this,"_nodes",new Map),Z(this,"_edges",new Map),Z(this,"_directedSize",0),Z(this,"_undirectedSize",0),Z(this,"_directedSelfLoopCount",0),Z(this,"_undirectedSelfLoopCount",0),Z(this,"_edgeKeyGenerator",o),Z(this,"_options",e),Ve.forEach(s=>Z(this,s,this[s])),Q(this,"order",()=>this._nodes.size),Q(this,"size",()=>this._edges.size),Q(this,"directedSize",()=>this._directedSize),Q(this,"undirectedSize",()=>this._undirectedSize),Q(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Q(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Q(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Q(this,"multi",this._options.multi),Q(this,"type",this._options.type),Q(this,"allowSelfLoops",this._options.allowSelfLoops),Q(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(e){return this._nodes.has(""+e)}hasDirectedEdge(e,t){if(this.type==="undirected")return!1;if(arguments.length===1){const n=""+e,i=this._edges.get(n);return!!i&&!i.undirected}else if(arguments.length===2){e=""+e,t=""+t;const n=this._nodes.get(e);return n?n.out.hasOwnProperty(t):!1}throw new G(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(e,t){if(this.type==="directed")return!1;if(arguments.length===1){const n=""+e,i=this._edges.get(n);return!!i&&i.undirected}else if(arguments.length===2){e=""+e,t=""+t;const n=this._nodes.get(e);return n?n.undirected.hasOwnProperty(t):!1}throw new G(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(e,t){if(arguments.length===1){const n=""+e;return this._edges.has(n)}else if(arguments.length===2){e=""+e,t=""+t;const n=this._nodes.get(e);return n?typeof n.out<"u"&&n.out.hasOwnProperty(t)||typeof n.undirected<"u"&&n.undirected.hasOwnProperty(t):!1}throw new G(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(e,t){if(this.type==="undirected")return;if(e=""+e,t=""+t,this.multi)throw new $("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");const n=this._nodes.get(e);if(!n)throw new b(`Graph.directedEdge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(t))throw new b(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);const i=n.out&&n.out[t]||void 0;if(i)return i.key}undirectedEdge(e,t){if(this.type==="directed")return;if(e=""+e,t=""+t,this.multi)throw new $("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");const n=this._nodes.get(e);if(!n)throw new b(`Graph.undirectedEdge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(t))throw new b(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);const i=n.undirected&&n.undirected[t]||void 0;if(i)return i.key}edge(e,t){if(this.multi)throw new $("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");e=""+e,t=""+t;const n=this._nodes.get(e);if(!n)throw new b(`Graph.edge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(t))throw new b(`Graph.edge: could not find the "${t}" target node in the graph.`);const i=n.out&&n.out[t]||n.undirected&&n.undirected[t]||void 0;if(i)return i.key}areDirectedNeighbors(e,t){e=""+e,t=""+t;const n=this._nodes.get(e);if(!n)throw new b(`Graph.areDirectedNeighbors: could not find the "${e}" node in the graph.`);return this.type==="undirected"?!1:t in n.in||t in n.out}areOutNeighbors(e,t){e=""+e,t=""+t;const n=this._nodes.get(e);if(!n)throw new b(`Graph.areOutNeighbors: could not find the "${e}" node in the graph.`);return this.type==="undirected"?!1:t in n.out}areInNeighbors(e,t){e=""+e,t=""+t;const n=this._nodes.get(e);if(!n)throw new b(`Graph.areInNeighbors: could not find the "${e}" node in the graph.`);return this.type==="undirected"?!1:t in n.in}areUndirectedNeighbors(e,t){e=""+e,t=""+t;const n=this._nodes.get(e);if(!n)throw new b(`Graph.areUndirectedNeighbors: could not find the "${e}" node in the graph.`);return this.type==="directed"?!1:t in n.undirected}areNeighbors(e,t){e=""+e,t=""+t;const n=this._nodes.get(e);if(!n)throw new b(`Graph.areNeighbors: could not find the "${e}" node in the graph.`);return this.type!=="undirected"&&(t in n.in||t in n.out)||this.type!=="directed"&&t in n.undirected}areInboundNeighbors(e,t){e=""+e,t=""+t;const n=this._nodes.get(e);if(!n)throw new b(`Graph.areInboundNeighbors: could not find the "${e}" node in the graph.`);return this.type!=="undirected"&&t in n.in||this.type!=="directed"&&t in n.undirected}areOutboundNeighbors(e,t){e=""+e,t=""+t;const n=this._nodes.get(e);if(!n)throw new b(`Graph.areOutboundNeighbors: could not find the "${e}" node in the graph.`);return this.type!=="undirected"&&t in n.out||this.type!=="directed"&&t in n.undirected}inDegree(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.inDegree: could not find the "${e}" node in the graph.`);return this.type==="undirected"?0:t.inDegree}outDegree(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.outDegree: could not find the "${e}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.directedDegree: could not find the "${e}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.undirectedDegree: could not find the "${e}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree}inboundDegree(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.inboundDegree: could not find the "${e}" node in the graph.`);let n=0;return this.type!=="directed"&&(n+=t.undirectedDegree),this.type!=="undirected"&&(n+=t.inDegree),n}outboundDegree(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.outboundDegree: could not find the "${e}" node in the graph.`);let n=0;return this.type!=="directed"&&(n+=t.undirectedDegree),this.type!=="undirected"&&(n+=t.outDegree),n}degree(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.degree: could not find the "${e}" node in the graph.`);let n=0;return this.type!=="directed"&&(n+=t.undirectedDegree),this.type!=="undirected"&&(n+=t.inDegree+t.outDegree),n}inDegreeWithoutSelfLoops(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.inDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.outDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.directedDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let n=0,i=0;return this.type!=="directed"&&(n+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(n+=t.inDegree,i+=t.directedLoops),n-i}outboundDegreeWithoutSelfLoops(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let n=0,i=0;return this.type!=="directed"&&(n+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(n+=t.outDegree,i+=t.directedLoops),n-i}degreeWithoutSelfLoops(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.degreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let n=0,i=0;return this.type!=="directed"&&(n+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(n+=t.inDegree+t.outDegree,i+=t.directedLoops*2),n-i}source(e){e=""+e;const t=this._edges.get(e);if(!t)throw new b(`Graph.source: could not find the "${e}" edge in the graph.`);return t.source.key}target(e){e=""+e;const t=this._edges.get(e);if(!t)throw new b(`Graph.target: could not find the "${e}" edge in the graph.`);return t.target.key}extremities(e){e=""+e;const t=this._edges.get(e);if(!t)throw new b(`Graph.extremities: could not find the "${e}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(e,t){e=""+e,t=""+t;const n=this._edges.get(t);if(!n)throw new b(`Graph.opposite: could not find the "${t}" edge in the graph.`);const i=n.source.key,o=n.target.key;if(e===i)return o;if(e===o)return i;throw new b(`Graph.opposite: the "${e}" node is not attached to the "${t}" edge (${i}, ${o}).`)}hasExtremity(e,t){e=""+e,t=""+t;const n=this._edges.get(e);if(!n)throw new b(`Graph.hasExtremity: could not find the "${e}" edge in the graph.`);return n.source.key===t||n.target.key===t}isUndirected(e){e=""+e;const t=this._edges.get(e);if(!t)throw new b(`Graph.isUndirected: could not find the "${e}" edge in the graph.`);return t.undirected}isDirected(e){e=""+e;const t=this._edges.get(e);if(!t)throw new b(`Graph.isDirected: could not find the "${e}" edge in the graph.`);return!t.undirected}isSelfLoop(e){e=""+e;const t=this._edges.get(e);if(!t)throw new b(`Graph.isSelfLoop: could not find the "${e}" edge in the graph.`);return t.source===t.target}addNode(e,t){return $n(this,e,t).key}mergeNode(e,t){if(t&&!q(t))throw new G(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);e=""+e,t=t||{};let n=this._nodes.get(e);return n?(t&&(B(n.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:e,attributes:n.attributes,data:t})),[e,!1]):(n=new this.NodeDataClass(e,t),this._nodes.set(e,n),this.emit("nodeAdded",{key:e,attributes:t}),[e,!0])}updateNode(e,t){if(t&&typeof t!="function")throw new G(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);e=""+e;let n=this._nodes.get(e);if(n){if(t){const o=n.attributes;n.attributes=t(o),this.emit("nodeAttributesUpdated",{type:"replace",key:e,attributes:n.attributes})}return[e,!1]}const i=t?t({}):{};return n=new this.NodeDataClass(e,i),this._nodes.set(e,n),this.emit("nodeAdded",{key:e,attributes:i}),[e,!0]}dropNode(e){e=""+e;const t=this._nodes.get(e);if(!t)throw new b(`Graph.dropNode: could not find the "${e}" node in the graph.`);let n;if(this.type!=="undirected"){for(const i in t.out){n=t.out[i];do fe(this,n),n=n.next;while(n)}for(const i in t.in){n=t.in[i];do fe(this,n),n=n.next;while(n)}}if(this.type!=="directed")for(const i in t.undirected){n=t.undirected[i];do fe(this,n),n=n.next;while(n)}this._nodes.delete(e),this.emit("nodeDropped",{key:e,attributes:t.attributes})}dropEdge(e){let t;if(arguments.length>1){const n=""+arguments[0],i=""+arguments[1];if(t=J(this,n,i,this.type),!t)throw new b(`Graph.dropEdge: could not find the "${n}" -> "${i}" edge in the graph.`)}else if(e=""+e,t=this._edges.get(e),!t)throw new b(`Graph.dropEdge: could not find the "${e}" edge in the graph.`);return fe(this,t),this}dropDirectedEdge(e,t){if(arguments.length<2)throw new $("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new $("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");e=""+e,t=""+t;const n=J(this,e,t,"directed");if(!n)throw new b(`Graph.dropDirectedEdge: could not find a "${e}" -> "${t}" edge in the graph.`);return fe(this,n),this}dropUndirectedEdge(e,t){if(arguments.length<2)throw new $("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new $("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");const n=J(this,e,t,"undirected");if(!n)throw new b(`Graph.dropUndirectedEdge: could not find a "${e}" -> "${t}" edge in the graph.`);return fe(this,n),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){const e=this._nodes.values();let t;for(;t=e.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(e){return this._attributes[e]}getAttributes(){return this._attributes}hasAttribute(e){return this._attributes.hasOwnProperty(e)}setAttribute(e,t){return this._attributes[e]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:e}),this}updateAttribute(e,t){if(typeof t!="function")throw new G("Graph.updateAttribute: updater should be a function.");const n=this._attributes[e];return this._attributes[e]=t(n),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:e}),this}removeAttribute(e){return delete this._attributes[e],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:e}),this}replaceAttributes(e){if(!q(e))throw new G("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=e,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(e){if(!q(e))throw new G("Graph.mergeAttributes: provided attributes are not a plain object.");return B(this._attributes,e),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:e}),this}updateAttributes(e){if(typeof e!="function")throw new G("Graph.updateAttributes: provided updater is not a function.");return this._attributes=e(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(e,t){if(typeof e!="function")throw new G("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!Ne(t))throw new G("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");const n=this._nodes.values();let i,o;for(;i=n.next(),i.done!==!0;)o=i.value,o.attributes=e(o.key,o.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(e,t){if(typeof e!="function")throw new G("Graph.updateEachEdgeAttributes: expecting an updater function.");if(t&&!Ne(t))throw new G("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");const n=this._edges.values();let i,o,s,u;for(;i=n.next(),i.done!==!0;)o=i.value,s=o.source,u=o.target,o.attributes=e(o.key,o.attributes,s.key,u.key,s.attributes,u.attributes,o.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(e){if(typeof e!="function")throw new G("Graph.forEachAdjacencyEntry: expecting a callback.");Se(!1,!1,!1,this,e)}forEachAdjacencyEntryWithOrphans(e){if(typeof e!="function")throw new G("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Se(!1,!1,!0,this,e)}forEachAssymetricAdjacencyEntry(e){if(typeof e!="function")throw new G("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");Se(!1,!0,!1,this,e)}forEachAssymetricAdjacencyEntryWithOrphans(e){if(typeof e!="function")throw new G("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Se(!1,!0,!0,this,e)}nodes(){return Array.from(this._nodes.keys())}forEachNode(e){if(typeof e!="function")throw new G("Graph.forEachNode: expecting a callback.");const t=this._nodes.values();let n,i;for(;n=t.next(),n.done!==!0;)i=n.value,e(i.key,i.attributes)}findNode(e){if(typeof e!="function")throw new G("Graph.findNode: expecting a callback.");const t=this._nodes.values();let n,i;for(;n=t.next(),n.done!==!0;)if(i=n.value,e(i.key,i.attributes))return i.key}mapNodes(e){if(typeof e!="function")throw new G("Graph.mapNode: expecting a callback.");const t=this._nodes.values();let n,i;const o=new Array(this.order);let s=0;for(;n=t.next(),n.done!==!0;)i=n.value,o[s++]=e(i.key,i.attributes);return o}someNode(e){if(typeof e!="function")throw new G("Graph.someNode: expecting a callback.");const t=this._nodes.values();let n,i;for(;n=t.next(),n.done!==!0;)if(i=n.value,e(i.key,i.attributes))return!0;return!1}everyNode(e){if(typeof e!="function")throw new G("Graph.everyNode: expecting a callback.");const t=this._nodes.values();let n,i;for(;n=t.next(),n.done!==!0;)if(i=n.value,!e(i.key,i.attributes))return!1;return!0}filterNodes(e){if(typeof e!="function")throw new G("Graph.filterNodes: expecting a callback.");const t=this._nodes.values();let n,i;const o=[];for(;n=t.next(),n.done!==!0;)i=n.value,e(i.key,i.attributes)&&o.push(i.key);return o}reduceNodes(e,t){if(typeof e!="function")throw new G("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new G("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let n=t;const i=this._nodes.values();let o,s;for(;o=i.next(),o.done!==!0;)s=o.value,n=e(n,s.key,s.attributes);return n}nodeEntries(){const e=this._nodes.values();return{[Symbol.iterator](){return this},next(){const t=e.next();if(t.done)return t;const n=t.value;return{value:{node:n.key,attributes:n.attributes},done:!1}}}}export(){const e=new Array(this._nodes.size);let t=0;this._nodes.forEach((i,o)=>{e[t++]=yn(o,i)});const n=new Array(this._edges.size);return t=0,this._edges.forEach((i,o)=>{n[t++]=wn(this.type,o,i)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:e,edges:n}}import(e,t=!1){if(e instanceof K)return e.forEachNode((h,a)=>{t?this.mergeNode(h,a):this.addNode(h,a)}),e.forEachEdge((h,a,f,l,y,v,U)=>{t?U?this.mergeUndirectedEdgeWithKey(h,f,l,a):this.mergeDirectedEdgeWithKey(h,f,l,a):U?this.addUndirectedEdgeWithKey(h,f,l,a):this.addDirectedEdgeWithKey(h,f,l,a)}),this;if(!q(e))throw new G("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(e.attributes){if(!q(e.attributes))throw new G("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(e.attributes):this.replaceAttributes(e.attributes)}let n,i,o,s,u;if(e.nodes){if(o=e.nodes,!Array.isArray(o))throw new G("Graph.import: invalid nodes. Expecting an array.");for(n=0,i=o.length;n<i;n++){s=o[n],bn(s);const{key:h,attributes:a}=s;t?this.mergeNode(h,a):this.addNode(h,a)}}if(e.edges){let h=!1;if(this.type==="undirected"&&(h=!0),o=e.edges,!Array.isArray(o))throw new G("Graph.import: invalid edges. Expecting an array.");for(n=0,i=o.length;n<i;n++){u=o[n],mn(u);const{source:a,target:f,attributes:l,undirected:y=h}=u;let v;"key"in u?(v=t?y?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:y?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,v.call(this,u.key,a,f,l)):(v=t?y?this.mergeUndirectedEdge:this.mergeDirectedEdge:y?this.addUndirectedEdge:this.addDirectedEdge,v.call(this,a,f,l))}}return this}nullCopy(e){const t=new K(B({},this._options,e));return t.replaceAttributes(B({},this.getAttributes())),t}emptyCopy(e){const t=this.nullCopy(e);return this._nodes.forEach((n,i)=>{const o=B({},n.attributes);n=new t.NodeDataClass(i,o),t._nodes.set(i,n)}),t}copy(e){if(e=e||{},typeof e.type=="string"&&e.type!==this.type&&e.type!=="mixed")throw new $(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${e.type}" because this would mean losing information about the current graph.`);if(typeof e.multi=="boolean"&&e.multi!==this.multi&&e.multi!==!0)throw new $("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof e.allowSelfLoops=="boolean"&&e.allowSelfLoops!==this.allowSelfLoops&&e.allowSelfLoops!==!0)throw new $("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");const t=this.emptyCopy(e),n=this._edges.values();let i,o;for(;i=n.next(),i.done!==!0;)o=i.value,dt(t,"copy",!1,o.undirected,o.key,o.source.key,o.target.key,B({},o.attributes));return t}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){const e={};this._nodes.forEach((o,s)=>{e[s]=o.attributes});const t={},n={};this._edges.forEach((o,s)=>{const u=o.undirected?"--":"->";let h="",a=o.source.key,f=o.target.key,l;o.undirected&&a>f&&(l=a,a=f,f=l);const y=`(${a})${u}(${f})`;s.startsWith("geid_")?this.multi&&(typeof n[y]>"u"?n[y]=0:n[y]++,h+=`${n[y]}. `):h+=`[${s}]: `,h+=y,t[h]=o.attributes});const i={};for(const o in this)this.hasOwnProperty(o)&&!Ve.has(o)&&typeof this[o]!="function"&&typeof o!="symbol"&&(i[o]=this[o]);return i.attributes=this._attributes,i.nodes=e,i.edges=t,Z(i,"constructor",this.constructor),i}}typeof Symbol<"u"&&(K.prototype[Symbol.for("nodejs.util.inspect.custom")]=K.prototype.inspect);Gn.forEach(r=>{["add","merge","update"].forEach(e=>{const t=r.name(e),n=e==="add"?dt:Dn;r.generateKey?K.prototype[t]=function(i,o,s){return n(this,t,!0,(r.type||this.type)==="undirected",null,i,o,s,e==="update")}:K.prototype[t]=function(i,o,s,u){return n(this,t,!1,(r.type||this.type)==="undirected",i,o,s,u,e==="update")}})});Ct(K);Bt(K);un(K);gn(K);class ct extends K{constructor(e){const t=B({type:"directed"},e);if("multi"in t&&t.multi!==!1)throw new G("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new G(\'DirectedGraph.from: inconsistent "\'+t.type+\'" type in given options!\');super(t)}}class ft extends K{constructor(e){const t=B({type:"undirected"},e);if("multi"in t&&t.multi!==!1)throw new G("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new G(\'UndirectedGraph.from: inconsistent "\'+t.type+\'" type in given options!\');super(t)}}class lt extends K{constructor(e){const t=B({multi:!0},e);if("multi"in t&&t.multi!==!0)throw new G("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}}class Be extends K{constructor(e){const t=B({type:"directed",multi:!0},e);if("multi"in t&&t.multi!==!0)throw new G("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="directed")throw new G(\'MultiDirectedGraph.from: inconsistent "\'+t.type+\'" type in given options!\');super(t)}}class pt extends K{constructor(e){const t=B({type:"undirected",multi:!0},e);if("multi"in t&&t.multi!==!0)throw new G("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new G(\'MultiUndirectedGraph.from: inconsistent "\'+t.type+\'" type in given options!\');super(t)}}function ge(r){r.from=function(e,t){const n=B({},e.options,t),i=new r(n);return i.import(e),i}}ge(K);ge(ct);ge(ft);ge(lt);ge(Be);ge(pt);K.Graph=K;K.DirectedGraph=ct;K.UndirectedGraph=ft;K.MultiGraph=lt;K.MultiDirectedGraph=Be;K.MultiUndirectedGraph=pt;K.InvalidArgumentsGraphError=G;K.NotFoundGraphError=b;K.UsageGraphError=$;var Te,Ze;function kn(){return Ze||(Ze=1,Te=function(e){return e!==null&&typeof e=="object"&&typeof e.addUndirectedEdgeWithKey=="function"&&typeof e.dropNode=="function"&&typeof e.multi=="boolean"}),Te}var ve={},Je;function An(){if(Je)return ve;Je=1;function r(n){return typeof n!="number"||isNaN(n)?1:n}function e(n,i){var o={},s=function(a){return typeof a>"u"?i:a};typeof i=="function"&&(s=i);var u=function(a){return s(a[n])},h=function(){return s(void 0)};return typeof n=="string"?(o.fromAttributes=u,o.fromGraph=function(a,f){return u(a.getNodeAttributes(f))},o.fromEntry=function(a,f){return u(f)}):typeof n=="function"?(o.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},o.fromGraph=function(a,f){return s(n(f,a.getNodeAttributes(f)))},o.fromEntry=function(a,f){return s(n(a,f))}):(o.fromAttributes=h,o.fromGraph=h,o.fromEntry=h),o}function t(n,i){var o={},s=function(a){return typeof a>"u"?i:a};typeof i=="function"&&(s=i);var u=function(a){return s(a[n])},h=function(){return s(void 0)};return typeof n=="string"?(o.fromAttributes=u,o.fromGraph=function(a,f){return u(a.getEdgeAttributes(f))},o.fromEntry=function(a,f){return u(f)},o.fromPartialEntry=o.fromEntry,o.fromMinimalEntry=o.fromEntry):typeof n=="function"?(o.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},o.fromGraph=function(a,f){var l=a.extremities(f);return s(n(f,a.getEdgeAttributes(f),l[0],l[1],a.getNodeAttributes(l[0]),a.getNodeAttributes(l[1]),a.isUndirected(f)))},o.fromEntry=function(a,f,l,y,v,U,O){return s(n(a,f,l,y,v,U,O))},o.fromPartialEntry=function(a,f,l,y){return s(n(a,f,l,y))},o.fromMinimalEntry=function(a,f){return s(n(a,f))}):(o.fromAttributes=h,o.fromGraph=h,o.fromEntry=h,o.fromMinimalEntry=h),o}return ve.createNodeValueGetter=e,ve.createEdgeValueGetter=t,ve.createEdgeWeightGetter=function(n){return t(n,r)},ve}var ze,Qe;function Ln(){if(Qe)return ze;Qe=1;var r=0,e=1,t=2,n=3,i=4,o=5,s=6,u=7,h=8,a=9,f=0,l=1,y=2,v=0,U=1,O=2,R=3,j=4,C=5,P=6,w=7,g=8,E=3,_=10,L=3,S=9,I=10;return ze=function(T,d,ue){var Oe,m,c,x,H,ie,ae,N,A,Ie,X=d.length,gt=ue.length,ye=T.adjustSizes,yt=T.barnesHutTheta*T.barnesHutTheta,Ee,F,z,W,M,k,D,p=[];for(c=0;c<X;c+=_)d[c+i]=d[c+t],d[c+o]=d[c+n],d[c+t]=0,d[c+n]=0;if(T.outboundAttractionDistribution){for(Ee=0,c=0;c<X;c+=_)Ee+=d[c+s];Ee/=X/_}if(T.barnesHutOptimize){var re=1/0,he=-1/0,oe=1/0,de=-1/0,Y,ce,Ce;for(c=0;c<X;c+=_)re=Math.min(re,d[c+r]),he=Math.max(he,d[c+r]),oe=Math.min(oe,d[c+e]),de=Math.max(de,d[c+e]);var Ge=he-re,_e=de-oe;for(Ge>_e?(oe-=(Ge-_e)/2,de=oe+Ge):(re-=(_e-Ge)/2,he=re+_e),p[0+v]=-1,p[0+U]=(re+he)/2,p[0+O]=(oe+de)/2,p[0+R]=Math.max(he-re,de-oe),p[0+j]=-1,p[0+C]=-1,p[0+P]=0,p[0+w]=0,p[0+g]=0,Oe=1,c=0;c<X;c+=_)for(m=0,Ce=E;;)if(p[m+C]>=0){d[c+r]<p[m+U]?d[c+e]<p[m+O]?Y=p[m+C]:Y=p[m+C]+S:d[c+e]<p[m+O]?Y=p[m+C]+S*2:Y=p[m+C]+S*3,p[m+w]=(p[m+w]*p[m+P]+d[c+r]*d[c+s])/(p[m+P]+d[c+s]),p[m+g]=(p[m+g]*p[m+P]+d[c+e]*d[c+s])/(p[m+P]+d[c+s]),p[m+P]+=d[c+s],m=Y;continue}else if(p[m+v]<0){p[m+v]=c;break}else{if(p[m+C]=Oe*S,N=p[m+R]/2,A=p[m+C],p[A+v]=-1,p[A+U]=p[m+U]-N,p[A+O]=p[m+O]-N,p[A+R]=N,p[A+j]=A+S,p[A+C]=-1,p[A+P]=0,p[A+w]=0,p[A+g]=0,A+=S,p[A+v]=-1,p[A+U]=p[m+U]-N,p[A+O]=p[m+O]+N,p[A+R]=N,p[A+j]=A+S,p[A+C]=-1,p[A+P]=0,p[A+w]=0,p[A+g]=0,A+=S,p[A+v]=-1,p[A+U]=p[m+U]+N,p[A+O]=p[m+O]-N,p[A+R]=N,p[A+j]=A+S,p[A+C]=-1,p[A+P]=0,p[A+w]=0,p[A+g]=0,A+=S,p[A+v]=-1,p[A+U]=p[m+U]+N,p[A+O]=p[m+O]+N,p[A+R]=N,p[A+j]=p[m+j],p[A+C]=-1,p[A+P]=0,p[A+w]=0,p[A+g]=0,Oe+=4,d[p[m+v]+r]<p[m+U]?d[p[m+v]+e]<p[m+O]?Y=p[m+C]:Y=p[m+C]+S:d[p[m+v]+e]<p[m+O]?Y=p[m+C]+S*2:Y=p[m+C]+S*3,p[m+P]=d[p[m+v]+s],p[m+w]=d[p[m+v]+r],p[m+g]=d[p[m+v]+e],p[Y+v]=p[m+v],p[m+v]=-1,d[c+r]<p[m+U]?d[c+e]<p[m+O]?ce=p[m+C]:ce=p[m+C]+S:d[c+e]<p[m+O]?ce=p[m+C]+S*2:ce=p[m+C]+S*3,Y===ce)if(Ce--){m=Y;continue}else{Ce=E;break}p[ce+v]=c;break}}if(T.barnesHutOptimize)for(F=T.scalingRatio,c=0;c<X;c+=_)for(m=0;;)if(p[m+C]>=0)if(k=Math.pow(d[c+r]-p[m+w],2)+Math.pow(d[c+e]-p[m+g],2),Ie=p[m+R],4*Ie*Ie/k<yt){if(z=d[c+r]-p[m+w],W=d[c+e]-p[m+g],ye===!0?k>0?(D=F*d[c+s]*p[m+P]/k,d[c+t]+=z*D,d[c+n]+=W*D):k<0&&(D=-F*d[c+s]*p[m+P]/Math.sqrt(k),d[c+t]+=z*D,d[c+n]+=W*D):k>0&&(D=F*d[c+s]*p[m+P]/k,d[c+t]+=z*D,d[c+n]+=W*D),m=p[m+j],m<0)break;continue}else{m=p[m+C];continue}else{if(ie=p[m+v],ie>=0&&ie!==c&&(z=d[c+r]-d[ie+r],W=d[c+e]-d[ie+e],k=z*z+W*W,ye===!0?k>0?(D=F*d[c+s]*d[ie+s]/k,d[c+t]+=z*D,d[c+n]+=W*D):k<0&&(D=-F*d[c+s]*d[ie+s]/Math.sqrt(k),d[c+t]+=z*D,d[c+n]+=W*D):k>0&&(D=F*d[c+s]*d[ie+s]/k,d[c+t]+=z*D,d[c+n]+=W*D)),m=p[m+j],m<0)break;continue}else for(F=T.scalingRatio,x=0;x<X;x+=_)for(H=0;H<x;H+=_)z=d[x+r]-d[H+r],W=d[x+e]-d[H+e],ye===!0?(k=Math.sqrt(z*z+W*W)-d[x+h]-d[H+h],k>0?(D=F*d[x+s]*d[H+s]/k/k,d[x+t]+=z*D,d[x+n]+=W*D,d[H+t]-=z*D,d[H+n]-=W*D):k<0&&(D=100*F*d[x+s]*d[H+s],d[x+t]+=z*D,d[x+n]+=W*D,d[H+t]-=z*D,d[H+n]-=W*D)):(k=Math.sqrt(z*z+W*W),k>0&&(D=F*d[x+s]*d[H+s]/k/k,d[x+t]+=z*D,d[x+n]+=W*D,d[H+t]-=z*D,d[H+n]-=W*D));for(A=T.gravity/T.scalingRatio,F=T.scalingRatio,c=0;c<X;c+=_)D=0,z=d[c+r],W=d[c+e],k=Math.sqrt(Math.pow(z,2)+Math.pow(W,2)),T.strongGravityMode?k>0&&(D=F*d[c+s]*A):k>0&&(D=F*d[c+s]*A/k),d[c+t]-=z*D,d[c+n]-=W*D;for(F=1*(T.outboundAttractionDistribution?Ee:1),ae=0;ae<gt;ae+=L)x=ue[ae+f],H=ue[ae+l],N=ue[ae+y],M=Math.pow(N,T.edgeWeightInfluence),z=d[x+r]-d[H+r],W=d[x+e]-d[H+e],ye===!0?(k=Math.sqrt(z*z+W*W)-d[x+h]-d[H+h],T.linLogMode?T.outboundAttractionDistribution?k>0&&(D=-F*M*Math.log(1+k)/k/d[x+s]):k>0&&(D=-F*M*Math.log(1+k)/k):T.outboundAttractionDistribution?k>0&&(D=-F*M/d[x+s]):k>0&&(D=-F*M)):(k=Math.sqrt(Math.pow(z,2)+Math.pow(W,2)),T.linLogMode?T.outboundAttractionDistribution?k>0&&(D=-F*M*Math.log(1+k)/k/d[x+s]):k>0&&(D=-F*M*Math.log(1+k)/k):T.outboundAttractionDistribution?(k=1,D=-F*M/d[x+s]):(k=1,D=-F*M)),k>0&&(d[x+t]+=z*D,d[x+n]+=W*D,d[H+t]-=z*D,d[H+n]-=W*D);var $e,we,De,se,ke,Ae;if(ye===!0)for(c=0;c<X;c+=_)d[c+a]!==1&&($e=Math.sqrt(Math.pow(d[c+t],2)+Math.pow(d[c+n],2)),$e>I&&(d[c+t]=d[c+t]*I/$e,d[c+n]=d[c+n]*I/$e),we=d[c+s]*Math.sqrt((d[c+i]-d[c+t])*(d[c+i]-d[c+t])+(d[c+o]-d[c+n])*(d[c+o]-d[c+n])),De=Math.sqrt((d[c+i]+d[c+t])*(d[c+i]+d[c+t])+(d[c+o]+d[c+n])*(d[c+o]+d[c+n]))/2,se=.1*Math.log(1+De)/(1+Math.sqrt(we)),ke=d[c+r]+d[c+t]*(se/T.slowDown),d[c+r]=ke,Ae=d[c+e]+d[c+n]*(se/T.slowDown),d[c+e]=Ae);else for(c=0;c<X;c+=_)d[c+a]!==1&&(we=d[c+s]*Math.sqrt((d[c+i]-d[c+t])*(d[c+i]-d[c+t])+(d[c+o]-d[c+n])*(d[c+o]-d[c+n])),De=Math.sqrt((d[c+i]+d[c+t])*(d[c+i]+d[c+t])+(d[c+o]+d[c+n])*(d[c+o]+d[c+n]))/2,se=d[c+u]*Math.log(1+De)/(1+Math.sqrt(we)),d[c+u]=Math.min(1,Math.sqrt(se*(Math.pow(d[c+t],2)+Math.pow(d[c+n],2))/(1+Math.sqrt(we)))),ke=d[c+r]+d[c+t]*(se/T.slowDown),d[c+r]=ke,Ae=d[c+e]+d[c+n]*(se/T.slowDown),d[c+e]=Ae);return{}},ze}var ee={},Xe;function Sn(){if(Xe)return ee;Xe=1;var r=10,e=3;return ee.assign=function(t){t=t||{};var n=Array.prototype.slice.call(arguments).slice(1),i,o,s;for(i=0,s=n.length;i<s;i++)if(n[i])for(o in n[i])t[o]=n[i][o];return t},ee.validateSettings=function(t){return"linLogMode"in t&&typeof t.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in t&&typeof t.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in t&&typeof t.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in t&&typeof t.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in t&&!(typeof t.scalingRatio=="number"&&t.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in t&&typeof t.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in t&&!(typeof t.gravity=="number"&&t.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in t&&!(typeof t.slowDown=="number"||t.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in t&&typeof t.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in t&&!(typeof t.barnesHutTheta=="number"&&t.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null},ee.graphToByteArrays=function(t,n){var i=t.order,o=t.size,s={},u,h=new Float32Array(i*r),a=new Float32Array(o*e);return u=0,t.forEachNode(function(f,l){s[f]=u,h[u]=l.x,h[u+1]=l.y,h[u+2]=0,h[u+3]=0,h[u+4]=0,h[u+5]=0,h[u+6]=1,h[u+7]=1,h[u+8]=l.size||1,h[u+9]=l.fixed?1:0,u+=r}),u=0,t.forEachEdge(function(f,l,y,v,U,O,R){var j=s[y],C=s[v],P=n(f,l,y,v,U,O,R);h[j+6]+=P,h[C+6]+=P,a[u]=j,a[u+1]=C,a[u+2]=P,u+=e}),{nodes:h,edges:a}},ee.assignLayoutChanges=function(t,n,i){var o=0;t.updateEachNodeAttributes(function(s,u){return u.x=n[o],u.y=n[o+1],o+=r,i?i(s,u):u})},ee.readGraphPositions=function(t,n){var i=0;t.forEachNode(function(o,s){n[i]=s.x,n[i+1]=s.y,i+=r})},ee.collectLayoutChanges=function(t,n,i){for(var o=t.nodes(),s={},u=0,h=0,a=n.length;u<a;u+=r){if(i){var f=Object.assign({},t.getNodeAttributes(o[h]));f.x=n[u],f.y=n[u+1],f=i(o[h],f),s[o[h]]={x:f.x,y:f.y}}else s[o[h]]={x:n[u],y:n[u+1]};h++}return s},ee.createWorker=function(n){var i=window.URL||window.webkitURL,o=n.toString(),s=i.createObjectURL(new Blob(["("+o+").call(this);"],{type:"text/javascript"})),u=new Worker(s);return i.revokeObjectURL(s),u},ee}var We,Me;function Un(){return Me||(Me=1,We={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}),We}var Pe,et;function On(){if(et)return Pe;et=1;var r=kn(),e=An().createEdgeWeightGetter,t=Ln(),n=Sn(),i=Un();function o(h,a,f){if(!r(a))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof f=="number"&&(f={iterations:f});var l=f.iterations;if(typeof l!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(l<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var y=e("getEdgeWeight"in f?f.getEdgeWeight:"weight").fromEntry,v=typeof f.outputReducer=="function"?f.outputReducer:null,U=n.assign({},i,f.settings),O=n.validateSettings(U);if(O)throw new Error("graphology-layout-forceatlas2: "+O.message);var R=n.graphToByteArrays(a,y),j;for(j=0;j<l;j++)t(U,R.nodes,R.edges);if(h){n.assignLayoutChanges(a,R.nodes,v);return}return n.collectLayoutChanges(a,R.nodes)}function s(h){var a=typeof h=="number"?h:h.order;return{barnesHutOptimize:a>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(a)}}var u=o.bind(null,!1);return u.assign=o.bind(null,!0),u.inferSettings=s,Pe=u,Pe}var In=On(),tt=wt(In);self.onmessage=({data:r})=>{try{const e=new Be;e.import(r);const t=tt(e,{iterations:100,settings:{...tt.inferSettings(e),barnesHutOptimize:!0}});if(Object.values(t).some(({x:n,y:i})=>!Number.isFinite(n)||!Number.isFinite(i))){self.postMessage({type:"error",messageKey:"error.layoutPositions"});return}self.postMessage({type:"done",positions:t})}catch(e){self.postMessage(e instanceof Error?{type:"error",message:e.message}:{type:"error",messageKey:"error.layoutFailed"})}};\n',fa=typeof self<"u"&&self.Blob&&new Blob(["URL.revokeObjectURL(import.meta.url);",Gi],{type:"text/javascript;charset=utf-8"});function Qd(r){let n;try{if(n=fa&&(self.URL||self.webkitURL).createObjectURL(fa),!n)throw"";const t=new Worker(n,{type:"module",name:r==null?void 0:r.name});return t.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(n)}),t}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(Gi),{type:"module",name:r==null?void 0:r.name})}}const bn=25;function Jd({graph:r,index:n,node:t,edge:e,layingOut:a,headingRef:i,onJumpTo:o,onInspectEdge:s,onExpand:l,onCenter:u,onClear:d}){return I.jsxs("aside",{className:"graph-inspector","aria-labelledby":"graph-inspector-heading",children:[I.jsxs("header",{children:[I.jsx("h3",{id:"graph-inspector-heading",ref:i,tabIndex:-1,children:j("graph.inspector")}),(t||e)&&I.jsx("button",{type:"button",className:"graph-button",onClick:d,children:j("graph.clearSelection")})]}),I.jsx("div",{className:"graph-inspector-content",children:t?I.jsx(eh,{graph:r,index:n,node:t,layingOut:a,onJumpTo:o,onInspectEdge:s,onExpand:l,onCenter:u}):e?I.jsx(th,{graph:r,index:n,edge:e,onJumpTo:o}):I.jsx("p",{children:j("graph.selectHint")})},(t==null?void 0:t.id)??e)]})}function eh({graph:r,index:n,node:t,layingOut:e,onJumpTo:a,onInspectEdge:i,onExpand:o,onCenter:s}){const[l,u]=ee.useState(0),{id:d,term:h,types:f}=t,c=Ri(r,n,d),v=r.neighbors(d).filter(b=>b!==d).length,g=Xd(r,n,t,l,bn),m=l+g.length,p=Math.min(c,wi);return I.jsxs(I.Fragment,{children:[I.jsx("h4",{children:j("graph.node")}),I.jsxs("dl",{children:[I.jsx("dt",{children:j("graph.termKind")}),I.jsx("dd",{children:j(`term.${h.termType}`)}),I.jsx("dt",{children:h.termType==="NamedNode"?j("graph.fullIri"):j("graph.value")}),I.jsx("dd",{children:I.jsx("code",{dir:"auto",children:In(t)})}),h.language&&I.jsxs(I.Fragment,{children:[I.jsx("dt",{children:j("graph.language")}),I.jsx("dd",{children:h.language})]}),h.datatype&&I.jsxs(I.Fragment,{children:[I.jsx("dt",{children:j("graph.datatype")}),I.jsx("dd",{children:I.jsx("code",{dir:"ltr",children:h.datatype.value})})]}),f.length>0&&I.jsxs(I.Fragment,{children:[I.jsx("dt",{children:j("graph.rdfTypes",f.length)}),I.jsxs("dd",{children:[I.jsx("ul",{children:f.slice(0,5).map(b=>I.jsx("li",{children:I.jsx("code",{dir:"ltr",children:n.nodes.get(b).term.value})},b))}),f.length>5&&I.jsx("p",{children:j("graph.moreTypes")})]})]})]}),I.jsx("p",{children:j("graph.neighbors",v,c)}),I.jsxs("div",{className:"graph-inspector-actions",children:[I.jsx("button",{type:"button",className:"graph-button",disabled:!c||e,onClick:()=>o(d),children:c?j("graph.expand",p):j("graph.allNeighborsShown")}),I.jsx("button",{type:"button",className:"graph-button",onClick:()=>s(d),children:j("graph.center")})]}),I.jsx("h4",{children:j("graph.relationships",t.edges.length)}),t.edges.length>bn&&I.jsxs("div",{className:"graph-inspector-actions",children:[I.jsx("span",{role:"status",children:j("graph.relationshipRange",l+1,m,t.edges.length)}),I.jsx("button",{type:"button",className:"graph-button",disabled:!l,onClick:()=>u(l-bn),children:j("pagination.previous")}),I.jsx("button",{type:"button",className:"graph-button",disabled:m===t.edges.length,onClick:()=>u(m),children:j("pagination.next")})]}),I.jsx("ul",{className:"graph-relationships",children:g.map(({key:b,direction:T,other:x,predicate:y,graphName:_,shown:E})=>I.jsxs("li",{children:[I.jsxs("small",{children:[j(`graph.direction.${T}`),!E&&` ${j("graph.hiddenEdge")}`]}),E?I.jsx("button",{type:"button",className:"graph-term-button",onClick:()=>i(b),title:y.value,children:I.jsx("bdi",{dir:"ltr",children:qt(y,n.prefixes)})}):I.jsx("code",{dir:"ltr",title:y.value,children:qt(y,n.prefixes)}),x.id!==d&&I.jsxs("button",{type:"button",className:"graph-term-button",disabled:e&&!E,onClick:()=>a(x.id),title:In(x),children:[I.jsx("bdi",{children:x.label}),x.term.language&&` @${x.term.language}`]}),_!==void 0&&I.jsx("small",{children:j("graph.inGraph",_)})]},b))})]})}function th({graph:r,index:n,edge:t,onJumpTo:e}){const[a,i]=r.extremities(t),o=n.nodes.get(a),s=n.nodes.get(i),l=r.getEdgeAttributes(t);return I.jsxs(I.Fragment,{children:[I.jsx("h4",{children:j("graph.edge")}),I.jsxs("dl",{children:[I.jsx("dt",{children:j("graph.subject")}),I.jsx("dd",{children:I.jsx(ga,{node:o,onJumpTo:e})}),I.jsx("dt",{children:j("graph.predicate")}),I.jsx("dd",{children:I.jsx("code",{dir:"ltr",children:l.title})}),I.jsx("dt",{children:j("graph.object")}),I.jsx("dd",{children:I.jsx(ga,{node:s,onJumpTo:e})}),I.jsx("dt",{children:j("graph.graph")}),I.jsx("dd",{children:l.graphName===void 0?j("graph.defaultGraph"):I.jsx("code",{dir:"ltr",children:l.graphName})})]})]})}function ga({node:r,onJumpTo:n}){return I.jsxs(I.Fragment,{children:[I.jsx("button",{type:"button",className:"graph-term-button",onClick:()=>n(r.id),children:I.jsx("code",{dir:"auto",children:In(r)})}),r.term.language&&I.jsx("small",{children:j("graph.languageValue",r.term.language)}),r.term.datatype&&I.jsx("small",{children:I.jsx(pa,{id:"graph.datatypeValue",params:[I.jsx("code",{dir:"ltr",children:r.term.datatype.value})]})})]})}function In({term:r,label:n}){return r.termType==="NamedNode"?r.value:r.termType==="Literal"?`"${r.value}"`:n}const nh="#dde4e8",rh="#eef2f4",xn="#4d6b78";function sh({quads:r,prefixes:n,fullModel:t,quadLimit:e,fullGraphLoading:a,fullGraphError:i,onRequestFullGraph:o,maxSearchLength:s}){const[l,u]=ee.useState(""),[d,h]=ee.useState("circular"),[f,c]=ee.useState(0),v=ee.useMemo(()=>Oi(r),[r]),g=d==="full"&&e>hr?t:v,m=ee.useMemo(()=>g&&Di(g,n),[g,n]),{graph:p,truncated:b}=ee.useMemo(()=>m?qd(m.model,n,l,d,m):{graph:null,truncated:!1},[m,n,l,d,f]);return I.jsxs("div",{className:"graph-view",children:[I.jsxs("div",{className:"view-toolbar",children:[I.jsx("h2",{children:j("tab.graph")}),I.jsx("span",{children:I.jsx(pa,{id:"app.poweredBy",params:[I.jsx("a",{href:"https://www.sigmajs.org",target:"_blank",rel:"noopener noreferrer",children:"Sigma.js"})]})}),I.jsxs("label",{className:"filter-control",children:[I.jsx("span",{children:j("graph.layout")}),I.jsxs("select",{value:d,onChange:T=>{const x=T.target.value;h(x),x==="full"&&o()},children:[I.jsx("option",{value:"circular",children:j("graph.layoutCircular",Fn)}),I.jsx("option",{value:"full",children:j("graph.layoutForce")})]})]}),d==="full"&&I.jsxs("label",{className:"filter-control",children:[I.jsx("span",{children:j("graph.quadLimit")}),I.jsx("select",{value:e,onChange:T=>o(Number(T.target.value)),children:[hr,25e3,5e4,1e5,15e4,Bi].map(T=>I.jsx("option",{value:T,children:va(T)},T))})]}),I.jsxs("label",{className:"filter-control",children:[I.jsx("span",{children:j("graph.filter")}),I.jsx("input",{type:"search",maxLength:s,dir:"auto",value:l,onChange:T=>u(T.target.value),placeholder:j("graph.filterPlaceholder")})]})]}),a&&d==="full"&&I.jsx("p",{className:"view-help",role:"status",children:j("graph.preparing",e)}),i&&d==="full"&&I.jsx("p",{className:"diagnostics",role:"alert",children:i}),p&&I.jsxs(I.Fragment,{children:[I.jsxs("p",{className:"view-help",children:[b?j("graph.filterHelpLimited",Fn):j("graph.filterHelp"),d==="full"&&` ${j("graph.forceHelp",e)}`]}),p.order?I.jsx(ah,{maxSearchLength:s,graph:p,layout:d,index:m,onReset:()=>c(T=>T+1)}):I.jsx("p",{className:"empty-state",children:j("graph.noNodes")})]})]})}function ah({graph:r,layout:n,index:t,onReset:e,maxSearchLength:a}){const i=ee.useRef(null),o=ee.useRef(null),s=ee.useRef(null),l=ee.useRef(null),u=ee.useRef(!1),[d,h]=ee.useState(""),[f,c]=ee.useState(!1),[v,g]=ee.useState(null),[m,p]=ee.useState(null),[b,T]=ee.useState(""),[x,y]=ee.useState(""),[_,E]=ee.useState(0),S=ee.useMemo(()=>Zd(t,b),[t,b]),k=(v==null?void 0:v.kind)==="node"&&r.hasNode(v.key)?v.key:null,A=(v==null?void 0:v.kind)==="edge"&&r.hasEdge(v.key)?v.key:null,P=ee.useCallback((D,G)=>{p(null),g({kind:D,key:G}),y("")},[]),L=ee.useCallback(()=>{g(null),p(null),y("")},[]),F=ee.useCallback((D,G=!0)=>{const N=l.current;if(!N||!r.hasNode(D))return;N.refresh();const z=N.getNodeDisplayData(D);if(!z)return;const B=N.getCamera();B.animate({x:z.x,y:z.y,ratio:G?Math.min(B.ratio,.5):B.ratio},{duration:500})},[r]),R=ee.useCallback(D=>{if(u.current){y(j("graph.waitExpand"));return}const G=Yd(r,t,D),N=Ri(r,t,D);P("node",D),E(B=>B+1);const{label:z}=t.nodes.get(D);y(G.length?N?j("graph.addedRemaining",G.length,z,N):j("graph.added",G.length,z):j("graph.allShownOf",z)),G.length&&F(D,!1)},[r,t,F,P]),C=ee.useCallback(D=>{var N;if(u.current&&!r.hasNode(D)){y(j("graph.waitReveal"));return}const G=Kd(r,t,D);P("node",D),T(""),E(z=>z+1),y(G?j("graph.revealed",t.nodes.get(D).label):""),F(D),(N=s.current)==null||N.focus()},[r,t,F,P]),M=ee.useRef(R);return M.current=R,ee.useEffect(()=>{const D=i.current;let G,N;h(""),c(!1),u.current=!1,L();try{G=new Iu(r,D,{primitives:{depthLayers:["edges","nodes","topEdges","topNodes","selectionLabels","focusedNode","hoveredEdge","hoveredNode"],nodes:{shapes:[wa(),zu(),Mu()],layers:[Aa()]},edges:{paths:[Da(),Uu(),Ra()],extremities:[Wu()]}},customNodeState:{isDimmed:!1,isSelected:!1,isInNeighborhood:!1,isFocused:!1},customEdgeState:{isDimmed:!1,isSelected:!1,isIncident:!1},styles:{nodes:{...Yt.nodes,shape:{attribute:"shape",defaultValue:"circle"},color:{whenState:{isDimmed:!0,isHovered:!1},then:nh,else:{attribute:"color",defaultValue:"#1184a9"}},opacity:{whenState:{isDimmed:!0,isHovered:!1},then:.4,else:1},depth:{whenState:"isHovered",then:"hoveredNode",else:{whenState:"isFocused",then:"focusedNode",else:{whenState:"isSelected",then:"topNodes",else:"nodes"}}},labelDepth:{whenState:"isHovered",then:"hoveredNode",else:{whenState:"isFocused",then:"focusedNode",else:{whenState:"isSelected",then:"selectionLabels",else:"nodes"}}},labelSize:11,labelColor:"#344955",labelVisibility:{whenState:"isHovered",then:"visible",else:{whenState:"isInNeighborhood",then:"visible",else:{whenState:"isDimmed",then:"hidden",else:"auto"}}},backdropVisibility:{whenState:"isHovered",then:"visible",else:{whenState:"isFocused",then:"visible",else:"hidden"}}},edges:{...Yt.edges,head:"arrow",parallelPath:"curved",selfLoopPath:"loop",color:{whenState:"isHovered",then:xn,else:{whenState:"isSelected",then:xn,else:{whenState:"isDimmed",then:rh,else:{attribute:"color"}}}},size:{whenState:"isHovered",then:3,else:{whenState:"isSelected",then:2,else:{attribute:"size"}}},depth:{whenState:"isHovered",then:"hoveredEdge",else:{whenState:"isSelected",then:"topEdges",else:"edges"}},labelDepth:{whenState:"isHovered",then:"hoveredEdge",else:"selectionLabels"},labelSize:10,labelColor:xn,labelBackgroundColor:"rgba(255, 255, 255, 0.9)",labelVisibility:{whenState:"isHovered",then:"visible",else:{whenState:"isIncident",then:"visible",else:"hidden"}}}},settings:{itemSizesReference:"screen",stagePadding:45,enableEdgeEvents:!0,renderEdgeLabels:!0}}),l.current=G,G.on("enterNode",({node:z})=>{D.title=r.getNodeAttribute(z,"title")}),G.on("leaveNode",()=>D.removeAttribute("title")),G.on("enterEdge",({edge:z})=>{D.title=r.getEdgeAttribute(z,"title")}),G.on("leaveEdge",()=>D.removeAttribute("title")),G.on("clickNode",({node:z})=>{D.focus({preventScroll:!0}),P("node",z)}),G.on("clickEdge",({edge:z})=>{D.focus({preventScroll:!0}),P("edge",z)}),G.on("doubleClickNode",z=>{z.preventSigmaDefault(),M.current(z.node)}),G.on("clickStage",L)}catch(z){G==null||G.kill(),l.current=null,D.replaceChildren(),h(j("graph.webglError",z instanceof Error?z.message:j("graph.sigmaFailed")));return}if(n==="full"&&r.order>1){const z=()=>{N==null||N.terminate(),u.current=!1,c(!1)},B=$=>{z(),h(j("graph.layoutError",$))};try{N=new Qd,N.onmessage=({data:$})=>{if($.type==="error"){B($.messageKey?j($.messageKey):$.message);return}r.updateEachNodeAttributes((Q,V)=>({...V,...$.positions[Q]}),{attributes:["x","y"]}),z()},N.onerror=()=>B(j("graph.layoutWorkerFailed")),N.onmessageerror=()=>B(j("graph.layoutUnreadable")),u.current=!0,c(!0),N.postMessage(r.export())}catch($){B($ instanceof Error?$.message:j("graph.layoutStart"))}}return()=>{N==null||N.terminate(),G.kill(),l.current=null,D.removeAttribute("title")}},[r,n,L,P]),ee.useEffect(()=>{const D=l.current;D&&ih(D,r,k,A,m)},[r,k,A,m,_]),I.jsxs("div",{className:"graph-explorer",onKeyDown:D=>{D.key==="Escape"&&L()},children:[I.jsxs("div",{className:"graph-explorer-bar",children:[I.jsxs("form",{className:"graph-search",role:"search","aria-label":j("graph.searchLabel"),onSubmit:D=>{D.preventDefault(),S[0]&&C(S[0].id)},children:[I.jsxs("label",{className:"filter-control",children:[I.jsx("span",{children:j("graph.search")}),I.jsx("input",{ref:o,type:"search",maxLength:a,dir:"auto",value:b,onChange:D=>T(D.target.value),placeholder:j("graph.searchPlaceholder"),"aria-controls":b.trim()?"graph-search-results":void 0,"aria-describedby":"graph-access-help"})]}),I.jsx("span",{className:"visually-hidden",role:"status",children:b.trim()&&(S.length?j("graph.matchingNodes",S.length):j("graph.noMatchingNodes"))}),b.trim()&&I.jsx("ul",{id:"graph-search-results",className:"graph-search-results",children:S.length?S.map(D=>I.jsx("li",{children:I.jsxs("button",{type:"button",onClick:()=>C(D.id),title:D.term.value,children:[I.jsx("span",{className:`graph-swatch graph-swatch-${D.shape}`,style:{background:D.color},"aria-hidden":"true"}),I.jsxs("span",{className:"graph-search-label",children:[I.jsx("bdi",{children:D.label}),D.term.language&&` @${D.term.language}`]}),!r.hasNode(D.id)&&I.jsx("span",{className:"graph-search-hidden",children:j("graph.hidden")})]})},D.id)):I.jsx("li",{className:"graph-search-empty",children:j("graph.noMatchingNodes")})})]}),I.jsx("button",{type:"button",className:"graph-button",onClick:e,children:j("graph.reset")})]}),I.jsxs("p",{className:"view-help",role:"status",children:[j("graph.showing",r.order,r.size)," ",j("graph.help"),f&&` ${j("graph.computing")}`,x&&` ${x}`]}),I.jsx("p",{className:"visually-hidden",id:"graph-access-help",children:j("graph.accessHelp")}),I.jsx("ul",{className:"graph-legend","aria-label":j("graph.legendLabel"),children:t.legend.map(D=>{const G=D.key.startsWith("type:")?D.label:j(`graph.legend.${D.key}`);return I.jsx("li",{children:I.jsxs("button",{type:"button","aria-pressed":m===D.key,title:D.title??j("graph.highlight",G.toLocaleLowerCase(document.documentElement.lang||void 0)),onClick:()=>{g(null),y(""),p(N=>N===D.key?null:D.key)},children:[I.jsx("span",{className:`graph-swatch graph-swatch-${D.shape}`,style:{background:D.color},"aria-hidden":"true"}),I.jsx("bdi",{children:G}),I.jsx("span",{className:"graph-legend-count",children:va(D.count)})]})},D.key)})}),I.jsxs("div",{className:"graph-workspace",children:[I.jsx("div",{className:"graph-frame",dir:"ltr",ref:i,role:"img",tabIndex:0,"aria-label":j("graph.canvasLabel",r.order,r.size),"aria-describedby":"graph-access-help","aria-busy":f}),I.jsx(Jd,{headingRef:s,graph:r,index:t,node:k?t.nodes.get(k):null,edge:A,layingOut:f,onJumpTo:C,onInspectEdge:D=>{var G;P("edge",D),(G=s.current)==null||G.focus()},onExpand:R,onCenter:F,onClear:()=>{var D;L(),(D=o.current)==null||D.focus()}})]}),d&&I.jsx("p",{className:"diagnostics",role:"alert",children:d})]})}function ih(r,n,t,e,a){const i=t?new Set([t,...n.neighbors(t)]):e?new Set(n.extremities(e)):null,o=[],s=[],l=[];n.forEachNode((v,{styleKey:g})=>{(i?i.has(v):a&&g===a)?v!==t&&o.push(v):(i||a?s:l).push(v)});const u={isDimmed:!1,isSelected:!1,isInNeighborhood:!1,isFocused:!1},d={...u,isSelected:!0,isInNeighborhood:!!i};r.setNodesState(s,{...u,isDimmed:!0}),r.setNodesState(l,u),r.setNodesState(o,d),t&&r.setNodeState(t,{...d,isFocused:!0});const h=[],f=[],c=[];n.forEachEdge((v,g,m,p,b,T)=>{(e?v===e:t?m===t||p===t:a&&(b.styleKey===a||T.styleKey===a))?h.push(v):(i||a?f:c).push(v)}),r.setEdgesState(h,{isDimmed:!1,isSelected:!0,isIncident:!!i}),r.setEdgesState(f,{isDimmed:!0,isSelected:!1,isIncident:!1}),r.setEdgesState(c,{isDimmed:!1,isSelected:!1,isIncident:!1})}export{sh as default};
