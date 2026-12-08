(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.hM(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.dh(b)
return new s(c,this)}:function(){if(s===null)s=A.dh(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.dh(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
dp(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dl(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.dm==null){A.hB()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.c(A.dU("Return interceptor for "+A.m(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.cu
if(o==null)o=$.cu=A.cJ(n)
p=q[o]}if(p!=null)return p
p=A.hG(a)
if(p!=null)return p
if(typeof a=="function")return B.D
s=Object.getPrototypeOf(a)
if(s==null)return B.t
if(s===Object.prototype)return B.t
if(typeof q=="function"){o=$.cu
if(o==null)o=$.cu=A.cJ(n)
Object.defineProperty(q,o,{value:B.l,enumerable:false,writable:true,configurable:true})
return B.l}return B.l},
bo(a,b){if(a<0)throw A.c(A.c2("Length must be a non-negative integer: "+a))
return A.f(new Array(a),b.i("i<0>"))},
f2(a,b){var s=t.U
return J.eM(s.a(a),s.a(b))},
dE(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
f3(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.dE(r))break;++b}return b},
f4(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.b(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.dE(q))break}return b},
ad(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.al.prototype
return J.aB.prototype}if(typeof a=="string")return J.V.prototype
if(a==null)return J.aA.prototype
if(typeof a=="boolean")return J.bp.prototype
if(Array.isArray(a))return J.i.prototype
if(typeof a!="object"){if(typeof a=="function")return J.W.prototype
if(typeof a=="symbol")return J.aF.prototype
if(typeof a=="bigint")return J.aD.prototype
return a}if(a instanceof A.k)return a
return J.dl(a)},
dk(a){if(typeof a=="string")return J.V.prototype
if(a==null)return a
if(Array.isArray(a))return J.i.prototype
if(typeof a!="object"){if(typeof a=="function")return J.W.prototype
if(typeof a=="symbol")return J.aF.prototype
if(typeof a=="bigint")return J.aD.prototype
return a}if(a instanceof A.k)return a
return J.dl(a)},
b9(a){if(a==null)return a
if(Array.isArray(a))return J.i.prototype
if(typeof a!="object"){if(typeof a=="function")return J.W.prototype
if(typeof a=="symbol")return J.aF.prototype
if(typeof a=="bigint")return J.aD.prototype
return a}if(a instanceof A.k)return a
return J.dl(a)},
el(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.al.prototype
return J.aB.prototype}if(a==null)return a
if(!(a instanceof A.k))return J.a0.prototype
return a},
hv(a){if(typeof a=="number")return J.am.prototype
if(typeof a=="string")return J.V.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.a0.prototype
return a},
hw(a){if(typeof a=="string")return J.V.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.a0.prototype
return a},
ah(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ad(a).G(a,b)},
a4(a){if(typeof a=="number")return-a
return J.el(a).aH(a)},
ba(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.hE(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.dk(a).A(a,b)},
cT(a,b,c){return J.b9(a).t(a,b,c)},
eK(a){if(typeof a==="number")return Math.abs(a)
return J.el(a).b3(a)},
eL(a,b){return J.hw(a).aw(a,b)},
eM(a,b){return J.hv(a).J(a,b)},
du(a,b){return J.b9(a).E(a,b)},
dv(a){return J.b9(a).gB(a)},
N(a){return J.ad(a).gl(a)},
eN(a){return J.b9(a).gaB(a)},
dw(a){return J.b9(a).gv(a)},
T(a){return J.dk(a).gk(a)},
eO(a){return J.ad(a).gp(a)},
eP(a,b){return J.b9(a).W(a,b)},
bb(a){return J.ad(a).h(a)},
bm:function bm(){},
bp:function bp(){},
aA:function aA(){},
aE:function aE(){},
X:function X(){},
bF:function bF(){},
a0:function a0(){},
W:function W(){},
aD:function aD(){},
aF:function aF(){},
i:function i(a){this.$ti=a},
bn:function bn(){},
c4:function c4(a){this.$ti=a},
ai:function ai(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
am:function am(){},
al:function al(){},
aB:function aB(){},
V:function V(){}},A={d_:function d_(){},
dH(a){return new A.bs("Field '"+a+"' has been assigned during initialization.")},
a_(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
d6(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dn(a){var s,r
for(s=$.C.length,r=0;r<s;++r)if(a===$.C[r])return!0
return!1},
fk(a,b,c,d){A.d4(b,"start")
return new A.aU(a,b,c,d.i("aU<0>"))},
dD(){return new A.bK("No element")},
bs:function bs(a){this.a=a},
cn:function cn(){},
az:function az(){},
y:function y(){},
aU:function aU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
J:function J(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a7:function a7(a,b,c){this.a=a
this.b=b
this.$ti=c},
x:function x(){},
eY(){throw A.c(A.d8("Cannot modify constant Set"))},
et(a){var s=A.es(a)
if(s!=null)return s
return"minified:"+a},
hE(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.p.b(a)},
m(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bb(a)
return s},
aP(a){var s,r=$.dN
if(r==null)r=$.dN=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
fa(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.b(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
bG(a){var s,r,q,p
if(a instanceof A.k)return A.B(A.av(a),null)
s=J.ad(a)
if(s===B.C||s===B.E||t.o.b(a)){r=B.m(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.B(A.av(a),null)},
dO(a){var s,r,q
if(a==null||typeof a=="number"||A.df(a))return J.bb(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.U)return a.h(0)
if(a instanceof A.a1)return a.av(!0)
s=$.eJ()
for(r=0;r<1;++r){q=s[r].be(a)
if(q!=null)return q}return"Instance of '"+A.bG(a)+"'"},
f8(){return Date.now()},
f9(){var s,r
if($.cg!==0)return
$.cg=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.cg=1e6
$.ch=new A.cf(r)},
dM(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
fc(a){var s,r,q,p=A.f([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.M)(a),++r){q=a[r]
if(!A.cG(q))throw A.c(A.b7(q))
if(q<=65535)B.a.j(p,q)
else if(q<=1114111){B.a.j(p,55296+(B.b.a5(q-65536,10)&1023))
B.a.j(p,56320+(q&1023))}else throw A.c(A.b7(q))}return A.dM(p)},
fb(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.cG(q))throw A.c(A.b7(q))
if(q<0)throw A.c(A.b7(q))
if(q>65535)return A.fc(a)}return A.dM(a)},
v(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.a5(s,10)|55296)>>>0,s&1023|56320)}throw A.c(A.bH(a,0,1114111,null,null))},
a3(a){throw A.c(A.b7(a))},
b(a,b){if(a==null)J.T(a)
throw A.c(A.dj(a,b))},
dj(a,b){var s,r="index"
if(!A.cG(b))return new A.O(!0,b,r,null)
s=J.T(a)
if(b<0||b>=s)return A.cW(b,s,a,r)
return new A.ap(null,null,!0,b,r,"Value not in range")},
b7(a){return new A.O(!0,a,null,null)},
c(a){return A.t(a,new Error())},
t(a,b){var s
if(a==null)a=new A.aV()
b.dartException=a
s=A.hO
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
hO(){return J.bb(this.dartException)},
cQ(a,b){throw A.t(a,b==null?new Error():b)},
w(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.cQ(A.fR(a,b,c),s)},
fR(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.aW("'"+s+"': Cannot "+o+" "+l+k+n)},
M(a){throw A.c(A.ax(a))},
S(a){var s,r,q,p,o,n
a=A.eq(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.cp(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
cq(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
dT(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
d0(a,b){var s=b==null,r=s?null:b.method
return new A.bq(a,r,s?null:b.receiver)},
cR(a){if(a==null)return new A.cb(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.af(a,a.dartException)
return A.hl(a)},
af(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
hl(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.a5(r,16)&8191)===10)switch(q){case 438:return A.af(a,A.d0(A.m(s)+" (Error "+q+")",null))
case 445:case 5007:A.m(s)
return A.af(a,new A.aO())}}if(a instanceof TypeError){p=$.ev()
o=$.ew()
n=$.ex()
m=$.ey()
l=$.eB()
k=$.eC()
j=$.eA()
$.ez()
i=$.eE()
h=$.eD()
g=p.C(s)
if(g!=null)return A.af(a,A.d0(A.F(s),g))
else{g=o.C(s)
if(g!=null){g.method="call"
return A.af(a,A.d0(A.F(s),g))}else if(n.C(s)!=null||m.C(s)!=null||l.C(s)!=null||k.C(s)!=null||j.C(s)!=null||m.C(s)!=null||i.C(s)!=null||h.C(s)!=null){A.F(s)
return A.af(a,new A.aO())}}return A.af(a,new A.bP(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.aT()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.af(a,new A.O(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.aT()
return a},
dq(a){if(a==null)return J.N(a)
if(typeof a=="object")return A.aP(a)
return J.N(a)},
hm(a){if(typeof a=="number")return B.i.gl(a)
if(a instanceof A.c0)return A.aP(a)
if(a instanceof A.a1)return a.gl(a)
return A.dq(a)},
ht(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.t(0,a[s],a[r])}return b},
hu(a,b){var s,r=a.length
for(s=0;s<r;++s)b.j(0,a[s])
return b},
h1(a,b,c,d,e,f){t.Z.a(a)
switch(A.E(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.c(new A.cs("Unsupported number of arguments for wrapped closure"))},
hn(a,b){var s=a.$identity
if(!!s)return s
s=A.ho(a,b)
a.$identity=s
return s},
ho(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.h1)},
eX(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.bL().constructor.prototype):Object.create(new A.aj(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.dB(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.eT(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.dB(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
eT(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.c("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.eR)}throw A.c("Error in functionType of tearoff")},
eU(a,b,c,d){var s=A.dA
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
dB(a,b,c,d){if(c)return A.eW(a,b,d)
return A.eU(b.length,d,a,b)},
eV(a,b,c,d){var s=A.dA,r=A.eS
switch(b?-1:a){case 0:throw A.c(new A.bI("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
eW(a,b,c){var s,r
if($.dy==null)$.dy=A.dx("interceptor")
if($.dz==null)$.dz=A.dx("receiver")
s=b.length
r=A.eV(s,c,a,b)
return r},
dh(a){return A.eX(a)},
eR(a,b){return A.b6(v.typeUniverse,A.av(a.a),b)},
dA(a){return a.a},
eS(a){return a.b},
dx(a){var s,r,q,p=new A.aj("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.c(A.c2("Field name "+a+" not found."))},
cJ(a){return v.getIsolateTag(a)},
hG(a){var s,r,q,p,o,n=A.F($.em.$1(a)),m=$.cI[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.cN[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.e8($.eh.$2(a,n))
if(q!=null){m=$.cI[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.cN[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.cP(s)
$.cI[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.cN[n]=s
return s}if(p==="-"){o=A.cP(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.eo(a,s)
if(p==="*")throw A.c(A.dU(n))
if(v.leafTags[n]===true){o=A.cP(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.eo(a,s)},
eo(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.dp(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
cP(a){return J.dp(a,!1,null,!!a.$iA)},
hI(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.cP(s)
else return J.dp(s,c,null,null)},
hB(){if(!0===$.dm)return
$.dm=!0
A.hC()},
hC(){var s,r,q,p,o,n,m,l
$.cI=Object.create(null)
$.cN=Object.create(null)
A.hA()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.ep.$1(o)
if(n!=null){m=A.hI(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
hA(){var s,r,q,p,o,n,m=B.w()
m=A.au(B.x,A.au(B.y,A.au(B.n,A.au(B.n,A.au(B.z,A.au(B.A,A.au(B.B(B.m),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.em=new A.cK(p)
$.eh=new A.cL(o)
$.ep=new A.cM(n)},
au(a,b){return a(b)||b},
hq(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
dF(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.c(A.bk("Illegal RegExp pattern ("+String(o)+")",a))},
ej(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
eq(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
er(a,b,c){var s
if(typeof b=="string")return A.hL(a,b,c)
if(b instanceof A.aC){s=b.gar()
s.lastIndex=0
return a.replace(s,A.ej(c))}return A.hK(a,b,c)},
hK(a,b,c){var s,r,q,p
for(s=J.eL(b,a),s=s.gv(s),r=0,q="";s.n();){p=s.gq()
q=q+a.substring(r,p.gai())+c
r=p.ga7()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
hL(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.eq(b),"g"),A.ej(c))},
b0:function b0(a,b){this.a=a
this.b=b},
bW:function bW(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ay:function ay(){},
ak:function ak(a,b){this.a=a
this.$ti=b},
cf:function cf(a){this.a=a},
aQ:function aQ(){},
cp:function cp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aO:function aO(){},
bq:function bq(a,b,c){this.a=a
this.b=b
this.c=c},
bP:function bP(a){this.a=a},
cb:function cb(a){this.a=a},
U:function U(){},
be:function be(){},
bf:function bf(){},
bN:function bN(){},
bL:function bL(){},
aj:function aj(a,b){this.a=a
this.b=b},
bI:function bI(a){this.a=a},
Q:function Q(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
c8:function c8(a,b){this.a=a
this.b=b
this.c=null},
a6:function a6(a,b){this.a=a
this.$ti=b},
bt:function bt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aG:function aG(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cK:function cK(a){this.a=a},
cL:function cL(a){this.a=a},
cM:function cM(a){this.a=a},
a1:function a1(){},
as:function as(){},
aC:function aC(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
bY:function bY(a){this.b=a},
bQ:function bQ(a,b,c){this.a=a
this.b=b
this.c=c},
cr:function cr(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bM:function bM(a,b){this.a=a
this.c=b},
bZ:function bZ(a,b,c){this.a=a
this.b=b
this.c=c},
cA:function cA(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fS(a){return a},
an:function an(){},
aM:function aM(){},
bw:function bw(){},
ao:function ao(){},
aK:function aK(){},
aL:function aL(){},
bx:function bx(){},
by:function by(){},
bz:function bz(){},
bA:function bA(){},
bB:function bB(){},
bC:function bC(){},
bD:function bD(){},
aN:function aN(){},
bE:function bE(){},
aX:function aX(){},
aY:function aY(){},
aZ:function aZ(){},
b_:function b_(){},
d5(a,b){var s=b.c
return s==null?b.c=A.b4(a,"dC",[b.x]):s},
dQ(a){var s=a.w
if(s===6||s===7)return A.dQ(a.x)
return s===11||s===12},
fh(a){return a.as},
b8(a){return A.cC(v.typeUniverse,a,!1)},
ab(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.ab(a1,s,a3,a4)
if(r===s)return a2
return A.e0(a1,r,!0)
case 7:s=a2.x
r=A.ab(a1,s,a3,a4)
if(r===s)return a2
return A.e_(a1,r,!0)
case 8:q=a2.y
p=A.at(a1,q,a3,a4)
if(p===q)return a2
return A.b4(a1,a2.x,p)
case 9:o=a2.x
n=A.ab(a1,o,a3,a4)
m=a2.y
l=A.at(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.db(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.at(a1,j,a3,a4)
if(i===j)return a2
return A.e1(a1,k,i)
case 11:h=a2.x
g=A.ab(a1,h,a3,a4)
f=a2.y
e=A.hi(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.dZ(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.at(a1,d,a3,a4)
o=a2.x
n=A.ab(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.dc(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.c(A.bd("Attempted to substitute unexpected RTI kind "+a0))}},
at(a,b,c,d){var s,r,q,p,o=b.length,n=A.cD(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.ab(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
hj(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.cD(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.ab(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
hi(a,b,c,d){var s,r=b.a,q=A.at(a,r,c,d),p=b.b,o=A.at(a,p,c,d),n=b.c,m=A.hj(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.bT()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
ei(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.hy(s)
return a.$S()}return null},
hD(a,b){var s
if(A.dQ(b))if(a instanceof A.U){s=A.ei(a)
if(s!=null)return s}return A.av(a)},
av(a){if(a instanceof A.k)return A.H(a)
if(Array.isArray(a))return A.aa(a)
return A.de(J.ad(a))},
aa(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
H(a){var s=a.$ti
return s!=null?s:A.de(a)},
de(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.h_(a,s)},
h_(a,b){var s=a instanceof A.U?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.fF(v.typeUniverse,s.name)
b.$ccache=r
return r},
hy(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.cC(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
hx(a){return A.ac(A.H(a))},
dg(a){var s
if(a instanceof A.a1)return A.hr(a.$r,a.ap())
s=a instanceof A.U?A.ei(a):null
if(s!=null)return s
if(t.k.b(a))return J.eO(a).a
if(Array.isArray(a))return A.aa(a)
return A.av(a)},
ac(a){var s=a.r
return s==null?a.r=new A.c0(a):s},
hr(a,b){var s,r,q=b,p=q.length
if(p===0)return t.F
if(0>=p)return A.b(q,0)
s=A.b6(v.typeUniverse,A.dg(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.b(q,r)
s=A.e3(v.typeUniverse,s,A.dg(q[r]))}return A.b6(v.typeUniverse,s,a)},
I(a){return A.ac(A.cC(v.typeUniverse,a,!1))},
fZ(a){var s=this
s.b=A.hh(s)
return s.b(a)},
hh(a){var s,r,q,p,o
if(a===t.K)return A.h7
if(A.ae(a))return A.hb
s=a.w
if(s===6)return A.fW
if(s===1)return A.ed
if(s===7)return A.h2
r=A.hg(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.ae)){a.f="$i"+q
if(q==="e")return A.h5
if(a===t.m)return A.h4
return A.ha}}else if(s===10){p=A.hq(a.x,a.y)
o=p==null?A.ed:p
return o==null?A.dd(o):o}return A.fU},
hg(a){if(a.w===8){if(a===t.S)return A.cG
if(a===t.i||a===t.H)return A.h6
if(a===t.N)return A.h9
if(a===t.y)return A.df}return null},
fY(a){var s=this,r=A.fT
if(A.ae(s))r=A.fN
else if(s===t.K)r=A.dd
else if(A.aw(s)){r=A.fV
if(s===t.D)r=A.fL
else if(s===t.A)r=A.e8
else if(s===t.h)r=A.fI
else if(s===t.n)r=A.e7
else if(s===t.I)r=A.fK
else if(s===t.z)r=A.fM}else if(s===t.S)r=A.E
else if(s===t.N)r=A.F
else if(s===t.y)r=A.fH
else if(s===t.H)r=A.e6
else if(s===t.i)r=A.fJ
else if(s===t.m)r=A.cE
s.a=r
return s.a(a)},
fU(a){var s=this
if(a==null)return A.aw(s)
return A.hF(v.typeUniverse,A.hD(a,s),s)},
fW(a){if(a==null)return!0
return this.x.b(a)},
ha(a){var s,r=this
if(a==null)return A.aw(r)
s=r.f
if(a instanceof A.k)return!!a[s]
return!!J.ad(a)[s]},
h5(a){var s,r=this
if(a==null)return A.aw(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.k)return!!a[s]
return!!J.ad(a)[s]},
h4(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.k)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ec(a){if(typeof a=="object"){if(a instanceof A.k)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
fT(a){var s=this
if(a==null){if(A.aw(s))return a}else if(s.b(a))return a
throw A.t(A.e9(a,s),new Error())},
fV(a){var s=this
if(a==null||s.b(a))return a
throw A.t(A.e9(a,s),new Error())},
e9(a,b){return new A.b2("TypeError: "+A.dV(a,A.B(b,null)))},
dV(a,b){return A.bj(a)+": type '"+A.B(A.dg(a),null)+"' is not a subtype of type '"+b+"'"},
D(a,b){return new A.b2("TypeError: "+A.dV(a,b))},
h2(a){var s=this
return s.x.b(a)||A.d5(v.typeUniverse,s).b(a)},
h7(a){return a!=null},
dd(a){if(a!=null)return a
throw A.t(A.D(a,"Object"),new Error())},
hb(a){return!0},
fN(a){return a},
ed(a){return!1},
df(a){return!0===a||!1===a},
fH(a){if(!0===a)return!0
if(!1===a)return!1
throw A.t(A.D(a,"bool"),new Error())},
fI(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.t(A.D(a,"bool?"),new Error())},
fJ(a){if(typeof a=="number")return a
throw A.t(A.D(a,"double"),new Error())},
fK(a){if(typeof a=="number")return a
if(a==null)return a
throw A.t(A.D(a,"double?"),new Error())},
cG(a){return typeof a=="number"&&Math.floor(a)===a},
E(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.t(A.D(a,"int"),new Error())},
fL(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.t(A.D(a,"int?"),new Error())},
h6(a){return typeof a=="number"},
e6(a){if(typeof a=="number")return a
throw A.t(A.D(a,"num"),new Error())},
e7(a){if(typeof a=="number")return a
if(a==null)return a
throw A.t(A.D(a,"num?"),new Error())},
h9(a){return typeof a=="string"},
F(a){if(typeof a=="string")return a
throw A.t(A.D(a,"String"),new Error())},
e8(a){if(typeof a=="string")return a
if(a==null)return a
throw A.t(A.D(a,"String?"),new Error())},
cE(a){if(A.ec(a))return a
throw A.t(A.D(a,"JSObject"),new Error())},
fM(a){if(a==null)return a
if(A.ec(a))return a
throw A.t(A.D(a,"JSObject?"),new Error())},
ee(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.B(a[q],b)
return s},
hf(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.ee(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.B(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ea(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.j(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.b(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.B(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.B(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.B(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.B(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.B(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
B(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.B(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.B(a.x,b)+">"
if(l===8){p=A.hk(a.x)
o=a.y
return o.length>0?p+("<"+A.ee(o,b)+">"):p}if(l===10)return A.hf(a,b)
if(l===11)return A.ea(a,b,null)
if(l===12)return A.ea(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.b(b,n)
return b[n]}return"?"},
hk(a){var s=A.es(a)
if(s!=null)return s
return"minified:"+a},
fG(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
fF(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.cC(a,b,!1)
else if(typeof m=="number"){s=m
r=A.b5(a,5,"#")
q=A.cD(s)
for(p=0;p<s;++p)q[p]=r
o=A.b4(a,b,q)
n[b]=o
return o}else return m},
fE(a,b){return A.e4(a.tR,b)},
fD(a,b){return A.e4(a.eT,b)},
cC(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.e2(a,null,b,!1)
r.set(b,s)
return s},
b6(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.e2(a,b,c,!0)
q.set(c,r)
return r},
e3(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.db(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
e2(a,b,c,d){return A.fw(A.fq(a,b,c,d))},
a2(a,b){b.a=A.fY
b.b=A.fZ
return b},
b5(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.G(null,null)
s.w=b
s.as=c
r=A.a2(a,s)
a.eC.set(c,r)
return r},
e0(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.fB(a,b,r,c)
a.eC.set(r,s)
return s},
fB(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.ae(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.aw(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.G(null,null)
q.w=6
q.x=b
q.as=c
return A.a2(a,q)},
e_(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.fz(a,b,r,c)
a.eC.set(r,s)
return s},
fz(a,b,c,d){var s,r
if(d){s=b.w
if(A.ae(b)||b===t.K)return b
else if(s===1)return A.b4(a,"dC",[b])
else if(b===t.P||b===t.T)return t.c}r=new A.G(null,null)
r.w=7
r.x=b
r.as=c
return A.a2(a,r)},
fC(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.G(null,null)
s.w=13
s.x=b
s.as=q
r=A.a2(a,s)
a.eC.set(q,r)
return r},
b3(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
fy(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
b4(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.b3(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.G(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.a2(a,r)
a.eC.set(p,q)
return q},
db(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.b3(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.G(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.a2(a,o)
a.eC.set(q,n)
return n},
e1(a,b,c){var s,r,q="+"+(b+"("+A.b3(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.G(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.a2(a,s)
a.eC.set(q,r)
return r},
dZ(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.b3(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.b3(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.fy(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.G(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.a2(a,p)
a.eC.set(r,o)
return o},
dc(a,b,c,d){var s,r=b.as+("<"+A.b3(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.fA(a,b,c,r,d)
a.eC.set(r,s)
return s},
fA(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.cD(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.ab(a,b,r,0)
m=A.at(a,c,r,0)
return A.dc(a,n,m,c!==m)}}l=new A.G(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.a2(a,l)},
fq(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
fw(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.fs(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.dX(a,r,l,k,!1)
else if(q===46)r=A.dX(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.a9(a.u,a.e,k.pop()))
break
case 94:k.push(A.fC(a.u,k.pop()))
break
case 35:k.push(A.b5(a.u,5,"#"))
break
case 64:k.push(A.b5(a.u,2,"@"))
break
case 126:k.push(A.b5(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.fu(a,k)
break
case 38:A.ft(a,k)
break
case 63:p=a.u
k.push(A.e0(p,A.a9(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.e_(p,A.a9(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.fr(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.dY(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.fx(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.a9(a.u,a.e,m)},
fs(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
dX(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.fG(s,o.x)[p]
if(n==null)A.cQ('No "'+p+'" in "'+A.fh(o)+'"')
d.push(A.b6(s,o,n))}else d.push(p)
return m},
fu(a,b){var s,r=a.u,q=A.dW(a,b),p=b.pop()
if(typeof p=="string")b.push(A.b4(r,p,q))
else{s=A.a9(r,a.e,p)
switch(s.w){case 11:b.push(A.dc(r,s,q,a.n))
break
default:b.push(A.db(r,s,q))
break}}},
fr(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.dW(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.a9(p,a.e,o)
q=new A.bT()
q.a=s
q.b=n
q.c=m
b.push(A.dZ(p,r,q))
return
case-4:b.push(A.e1(p,b.pop(),s))
return
default:throw A.c(A.bd("Unexpected state under `()`: "+A.m(o)))}},
ft(a,b){var s=b.pop()
if(0===s){b.push(A.b5(a.u,1,"0&"))
return}if(1===s){b.push(A.b5(a.u,4,"1&"))
return}throw A.c(A.bd("Unexpected extended operation "+A.m(s)))},
dW(a,b){var s=b.splice(a.p)
A.dY(a.u,a.e,s)
a.p=b.pop()
return s},
a9(a,b,c){if(typeof c=="string")return A.b4(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fv(a,b,c)}else return c},
dY(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.a9(a,b,c[s])},
fx(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.a9(a,b,c[s])},
fv(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.c(A.bd("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.c(A.bd("Bad index "+c+" for "+b.h(0)))},
hF(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.r(a,b,null,c,null)
r.set(c,s)}return s},
r(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.ae(d))return!0
s=b.w
if(s===4)return!0
if(A.ae(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.r(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.r(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.r(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.r(a,b.x,c,d,e))return!1
return A.r(a,A.d5(a,b),c,d,e)}if(s===6)return A.r(a,p,c,d,e)&&A.r(a,b.x,c,d,e)
if(q===7){if(A.r(a,b,c,d.x,e))return!0
return A.r(a,b,c,A.d5(a,d),e)}if(q===6)return A.r(a,b,c,p,e)||A.r(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t._)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.r(a,j,c,i,e)||!A.r(a,i,e,j,c))return!1}return A.eb(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.eb(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.h3(a,b,c,d,e)}if(o&&q===10)return A.h8(a,b,c,d,e)
return!1},
eb(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.r(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.r(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.r(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.r(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.r(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
h3(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.b6(a,b,r[o])
return A.e5(a,p,null,c,d.y,e)}return A.e5(a,b.y,null,c,d.y,e)},
e5(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.r(a,b[s],d,e[s],f))return!1
return!0},
h8(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.r(a,r[s],c,q[s],e))return!1
return!0},
aw(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.ae(a))if(s!==6)r=s===7&&A.aw(a.x)
return r},
ae(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
e4(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
cD(a){return a>0?new Array(a):v.typeUniverse.sEA},
G:function G(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bT:function bT(){this.c=this.b=this.a=null},
c0:function c0(a){this.a=a},
bS:function bS(){},
b2:function b2(a){this.a=a},
dI(a,b,c){return b.i("@<0>").Z(c).i("d1<1,2>").a(A.ht(a,new A.Q(b.i("@<0>").Z(c).i("Q<1,2>"))))},
c9(a,b){return new A.Q(a.i("@<0>").Z(b).i("Q<1,2>"))},
d2(a){return new A.a8(a.i("a8<0>"))},
f5(a,b){return b.i("dJ<0>").a(A.hu(a,new A.a8(b.i("a8<0>"))))},
da(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
dL(a){var s,r
if(A.dn(a))return"{...}"
s=new A.aq("")
try{r={}
B.a.j($.C,a)
s.a+="{"
r.a=!0
a.N(0,new A.ca(r,s))
s.a+="}"}finally{if(0>=$.C.length)return A.b($.C,-1)
$.C.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
a8:function a8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bX:function bX(a){this.a=a
this.c=this.b=null},
ar:function ar(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
j:function j(){},
u:function u(){},
ca:function ca(a,b){this.a=a
this.b=b},
Z:function Z(){},
b1:function b1(){},
he(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.cR(r)
q=A.bk(String(s),null)
throw A.c(q)}q=A.cF(p)
return q},
cF(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bU(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.cF(a[s])
return a},
dG(a,b,c){return new A.aH(a,b)},
fQ(a){return a.bj()},
fo(a,b){return new A.cv(a,[],A.hp())},
fp(a,b,c){var s,r=new A.aq(""),q=A.fo(r,b)
q.V(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
bU:function bU(a,b){this.a=a
this.b=b
this.c=null},
bV:function bV(a){this.a=a},
bg:function bg(){},
bi:function bi(){},
aH:function aH(a,b){this.a=a
this.b=b},
br:function br(a,b){this.a=a
this.b=b},
c5:function c5(){},
c7:function c7(a){this.b=a},
c6:function c6(a){this.a=a},
cw:function cw(){},
cx:function cx(a,b){this.a=a
this.b=b},
cv:function cv(a,b,c){this.c=a
this.a=b
this.b=c},
en(a){var s=A.fa(a,null)
if(s!=null)return s
throw A.c(A.bk(a,null))},
dK(a,b,c){var s,r,q
if(a>4294967295)A.cQ(A.bH(a,0,4294967295,"length",null))
s=A.f(new Array(a),c.i("i<0>"))
s.$flags=1
r=s
if(a!==0&&b!=null)for(s=r.length,q=0;q<s;++q)r[q]=b
return r},
aI(a,b,c){var s,r,q=A.f([],c.i("i<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.M)(a),++r)B.a.j(q,c.a(a[r]))
q.$flags=1
return q},
bu(a,b){var s,r
if(Array.isArray(a))return A.f(a.slice(0),b.i("i<0>"))
s=A.f([],b.i("i<0>"))
for(r=J.dw(a);r.n();)B.a.j(s,r.gq())
return s},
d3(a,b){var s=A.aI(a,!1,b)
s.$flags=3
return s},
fj(a){var s
A.d4(0,"start")
s=A.bu(a,t.S)
return A.fb(s)},
fg(a){return new A.aC(a,A.dF(a,!1,!0,!1,!1,""))},
dS(a,b,c){var s=J.dw(b)
if(!s.n())return a
if(c.length===0){do a+=A.m(s.gq())
while(s.n())}else{a+=A.m(s.gq())
while(s.n())a=a+c+A.m(s.gq())}return a},
eZ(a,b,c){var s,r
for(s=0;s<4;++s){r=a[s]
if(r.b===b)return r}throw A.c(A.eQ(b,"name","No enum value with that name"))},
bj(a){if(typeof a=="number"||A.df(a)||a==null)return J.bb(a)
if(typeof a=="string")return JSON.stringify(a)
return A.dO(a)},
bd(a){return new A.bc(a)},
c2(a){return new A.O(!1,null,null,a)},
eQ(a,b,c){return new A.O(!0,a,b,c)},
dP(a){var s=null
return new A.ap(s,s,!1,s,s,a)},
bH(a,b,c,d,e){return new A.ap(b,c,!0,a,d,"Invalid value")},
fe(a,b,c){if(0>a||a>c)throw A.c(A.bH(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.c(A.bH(b,a,c,"end",null))
return b}return c},
d4(a,b){if(a<0)throw A.c(A.bH(a,0,null,b,null))
return a},
cW(a,b,c,d){return new A.bl(b,!0,a,d,"Index out of range")},
d8(a){return new A.aW(a)},
dU(a){return new A.bO(a)},
ax(a){return new A.bh(a)},
bk(a,b){return new A.c3(a,b)},
f1(a,b,c){var s,r
if(A.dn(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.a.j($.C,a)
try{A.hc(a,s)}finally{if(0>=$.C.length)return A.b($.C,-1)
$.C.pop()}r=A.dS(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
cZ(a,b,c){var s,r
if(A.dn(a))return b+"..."+c
s=new A.aq(b)
B.a.j($.C,a)
try{r=s
r.a=A.dS(r.a,a,", ")}finally{if(0>=$.C.length)return A.b($.C,-1)
$.C.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
hc(a,b){var s,r,q,p,o,n,m,l=a.gv(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.n())return
s=A.m(l.gq())
B.a.j(b,s)
k+=s.length+2;++j}if(!l.n()){if(j<=5)return
if(0>=b.length)return A.b(b,-1)
r=b.pop()
if(0>=b.length)return A.b(b,-1)
q=b.pop()}else{p=l.gq();++j
if(!l.n()){if(j<=4){B.a.j(b,A.m(p))
return}r=A.m(p)
if(0>=b.length)return A.b(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gq();++j
for(;l.n();p=o,o=n){n=l.gq();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.b(b,-1)
k-=b.pop().length+2;--j}B.a.j(b,"...")
return}}q=A.m(p)
r=A.m(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.j(b,m)
B.a.j(b,q)
B.a.j(b,r)},
f6(a,b,c,d){var s
if(B.h===c){s=B.b.gl(a)
b=J.N(b)
return A.d6(A.a_(A.a_($.cS(),s),b))}if(B.h===d){s=B.b.gl(a)
b=J.N(b)
c=J.N(c)
return A.d6(A.a_(A.a_(A.a_($.cS(),s),b),c))}s=B.b.gl(a)
b=J.N(b)
c=J.N(c)
d=J.N(d)
d=A.d6(A.a_(A.a_(A.a_(A.a_($.cS(),s),b),c),d))
return d},
bR:function bR(){},
n:function n(){},
bc:function bc(a){this.a=a},
aV:function aV(){},
O:function O(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ap:function ap(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bl:function bl(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
aW:function aW(a){this.a=a},
bO:function bO(a){this.a=a},
bK:function bK(a){this.a=a},
bh:function bh(a){this.a=a},
aT:function aT(){},
cs:function cs(a){this.a=a},
c3:function c3(a,b){this.a=a
this.b=b},
d:function d(){},
K:function K(){},
k:function k(){},
co:function co(){this.b=this.a=0},
aq:function aq(a){this.a=a},
fd(a){var s
if(a==null)s=B.o
else{s=new A.cy()
s.aM(a)}return s},
ct:function ct(){},
cy:function cy(){this.b=this.a=0},
dR(){var s,r,q=new Float64Array(524288),p=new Int32Array(524288),o=new Int32Array(524288),n=new Int8Array(524288),m=new Int32Array(524288),l=J.bo(128,t.Q)
for(s=t.w,r=0;r<128;++r)l[r]=A.f([null,null],s)
s=t.S
$.dt()
return new A.cj(new A.cB(q,p,o,n,m),l,A.c9(s,s),new A.co(),A.d2(s),A.f([],t.t))},
Y:function Y(a,b,c){this.a=a
this.b=b
this.c=c},
R:function R(a,b,c){this.d=a
this.a=b
this.b=c},
aR:function aR(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
cB:function cB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
c_:function c_(){},
cj:function cj(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.f=_.e=0
_.r=e
_.w=f},
cm:function cm(a){this.a=a},
cl:function cl(a,b,c){this.a=a
this.b=b
this.c=c},
ck:function ck(){},
p:function p(a,b){this.a=a
this.b=b
this.c=$},
aS:function aS(a,b){this.a=a
this.b=b},
f7(a,b){var s=new Uint8Array(51)
a.N(0,new A.cd(s))
return new A.L(s,b)},
L:function L(a,b){this.a=a
this.b=b},
cd:function cd(a){this.a=a},
ce:function ce(){},
hH(){var s,r=A.dR(),q=A.cE(v.G.self),p=new A.cO(r)
if(typeof p=="function")A.cQ(A.c2("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.fP,p)
s[$.ds()]=p
q.onmessage=s},
cO:function cO(a){this.a=a},
es(a){return v.mangledGlobalNames[a]},
hM(a){throw A.t(A.dH(a),new Error())},
hN(){throw A.t(A.dH(""),new Error())},
fP(a,b,c){t.Z.a(a)
if(A.E(c)>=1)return a.$1(b)
return a.$0()},
hz(a,b){var s,r,q,p,o,n,m,l=null
try{n=A.fX(a,b)
return n}catch(m){s=A.cR(m)
r=t.a.a(B.f.az(b,l))
q=A.dr(A.F(J.ba(r,"fen")))
p=null
try{p=A.dR().aI(q,B.O).a}catch(m){o=q.ac()
p=J.T(o)===0?l:J.dv(o)}n=p
n=n==null?l:n.gu()
return B.f.aA(A.dI(["move",n,"score",0,"depth",0,"nodes",0,"timeMs",0,"error",A.m(s)],t.N,t.X),l)}},
fX(a,b){var s,r,q,p,o=t.a.a(B.f.az(b,null)),n=A.dr(A.F(o.A(0,"fen"))),m=A.f([],t.u)
for(s=t.j.a(o.A(0,"history")),r=s.length,q=0;q<s.length;s.length===r||(0,A.M)(s),++q)m.push(A.dr(A.F(s[q])))
p=a.ah(n,m,A.eZ(B.L,A.F(o.A(0,"level")),t.J).d)
m=p.a
m=m==null?null:m.gu()
return B.f.aA(A.dI(["move",m,"score",p.b,"depth",p.c,"nodes",p.d,"timeMs",p.e],t.N,t.X),null)},
ek(a){var s=A.hs(a)
return a.b===B.d?s:-s},
hs(b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
for(s=b1.a,r=s.length,q=0,p=0,o=0,n=0,m=1;m<=50;++m){if(!(m<r))return A.b(s,m)
switch(s[m]){case 1:++q
break
case 3:++p
break
case 2:++o
break
case 4:++n
break}}l=B.b.b5(40-(q+p+o+n),0,32)*8
for(k=o===0,j=l<160,i=n===0,h=0,g=0,f=0,e=0,d=0,m=1;m<=50;++m){if(!(m<r))return A.b(s,m)
c=s[m]
if(c===1){b=B.b.m(m-1,5)
a=A.di(m)
a0=9-b
d+=a0*(2+B.b.m(l,32))
if(B.u.D(0,m))d+=6
if(B.v.D(0,m))d+=4
if(b===9&&i&&j&&m>=47&&m<=49)d+=10
d+=A.eg(b1,m,B.d)*3
if(a<=4)++h
else ++g
if(a0>=5)d+=A.ef(b1,m,B.d)}else if(c===3){b=B.b.m(m-1,5)
a=A.di(m)
d-=b*(2+B.b.m(l,32))
if(B.u.D(0,m))d-=6
if(B.v.D(0,m))d-=4
if(b===0&&k&&j&&m>=2&&m<=4)d-=10
d-=A.eg(b1,m,B.e)*3
if(a<=4)++f
else ++e
if(b>=5)d-=A.ef(b1,m,B.e)}else{a1=c===2
if(a1||c===4){for(a2=0,a3=0;a3<4;++a3)for(a4=$.ag()[m][a3],a5=a4.length,a6=0;a6<a5;++a6){a7=a4[a6]
if(!(a7>=0&&a7<r))return A.b(s,a7)
if(s[a7]!==0)break;++a2}d+=a1?a2*2:-a2*2}}}if(l<128)d=d-Math.abs(h-g)*3+Math.abs(f-e)*3
a8=(q-p)*100+(o-n)*320+d
a9=q+o
b0=p+n
if(n>=1&&b0===1&&a9<=3&&q<=2)a8=B.b.m(a8,8)
else if(o>=1&&a9===1&&b0<=3&&p<=2)a8=B.b.m(a8,8)
else if(o>0&&n>0&&Math.abs(a9-b0)<=1)a8=B.b.m(a8,2)
return a8},
eg(a,b,c){var s,r,q,p,o,n,m,l,k=c===B.d,j=k?B.k:B.j
for(s=j.length,r=a.a,q=r.length,p=0,o=0;o<s;++o){n=j[o]
m=$.ag()
if(!(b<51))return A.b(m,b)
m=m[b]
if(!(n<4))return A.b(m,n)
l=m[n]
m=l.length
if(m===0)++p
else{if(0>=m)return A.b(l,0)
m=l[0]
if(!(m>=0&&m<q))return A.b(r,m)
m=r[m]
if(k)m=m===1||m===2
else m=m===3||m===4
if(m)++p}}return p},
ef(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a3===B.d,b=c?B.j:B.k,a=a2-1,a0=c?B.b.m(a,5):9-B.b.m(a,5)
a=t.S
s=A.f5([a2],a)
r=b.length
q=a1.a
p=q.length
o=!1
n=0
for(;;){if(!(n<a0&&!o))break
m=A.d2(a)
for(l=s.$ti,k=new A.ar(s,s.r,l.i("ar<1>")),k.c=s.e,l=l.c;k.n();){j=k.d
if(j==null)j=l.a(j)
for(i=0;i<r;++i){h=b[i]
g=$.ag()
if(j>>>0!==j||j>=51)return A.b(g,j)
g=g[j]
if(!(h<4))return A.b(g,h)
f=g[h]
g=f.length
if(g===0)continue
if(0>=g)return A.b(f,0)
e=f[0]
if(!(e>=0&&e<p))return A.b(q,e)
d=q[e]
if(d!==0){if(c)g=d===1||d===2
else g=d===3||d===4
g=!g}else g=!1
if(g)o=!0
m.j(0,e)}}++n
s=m}if(o)return 0
return 30+(8-a0)*15},
d9(a){var s,r,q,p,o,n,m,l
t.x.a(a)
for(s=a.a,r=s.length,q=0,p=0,o=1;o<=50;++o){if(!(o<r))return A.b(s,o)
n=s[o]
if(n===0)continue
m=$.eF()
l=n*51+o
if(!(l<m.length))return A.b(m,l)
q^=m[l]
m=$.eG()
if(!(l<m.length))return A.b(m,l)
p=(p^m[l])>>>0}if(a.b===B.e){q^=$.eH()
p=(p^$.eI())>>>0}return(q&2097151)*4294967296+p},
dr(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=B.c.bd(a)
b=A.er(b,'"',"")
s=A.fg("\\s")
r=A.f(A.er(b,s,"").split(":"),t.s)
b=r.length
if(b!==0){if(0>=b)return A.b(r,0)
s=r[0]
s=s!=="W"&&s!=="B"}else s=!0
if(s)throw A.c(A.bk("Bad FEN side to move: "+a,null))
if(0>=b)return A.b(r,0)
q=r[0]==="W"?B.d:B.e
b=t.S
p=A.c9(b,b)
for(b=A.fk(r,1,null,t.N),s=b.$ti,b=new A.J(b,b.gk(0),s.i("J<y.E>")),s=s.i("y.E");b.n();){o=b.d
if(o==null)o=s.a(o)
n=o.length
if(n===0)continue
if(0>=n)return A.b(o,0)
m=o[0]
n=m==="W"
if(!n&&m!=="B")throw A.c(A.bk("Bad FEN field: "+o,null))
l=B.c.X(o,1)
if(B.c.b9(l,"."))l=B.c.H(l,0,l.length-1)
if(l.length===0)continue
for(o=l.split(","),k=o.length,j=0;j<o.length;o.length===k||(0,A.M)(o),++j){i=o[j]
h=B.c.aK(i,"K")
g=(h?B.c.X(i,1):i).split("-")
f=g.length
if(0>=f)return A.b(g,0)
e=A.en(g[0])
d=f>1?A.en(g[1]):e
for(c=e;c<=d;++c){if(n)f=h?2:1
else f=h?4:3
p.t(0,c,f)}}}return A.f7(p,q)},
di(a){var s=a-1,r=B.b.m(s,5)
s=2*B.b.ag(s,5)
return(r&1)===0?s+1:s},
hJ(a,b){if(a<0||a>9||b<0||b>9)return null
if((a+b&1)===0)return null
return a*5+B.b.m(b,2)+1},
fO(){var s,r,q,p,o,n,m,l,k,j,i,h,g=J.bo(51,t.f)
for(s=t.t,r=t.r,q=0;q<51;++q)g[q]=A.f([A.f([],s),A.f([],s),A.f([],s),A.f([],s)],r)
for(r=t.S,p=1;p<=50;++p)for(o=p-1,n=0;n<4;++n){m=B.b.m(o,5)+B.r[n]
l=A.di(p)+B.q[n]
k=A.f([],s)
for(;;){j=A.hJ(m,l)
if(j==null)break
B.a.j(k,j)
m+=B.r[n]
l+=B.q[n]}i=g[p]
h=A.aI(k,!1,r)
h.$flags=3
B.a.t(i,n,h)}return g}},B={}
var w=[A,J,B]
var $={}
A.d_.prototype={}
J.bm.prototype={
G(a,b){return a===b},
gl(a){return A.aP(a)},
h(a){return"Instance of '"+A.bG(a)+"'"},
gp(a){return A.ac(A.de(this))}}
J.bp.prototype={
h(a){return String(a)},
gl(a){return a?519018:218159},
gp(a){return A.ac(t.y)},
$ih:1,
$icH:1}
J.aA.prototype={
G(a,b){return null==b},
h(a){return"null"},
gl(a){return 0},
$ih:1,
$iK:1}
J.aE.prototype={$io:1}
J.X.prototype={
gl(a){return 0},
h(a){return String(a)}}
J.bF.prototype={}
J.a0.prototype={}
J.W.prototype={
h(a){var s=a[$.eu()]
if(s==null)s=a[$.ds()]
if(s==null)return this.aL(a)
return"JavaScript function for "+J.bb(s)},
$ia5:1}
J.aD.prototype={
gl(a){return 0},
h(a){return String(a)}}
J.aF.prototype={
gl(a){return 0},
h(a){return String(a)}}
J.i.prototype={
j(a,b){A.aa(a).c.a(b)
a.$flags&1&&A.w(a,29)
a.push(b)},
a6(a){a.$flags&1&&A.w(a,"clear","clear")
a.length=0},
aC(a,b){var s,r=A.dK(a.length,"",t.N)
for(s=0;s<a.length;++s)this.t(r,s,A.m(a[s]))
return r.join(b)},
E(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gB(a){if(a.length>0)return a[0]
throw A.c(A.dD())},
gF(a){var s=a.length
if(s>0)return a[s-1]
throw A.c(A.dD())},
W(a,b){var s,r,q,p,o,n=A.aa(a)
n.i("a(1,1)?").a(b)
a.$flags&2&&A.w(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.h0()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.K()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.hn(b,2))
if(p>0)this.b_(a,p)},
aJ(a){return this.W(a,null)},
b_(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
D(a,b){var s
for(s=0;s<a.length;++s)if(J.ah(a[s],b))return!0
return!1},
gaB(a){return a.length!==0},
h(a){return A.cZ(a,"[","]")},
gv(a){return new J.ai(a,a.length,A.aa(a).i("ai<1>"))},
gl(a){return A.aP(a)},
gk(a){return a.length},
A(a,b){if(!(b>=0&&b<a.length))throw A.c(A.dj(a,b))
return a[b]},
t(a,b,c){A.aa(a).c.a(c)
a.$flags&2&&A.w(a)
if(!(b>=0&&b<a.length))throw A.c(A.dj(a,b))
a[b]=c},
$id:1,
$ie:1}
J.bn.prototype={
be(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.bG(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.c4.prototype={}
J.ai.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.M(q)
throw A.c(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0}}
J.am.prototype={
J(a,b){var s
A.e6(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaa(b)
if(this.gaa(a)===s)return 0
if(this.gaa(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaa(a){return a===0?1/a<0:a<0},
ba(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.c(A.d8(""+a+".floor()"))},
b5(a,b,c){if(B.b.J(b,c)>0)throw A.c(A.b7(b))
if(this.J(a,b)<0)return b
if(this.J(a,c)>0)return c
return a},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gl(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ag(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
m(a,b){return(a|0)===a?a/b|0:this.b2(a,b)},
b2(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.c(A.d8("Result of truncating division is "+A.m(s)+": "+A.m(a)+" ~/ "+b))},
a5(a,b){var s
if(a>0)s=this.b0(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
b0(a,b){return b>31?0:a>>>b},
gp(a){return A.ac(t.H)},
$iP:1,
$il:1,
$iz:1}
J.al.prototype={
b3(a){return Math.abs(a)},
aH(a){return-a},
gp(a){return A.ac(t.S)},
$ih:1,
$ia:1}
J.aB.prototype={
gp(a){return A.ac(t.i)},
$ih:1}
J.V.prototype={
aw(a,b){return new A.bZ(b,a,0)},
b9(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.X(a,r-s)},
aK(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
H(a,b,c){return a.substring(b,A.fe(b,c,a.length))},
X(a,b){return this.H(a,b,null)},
bd(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.b(p,0)
if(p.charCodeAt(0)===133){s=J.f3(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.b(p,r)
q=p.charCodeAt(r)===133?J.f4(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
J(a,b){var s
A.F(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
h(a){return a},
gl(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gp(a){return A.ac(t.N)},
gk(a){return a.length},
$ih:1,
$iP:1,
$icc:1,
$iq:1}
A.bs.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.cn.prototype={}
A.az.prototype={}
A.y.prototype={
gv(a){var s=this
return new A.J(s,s.gk(s),A.H(s).i("J<y.E>"))},
gO(a){return this.gk(this)===0}}
A.aU.prototype={
gaR(){var s=J.T(this.a)
return s},
gb1(){var s=J.T(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s=J.T(this.a),r=this.b
if(r>=s)return 0
return s-r},
E(a,b){var s=this,r=s.gb1()+b
if(b<0||r>=s.gaR())throw A.c(A.cW(b,s.gk(0),s,"index"))
return J.du(s.a,r)}}
A.J.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=J.dk(q),o=p.gk(q)
if(r.b!==o)throw A.c(A.ax(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.E(q,s);++r.c
return!0}}
A.a7.prototype={
gk(a){return this.a.length},
E(a,b){return this.b.$1(J.du(this.a,b))}}
A.x.prototype={}
A.b0.prototype={$r:"+(1,2)",$s:1}
A.bW.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0}}
A.ay.prototype={
j(a,b){A.H(this).c.a(b)
A.eY()}}
A.ak.prototype={
gk(a){return this.a.length},
gv(a){var s=this.a
return new A.bW(s,s.length,this.$ti.i("bW<1>"))},
aW(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.aG(o.$ti.i("aG<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.M)(s),++q){p=s[q]
n.t(0,p,p)}o.$map=n}return n},
D(a,b){return this.aW().b6(b)}}
A.cf.prototype={
$0(){return B.i.ba(1000*this.a.now())},
$S:0}
A.aQ.prototype={}
A.cp.prototype={
C(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.aO.prototype={
h(a){return"Null check operator used on a null value"}}
A.bq.prototype={
h(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.bP.prototype={
h(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.cb.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.U.prototype={
h(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.et(r==null?"unknown":r)+"'"},
$ia5:1,
gbh(){return this},
$C:"$1",
$R:1,
$D:null}
A.be.prototype={$C:"$0",$R:0}
A.bf.prototype={$C:"$2",$R:2}
A.bN.prototype={}
A.bL.prototype={
h(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.et(s)+"'"}}
A.aj.prototype={
G(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aj))return!1
return this.$_target===b.$_target&&this.a===b.a},
gl(a){return(A.dq(this.a)^A.aP(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bG(this.a)+"'")}}
A.bI.prototype={
h(a){return"RuntimeError: "+this.a}}
A.Q.prototype={
gk(a){return this.a},
gO(a){return this.a===0},
gP(){return new A.a6(this,A.H(this).i("a6<1>"))},
b6(a){var s
if((a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.bb(a)},
bb(a){var s=this.d
if(s==null)return!1
return this.U(this.ao(s,a),a)>=0},
A(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.bc(b)},
bc(a){var s,r,q=this.d
if(q==null)return null
s=this.ao(q,a)
r=this.U(s,a)
if(r<0)return null
return s[r].b},
t(a,b,c){var s,r,q,p,o,n,m=this,l=A.H(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.aj(s==null?m.b=m.a3():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.aj(r==null?m.c=m.a3():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.a3()
p=m.a8(b)
o=q[p]
if(o==null)q[p]=[m.Y(b,c)]
else{n=m.U(o,b)
if(n>=0)o[n].b=c
else o.push(m.Y(b,c))}}},
a6(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.ak()}},
N(a,b){var s,r,q=this
A.H(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.c(A.ax(q))
s=s.c}},
aj(a,b,c){var s,r=A.H(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.Y(b,c)
else s.b=c},
ak(){this.r=this.r+1&1073741823},
Y(a,b){var s=this,r=A.H(s),q=new A.c8(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.ak()
return q},
a8(a){return J.N(a)&1073741823},
ao(a,b){return a[this.a8(b)]},
U(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ah(a[r].a,b))return r
return-1},
h(a){return A.dL(this)},
a3(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$id1:1}
A.c8.prototype={}
A.a6.prototype={
gk(a){return this.a.a},
gO(a){return this.a.a===0},
gv(a){var s=this.a
return new A.bt(s,s.r,s.e,this.$ti.i("bt<1>"))}}
A.bt.prototype={
gq(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.c(A.ax(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}}}
A.aG.prototype={
a8(a){return A.hm(a)&1073741823},
U(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ah(a[r].a,b))return r
return-1}}
A.cK.prototype={
$1(a){return this.a(a)},
$S:1}
A.cL.prototype={
$2(a,b){return this.a(a,b)},
$S:3}
A.cM.prototype={
$1(a){return this.a(A.F(a))},
$S:4}
A.a1.prototype={
h(a){return this.av(!1)},
av(a){var s,r,q,p,o,n=this.aT(),m=this.ap(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.b(m,q)
o=m[q]
l=a?l+A.dO(o):l+A.m(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
aT(){var s,r=this.$s
while($.cz.length<=r)B.a.j($.cz,null)
s=$.cz[r]
if(s==null){s=this.aP()
B.a.t($.cz,r,s)}return s},
aP(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.bo(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.t(j,q,r[s])}}return A.d3(j,k)}}
A.as.prototype={
ap(){return[this.a,this.b]},
G(a,b){if(b==null)return!1
return b instanceof A.as&&this.$s===b.$s&&J.ah(this.a,b.a)&&J.ah(this.b,b.b)},
gl(a){return A.f6(this.$s,this.a,this.b,B.h)}}
A.aC.prototype={
h(a){return"RegExp/"+this.a+"/"+this.b.flags},
gar(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.dF(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
aw(a,b){return new A.bQ(this,b,0)},
aS(a,b){var s,r=this.gar()
if(r==null)r=A.dd(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.bY(s)},
$icc:1,
$iff:1}
A.bY.prototype={
gai(){return this.b.index},
ga7(){var s=this.b
return s.index+s[0].length},
$ibv:1,
$ici:1}
A.bQ.prototype={
gv(a){return new A.cr(this.a,this.b,this.c)}}
A.cr.prototype={
gq(){var s=this.d
return s==null?t.d.a(s):s},
n(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.aS(l,s)
if(p!=null){m.d=p
o=p.ga7()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.b(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.b(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1}}
A.bM.prototype={
ga7(){return this.a+this.c.length},
$ibv:1,
gai(){return this.a}}
A.bZ.prototype={
gv(a){return new A.cA(this.a,this.b,this.c)}}
A.cA.prototype={
n(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.bM(s,o)
q.c=r===q.c?r+1:r
return!0},
gq(){var s=this.d
s.toString
return s}}
A.an.prototype={
gp(a){return B.T},
$ih:1}
A.aM.prototype={}
A.bw.prototype={
gp(a){return B.U},
$ih:1}
A.ao.prototype={
gk(a){return a.length},
$iA:1}
A.aK.prototype={$id:1,$ie:1}
A.aL.prototype={$id:1,$ie:1}
A.bx.prototype={
gp(a){return B.V},
$ih:1}
A.by.prototype={
gp(a){return B.W},
$ih:1,
$icV:1}
A.bz.prototype={
gp(a){return B.X},
$ih:1}
A.bA.prototype={
gp(a){return B.Y},
$ih:1,
$icX:1}
A.bB.prototype={
gp(a){return B.Z},
$ih:1,
$icY:1}
A.bC.prototype={
gp(a){return B.a0},
$ih:1}
A.bD.prototype={
gp(a){return B.a1},
$ih:1}
A.aN.prototype={
gp(a){return B.a2},
gk(a){return a.length},
$ih:1}
A.bE.prototype={
gp(a){return B.a3},
gk(a){return a.length},
$ih:1,
$id7:1}
A.aX.prototype={}
A.aY.prototype={}
A.aZ.prototype={}
A.b_.prototype={}
A.G.prototype={
i(a){return A.b6(v.typeUniverse,this,a)},
Z(a){return A.e3(v.typeUniverse,this,a)}}
A.bT.prototype={}
A.c0.prototype={
h(a){return A.B(this.a,null)}}
A.bS.prototype={
h(a){return this.a}}
A.b2.prototype={}
A.a8.prototype={
gv(a){var s=this,r=new A.ar(s,s.r,s.$ti.i("ar<1>"))
r.c=s.e
return r},
gk(a){return this.a},
D(a,b){var s
if((b&1073741823)===b){s=this.c
if(s==null)return!1
return t.L.a(s[b])!=null}else return this.aQ(b)},
aQ(a){var s=this.d
if(s==null)return!1
return this.an(s[B.b.gl(a)&1073741823],a)>=0},
j(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.al(s==null?q.b=A.da():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.al(r==null?q.c=A.da():r,b)}else return q.aN(b)},
aN(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.da()
r=J.N(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.a4(a)]
else{if(p.an(q,a)>=0)return!1
q.push(p.a4(a))}return!0},
al(a,b){this.$ti.c.a(b)
if(t.L.a(a[b])!=null)return!1
a[b]=this.a4(b)
return!0},
aq(){this.r=this.r+1&1073741823},
a4(a){var s,r=this,q=new A.bX(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.aq()
return q},
an(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ah(a[r].a,b))return r
return-1},
$idJ:1}
A.bX.prototype={}
A.ar.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.c(A.ax(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}}}
A.j.prototype={
gv(a){return new A.J(a,a.length,A.av(a).i("J<j.E>"))},
E(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gaB(a){return a.length!==0},
h(a){return A.cZ(a,"[","]")}}
A.u.prototype={
N(a,b){var s,r,q,p=A.H(this)
p.i("~(u.K,u.V)").a(b)
for(s=this.gP(),s=s.gv(s),p=p.i("u.V");s.n();){r=s.gq()
q=this.A(0,r)
b.$2(r,q==null?p.a(q):q)}},
gk(a){var s=this.gP()
return s.gk(s)},
gO(a){var s=this.gP()
return s.gO(s)},
h(a){return A.dL(this)},
$iaJ:1}
A.ca.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.m(a)
r.a=(r.a+=s)+": "
s=A.m(b)
r.a+=s},
$S:2}
A.Z.prototype={
b4(a,b){var s,r,q
A.H(this).i("d<1>").a(b)
for(s=b.$ti,r=new A.J(b,b.gk(0),s.i("J<y.E>")),s=s.i("y.E");r.n();){q=r.d
this.j(0,q==null?s.a(q):q)}},
h(a){return A.cZ(this,"{","}")},
$id:1,
$ibJ:1}
A.b1.prototype={}
A.bU.prototype={
A(a,b){var s,r=this.b
if(r==null)return this.c.A(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.aZ(b):s}},
gk(a){return this.b==null?this.c.a:this.S().length},
gO(a){return this.gk(0)===0},
gP(){if(this.b==null){var s=this.c
return new A.a6(s,A.H(s).i("a6<1>"))}return new A.bV(this)},
N(a,b){var s,r,q,p,o=this
t.E.a(b)
if(o.b==null)return o.c.N(0,b)
s=o.S()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.cF(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.c(A.ax(o))}},
S(){var s=t.e.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
aZ(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.cF(this.a[a])
return this.b[a]=s}}
A.bV.prototype={
gk(a){return this.a.gk(0)},
E(a,b){var s=this.a
if(s.b==null)s=s.gP().E(0,b)
else{s=s.S()
if(!(b>=0&&b<s.length))return A.b(s,b)
s=s[b]}return s},
gv(a){var s=this.a
if(s.b==null){s=s.gP()
s=s.gv(s)}else{s=s.S()
s=new J.ai(s,s.length,A.aa(s).i("ai<1>"))}return s}}
A.bg.prototype={}
A.bi.prototype={}
A.aH.prototype={
h(a){var s=A.bj(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.br.prototype={
h(a){return"Cyclic error in JSON stringify"}}
A.c5.prototype={
az(a,b){var s=A.he(a,this.gb7().a)
return s},
aA(a,b){var s=A.fp(a,this.gb8().b,null)
return s},
gb8(){return B.G},
gb7(){return B.F}}
A.c7.prototype={}
A.c6.prototype={}
A.cw.prototype={
aF(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.c.H(a,r,q)
r=q+1
o=A.v(92)
s.a+=o
o=A.v(117)
s.a+=o
o=A.v(100)
s.a+=o
o=p>>>8&15
o=A.v(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.v(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.v(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.c.H(a,r,q)
r=q+1
o=A.v(92)
s.a+=o
switch(p){case 8:o=A.v(98)
s.a+=o
break
case 9:o=A.v(116)
s.a+=o
break
case 10:o=A.v(110)
s.a+=o
break
case 12:o=A.v(102)
s.a+=o
break
case 13:o=A.v(114)
s.a+=o
break
default:o=A.v(117)
s.a+=o
o=A.v(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.v(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.v(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.c.H(a,r,q)
r=q+1
o=A.v(92)
s.a+=o
o=A.v(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.c.H(a,r,m)},
a0(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.c(new A.br(a,null))}B.a.j(s,a)},
V(a){var s,r,q,p,o=this
if(o.aE(a))return
o.a0(a)
try{s=o.b.$1(a)
if(!o.aE(s)){q=A.dG(a,null,o.gau())
throw A.c(q)}q=o.a
if(0>=q.length)return A.b(q,-1)
q.pop()}catch(p){r=A.cR(p)
q=A.dG(a,r,o.gau())
throw A.c(q)}},
aE(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.i.h(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.aF(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.a0(a)
q.bf(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return!0}else if(a instanceof A.u){q.a0(a)
r=q.bg(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return r}else return!1},
bf(a){var s,r=this.c
r.a+="["
if(J.eN(a)){if(0>=a.length)return A.b(a,0)
this.V(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.V(a[s])}}r.a+="]"},
bg(a){var s,r,q,p,o,n,m=this,l={}
if(a.gO(a)){m.c.a+="{}"
return!0}s=a.gk(a)*2
r=A.dK(s,null,t.X)
q=l.a=0
l.b=!0
a.N(0,new A.cx(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.aF(A.F(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.b(r,n)
m.V(r[n])}p.a+="}"
return!0}}
A.cx.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.t(s,r.a++,a)
B.a.t(s,r.a++,b)},
$S:2}
A.cv.prototype={
gau(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.bR.prototype={
h(a){return this.am()},
$icU:1}
A.n.prototype={}
A.bc.prototype={
h(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.bj(s)
return"Assertion failed"}}
A.aV.prototype={}
A.O.prototype={
ga2(){return"Invalid argument"+(!this.a?"(s)":"")},
ga1(){return""},
h(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+p,n=s.ga2()+q+o
if(!s.a)return n
return n+s.ga1()+": "+A.bj(s.ga9())},
ga9(){return this.b}}
A.ap.prototype={
ga9(){return A.e7(this.b)},
ga2(){return"RangeError"},
ga1(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.m(q):""
else if(q==null)s=": Not greater than or equal to "+A.m(r)
else if(q>r)s=": Not in inclusive range "+A.m(r)+".."+A.m(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.m(r)
return s}}
A.bl.prototype={
ga9(){return A.E(this.b)},
ga2(){return"RangeError"},
ga1(){if(A.E(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.aW.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.bO.prototype={
h(a){return"UnimplementedError: "+this.a}}
A.bK.prototype={
h(a){return"Bad state: "+this.a}}
A.bh.prototype={
h(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bj(s)+"."}}
A.aT.prototype={
h(a){return"Stack Overflow"},
$in:1}
A.cs.prototype={
h(a){return"Exception: "+this.a}}
A.c3.prototype={
h(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.c.H(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.d.prototype={
gk(a){var s,r=this.gv(this)
for(s=0;r.n();)++s
return s},
E(a,b){var s,r
A.d4(b,"index")
s=this.gv(this)
for(r=b;s.n();){if(r===0)return s.gq();--r}throw A.c(A.cW(b,b-r,this,"index"))},
h(a){return A.f1(this,"(",")")}}
A.K.prototype={
gl(a){return A.k.prototype.gl.call(this,0)},
h(a){return"null"}}
A.k.prototype={$ik:1,
G(a,b){return this===b},
gl(a){return A.aP(this)},
h(a){return"Instance of '"+A.bG(this)+"'"},
gp(a){return A.hx(this)},
toString(){return this.h(this)}}
A.co.prototype={
gT(){var s,r=this.b
if(r==null)r=$.ch.$0()
s=r-this.a
if($.dt()===1000)return s
return B.b.m(s,1000)}}
A.aq.prototype={
gk(a){return this.a.length},
h(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ifi:1}
A.ct.prototype={
R(a){if(a<=0||a>4294967296)throw A.c(A.dP(u.c+a))
return Math.random()*a>>>0}}
A.cy.prototype={
aM(a){var s,r,q,p,o,n,m,l=this,k=4294967296
do{s=a>>>0
a=B.b.m(a-s,k)
r=a>>>0
a=B.b.m(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.b.m(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.b.m(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.b.m(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.b.m(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.b.m(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==0)
if(o===0&&n===0)l.a=23063
l.M()
l.M()
l.M()
l.M()},
M(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.b.m(o-n+(q-p)+(m-r),4294967296)>>>0},
R(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.c(A.dP(u.c+a))
s=a-1
if((a&s)>>>0===0){p.M()
return(p.a&s)>>>0}do{p.M()
r=p.a
q=r%a}while(r-q+a>=4294967296)
return q}}
A.Y.prototype={}
A.R.prototype={
am(){return"Level."+this.b}}
A.aR.prototype={
h(a){var s=this
return"best "+A.m(s.a)+" score "+s.b+" depth "+s.c+" nodes "+s.d+" time "+s.e+"ms"}}
A.cB.prototype={}
A.c_.prototype={}
A.cj.prototype={
ah(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=-1e6
t.W.a(b3)
f=b0.d
e=f.b
if(e==null)e=$.ch.$0()
f.a=e
d=f.b
if(d!=null){f.a=e+($.ch.$0()-d)
f.b=null}b0.e=0
b0.f=b4.b
e=b0.r
if(e.a>0){e.b=e.c=e.d=e.e=e.f=null
e.a=0
e.aq()}c=A.aa(b3)
e.b4(0,new A.a7(b3,c.i("a(1)").a(A.hP()),c.i("a7<1,a>")))
for(e=b0.b,b=0;b<128;++b){a=e[b]
B.a.t(a,0,null)
B.a.t(a,1,null)}b0.c.a6(0)
a0=b2.ac()
e=a0.length
if(e===0)return new A.aR(null,-1e5,0,0,0)
if(e===1)return new A.aR(B.a.gB(a0),0,0,0,f.gT())
c=t.N
a1=t.S
a2=A.c9(c,a1)
for(a3=b4.c,a4=a3>0,a5=2*a3+1,b=0;b<a0.length;a0.length===e||(0,A.M)(a0),++b){a6=a0[b].gu()
a2.t(0,a6,a4?B.o.R(a5)-a3:0)}s=a2
r=B.a.gB(a0)
q=-1e6
p=0
a7=A.bu(a0,t.O)
o=a7
n=1
e=b4.a
a2=b0.w
for(;;){a3=n
if(typeof a3!=="number")return a3.ae()
if(!(a3<=e))break
try{m=-1e6
l=null
k=-1e6
j=A.c9(c,a1)
B.a.a6(a2)
B.a.j(a2,A.d9(b2))
for(a3=o,a5=a3.length,b=0;b<a3.length;a3.length===a5||(0,A.M)(a3),++b){i=a3[b]
h=b2.aD(i)
g=null
if(a4){a6=n
if(typeof a6!=="number")return a6.L()
a6=b0.I(h,a6-1,b1,1e6,1)
a8=J.ba(s,i.gu())
a8.toString
g=-a6+a8}else if(l==null){a6=n
if(typeof a6!=="number")return a6.L()
g=-b0.I(h,a6-1,b1,J.a4(m),1)}else{a6=n
if(typeof a6!=="number")return a6.L()
g=-b0.I(h,a6-1,J.a4(m)-1,J.a4(m),1)
a6=g
a8=m
if(typeof a6!=="number")return a6.K()
if(typeof a8!=="number")return A.a3(a8)
if(a6>a8){a6=n
if(typeof a6!=="number")return a6.L()
g=-b0.I(h,a6-1,b1,J.a4(m),1)}}J.cT(j,i.gu(),g)
a6=g
a8=k
if(typeof a6!=="number")return a6.K()
if(typeof a8!=="number")return A.a3(a8)
if(a6>a8){k=g
l=i}a6=g
a8=m
if(typeof a6!=="number")return a6.K()
if(typeof a8!=="number")return A.a3(a8)
if(a6>a8)m=g}a3=l
a3.toString
r=a3
q=k
p=n
J.eP(o,new A.cm(j))
if(J.eK(q)>99800)break
if(b0.f>0&&f.gT()>b0.f*0.45)break}catch(a9){if(A.cR(a9) instanceof A.c_)break
else throw a9}a3=n
if(typeof a3!=="number")return a3.ad()
n=a3+1}return new A.aR(r,q,p,b0.e,f.gT())},
aI(a,b){return this.ah(a,B.M,b)},
I(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this
a8=A.E(a8)
a9=A.E(a9)
j=++a6.e
if(a6.f>0&&(j&1023)===0&&a6.d.gT()>=a6.f)throw A.c(new A.c_())
i=A.d9(a7)
j=a6.w
if(B.a.D(j,i)||a6.r.D(0,i))return 0
s=a7.ac()
if(J.T(s)===0)return-1e5+b1
h=J.dv(s).b.length===0
if(b1>=100)return A.ek(a7)
g=a8
if(typeof g!=="number")return g.ae()
if(g<=0&&h)return A.ek(a7)
if(J.T(s)===1&&b1<60){h=a8
if(typeof h!=="number")return h.ad()
a8=h+1}h=a8
if(typeof h!=="number")return h.af()
if(h<0)a8=0
f=a9
h=a6.a
e=B.b.ag(i,524288)
g=h.a
d=i+1
c=g[e]===d?e:-1
if(c>=0){b=h.e[c]
a=h.b[c]
a0=a8
if(typeof a0!=="number")return A.a3(a0)
if(a>=a0){a1=h.c[c]
a2=h.d[c]
if(a2===0)return a1
if(a2===1&&a1>=b0)return a1
if(a2===2){a=a9
if(typeof a!=="number")return A.a3(a)
a=a1<=a}else a=!1
if(a)return a1}}else b=0
a6.aY(s,b,b1)
r=-1e6
q=0
B.a.j(j,i)
try{p=0
a=b1+1
a0=-b0
for(;;){a3=p
a4=J.T(s)
if(typeof a3!=="number")return a3.af()
if(!(a3<a4))break
o=J.ba(s,p)
n=a7.aD(o)
m=null
if(J.ah(p,0)){a3=a8
if(typeof a3!=="number")return a3.L()
m=-a6.I(n,a3-1,a0,J.a4(a9),a)}else{a3=a8
if(typeof a3!=="number")return a3.L()
m=-a6.I(n,a3-1,J.a4(a9)-1,J.a4(a9),a)
a3=m
a4=a9
if(typeof a3!=="number")return a3.K()
if(typeof a4!=="number")return A.a3(a4)
if(a3>a4){a3=m
if(typeof a3!=="number")return a3.af()
a3=a3<b0}else a3=!1
if(a3){a3=a8
if(typeof a3!=="number")return a3.L()
m=-a6.I(n,a3-1,a0,J.a4(a9),a)}}a3=m
a4=r
if(typeof a3!=="number")return a3.K()
if(typeof a4!=="number")return A.a3(a4)
if(a3>a4){r=m
q=B.c.gl(o.gu())&1073741823|1}a3=m
a4=a9
if(typeof a3!=="number")return a3.K()
if(typeof a4!=="number")return A.a3(a4)
if(a3>a4)a9=m
a3=a9
if(typeof a3!=="number")return a3.aG()
if(a3>=b0){a=o.b
if(a.length===0){l=a6.b[b1]
if(J.ba(l,0)!==o.gu()){J.cT(l,1,J.ba(l,0))
J.cT(l,0,o.gu())}k=B.a.gB(o.a)*51+B.a.gF(o.a)
a=a6.c
a0=a.A(0,k)
if(a0==null)a0=0
a3=a8
a4=a8
if(typeof a3!=="number")return a3.bi()
if(typeof a4!=="number")return A.a3(a4)
a.t(0,k,a0+a3*a4)}break}a3=p
if(typeof a3!=="number")return a3.ad()
p=a3+1}}finally{if(0>=j.length)return A.b(j,-1)
j.pop()}j=r
if(typeof j!=="number")return j.ae()
if(j<=f)a5=2
else{j=r
if(typeof j!=="number")return j.aG()
a5=j>=b0?1:0}j=a8
a=r
a0=q
A.E(j)
A.E(a)
A.E(a0)
g.$flags&2&&A.w(g)
g[e]=d
d=h.b
d.$flags&2&&A.w(d)
d[e]=j
j=h.c
j.$flags&2&&A.w(j)
j[e]=a
a=h.d
a.$flags&2&&A.w(a)
a[e]=a5
h=h.e
h.$flags&2&&A.w(h)
h[e]=a0
return r},
aY(a,b,c){var s,r,q,p,o,n
t.q.a(a)
if(a.length<2)return
s=new A.cl(this,b,c<128?this.b[c]:B.N)
r=A.f([],t.v)
for(q=a.length,p=0;p<a.length;a.length===q||(0,A.M)(a),++p){o=a[p]
r.push(new A.b0(o,s.$1(o)))}B.a.W(r,new A.ck())
for(n=0;n<a.length;++n){if(!(n<r.length))return A.b(r,n)
B.a.t(a,n,r[n].a)}}}
A.cm.prototype={
$2(a,b){var s,r=t.O
r.a(a)
s=this.a
r=s.A(0,r.a(b).gu())
if(r==null)r=-1e6
s=s.A(0,a.gu())
return B.b.J(r,s==null?-1e6:s)},
$S:5}
A.cl.prototype={
$1(a){var s,r=a.gu(),q=this.b
if(q!==0&&(B.c.gl(r)&1073741823|1)===q)return 1073741824
q=a.b.length
if(q!==0)return 268435456+q
q=this.c
s=q.length
if(0>=s)return A.b(q,0)
if(r===q[0])return 134217728
if(1>=s)return A.b(q,1)
if(r===q[1])return 134217727
q=a.a
q=this.a.c.A(0,B.a.gB(q)*51+B.a.gF(q))
return q==null?0:q},
$S:6}
A.ck.prototype={
$2(a,b){var s=t.B
s.a(a)
return B.b.J(s.a(b).b,a.b)},
$S:7}
A.p.prototype={
gu(){var s,r=this,q=r.c
if(q===$){s=r.aX()
r.c!==$&&A.hN()
r.c=s
q=s}return q},
aX(){var s,r=this.b
if(r.length===0){r=this.a
return""+B.a.gB(r)+":"+B.a.gF(r)+":"}r=A.bu(r,t.S)
B.a.aJ(r)
s=this.a
return""+B.a.gB(s)+":"+B.a.gF(s)+":"+B.a.aC(r,",")},
h(a){var s=this.a
return this.b.length!==0?B.a.aC(s,"x"):""+B.a.gB(s)+"-"+B.a.gF(s)},
G(a,b){if(b==null)return!1
return b instanceof A.p&&b.gu()===this.gu()},
gl(a){return B.c.gl(this.gu())}}
A.aS.prototype={
am(){return"Side."+this.b}}
A.L.prototype={
gab(){var s=this.b===B.d?"W":"B",r=this.a,q=A.av(r)
return s+A.fj(new A.a7(r,q.i("a(j.E)").a(new A.ce()),q.i("a7<j.E,a>")))},
ac(){var s=this.aU()
if(s.length!==0)return s
return this.aV()},
aV(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.f([],t.Y),c=this.b===B.d,b=c?B.j:B.k
for(s=b.length,r=this.a,q=r.length,p=t.t,o=t.S,n=1;n<=50;++n){if(!(n<q))return A.b(r,n)
m=r[n]
if(c)l=m===1||m===2
else l=m===3||m===4
if(!l)continue
if(m===2||m===4)for(k=0;k<4;++k)for(l=$.ag()[n][k],j=l.length,i=0;i<l.length;l.length===j||(0,A.M)(l),++i){h=l[i]
if(!(h>=0&&h<q))return A.b(r,h)
if(r[h]!==0)break
g=A.aI(A.f([n,h],p),!1,o)
g.$flags=3
f=A.aI(B.p,!1,o)
f.$flags=3
B.a.j(d,new A.p(g,f))}else for(i=0;i<s;++i){k=b[i]
l=$.ag()[n]
if(!(k<4))return A.b(l,k)
e=l[k]
l=e.length
if(l!==0){if(0>=l)return A.b(e,0)
j=e[0]
if(!(j>=0&&j<q))return A.b(r,j)
j=r[j]===0}else j=!1
if(j){if(0>=l)return A.b(e,0)
g=A.aI(A.f([n,e[0]],p),!1,o)
g.$flags=3
f=A.aI(B.p,!1,o)
f.$flags=3
B.a.j(d,new A.p(g,f))}}}return d},
aO(){var s,r,q,p,o,n,m,l,k,j,i
for(s=this.a,r=s.length,q=this.b===B.d,p=1;p<=50;++p){if(!(p<r))return A.b(s,p)
o=s[p]
if(q)n=o===1||o===2
else n=o===3||o===4
if(!n)continue
m=o===2||o===4
for(l=0;l<4;++l){k=$.ag()[p][l]
j=0
if(m){n=k.length
for(;;){if(j<n){i=k[j]
if(!(i>=0&&i<r))return A.b(s,i)
i=s[i]===0}else i=!1
if(!i)break;++j}}n=j+1
i=k.length
if(n>=i)continue
if(!(j<i))return A.b(k,j)
i=k[j]
if(!(i>=0&&i<r))return A.b(s,i)
i=s[i]
if(i!==0){if(q)i=i===1||i===2
else i=i===3||i===4
i=!i}else i=!1
if(i){n=k[n]
if(!(n>=0&&n<r))return A.b(s,n)
n=s[n]===0}else n=!1
if(n)return!0}}return!1},
aU(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
if(!a.aO())return A.f([],t.Y)
s=a.b
r=t.Y
q=A.f([],r)
p=new Uint8Array(51)
for(o=t.t,n=a.a,m=n.$flags|0,l=s===B.d,k=n.length,j=1;j<=50;++j){if(!(j<k))return A.b(n,j)
i=n[j]
if(l)h=i===1||i===2
else h=i===3||i===4
if(!h)continue
m&2&&A.w(n)
n[j]=0
h=i===2||i===4
a.a_(j,h,s,A.f([j],o),A.f([],o),p,q)
n[j]=i}o=q.length
if(o===0)return q
for(g=0,f=0;f<o;++f){e=q[f].b.length
if(e>g)g=e}d=A.d2(t.N)
c=A.f([],r)
for(r=q.length,f=0;f<q.length;q.length===r||(0,A.M)(q),++f){b=q[f]
if(b.b.length!==g)continue
if(d.j(0,b.gu()))B.a.j(c,b)}return c},
a_(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=t.M
g.a(d)
g.a(e)
t.q.a(a0)
for(g=this.a,s=g.length,r=c===B.d,q=!1,p=0;p<4;++p){o=$.ag()
if(!(a>=0&&a<51))return A.b(o,a)
n=o[a][p]
m=!0
l=!0
if(b){o=n.length
k=0
for(;;){if(k<o){j=n[k]
if(!(j>=0&&j<s))return A.b(g,j)
j=g[j]===0}else j=!1
if(!j)break;++k}if(k>=o){b=m
continue}i=n[k]
if(!(i>=0&&i<s))return A.b(g,i)
o=g[i]
if(o!==0){if(r)o=o===1||o===2
else o=o===3||o===4
o=!o}else o=!1
if(o){if(!(i<51))return A.b(f,i)
o=f[i]!==0}else o=!0
if(o){b=m
continue}++k
for(;;){o=n.length
if(k<o){j=n[k]
if(!(j>=0&&j<s))return A.b(g,j)
j=g[j]===0}else j=!1
if(!j)break
if(!(k<o))return A.b(n,k)
h=n[k]
f.$flags&2&&A.w(f)
if(!(i<51))return A.b(f,i)
f[i]=1
B.a.j(d,h)
B.a.j(e,i)
this.a_(h,!0,c,d,e,f,a0)
if(0>=e.length)return A.b(e,-1)
e.pop()
if(0>=d.length)return A.b(d,-1)
d.pop()
f.$flags&2&&A.w(f)
f[i]=0;++k
q=l}}else{if(n.length<2)continue
i=n[0]
h=n[1]
if(!(i>=0&&i<s))return A.b(g,i)
o=g[i]
if(o!==0){if(r)o=o===1||o===2
else o=o===3||o===4
o=!o}else o=!1
if(o){if(!(i<51))return A.b(f,i)
o=f[i]!==0}else o=!0
if(o)continue
if(!(h>=0&&h<s))return A.b(g,h)
if(g[h]!==0)continue
f.$flags&2&&A.w(f)
if(!(i<51))return A.b(f,i)
f[i]=1
B.a.j(d,h)
B.a.j(e,i)
this.a_(h,!1,c,d,e,f,a0)
if(0>=e.length)return A.b(e,-1)
e.pop()
if(0>=d.length)return A.b(d,-1)
d.pop()
f.$flags&2&&A.w(f)
f[i]=0
q=l}}if(!q&&e.length!==0){g=t.S
s=A.bu(d,g)
r=A.bu(e,g)
B.a.j(a0,new A.p(A.d3(s,g),A.d3(r,g)))}},
aD(a){var s,r,q,p,o,n=new Uint8Array(A.fS(this.a)),m=a.a,l=B.a.gB(m),k=n.length
if(!(l>=0&&l<k))return A.b(n,l)
s=n[l]
l=B.a.gB(m)
n.$flags&2&&A.w(n)
if(!(l>=0&&l<k))return A.b(n,l)
n[l]=0
for(l=a.b,r=l.length,q=n.$flags|0,p=0;p<r;++p){o=l[p]
q&2&&A.w(n)
if(!(o>=0&&o<k))return A.b(n,o)
n[o]=0}if(s===1&&B.a.gF(m)<=5)s=2
else if(s===3&&B.a.gF(m)>=46)s=4
m=B.a.gF(m)
n.$flags&2&&A.w(n)
if(!(m>=0&&m<k))return A.b(n,m)
n[m]=s
return new A.L(n,this.b===B.d?B.e:B.d)},
G(a,b){if(b==null)return!1
return b instanceof A.L&&b.gab()===this.gab()},
gl(a){return B.c.gl(this.gab())}}
A.cd.prototype={
$2(a,b){var s
A.E(a)
A.E(b)
if(a<1||a>50)throw A.c(A.c2("Square out of range: "+a))
s=this.a
s.$flags&2&&A.w(s)
if(!(a>=0&&a<51))return A.b(s,a)
s[a]=b},
$S:8}
A.ce.prototype={
$1(a){return 48+A.E(a)},
$S:9}
A.cO.prototype={
$1(a){var s=A.hz(this.a,A.F(A.cE(a).data))
A.cE(v.G.self).postMessage(s)},
$S:10};(function aliases(){var s=J.X.prototype
s.aL=s.h})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1
s(J,"h0","f2",11)
r(A,"hd","f8",0)
q(A,"hp","fQ",1)
q(A,"hP","d9",12)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.k,null)
q(A.k,[A.d_,J.bm,A.aQ,J.ai,A.n,A.cn,A.d,A.J,A.x,A.a1,A.bW,A.Z,A.U,A.cp,A.cb,A.u,A.c8,A.bt,A.aC,A.bY,A.cr,A.bM,A.cA,A.G,A.bT,A.c0,A.bX,A.ar,A.j,A.bg,A.bi,A.cw,A.bR,A.aT,A.cs,A.c3,A.K,A.co,A.aq,A.ct,A.cy,A.Y,A.aR,A.cB,A.c_,A.cj,A.p,A.L])
q(J.bm,[J.bp,J.aA,J.aE,J.aD,J.aF,J.am,J.V])
q(J.aE,[J.X,J.i,A.an,A.aM])
q(J.X,[J.bF,J.a0,J.W])
r(J.bn,A.aQ)
r(J.c4,J.i)
q(J.am,[J.al,J.aB])
q(A.n,[A.bs,A.aV,A.bq,A.bP,A.bI,A.bS,A.aH,A.bc,A.O,A.aW,A.bO,A.bK,A.bh])
q(A.d,[A.az,A.bQ,A.bZ])
q(A.az,[A.y,A.a6])
q(A.y,[A.aU,A.a7,A.bV])
r(A.as,A.a1)
r(A.b0,A.as)
q(A.Z,[A.ay,A.b1])
r(A.ak,A.ay)
q(A.U,[A.be,A.bf,A.bN,A.cK,A.cM,A.cl,A.ce,A.cO])
r(A.cf,A.be)
r(A.aO,A.aV)
q(A.bN,[A.bL,A.aj])
q(A.u,[A.Q,A.bU])
r(A.aG,A.Q)
q(A.bf,[A.cL,A.ca,A.cx,A.cm,A.ck,A.cd])
q(A.aM,[A.bw,A.ao])
q(A.ao,[A.aX,A.aZ])
r(A.aY,A.aX)
r(A.aK,A.aY)
r(A.b_,A.aZ)
r(A.aL,A.b_)
q(A.aK,[A.bx,A.by])
q(A.aL,[A.bz,A.bA,A.bB,A.bC,A.bD,A.aN,A.bE])
r(A.b2,A.bS)
r(A.a8,A.b1)
r(A.br,A.aH)
r(A.c5,A.bg)
q(A.bi,[A.c7,A.c6])
r(A.cv,A.cw)
q(A.O,[A.ap,A.bl])
q(A.bR,[A.R,A.aS])
s(A.aX,A.j)
s(A.aY,A.x)
s(A.aZ,A.j)
s(A.b_,A.x)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",l:"double",z:"num",q:"String",cH:"bool",K:"Null",e:"List",k:"Object",aJ:"Map",o:"JSObject"},mangledNames:{},types:["a()","@(@)","~(k?,k?)","@(@,q)","@(q)","a(p,p)","a(p)","a(+(p,a),+(p,a))","~(a,a)","a(a)","K(o)","a(@,@)","a(L)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.b0&&a.b(c.a)&&b.b(c.b)}}
A.fE(v.typeUniverse,JSON.parse('{"W":"X","bF":"X","a0":"X","hU":"an","bp":{"cH":[],"h":[]},"aA":{"K":[],"h":[]},"aE":{"o":[]},"X":{"o":[]},"i":{"e":["1"],"o":[],"d":["1"]},"bn":{"aQ":[]},"c4":{"i":["1"],"e":["1"],"o":[],"d":["1"]},"am":{"l":[],"z":[],"P":["z"]},"al":{"l":[],"a":[],"z":[],"P":["z"],"h":[]},"aB":{"l":[],"z":[],"P":["z"],"h":[]},"V":{"q":[],"P":["q"],"cc":[],"h":[]},"bs":{"n":[]},"az":{"d":["1"]},"y":{"d":["1"]},"aU":{"y":["1"],"d":["1"],"y.E":"1"},"a7":{"y":["2"],"d":["2"],"y.E":"2"},"b0":{"as":[],"a1":[]},"ay":{"Z":["1"],"bJ":["1"],"d":["1"]},"ak":{"ay":["1"],"Z":["1"],"bJ":["1"],"d":["1"]},"aO":{"n":[]},"bq":{"n":[]},"bP":{"n":[]},"U":{"a5":[]},"be":{"a5":[]},"bf":{"a5":[]},"bN":{"a5":[]},"bL":{"a5":[]},"aj":{"a5":[]},"bI":{"n":[]},"Q":{"u":["1","2"],"d1":["1","2"],"aJ":["1","2"],"u.K":"1","u.V":"2"},"a6":{"d":["1"]},"aG":{"Q":["1","2"],"u":["1","2"],"d1":["1","2"],"aJ":["1","2"],"u.K":"1","u.V":"2"},"as":{"a1":[]},"aC":{"ff":[],"cc":[]},"bY":{"ci":[],"bv":[]},"bQ":{"d":["ci"]},"bM":{"bv":[]},"bZ":{"d":["bv"]},"an":{"o":[],"h":[]},"aM":{"o":[]},"bw":{"o":[],"h":[]},"ao":{"A":["1"],"o":[]},"aK":{"j":["l"],"e":["l"],"A":["l"],"o":[],"d":["l"],"x":["l"]},"aL":{"j":["a"],"e":["a"],"A":["a"],"o":[],"d":["a"],"x":["a"]},"bx":{"j":["l"],"e":["l"],"A":["l"],"o":[],"d":["l"],"x":["l"],"h":[],"j.E":"l"},"by":{"cV":[],"j":["l"],"e":["l"],"A":["l"],"o":[],"d":["l"],"x":["l"],"h":[],"j.E":"l"},"bz":{"j":["a"],"e":["a"],"A":["a"],"o":[],"d":["a"],"x":["a"],"h":[],"j.E":"a"},"bA":{"cX":[],"j":["a"],"e":["a"],"A":["a"],"o":[],"d":["a"],"x":["a"],"h":[],"j.E":"a"},"bB":{"cY":[],"j":["a"],"e":["a"],"A":["a"],"o":[],"d":["a"],"x":["a"],"h":[],"j.E":"a"},"bC":{"j":["a"],"e":["a"],"A":["a"],"o":[],"d":["a"],"x":["a"],"h":[],"j.E":"a"},"bD":{"j":["a"],"e":["a"],"A":["a"],"o":[],"d":["a"],"x":["a"],"h":[],"j.E":"a"},"aN":{"j":["a"],"e":["a"],"A":["a"],"o":[],"d":["a"],"x":["a"],"h":[],"j.E":"a"},"bE":{"d7":[],"j":["a"],"e":["a"],"A":["a"],"o":[],"d":["a"],"x":["a"],"h":[],"j.E":"a"},"bS":{"n":[]},"b2":{"n":[]},"a8":{"Z":["1"],"dJ":["1"],"bJ":["1"],"d":["1"]},"u":{"aJ":["1","2"]},"Z":{"bJ":["1"],"d":["1"]},"b1":{"Z":["1"],"bJ":["1"],"d":["1"]},"bU":{"u":["q","@"],"aJ":["q","@"],"u.K":"q","u.V":"@"},"bV":{"y":["q"],"d":["q"],"y.E":"q"},"aH":{"n":[]},"br":{"n":[]},"l":{"z":[],"P":["z"]},"a":{"z":[],"P":["z"]},"e":{"d":["1"]},"z":{"P":["z"]},"ci":{"bv":[]},"q":{"P":["q"],"cc":[]},"bR":{"cU":[]},"bc":{"n":[]},"aV":{"n":[]},"O":{"n":[]},"ap":{"n":[]},"bl":{"n":[]},"aW":{"n":[]},"bO":{"n":[]},"bK":{"n":[]},"bh":{"n":[]},"aT":{"n":[]},"aq":{"fi":[]},"R":{"cU":[]},"aS":{"cU":[]},"cY":{"e":["a"],"d":["a"]},"d7":{"e":["a"],"d":["a"]},"fn":{"e":["a"],"d":["a"]},"f0":{"e":["a"],"d":["a"]},"fl":{"e":["a"],"d":["a"]},"cX":{"e":["a"],"d":["a"]},"fm":{"e":["a"],"d":["a"]},"f_":{"e":["l"],"d":["l"]},"cV":{"e":["l"],"d":["l"]}}'))
A.fD(v.typeUniverse,JSON.parse('{"az":1,"ao":1,"b1":1,"bg":2,"bi":2}'))
var u={c:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.b8
return{U:s("P<@>"),C:s("n"),Z:s("a5"),R:s("ak<a>"),V:s("d<@>"),r:s("i<e<a>>"),Y:s("i<p>"),u:s("i<L>"),v:s("i<+(p,a)>"),s:s("i<q>"),b:s("i<@>"),t:s("i<a>"),w:s("i<q?>"),T:s("aA"),m:s("o"),g:s("W"),p:s("A<@>"),J:s("R"),f:s("e<e<a>>"),q:s("e<p>"),W:s("e<L>"),j:s("e<@>"),M:s("e<a>"),Q:s("e<q?>"),a:s("aJ<q,@>"),O:s("p"),P:s("K"),K:s("k"),x:s("L"),_:s("hV"),F:s("+()"),B:s("+(p,a)"),d:s("ci"),N:s("q"),k:s("h"),o:s("a0"),y:s("cH"),i:s("l"),S:s("a"),c:s("dC<K>?"),z:s("o?"),e:s("e<@>?"),X:s("k?"),A:s("q?"),L:s("bX?"),h:s("cH?"),I:s("l?"),D:s("a?"),n:s("z?"),H:s("z"),E:s("~(q,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.C=J.bm.prototype
B.a=J.i.prototype
B.b=J.al.prototype
B.i=J.am.prototype
B.c=J.V.prototype
B.D=J.W.prototype
B.E=J.aE.prototype
B.t=J.bF.prototype
B.l=J.a0.prototype
B.m=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.w=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.B=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.x=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.A=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.z=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.y=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.n=function(hooks) { return hooks; }

B.f=new A.c5()
B.h=new A.cn()
B.o=new A.ct()
B.F=new A.c6(null)
B.G=new A.c7(null)
B.j=s([0,1],t.t)
B.k=s([2,3],t.t)
B.P=new A.Y(2,1000,80)
B.J=new A.R(B.P,0,"debutant")
B.Q=new A.Y(4,1000,25)
B.K=new A.R(B.Q,1,"amateur")
B.R=new A.Y(64,1500,0)
B.I=new A.R(B.R,2,"club")
B.S=new A.Y(64,5000,0)
B.H=new A.R(B.S,3,"fort")
B.L=s([B.J,B.K,B.I,B.H],A.b8("i<R>"))
B.M=s([],t.u)
B.p=s([],t.t)
B.q=s([-1,1,-1,1],t.t)
B.r=s([-1,-1,1,1],t.t)
B.N=s([null,null],A.b8("i<K>"))
B.O=new A.Y(2,0,0)
B.a4=new A.Y(6,0,0)
B.u=new A.ak([22,23,24,27,28,29],t.R)
B.v=new A.ak([23,27,28,24],t.R)
B.d=new A.aS(0,"white")
B.e=new A.aS(1,"black")
B.T=A.I("hQ")
B.U=A.I("hR")
B.V=A.I("f_")
B.W=A.I("cV")
B.X=A.I("f0")
B.Y=A.I("cX")
B.Z=A.I("cY")
B.a_=A.I("k")
B.a0=A.I("fl")
B.a1=A.I("fm")
B.a2=A.I("fn")
B.a3=A.I("d7")})();(function staticFields(){$.cu=null
$.C=A.f([],A.b8("i<k>"))
$.dN=null
$.cg=0
$.ch=A.hd()
$.dz=null
$.dy=null
$.em=null
$.eh=null
$.ep=null
$.cI=null
$.cN=null
$.dm=null
$.cz=A.f([],A.b8("i<e<k>?>"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"hT","eu",()=>A.cJ("_$dart_dartClosure"))
s($,"hS","ds",()=>A.cJ("_$dart_dartClosure_dartJSInterop"))
s($,"ic","eJ",()=>A.f([new J.bn()],A.b8("i<aQ>")))
s($,"hX","ev",()=>A.S(A.cq({
toString:function(){return"$receiver$"}})))
s($,"hY","ew",()=>A.S(A.cq({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"hZ","ex",()=>A.S(A.cq(null)))
s($,"i_","ey",()=>A.S(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"i2","eB",()=>A.S(A.cq(void 0)))
s($,"i3","eC",()=>A.S(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"i1","eA",()=>A.S(A.dT(null)))
s($,"i0","ez",()=>A.S(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"i5","eE",()=>A.S(A.dT(void 0)))
s($,"i4","eD",()=>A.S(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"ib","cS",()=>A.dq(B.a_))
s($,"hW","dt",()=>{A.f9()
return $.cg})
s($,"i8","c1",()=>A.fd(20261208))
s($,"i6","eF",()=>{var r,q=J.bo(255,t.S)
for(r=0;r<255;++r)q[r]=$.c1().R(4294967296)
return q})
s($,"i7","eG",()=>{var r,q=J.bo(255,t.S)
for(r=0;r<255;++r)q[r]=$.c1().R(4294967296)
return q})
s($,"i9","eH",()=>$.c1().R(4294967296))
s($,"ia","eI",()=>$.c1().R(4294967296))
s($,"id","ag",()=>A.fO())})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.an,SharedArrayBuffer:A.an,ArrayBufferView:A.aM,DataView:A.bw,Float32Array:A.bx,Float64Array:A.by,Int16Array:A.bz,Int32Array:A.bA,Int8Array:A.bB,Uint16Array:A.bC,Uint32Array:A.bD,Uint8ClampedArray:A.aN,CanvasPixelArray:A.aN,Uint8Array:A.bE})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ao.$nativeSuperclassTag="ArrayBufferView"
A.aX.$nativeSuperclassTag="ArrayBufferView"
A.aY.$nativeSuperclassTag="ArrayBufferView"
A.aK.$nativeSuperclassTag="ArrayBufferView"
A.aZ.$nativeSuperclassTag="ArrayBufferView"
A.b_.$nativeSuperclassTag="ArrayBufferView"
A.aL.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.hH
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=ai_worker.js.map
