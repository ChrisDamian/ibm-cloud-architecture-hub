(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();function dc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Zs={exports:{}},li={},Js={exports:{}},L={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rr=Symbol.for("react.element"),pc=Symbol.for("react.portal"),fc=Symbol.for("react.fragment"),hc=Symbol.for("react.strict_mode"),mc=Symbol.for("react.profiler"),gc=Symbol.for("react.provider"),vc=Symbol.for("react.context"),yc=Symbol.for("react.forward_ref"),wc=Symbol.for("react.suspense"),Sc=Symbol.for("react.memo"),kc=Symbol.for("react.lazy"),Ba=Symbol.iterator;function Cc(e){return e===null||typeof e!="object"?null:(e=Ba&&e[Ba]||e["@@iterator"],typeof e=="function"?e:null)}var el={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tl=Object.assign,nl={};function mn(e,t,n){this.props=e,this.context=t,this.refs=nl,this.updater=n||el}mn.prototype.isReactComponent={};mn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function rl(){}rl.prototype=mn.prototype;function $o(e,t,n){this.props=e,this.context=t,this.refs=nl,this.updater=n||el}var Qo=$o.prototype=new rl;Qo.constructor=$o;tl(Qo,mn.prototype);Qo.isPureReactComponent=!0;var ja=Array.isArray,il=Object.prototype.hasOwnProperty,Ho={current:null},ol={key:!0,ref:!0,__self:!0,__source:!0};function al(e,t,n){var r,i={},o=null,a=null;if(t!=null)for(r in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(o=""+t.key),t)il.call(t,r)&&!ol.hasOwnProperty(r)&&(i[r]=t[r]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var l=Array(s),p=0;p<s;p++)l[p]=arguments[p+2];i.children=l}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:rr,type:e,key:o,ref:a,props:i,_owner:Ho.current}}function xc(e,t){return{$$typeof:rr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Wo(e){return typeof e=="object"&&e!==null&&e.$$typeof===rr}function Mc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ua=/\/+/g;function Mi(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Mc(""+e.key):t.toString(36)}function Er(e,t,n,r,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(o){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case rr:case pc:a=!0}}if(a)return a=e,i=i(a),e=r===""?"."+Mi(a,0):r,ja(i)?(n="",e!=null&&(n=e.replace(Ua,"$&/")+"/"),Er(i,t,n,"",function(p){return p})):i!=null&&(Wo(i)&&(i=xc(i,n+(!i.key||a&&a.key===i.key?"":(""+i.key).replace(Ua,"$&/")+"/")+e)),t.push(i)),1;if(a=0,r=r===""?".":r+":",ja(e))for(var s=0;s<e.length;s++){o=e[s];var l=r+Mi(o,s);a+=Er(o,t,n,l,i)}else if(l=Cc(e),typeof l=="function")for(e=l.call(e),s=0;!(o=e.next()).done;)o=o.value,l=r+Mi(o,s++),a+=Er(o,t,n,l,i);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function ur(e,t,n){if(e==null)return e;var r=[],i=0;return Er(e,r,"","",function(o){return t.call(n,o,i++)}),r}function Ic(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe={current:null},Pr={transition:null},Ec={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:Pr,ReactCurrentOwner:Ho};function sl(){throw Error("act(...) is not supported in production builds of React.")}L.Children={map:ur,forEach:function(e,t,n){ur(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ur(e,function(){t++}),t},toArray:function(e){return ur(e,function(t){return t})||[]},only:function(e){if(!Wo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};L.Component=mn;L.Fragment=fc;L.Profiler=mc;L.PureComponent=$o;L.StrictMode=hc;L.Suspense=wc;L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ec;L.act=sl;L.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=tl({},e.props),i=e.key,o=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,a=Ho.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(l in t)il.call(t,l)&&!ol.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&s!==void 0?s[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){s=Array(l);for(var p=0;p<l;p++)s[p]=arguments[p+2];r.children=s}return{$$typeof:rr,type:e.type,key:i,ref:o,props:r,_owner:a}};L.createContext=function(e){return e={$$typeof:vc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:gc,_context:e},e.Consumer=e};L.createElement=al;L.createFactory=function(e){var t=al.bind(null,e);return t.type=e,t};L.createRef=function(){return{current:null}};L.forwardRef=function(e){return{$$typeof:yc,render:e}};L.isValidElement=Wo;L.lazy=function(e){return{$$typeof:kc,_payload:{_status:-1,_result:e},_init:Ic}};L.memo=function(e,t){return{$$typeof:Sc,type:e,compare:t===void 0?null:t}};L.startTransition=function(e){var t=Pr.transition;Pr.transition={};try{e()}finally{Pr.transition=t}};L.unstable_act=sl;L.useCallback=function(e,t){return fe.current.useCallback(e,t)};L.useContext=function(e){return fe.current.useContext(e)};L.useDebugValue=function(){};L.useDeferredValue=function(e){return fe.current.useDeferredValue(e)};L.useEffect=function(e,t){return fe.current.useEffect(e,t)};L.useId=function(){return fe.current.useId()};L.useImperativeHandle=function(e,t,n){return fe.current.useImperativeHandle(e,t,n)};L.useInsertionEffect=function(e,t){return fe.current.useInsertionEffect(e,t)};L.useLayoutEffect=function(e,t){return fe.current.useLayoutEffect(e,t)};L.useMemo=function(e,t){return fe.current.useMemo(e,t)};L.useReducer=function(e,t,n){return fe.current.useReducer(e,t,n)};L.useRef=function(e){return fe.current.useRef(e)};L.useState=function(e){return fe.current.useState(e)};L.useSyncExternalStore=function(e,t,n){return fe.current.useSyncExternalStore(e,t,n)};L.useTransition=function(){return fe.current.useTransition()};L.version="18.3.1";Js.exports=L;var ee=Js.exports;const qo=dc(ee);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pc=ee,Ac=Symbol.for("react.element"),Dc=Symbol.for("react.fragment"),Tc=Object.prototype.hasOwnProperty,bc=Pc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Oc={key:!0,ref:!0,__self:!0,__source:!0};function ll(e,t,n){var r,i={},o=null,a=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(a=t.ref);for(r in t)Tc.call(t,r)&&!Oc.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Ac,type:e,key:o,ref:a,props:i,_owner:bc.current}}li.Fragment=Dc;li.jsx=ll;li.jsxs=ll;Zs.exports=li;var M=Zs.exports,Yi={},ul={exports:{}},Me={},cl={exports:{}},dl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(x,D){var b=x.length;x.push(D);e:for(;0<b;){var z=b-1>>>1,U=x[z];if(0<i(U,D))x[z]=D,x[b]=U,b=z;else break e}}function n(x){return x.length===0?null:x[0]}function r(x){if(x.length===0)return null;var D=x[0],b=x.pop();if(b!==D){x[0]=b;e:for(var z=0,U=x.length,it=U>>>1;z<it;){var Ue=2*(z+1)-1,yn=x[Ue],Re=Ue+1,lr=x[Re];if(0>i(yn,b))Re<U&&0>i(lr,yn)?(x[z]=lr,x[Re]=b,z=Re):(x[z]=yn,x[Ue]=b,z=Ue);else if(Re<U&&0>i(lr,b))x[z]=lr,x[Re]=b,z=Re;else break e}}return D}function i(x,D){var b=x.sortIndex-D.sortIndex;return b!==0?b:x.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var a=Date,s=a.now();e.unstable_now=function(){return a.now()-s}}var l=[],p=[],g=1,m=null,h=3,k=!1,f=!1,y=!1,O=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function d(x){for(var D=n(p);D!==null;){if(D.callback===null)r(p);else if(D.startTime<=x)r(p),D.sortIndex=D.expirationTime,t(l,D);else break;D=n(p)}}function v(x){if(y=!1,d(x),!f)if(n(l)!==null)f=!0,N(C);else{var D=n(p);D!==null&&Q(v,D.startTime-x)}}function C(x,D){f=!1,y&&(y=!1,c(T),T=-1),k=!0;var b=h;try{for(d(D),m=n(l);m!==null&&(!(m.expirationTime>D)||x&&!ce());){var z=m.callback;if(typeof z=="function"){m.callback=null,h=m.priorityLevel;var U=z(m.expirationTime<=D);D=e.unstable_now(),typeof U=="function"?m.callback=U:m===n(l)&&r(l),d(D)}else r(l);m=n(l)}if(m!==null)var it=!0;else{var Ue=n(p);Ue!==null&&Q(v,Ue.startTime-D),it=!1}return it}finally{m=null,h=b,k=!1}}var I=!1,E=null,T=-1,_=5,R=-1;function ce(){return!(e.unstable_now()-R<_)}function Oe(){if(E!==null){var x=e.unstable_now();R=x;var D=!0;try{D=E(!0,x)}finally{D?Et():(I=!1,E=null)}}else I=!1}var Et;if(typeof u=="function")Et=function(){u(Oe)};else if(typeof MessageChannel<"u"){var S=new MessageChannel,P=S.port2;S.port1.onmessage=Oe,Et=function(){P.postMessage(null)}}else Et=function(){O(Oe,0)};function N(x){E=x,I||(I=!0,Et())}function Q(x,D){T=O(function(){x(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(x){x.callback=null},e.unstable_continueExecution=function(){f||k||(f=!0,N(C))},e.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_=0<x?Math.floor(1e3/x):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(x){switch(h){case 1:case 2:case 3:var D=3;break;default:D=h}var b=h;h=D;try{return x()}finally{h=b}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(x,D){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var b=h;h=x;try{return D()}finally{h=b}},e.unstable_scheduleCallback=function(x,D,b){var z=e.unstable_now();switch(typeof b=="object"&&b!==null?(b=b.delay,b=typeof b=="number"&&0<b?z+b:z):b=z,x){case 1:var U=-1;break;case 2:U=250;break;case 5:U=1073741823;break;case 4:U=1e4;break;default:U=5e3}return U=b+U,x={id:g++,callback:D,priorityLevel:x,startTime:b,expirationTime:U,sortIndex:-1},b>z?(x.sortIndex=b,t(p,x),n(l)===null&&x===n(p)&&(y?(c(T),T=-1):y=!0,Q(v,b-z))):(x.sortIndex=U,t(l,x),f||k||(f=!0,N(C))),x},e.unstable_shouldYield=ce,e.unstable_wrapCallback=function(x){var D=h;return function(){var b=h;h=D;try{return x.apply(this,arguments)}finally{h=b}}}})(dl);cl.exports=dl;var Rc=cl.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lc=ee,xe=Rc;function w(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var pl=new Set,jn={};function jt(e,t){ln(e,t),ln(e+"Capture",t)}function ln(e,t){for(jn[e]=t,e=0;e<t.length;e++)pl.add(t[e])}var Je=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xi=Object.prototype.hasOwnProperty,Nc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ga={},Va={};function zc(e){return Xi.call(Va,e)?!0:Xi.call(Ga,e)?!1:Nc.test(e)?Va[e]=!0:(Ga[e]=!0,!1)}function Fc(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function _c(e,t,n,r){if(t===null||typeof t>"u"||Fc(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function he(e,t,n,r,i,o,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=a}var oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){oe[e]=new he(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];oe[t]=new he(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){oe[e]=new he(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){oe[e]=new he(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){oe[e]=new he(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){oe[e]=new he(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){oe[e]=new he(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){oe[e]=new he(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){oe[e]=new he(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ko=/[\-:]([a-z])/g;function Yo(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ko,Yo);oe[t]=new he(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ko,Yo);oe[t]=new he(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ko,Yo);oe[t]=new he(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){oe[e]=new he(e,1,!1,e.toLowerCase(),null,!1,!1)});oe.xlinkHref=new he("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){oe[e]=new he(e,1,!1,e.toLowerCase(),null,!0,!0)});function Xo(e,t,n,r){var i=oe.hasOwnProperty(t)?oe[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(_c(t,n,i,r)&&(n=null),r||i===null?zc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var rt=Lc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,cr=Symbol.for("react.element"),Vt=Symbol.for("react.portal"),$t=Symbol.for("react.fragment"),Zo=Symbol.for("react.strict_mode"),Zi=Symbol.for("react.profiler"),fl=Symbol.for("react.provider"),hl=Symbol.for("react.context"),Jo=Symbol.for("react.forward_ref"),Ji=Symbol.for("react.suspense"),eo=Symbol.for("react.suspense_list"),ea=Symbol.for("react.memo"),st=Symbol.for("react.lazy"),ml=Symbol.for("react.offscreen"),$a=Symbol.iterator;function wn(e){return e===null||typeof e!="object"?null:(e=$a&&e[$a]||e["@@iterator"],typeof e=="function"?e:null)}var q=Object.assign,Ii;function Pn(e){if(Ii===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ii=t&&t[1]||""}return`
`+Ii+e}var Ei=!1;function Pi(e,t){if(!e||Ei)return"";Ei=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var r=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){r=p}e.call(t.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var i=p.stack.split(`
`),o=r.stack.split(`
`),a=i.length-1,s=o.length-1;1<=a&&0<=s&&i[a]!==o[s];)s--;for(;1<=a&&0<=s;a--,s--)if(i[a]!==o[s]){if(a!==1||s!==1)do if(a--,s--,0>s||i[a]!==o[s]){var l=`
`+i[a].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=a&&0<=s);break}}}finally{Ei=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Pn(e):""}function Bc(e){switch(e.tag){case 5:return Pn(e.type);case 16:return Pn("Lazy");case 13:return Pn("Suspense");case 19:return Pn("SuspenseList");case 0:case 2:case 15:return e=Pi(e.type,!1),e;case 11:return e=Pi(e.type.render,!1),e;case 1:return e=Pi(e.type,!0),e;default:return""}}function to(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $t:return"Fragment";case Vt:return"Portal";case Zi:return"Profiler";case Zo:return"StrictMode";case Ji:return"Suspense";case eo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case hl:return(e.displayName||"Context")+".Consumer";case fl:return(e._context.displayName||"Context")+".Provider";case Jo:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ea:return t=e.displayName||null,t!==null?t:to(e.type)||"Memo";case st:t=e._payload,e=e._init;try{return to(e(t))}catch{}}return null}function jc(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return to(t);case 8:return t===Zo?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function kt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function gl(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Uc(e){var t=gl(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(a){r=""+a,o.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function dr(e){e._valueTracker||(e._valueTracker=Uc(e))}function vl(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=gl(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function _r(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function no(e,t){var n=t.checked;return q({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Qa(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=kt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function yl(e,t){t=t.checked,t!=null&&Xo(e,"checked",t,!1)}function ro(e,t){yl(e,t);var n=kt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?io(e,t.type,n):t.hasOwnProperty("defaultValue")&&io(e,t.type,kt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ha(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function io(e,t,n){(t!=="number"||_r(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var An=Array.isArray;function tn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+kt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function oo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(w(91));return q({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Wa(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(w(92));if(An(n)){if(1<n.length)throw Error(w(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:kt(n)}}function wl(e,t){var n=kt(t.value),r=kt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function qa(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Sl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ao(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Sl(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var pr,kl=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(pr=pr||document.createElement("div"),pr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=pr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Un(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Gc=["Webkit","ms","Moz","O"];Object.keys(bn).forEach(function(e){Gc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),bn[t]=bn[e]})});function Cl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||bn.hasOwnProperty(e)&&bn[e]?(""+t).trim():t+"px"}function xl(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Cl(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Vc=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function so(e,t){if(t){if(Vc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(w(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(w(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(w(61))}if(t.style!=null&&typeof t.style!="object")throw Error(w(62))}}function lo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var uo=null;function ta(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var co=null,nn=null,rn=null;function Ka(e){if(e=ar(e)){if(typeof co!="function")throw Error(w(280));var t=e.stateNode;t&&(t=fi(t),co(e.stateNode,e.type,t))}}function Ml(e){nn?rn?rn.push(e):rn=[e]:nn=e}function Il(){if(nn){var e=nn,t=rn;if(rn=nn=null,Ka(e),t)for(e=0;e<t.length;e++)Ka(t[e])}}function El(e,t){return e(t)}function Pl(){}var Ai=!1;function Al(e,t,n){if(Ai)return e(t,n);Ai=!0;try{return El(e,t,n)}finally{Ai=!1,(nn!==null||rn!==null)&&(Pl(),Il())}}function Gn(e,t){var n=e.stateNode;if(n===null)return null;var r=fi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(w(231,t,typeof n));return n}var po=!1;if(Je)try{var Sn={};Object.defineProperty(Sn,"passive",{get:function(){po=!0}}),window.addEventListener("test",Sn,Sn),window.removeEventListener("test",Sn,Sn)}catch{po=!1}function $c(e,t,n,r,i,o,a,s,l){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(g){this.onError(g)}}var On=!1,Br=null,jr=!1,fo=null,Qc={onError:function(e){On=!0,Br=e}};function Hc(e,t,n,r,i,o,a,s,l){On=!1,Br=null,$c.apply(Qc,arguments)}function Wc(e,t,n,r,i,o,a,s,l){if(Hc.apply(this,arguments),On){if(On){var p=Br;On=!1,Br=null}else throw Error(w(198));jr||(jr=!0,fo=p)}}function Ut(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Dl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ya(e){if(Ut(e)!==e)throw Error(w(188))}function qc(e){var t=e.alternate;if(!t){if(t=Ut(e),t===null)throw Error(w(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return Ya(i),e;if(o===r)return Ya(i),t;o=o.sibling}throw Error(w(188))}if(n.return!==r.return)n=i,r=o;else{for(var a=!1,s=i.child;s;){if(s===n){a=!0,n=i,r=o;break}if(s===r){a=!0,r=i,n=o;break}s=s.sibling}if(!a){for(s=o.child;s;){if(s===n){a=!0,n=o,r=i;break}if(s===r){a=!0,r=o,n=i;break}s=s.sibling}if(!a)throw Error(w(189))}}if(n.alternate!==r)throw Error(w(190))}if(n.tag!==3)throw Error(w(188));return n.stateNode.current===n?e:t}function Tl(e){return e=qc(e),e!==null?bl(e):null}function bl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=bl(e);if(t!==null)return t;e=e.sibling}return null}var Ol=xe.unstable_scheduleCallback,Xa=xe.unstable_cancelCallback,Kc=xe.unstable_shouldYield,Yc=xe.unstable_requestPaint,Y=xe.unstable_now,Xc=xe.unstable_getCurrentPriorityLevel,na=xe.unstable_ImmediatePriority,Rl=xe.unstable_UserBlockingPriority,Ur=xe.unstable_NormalPriority,Zc=xe.unstable_LowPriority,Ll=xe.unstable_IdlePriority,ui=null,He=null;function Jc(e){if(He&&typeof He.onCommitFiberRoot=="function")try{He.onCommitFiberRoot(ui,e,void 0,(e.current.flags&128)===128)}catch{}}var _e=Math.clz32?Math.clz32:nd,ed=Math.log,td=Math.LN2;function nd(e){return e>>>=0,e===0?32:31-(ed(e)/td|0)|0}var fr=64,hr=4194304;function Dn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Gr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,a=n&268435455;if(a!==0){var s=a&~i;s!==0?r=Dn(s):(o&=a,o!==0&&(r=Dn(o)))}else a=n&~i,a!==0?r=Dn(a):o!==0&&(r=Dn(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-_e(t),i=1<<n,r|=e[n],t&=~i;return r}function rd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function id(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var a=31-_e(o),s=1<<a,l=i[a];l===-1?(!(s&n)||s&r)&&(i[a]=rd(s,t)):l<=t&&(e.expiredLanes|=s),o&=~s}}function ho(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Nl(){var e=fr;return fr<<=1,!(fr&4194240)&&(fr=64),e}function Di(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ir(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-_e(t),e[t]=n}function od(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-_e(n),o=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~o}}function ra(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-_e(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var B=0;function zl(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Fl,ia,_l,Bl,jl,mo=!1,mr=[],ft=null,ht=null,mt=null,Vn=new Map,$n=new Map,ut=[],ad="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Za(e,t){switch(e){case"focusin":case"focusout":ft=null;break;case"dragenter":case"dragleave":ht=null;break;case"mouseover":case"mouseout":mt=null;break;case"pointerover":case"pointerout":Vn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":$n.delete(t.pointerId)}}function kn(e,t,n,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},t!==null&&(t=ar(t),t!==null&&ia(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function sd(e,t,n,r,i){switch(t){case"focusin":return ft=kn(ft,e,t,n,r,i),!0;case"dragenter":return ht=kn(ht,e,t,n,r,i),!0;case"mouseover":return mt=kn(mt,e,t,n,r,i),!0;case"pointerover":var o=i.pointerId;return Vn.set(o,kn(Vn.get(o)||null,e,t,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,$n.set(o,kn($n.get(o)||null,e,t,n,r,i)),!0}return!1}function Ul(e){var t=Tt(e.target);if(t!==null){var n=Ut(t);if(n!==null){if(t=n.tag,t===13){if(t=Dl(n),t!==null){e.blockedOn=t,jl(e.priority,function(){_l(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ar(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=go(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);uo=r,n.target.dispatchEvent(r),uo=null}else return t=ar(n),t!==null&&ia(t),e.blockedOn=n,!1;t.shift()}return!0}function Ja(e,t,n){Ar(e)&&n.delete(t)}function ld(){mo=!1,ft!==null&&Ar(ft)&&(ft=null),ht!==null&&Ar(ht)&&(ht=null),mt!==null&&Ar(mt)&&(mt=null),Vn.forEach(Ja),$n.forEach(Ja)}function Cn(e,t){e.blockedOn===t&&(e.blockedOn=null,mo||(mo=!0,xe.unstable_scheduleCallback(xe.unstable_NormalPriority,ld)))}function Qn(e){function t(i){return Cn(i,e)}if(0<mr.length){Cn(mr[0],e);for(var n=1;n<mr.length;n++){var r=mr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ft!==null&&Cn(ft,e),ht!==null&&Cn(ht,e),mt!==null&&Cn(mt,e),Vn.forEach(t),$n.forEach(t),n=0;n<ut.length;n++)r=ut[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<ut.length&&(n=ut[0],n.blockedOn===null);)Ul(n),n.blockedOn===null&&ut.shift()}var on=rt.ReactCurrentBatchConfig,Vr=!0;function ud(e,t,n,r){var i=B,o=on.transition;on.transition=null;try{B=1,oa(e,t,n,r)}finally{B=i,on.transition=o}}function cd(e,t,n,r){var i=B,o=on.transition;on.transition=null;try{B=4,oa(e,t,n,r)}finally{B=i,on.transition=o}}function oa(e,t,n,r){if(Vr){var i=go(e,t,n,r);if(i===null)Bi(e,t,r,$r,n),Za(e,r);else if(sd(i,e,t,n,r))r.stopPropagation();else if(Za(e,r),t&4&&-1<ad.indexOf(e)){for(;i!==null;){var o=ar(i);if(o!==null&&Fl(o),o=go(e,t,n,r),o===null&&Bi(e,t,r,$r,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else Bi(e,t,r,null,n)}}var $r=null;function go(e,t,n,r){if($r=null,e=ta(r),e=Tt(e),e!==null)if(t=Ut(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Dl(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return $r=e,null}function Gl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xc()){case na:return 1;case Rl:return 4;case Ur:case Zc:return 16;case Ll:return 536870912;default:return 16}default:return 16}}var dt=null,aa=null,Dr=null;function Vl(){if(Dr)return Dr;var e,t=aa,n=t.length,r,i="value"in dt?dt.value:dt.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var a=n-e;for(r=1;r<=a&&t[n-r]===i[o-r];r++);return Dr=i.slice(e,1<r?1-r:void 0)}function Tr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function gr(){return!0}function es(){return!1}function Ie(e){function t(n,r,i,o,a){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=a,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?gr:es,this.isPropagationStopped=es,this}return q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gr)},persist:function(){},isPersistent:gr}),t}var gn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sa=Ie(gn),or=q({},gn,{view:0,detail:0}),dd=Ie(or),Ti,bi,xn,ci=q({},or,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:la,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xn&&(xn&&e.type==="mousemove"?(Ti=e.screenX-xn.screenX,bi=e.screenY-xn.screenY):bi=Ti=0,xn=e),Ti)},movementY:function(e){return"movementY"in e?e.movementY:bi}}),ts=Ie(ci),pd=q({},ci,{dataTransfer:0}),fd=Ie(pd),hd=q({},or,{relatedTarget:0}),Oi=Ie(hd),md=q({},gn,{animationName:0,elapsedTime:0,pseudoElement:0}),gd=Ie(md),vd=q({},gn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),yd=Ie(vd),wd=q({},gn,{data:0}),ns=Ie(wd),Sd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Cd[e])?!!t[e]:!1}function la(){return xd}var Md=q({},or,{key:function(e){if(e.key){var t=Sd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Tr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?kd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:la,charCode:function(e){return e.type==="keypress"?Tr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Tr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Id=Ie(Md),Ed=q({},ci,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rs=Ie(Ed),Pd=q({},or,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:la}),Ad=Ie(Pd),Dd=q({},gn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Td=Ie(Dd),bd=q({},ci,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Od=Ie(bd),Rd=[9,13,27,32],ua=Je&&"CompositionEvent"in window,Rn=null;Je&&"documentMode"in document&&(Rn=document.documentMode);var Ld=Je&&"TextEvent"in window&&!Rn,$l=Je&&(!ua||Rn&&8<Rn&&11>=Rn),is=" ",os=!1;function Ql(e,t){switch(e){case"keyup":return Rd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Qt=!1;function Nd(e,t){switch(e){case"compositionend":return Hl(t);case"keypress":return t.which!==32?null:(os=!0,is);case"textInput":return e=t.data,e===is&&os?null:e;default:return null}}function zd(e,t){if(Qt)return e==="compositionend"||!ua&&Ql(e,t)?(e=Vl(),Dr=aa=dt=null,Qt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $l&&t.locale!=="ko"?null:t.data;default:return null}}var Fd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function as(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Fd[e.type]:t==="textarea"}function Wl(e,t,n,r){Ml(r),t=Qr(t,"onChange"),0<t.length&&(n=new sa("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Ln=null,Hn=null;function _d(e){iu(e,0)}function di(e){var t=qt(e);if(vl(t))return e}function Bd(e,t){if(e==="change")return t}var ql=!1;if(Je){var Ri;if(Je){var Li="oninput"in document;if(!Li){var ss=document.createElement("div");ss.setAttribute("oninput","return;"),Li=typeof ss.oninput=="function"}Ri=Li}else Ri=!1;ql=Ri&&(!document.documentMode||9<document.documentMode)}function ls(){Ln&&(Ln.detachEvent("onpropertychange",Kl),Hn=Ln=null)}function Kl(e){if(e.propertyName==="value"&&di(Hn)){var t=[];Wl(t,Hn,e,ta(e)),Al(_d,t)}}function jd(e,t,n){e==="focusin"?(ls(),Ln=t,Hn=n,Ln.attachEvent("onpropertychange",Kl)):e==="focusout"&&ls()}function Ud(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return di(Hn)}function Gd(e,t){if(e==="click")return di(t)}function Vd(e,t){if(e==="input"||e==="change")return di(t)}function $d(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var je=typeof Object.is=="function"?Object.is:$d;function Wn(e,t){if(je(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Xi.call(t,i)||!je(e[i],t[i]))return!1}return!0}function us(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cs(e,t){var n=us(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=us(n)}}function Yl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Yl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Xl(){for(var e=window,t=_r();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=_r(e.document)}return t}function ca(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Qd(e){var t=Xl(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Yl(n.ownerDocument.documentElement,n)){if(r!==null&&ca(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=cs(n,o);var a=cs(n,r);i&&a&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Hd=Je&&"documentMode"in document&&11>=document.documentMode,Ht=null,vo=null,Nn=null,yo=!1;function ds(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;yo||Ht==null||Ht!==_r(r)||(r=Ht,"selectionStart"in r&&ca(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Nn&&Wn(Nn,r)||(Nn=r,r=Qr(vo,"onSelect"),0<r.length&&(t=new sa("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Ht)))}function vr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Wt={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionend:vr("Transition","TransitionEnd")},Ni={},Zl={};Je&&(Zl=document.createElement("div").style,"AnimationEvent"in window||(delete Wt.animationend.animation,delete Wt.animationiteration.animation,delete Wt.animationstart.animation),"TransitionEvent"in window||delete Wt.transitionend.transition);function pi(e){if(Ni[e])return Ni[e];if(!Wt[e])return e;var t=Wt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Zl)return Ni[e]=t[n];return e}var Jl=pi("animationend"),eu=pi("animationiteration"),tu=pi("animationstart"),nu=pi("transitionend"),ru=new Map,ps="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xt(e,t){ru.set(e,t),jt(t,[e])}for(var zi=0;zi<ps.length;zi++){var Fi=ps[zi],Wd=Fi.toLowerCase(),qd=Fi[0].toUpperCase()+Fi.slice(1);xt(Wd,"on"+qd)}xt(Jl,"onAnimationEnd");xt(eu,"onAnimationIteration");xt(tu,"onAnimationStart");xt("dblclick","onDoubleClick");xt("focusin","onFocus");xt("focusout","onBlur");xt(nu,"onTransitionEnd");ln("onMouseEnter",["mouseout","mouseover"]);ln("onMouseLeave",["mouseout","mouseover"]);ln("onPointerEnter",["pointerout","pointerover"]);ln("onPointerLeave",["pointerout","pointerover"]);jt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jt("onBeforeInput",["compositionend","keypress","textInput","paste"]);jt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Tn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Kd=new Set("cancel close invalid load scroll toggle".split(" ").concat(Tn));function fs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Wc(r,t,void 0,e),e.currentTarget=null}function iu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var a=r.length-1;0<=a;a--){var s=r[a],l=s.instance,p=s.currentTarget;if(s=s.listener,l!==o&&i.isPropagationStopped())break e;fs(i,s,p),o=l}else for(a=0;a<r.length;a++){if(s=r[a],l=s.instance,p=s.currentTarget,s=s.listener,l!==o&&i.isPropagationStopped())break e;fs(i,s,p),o=l}}}if(jr)throw e=fo,jr=!1,fo=null,e}function G(e,t){var n=t[xo];n===void 0&&(n=t[xo]=new Set);var r=e+"__bubble";n.has(r)||(ou(t,e,2,!1),n.add(r))}function _i(e,t,n){var r=0;t&&(r|=4),ou(n,e,r,t)}var yr="_reactListening"+Math.random().toString(36).slice(2);function qn(e){if(!e[yr]){e[yr]=!0,pl.forEach(function(n){n!=="selectionchange"&&(Kd.has(n)||_i(n,!1,e),_i(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[yr]||(t[yr]=!0,_i("selectionchange",!1,t))}}function ou(e,t,n,r){switch(Gl(t)){case 1:var i=ud;break;case 4:i=cd;break;default:i=oa}n=i.bind(null,t,n,e),i=void 0,!po||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Bi(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(a===4)for(a=r.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===i||l.nodeType===8&&l.parentNode===i))return;a=a.return}for(;s!==null;){if(a=Tt(s),a===null)return;if(l=a.tag,l===5||l===6){r=o=a;continue e}s=s.parentNode}}r=r.return}Al(function(){var p=o,g=ta(n),m=[];e:{var h=ru.get(e);if(h!==void 0){var k=sa,f=e;switch(e){case"keypress":if(Tr(n)===0)break e;case"keydown":case"keyup":k=Id;break;case"focusin":f="focus",k=Oi;break;case"focusout":f="blur",k=Oi;break;case"beforeblur":case"afterblur":k=Oi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=ts;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=fd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Ad;break;case Jl:case eu:case tu:k=gd;break;case nu:k=Td;break;case"scroll":k=dd;break;case"wheel":k=Od;break;case"copy":case"cut":case"paste":k=yd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=rs}var y=(t&4)!==0,O=!y&&e==="scroll",c=y?h!==null?h+"Capture":null:h;y=[];for(var u=p,d;u!==null;){d=u;var v=d.stateNode;if(d.tag===5&&v!==null&&(d=v,c!==null&&(v=Gn(u,c),v!=null&&y.push(Kn(u,v,d)))),O)break;u=u.return}0<y.length&&(h=new k(h,f,null,n,g),m.push({event:h,listeners:y}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",h&&n!==uo&&(f=n.relatedTarget||n.fromElement)&&(Tt(f)||f[et]))break e;if((k||h)&&(h=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,k?(f=n.relatedTarget||n.toElement,k=p,f=f?Tt(f):null,f!==null&&(O=Ut(f),f!==O||f.tag!==5&&f.tag!==6)&&(f=null)):(k=null,f=p),k!==f)){if(y=ts,v="onMouseLeave",c="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(y=rs,v="onPointerLeave",c="onPointerEnter",u="pointer"),O=k==null?h:qt(k),d=f==null?h:qt(f),h=new y(v,u+"leave",k,n,g),h.target=O,h.relatedTarget=d,v=null,Tt(g)===p&&(y=new y(c,u+"enter",f,n,g),y.target=d,y.relatedTarget=O,v=y),O=v,k&&f)t:{for(y=k,c=f,u=0,d=y;d;d=Gt(d))u++;for(d=0,v=c;v;v=Gt(v))d++;for(;0<u-d;)y=Gt(y),u--;for(;0<d-u;)c=Gt(c),d--;for(;u--;){if(y===c||c!==null&&y===c.alternate)break t;y=Gt(y),c=Gt(c)}y=null}else y=null;k!==null&&hs(m,h,k,y,!1),f!==null&&O!==null&&hs(m,O,f,y,!0)}}e:{if(h=p?qt(p):window,k=h.nodeName&&h.nodeName.toLowerCase(),k==="select"||k==="input"&&h.type==="file")var C=Bd;else if(as(h))if(ql)C=Vd;else{C=Ud;var I=jd}else(k=h.nodeName)&&k.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(C=Gd);if(C&&(C=C(e,p))){Wl(m,C,n,g);break e}I&&I(e,h,p),e==="focusout"&&(I=h._wrapperState)&&I.controlled&&h.type==="number"&&io(h,"number",h.value)}switch(I=p?qt(p):window,e){case"focusin":(as(I)||I.contentEditable==="true")&&(Ht=I,vo=p,Nn=null);break;case"focusout":Nn=vo=Ht=null;break;case"mousedown":yo=!0;break;case"contextmenu":case"mouseup":case"dragend":yo=!1,ds(m,n,g);break;case"selectionchange":if(Hd)break;case"keydown":case"keyup":ds(m,n,g)}var E;if(ua)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Qt?Ql(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&($l&&n.locale!=="ko"&&(Qt||T!=="onCompositionStart"?T==="onCompositionEnd"&&Qt&&(E=Vl()):(dt=g,aa="value"in dt?dt.value:dt.textContent,Qt=!0)),I=Qr(p,T),0<I.length&&(T=new ns(T,e,null,n,g),m.push({event:T,listeners:I}),E?T.data=E:(E=Hl(n),E!==null&&(T.data=E)))),(E=Ld?Nd(e,n):zd(e,n))&&(p=Qr(p,"onBeforeInput"),0<p.length&&(g=new ns("onBeforeInput","beforeinput",null,n,g),m.push({event:g,listeners:p}),g.data=E))}iu(m,t)})}function Kn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Qr(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=Gn(e,n),o!=null&&r.unshift(Kn(e,o,i)),o=Gn(e,t),o!=null&&r.push(Kn(e,o,i))),e=e.return}return r}function Gt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function hs(e,t,n,r,i){for(var o=t._reactName,a=[];n!==null&&n!==r;){var s=n,l=s.alternate,p=s.stateNode;if(l!==null&&l===r)break;s.tag===5&&p!==null&&(s=p,i?(l=Gn(n,o),l!=null&&a.unshift(Kn(n,l,s))):i||(l=Gn(n,o),l!=null&&a.push(Kn(n,l,s)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var Yd=/\r\n?/g,Xd=/\u0000|\uFFFD/g;function ms(e){return(typeof e=="string"?e:""+e).replace(Yd,`
`).replace(Xd,"")}function wr(e,t,n){if(t=ms(t),ms(e)!==t&&n)throw Error(w(425))}function Hr(){}var wo=null,So=null;function ko(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Co=typeof setTimeout=="function"?setTimeout:void 0,Zd=typeof clearTimeout=="function"?clearTimeout:void 0,gs=typeof Promise=="function"?Promise:void 0,Jd=typeof queueMicrotask=="function"?queueMicrotask:typeof gs<"u"?function(e){return gs.resolve(null).then(e).catch(ep)}:Co;function ep(e){setTimeout(function(){throw e})}function ji(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),Qn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Qn(t)}function gt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function vs(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var vn=Math.random().toString(36).slice(2),Qe="__reactFiber$"+vn,Yn="__reactProps$"+vn,et="__reactContainer$"+vn,xo="__reactEvents$"+vn,tp="__reactListeners$"+vn,np="__reactHandles$"+vn;function Tt(e){var t=e[Qe];if(t)return t;for(var n=e.parentNode;n;){if(t=n[et]||n[Qe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=vs(e);e!==null;){if(n=e[Qe])return n;e=vs(e)}return t}e=n,n=e.parentNode}return null}function ar(e){return e=e[Qe]||e[et],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function qt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(w(33))}function fi(e){return e[Yn]||null}var Mo=[],Kt=-1;function Mt(e){return{current:e}}function V(e){0>Kt||(e.current=Mo[Kt],Mo[Kt]=null,Kt--)}function j(e,t){Kt++,Mo[Kt]=e.current,e.current=t}var Ct={},ue=Mt(Ct),ve=Mt(!1),Nt=Ct;function un(e,t){var n=e.type.contextTypes;if(!n)return Ct;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function ye(e){return e=e.childContextTypes,e!=null}function Wr(){V(ve),V(ue)}function ys(e,t,n){if(ue.current!==Ct)throw Error(w(168));j(ue,t),j(ve,n)}function au(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(w(108,jc(e)||"Unknown",i));return q({},n,r)}function qr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ct,Nt=ue.current,j(ue,e),j(ve,ve.current),!0}function ws(e,t,n){var r=e.stateNode;if(!r)throw Error(w(169));n?(e=au(e,t,Nt),r.__reactInternalMemoizedMergedChildContext=e,V(ve),V(ue),j(ue,e)):V(ve),j(ve,n)}var Ke=null,hi=!1,Ui=!1;function su(e){Ke===null?Ke=[e]:Ke.push(e)}function rp(e){hi=!0,su(e)}function It(){if(!Ui&&Ke!==null){Ui=!0;var e=0,t=B;try{var n=Ke;for(B=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ke=null,hi=!1}catch(i){throw Ke!==null&&(Ke=Ke.slice(e+1)),Ol(na,It),i}finally{B=t,Ui=!1}}return null}var Yt=[],Xt=0,Kr=null,Yr=0,Ee=[],Pe=0,zt=null,Ye=1,Xe="";function At(e,t){Yt[Xt++]=Yr,Yt[Xt++]=Kr,Kr=e,Yr=t}function lu(e,t,n){Ee[Pe++]=Ye,Ee[Pe++]=Xe,Ee[Pe++]=zt,zt=e;var r=Ye;e=Xe;var i=32-_e(r)-1;r&=~(1<<i),n+=1;var o=32-_e(t)+i;if(30<o){var a=i-i%5;o=(r&(1<<a)-1).toString(32),r>>=a,i-=a,Ye=1<<32-_e(t)+i|n<<i|r,Xe=o+e}else Ye=1<<o|n<<i|r,Xe=e}function da(e){e.return!==null&&(At(e,1),lu(e,1,0))}function pa(e){for(;e===Kr;)Kr=Yt[--Xt],Yt[Xt]=null,Yr=Yt[--Xt],Yt[Xt]=null;for(;e===zt;)zt=Ee[--Pe],Ee[Pe]=null,Xe=Ee[--Pe],Ee[Pe]=null,Ye=Ee[--Pe],Ee[Pe]=null}var Ce=null,ke=null,$=!1,Fe=null;function uu(e,t){var n=Ae(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ss(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ce=e,ke=gt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ce=e,ke=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=zt!==null?{id:Ye,overflow:Xe}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ae(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ce=e,ke=null,!0):!1;default:return!1}}function Io(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Eo(e){if($){var t=ke;if(t){var n=t;if(!Ss(e,t)){if(Io(e))throw Error(w(418));t=gt(n.nextSibling);var r=Ce;t&&Ss(e,t)?uu(r,n):(e.flags=e.flags&-4097|2,$=!1,Ce=e)}}else{if(Io(e))throw Error(w(418));e.flags=e.flags&-4097|2,$=!1,Ce=e}}}function ks(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ce=e}function Sr(e){if(e!==Ce)return!1;if(!$)return ks(e),$=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ko(e.type,e.memoizedProps)),t&&(t=ke)){if(Io(e))throw cu(),Error(w(418));for(;t;)uu(e,t),t=gt(t.nextSibling)}if(ks(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(w(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ke=gt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ke=null}}else ke=Ce?gt(e.stateNode.nextSibling):null;return!0}function cu(){for(var e=ke;e;)e=gt(e.nextSibling)}function cn(){ke=Ce=null,$=!1}function fa(e){Fe===null?Fe=[e]:Fe.push(e)}var ip=rt.ReactCurrentBatchConfig;function Mn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(w(309));var r=n.stateNode}if(!r)throw Error(w(147,e));var i=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(a){var s=i.refs;a===null?delete s[o]:s[o]=a},t._stringRef=o,t)}if(typeof e!="string")throw Error(w(284));if(!n._owner)throw Error(w(290,e))}return e}function kr(e,t){throw e=Object.prototype.toString.call(t),Error(w(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Cs(e){var t=e._init;return t(e._payload)}function du(e){function t(c,u){if(e){var d=c.deletions;d===null?(c.deletions=[u],c.flags|=16):d.push(u)}}function n(c,u){if(!e)return null;for(;u!==null;)t(c,u),u=u.sibling;return null}function r(c,u){for(c=new Map;u!==null;)u.key!==null?c.set(u.key,u):c.set(u.index,u),u=u.sibling;return c}function i(c,u){return c=St(c,u),c.index=0,c.sibling=null,c}function o(c,u,d){return c.index=d,e?(d=c.alternate,d!==null?(d=d.index,d<u?(c.flags|=2,u):d):(c.flags|=2,u)):(c.flags|=1048576,u)}function a(c){return e&&c.alternate===null&&(c.flags|=2),c}function s(c,u,d,v){return u===null||u.tag!==6?(u=qi(d,c.mode,v),u.return=c,u):(u=i(u,d),u.return=c,u)}function l(c,u,d,v){var C=d.type;return C===$t?g(c,u,d.props.children,v,d.key):u!==null&&(u.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===st&&Cs(C)===u.type)?(v=i(u,d.props),v.ref=Mn(c,u,d),v.return=c,v):(v=Fr(d.type,d.key,d.props,null,c.mode,v),v.ref=Mn(c,u,d),v.return=c,v)}function p(c,u,d,v){return u===null||u.tag!==4||u.stateNode.containerInfo!==d.containerInfo||u.stateNode.implementation!==d.implementation?(u=Ki(d,c.mode,v),u.return=c,u):(u=i(u,d.children||[]),u.return=c,u)}function g(c,u,d,v,C){return u===null||u.tag!==7?(u=Lt(d,c.mode,v,C),u.return=c,u):(u=i(u,d),u.return=c,u)}function m(c,u,d){if(typeof u=="string"&&u!==""||typeof u=="number")return u=qi(""+u,c.mode,d),u.return=c,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case cr:return d=Fr(u.type,u.key,u.props,null,c.mode,d),d.ref=Mn(c,null,u),d.return=c,d;case Vt:return u=Ki(u,c.mode,d),u.return=c,u;case st:var v=u._init;return m(c,v(u._payload),d)}if(An(u)||wn(u))return u=Lt(u,c.mode,d,null),u.return=c,u;kr(c,u)}return null}function h(c,u,d,v){var C=u!==null?u.key:null;if(typeof d=="string"&&d!==""||typeof d=="number")return C!==null?null:s(c,u,""+d,v);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case cr:return d.key===C?l(c,u,d,v):null;case Vt:return d.key===C?p(c,u,d,v):null;case st:return C=d._init,h(c,u,C(d._payload),v)}if(An(d)||wn(d))return C!==null?null:g(c,u,d,v,null);kr(c,d)}return null}function k(c,u,d,v,C){if(typeof v=="string"&&v!==""||typeof v=="number")return c=c.get(d)||null,s(u,c,""+v,C);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case cr:return c=c.get(v.key===null?d:v.key)||null,l(u,c,v,C);case Vt:return c=c.get(v.key===null?d:v.key)||null,p(u,c,v,C);case st:var I=v._init;return k(c,u,d,I(v._payload),C)}if(An(v)||wn(v))return c=c.get(d)||null,g(u,c,v,C,null);kr(u,v)}return null}function f(c,u,d,v){for(var C=null,I=null,E=u,T=u=0,_=null;E!==null&&T<d.length;T++){E.index>T?(_=E,E=null):_=E.sibling;var R=h(c,E,d[T],v);if(R===null){E===null&&(E=_);break}e&&E&&R.alternate===null&&t(c,E),u=o(R,u,T),I===null?C=R:I.sibling=R,I=R,E=_}if(T===d.length)return n(c,E),$&&At(c,T),C;if(E===null){for(;T<d.length;T++)E=m(c,d[T],v),E!==null&&(u=o(E,u,T),I===null?C=E:I.sibling=E,I=E);return $&&At(c,T),C}for(E=r(c,E);T<d.length;T++)_=k(E,c,T,d[T],v),_!==null&&(e&&_.alternate!==null&&E.delete(_.key===null?T:_.key),u=o(_,u,T),I===null?C=_:I.sibling=_,I=_);return e&&E.forEach(function(ce){return t(c,ce)}),$&&At(c,T),C}function y(c,u,d,v){var C=wn(d);if(typeof C!="function")throw Error(w(150));if(d=C.call(d),d==null)throw Error(w(151));for(var I=C=null,E=u,T=u=0,_=null,R=d.next();E!==null&&!R.done;T++,R=d.next()){E.index>T?(_=E,E=null):_=E.sibling;var ce=h(c,E,R.value,v);if(ce===null){E===null&&(E=_);break}e&&E&&ce.alternate===null&&t(c,E),u=o(ce,u,T),I===null?C=ce:I.sibling=ce,I=ce,E=_}if(R.done)return n(c,E),$&&At(c,T),C;if(E===null){for(;!R.done;T++,R=d.next())R=m(c,R.value,v),R!==null&&(u=o(R,u,T),I===null?C=R:I.sibling=R,I=R);return $&&At(c,T),C}for(E=r(c,E);!R.done;T++,R=d.next())R=k(E,c,T,R.value,v),R!==null&&(e&&R.alternate!==null&&E.delete(R.key===null?T:R.key),u=o(R,u,T),I===null?C=R:I.sibling=R,I=R);return e&&E.forEach(function(Oe){return t(c,Oe)}),$&&At(c,T),C}function O(c,u,d,v){if(typeof d=="object"&&d!==null&&d.type===$t&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case cr:e:{for(var C=d.key,I=u;I!==null;){if(I.key===C){if(C=d.type,C===$t){if(I.tag===7){n(c,I.sibling),u=i(I,d.props.children),u.return=c,c=u;break e}}else if(I.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===st&&Cs(C)===I.type){n(c,I.sibling),u=i(I,d.props),u.ref=Mn(c,I,d),u.return=c,c=u;break e}n(c,I);break}else t(c,I);I=I.sibling}d.type===$t?(u=Lt(d.props.children,c.mode,v,d.key),u.return=c,c=u):(v=Fr(d.type,d.key,d.props,null,c.mode,v),v.ref=Mn(c,u,d),v.return=c,c=v)}return a(c);case Vt:e:{for(I=d.key;u!==null;){if(u.key===I)if(u.tag===4&&u.stateNode.containerInfo===d.containerInfo&&u.stateNode.implementation===d.implementation){n(c,u.sibling),u=i(u,d.children||[]),u.return=c,c=u;break e}else{n(c,u);break}else t(c,u);u=u.sibling}u=Ki(d,c.mode,v),u.return=c,c=u}return a(c);case st:return I=d._init,O(c,u,I(d._payload),v)}if(An(d))return f(c,u,d,v);if(wn(d))return y(c,u,d,v);kr(c,d)}return typeof d=="string"&&d!==""||typeof d=="number"?(d=""+d,u!==null&&u.tag===6?(n(c,u.sibling),u=i(u,d),u.return=c,c=u):(n(c,u),u=qi(d,c.mode,v),u.return=c,c=u),a(c)):n(c,u)}return O}var dn=du(!0),pu=du(!1),Xr=Mt(null),Zr=null,Zt=null,ha=null;function ma(){ha=Zt=Zr=null}function ga(e){var t=Xr.current;V(Xr),e._currentValue=t}function Po(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function an(e,t){Zr=e,ha=Zt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ge=!0),e.firstContext=null)}function Te(e){var t=e._currentValue;if(ha!==e)if(e={context:e,memoizedValue:t,next:null},Zt===null){if(Zr===null)throw Error(w(308));Zt=e,Zr.dependencies={lanes:0,firstContext:e}}else Zt=Zt.next=e;return t}var bt=null;function va(e){bt===null?bt=[e]:bt.push(e)}function fu(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,va(t)):(n.next=i.next,i.next=n),t.interleaved=n,tt(e,r)}function tt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var lt=!1;function ya(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ze(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function vt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,F&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,tt(e,n)}return i=r.interleaved,i===null?(t.next=t,va(r)):(t.next=i.next,i.next=t),r.interleaved=t,tt(e,n)}function br(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ra(e,n)}}function xs(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=a:o=o.next=a,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Jr(e,t,n,r){var i=e.updateQueue;lt=!1;var o=i.firstBaseUpdate,a=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var l=s,p=l.next;l.next=null,a===null?o=p:a.next=p,a=l;var g=e.alternate;g!==null&&(g=g.updateQueue,s=g.lastBaseUpdate,s!==a&&(s===null?g.firstBaseUpdate=p:s.next=p,g.lastBaseUpdate=l))}if(o!==null){var m=i.baseState;a=0,g=p=l=null,s=o;do{var h=s.lane,k=s.eventTime;if((r&h)===h){g!==null&&(g=g.next={eventTime:k,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var f=e,y=s;switch(h=t,k=n,y.tag){case 1:if(f=y.payload,typeof f=="function"){m=f.call(k,m,h);break e}m=f;break e;case 3:f.flags=f.flags&-65537|128;case 0:if(f=y.payload,h=typeof f=="function"?f.call(k,m,h):f,h==null)break e;m=q({},m,h);break e;case 2:lt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[s]:h.push(s))}else k={eventTime:k,lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},g===null?(p=g=k,l=m):g=g.next=k,a|=h;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;h=s,s=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(g===null&&(l=m),i.baseState=l,i.firstBaseUpdate=p,i.lastBaseUpdate=g,t=i.shared.interleaved,t!==null){i=t;do a|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);_t|=a,e.lanes=a,e.memoizedState=m}}function Ms(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(w(191,i));i.call(r)}}}var sr={},We=Mt(sr),Xn=Mt(sr),Zn=Mt(sr);function Ot(e){if(e===sr)throw Error(w(174));return e}function wa(e,t){switch(j(Zn,t),j(Xn,e),j(We,sr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ao(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ao(t,e)}V(We),j(We,t)}function pn(){V(We),V(Xn),V(Zn)}function mu(e){Ot(Zn.current);var t=Ot(We.current),n=ao(t,e.type);t!==n&&(j(Xn,e),j(We,n))}function Sa(e){Xn.current===e&&(V(We),V(Xn))}var H=Mt(0);function ei(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Gi=[];function ka(){for(var e=0;e<Gi.length;e++)Gi[e]._workInProgressVersionPrimary=null;Gi.length=0}var Or=rt.ReactCurrentDispatcher,Vi=rt.ReactCurrentBatchConfig,Ft=0,W=null,Z=null,te=null,ti=!1,zn=!1,Jn=0,op=0;function ae(){throw Error(w(321))}function Ca(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!je(e[n],t[n]))return!1;return!0}function xa(e,t,n,r,i,o){if(Ft=o,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Or.current=e===null||e.memoizedState===null?up:cp,e=n(r,i),zn){o=0;do{if(zn=!1,Jn=0,25<=o)throw Error(w(301));o+=1,te=Z=null,t.updateQueue=null,Or.current=dp,e=n(r,i)}while(zn)}if(Or.current=ni,t=Z!==null&&Z.next!==null,Ft=0,te=Z=W=null,ti=!1,t)throw Error(w(300));return e}function Ma(){var e=Jn!==0;return Jn=0,e}function $e(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return te===null?W.memoizedState=te=e:te=te.next=e,te}function be(){if(Z===null){var e=W.alternate;e=e!==null?e.memoizedState:null}else e=Z.next;var t=te===null?W.memoizedState:te.next;if(t!==null)te=t,Z=e;else{if(e===null)throw Error(w(310));Z=e,e={memoizedState:Z.memoizedState,baseState:Z.baseState,baseQueue:Z.baseQueue,queue:Z.queue,next:null},te===null?W.memoizedState=te=e:te=te.next=e}return te}function er(e,t){return typeof t=="function"?t(e):t}function $i(e){var t=be(),n=t.queue;if(n===null)throw Error(w(311));n.lastRenderedReducer=e;var r=Z,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var a=i.next;i.next=o.next,o.next=a}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var s=a=null,l=null,p=o;do{var g=p.lane;if((Ft&g)===g)l!==null&&(l=l.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var m={lane:g,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};l===null?(s=l=m,a=r):l=l.next=m,W.lanes|=g,_t|=g}p=p.next}while(p!==null&&p!==o);l===null?a=r:l.next=s,je(r,t.memoizedState)||(ge=!0),t.memoizedState=r,t.baseState=a,t.baseQueue=l,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do o=i.lane,W.lanes|=o,_t|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Qi(e){var t=be(),n=t.queue;if(n===null)throw Error(w(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var a=i=i.next;do o=e(o,a.action),a=a.next;while(a!==i);je(o,t.memoizedState)||(ge=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function gu(){}function vu(e,t){var n=W,r=be(),i=t(),o=!je(r.memoizedState,i);if(o&&(r.memoizedState=i,ge=!0),r=r.queue,Ia(Su.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||te!==null&&te.memoizedState.tag&1){if(n.flags|=2048,tr(9,wu.bind(null,n,r,i,t),void 0,null),ne===null)throw Error(w(349));Ft&30||yu(n,t,i)}return i}function yu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=W.updateQueue,t===null?(t={lastEffect:null,stores:null},W.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function wu(e,t,n,r){t.value=n,t.getSnapshot=r,ku(t)&&Cu(e)}function Su(e,t,n){return n(function(){ku(t)&&Cu(e)})}function ku(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!je(e,n)}catch{return!0}}function Cu(e){var t=tt(e,1);t!==null&&Be(t,e,1,-1)}function Is(e){var t=$e();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:er,lastRenderedState:e},t.queue=e,e=e.dispatch=lp.bind(null,W,e),[t.memoizedState,e]}function tr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=W.updateQueue,t===null?(t={lastEffect:null,stores:null},W.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function xu(){return be().memoizedState}function Rr(e,t,n,r){var i=$e();W.flags|=e,i.memoizedState=tr(1|t,n,void 0,r===void 0?null:r)}function mi(e,t,n,r){var i=be();r=r===void 0?null:r;var o=void 0;if(Z!==null){var a=Z.memoizedState;if(o=a.destroy,r!==null&&Ca(r,a.deps)){i.memoizedState=tr(t,n,o,r);return}}W.flags|=e,i.memoizedState=tr(1|t,n,o,r)}function Es(e,t){return Rr(8390656,8,e,t)}function Ia(e,t){return mi(2048,8,e,t)}function Mu(e,t){return mi(4,2,e,t)}function Iu(e,t){return mi(4,4,e,t)}function Eu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Pu(e,t,n){return n=n!=null?n.concat([e]):null,mi(4,4,Eu.bind(null,t,e),n)}function Ea(){}function Au(e,t){var n=be();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ca(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Du(e,t){var n=be();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ca(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Tu(e,t,n){return Ft&21?(je(n,t)||(n=Nl(),W.lanes|=n,_t|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ge=!0),e.memoizedState=n)}function ap(e,t){var n=B;B=n!==0&&4>n?n:4,e(!0);var r=Vi.transition;Vi.transition={};try{e(!1),t()}finally{B=n,Vi.transition=r}}function bu(){return be().memoizedState}function sp(e,t,n){var r=wt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ou(e))Ru(t,n);else if(n=fu(e,t,n,r),n!==null){var i=pe();Be(n,e,r,i),Lu(n,t,r)}}function lp(e,t,n){var r=wt(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ou(e))Ru(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var a=t.lastRenderedState,s=o(a,n);if(i.hasEagerState=!0,i.eagerState=s,je(s,a)){var l=t.interleaved;l===null?(i.next=i,va(t)):(i.next=l.next,l.next=i),t.interleaved=i;return}}catch{}finally{}n=fu(e,t,i,r),n!==null&&(i=pe(),Be(n,e,r,i),Lu(n,t,r))}}function Ou(e){var t=e.alternate;return e===W||t!==null&&t===W}function Ru(e,t){zn=ti=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Lu(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ra(e,n)}}var ni={readContext:Te,useCallback:ae,useContext:ae,useEffect:ae,useImperativeHandle:ae,useInsertionEffect:ae,useLayoutEffect:ae,useMemo:ae,useReducer:ae,useRef:ae,useState:ae,useDebugValue:ae,useDeferredValue:ae,useTransition:ae,useMutableSource:ae,useSyncExternalStore:ae,useId:ae,unstable_isNewReconciler:!1},up={readContext:Te,useCallback:function(e,t){return $e().memoizedState=[e,t===void 0?null:t],e},useContext:Te,useEffect:Es,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Rr(4194308,4,Eu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Rr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Rr(4,2,e,t)},useMemo:function(e,t){var n=$e();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=$e();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=sp.bind(null,W,e),[r.memoizedState,e]},useRef:function(e){var t=$e();return e={current:e},t.memoizedState=e},useState:Is,useDebugValue:Ea,useDeferredValue:function(e){return $e().memoizedState=e},useTransition:function(){var e=Is(!1),t=e[0];return e=ap.bind(null,e[1]),$e().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=W,i=$e();if($){if(n===void 0)throw Error(w(407));n=n()}else{if(n=t(),ne===null)throw Error(w(349));Ft&30||yu(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Es(Su.bind(null,r,o,e),[e]),r.flags|=2048,tr(9,wu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=$e(),t=ne.identifierPrefix;if($){var n=Xe,r=Ye;n=(r&~(1<<32-_e(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Jn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=op++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},cp={readContext:Te,useCallback:Au,useContext:Te,useEffect:Ia,useImperativeHandle:Pu,useInsertionEffect:Mu,useLayoutEffect:Iu,useMemo:Du,useReducer:$i,useRef:xu,useState:function(){return $i(er)},useDebugValue:Ea,useDeferredValue:function(e){var t=be();return Tu(t,Z.memoizedState,e)},useTransition:function(){var e=$i(er)[0],t=be().memoizedState;return[e,t]},useMutableSource:gu,useSyncExternalStore:vu,useId:bu,unstable_isNewReconciler:!1},dp={readContext:Te,useCallback:Au,useContext:Te,useEffect:Ia,useImperativeHandle:Pu,useInsertionEffect:Mu,useLayoutEffect:Iu,useMemo:Du,useReducer:Qi,useRef:xu,useState:function(){return Qi(er)},useDebugValue:Ea,useDeferredValue:function(e){var t=be();return Z===null?t.memoizedState=e:Tu(t,Z.memoizedState,e)},useTransition:function(){var e=Qi(er)[0],t=be().memoizedState;return[e,t]},useMutableSource:gu,useSyncExternalStore:vu,useId:bu,unstable_isNewReconciler:!1};function Ne(e,t){if(e&&e.defaultProps){t=q({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ao(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var gi={isMounted:function(e){return(e=e._reactInternals)?Ut(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pe(),i=wt(e),o=Ze(r,i);o.payload=t,n!=null&&(o.callback=n),t=vt(e,o,i),t!==null&&(Be(t,e,i,r),br(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pe(),i=wt(e),o=Ze(r,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=vt(e,o,i),t!==null&&(Be(t,e,i,r),br(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pe(),r=wt(e),i=Ze(n,r);i.tag=2,t!=null&&(i.callback=t),t=vt(e,i,r),t!==null&&(Be(t,e,r,n),br(t,e,r))}};function Ps(e,t,n,r,i,o,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,a):t.prototype&&t.prototype.isPureReactComponent?!Wn(n,r)||!Wn(i,o):!0}function Nu(e,t,n){var r=!1,i=Ct,o=t.contextType;return typeof o=="object"&&o!==null?o=Te(o):(i=ye(t)?Nt:ue.current,r=t.contextTypes,o=(r=r!=null)?un(e,i):Ct),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=gi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function As(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&gi.enqueueReplaceState(t,t.state,null)}function Do(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},ya(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=Te(o):(o=ye(t)?Nt:ue.current,i.context=un(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Ao(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&gi.enqueueReplaceState(i,i.state,null),Jr(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function fn(e,t){try{var n="",r=t;do n+=Bc(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function Hi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function To(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var pp=typeof WeakMap=="function"?WeakMap:Map;function zu(e,t,n){n=Ze(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ii||(ii=!0,jo=r),To(e,t)},n}function Fu(e,t,n){n=Ze(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){To(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){To(e,t),typeof r!="function"&&(yt===null?yt=new Set([this]):yt.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function Ds(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new pp;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Ep.bind(null,e,t,n),t.then(e,e))}function Ts(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function bs(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ze(-1,1),t.tag=2,vt(n,t,1))),n.lanes|=1),e)}var fp=rt.ReactCurrentOwner,ge=!1;function de(e,t,n,r){t.child=e===null?pu(t,null,n,r):dn(t,e.child,n,r)}function Os(e,t,n,r,i){n=n.render;var o=t.ref;return an(t,i),r=xa(e,t,n,r,o,i),n=Ma(),e!==null&&!ge?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,nt(e,t,i)):($&&n&&da(t),t.flags|=1,de(e,t,r,i),t.child)}function Rs(e,t,n,r,i){if(e===null){var o=n.type;return typeof o=="function"&&!La(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,_u(e,t,o,r,i)):(e=Fr(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&i)){var a=o.memoizedProps;if(n=n.compare,n=n!==null?n:Wn,n(a,r)&&e.ref===t.ref)return nt(e,t,i)}return t.flags|=1,e=St(o,r),e.ref=t.ref,e.return=t,t.child=e}function _u(e,t,n,r,i){if(e!==null){var o=e.memoizedProps;if(Wn(o,r)&&e.ref===t.ref)if(ge=!1,t.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(ge=!0);else return t.lanes=e.lanes,nt(e,t,i)}return bo(e,t,n,r,i)}function Bu(e,t,n){var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},j(en,Se),Se|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,j(en,Se),Se|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,j(en,Se),Se|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,j(en,Se),Se|=r;return de(e,t,i,n),t.child}function ju(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function bo(e,t,n,r,i){var o=ye(n)?Nt:ue.current;return o=un(t,o),an(t,i),n=xa(e,t,n,r,o,i),r=Ma(),e!==null&&!ge?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,nt(e,t,i)):($&&r&&da(t),t.flags|=1,de(e,t,n,i),t.child)}function Ls(e,t,n,r,i){if(ye(n)){var o=!0;qr(t)}else o=!1;if(an(t,i),t.stateNode===null)Lr(e,t),Nu(t,n,r),Do(t,n,r,i),r=!0;else if(e===null){var a=t.stateNode,s=t.memoizedProps;a.props=s;var l=a.context,p=n.contextType;typeof p=="object"&&p!==null?p=Te(p):(p=ye(n)?Nt:ue.current,p=un(t,p));var g=n.getDerivedStateFromProps,m=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function";m||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s!==r||l!==p)&&As(t,a,r,p),lt=!1;var h=t.memoizedState;a.state=h,Jr(t,r,a,i),l=t.memoizedState,s!==r||h!==l||ve.current||lt?(typeof g=="function"&&(Ao(t,n,g,r),l=t.memoizedState),(s=lt||Ps(t,n,s,r,h,l,p))?(m||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=p,r=s):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,hu(e,t),s=t.memoizedProps,p=t.type===t.elementType?s:Ne(t.type,s),a.props=p,m=t.pendingProps,h=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Te(l):(l=ye(n)?Nt:ue.current,l=un(t,l));var k=n.getDerivedStateFromProps;(g=typeof k=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s!==m||h!==l)&&As(t,a,r,l),lt=!1,h=t.memoizedState,a.state=h,Jr(t,r,a,i);var f=t.memoizedState;s!==m||h!==f||ve.current||lt?(typeof k=="function"&&(Ao(t,n,k,r),f=t.memoizedState),(p=lt||Ps(t,n,p,r,h,f,l)||!1)?(g||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,f,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,f,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=f),a.props=r,a.state=f,a.context=l,r=p):(typeof a.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return Oo(e,t,n,r,o,i)}function Oo(e,t,n,r,i,o){ju(e,t);var a=(t.flags&128)!==0;if(!r&&!a)return i&&ws(t,n,!1),nt(e,t,o);r=t.stateNode,fp.current=t;var s=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&a?(t.child=dn(t,e.child,null,o),t.child=dn(t,null,s,o)):de(e,t,s,o),t.memoizedState=r.state,i&&ws(t,n,!0),t.child}function Uu(e){var t=e.stateNode;t.pendingContext?ys(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ys(e,t.context,!1),wa(e,t.containerInfo)}function Ns(e,t,n,r,i){return cn(),fa(i),t.flags|=256,de(e,t,n,r),t.child}var Ro={dehydrated:null,treeContext:null,retryLane:0};function Lo(e){return{baseLanes:e,cachePool:null,transitions:null}}function Gu(e,t,n){var r=t.pendingProps,i=H.current,o=!1,a=(t.flags&128)!==0,s;if((s=a)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),j(H,i&1),e===null)return Eo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=r.children,e=r.fallback,o?(r=t.mode,o=t.child,a={mode:"hidden",children:a},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=a):o=wi(a,r,0,null),e=Lt(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Lo(n),t.memoizedState=Ro,e):Pa(t,a));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return hp(e,t,a,r,s,i,n);if(o){o=r.fallback,a=t.mode,i=e.child,s=i.sibling;var l={mode:"hidden",children:r.children};return!(a&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=St(i,l),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?o=St(s,o):(o=Lt(o,a,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,a=e.child.memoizedState,a=a===null?Lo(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},o.memoizedState=a,o.childLanes=e.childLanes&~n,t.memoizedState=Ro,r}return o=e.child,e=o.sibling,r=St(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Pa(e,t){return t=wi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Cr(e,t,n,r){return r!==null&&fa(r),dn(t,e.child,null,n),e=Pa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function hp(e,t,n,r,i,o,a){if(n)return t.flags&256?(t.flags&=-257,r=Hi(Error(w(422))),Cr(e,t,a,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=wi({mode:"visible",children:r.children},i,0,null),o=Lt(o,i,a,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&dn(t,e.child,null,a),t.child.memoizedState=Lo(a),t.memoizedState=Ro,o);if(!(t.mode&1))return Cr(e,t,a,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,o=Error(w(419)),r=Hi(o,r,void 0),Cr(e,t,a,r)}if(s=(a&e.childLanes)!==0,ge||s){if(r=ne,r!==null){switch(a&-a){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|a)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,tt(e,i),Be(r,e,i,-1))}return Ra(),r=Hi(Error(w(421))),Cr(e,t,a,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Pp.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,ke=gt(i.nextSibling),Ce=t,$=!0,Fe=null,e!==null&&(Ee[Pe++]=Ye,Ee[Pe++]=Xe,Ee[Pe++]=zt,Ye=e.id,Xe=e.overflow,zt=t),t=Pa(t,r.children),t.flags|=4096,t)}function zs(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Po(e.return,t,n)}function Wi(e,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function Vu(e,t,n){var r=t.pendingProps,i=r.revealOrder,o=r.tail;if(de(e,t,r.children,n),r=H.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zs(e,n,t);else if(e.tag===19)zs(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(j(H,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&ei(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Wi(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ei(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Wi(t,!0,n,null,o);break;case"together":Wi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Lr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function nt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),_t|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(w(153));if(t.child!==null){for(e=t.child,n=St(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=St(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function mp(e,t,n){switch(t.tag){case 3:Uu(t),cn();break;case 5:mu(t);break;case 1:ye(t.type)&&qr(t);break;case 4:wa(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;j(Xr,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(j(H,H.current&1),t.flags|=128,null):n&t.child.childLanes?Gu(e,t,n):(j(H,H.current&1),e=nt(e,t,n),e!==null?e.sibling:null);j(H,H.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Vu(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),j(H,H.current),r)break;return null;case 22:case 23:return t.lanes=0,Bu(e,t,n)}return nt(e,t,n)}var $u,No,Qu,Hu;$u=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};No=function(){};Qu=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Ot(We.current);var o=null;switch(n){case"input":i=no(e,i),r=no(e,r),o=[];break;case"select":i=q({},i,{value:void 0}),r=q({},r,{value:void 0}),o=[];break;case"textarea":i=oo(e,i),r=oo(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Hr)}so(n,r);var a;n=null;for(p in i)if(!r.hasOwnProperty(p)&&i.hasOwnProperty(p)&&i[p]!=null)if(p==="style"){var s=i[p];for(a in s)s.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(jn.hasOwnProperty(p)?o||(o=[]):(o=o||[]).push(p,null));for(p in r){var l=r[p];if(s=i!=null?i[p]:void 0,r.hasOwnProperty(p)&&l!==s&&(l!=null||s!=null))if(p==="style")if(s){for(a in s)!s.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&s[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(o||(o=[]),o.push(p,n)),n=l;else p==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(o=o||[]).push(p,l)):p==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(p,""+l):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(jn.hasOwnProperty(p)?(l!=null&&p==="onScroll"&&G("scroll",e),o||s===l||(o=[])):(o=o||[]).push(p,l))}n&&(o=o||[]).push("style",n);var p=o;(t.updateQueue=p)&&(t.flags|=4)}};Hu=function(e,t,n,r){n!==r&&(t.flags|=4)};function In(e,t){if(!$)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function se(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function gp(e,t,n){var r=t.pendingProps;switch(pa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return se(t),null;case 1:return ye(t.type)&&Wr(),se(t),null;case 3:return r=t.stateNode,pn(),V(ve),V(ue),ka(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Sr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Fe!==null&&(Vo(Fe),Fe=null))),No(e,t),se(t),null;case 5:Sa(t);var i=Ot(Zn.current);if(n=t.type,e!==null&&t.stateNode!=null)Qu(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(w(166));return se(t),null}if(e=Ot(We.current),Sr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Qe]=t,r[Yn]=o,e=(t.mode&1)!==0,n){case"dialog":G("cancel",r),G("close",r);break;case"iframe":case"object":case"embed":G("load",r);break;case"video":case"audio":for(i=0;i<Tn.length;i++)G(Tn[i],r);break;case"source":G("error",r);break;case"img":case"image":case"link":G("error",r),G("load",r);break;case"details":G("toggle",r);break;case"input":Qa(r,o),G("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},G("invalid",r);break;case"textarea":Wa(r,o),G("invalid",r)}so(n,o),i=null;for(var a in o)if(o.hasOwnProperty(a)){var s=o[a];a==="children"?typeof s=="string"?r.textContent!==s&&(o.suppressHydrationWarning!==!0&&wr(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(o.suppressHydrationWarning!==!0&&wr(r.textContent,s,e),i=["children",""+s]):jn.hasOwnProperty(a)&&s!=null&&a==="onScroll"&&G("scroll",r)}switch(n){case"input":dr(r),Ha(r,o,!0);break;case"textarea":dr(r),qa(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Hr)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{a=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Sl(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(n,{is:r.is}):(e=a.createElement(n),n==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,n),e[Qe]=t,e[Yn]=r,$u(e,t,!1,!1),t.stateNode=e;e:{switch(a=lo(n,r),n){case"dialog":G("cancel",e),G("close",e),i=r;break;case"iframe":case"object":case"embed":G("load",e),i=r;break;case"video":case"audio":for(i=0;i<Tn.length;i++)G(Tn[i],e);i=r;break;case"source":G("error",e),i=r;break;case"img":case"image":case"link":G("error",e),G("load",e),i=r;break;case"details":G("toggle",e),i=r;break;case"input":Qa(e,r),i=no(e,r),G("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=q({},r,{value:void 0}),G("invalid",e);break;case"textarea":Wa(e,r),i=oo(e,r),G("invalid",e);break;default:i=r}so(n,i),s=i;for(o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="style"?xl(e,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&kl(e,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Un(e,l):typeof l=="number"&&Un(e,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(jn.hasOwnProperty(o)?l!=null&&o==="onScroll"&&G("scroll",e):l!=null&&Xo(e,o,l,a))}switch(n){case"input":dr(e),Ha(e,r,!1);break;case"textarea":dr(e),qa(e);break;case"option":r.value!=null&&e.setAttribute("value",""+kt(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?tn(e,!!r.multiple,o,!1):r.defaultValue!=null&&tn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Hr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return se(t),null;case 6:if(e&&t.stateNode!=null)Hu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(w(166));if(n=Ot(Zn.current),Ot(We.current),Sr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Qe]=t,(o=r.nodeValue!==n)&&(e=Ce,e!==null))switch(e.tag){case 3:wr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&wr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Qe]=t,t.stateNode=r}return se(t),null;case 13:if(V(H),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if($&&ke!==null&&t.mode&1&&!(t.flags&128))cu(),cn(),t.flags|=98560,o=!1;else if(o=Sr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(w(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(w(317));o[Qe]=t}else cn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;se(t),o=!1}else Fe!==null&&(Vo(Fe),Fe=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||H.current&1?J===0&&(J=3):Ra())),t.updateQueue!==null&&(t.flags|=4),se(t),null);case 4:return pn(),No(e,t),e===null&&qn(t.stateNode.containerInfo),se(t),null;case 10:return ga(t.type._context),se(t),null;case 17:return ye(t.type)&&Wr(),se(t),null;case 19:if(V(H),o=t.memoizedState,o===null)return se(t),null;if(r=(t.flags&128)!==0,a=o.rendering,a===null)if(r)In(o,!1);else{if(J!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=ei(e),a!==null){for(t.flags|=128,In(o,!1),r=a.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,a=o.alternate,a===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=a.childLanes,o.lanes=a.lanes,o.child=a.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=a.memoizedProps,o.memoizedState=a.memoizedState,o.updateQueue=a.updateQueue,o.type=a.type,e=a.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return j(H,H.current&1|2),t.child}e=e.sibling}o.tail!==null&&Y()>hn&&(t.flags|=128,r=!0,In(o,!1),t.lanes=4194304)}else{if(!r)if(e=ei(a),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),In(o,!0),o.tail===null&&o.tailMode==="hidden"&&!a.alternate&&!$)return se(t),null}else 2*Y()-o.renderingStartTime>hn&&n!==1073741824&&(t.flags|=128,r=!0,In(o,!1),t.lanes=4194304);o.isBackwards?(a.sibling=t.child,t.child=a):(n=o.last,n!==null?n.sibling=a:t.child=a,o.last=a)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Y(),t.sibling=null,n=H.current,j(H,r?n&1|2:n&1),t):(se(t),null);case 22:case 23:return Oa(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Se&1073741824&&(se(t),t.subtreeFlags&6&&(t.flags|=8192)):se(t),null;case 24:return null;case 25:return null}throw Error(w(156,t.tag))}function vp(e,t){switch(pa(t),t.tag){case 1:return ye(t.type)&&Wr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return pn(),V(ve),V(ue),ka(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Sa(t),null;case 13:if(V(H),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(w(340));cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return V(H),null;case 4:return pn(),null;case 10:return ga(t.type._context),null;case 22:case 23:return Oa(),null;case 24:return null;default:return null}}var xr=!1,le=!1,yp=typeof WeakSet=="function"?WeakSet:Set,A=null;function Jt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){K(e,t,r)}else n.current=null}function zo(e,t,n){try{n()}catch(r){K(e,t,r)}}var Fs=!1;function wp(e,t){if(wo=Vr,e=Xl(),ca(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var a=0,s=-1,l=-1,p=0,g=0,m=e,h=null;t:for(;;){for(var k;m!==n||i!==0&&m.nodeType!==3||(s=a+i),m!==o||r!==0&&m.nodeType!==3||(l=a+r),m.nodeType===3&&(a+=m.nodeValue.length),(k=m.firstChild)!==null;)h=m,m=k;for(;;){if(m===e)break t;if(h===n&&++p===i&&(s=a),h===o&&++g===r&&(l=a),(k=m.nextSibling)!==null)break;m=h,h=m.parentNode}m=k}n=s===-1||l===-1?null:{start:s,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(So={focusedElem:e,selectionRange:n},Vr=!1,A=t;A!==null;)if(t=A,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,A=e;else for(;A!==null;){t=A;try{var f=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(f!==null){var y=f.memoizedProps,O=f.memoizedState,c=t.stateNode,u=c.getSnapshotBeforeUpdate(t.elementType===t.type?y:Ne(t.type,y),O);c.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var d=t.stateNode.containerInfo;d.nodeType===1?d.textContent="":d.nodeType===9&&d.documentElement&&d.removeChild(d.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(w(163))}}catch(v){K(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,A=e;break}A=t.return}return f=Fs,Fs=!1,f}function Fn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&zo(t,n,o)}i=i.next}while(i!==r)}}function vi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Fo(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Wu(e){var t=e.alternate;t!==null&&(e.alternate=null,Wu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Qe],delete t[Yn],delete t[xo],delete t[tp],delete t[np])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function qu(e){return e.tag===5||e.tag===3||e.tag===4}function _s(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||qu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _o(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Hr));else if(r!==4&&(e=e.child,e!==null))for(_o(e,t,n),e=e.sibling;e!==null;)_o(e,t,n),e=e.sibling}function Bo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Bo(e,t,n),e=e.sibling;e!==null;)Bo(e,t,n),e=e.sibling}var re=null,ze=!1;function ot(e,t,n){for(n=n.child;n!==null;)Ku(e,t,n),n=n.sibling}function Ku(e,t,n){if(He&&typeof He.onCommitFiberUnmount=="function")try{He.onCommitFiberUnmount(ui,n)}catch{}switch(n.tag){case 5:le||Jt(n,t);case 6:var r=re,i=ze;re=null,ot(e,t,n),re=r,ze=i,re!==null&&(ze?(e=re,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):re.removeChild(n.stateNode));break;case 18:re!==null&&(ze?(e=re,n=n.stateNode,e.nodeType===8?ji(e.parentNode,n):e.nodeType===1&&ji(e,n),Qn(e)):ji(re,n.stateNode));break;case 4:r=re,i=ze,re=n.stateNode.containerInfo,ze=!0,ot(e,t,n),re=r,ze=i;break;case 0:case 11:case 14:case 15:if(!le&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,a=o.destroy;o=o.tag,a!==void 0&&(o&2||o&4)&&zo(n,t,a),i=i.next}while(i!==r)}ot(e,t,n);break;case 1:if(!le&&(Jt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){K(n,t,s)}ot(e,t,n);break;case 21:ot(e,t,n);break;case 22:n.mode&1?(le=(r=le)||n.memoizedState!==null,ot(e,t,n),le=r):ot(e,t,n);break;default:ot(e,t,n)}}function Bs(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new yp),t.forEach(function(r){var i=Ap.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Le(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,a=t,s=a;e:for(;s!==null;){switch(s.tag){case 5:re=s.stateNode,ze=!1;break e;case 3:re=s.stateNode.containerInfo,ze=!0;break e;case 4:re=s.stateNode.containerInfo,ze=!0;break e}s=s.return}if(re===null)throw Error(w(160));Ku(o,a,i),re=null,ze=!1;var l=i.alternate;l!==null&&(l.return=null),i.return=null}catch(p){K(i,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Yu(t,e),t=t.sibling}function Yu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Le(t,e),Ge(e),r&4){try{Fn(3,e,e.return),vi(3,e)}catch(y){K(e,e.return,y)}try{Fn(5,e,e.return)}catch(y){K(e,e.return,y)}}break;case 1:Le(t,e),Ge(e),r&512&&n!==null&&Jt(n,n.return);break;case 5:if(Le(t,e),Ge(e),r&512&&n!==null&&Jt(n,n.return),e.flags&32){var i=e.stateNode;try{Un(i,"")}catch(y){K(e,e.return,y)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,a=n!==null?n.memoizedProps:o,s=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{s==="input"&&o.type==="radio"&&o.name!=null&&yl(i,o),lo(s,a);var p=lo(s,o);for(a=0;a<l.length;a+=2){var g=l[a],m=l[a+1];g==="style"?xl(i,m):g==="dangerouslySetInnerHTML"?kl(i,m):g==="children"?Un(i,m):Xo(i,g,m,p)}switch(s){case"input":ro(i,o);break;case"textarea":wl(i,o);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var k=o.value;k!=null?tn(i,!!o.multiple,k,!1):h!==!!o.multiple&&(o.defaultValue!=null?tn(i,!!o.multiple,o.defaultValue,!0):tn(i,!!o.multiple,o.multiple?[]:"",!1))}i[Yn]=o}catch(y){K(e,e.return,y)}}break;case 6:if(Le(t,e),Ge(e),r&4){if(e.stateNode===null)throw Error(w(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(y){K(e,e.return,y)}}break;case 3:if(Le(t,e),Ge(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Qn(t.containerInfo)}catch(y){K(e,e.return,y)}break;case 4:Le(t,e),Ge(e);break;case 13:Le(t,e),Ge(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(Ta=Y())),r&4&&Bs(e);break;case 22:if(g=n!==null&&n.memoizedState!==null,e.mode&1?(le=(p=le)||g,Le(t,e),le=p):Le(t,e),Ge(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!g&&e.mode&1)for(A=e,g=e.child;g!==null;){for(m=A=g;A!==null;){switch(h=A,k=h.child,h.tag){case 0:case 11:case 14:case 15:Fn(4,h,h.return);break;case 1:Jt(h,h.return);var f=h.stateNode;if(typeof f.componentWillUnmount=="function"){r=h,n=h.return;try{t=r,f.props=t.memoizedProps,f.state=t.memoizedState,f.componentWillUnmount()}catch(y){K(r,n,y)}}break;case 5:Jt(h,h.return);break;case 22:if(h.memoizedState!==null){Us(m);continue}}k!==null?(k.return=h,A=k):Us(m)}g=g.sibling}e:for(g=null,m=e;;){if(m.tag===5){if(g===null){g=m;try{i=m.stateNode,p?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(s=m.stateNode,l=m.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=Cl("display",a))}catch(y){K(e,e.return,y)}}}else if(m.tag===6){if(g===null)try{m.stateNode.nodeValue=p?"":m.memoizedProps}catch(y){K(e,e.return,y)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;g===m&&(g=null),m=m.return}g===m&&(g=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:Le(t,e),Ge(e),r&4&&Bs(e);break;case 21:break;default:Le(t,e),Ge(e)}}function Ge(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(qu(n)){var r=n;break e}n=n.return}throw Error(w(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Un(i,""),r.flags&=-33);var o=_s(e);Bo(e,o,i);break;case 3:case 4:var a=r.stateNode.containerInfo,s=_s(e);_o(e,s,a);break;default:throw Error(w(161))}}catch(l){K(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Sp(e,t,n){A=e,Xu(e)}function Xu(e,t,n){for(var r=(e.mode&1)!==0;A!==null;){var i=A,o=i.child;if(i.tag===22&&r){var a=i.memoizedState!==null||xr;if(!a){var s=i.alternate,l=s!==null&&s.memoizedState!==null||le;s=xr;var p=le;if(xr=a,(le=l)&&!p)for(A=i;A!==null;)a=A,l=a.child,a.tag===22&&a.memoizedState!==null?Gs(i):l!==null?(l.return=a,A=l):Gs(i);for(;o!==null;)A=o,Xu(o),o=o.sibling;A=i,xr=s,le=p}js(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,A=o):js(e)}}function js(e){for(;A!==null;){var t=A;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:le||vi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!le)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Ne(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Ms(t,o,r);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ms(t,a,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var g=p.memoizedState;if(g!==null){var m=g.dehydrated;m!==null&&Qn(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(w(163))}le||t.flags&512&&Fo(t)}catch(h){K(t,t.return,h)}}if(t===e){A=null;break}if(n=t.sibling,n!==null){n.return=t.return,A=n;break}A=t.return}}function Us(e){for(;A!==null;){var t=A;if(t===e){A=null;break}var n=t.sibling;if(n!==null){n.return=t.return,A=n;break}A=t.return}}function Gs(e){for(;A!==null;){var t=A;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{vi(4,t)}catch(l){K(t,n,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(l){K(t,i,l)}}var o=t.return;try{Fo(t)}catch(l){K(t,o,l)}break;case 5:var a=t.return;try{Fo(t)}catch(l){K(t,a,l)}}}catch(l){K(t,t.return,l)}if(t===e){A=null;break}var s=t.sibling;if(s!==null){s.return=t.return,A=s;break}A=t.return}}var kp=Math.ceil,ri=rt.ReactCurrentDispatcher,Aa=rt.ReactCurrentOwner,De=rt.ReactCurrentBatchConfig,F=0,ne=null,X=null,ie=0,Se=0,en=Mt(0),J=0,nr=null,_t=0,yi=0,Da=0,_n=null,me=null,Ta=0,hn=1/0,qe=null,ii=!1,jo=null,yt=null,Mr=!1,pt=null,oi=0,Bn=0,Uo=null,Nr=-1,zr=0;function pe(){return F&6?Y():Nr!==-1?Nr:Nr=Y()}function wt(e){return e.mode&1?F&2&&ie!==0?ie&-ie:ip.transition!==null?(zr===0&&(zr=Nl()),zr):(e=B,e!==0||(e=window.event,e=e===void 0?16:Gl(e.type)),e):1}function Be(e,t,n,r){if(50<Bn)throw Bn=0,Uo=null,Error(w(185));ir(e,n,r),(!(F&2)||e!==ne)&&(e===ne&&(!(F&2)&&(yi|=n),J===4&&ct(e,ie)),we(e,r),n===1&&F===0&&!(t.mode&1)&&(hn=Y()+500,hi&&It()))}function we(e,t){var n=e.callbackNode;id(e,t);var r=Gr(e,e===ne?ie:0);if(r===0)n!==null&&Xa(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Xa(n),t===1)e.tag===0?rp(Vs.bind(null,e)):su(Vs.bind(null,e)),Jd(function(){!(F&6)&&It()}),n=null;else{switch(zl(r)){case 1:n=na;break;case 4:n=Rl;break;case 16:n=Ur;break;case 536870912:n=Ll;break;default:n=Ur}n=oc(n,Zu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Zu(e,t){if(Nr=-1,zr=0,F&6)throw Error(w(327));var n=e.callbackNode;if(sn()&&e.callbackNode!==n)return null;var r=Gr(e,e===ne?ie:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ai(e,r);else{t=r;var i=F;F|=2;var o=ec();(ne!==e||ie!==t)&&(qe=null,hn=Y()+500,Rt(e,t));do try{Mp();break}catch(s){Ju(e,s)}while(!0);ma(),ri.current=o,F=i,X!==null?t=0:(ne=null,ie=0,t=J)}if(t!==0){if(t===2&&(i=ho(e),i!==0&&(r=i,t=Go(e,i))),t===1)throw n=nr,Rt(e,0),ct(e,r),we(e,Y()),n;if(t===6)ct(e,r);else{if(i=e.current.alternate,!(r&30)&&!Cp(i)&&(t=ai(e,r),t===2&&(o=ho(e),o!==0&&(r=o,t=Go(e,o))),t===1))throw n=nr,Rt(e,0),ct(e,r),we(e,Y()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(w(345));case 2:Dt(e,me,qe);break;case 3:if(ct(e,r),(r&130023424)===r&&(t=Ta+500-Y(),10<t)){if(Gr(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){pe(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Co(Dt.bind(null,e,me,qe),t);break}Dt(e,me,qe);break;case 4:if(ct(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var a=31-_e(r);o=1<<a,a=t[a],a>i&&(i=a),r&=~o}if(r=i,r=Y()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*kp(r/1960))-r,10<r){e.timeoutHandle=Co(Dt.bind(null,e,me,qe),r);break}Dt(e,me,qe);break;case 5:Dt(e,me,qe);break;default:throw Error(w(329))}}}return we(e,Y()),e.callbackNode===n?Zu.bind(null,e):null}function Go(e,t){var n=_n;return e.current.memoizedState.isDehydrated&&(Rt(e,t).flags|=256),e=ai(e,t),e!==2&&(t=me,me=n,t!==null&&Vo(t)),e}function Vo(e){me===null?me=e:me.push.apply(me,e)}function Cp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!je(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ct(e,t){for(t&=~Da,t&=~yi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-_e(t),r=1<<n;e[n]=-1,t&=~r}}function Vs(e){if(F&6)throw Error(w(327));sn();var t=Gr(e,0);if(!(t&1))return we(e,Y()),null;var n=ai(e,t);if(e.tag!==0&&n===2){var r=ho(e);r!==0&&(t=r,n=Go(e,r))}if(n===1)throw n=nr,Rt(e,0),ct(e,t),we(e,Y()),n;if(n===6)throw Error(w(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Dt(e,me,qe),we(e,Y()),null}function ba(e,t){var n=F;F|=1;try{return e(t)}finally{F=n,F===0&&(hn=Y()+500,hi&&It())}}function Bt(e){pt!==null&&pt.tag===0&&!(F&6)&&sn();var t=F;F|=1;var n=De.transition,r=B;try{if(De.transition=null,B=1,e)return e()}finally{B=r,De.transition=n,F=t,!(F&6)&&It()}}function Oa(){Se=en.current,V(en)}function Rt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Zd(n)),X!==null)for(n=X.return;n!==null;){var r=n;switch(pa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Wr();break;case 3:pn(),V(ve),V(ue),ka();break;case 5:Sa(r);break;case 4:pn();break;case 13:V(H);break;case 19:V(H);break;case 10:ga(r.type._context);break;case 22:case 23:Oa()}n=n.return}if(ne=e,X=e=St(e.current,null),ie=Se=t,J=0,nr=null,Da=yi=_t=0,me=_n=null,bt!==null){for(t=0;t<bt.length;t++)if(n=bt[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var a=o.next;o.next=i,r.next=a}n.pending=r}bt=null}return e}function Ju(e,t){do{var n=X;try{if(ma(),Or.current=ni,ti){for(var r=W.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}ti=!1}if(Ft=0,te=Z=W=null,zn=!1,Jn=0,Aa.current=null,n===null||n.return===null){J=1,nr=t,X=null;break}e:{var o=e,a=n.return,s=n,l=t;if(t=ie,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var p=l,g=s,m=g.tag;if(!(g.mode&1)&&(m===0||m===11||m===15)){var h=g.alternate;h?(g.updateQueue=h.updateQueue,g.memoizedState=h.memoizedState,g.lanes=h.lanes):(g.updateQueue=null,g.memoizedState=null)}var k=Ts(a);if(k!==null){k.flags&=-257,bs(k,a,s,o,t),k.mode&1&&Ds(o,p,t),t=k,l=p;var f=t.updateQueue;if(f===null){var y=new Set;y.add(l),t.updateQueue=y}else f.add(l);break e}else{if(!(t&1)){Ds(o,p,t),Ra();break e}l=Error(w(426))}}else if($&&s.mode&1){var O=Ts(a);if(O!==null){!(O.flags&65536)&&(O.flags|=256),bs(O,a,s,o,t),fa(fn(l,s));break e}}o=l=fn(l,s),J!==4&&(J=2),_n===null?_n=[o]:_n.push(o),o=a;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var c=zu(o,l,t);xs(o,c);break e;case 1:s=l;var u=o.type,d=o.stateNode;if(!(o.flags&128)&&(typeof u.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(yt===null||!yt.has(d)))){o.flags|=65536,t&=-t,o.lanes|=t;var v=Fu(o,s,t);xs(o,v);break e}}o=o.return}while(o!==null)}nc(n)}catch(C){t=C,X===n&&n!==null&&(X=n=n.return);continue}break}while(!0)}function ec(){var e=ri.current;return ri.current=ni,e===null?ni:e}function Ra(){(J===0||J===3||J===2)&&(J=4),ne===null||!(_t&268435455)&&!(yi&268435455)||ct(ne,ie)}function ai(e,t){var n=F;F|=2;var r=ec();(ne!==e||ie!==t)&&(qe=null,Rt(e,t));do try{xp();break}catch(i){Ju(e,i)}while(!0);if(ma(),F=n,ri.current=r,X!==null)throw Error(w(261));return ne=null,ie=0,J}function xp(){for(;X!==null;)tc(X)}function Mp(){for(;X!==null&&!Kc();)tc(X)}function tc(e){var t=ic(e.alternate,e,Se);e.memoizedProps=e.pendingProps,t===null?nc(e):X=t,Aa.current=null}function nc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=vp(n,t),n!==null){n.flags&=32767,X=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{J=6,X=null;return}}else if(n=gp(n,t,Se),n!==null){X=n;return}if(t=t.sibling,t!==null){X=t;return}X=t=e}while(t!==null);J===0&&(J=5)}function Dt(e,t,n){var r=B,i=De.transition;try{De.transition=null,B=1,Ip(e,t,n,r)}finally{De.transition=i,B=r}return null}function Ip(e,t,n,r){do sn();while(pt!==null);if(F&6)throw Error(w(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(w(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(od(e,o),e===ne&&(X=ne=null,ie=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Mr||(Mr=!0,oc(Ur,function(){return sn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=De.transition,De.transition=null;var a=B;B=1;var s=F;F|=4,Aa.current=null,wp(e,n),Yu(n,e),Qd(So),Vr=!!wo,So=wo=null,e.current=n,Sp(n),Yc(),F=s,B=a,De.transition=o}else e.current=n;if(Mr&&(Mr=!1,pt=e,oi=i),o=e.pendingLanes,o===0&&(yt=null),Jc(n.stateNode),we(e,Y()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(ii)throw ii=!1,e=jo,jo=null,e;return oi&1&&e.tag!==0&&sn(),o=e.pendingLanes,o&1?e===Uo?Bn++:(Bn=0,Uo=e):Bn=0,It(),null}function sn(){if(pt!==null){var e=zl(oi),t=De.transition,n=B;try{if(De.transition=null,B=16>e?16:e,pt===null)var r=!1;else{if(e=pt,pt=null,oi=0,F&6)throw Error(w(331));var i=F;for(F|=4,A=e.current;A!==null;){var o=A,a=o.child;if(A.flags&16){var s=o.deletions;if(s!==null){for(var l=0;l<s.length;l++){var p=s[l];for(A=p;A!==null;){var g=A;switch(g.tag){case 0:case 11:case 15:Fn(8,g,o)}var m=g.child;if(m!==null)m.return=g,A=m;else for(;A!==null;){g=A;var h=g.sibling,k=g.return;if(Wu(g),g===p){A=null;break}if(h!==null){h.return=k,A=h;break}A=k}}}var f=o.alternate;if(f!==null){var y=f.child;if(y!==null){f.child=null;do{var O=y.sibling;y.sibling=null,y=O}while(y!==null)}}A=o}}if(o.subtreeFlags&2064&&a!==null)a.return=o,A=a;else e:for(;A!==null;){if(o=A,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Fn(9,o,o.return)}var c=o.sibling;if(c!==null){c.return=o.return,A=c;break e}A=o.return}}var u=e.current;for(A=u;A!==null;){a=A;var d=a.child;if(a.subtreeFlags&2064&&d!==null)d.return=a,A=d;else e:for(a=u;A!==null;){if(s=A,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:vi(9,s)}}catch(C){K(s,s.return,C)}if(s===a){A=null;break e}var v=s.sibling;if(v!==null){v.return=s.return,A=v;break e}A=s.return}}if(F=i,It(),He&&typeof He.onPostCommitFiberRoot=="function")try{He.onPostCommitFiberRoot(ui,e)}catch{}r=!0}return r}finally{B=n,De.transition=t}}return!1}function $s(e,t,n){t=fn(n,t),t=zu(e,t,1),e=vt(e,t,1),t=pe(),e!==null&&(ir(e,1,t),we(e,t))}function K(e,t,n){if(e.tag===3)$s(e,e,n);else for(;t!==null;){if(t.tag===3){$s(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(yt===null||!yt.has(r))){e=fn(n,e),e=Fu(t,e,1),t=vt(t,e,1),e=pe(),t!==null&&(ir(t,1,e),we(t,e));break}}t=t.return}}function Ep(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=pe(),e.pingedLanes|=e.suspendedLanes&n,ne===e&&(ie&n)===n&&(J===4||J===3&&(ie&130023424)===ie&&500>Y()-Ta?Rt(e,0):Da|=n),we(e,t)}function rc(e,t){t===0&&(e.mode&1?(t=hr,hr<<=1,!(hr&130023424)&&(hr=4194304)):t=1);var n=pe();e=tt(e,t),e!==null&&(ir(e,t,n),we(e,n))}function Pp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),rc(e,n)}function Ap(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(w(314))}r!==null&&r.delete(t),rc(e,n)}var ic;ic=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ve.current)ge=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ge=!1,mp(e,t,n);ge=!!(e.flags&131072)}else ge=!1,$&&t.flags&1048576&&lu(t,Yr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Lr(e,t),e=t.pendingProps;var i=un(t,ue.current);an(t,n),i=xa(null,t,r,e,i,n);var o=Ma();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ye(r)?(o=!0,qr(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,ya(t),i.updater=gi,t.stateNode=i,i._reactInternals=t,Do(t,r,e,n),t=Oo(null,t,r,!0,o,n)):(t.tag=0,$&&o&&da(t),de(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Lr(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Tp(r),e=Ne(r,e),i){case 0:t=bo(null,t,r,e,n);break e;case 1:t=Ls(null,t,r,e,n);break e;case 11:t=Os(null,t,r,e,n);break e;case 14:t=Rs(null,t,r,Ne(r.type,e),n);break e}throw Error(w(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ne(r,i),bo(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ne(r,i),Ls(e,t,r,i,n);case 3:e:{if(Uu(t),e===null)throw Error(w(387));r=t.pendingProps,o=t.memoizedState,i=o.element,hu(e,t),Jr(t,r,null,n);var a=t.memoizedState;if(r=a.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=fn(Error(w(423)),t),t=Ns(e,t,r,n,i);break e}else if(r!==i){i=fn(Error(w(424)),t),t=Ns(e,t,r,n,i);break e}else for(ke=gt(t.stateNode.containerInfo.firstChild),Ce=t,$=!0,Fe=null,n=pu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(cn(),r===i){t=nt(e,t,n);break e}de(e,t,r,n)}t=t.child}return t;case 5:return mu(t),e===null&&Eo(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,ko(r,i)?a=null:o!==null&&ko(r,o)&&(t.flags|=32),ju(e,t),de(e,t,a,n),t.child;case 6:return e===null&&Eo(t),null;case 13:return Gu(e,t,n);case 4:return wa(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=dn(t,null,r,n):de(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ne(r,i),Os(e,t,r,i,n);case 7:return de(e,t,t.pendingProps,n),t.child;case 8:return de(e,t,t.pendingProps.children,n),t.child;case 12:return de(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,a=i.value,j(Xr,r._currentValue),r._currentValue=a,o!==null)if(je(o.value,a)){if(o.children===i.children&&!ve.current){t=nt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var s=o.dependencies;if(s!==null){a=o.child;for(var l=s.firstContext;l!==null;){if(l.context===r){if(o.tag===1){l=Ze(-1,n&-n),l.tag=2;var p=o.updateQueue;if(p!==null){p=p.shared;var g=p.pending;g===null?l.next=l:(l.next=g.next,g.next=l),p.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Po(o.return,n,t),s.lanes|=n;break}l=l.next}}else if(o.tag===10)a=o.type===t.type?null:o.child;else if(o.tag===18){if(a=o.return,a===null)throw Error(w(341));a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Po(a,n,t),a=o.sibling}else a=o.child;if(a!==null)a.return=o;else for(a=o;a!==null;){if(a===t){a=null;break}if(o=a.sibling,o!==null){o.return=a.return,a=o;break}a=a.return}o=a}de(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,an(t,n),i=Te(i),r=r(i),t.flags|=1,de(e,t,r,n),t.child;case 14:return r=t.type,i=Ne(r,t.pendingProps),i=Ne(r.type,i),Rs(e,t,r,i,n);case 15:return _u(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ne(r,i),Lr(e,t),t.tag=1,ye(r)?(e=!0,qr(t)):e=!1,an(t,n),Nu(t,r,i),Do(t,r,i,n),Oo(null,t,r,!0,e,n);case 19:return Vu(e,t,n);case 22:return Bu(e,t,n)}throw Error(w(156,t.tag))};function oc(e,t){return Ol(e,t)}function Dp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ae(e,t,n,r){return new Dp(e,t,n,r)}function La(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Tp(e){if(typeof e=="function")return La(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Jo)return 11;if(e===ea)return 14}return 2}function St(e,t){var n=e.alternate;return n===null?(n=Ae(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Fr(e,t,n,r,i,o){var a=2;if(r=e,typeof e=="function")La(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case $t:return Lt(n.children,i,o,t);case Zo:a=8,i|=8;break;case Zi:return e=Ae(12,n,t,i|2),e.elementType=Zi,e.lanes=o,e;case Ji:return e=Ae(13,n,t,i),e.elementType=Ji,e.lanes=o,e;case eo:return e=Ae(19,n,t,i),e.elementType=eo,e.lanes=o,e;case ml:return wi(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case fl:a=10;break e;case hl:a=9;break e;case Jo:a=11;break e;case ea:a=14;break e;case st:a=16,r=null;break e}throw Error(w(130,e==null?e:typeof e,""))}return t=Ae(a,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function Lt(e,t,n,r){return e=Ae(7,e,r,t),e.lanes=n,e}function wi(e,t,n,r){return e=Ae(22,e,r,t),e.elementType=ml,e.lanes=n,e.stateNode={isHidden:!1},e}function qi(e,t,n){return e=Ae(6,e,null,t),e.lanes=n,e}function Ki(e,t,n){return t=Ae(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function bp(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Di(0),this.expirationTimes=Di(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Di(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Na(e,t,n,r,i,o,a,s,l){return e=new bp(e,t,n,s,l),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Ae(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ya(o),e}function Op(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Vt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function ac(e){if(!e)return Ct;e=e._reactInternals;e:{if(Ut(e)!==e||e.tag!==1)throw Error(w(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ye(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(w(171))}if(e.tag===1){var n=e.type;if(ye(n))return au(e,n,t)}return t}function sc(e,t,n,r,i,o,a,s,l){return e=Na(n,r,!0,e,i,o,a,s,l),e.context=ac(null),n=e.current,r=pe(),i=wt(n),o=Ze(r,i),o.callback=t??null,vt(n,o,i),e.current.lanes=i,ir(e,i,r),we(e,r),e}function Si(e,t,n,r){var i=t.current,o=pe(),a=wt(i);return n=ac(n),t.context===null?t.context=n:t.pendingContext=n,t=Ze(o,a),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=vt(i,t,a),e!==null&&(Be(e,i,a,o),br(e,i,a)),a}function si(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Qs(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function za(e,t){Qs(e,t),(e=e.alternate)&&Qs(e,t)}function Rp(){return null}var lc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Fa(e){this._internalRoot=e}ki.prototype.render=Fa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(w(409));Si(e,t,null,null)};ki.prototype.unmount=Fa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Bt(function(){Si(null,e,null,null)}),t[et]=null}};function ki(e){this._internalRoot=e}ki.prototype.unstable_scheduleHydration=function(e){if(e){var t=Bl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ut.length&&t!==0&&t<ut[n].priority;n++);ut.splice(n,0,e),n===0&&Ul(e)}};function _a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ci(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Hs(){}function Lp(e,t,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var p=si(a);o.call(p)}}var a=sc(t,r,e,0,null,!1,!1,"",Hs);return e._reactRootContainer=a,e[et]=a.current,qn(e.nodeType===8?e.parentNode:e),Bt(),a}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var p=si(l);s.call(p)}}var l=Na(e,0,!1,null,null,!1,!1,"",Hs);return e._reactRootContainer=l,e[et]=l.current,qn(e.nodeType===8?e.parentNode:e),Bt(function(){Si(t,l,n,r)}),l}function xi(e,t,n,r,i){var o=n._reactRootContainer;if(o){var a=o;if(typeof i=="function"){var s=i;i=function(){var l=si(a);s.call(l)}}Si(t,a,e,i)}else a=Lp(n,t,e,i,r);return si(a)}Fl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Dn(t.pendingLanes);n!==0&&(ra(t,n|1),we(t,Y()),!(F&6)&&(hn=Y()+500,It()))}break;case 13:Bt(function(){var r=tt(e,1);if(r!==null){var i=pe();Be(r,e,1,i)}}),za(e,1)}};ia=function(e){if(e.tag===13){var t=tt(e,134217728);if(t!==null){var n=pe();Be(t,e,134217728,n)}za(e,134217728)}};_l=function(e){if(e.tag===13){var t=wt(e),n=tt(e,t);if(n!==null){var r=pe();Be(n,e,t,r)}za(e,t)}};Bl=function(){return B};jl=function(e,t){var n=B;try{return B=e,t()}finally{B=n}};co=function(e,t,n){switch(t){case"input":if(ro(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=fi(r);if(!i)throw Error(w(90));vl(r),ro(r,i)}}}break;case"textarea":wl(e,n);break;case"select":t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}};El=ba;Pl=Bt;var Np={usingClientEntryPoint:!1,Events:[ar,qt,fi,Ml,Il,ba]},En={findFiberByHostInstance:Tt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},zp={bundleType:En.bundleType,version:En.version,rendererPackageName:En.rendererPackageName,rendererConfig:En.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Tl(e),e===null?null:e.stateNode},findFiberByHostInstance:En.findFiberByHostInstance||Rp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ir=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ir.isDisabled&&Ir.supportsFiber)try{ui=Ir.inject(zp),He=Ir}catch{}}Me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Np;Me.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_a(t))throw Error(w(200));return Op(e,t,null,n)};Me.createRoot=function(e,t){if(!_a(e))throw Error(w(299));var n=!1,r="",i=lc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Na(e,1,!1,null,null,n,!1,r,i),e[et]=t.current,qn(e.nodeType===8?e.parentNode:e),new Fa(t)};Me.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(w(188)):(e=Object.keys(e).join(","),Error(w(268,e)));return e=Tl(t),e=e===null?null:e.stateNode,e};Me.flushSync=function(e){return Bt(e)};Me.hydrate=function(e,t,n){if(!Ci(t))throw Error(w(200));return xi(null,e,t,!0,n)};Me.hydrateRoot=function(e,t,n){if(!_a(e))throw Error(w(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",a=lc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=sc(t,null,e,1,n??null,i,!1,o,a),e[et]=t.current,qn(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new ki(t)};Me.render=function(e,t,n){if(!Ci(t))throw Error(w(200));return xi(null,e,t,!1,n)};Me.unmountComponentAtNode=function(e){if(!Ci(e))throw Error(w(40));return e._reactRootContainer?(Bt(function(){xi(null,null,e,!1,function(){e._reactRootContainer=null,e[et]=null})}),!0):!1};Me.unstable_batchedUpdates=ba;Me.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Ci(n))throw Error(w(200));if(e==null||e._reactInternals===void 0)throw Error(w(38));return xi(e,t,n,!1,r)};Me.version="18.3.1-next-f1338f8080-20240426";function uc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uc)}catch(e){console.error(e)}}uc(),ul.exports=Me;var Fp=ul.exports,Ws=Fp;Yi.createRoot=Ws.createRoot,Yi.hydrateRoot=Ws.hydrateRoot;const _p=[{id:"ai-llmops",title:"Layer 5 — Enterprise AI & LLMOps",subtitle:"Model serving, synthetic data tuning, and AI governance on OpenShift",accent:"text-violet-300",border:"border-violet-500/30",bg:"from-violet-950/40 to-slate-900/60",nodes:[{id:"rhoai",name:"Red Hat OpenShift AI (RHOAI)",shortRole:"Enterprise AI platform for training, serving & MLOps pipelines",phase:"Phase 2",badge:"AI L4",mentalModel:"Provides unified model serving runtimes (ModelMesh & Single-Model/KServe) plus data science workbenches on OpenShift.",keyFacts:["ModelMesh: best for high-density multi-model serving (many small/medium models sharing runtime pods).","Single-Model Serving (KServe): dedicated serving pod per large LLM for GPU isolation & scaling.","Integrates with COS/S3 and IAM for secure model artifact storage."],examTriggers:["Many small models -> ModelMesh","Large LLM isolation -> Single-Model Serving","Artifact store -> COS + IAM"],relatedSessions:["01-User-AI-L4-Quiz","02-Assistant-AI-L4-Answers"]},{id:"instructlab",name:"InstructLab",shortRole:"Open-source LLM alignment via taxonomy & synthetic data generation",phase:"Phase 2",badge:"AI L4",mentalModel:"Contribute skills & knowledge via YAML taxonomy -> generate synthetic training data -> fine-tune Granite/open models.",keyFacts:["Uses a structured taxonomy tree (knowledge vs foundational/compositional skills).","Synthetic Data Generation (SDG) expands small seed examples into training datasets.","Reduces cost of domain adaptation without full pre-training."],examTriggers:["Taxonomy + Synthetic Data Generation -> InstructLab","Domain skill injection -> qna.yaml"],relatedSessions:["01-User-AI-L4-Quiz","02-Assistant-AI-L4-Answers"]},{id:"watsonx-di",name:"watsonx.data intelligence",shortRole:"Data catalog, governance, quality, lineage & trusted data products",phase:"Phase 1",badge:"Data & AI L2",mentalModel:"Governance answers business meaning & policy; Catalog answers discovery; Quality profiles/classifies; Lineage tracks origin-to-consumption.",keyFacts:["Metadata enrichment is powered/assisted by IBM Large Language Models.","Governance artifacts = reusable objects (business terms, classifications, data classes, policies).","Packages trusted reusable datasets as Data Products for AI & analytics consumers."],examTriggers:["Open by design -> No vendor lock-in","Metadata enrichment -> IBM LLMs","Where data came from -> Lineage"],relatedSessions:["09-User-Update-Phase-2-Documents"]}]},{id:"observability-cicd",title:"Layer 4 — Observability, Telemetry & CI/CD (Cornerstone)",subtitle:"Automated delivery, Golden Signals, distributed tracing, and SLO quality gates",accent:"text-cyan-300",border:"border-cyan-500/30",bg:"from-cyan-950/40 to-slate-900/60",nodes:[{id:"cicd-gitops",name:"GitHub Actions + Tekton + Argo CD",shortRole:"CI build/test -> OpenShift Pipelines CD -> Declarative GitOps sync",phase:"Phase 3",badge:"CI/CD",mentalModel:"CI (GitHub Actions) builds & scans; CD (Tekton/OpenShift Pipelines) packages & promotes; GitOps (Argo CD) reconciles cluster state.",keyFacts:["IaC ensures reproducible environments across dev, staging, and production.","SLO-based quality gates block bad releases before full traffic rollout.","Observable delivery links every deployment commit to runtime telemetry."],examTriggers:["CI -> GitHub Actions","OpenShift native CD -> Tekton / OpenShift Pipelines","GitOps -> Argo CD"],relatedSessions:["27-User-CICD-Course-Start","28-Assistant-CICD-Phase3-Mapping"]},{id:"instana-otel",name:"Instana & OpenTelemetry",shortRole:"Full-stack APM, automatic distributed tracing & context propagation",phase:"Phase 3",badge:"Observability",mentalModel:"OpenTelemetry standardizes traces/metrics/logs collection; Instana correlates 1-second granularity traces to Kubernetes/OpenShift pods.",keyFacts:["Measures the 4 Golden Signals: Latency, Traffic, Errors, Saturation.","Distinguishes Monitoring (known failure modes/thresholds) from Observability (exploring unknown unknowns via high-cardinality telemetry).","Supports Kubernetes configuration for end-to-end distributed tracing."],examTriggers:["4 Golden Signals -> Latency, Traffic, Errors, Saturation","Monitoring vs Observability","Automatic APM -> Instana"],relatedSessions:["25-User-Monitoring-Course","26-Assistant-Monitoring-Explanations"]},{id:"prometheus-mezmo",name:"Prometheus, Grafana, Mezmo & CloudVyzor",shortRole:"Time-series metrics, dashboards, log parsing templates & root-cause analysis",phase:"Phase 3",badge:"Telemetry",mentalModel:"Prometheus scrapes `/metrics`, Grafana visualizes SLIs/SLOs, Mezmo structures raw logs via parsing templates, CloudVyzor accelerates log RCA.",keyFacts:["Prometheus uses a pull-based scraping model with PromQL queries.","Mezmo parsing templates turn unstructured stdout/container logs into queryable JSON fields.","Kubecost integrates container resource metrics for Kubernetes cost visibility."],examTriggers:["Time-series pull scraping -> Prometheus","Log parsing templates -> Mezmo","K8s cost visibility -> Kubecost"],relatedSessions:["25-User-Monitoring-Course","26-Assistant-Monitoring-Explanations"]}]},{id:"identity-security",title:"Layer 3 — Identity, Privilege & Workload Security",subtitle:"Zero-trust governance, least-privilege access, and runtime container protection",accent:"text-emerald-300",border:"border-emerald-500/30",bg:"from-emerald-950/40 to-slate-900/60",nodes:[{id:"vig",name:"IBM Verify Identity Governance (VIG L4)",shortRole:"Role mining, access-risk controls, policy compliance & Identity Analytics",phase:"Phase 2",badge:"VIG L4",mentalModel:"Governs who has access to what, why, and whether it violates Segregation of Duties (SoD).",keyFacts:["Verified sizing baseline: 4 sockets and 150 GB RAM; uses Kubernetes storage classes in containerized deployments.","Role Optimizer uses Minability & Bulk Data load to discover clean candidate roles.","Operations: CSV dashboard export, near-real-time analytics, and 7 policy types."],examTriggers:["Sizing -> 4 sockets, 150 GB","Role discovery -> Role Optimizer / Minability","Operations -> 7 policy types & CSV export"],relatedSessions:["03-User-VIG-Installation-Quiz","04-Assistant-VIG-Installation-Answers","05-User-VIG-Development-Quiz","06-Assistant-VIG-Development-Answers","23-User-VIG-Operations-Quiz","24-Assistant-VIG-Operations-Answers"]},{id:"pam",name:"IBM Verify Privilege (PAM L2)",shortRole:"Endpoint least privilege, credential vaulting & DevOps secrets management",phase:"Phase 2",badge:"PAM L2",mentalModel:"Privilege Manager removes local admin on endpoints; Privilege Vault rotates & brokers privileged credentials; DevOps Secrets secures CI/CD.",keyFacts:["Privilege Manager -> endpoint least privilege & application control.","Privilege Vault -> centralized password vaulting, session recording & rotation.","Eliminates hardcoded secrets in scripts, containers, and pipelines."],examTriggers:["Endpoint least privilege -> Privilege Manager","Credential vaulting -> Privilege Vault"],relatedSessions:["07-User-PAM-L2-Quiz","08-Assistant-PAM-L2-Answers"]},{id:"scc-wp",name:"IBM Cloud SCC Workload Protection",shortRole:"Runtime container & Kubernetes security, agent health & posture",phase:"Phase 2",badge:"Security",mentalModel:"Sysdig-powered kernel/eBPF agent monitors container syscalls, image vulnerabilities, and K8s compliance posture in real time.",keyFacts:["Monitors agent health across OpenShift/Kubernetes worker nodes.","Detects drift, privilege escalation, and runtime anomalies inside pods.","Pairs with RHOAI to protect AI inference & training workloads."],examTriggers:["Workload Protection agent health","Runtime container & K8s posture -> SCC WP"],relatedSessions:["01-User-AI-L4-Quiz","02-Assistant-AI-L4-Answers"]}]},{id:"containers-k8s",title:"Layer 2 — Containers, Kubernetes & OpenShift Platform",subtitle:"Immutable packaging, orchestration hierarchy, Operators, and Istio service mesh",accent:"text-sky-300",border:"border-sky-500/30",bg:"from-sky-950/40 to-slate-900/60",nodes:[{id:"docker-containers",name:"Containers & Docker (CC0201EN M1)",shortRole:"Dockerfile -> docker build -> image -> docker run -> container",phase:"Phase 2",badge:"CC0201EN",mentalModel:"Images are immutable layered templates; containers are isolated runtime processes.",keyFacts:["Prefer COPY over ADD for simple local file copies (ADD also extracts archives/URLs).","FROM defines the base image layer; docker push publishes to a container registry.","Multi-stage builds keep production images small and secure."],examTriggers:["Dockerfile -> build -> image -> run -> container","Local file copy -> COPY"],relatedSessions:["11-User-CC0201EN-Containers","12-Assistant-CC0201EN-Containers"]},{id:"kubernetes-core",name:"Kubernetes Architecture & App Mgmt (M2–M3)",shortRole:"Deployment -> ReplicaSet -> Pod -> Container + Control Plane",phase:"Phase 2",badge:"CC0201EN",mentalModel:"Control plane (API server, etcd, scheduler, controller manager) reconciles desired YAML state with worker nodes.",keyFacts:["ConfigMaps store non-confidential key-value config; Secrets store sensitive credentials.","Horizontal Pod Autoscaler (HPA) scales Pod replicas based on CPU/memory/custom metrics.","Namespaces isolate multi-tenant workloads inside a shared cluster."],examTriggers:["Cluster state store -> etcd","Non-confidential config -> ConfigMap","Auto-scaling pods -> HPA"],relatedSessions:["13-User-CC0201EN-Kubernetes","14-Assistant-CC0201EN-Kubernetes","15-User-CC0201EN-Application-Management","16-Assistant-CC0201EN-Application-Management"]},{id:"openshift-ecosystem",name:"OpenShift, Operators, ImageStreams & Istio (M4)",shortRole:"Enterprise Kubernetes with S2I builds, Operators & service mesh",phase:"Phase 2",badge:"OpenShift",mentalModel:"OpenShift adds developer workflows (BuildConfigs, ImageStreams, Routes) and operational automation (Operators + Istio).",keyFacts:["Build strategies: Docker, Source-to-Image (S2I), and Custom.","Build triggers: Webhook, ImageChange, and ConfigChange.","Operators encode domain-specific Day-2 operational knowledge; Istio provides mTLS, traffic shifting, and telemetry."],examTriggers:["Build strategies -> Docker, S2I, Custom","Triggers -> Webhook, ImageChange, ConfigChange","Service mesh -> Istio"],relatedSessions:["17-User-CC0201EN-Ecosystem","18-Assistant-CC0201EN-Ecosystem"]}]},{id:"storage-integration",title:"Layer 1 — Storage, Data & Hybrid Integration Foundation",subtitle:"High-speed AI storage, object lock, hybrid integration, APIs, and event streams",accent:"text-amber-300",border:"border-amber-500/30",bg:"from-amber-950/40 to-slate-900/60",nodes:[{id:"storage-ai",name:"IBM Storage Scale, Ceph & Fusion",shortRole:"AI/HPC parallel filesystem, S3 object lock & HCI container storage",phase:"Phase 1",badge:"Storage L1/L2",mentalModel:"Scale System 6000 feeds GPU AI pipelines; Ceph provides unified block/file/S3 with Object Lock & STS; Fusion unifies VMs, containers & AI.",keyFacts:["Storage Scale: AFM (Active File Management), CSI driver for K8s/OpenShift, cyber resilience & Storage Assurance.","Storage Ceph: Object Lock (WORM immutability), STS (temporary credentials), multi-protocol efficiency.","Storage Expert Care L2: tiered support, TAM, code load & hardware maintenance."],examTriggers:["AI/HPC throughput -> Storage Scale 6000","WORM immutability -> Ceph Object Lock","VMs + Containers + AI -> IBM Fusion"],relatedSessions:["09-User-Update-Phase-2-Documents"]},{id:"cp4i-integration",name:"CP4I, webMethods, Event Automation, Aspera & DataPower",shortRole:"API management, event-driven architecture, gateway security & FASP transfer",phase:"Phase 1",badge:"Integration L2",mentalModel:"DataPower secures the API edge; webMethods/CP4I connects apps; Event Automation reacts in real time; Aspera (FASP) moves huge files at wire speed.",keyFacts:["IBM Aspera uses FASP protocol to eliminate TCP latency/packet-loss bottlenecks over WAN.","Managed File Transfer (MFT) governs secure, auditable B2B file workflows.","Match 360 / MDM L2 resolves entities into trusted golden records."],examTriggers:["High-speed WAN file transfer -> Aspera FASP","API gateway/security -> DataPower","Golden records -> Match 360 / MDM"],relatedSessions:["09-User-Update-Phase-2-Documents"]}]}],qs=[{step:1,id:"source",title:"Source & IaC",tool:"Git + Infrastructure as Code",summary:"Versioned application code, Dockerfiles, Helm/Kustomize manifests, and Terraform/Ansible environment definitions.",artifacts:["src/","Dockerfile","k8s/*.yaml","terraform/"],sloOrGate:"Branch protection + PR review"},{step:2,id:"ci",title:"Continuous Integration",tool:"GitHub Actions",summary:"Automated lint, unit tests, static security scans, and immutable container image build & push.",artifacts:["ci.yml","test-report.xml","SBOM"],sloOrGate:"100% unit tests pass + 0 critical CVEs"},{step:3,id:"cd",title:"Continuous Delivery",tool:"Tekton / OpenShift Pipelines",summary:"Kubernetes-native pipeline tasks for multi-stage promotion, ImageStream tagging, and integration verification.",artifacts:["PipelineRun","ImageStreamTag"],sloOrGate:"Signed image attestation"},{step:4,id:"gitops",title:"GitOps Reconciliation",tool:"Argo CD",summary:"Continuously syncs desired Git state into OpenShift/Kubernetes namespaces with zero-drift self-healing.",artifacts:["Application.yaml","SyncStatus"],sloOrGate:"Healthy + Synced state"},{step:5,id:"runtime",title:"Container & Mesh Runtime",tool:"OpenShift + Istio + SCC WP",summary:"Deployments manage ReplicaSets and Pods; HPA autoscales; Istio enforces mTLS & canary routing; SCC WP protects runtime.",artifacts:["Deployment","HPA","VirtualService"],sloOrGate:"Pod readiness & mTLS strict"},{step:6,id:"telemetry",title:"Telemetry & Tracing",tool:"OpenTelemetry + Instana + Mezmo",summary:"Automatic distributed traces, 1-second metrics, and structured log parsing templates across microservices.",artifacts:["OTel Collector","Instana Agent","Mezmo Template"],sloOrGate:"100% trace context propagation"},{step:7,id:"slo",title:"SLIs, SLOs & Quality Gates",tool:"Prometheus + Grafana",summary:"Golden Signals (Latency, Traffic, Errors, Saturation) drive error-budget alerts and automated rollback gates.",artifacts:["PromQL rules","Grafana Dashboard"],sloOrGate:"Error budget > 99.9% / p95 < 250ms"},{step:8,id:"llmops",title:"LLMOps & AI Serving",tool:"RHOAI + ModelMesh + InstructLab",summary:"Optional Phase 3 AI extension serving fine-tuned Granite models with governed data products from watsonx.data intelligence.",artifacts:["InferenceService","qna.yaml"],sloOrGate:"Token latency & drift checks"}],Ks=[{id:"uc-bank-ai",title:"Regulated Bank: Multi-Model Fraud + Core LLM Platform",industry:"Financial Services",problem:"A tier-1 bank needs to serve 400+ regional fraud/risk scoring models without exhausting cluster IPs/memory, while simultaneously running an IBM Granite customer-support LLM with strict GPU isolation and data lineage.",architecturePattern:"Hybrid RHOAI Serving (ModelMesh + KServe Single-Model) backed by COS/IAM, watsonx.data intelligence, and SCC Workload Protection.",stack:["Red Hat OpenShift AI","ModelMesh","KServe (vLLM)","InstructLab","watsonx.data intelligence","IBM Storage Ceph / COS","SCC Workload Protection"],flow:["watsonx.data intelligence catalogs & enriches training datasets with full lineage.","InstructLab generates synthetic domain Q&A data via taxonomy to fine-tune the Granite LLM.","400+ small fraud models deploy to shared ModelMesh pods (LRU memory caching from COS).","The customer-support LLM deploys to KServe Single-Model Serving with dedicated A100 GPUs and canary routing.","SCC Workload Protection eBPF agents monitor container syscalls and pod posture in real time."],outcome:"Eliminates ~80% idle pod overhead for long-tail fraud models while guaranteeing deterministic p95 latency and full audit lineage for the LLM."},{id:"uc-cornerstone-gitops",title:"Cornerstone: Zero-Drift GitOps with Instant Root-Cause Correlation",industry:"Cloud-Native SaaS / DevOps",problem:"Frequent microservice releases on OpenShift caused configuration drift and slow MTTR because engineers had to manually cross-check Argo CD syncs, OpenShift logs, and APM latency charts.",architecturePattern:"GitHub Actions (CI) -> Tekton (CD) -> Argo CD (GitOps) + OpenTelemetry + Instana Argo CD Sensor + Mezmo.",stack:["GitHub Actions","Tekton / OpenShift Pipelines","Argo CD","OpenShift + Istio","OpenTelemetry","IBM Instana","Prometheus & Grafana","Mezmo"],flow:["Developer merges PR -> GitHub Actions runs tests, builds image, and generates SBOM.","Tekton promotes signed ImageStreamTag and updates GitOps manifest repo.","Argo CD reconciles desired YAML state to OpenShift; Istio enforces mTLS and canary split.","Microservices emit OTLP traces/metrics to Instana; Mezmo parses structured stdout logs.","Instana's Argo CD sensor correlates any Golden Signal spike directly to the exact Git commit hash."],outcome:"Cuts mean-time-to-detect (MTTD) from 45 minutes to under 2 minutes and enforces automated SLO error-budget gates."},{id:"uc-zero-trust-gov",title:"Zero-Trust Hybrid Integration & Identity Governance",industry:"Enterprise Healthcare / Public Sector",problem:"Legacy B2B file transfers, hardcoded DevOps secrets, and over-privileged admin accounts created audit findings across hybrid Kubernetes and on-prem workloads.",architecturePattern:"VIG L4 Role Optimizer + PAM Privilege Vault/Manager + DataPower/Aspera FASP.",stack:["IBM Verify Identity Governance (VIG L4)","IBM Verify Privilege (PAM)","IBM Aspera (FASP)","IBM DataPower","CP4I / webMethods"],flow:["VIG L4 (4 sockets / 150 GB baseline) runs Role Optimizer & Minability to eliminate toxic SoD entitlements.","PAM Privilege Vault replaces hardcoded CI/CD credentials; Privilege Manager enforces endpoint least privilege.","DataPower secures external APIs at the gateway edge; Aspera transfers multi-GB clinical datasets over WAN via FASP.","VIG Identity Analytics exports near-real-time compliance dashboards (CSV) across 7 policy types."],outcome:"Achieves continuous SoD compliance, zero static secrets in pipelines, and 10x+ faster WAN dataset transfers."}],Ys=[{id:"ADR-001",title:"ModelMesh vs. KServe Single-Model Serving on RHOAI",status:"Accepted",phase:"Phase 2 / Phase 3",context:"Serving hundreds of small predictive models 1-pod-per-model exhausts Kubernetes IPs and wastes CPU/RAM, while large LLMs cannot share LRU memory caches safely.",decision:"Use ModelMesh for high-density multi-model serving (many small/medium models) and KServe Single-Model Serving for large LLMs requiring dedicated GPUs and canary routing.",consequences:["Maximizes cluster density for long-tail predictive ML.","Guarantees GPU affinity and zero cold-start eviction for production LLMs."]},{id:"ADR-002",title:"GitOps (Argo CD) + Instana Argo CD Sensor",status:"Accepted",phase:"Phase 3 (Cornerstone)",context:"Push-based CI scripts cause cluster drift and disconnect deployment metadata from runtime APM traces.",decision:"Use Argo CD (OpenShift GitOps) for declarative pull-based sync and enable Instana's Argo CD sensor alongside OpenTelemetry.",consequences:["Automatic drift detection and self-healing cluster state.","Direct trace correlation between latency regressions and Git commit hashes."]},{id:"ADR-003",title:"Unified Telemetry: OpenTelemetry + Instana + Prometheus + Mezmo",status:"Accepted",phase:"Phase 3 (Observability)",context:"Proprietary agents lock in application code and threshold-only monitoring misses unknown distributed failures.",decision:"Instrument apps with OpenTelemetry (OTLP), correlate traces in Instana, track Golden Signals in Prometheus/Grafana, and parse logs in Mezmo.",consequences:["Vendor-neutral instrumentation across languages and runtimes.","Supports SLO-based quality gates on Latency, Traffic, Errors, and Saturation."]},{id:"ADR-004",title:"Zero-Trust Stack: VIG L4 + PAM L2 + SCC Workload Protection",status:"Accepted",phase:"Phase 2 (Security)",context:"Point security controls leave blind spots between identity entitlement governance, secret management, and runtime Linux syscalls.",decision:"Pair VIG L4 (role mining & 7 policy types), PAM (Privilege Vault + Privilege Manager), and SCC Workload Protection (runtime eBPF).",consequences:["Eliminates hardcoded secrets in CI/CD and Kubernetes manifests.","Provides end-to-end auditability from user role assignment to container execution."]}],Bp=[{id:"01-User-AI-L4-Quiz",index:"01",speaker:"User",title:"AI L4 quiz questions 1–10",tags:["AI","RHOAI","InstructLab","SCC Workload Protection"],file:"conversation/01-User-AI-L4-Quiz.md",content:`> One-line summary: The user supplied AI L4 multiple-choice questions covering RHOAI serving patterns, SCC Workload Protection agent health and continuous risk identification, production-readiness checks, InstructLab synthetic data generation, IBM Cloud Object Storage, enterprise indemnification, and secure AI production architecture.

## Reconstructed conversation content

The user supplied AI L4 multiple-choice questions covering RHOAI serving patterns, SCC Workload Protection agent health and continuous risk identification, production-readiness checks, InstructLab synthetic data generation, IBM Cloud Object Storage, enterprise indemnification, and secure AI production architecture.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"02-Assistant-AI-L4-Answers",index:"02",speaker:"Assistant",title:"AI L4 answer analysis",tags:["AI","RHOAI","InstructLab","SCC WP"],file:"conversation/02-Assistant-AI-L4-Answers.md",content:`> One-line summary: The assistant answered the AI L4 questions with source-backed explanations.

## Reconstructed conversation content

The assistant answered the AI L4 questions with source-backed explanations. Key conclusions included ModelMesh for many small/medium models, agent health for current security telemetry, encrypted IBM Cloud Object Storage under IAM for InstructLab artifacts, and correlated posture/vulnerability/runtime findings for risk prioritization.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"03-User-VIG-Installation-Quiz",index:"03",speaker:"User",title:"VIG Level 4 installation quiz",tags:["VIG","Kubernetes","installation","IBM Verify"],file:"conversation/03-User-VIG-Installation-Quiz.md",content:`> One-line summary: The user supplied the VIG Level 4 installation and configuration quiz, including hardware sizing, Kubernetes storage classes, K3s/MicroK8s, RMI Dispatcher, load balancing, starter kits, licensing, commands, and scalable deployment.

## Reconstructed conversation content

The user supplied the VIG Level 4 installation and configuration quiz, including hardware sizing, Kubernetes storage classes, K3s/MicroK8s, RMI Dispatcher, load balancing, starter kits, licensing, commands, and scalable deployment.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"04-Assistant-VIG-Installation-Answers",index:"04",speaker:"Assistant",title:"VIG installation answer analysis",tags:["VIG","Kubernetes","installation"],file:"conversation/04-Assistant-VIG-Installation-Answers.md",content:`> One-line summary: The assistant researched IBM documentation and produced answer sheets.

## Reconstructed conversation content

The assistant researched IBM documentation and produced answer sheets. Verified values included 4 sockets and 150 GB for Kubernetes nodes, 8 sockets for the database, PVU licensing, the primary component set, and Kubernetes with a load balancer and multiple nodes for scale. Provisional items were explicitly marked.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"05-User-VIG-Development-Quiz",index:"05",speaker:"User",title:"VIG development customization quiz",tags:["VIG","role mining","risk controls"],file:"conversation/05-User-VIG-Development-Quiz.md",content:`> One-line summary: The user supplied VIG L4 development/customization questions on Role Optimizer, minability, risk definitions, business activities, role types, static/dynamic roles, top-down/bottom-up formation, role lifecycle, and role maturity.

## Reconstructed conversation content

The user supplied VIG L4 development/customization questions on Role Optimizer, minability, risk definitions, business activities, role types, static/dynamic roles, top-down/bottom-up formation, role lifecycle, and role maturity.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"06-Assistant-VIG-Development-Answers",index:"06",speaker:"Assistant",title:"VIG development answer analysis",tags:["VIG","role mining","access risk"],file:"conversation/06-Assistant-VIG-Development-Answers.md",content:`> One-line summary: The assistant mapped Role Optimizer and role engineering concepts.

## Reconstructed conversation content

The assistant mapped Role Optimizer and role engineering concepts. Course-grounded items included Minability, Bulk Data Load, Application and Organizational roles, dynamic attribute-based membership, Manage Risk Definitions, and SoD/Sensitive Access controls.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"07-User-PAM-L2-Quiz",index:"07",speaker:"User",title:"PAM Level 2 quiz",tags:["PAM","privileged access","IBM Verify"],file:"conversation/07-User-PAM-L2-Quiz.md",content:`> One-line summary: The user supplied PAM L2 questions covering buyers, endpoint privilege control, credential vaulting, DevOps secrets, service accounts, market claims, competitors, JIT/JEA privileges, and Vault Analytics.

## Reconstructed conversation content

The user supplied PAM L2 questions covering buyers, endpoint privilege control, credential vaulting, DevOps secrets, service accounts, market claims, competitors, JIT/JEA privileges, and Vault Analytics.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"08-Assistant-PAM-L2-Answers",index:"08",speaker:"Assistant",title:"PAM answer analysis",tags:["PAM","IBM Verify Privilege"],file:"conversation/08-Assistant-PAM-L2-Answers.md",content:`> One-line summary: The assistant established a product-to-use-case map: Privilege Manager for endpoint least privilege, Privilege Vault for privileged credentials, DevOps Vault for high-velocity secrets, Server/Cloud Suite for JIT/JEA server privilege, and Vault Analytics for privileged-account analysis.

## Reconstructed conversation content

The assistant established a product-to-use-case map: Privilege Manager for endpoint least privilege, Privilege Vault for privileged credentials, DevOps Vault for high-velocity secrets, Server/Cloud Suite for JIT/JEA server privilege, and Vault Analytics for privileged-account analysis. Market statistics and competitive claims remained provisional.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"09-User-Update-Phase-2-Documents",index:"09",speaker:"User",title:"Update both documents and concept repo",tags:["documentation","Phase 2","versioning"],file:"conversation/09-User-Update-Phase-2-Documents.md",content:`> One-line summary: The user requested that the Phase 2 handbook, cram sheet, and concept repository be updated up to that point, including version history.

## Reconstructed conversation content

The user requested that the Phase 2 handbook, cram sheet, and concept repository be updated up to that point, including version history.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"10-Assistant-Phase-2-v1.2.0",index:"10",speaker:"Assistant",title:"Phase 2 version 1.2.0 produced",tags:["documentation","Phase 2","artifacts"],file:"conversation/10-Assistant-Phase-2-v1.2.0.md",content:`> One-line summary: The assistant generated three artifacts: IBM_Master_Handbook_Phase_2_v1.

## Reconstructed conversation content

The assistant generated three artifacts: IBM_Master_Handbook_Phase_2_v1.2.0.docx, IBM_Master_Cram_Sheet_Phase_2_v1.2.0.docx, and IBM_Phase_2_Concept_Repo_v1.2.0.md. Version 1.2.0 added VIG installation, VIG development, PAM L2, and secure AI production concepts.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"11-User-CC0201EN-Containers",index:"11",speaker:"User",title:"CC0201EN containers and Docker quizzes",tags:["Docker","containers","CC0201EN"],file:"conversation/11-User-CC0201EN-Containers.md",content:`> One-line summary: The user worked through IBM CC0201EN Module 1 practice and graded questions on Docker run/build/push, Dockerfiles, FROM, COPY, tags, images, containers, registries, and container benefits.

## Reconstructed conversation content

The user worked through IBM CC0201EN Module 1 practice and graded questions on Docker run/build/push, Dockerfiles, FROM, COPY, tags, images, containers, registries, and container benefits.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"12-Assistant-CC0201EN-Containers",index:"12",speaker:"Assistant",title:"Container fundamentals explanations",tags:["Docker","containers"],file:"conversation/12-Assistant-CC0201EN-Containers.md",content:`> One-line summary: The assistant used the mental model Dockerfile → docker build → image → docker run → container, and distinguished COPY from ADD and images from running containers.

## Reconstructed conversation content

The assistant used the mental model Dockerfile → docker build → image → docker run → container, and distinguished COPY from ADD and images from running containers.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"13-User-CC0201EN-Kubernetes",index:"13",speaker:"User",title:"CC0201EN Kubernetes architecture quizzes",tags:["Kubernetes","kubectl","architecture"],file:"conversation/13-User-CC0201EN-Kubernetes.md",content:`> One-line summary: The user supplied quizzes on Kubernetes architecture, control-plane components, namespaces, ConfigMaps, Pods, Deployments, ReplicaSets, container runtimes, and kubectl create.

## Reconstructed conversation content

The user supplied quizzes on Kubernetes architecture, control-plane components, namespaces, ConfigMaps, Pods, Deployments, ReplicaSets, container runtimes, and kubectl create.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"14-Assistant-CC0201EN-Kubernetes",index:"14",speaker:"Assistant",title:"Kubernetes architecture explanations",tags:["Kubernetes","architecture"],file:"conversation/14-Assistant-CC0201EN-Kubernetes.md",content:`> One-line summary: The assistant established the chain Deployment → ReplicaSet → Pod → Container and explained etcd, namespaces, ConfigMaps, kubectl create -f, and container runtimes.

## Reconstructed conversation content

The assistant established the chain Deployment → ReplicaSet → Pod → Container and explained etcd, namespaces, ConfigMaps, kubectl create -f, and container runtimes.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"15-User-CC0201EN-Application-Management",index:"15",speaker:"User",title:"Kubernetes application management quizzes",tags:["Kubernetes","HPA","ConfigMap","Secret"],file:"conversation/15-User-CC0201EN-Application-Management.md",content:`> One-line summary: The user supplied Module 3 questions covering Deployments, ReplicaSets, ConfigMaps, Secrets, Horizontal Pod Autoscaler, kubectl namespace commands, Grafana-style status columns, and application objects.

## Reconstructed conversation content

The user supplied Module 3 questions covering Deployments, ReplicaSets, ConfigMaps, Secrets, Horizontal Pod Autoscaler, kubectl namespace commands, Grafana-style status columns, and application objects.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"16-Assistant-CC0201EN-Application-Management",index:"16",speaker:"Assistant",title:"Kubernetes application management answers",tags:["Kubernetes","HPA","configuration"],file:"conversation/16-Assistant-CC0201EN-Application-Management.md",content:`> One-line summary: The assistant explained that Deployments create/manage ReplicaSets, ConfigMaps hold nonconfidential configuration, Secrets hold sensitive data, and HPA changes Pod replica counts.

## Reconstructed conversation content

The assistant explained that Deployments create/manage ReplicaSets, ConfigMaps hold nonconfidential configuration, Secrets hold sensitive data, and HPA changes Pod replica counts.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"17-User-CC0201EN-Ecosystem",index:"17",speaker:"User",title:"OpenShift ecosystem quizzes",tags:["OpenShift","Operators","Istio","ImageStreams"],file:"conversation/17-User-CC0201EN-Ecosystem.md",content:`> One-line summary: The user supplied Module 4 questions on OpenShift build strategies and triggers, Operators, Istio, ImageStreams, CNCF, OperatorHub, OKD, cloud deployment environments, and S2I.

## Reconstructed conversation content

The user supplied Module 4 questions on OpenShift build strategies and triggers, Operators, Istio, ImageStreams, CNCF, OperatorHub, OKD, cloud deployment environments, and S2I.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"18-Assistant-CC0201EN-Ecosystem",index:"18",speaker:"Assistant",title:"OpenShift ecosystem explanations",tags:["OpenShift","Operators","Istio"],file:"conversation/18-Assistant-CC0201EN-Ecosystem.md",content:`> One-line summary: The assistant distinguished build strategies (Docker, S2I, Custom) from triggers (Webhook, Image change, Configuration change), explained Custom Resource + Controller = Operator, and described ImageStreams and Istio traffic/security/observability.

## Reconstructed conversation content

The assistant distinguished build strategies (Docker, S2I, Custom) from triggers (Webhook, Image change, Configuration change), explained Custom Resource + Controller = Operator, and described ImageStreams and Istio traffic/security/observability.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"19-User-Phase-3-Request",index:"19",speaker:"User",title:"Create a separate Phase 3",tags:["Phase 3","roadmap","Cornerstone"],file:"conversation/19-User-Phase-3-Request.md",content:`> One-line summary: The user proposed a separate Phase 3 covering containers/Kubernetes, monitoring and observability, CI/CD, and optional watsonx.

## Reconstructed conversation content

The user proposed a separate Phase 3 covering containers/Kubernetes, monitoring and observability, CI/CD, and optional watsonx.ai LLMOps, with Cornerstone deployment outcomes.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"20-Assistant-Phase-3-Proposal",index:"20",speaker:"Assistant",title:"Phase 3 architecture proposed",tags:["Phase 3","Cornerstone","roadmap"],file:"conversation/20-Assistant-Phase-3-Proposal.md",content:`> One-line summary: The assistant proposed “Cloud-Native Deployment, Observability & AI Operations,” with Cornerstone as the continuous project thread: source → container → Kubernetes/OpenShift → OpenTelemetry → Instana → SLIs/SLOs → CI/CD → optional LLMOps.

## Reconstructed conversation content

The assistant proposed “Cloud-Native Deployment, Observability & AI Operations,” with Cornerstone as the continuous project thread: source → container → Kubernetes/OpenShift → OpenTelemetry → Instana → SLIs/SLOs → CI/CD → optional LLMOps.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"21-User-Phase-3-Handbook-Outline",index:"21",speaker:"User",title:"Draft the Phase 3 handbook outline",tags:["Phase 3","handbook"],file:"conversation/21-User-Phase-3-Handbook-Outline.md",content:`> One-line summary: The user asked for a Phase 3 handbook outline.

## Reconstructed conversation content

The user asked for a Phase 3 handbook outline.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"22-Assistant-Phase-3-Handbook-Outline",index:"22",speaker:"Assistant",title:"Phase 3 handbook outline drafted",tags:["Phase 3","handbook","labs"],file:"conversation/22-Assistant-Phase-3-Handbook-Outline.md",content:`> One-line summary: The assistant drafted a detailed 40-chapter outline spanning container engineering, Kubernetes, OpenShift, operators, service mesh, observability, Instana, SRE, CI/CD, Tekton, GitOps, LLMOps, production readiness, evidence, and portfolio translation.

## Reconstructed conversation content

The assistant drafted a detailed 40-chapter outline spanning container engineering, Kubernetes, OpenShift, operators, service mesh, observability, Instana, SRE, CI/CD, Tekton, GitOps, LLMOps, production readiness, evidence, and portfolio translation.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"23-User-VIG-Operations-Quiz",index:"23",speaker:"User",title:"VIG operations compliance security quiz",tags:["VIG","compliance","operations"],file:"conversation/23-User-VIG-Operations-Quiz.md",content:`> One-line summary: The user supplied the VIG Operations, Compliance, and Security quiz on operational visibility, Identity Analytics, identity policies, SoD, policy types, risk controls, provisioning policies, join directives, risk rules, and password policies.

## Reconstructed conversation content

The user supplied the VIG Operations, Compliance, and Security quiz on operational visibility, Identity Analytics, identity policies, SoD, policy types, risk controls, provisioning policies, join directives, risk rules, and password policies.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"24-Assistant-VIG-Operations-Answers",index:"24",speaker:"Assistant",title:"VIG operations answers",tags:["VIG","compliance","policy"],file:"conversation/24-Assistant-VIG-Operations-Answers.md",content:`> One-line summary: The assistant provided source-grounded answers: CSV dashboard export, near-real-time analytics, seven policy types, user ID characteristics, policy join behavior, managed-resource access, Analytics Risk Rules, Manage Policies, and advanced JavaScript identity policies.

## Reconstructed conversation content

The assistant provided source-grounded answers: CSV dashboard export, near-real-time analytics, seven policy types, user ID characteristics, policy join behavior, managed-resource access, Analytics Risk Rules, Manage Policies, and advanced JavaScript identity policies.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"25-User-Monitoring-Course",index:"25",speaker:"User",title:"Monitoring and Observability course work",tags:["monitoring","observability","Coursera"],file:"conversation/25-User-Monitoring-Course.md",content:`> One-line summary: The user began the IBM Monitoring and Observability for Development and DevOps course, sharing practice assignments, module structure, glossary terms, commands, logging, telemetry, tracing, observability, Prometheus, Grafana, Mezmo, Instana, and scenario questions.

## Reconstructed conversation content

The user began the IBM Monitoring and Observability for Development and DevOps course, sharing practice assignments, module structure, glossary terms, commands, logging, telemetry, tracing, observability, Prometheus, Grafana, Mezmo, Instana, and scenario questions.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"26-Assistant-Monitoring-Explanations",index:"26",speaker:"Assistant",title:"Monitoring and observability explanations",tags:["monitoring","observability","Phase 3"],file:"conversation/26-Assistant-Monitoring-Explanations.md",content:`> One-line summary: The assistant built Phase 3 concept models around Golden Signals, monitoring vs evaluation, telemetry, metrics/logs/traces, synthetic monitoring vs RUM, Prometheus/PromQL/TSDB, Grafana, log parsing, sampling, context propagation, Jaeger, Instana, MTTR, and observability pipelines.

## Reconstructed conversation content

The assistant built Phase 3 concept models around Golden Signals, monitoring vs evaluation, telemetry, metrics/logs/traces, synthetic monitoring vs RUM, Prometheus/PromQL/TSDB, Grafana, log parsing, sampling, context propagation, Jaeger, Instana, MTTR, and observability pipelines.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"27-User-CICD-Course-Start",index:"27",speaker:"User",title:"Continuous Integration and Delivery course start",tags:["CI/CD","GitHub Actions","Tekton","GitOps"],file:"conversation/27-User-CICD-Course-Start.md",content:`> One-line summary: The user supplied the CI/CD course overview and module outline: CI/CD fundamentals, IaC, GitHub Actions, Tekton, OpenShift Pipelines, GitOps, Argo CD, and a final OpenShift-based project.

## Reconstructed conversation content

The user supplied the CI/CD course overview and module outline: CI/CD fundamentals, IaC, GitHub Actions, Tekton, OpenShift Pipelines, GitOps, Argo CD, and a final OpenShift-based project.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"28-Assistant-CICD-Phase3-Mapping",index:"28",speaker:"Assistant",title:"CI/CD mapped into Phase 3",tags:["CI/CD","Phase 3","Cornerstone"],file:"conversation/28-Assistant-CICD-Phase3-Mapping.md",content:`> One-line summary: The assistant mapped the course into Cornerstone delivery stages: CI with GitHub Actions, CD with Tekton/OpenShift Pipelines, GitOps with Argo CD, observable delivery, and potential SLO-based quality gates.

## Reconstructed conversation content

The assistant mapped the course into Cornerstone delivery stages: CI with GitHub Actions, CD with Tekton/OpenShift Pipelines, GitOps with Argo CD, observable delivery, and potential SLO-based quality gates.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`},{id:"29-User-Repository-Builder-Request",index:"29",speaker:"User",title:"Convert this conversation into repository",tags:["repository","archive","documentation"],file:"conversation/29-User-Repository-Builder-Request.md",content:`> One-line summary: The user requested a complete GitHub-ready repository containing the conversation, documentation, assets, simulated git history, reconstruction tools, and a downloadable ZIP/base64 archive.

## Reconstructed conversation content

The user requested a complete GitHub-ready repository containing the conversation, documentation, assets, simulated git history, reconstruction tools, and a downloadable ZIP/base64 archive.

> Fidelity note: This repository was built from the conversation visible to the assistant. Protected system/developer instructions are intentionally excluded. The chat interface did not expose a raw transcript export, so long repetitive quiz blocks are preserved as faithful session-level reconstructions rather than byte-for-byte copies.`}],jp=[{id:"phase-1-master-cram-sheet",title:"IBM Master Cram Sheet — Phase One",file:"cheat-sheets/phase-1-master-cram-sheet.md",content:`# IBM Master Cram Sheet — Phase One

IBM MASTER CRAM SHEET

PHASE ONE

High-yield study guide reconstructed from the courses and quiz feedback covered in this conversation

Purpose: fast revision without losing the concepts behind the answers. Score-confirmed corrections override older/public quiz copies. Provisional answers are identified when relevant.


## Phase One Course Map


| Course / Block | What to master |
| --- | --- |
| IBM Integration / CP4I | API, messaging, events, app integration, hybrid integration, DataPower |
| IBM Aspera | FASP, AoC, security, performance, pricing, competitive positioning |
| Storage Scale L2 | AI/HPC, Scale System 6000, AFM, CSI, cyber resilience, Assurance |
| Storage for Data & AI L1 | Scale, COS, Ceph, Discover, AI pipeline and personas |
| Data Platform L1 | Open/Trusted/Integrated, governance, watsonx, planning, assistants |
| Storage Expert Care L2 | Tiers, TAM, maintenance, code load, warranties, Assurance |
| IBM Fusion | Modernization, VMs/containers/AI, HCI, resilience, platform engineering |
| IBM Storage Ceph | Efficiency, resilience, security, scaling, Object Lock, STS |
| Match 360 / MDM L2 | Entity resolution, golden records, migration, MDM Publisher, personas |


## 1. IBM Integration, API Management, Messaging & Events

- IBM integration positioning: comprehensive use cases plus deployment and management choice.
- API lifecycle cue: Create, Secure, Manage, Socialize.
- API developer spending too much time on routine building/discovery -> Streamline development.
- DataPower Gateway -> enterprise API gateway / message-level throttling.
- Enterprise Messaging -> protect transactional integrity with reliable once-only delivery.
- Event Automation -> turn events into actionable insights.
- Event Processing drag-and-drop -> Apache Flink + Flink SQL jobs.
- Event Endpoint Management -> self-service catalog of event sources; Event Gateway handles decoupling, routing, traffic management and security.
- Event Streams DR -> geo-replication synchronizes clusters across geographic locations.
- IBM MQ + Event Automation -> MQ communications can be exposed/captured as enterprise events.
Q: Which API management product prevents unplanned outages with message-level throttling?

A: DataPower Gateway.

Q: What is the primary goal of Event Automation?

A: Turn events into actionable insights.

Q: Which EEM element handles routing, traffic management and security?

A: Event Gateway.

Q: What runs behind Event Processing graphical flows?

A: Apache Flink; the service constructs Flink SQL jobs.


## 2. IBM Aspera & Managed File Transfer

- FASP = Fast Adaptive and Secure Protocol. Think high-speed transfer over distance and difficult network conditions.
- Aspera challenge triad: data size, distance, network conditions.
- Aspera protocol answer -> FASP.
- Direct-to-cloud + FASP -> secure/reliable transfer across cloud environments.
- Aspera is commonly positioned as up to 100x faster than FTP in the course.
- Cryptography question -> AES-128/192/256.
- Premium Aspera on Cloud minimum transfer commitment covered -> 30 TB.
- Overage mitigation -> pre-purchase egress, storage and transfer volume.
- Large-file value proposition -> 500 GB to multi-TB files, faster/more reliable than alternatives.
- MASV course comparison -> 15 TB file-size limit.
- Aspera Enterprise confirmed course bundle -> Proxy Gateway + HTTP Gateway + client apps + file synchronization via High-Speed Transfer Servers.
Q: What does FASP do?

A: Eliminates bottlenecks by fully utilizing available bandwidth while being fair to other network traffic.

Q: How much faster than FTP?

A: 100 times (course answer).

Q: How can AoC clients avoid overages?

A: Pre-purchase egress, storage and transfer volume.

Q: What is the managed-file-transfer market answer we confirmed?

A: Fragmented due to cloud growth; Aspera differentiates through a full MFT solution.


## 3. IBM Storage Scale & Storage Scale System L2

- AI/HPC pairing: NVIDIA DGX SuperPOD + Storage Scale System 6000 -> InfiniBand.
- Fastest InfiniBand choice covered -> NDR. Memory ladder: EDR -> HDR -> NDR.
- Course-era NVMe-oF performance -> up to 310 GB/s + 13 million IOPS.
- Kubernetes dynamic provisioning -> Container Storage Interface (CSI).
- AI data bottleneck in global data platform -> Accelerate.
- AFM-DR initial Linux data trucking -> rsync.
- Quorum -> majority of quorum nodes must remain accessible.
- Free/non-production experience -> Developer Edition.
- Target opportunity -> exponential growth of unstructured data.
- Safeguarded Copy -> cyber-resilient point-in-time copies; think protect before + recover after.

### Locked Storage Scale corrections


| Area | Current course answer |
| --- | --- |
| Storage Assurance | Protect, Detect, Respond, Recover, Governance, Identify |
| Fast time to value | Minutes/hours vs. days/weeks |
| Sustainability | Double SLC flash density + reduced network ports/cabling + consolidated capacity enclosure |

Q: Which phase(s) of the cyber journey does Safeguarded Copy matter in?

A: Pre-attack and post-attack.

Q: What does quorum mean in this course?

A: Majority rule.


## 4. IBM Storage for Data & AI L1

- Data Access Services -> connect applications to data.
- Data Resiliency Service -> NIST-aligned cyber hygiene, detection, response and recovery.
- AI pipeline: Ingest -> Organize -> Analyze -> Train -> Inference.
- Storage Discover -> analyze, optimize, improve data governance; also risk, data quality and regulatory compliance.
- Ceph ransomware -> Object Lock / immutable backup.
- AI personas -> Business Leader + Data Scientist + IT Infrastructure Lead.
- Storage Scale AI/Big Data benefits -> performance + ease of management + optimized data economics + robustness.
- IBM Storage for AI NVIDIA server family -> NVIDIA DGX.
- COS for AI -> scalability + economics + discoverability + accessibility.
- Storage for Data & AI portfolio -> Storage Scale/System + Cloud Object Storage + Ceph + Discover.
- Main AI adoption motive -> unlock data value + competitive advantage.
- Top storage challenges -> scalability + performance.

## 5. IBM Data Platform L1

- IBM Data Platform core positioning -> Open + Trusted + Integrated.
- Integrated Governance Program -> register, assess and provide visibility into AI models, data and business processes.
- Trust governance pair -> organizational governance + automated model lifecycle governance.
- IGP value -> trusted data pipelines + AI oversight + regulatory alignment.
- watsonx.ai -> Granite + selected open-source + third-party model flexibility.
- Data intelligence: Sharing manages data products; Governance handles metadata enrichment/catalogs; Lineage tracks data movement.
- Business impact of trust -> holistic AI ethics + integrated governance + return on AI ethics investments + trusted/transparent solutions.
- Fit-for-purpose model course example -> Granite 13B and potential up-to-$41K/month savings.
- Planning Analytics -> cross-functional planning: finance, sales, marketing, supply chain, workforce and more.
- watsonx Orchestrate -> prebuilt skills catalog for business automation.
Q: Why IBM Data Platform?

A: Open lets clients run AI where needed; Trusted supports governance/security; Integrated allows AI to be embedded across use cases.


## 6. IBM Storage Expert Care L2

- Standard tier hierarchy -> Basic, Advanced, Premium; some products have product-specific tier differences.
- 24x7 hardware/software maintenance -> Advanced or Premium for FlashSystem question set.
- Premium clue -> dedicated TAM + enhanced response + Remote Code Load.
- Onsite Code Load -> optional Premium feature code for additional charge.
- New FlashSystem Expert Care proposal -> eConfig.
- Storage Assurance Perpetual new hardware durations -> 4 or 8 years.
- DS8000 R9.3 base warranty -> 1 year.
- Diamondback base warranty -> 1 year, 9x5, next-business-day onsite limited hardware maintenance.
- Fusion HCI Expert Care tiers -> Basic + Premium.
- Unsupported hardware question -> SAN Volume Controller (SVC).

### Locked Expert Care corrections


| Q | Locked answer |
| --- | --- |
| Q1 Machine setup | Any Expert Care tier where ServicePacs are available, additional charge; Lab Services fallback |
| Q3 Advanced | Hardware Maintenance + Support Line for Storage + Storage Virtualize + Predictive Support with Storage Insights |
| Q6 Scale System Premium NOT included | IBM Software Maintenance |
| Q10 TAM deliverables | Welcome call + technical support plan + monthly activity reports + quarterly interlock |
| Q16 Fusion HCI/OpenShift | OpenShift is a prerequisite to purchase with Fusion HCI |


## 7. IBM Fusion

- Primary value -> simplify and accelerate modernization.
- Existing VM apps without rewrite -> lift-and-shift onto OpenShift.
- Modernization paths -> lift-and-shift, modernize, optimize; client modernizes at their own pace.
- Hybrid story -> existing VMs + containers + AI can coexist.
- Five pillars covered -> Compute, Storage, Network, AI, DevOps.
- First strategic audience -> CIOs and business leaders.
- Platform Engineering -> custom resources + common storage classes; consistent developer experience.
- Self-service IT -> teams provision resources on demand; main benefit is improved operational efficiency.
- DIY comparison -> enterprise-ready architecture in-a-box.
- Architecture -> unified platform across environments.
- Fusion + OpenShift -> containerization + innovation + lower overhead + future-ready IT.
- Fusion HCI setup course answer -> turnkey, about a day.
- Minimum HCI size -> 6 nodes: 3 control + 3 worker.
- Strict business-unit cluster separation -> OpenShift Hosted Control Planes.

### Fusion resilience

- RPO as close to zero -> Metro DR (synchronous replication).
- Fusion resilience portfolio -> Multi-AZ replication + snapshots + backup + Regional DR + Metro DR.
- Multi-cluster centralized backup -> hub-and-spoke.
- Protected spoke cluster -> lightweight agent.
- Application-aware backup coordination -> Recipes.
- Data survives container restart -> stateful/persistent storage.
- Persistence storage operator -> automated provisioning/de-provisioning of file, block, raw block and object storage.
- Discovery + tagging + governance -> Cataloging.

## 8. IBM Storage Ceph

- Ceph = open-source, software-defined, unified block + file + object storage.
- Data services focus on infrastructure and application needs.
- Three course service categories -> Data Efficiency + Data Resilience + Data Security.
- Consolidate unstructured data + performance on one platform -> Data Efficiency.
- Protection against physical/logical failure -> Data Resilience.
- Opportunity qualification -> ask about data growth and how the client plans to manage growth challenges.
- Ransomware protection -> S3 Object Lock / immutable backup.
- Scale-out -> on-demand horizontal scaling + autonomic rebalancing.
- Traditional infrastructure limitation challenge -> Sustainability and costs.
- Data at rest -> stored data; remember Rest=Stored, Transit=Moving, Use=Processing.
- Pricing -> raw physical capacity.
- Own/commodity server + HDD deployment benefit -> CapEx efficiency.
- Fusion Data Foundation/OpenShift Data Foundation -> internally powered by Ceph + Rook operator.
- watsonx.data authentication/role governance -> Security Token Service (STS).

## 9. IBM Match 360 L2

- Master data -> core business nouns/entities: customers, suppliers, partners, products, materials and more.
- Fragmented data across locations -> data silos.
- Course statistic -> 80% of data is unstructured.
- Primary data-quality challenges -> Duplication, Inaccuracy, Ambiguity, Inconsistency.
- Match 360 market differentiator -> Matching Accuracy and Flexibility.
- Comparators -> Phonetics, Synonyms, Abbreviation, Proximity.
- Explainable matching differentiator -> show why entities matched and support review/remediation workflows.
- Existing IBM MDM migration first step -> evaluate current MDM environment with questionnaire.
- Exact sizing -> questionnaire based on number of records processed + transactions per second.
- AE/SE evaluation -> set up Match 360, run hybrid and evaluate quickly.
- MDM Publisher -> publish trusted InfoSphere MDM data/models toward Match 360 migration/augmentation.
- Downstream consumers of matched/linked data -> Analytics and AI systems.
- Healthcare MDM -> pull patient data together for treatment and health analytics.
- Qualification clue -> multiple cloud platforms + siloed data.
- ROI objection confirmed -> trusted 360-degree view + Lite evaluation.

### Match 360 score-confirmed core


| Item | Confirmed answer |
| --- | --- |
| Data explosion issue | Data silos |
| Comparators | Phonetics, Synonyms, Abbreviation, Proximity |
| Master data | Customers, suppliers, partners, products, materials, etc. |
| Differentiator | Matching Accuracy and Flexibility |
| Unstructured data | 80% |
| SAP course weakness | Complex setup processes and weak lineage capabilities |
| Migration first step | Evaluate current MDM environment with questionnaire |
| Hybrid evaluation | Set up Match 360, run hybrid, evaluate quickly |
| Downstream products | Analytics and AI systems |
| ROI objection | Trusted 360-degree view + Lite service |
| MDM Publisher | Publish AE/SE data/models to Match 360 |


### Provisional / retest items

- Augmented knowledge question: prior answer was wrong; revised course hypothesis was online engagement + hyper-personalization + privacy compliance + fraud.
- Large-bank hyper-personalization: household/retention answer was wrong; revised hypothesis is comprehensive customer data in milliseconds.
- Cloud-provider MDM objection: ML-assisted/self-service answer was wrong; revised hypothesis is that Match 360 in Cloud Pak for Data provides the required capabilities.
- Decision-maker personas: Data Science Managers + VPs Marketing/Sales was wrong; revised hypothesis is Executives + Business Analyst Managers + Data Science Managers.

## 10. IBM Master Data Management L2

- MDM belongs to / participates in the Data Fabric architecture in the course framing.
- MDM audience -> decision makers and users; common executive decision-maker -> Chief Data Officer.
- Golden record -> single, trusted, comprehensive record produced through matching/survivorship.
- MDM capabilities underpin a 360-degree view of a business noun/entity.
- Existing InfoSphere investment + broader data-fabric services -> Match 360 on Cloud Pak for Data.
- Match 360 course definition -> Cloud Pak for Data service/cartridge with intelligent matching algorithm capabilities.
- Financial-services risk use case -> AML + KYC.
- IBM vs Informatica course positioning -> data governance/quality + IBM ecosystem/data-fabric integration.
- IBM vs TIBCO EBX course positioning -> Match 360 matching capabilities.
- MDM modernization statement -> InfoSphere MDM V14 continues support while modern AI/data-fabric innovation is associated with Match 360.

### Canonical MDM flow

Source systems → Extract → Transform/common format → Cleanse & standardize → Load → Match/entity resolution → Steward review for uncertain matches → Survivorship → Golden Record / 360° view → Analytics & AI


## 11. Cross-Course Rapid Association Map


| Clue | Answer / association |
| --- | --- |
| API throttling | DataPower Gateway |
| Exactly-once transactional integrity | Enterprise Messaging / IBM MQ |
| Event insight | Event Automation |
| Aspera protocol | FASP |
| Kubernetes storage | CSI |
| GPU storage acceleration | GPUDirect Storage |
| RPO ≈ 0 | Metro DR |
| Cyber point-in-time copy | Safeguarded Copy |
| Ceph ransomware | Object Lock |
| Ceph scale-out | Horizontal scale + autonomic rebalance |
| Ceph pricing | Raw physical capacity |
| Match 360 sizing | Records + TPS questionnaire |
| MDM single truth | Golden Record |
| Financial MDM risk | AML + KYC |
| Data quality | Duplication + Inaccuracy + Ambiguity + Inconsistency |
| AI storage challenge | Scalability + Performance |
| IBM Data Platform | Open + Trusted + Integrated |
| Storage Assurance durations | 4 or 8 years |


## 12. Numbers & Phrases Worth Memorizing

- 80% -> unstructured data (course figure).
- 310 GB/s + 13M IOPS -> Storage Scale System 6000 NVMe-oF course-era performance.
- 30 TB -> Aspera on Cloud Premium minimum transfer commitment.
- 100x -> Aspera vs traditional FTP course claim.
- AES-128/192/256 -> Aspera cryptography.
- 6 nodes = 3 control + 3 worker -> minimum Fusion HCI configuration covered.
- 4 or 8 years -> Storage Assurance Perpetual new-hardware durations.
- 1 year -> DS8000 R9.3 base warranty and Diamondback hardware warranty context.
- Minutes/hours vs days/weeks -> corrected Storage Scale fast-time-to-value phrase.

## 13. Exam Trap List

- If the question says NOT, slow down and reverse the selection logic.
- Do not confuse capability with outcome: e.g., matching is the capability; hyper-personalization is an outcome.
- Do not confuse practitioner personas (data steward/scientist/analyst) with decision makers (such as CDO/executive managers).
- Do not mix product-specific Expert Care tiers with the generic Basic/Advanced/Premium hierarchy.
- Do not replace course-confirmed wording with newer public product wording when the quiz has already scored the course answer.
- Distinguish backup, snapshots, Regional DR and Metro DR. RPO near zero points to Metro DR.
- Distinguish Ceph service categories: Efficiency, Resilience, Security.
- Distinguish Access vs Accelerate: application-to-data connection is Access; bottleneck/speed is Accelerate.

## 14. 5-Minute Final Review

- Integration: API Connect/DataPower, MQ, Event Automation, App Integration.
- Aspera: FASP, speed over distance, 100x course claim, AES-128/192/256, 30 TB Premium.
- Storage Scale: InfiniBand/NDR, 310/13, CSI, AFM/rsync, Quorum=majority, Safeguarded Copy.
- Data & AI: Scale + COS + Ceph + Discover; AI challenge = scale + performance.
- Fusion: modernize at your pace; AI + VMs + containers; Metro DR; hub-and-spoke; recipes.
- Ceph: block/file/object; ERS; horizontal scale; Object Lock; raw capacity; STS.
- Match 360: accurate/flexible matching; PSAP comparators; questionnaire; MDM Publisher; 360 view.
- MDM: data fabric, golden record, CDO, AML/KYC, survivorship.
- Expert Care: B/A/P, TAM, eConfig, onsite code load extra charge, 4/8-year Assurance.`},{id:"level-2-master-handbook",title:"IBM Level 2 — Complete Master Handbook",file:"cheat-sheets/level-2-master-handbook.md",content:`# IBM Level 2 — Complete Master Handbook

IBM LEVEL 2 • COMPLETE MASTER HANDBOOK

watsonx.data intelligence • Integration • APIs • Events • Aspera • MFT • Client Discovery


| PURPOSE  A living, updateable handbook built from your exam attempts and prior IBM study sessions. It separates confirmed study cues from items that need course-slide verification. |
| --- |


| STATUS  watsonx.data intelligence latest recorded attempt: 12/15 (80%) PASS. This handbook also merges prior Event Automation and integration-family questions recovered from earlier conversations. |
| --- |


## 1. Portfolio mental map


| AREA | EXAM MENTAL MODEL |
| --- | --- |
| watsonx.data intelligence | Governance, catalog, quality, lineage and trusted data/data products. |
| IBM webMethods Hybrid Integration | Umbrella hybrid integration experience. Prior study material includes integration, API management, B2B/MFT and event endpoint management. |
| IBM Event Automation | Event-driven solution for detecting situations, acting in real time and putting business events to work. |
| IBM Aspera | High-speed file-transfer family; prior exams focused on large-file transfer, reliability, cloud environments and FASP. |
| Managed File Transfer (MFT) | Secure, reliable governed transfer workflows; recognize file-transfer pain points. |
| API Management / DataPower | API lifecycle and gateway/security/traffic-control concepts from the integration exam set. |


## 2. watsonx.data intelligence — Governance master sheet


| TERM / ANSWER | TRIGGER |
| --- | --- |
| Open by design | No vendor lock-in / easier technology-provider choice |
| Inadequate data literacy | Single biggest blocker for self-service access, confirmed in latest scored attempt |
| Chief Data Officer | Decision maker cue for understaffed/manual data-governance opportunity |
| IBM Large Language Models | Metadata generation/enrichment technology |
| Knowledge graph | Relationships between objects and entities; comprehensive view |
| Semantic Search | Find, understand and use governed, trusted, relevant assets |
| Data Virtualization | Transparent consumption across disparate data sources |
| Data lineage | Traceability; essential regulatory-compliance capability |
| Business vocabulary | Governance artifacts establishing consistent enterprise meaning |
| Data classification + profiling | Automated content analysis |
| Workflow management | Review, approval and publication of governance artifacts |
| Data Refinery | Clean/prepare data for analytics and AI |
| Sovereignty-aware policies | Jurisdiction-based governance/runtime enforcement |
| Data catalog | Strong cue when asked about automated curation of data assets at scale |
| Tokenization | Strong review cue when real value must not be exposed but referential/application behavior must survive |


| ELEVATOR PITCH  Accelerates insights by unifying data governance, data quality, data lineage and data sharing. |
| --- |


| CORRECTION BANK  Latest failed items were privacy method, IBM HR case-study outcome, and the core curation component. Tokenization and Data catalog are strong correction candidates. The HR outcome must be checked against the course slides before memorizing. |
| --- |


## 3. IBM Integration strategy & portfolio

- Use the client’s business pain first: siloed systems, slow integration, repetitive developer work, unreliable message/file movement, or difficulty governing APIs/events.
- Prior exam material contrasted broad integration strategy with narrow point capabilities. Identify whether the stem is asking for APIs, application integration, events, file transfer, or B2B.
- IBM webMethods Hybrid Integration appeared in our exam work as a major platform context. IBM material recovered in research describes integration, API Management, B2B integration and MFT, plus a hybrid control plane, federated API Management and integrated event endpoint management.
- For “industry-leading gateway” / throttling / gateway-control wording, keep DataPower Gateway in the API-management answer set.
- For highly responsive GraphQL APIs that combine data from silos while reducing code, keep API Connect/GraphQL capabilities in the review bank rather than confusing them with Data Virtualization.

## 4. API Management cheat sheet


| CUE | STUDY NOTE |
| --- | --- |
| API discovery/development friction | Position API management around reducing repetitive API lifecycle effort and making APIs easier to discover/govern. |
| Gateway | Think policy enforcement, traffic control, security, throttling and runtime mediation. |
| DataPower Gateway | Exam cue: gateway preventing unplanned outages through message-level throttling. |
| GraphQL | Exam cue: responsive GraphQL APIs / bringing together data while writing less code. |
| AI + APIs | Prior questions included centralized/secured interaction between enterprise apps and AI APIs; keep authentication, rate limiting, caching and usage visibility as recognition cues. |


## 5. IBM Event Automation


| PRIMARY GOAL  Turn events into actionable insights. Earlier exam questions also emphasized detecting situations, acting in real time and event-driven business responsiveness. |
| --- |


| CONCEPT | MEMORY HOOK |
| --- | --- |
| Event Endpoint Management (EEM) | Manage access, discovery, sharing and reuse of events. |
| Event Gateway | Prior quiz cue: decoupling, routing, traffic management and security. |
| AsyncAPI | Prior quiz cue: EEM can reduce the need for deep AsyncAPI knowledge when describing Kafka events. |
| IBM MQ + Event Automation | Study the complementary positioning: messages flowing over MQ can become/shareable events across the enterprise. |
| Skills discovery question | A prior question tested how to uncover lack of streaming skills, using developer familiarity with technologies such as Apache Flink as the cue. |
| Resource Units | Prior exam context: consumption-based pricing currency within IBM webMethods Hybrid Integration; verify exact entitlement wording in current course assets. |
| Event catalog/discovery | EEM questions focused on making existing events easier for developers to discover and reuse. |


| CURRENT PRODUCT NOTE  IBM’s public Event Automation page now carries an End of Marketing notice and says future Kafka/Flink event-driven solutions will be delivered by IBM Confluent. Keep this separate from historical exam wording. |
| --- |


## 6. IBM Aspera & high-speed file transfer


| TOPIC | EXAM CUE |
| --- | --- |
| FASP | Protocol name to associate with Aspera high-speed transfer in the exam bank. |
| Pain point | Large files, long-distance transfer performance, interrupted transfers, security/reliability and movement across cloud environments. |
| Aspera on Cloud | Cloud-based Aspera service context used in prior questions, including usage/overage concerns. |
| Automation | IBM documents multistep workflows with event-based triggers tied to Aspera on Cloud endpoints. |
| Workflow actions | IBM documentation says workflow actions can transfer files, send packages, call APIs or notify users. |
| MASV comparison | A prior exam question tested MASV file-size limits. Keep competitor-specific limits in a verification bucket because commercial limits can change. |


## 7. Managed File Transfer (MFT)

- When the stem says interrupted transfers + lack of security, think enterprise MFT capabilities around secure and reliable managed transfers.
- Do not confuse MFT with Aspera’s specific FASP protocol question. One is the managed transfer discipline/product capability set; the other is the high-speed transport technology cue.
- B2B, MFT, APIs, application integration and events may appear in the same integration portfolio question. First identify the workload.

## 8. Client discovery & objection handling


| CLIENT LANGUAGE | THINK |
| --- | --- |
| Manual governance + understaffing | CDO / governance automation conversation |
| Disparate data sources | Data Virtualization |
| No vendor lock-in | Open by design |
| Duplicate/lost transaction messages | Reliable enterprise messaging / transactional integrity cue |
| Integration is expensive/complicated | Reframe around silos, agility, modernization and business outcomes rather than selling features first |
| Developers spend too much time building/discovering APIs | API management |
| Event-driven skills shortage | EEM / simplified event discovery and standardized descriptions |
| Large transfer pain | Aspera/MFT depending performance vs managed-transfer wording |


## 9. Exam traps: similar answers, different products


| Data Virtualization ≠ replication  Virtualization = access/query abstraction; replication = copying/synchronizing. |
| --- |


| Semantic Search ≠ Relationship Explorer  Search = find relevant governed assets; relationship explorer = investigate connections. |
| --- |


| Lineage ≠ quality  Lineage = origin/change/consumption; quality = reliability/consistency/errors. |
| --- |


| LLMs ≠ watsonx.ai  Metadata-enrichment technology question used IBM Large Language Models. |
| --- |


| Aspera ≠ generic MFT  Aspera exam cues emphasize high-speed movement/FASP; MFT cues emphasize governed reliable transfer operations. |
| --- |


| Event Gateway ≠ Event Broker  Gateway cue in our prior quiz: decoupling/routing/traffic/security. |
| --- |


| Open by design ≠ hybrid multicloud  Provider freedom/no lock-in → open by design. |
| --- |


## 10. Recovered question bank


| DOMAIN | QUESTION CUE | ANSWER / MEMORY HOOK | STATUS |
| --- | --- | --- | --- |
| watsonx.data intelligence | No vendor lock-in | Open by design | Confirmed |
| watsonx.data intelligence | Single biggest blocker for self-service | Inadequate data literacy | Confirmed |
| watsonx.data intelligence | Understaffed/manual governance decision maker | Chief Data Officer | Confirmed |
| watsonx.data intelligence | Metadata generation/enrichment technology | IBM Large Language Models | Confirmed |
| watsonx.data intelligence | Objects/entities relationship technology | Knowledge graph | Confirmed |
| watsonx.data intelligence | Self-service governed asset discovery | Semantic Search | Confirmed |
| watsonx.data intelligence | 30-second pitch | Unify governance, quality, lineage, sharing | Confirmed |
| watsonx.data intelligence | Disparate sources | IBM Data Virtualization | Confirmed |
| watsonx.data intelligence | Regulatory compliance essential capability | Data lineage | Confirmed |
| watsonx.data intelligence | Governed foundation | Business vocabulary of governance artifacts | Confirmed |
| watsonx.data intelligence | Content analysis methods | Data classification and profiling | Confirmed |
| Event Automation | Primary goal | Turn events into actionable insights | Recovered prior question |
| Event Automation | EEM routing/traffic/security element | Event Gateway | Recovered prior question |
| Event Automation | EEM + Kafka documentation skill reduction | AsyncAPI document cue | Recovered prior question |
| Aspera | High-speed transfer protocol | FASP | Recovered recent exam history |
| API Management | Gateway / message-level throttling | DataPower Gateway | Recovered recent exam history |


## 11. Verification bucket — do not memorize blindly

- IBM HR case-study outcome in the data-governance course. Our prior proposed answer was contradicted by the latest score.
- Exact niche-player competitor pair in the governance quiz. The score confirms your selected answer was correct, but our retrieved record does not expose which option you clicked.
- Pricing terminology such as ratio table / metric calculator / sizing calculator. Verify against the exact course edition.
- Competitor commercial limits such as MASV file-size caps.
- Any statistics or regulatory fine totals tied to a dated course slide.

## 12. Ultra-fast last-minute decoder


| STEM WORDS | FAST RECALL |
| --- | --- |
| vendor lock-in | Open by design |
| metadata enrichment | IBM LLMs |
| relationships/entities | Knowledge graph |
| find trusted assets | Semantic Search |
| trace/compliance | Data lineage |
| disparate sources | Data Virtualization |
| common governance language | Business vocabulary |
| content analysis | Classification + profiling |
| event actionable insight | Event Automation |
| event routing/security | Event Gateway |
| Kafka event description | AsyncAPI cue |
| high-speed file transfer | Aspera / FASP |
| gateway throttling | DataPower Gateway |
| manual governance decision maker | CDO |


## 13. Living update log


| ATTEMPT | SCORE | SCOPE | UPDATE |
| --- | --- | --- | --- |
| 10/15 | 67% | Initial governance attempt | Built first correction bank |
| 12/15 | 80% PASS | Latest governance attempt | Confirmed 12 topics; isolated 3 weak areas |
| Prior sessions | Event / Integration / Aspera / API | Recovered from chat history | Merged into handbook |
| Next |  |  | Add exact answers + why + distractor |


## 14. Source notes

- Exam-attempt evidence comes from the question/score reports you supplied in this conversation and recovered prior Copilot conversation snippets.
- IBM public product pages were used to sanity-check high-level product positioning. Exam-specific seller wording can differ by course edition, so the course slides and speaker notes remain the authority for exact answer keys.
- Current public IBM material describes watsonx.data intelligence around governance/catalog, quality, lineage and data products; Event Automation around event-driven use cases and EEM; and Aspera Automation around event-triggered multistep workflows.`},{id:"watsonx-data-intelligence-cheat-sheet",title:"IBM watsonx.data intelligence — Level 2 Master Cheat Sheet",file:"cheat-sheets/watsonx-data-intelligence-cheat-sheet.md",content:`# IBM watsonx.data intelligence — Level 2 Master Cheat Sheet

IBM watsonx.data intelligence

LEVEL 2 • MASTER GOVERNANCE CHEAT SHEET

Living study document • Exam patterns • Client positioning • Corrections from your attempts


| RESULT SNAPSHOT  Latest attempt: 12/15 (80%) — PASS. Earlier attempt: 10/15 (67%). Focus now is eliminating the recurring distractor traps. |
| --- |


| HOW TO UPDATE  Add new questions to the Exam Log section. Mark confirmed correct answers ✅, failed/uncertain items ⚠, and add a one-line “why” so the document becomes stronger after every attempt. |
| --- |


## 1. The 30-second mental model


| ELEVATOR PITCH  watsonx.data intelligence accelerates insights by bringing together data governance, data quality, data lineage, cataloging/discovery, and data sharing/data products. |
| --- |

- Governance answers: business meaning, policies, access, compliance, privacy and trusted use.
- Catalog/discovery answers: find, understand and reuse governed assets.
- Quality answers: profile, classify, detect problems and improve trust.
- Lineage answers: where data came from, how it changed and where it is consumed.
- Sharing/data products answers: package and deliver trusted reusable data to consumers.

## 2. Core architecture and governance concepts


| TERM | EXAM-SAFE MEANING |
| --- | --- |
| Data catalog | Core discovery/curation layer. Connects technical metadata with business context and supports automated enrichment at scale. |
| Business vocabulary | A governed set of business terms, classifications, data classes, policies and other governance artifacts that creates consistent meaning. |
| Governance artifacts | Reusable objects that describe, classify, govern or protect data. Think “shared language + rules”. |
| Metadata enrichment | Automated enhancement of technical metadata with context, labels, descriptions and governance meaning. |
| IBM Large Language Models | The exam answer for the technology assisting/powering generation and enrichment of metadata. |
| Knowledge graph | Machine-learning-driven view of relationships between objects/entities. Exam cue: comprehensive views + relationships. |
| Semantic Search | Self-service discovery feature for quickly finding, understanding and using governed, trusted, relevant assets. |
| Data classification & profiling | Automated content-analysis methods used to understand what data is and how it should be used. |
| Workflow management | Routes governance artifacts through review, approval and publication. |
| Data Refinery | Cleanses and shapes data to reduce preparation effort before analytics/AI. |
| Data lineage | End-to-end trace of origin, movement, transformation and consumption. Key compliance capability. |
| Sovereignty-aware policies | Jurisdiction-aware rules that support enforcing handling/access requirements at runtime. |
| Open by design | Open/interoperable approach. Exam cue: switch providers / avoid vendor lock-in. |
| Data Virtualization | Makes disparate data sources consumable without requiring the user to treat them as separate silos; choose it when the question says transparent access across disparate sources. |


## 3. High-yield distinctions: do not mix these up


| LLMs vs watsonx.ai  If asked what powers metadata generation/enrichment → IBM Large Language Models. watsonx.ai is the broader AI/model platform distractor. |
| --- |


| Catalog vs Governance  If wording says “core” and “automate curation of data assets at scale,” strongly associate with Data catalog. Governance supplies policies, vocabulary and controls. |
| --- |


| Semantic Search vs Relationship Explorer  Find trusted/relevant assets → Semantic Search. Explore connections/relationships → Relationship Explorer. |
| --- |


| Virtualization vs Replication  Transparent consumption across disparate sources → Data Virtualization. Replication means copying/synchronizing data. |
| --- |


| Lineage vs Quality  Trace origin/transformation/compliance evidence → lineage. Accuracy/consistency/profiling/rules → quality. |
| --- |


| Business vocabulary vs AI governance  Governed data foundation → business vocabulary/governance artifacts. Responsible/explainable AI belongs to AI governance, not this data-foundation question. |
| --- |


| Open by design vs hybrid multicloud  No vendor lock-in / technology choice → Open by design. Hybrid/multicloud describes deployment/environment flexibility. |
| --- |


## 4. Privacy and protection

- Sensitive data includes confidential information and PII; governance controls should restrict exposure to users without a need to view it.
- Tokenization: replaces a sensitive value with a token so the real value is not exposed while preserving application/referential behavior. This is the key correction to review for your failed privacy question.
- Redaction: hides/removes visible sensitive content; less suited when the question emphasizes preserving a usable substitute value.
- Encryption: protects data cryptographically, but encrypted values do not preserve the original business format for normal processing.
- Obfuscation/masking: disguises values; watch the exact wording in the course when it contrasts this with tokenization.

## 5. Client conversation and selling cues


| Understaffed governance team + manual processes  Decision-maker answer seen in your passed attempt: Chief Data Officer. |
| --- |


| 30-second explanation  Accelerates insights by unifying data governance, data quality, data lineage and data sharing. |
| --- |


| Disparate sources need transparent consumption  Propose IBM Data Virtualization. |
| --- |


| Briefing already qualified  A live demo is the high-impact way to showcase capabilities matching the audience’s priorities. |
| --- |


| Governed data foundation  Definition of a business vocabulary of governance artifacts. |
| --- |


## 6. Challenges, blockers and benchmark facts

- Self-service blocker: Your latest passed attempt confirms “Inadequate data literacy resulting in a lack of understanding of data.”
- Common barriers can include data silos and poor quality/consistency. Read the stem carefully: “single biggest blocker” is a different cue from a general barriers question.
- 61%: course statistic associated with organizations unable to harness data to create a sustained competitive advantage.
- $1.26 billion USD: answer used in the course question about EU data-protection fines in the specified timeframe.

## 7. Competitive landscape cues

- The market is broad and fragmented, with full-platform competitors and niche/point solutions.
- Your latest attempt scored the niche-player question correctly. Keep the exact selected pair from the course UI in this section on the next attempt, because the score report does not reveal which option you selected.
- Important spelling check: course options may contain “donodo”; verify against the course slide/speaker notes before treating this as a vendor name.

## 8. Questions confirmed by your latest 12/15 attempt


| # | CONFIRMED ANSWER | WHY / TRIGGER |
| --- | --- | --- |
| Q1 | Open by design | No vendor lock-in / easy provider switching. |
| Q2 | Inadequate data literacy resulting in a lack of understanding of data | Single biggest blocker for self-service access. |
| Q3 | Chief Data Officer | Likely final decision maker for an understaffed/manual governance team opportunity. |
| Q4 | IBM Large Language Models | Power/assist metadata generation and enrichment. |
| Q5 | Knowledge graph | ML-driven comprehensive views showing relationships between objects/entities. |
| Q8 | Your selected niche-player pair was correct | Record the exact selected option next time; score alone does not expose it. |
| Q9 | Semantic Search | Quickly find, understand and use governed, trusted, relevant assets. |
| Q10 | Accelerates insights by unifying governance, quality, lineage and sharing | 30-second elevator explanation. |
| Q11 | IBM Data Virtualization | Transparent consumption across disparate data sources. |
| Q12 | Data lineage | Essential modern governance capability for regulatory compliance. |
| Q13 | Definition of a business vocabulary of governance artifacts | Governed data foundation capability. |
| Q15 | Data classification and profiling | Automated methods used in data content analysis. |


## 9. Failed items from the 12/15 attempt: correction zone


| Q6 • PRIVACY  Most likely correction: Tokenization. The stem emphasizes that the real value is not exposed while the stand-in preserves format/referential behavior so business processes continue. Re-check the course speaker notes before the next attempt. |
| --- |


| Q7 • IBM HR OUTCOME  The previously suggested “saved significant time finding/preparing/cleaning data” was NOT confirmed by your new attempt because Q7 remained wrong. Do not memorize it as the answer. Verify this case-study fact directly from the course slides/speaker notes. |
| --- |


| Q14 • CORE CURATION COMPONENT  Most likely correction: Data catalog. The stem says “at the core” and “automate the curation of data assets at scale,” language associated with an intelligent catalog and automated metadata enrichment. Verify against the course material before retaking. |
| --- |


## 10. Previous-attempt topics to retain

- Workflow management: Review, approval and publication processes during governance artifact creation.
- Data Refinery: Cleansing and preparing data before analytics/AI.
- Sovereignty-aware policies: Jurisdiction-based governance with runtime enforcement.
- Ratio table / pricing metric question: Previously identified as a weak area. Keep pricing/sizing terminology separate and verify exact course wording.
- Poor data quality and consistency: A plausible general barrier when the stem emphasizes access to the “right, high-quality” data; do not confuse with the “single biggest blocker” question.

## 11. Rapid exam decoder


| IF THE STEM SAYS… | THINK… |
| --- | --- |
| no vendor lock-in | Open by design |
| single biggest blocker / self-service | Inadequate data literacy |
| manual governance / understaffed team / final decision maker | Chief Data Officer |
| metadata generation/enrichment technology | IBM Large Language Models |
| relationships between objects/entities | Knowledge graph |
| real value hidden + referential integrity | Tokenization (review) |
| find governed trusted relevant assets | Semantic Search |
| 30-second solution pitch | Unify governance + quality + lineage + sharing |
| disparate sources / transparent consumption | IBM Data Virtualization |
| regulatory compliance / traceability | Data lineage |
| governed foundation / common enterprise language | Business vocabulary of governance artifacts |
| core automated curation at scale | Data catalog (review) |
| content analysis | Data classification and profiling |


## 12. Living Exam Log (update after every attempt)


| Date / Attempt | Score | Question / Topic | Correct answer | Lesson / distractor |
| --- | --- | --- | --- | --- |
| Attempt 1 | 10/15 (67%) | Initial diagnostic | See earlier notes | Several similar concepts were conflated. |
| Latest | 12/15 (80%) | PASS | 12 confirmed | Review privacy, IBM HR use case, and core curation component. |
| Next attempt |  |  |  |  |


## 13. Source & verification notes

- Primary authority for exam-specific wording: the IBM Level 2 course slides and speaker notes. Your score reports confirm whether your selected answer was right, but they do not show the selected option.
- IBM product documentation supports the broader concepts: integrated governance/catalog, data quality, lineage and data products; automated discovery/classification/enrichment; business context and policies; and self-service trusted data discovery.
- Treat course-specific statistics, named customer outcomes, pricing terminology and competitor classifications as “verify from course assets” items because they can be version-specific.`},{id:"expanded-question-bank",title:"IBM Master Study Handbook — Expanded Question Bank",file:"cheat-sheets/expanded-question-bank.md",content:`# IBM Master Study Handbook — Expanded Question Bank

IBM MASTER STUDY HANDBOOK

Phase One - Expanded Recovery Edition

Technical Sales | Storage | Data | AI | Planning | Security

Personal study edition for Christopher Damian MuneneUpdated 12 November 2026

Purpose: consolidate the recovered IBM course topics, verified quiz corrections, working answer keys, mental models, and a reusable Q&A bank. Answers marked CONFIRMED come from graded-attempt feedback or explicit corrections. WORKING answers remain candidates until a graded result verifies them.


## How to use this handbook


| Marker | Meaning | Action |
| --- | --- | --- |
| CONFIRMED | Verified by graded quiz feedback or explicit correction | Memorize |
| WORKING | Best current answer but not yet graded | Use cautiously; verify after attempt |
| ELIMINATED | Previously selected and graded incorrect | Do not repeat |
| RECOVERED | Question/topic recovered from prior study sessions | Add graded answer when available |


## Master Topic Map


| Track | What to master |
| --- | --- |
| IBM Storage Expert Care L2 | Service tiers, setup services, Storage Insights, TAM, Storage Scale entitlements |
| IBM Fusion | OpenShift platform, application portability, persistent/stateful storage, resilience, operators, hub-and-spoke protection |
| IBM Storage Ceph | Data challenges, data services, ransomware protection, scale-out, capacity/pricing, Fusion integration |
| IBM Match 360 / MDM | Differentiators, qualification, sizing, personas, healthcare, competitors, migration |
| watsonx.data intelligence / Governance | Governance, metadata, cataloging, lineage, data literacy, open architecture |
| IBM Controller | Financial consolidation, true-application approach, finance ownership, TCO, implementation/support |
| IBM Planning Analytics | Cubes/dimensions, TurboIntegrator snippets, forecasting, calculations, synchronization |
| IBM QRadar Suite Software | Chained offenses, case closure, SIEM reference sets, ransomware log sources, X-Force demo scripts |
| watsonx Orchestrate | Skills catalog and prebuilt automation capabilities |


## 1. IBM Storage Expert Care L2

- Think in service tiers: Basic -> Advanced -> Premium.
- Separate hardware maintenance, software/support entitlements, predictive support, and TAM deliverables.
- Watch NOT INCLUDED wording: exam distractors often insert a plausible but incorrect entitlement.
Q: Can machine setup services be selected for an IBM FlashSystem 7200?

A: Machine setup services can be selected with any Expert Care tier where ServicePacs are available for an additional charge; where unavailable, Lab Services is the fallback.

Status: CONFIRMED correction

Q: What is included with the FlashSystem 7300 Advanced tier?

A: IBM Hardware Maintenance + IBM Support Line for Storage + IBM Storage Virtualize + Predictive Support with IBM Storage Insights.

Status: CONFIRMED correction

Q: What is NOT included in Storage Scale System Premium?

A: IBM Software Maintenance.

Status: CONFIRMED correction

Q: What are the TAM deliverables?

A: Welcome call + technical support plan + monthly activity reports + quarterly interlock.

Status: CONFIRMED correction

Q: What prerequisite is required to purchase IBM Fusion HCI?

A: Red Hat OpenShift.

Status: CONFIRMED correction

Q: What benefit does IBM Storage Insights Pro provide?

A: Improved capacity planning, increased storage utilization, and enhanced performance monitoring.

Status: Recovered / working


## 2. IBM Fusion

- Core idea: a unified platform across environments built around Red Hat OpenShift.
- Persistent/stateful storage preserves application data beyond individual container lifecycle.
- Use resilience, persistence, cataloging, and control as distinct service concepts.
- Hub-and-spoke protection uses a lightweight component on protected clusters.
Q: A client wants to move existing applications without rewriting them. How does Fusion support this goal?

A: Use OpenShift-based modernization and virtualization capabilities to support applications across environments without forcing a full rewrite first.

Status: Recovered concept

Q: What is a key feature of IBM Fusion architecture?

A: Unified platform across environments.

Status: Recovered / working

Q: What is storage called when data is preserved even if containers stop and restart?

A: Stateful / persistent storage.

Status: Recovered / working

Q: What persona should sellers engage around a consistent developer experience across infrastructure?

A: Platform engineering / platform team persona.

Status: Recovered / working

Q: Which Fusion data service provides data discovery, tagging, and governance?

A: Cataloging.

Status: Recovered / working

Q: In hub-and-spoke architecture, what is deployed to a cluster so it can be protected?

A: A lightweight agent.

Status: Recovered / working


## 3. IBM Storage Ceph

- Position Ceph around scalable software-defined storage and flexible data access.
- Understand file, block, and object patterns and how operational scale-out affects client conversations.
- Tie ransomware/resilience questions to protection architecture rather than generic backup claims.
Q: What storage capacity basis is used to price IBM Storage Ceph?

A: Usable managed capacity.

Status: Recovered / working

Q: What operational benefit lets clients use their own servers and deploy on hard drives?

A: Hardware flexibility / software-defined deployment flexibility.

Status: Recovered concept

Q: What discovery question can identify a Ceph opportunity?

A: Ask about data growth, scaling requirements, and the difficulty/cost of expanding the current storage environment.

Status: Recovered concept

Q: How is IBM Storage Ceph incorporated into IBM Fusion?

A: Ceph provides scalable software-defined storage capabilities within the broader Fusion solution.

Status: Recovered concept


## 4. IBM Match 360 / Master Data Management

- Core outcome: trusted, unified entity/customer views from disparate sources.
- Key differentiators recovered in study sessions include matching accuracy and flexibility.
- Use qualification questions to expose fragmented data, slow entity resolution, poor data quality, and weak time-to-insight.
Q: What are key market differentiators for Match 360?

A: Matching Accuracy and Flexibility.

Status: Recovered / working

Q: How is exact sizing for Match 360 performed?

A: Fill the sizing questionnaire to evaluate requirements.

Status: Recovered / working

Q: What is the first step to move an existing IBM MDM customer to Match 360?

A: Evaluate the current MDM environment with the questionnaire.

Status: Recovered / working

Q: How can MDM help a healthcare prospect?

A: Create trusted patient/member/provider views across fragmented data to improve service and analytics.

Status: Recovered concept

Q: What should you emphasize when a prospect says a previous MDM/entity-resolution project was expensive with little ROI?

A: Position faster value from flexible matching and cloud-native master-data capabilities, while tying the solution to measurable business use cases.

Status: Recovered concept


## 5. watsonx.data intelligence and Data Governance

- Data lineage: lifecycle mapping of data origins, movement, transformations, and consumption.
- Data virtualization: query disparate sources without physically moving/copying all underlying data.
- Business vocabulary and governance artifacts create standardized enterprise language.
- Open by design emphasizes interoperability and avoidance of unnecessary vendor lock-in.
- Governance tooling supports cataloging, metadata enrichment, workflow and policy enforcement.
Q: What was identified in the recovered course material as the biggest blocker for self-service data access?

A: Inadequate data literacy resulting in a lack of understanding of data.

Status: Recovered study material

Q: Which role is likely the final decision maker when the data governance team is understaffed and evaluating watsonx.data intelligence?

A: Chief Data Officer.

Status: Recovered / working

Q: What technology assists the generation and enrichment of metadata in watsonx.data intelligence?

A: IBM Large Language Models / AI-assisted metadata enrichment.

Status: Recovered / working


## 6. IBM Controller

- IBM Controller is the statutory financial consolidation and management reporting solution covered in this track.
- The recovered course frames it as a purpose-built, true-application approach to consolidation.
- Key buyer message: finance ownership, rich consolidation functionality, lower technical dependency, and lower total cost of ownership.
Q: What is the IBM solution for statutory financial consolidation and management reporting?

A: IBM Controller.

Status: Recovered / working

Q: What is the primary benefit of IBM Controller for financial consolidation?

A: Lower total cost of ownership.

Status: Recovered / working

Q: What differentiators come with the true-application approach?

A: Low total cost of ownership, quick implementation, finance ownership, and purpose-built financial consolidation.

Status: Recovered / working

Q: What feature makes core application changes quick and easy?

A: Core functionality avoids scripting/coding and changes are made through a menu-driven user interface, reducing testing burden.

Status: Recovered / working

Q: For a client struggling with disparate subsidiary data and consolidated financial statements, what would you recommend?

A: IBM Controller for automated financial consolidation and consolidated reporting.

Status: Recovered / working


## 7. IBM Planning Analytics - Current Quiz Recovery

Latest attempt result supplied: 3/5 (60%), with a required passing grade of 75%. The review did not identify which two questions were incorrect, so none of these five should yet be promoted to CONFIRMED.

Q: What dimensions were included when creating the IS Reporting cube?

A: 1_IS Account, Department, IS_m and Version.

Status: WORKING

Q: When creating the iterate_members process, what snippet was added to the Script section prolog?

A: Iterate snippet.

Status: WORKING

Q: When building a forecast, which approach was used?

A: Univariate.

Status: WORKING

Q: When creating the calculation Sedan 1.8 L, what summarization method was used?

A: Aggregate.

Status: WORKING

Q: In Revenue Plan Completed, which hierarchies were cleared from synchronization?

A: Organization and product.

Status: WORKING

Correction rule: exactly two of the five working answers above need replacement once the graded per-question review is available.


## 8. IBM QRadar Suite Software Level 3

This section preserves only what the graded attempts actually established. Candidate answers are clearly separated from confirmed answers.

Q: How many "proceed by" entries are in the chained offense generated in use case 1?

A: 2

Status: CONFIRMED by graded attempt

Q: What case attribute must be updated before closing the case?

A: Resolution

Status: CONFIRMED by graded attempt

Q: What SIEM reference set is used to add the hash value from the artifacts?

A: Malware as a Service_MD5

Status: CONFIRMED by graded attempt

Q: What custom script replaces the malicious IP with another IP with a different X-Force risk score?

A: changeIP.sh

Status: WORKING | changeXFE.sh was graded incorrect; changeIP.sh is not yet confirmed

Q: What three SIEM log sources contribute to the Ransomware case?

A: VPN; QRadar EDR; IPS.

Status: WORKING | VPN + Sysmon + QRadar EDR and VPN + QRadar EDR + AppHost were graded incorrect


### QRadar eliminated answers

- Custom script: changeXFE.sh - ELIMINATED by graded attempt.
- Ransomware sources: VPN; Sysmon; QRadar EDR - ELIMINATED.
- Ransomware sources: VPN; QRadar EDR; AppHost - ELIMINATED.
- Earlier Maze_MD5 and Incident disposal selections were also disproven before Resolution and Malware as a Service_MD5 were confirmed.

## 9. watsonx Orchestrate

Q: Does watsonx Orchestrate include prebuilt automation capabilities?

A: Yes. The recovered quiz answer describes a Skills Catalog with thousands of prebuilt skills for areas such as HR, finance, procurement, and sales.

Status: Recovered / working


## 10. Expanded Recovered Question Bank - Rapid Review


| Track | Question trigger | Answer / recall | Status |
| --- | --- | --- | --- |
| Storage Expert Care | Machine setup service rule? | Any tier where ServicePacs are available, additional charge; Lab Services fallback. | CONFIRMED |
| Storage Expert Care | Advanced tier bundle? | Hardware Maintenance + Support Line for Storage + Storage Virtualize + Predictive Support with Storage Insights. | CONFIRMED |
| Storage Expert Care | TAM deliverables? | Welcome call + technical support plan + monthly activity reports + quarterly interlock. | CONFIRMED |
| Fusion | Architecture keyword? | Unified platform across environments. | WORKING |
| Fusion | Persistent container data type? | Stateful / persistent. | WORKING |
| Fusion | Discovery/tagging/governance service? | Cataloging. | WORKING |
| Ceph | Pricing capacity? | Usable managed capacity. | WORKING |
| Match 360 | Differentiator? | Matching Accuracy and Flexibility. | WORKING |
| Match 360 | Exact sizing? | Sizing questionnaire. | WORKING |
| Governance | Largest self-service blocker? | Inadequate data literacy. | RECOVERED |
| Controller | Statutory consolidation solution? | IBM Controller. | WORKING |
| Controller | Primary benefit? | Lower total cost of ownership. | WORKING |
| Planning Analytics | Forecast approach? | Univariate. | WORKING - 3/5 set |
| Planning Analytics | Summarization for Sedan 1.8 L? | Aggregate. | WORKING - 3/5 set |
| QRadar | Proceed-by count? | 2 | CONFIRMED |
| QRadar | Case closure attribute? | Resolution | CONFIRMED |
| QRadar | Artifact-hash reference set? | Malware as a Service_MD5 | CONFIRMED |
| QRadar | IP-change script? | changeIP.sh | WORKING |
| QRadar | Ransomware sources? | VPN + QRadar EDR + IPS | WORKING |
| Orchestrate | Prebuilt automation? | Skills Catalog with prebuilt skills. | RECOVERED |


## 11. Master Cram Sheet

- Storage Expert Care: setup service rule -> Advanced bundle -> exclusions -> TAM cadence.
- Fusion: OpenShift -> unified environments -> stateful persistence -> resilience -> cataloging -> lightweight hub/spoke agent.
- Ceph: scalable software-defined storage -> flexible file/block/object services -> usable managed capacity.
- Match 360: trusted entity view -> matching accuracy/flexibility -> questionnaire-led sizing/migration.
- Governance: lineage + catalog + metadata + vocabulary + automation + data literacy.
- Controller: statutory consolidation -> finance-owned -> purpose-built -> lower TCO -> menu-driven core changes.
- Planning Analytics: cube dimensions -> TI snippets -> forecasting -> calculation summarization -> synchronization.
- QRadar VERIFIED chain: 2 -> Resolution -> Malware as a Service_MD5.
- QRadar pending: changeIP.sh; VPN + QRadar EDR + IPS.

## 12. Update Protocol for Future Attempts

- After every attempt, capture the final score and the Correct/Incorrect marker for each question.
- Promote an answer to CONFIRMED only when the graded review supports it.
- Move a failed selection to ELIMINATED so it is never repeated.
- When only an overall score is visible, preserve the whole set as WORKING because the score alone does not reveal which individual answers failed.
- For each product, keep both a conceptual study section and an exact wording question bank.`}],cc={sessions:Bp,cheatSheets:jp},Up=cc.sessions,Xs=cc.cheatSheets;function at(e,t){return e.length>t?e.slice(0,t-1)+"…":e}function Gp(){const e=[],t=[],n=f=>{e.push({...f,x:0,y:0}),f.parentId&&t.push({id:`${f.parentId}__${f.id}`,source:f.parentId,target:f.id})};n({id:"root",label:"INDEX",shortLabel:"INDEX",kind:"root",parentId:null,pillarId:"root",meta:"IBM CLOUD & AI ARCHITECTURE // PHASE 1–3",tags:["index","architecture","phase-1","phase-2","phase-3"],markdown:`# IBM Cloud & AI Architecture Hub

A structured molecular map of the complete Phase 1–3 learning journey, Cornerstone CI/CD blueprint, Architecture Decision Records (ADRs), and converted Master Cheat Sheets.

- **Core Pillars:** 6 primary architectural domains
- **Subtopics:** Platform components, ADRs, Use Cases, and Master Cheat Sheets
- **Terminal Nodes:** Exam triggers, pipeline gates, and chronological sessions`}),_p.forEach(f=>{const y=`pillar-${f.id}`,O=f.title.replace(/^Layer \d+\s*—\s*/,"");n({id:y,label:O,shortLabel:at(O,24),kind:"pillar",parentId:"root",pillarId:y,meta:f.title.toUpperCase(),tags:[f.id,"pillar"],markdown:`# ${f.title}

${f.subtitle}

## Included Components
${f.nodes.map(c=>`- **${c.name}** (${c.badge}): ${c.shortRole}`).join(`
`)}`}),f.nodes.forEach(c=>{const u=`sub-${c.id}`;n({id:u,label:c.name,shortLabel:at(c.name,26),kind:"subtopic",parentId:y,pillarId:y,meta:`${c.phase} // ${c.badge}`,tags:[c.phase,c.badge,...c.examTriggers],markdown:`# ${c.name}

> **Mental Model:** ${c.mentalModel}

## Architecture & Exam Facts
${c.keyFacts.map(d=>`- ${d}`).join(`
`)}

## Quick Exam Triggers
${c.examTriggers.map(d=>`- \`${d}\``).join(`
`)}`}),c.examTriggers.forEach((d,v)=>{n({id:`term-${c.id}-trig-${v}`,label:d,shortLabel:at(d,30),kind:"terminal",parentId:u,pillarId:y,meta:`EXAM TRIGGER // ${c.badge}`,tags:[c.badge,"exam-trigger",d],markdown:`# Exam Trigger: ${d}

**Parent Component:** ${c.name} (${c.phase})

> ${c.mentalModel}

## Supporting Facts
${c.keyFacts.map(C=>`- ${C}`).join(`
`)}`})}),c.relatedSessions.slice(0,2).forEach(d=>{const v=Up.find(C=>C.id===d);v&&n({id:`term-${c.id}-sess-${v.index}`,label:`#${v.index} ${v.title}`,shortLabel:at(`#${v.index} ${v.title}`,28),kind:"terminal",parentId:u,pillarId:y,meta:`SESSION #${v.index} // ${v.speaker.toUpperCase()}`,tags:v.tags,markdown:`# ${v.title}

**Speaker:** ${v.speaker} | **File:** \`${v.file}\`

${v.content}`})})})});const r="pillar-blueprints-cheats";n({id:r,label:"ADRs, Use Cases & Cheat Sheets",shortLabel:"ADRs & Cheat Sheets",kind:"pillar",parentId:"root",pillarId:r,meta:"DECISION RECORDS // REFERENCE",tags:["adr","use-case","cheat-sheet","cornerstone"],markdown:`# ADRs, Enterprise Use Cases & Master Cheat Sheets

Centralized engineering decision records, Cornerstone CI/CD pipeline stages, production use cases, and converted Phase 1–2 Master Cheat Sheets.`});const i="sub-cornerstone-pipeline";n({id:i,label:"Cornerstone 8-Stage Pipeline",shortLabel:"Cornerstone Pipeline",kind:"subtopic",parentId:r,pillarId:r,meta:"PHASE 3 // CI/CD & LLMOPS",tags:["cornerstone","cicd","gitops"],markdown:`# Cornerstone End-to-End Pipeline

${qs.map(f=>`### 0${f.step}. ${f.title} (${f.tool})
${f.summary}
- **Gate:** \`${f.sloOrGate}\``).join(`

`)}`}),qs.forEach(f=>{n({id:`term-stage-${f.id}`,label:`0${f.step} ${f.title}`,shortLabel:`0${f.step} ${f.title}`,kind:"terminal",parentId:i,pillarId:r,meta:`STAGE 0${f.step} // ${f.tool.toUpperCase()}`,tags:["cornerstone",f.tool],markdown:`# Stage 0${f.step}: ${f.title}

**Primary Tooling:** ${f.tool}

${f.summary}

- **SLO / Quality Gate:** \`${f.sloOrGate}\`
- **Artifacts:** ${f.artifacts.map(y=>`\`${y}\``).join(", ")}`})});const o="sub-adrs";n({id:o,label:"Architecture Decision Records",shortLabel:"ADRs (001–004)",kind:"subtopic",parentId:r,pillarId:r,meta:"DOCS/ADR // TRADE-OFFS",tags:["adr","architecture"],markdown:`# Architecture Decision Records

${Ys.map(f=>`### ${f.id}: ${f.title}
**Context:** ${f.context}

**Decision:** ${f.decision}`).join(`

`)}`}),Ys.forEach(f=>{n({id:`term-${f.id}`,label:`${f.id}: ${at(f.title,26)}`,shortLabel:`${f.id} ${at(f.title,20)}`,kind:"terminal",parentId:o,pillarId:r,meta:`${f.id} // ${f.status.toUpperCase()}`,tags:["adr",f.phase],markdown:`# ${f.id}: ${f.title}

**Status:** ${f.status} | **Phase:** ${f.phase}

## Context
${f.context}

## Decision
${f.decision}

## Consequences
${f.consequences.map(y=>`- ${y}`).join(`
`)}`})});const a="sub-use-cases";n({id:a,label:"Enterprise Use Cases",shortLabel:"Enterprise Use Cases",kind:"subtopic",parentId:r,pillarId:r,meta:"REFERENCE PATTERNS",tags:["use-case","enterprise"],markdown:`# Enterprise Reference Use Cases

${Ks.map(f=>`### ${f.title}
**Industry:** ${f.industry}

${f.problem}`).join(`

`)}`}),Ks.forEach(f=>{n({id:`term-${f.id}`,label:f.title,shortLabel:at(f.title,28),kind:"terminal",parentId:a,pillarId:r,meta:`USE CASE // ${f.industry.toUpperCase()}`,tags:["use-case",...f.stack],markdown:`# ${f.title}

**Industry:** ${f.industry}

## Problem
${f.problem}

## Architecture Pattern
${f.architecturePattern}

## End-to-End Flow
${f.flow.map((y,O)=>`${O+1}. ${y}`).join(`
`)}

## Outcome
${f.outcome}`})});const s="sub-cheat-sheets";n({id:s,label:"Master Cheat Sheets",shortLabel:"Master Cheat Sheets",kind:"subtopic",parentId:r,pillarId:r,meta:"4 CONVERTED HANDBOOKS",tags:["cheat-sheet","cram","handbook"],markdown:`# Master Cheat Sheets & Question Bank

${Xs.map(f=>`- **${f.title}** (\`${f.file}\`)`).join(`
`)}`}),Xs.forEach(f=>{n({id:`term-${f.id}`,label:f.title,shortLabel:at(f.title,28),kind:"terminal",parentId:s,pillarId:r,meta:`CHEAT SHEET // ${f.file}`,tags:["cheat-sheet",f.id],markdown:f.content})});const l=new Map;e.forEach(f=>l.set(f.id,f));const p=new Map;e.forEach(f=>{if(f.parentId){const y=p.get(f.parentId)||[];y.push(f),p.set(f.parentId,y)}});const g=p.get("root")||[],m=310,h=210,k=125;g.forEach((f,y)=>{const O=y/g.length*Math.PI*2-Math.PI/2;f.x=Math.cos(O)*m,f.y=Math.sin(O)*m;const c=p.get(f.id)||[],u=Math.min(Math.PI*.9,Math.max(.45,c.length*.34));c.forEach((d,v)=>{const C=c.length===1?0:(v/(c.length-1)-.5)*u,I=O+C;d.x=f.x+Math.cos(I)*h,d.y=f.y+Math.sin(I)*h;const E=p.get(d.id)||[],T=Math.min(Math.PI*.95,Math.max(.4,E.length*.28));E.forEach((_,R)=>{const ce=E.length===1?0:(R/(E.length-1)-.5)*T,Oe=I+ce;_.x=d.x+Math.cos(Oe)*k,_.y=d.y+Math.sin(Oe)*k})})});for(let f=0;f<45;f++)for(let y=0;y<e.length;y++)for(let O=y+1;O<e.length;O++){const c=e[y],u=e[O];if(c.kind==="root"||u.kind==="root")continue;const d=u.x-c.x,v=u.y-c.y,C=Math.hypot(d,v)||.01,I=c.kind==="terminal"&&u.kind==="terminal"?56:c.kind==="pillar"||u.kind==="pillar"?110:80;if(C<I){const E=(I-C)/C*.35,T=d*E,_=v*E;c.kind!=="pillar"&&(c.x-=T,c.y-=_),u.kind!=="pillar"&&(u.x+=T,u.y+=_)}}return{nodes:e,edges:t}}function Ve(e){return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((n,r)=>n.startsWith("`")&&n.endsWith("`")?M.jsx("code",{className:"border border-[#E2E8F0] bg-[#F8FAFC] px-1 py-0.5 font-mono text-[12px] text-[#111111]",children:n.slice(1,-1)},r):n.startsWith("**")&&n.endsWith("**")?M.jsx("strong",{className:"font-semibold text-[#111111]",children:n.slice(2,-2)},r):M.jsx(qo.Fragment,{children:n},r))}const Vp=({content:e,highlight:t})=>{const n=e.split(/\r?\n/),r=[];let i=0;for(;i<n.length;){const o=n[i];if(o.trim().startsWith("```")){const a=o.trim().slice(3),s=[];for(i++;i<n.length&&!n[i].trim().startsWith("```");)s.push(n[i]),i++;r.push(M.jsxs("pre",{className:"my-3 overflow-x-auto border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-xs leading-relaxed text-[#111111]",children:[a&&M.jsx("div",{className:"mb-1.5 border-b border-[#E2E8F0] pb-1 text-[10px] uppercase tracking-widest text-[#64748B]",children:a}),M.jsx("code",{children:s.join(`
`)})]},`code-${i}`)),i++;continue}if(o.trim().startsWith("|")&&i+1<n.length&&n[i+1].includes("---")){const a=[];for(;i<n.length&&n[i].trim().startsWith("|");){const p=n[i].trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(g=>g.trim());a.push(p),i++}const s=a[0]||[],l=a.slice(2);r.push(M.jsx("div",{className:"my-4 overflow-x-auto border border-[#E2E8F0]",children:M.jsxs("table",{className:"w-full border-collapse text-left text-xs",children:[M.jsx("thead",{className:"border-b border-[#111111] bg-[#F8FAFC] text-[#111111]",children:M.jsx("tr",{children:s.map((p,g)=>M.jsx("th",{className:"border-r border-[#E2E8F0] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider last:border-r-0",children:Ve(p)},g))})}),M.jsx("tbody",{className:"divide-y divide-[#E2E8F0]",children:l.map((p,g)=>{const m=t&&p.some(h=>h.toLowerCase().includes(t.toLowerCase()));return M.jsx("tr",{className:m?"bg-[#0055FF]/5 text-[#111111]":"bg-white text-[#111111]",children:s.map((h,k)=>M.jsx("td",{className:"border-r border-[#E2E8F0] px-3 py-2 align-top leading-relaxed last:border-r-0",children:Ve(p[k]||"")},k))},g)})})]})},`tbl-${i}`));continue}if(/^\d+\.\s/.test(o.trim())){const a=[];for(;i<n.length&&/^\d+\.\s/.test(n[i].trim());)a.push(n[i].trim().replace(/^\d+\.\s/,"")),i++;r.push(M.jsx("ol",{className:"my-2.5 list-decimal space-y-1.5 pl-5 text-[13px] text-[#111111]",children:a.map((s,l)=>M.jsx("li",{className:"leading-relaxed",children:Ve(s)},l))},`ol-${i}`));continue}if(o.trim().startsWith("- ")){const a=[];for(;i<n.length&&n[i].trim().startsWith("- ");)a.push(n[i].trim().slice(2)),i++;r.push(M.jsx("ul",{className:"my-2.5 list-disc space-y-1.5 pl-5 text-[13px] text-[#111111]",children:a.map((s,l)=>M.jsx("li",{className:"leading-relaxed",children:Ve(s)},l))},`ul-${i}`));continue}o.startsWith("#### ")?r.push(M.jsx("h4",{className:"mt-4 mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]",children:Ve(o.slice(5))},`h4-${i}`)):o.startsWith("### ")?r.push(M.jsx("h3",{className:"mt-5 mb-2 text-sm font-semibold text-[#111111]",children:Ve(o.slice(4))},`h3-${i}`)):o.startsWith("## ")?r.push(M.jsx("h2",{className:"mt-6 mb-2.5 border-b border-[#E2E8F0] pb-1.5 text-sm font-bold uppercase tracking-wide text-[#111111]",children:Ve(o.slice(3))},`h2-${i}`)):o.startsWith("# ")?r.push(M.jsx("h1",{className:"mt-1 mb-3 text-lg font-bold tracking-tight text-[#111111]",children:Ve(o.slice(2))},`h1-${i}`)):o.startsWith("> ")?r.push(M.jsx("blockquote",{className:"my-3 border-l-2 border-[#0055FF] bg-[#F8FAFC] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#111111]",children:Ve(o.slice(2))},`bq-${i}`)):o.trim().length>0&&r.push(M.jsx("p",{className:"my-2 text-[13px] leading-relaxed text-[#111111]",children:Ve(o)},`p-${i}`)),i++}return M.jsx("div",{className:"space-y-0.5",children:r})},Pt="#0055FF";function $p(){const{nodes:e,edges:t}=ee.useMemo(()=>Gp(),[]),n=ee.useMemo(()=>{const S=new Map;return e.forEach(P=>S.set(P.id,P)),S},[e]),r=ee.useMemo(()=>{const S=new Map;return e.forEach(P=>S.set(P.id,new Set)),t.forEach(P=>{var N,Q;(N=S.get(P.source))==null||N.add(P.target),(Q=S.get(P.target))==null||Q.add(P.source)}),S},[e,t]),[i,o]=ee.useState(null),[a,s]=ee.useState(null),[l,p]=ee.useState(""),g=ee.useRef(null),m=ee.useRef(null),[h,k]=ee.useState({x:0,y:0,scale:.78}),[f,y]=ee.useState(!1),O=ee.useRef({x:0,y:0,vx:0,vy:0,moved:!1}),c=()=>{var P;const S=(P=m.current)==null?void 0:P.getBoundingClientRect();if(!S){k({x:500,y:380,scale:.72});return}k({x:S.width/2,y:S.height/2,scale:Math.min(.85,Math.max(.48,Math.min(S.width,S.height)/1150))})};ee.useEffect(()=>{c()},[]),ee.useEffect(()=>{const S=P=>{var N,Q;(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="k"?(P.preventDefault(),(N=g.current)==null||N.focus()):P.key==="Escape"&&(document.activeElement===g.current?(p(""),(Q=g.current)==null||Q.blur()):o(null))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[]);const u=l.trim().toLowerCase(),d=ee.useMemo(()=>{if(!u)return null;const S=new Set;return e.forEach(P=>{(P.label.toLowerCase().includes(u)||P.meta.toLowerCase().includes(u)||P.tags.some(N=>N.toLowerCase().includes(u))||P.markdown.toLowerCase().includes(u))&&S.add(P.id)}),S},[e,u]),v=ee.useMemo(()=>{if(!i)return[n.get("root")].filter(Boolean);const S=[];let P=n.get(i);for(;P;)S.unshift(P),P=P.parentId?n.get(P.parentId):void 0;return S},[i,n]),C=i&&n.get(i)||null,I=a||i,E=I?r.get(I):null,T=S=>{var x;const P=(x=m.current)==null?void 0:x.getBoundingClientRect(),N=P?P.width/2:400,Q=P?P.height/2:300;k(D=>{const b=Math.min(2.4,Math.max(.28,D.scale*S)),z=b/D.scale;return{scale:b,x:N-(N-D.x)*z,y:Q-(Q-D.y)*z}})},_=S=>{var D;S.preventDefault();const P=(D=m.current)==null?void 0:D.getBoundingClientRect();if(!P)return;const N=S.clientX-P.left,Q=S.clientY-P.top,x=S.deltaY<0?1.1:.9;k(b=>{const z=Math.min(2.4,Math.max(.28,b.scale*x)),U=z/b.scale;return{scale:z,x:N-(N-b.x)*U,y:Q-(Q-b.y)*U}})},R=S=>{S.button===0&&(y(!0),O.current={x:S.clientX,y:S.clientY,vx:h.x,vy:h.y,moved:!1})},ce=S=>{if(!f)return;const P=S.clientX-O.current.x,N=S.clientY-O.current.y;(Math.abs(P)>3||Math.abs(N)>3)&&(O.current.moved=!0),k(Q=>({...Q,x:O.current.vx+P,y:O.current.vy+N}))},Oe=()=>{y(!1)},Et=S=>{var x;o(S.id);const P=(x=m.current)==null?void 0:x.getBoundingClientRect();if(!P)return;const N=(P.width-(P.width>900?480:0))/2,Q=P.height/2;k(D=>({...D,x:N-S.x*D.scale,y:Q-S.y*D.scale}))};return M.jsxs("div",{className:"flex h-screen w-screen flex-col overflow-hidden bg-white text-[#111111]",children:[M.jsxs("header",{className:"z-20 flex h-12 shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4",children:[M.jsxs("div",{className:"flex min-w-0 items-center gap-4",children:[M.jsx("button",{onClick:()=>{o(null),c()},className:"shrink-0 font-mono text-xs font-semibold tracking-tight text-[#111111] hover:text-[#0055FF]",children:"IBM_ARCH_HUB"}),M.jsx("span",{className:"h-4 w-px bg-[#E2E8F0]"}),M.jsx("nav",{"aria-label":"Breadcrumb",className:"hidden min-w-0 items-center gap-1.5 overflow-hidden font-mono text-[11px] text-[#64748B] md:flex",children:v.map((S,P)=>{const N=P===v.length-1;return M.jsxs(qo.Fragment,{children:[P>0&&M.jsx("span",{className:"text-[#CBD5E1]",children:"/"}),M.jsx("button",{onClick:()=>{S.id==="root"?(o(null),c()):Et(S)},className:`truncate max-w-[180px] transition-colors ${N?"font-semibold text-[#0055FF]":"hover:text-[#111111]"}`,children:S.shortLabel.toUpperCase()})]},S.id)})})]}),M.jsxs("div",{className:"relative flex items-center",children:[M.jsx("input",{ref:g,type:"text",value:l,onChange:S=>p(S.target.value),placeholder:"Filter nodes (Ctrl+K)",className:"h-7 w-48 border border-[#E2E8F0] bg-white px-2.5 pr-12 font-mono text-xs text-[#111111] placeholder-[#64748B] focus:border-[#0055FF] focus:outline-none sm:w-64"}),l?M.jsx("button",{onClick:()=>p(""),className:"absolute right-2 font-mono text-[10px] text-[#64748B] hover:text-[#111111]",children:"ESC"}):M.jsx("span",{className:"pointer-events-none absolute right-2 font-mono text-[10px] text-[#64748B]",children:"⌘K"})]})]}),M.jsxs("div",{className:"relative flex-1 overflow-hidden",children:[M.jsx("div",{ref:m,onWheel:_,onMouseDown:R,onMouseMove:ce,onMouseUp:Oe,onMouseLeave:Oe,className:`h-full w-full select-none bg-white ${f?"cursor-grabbing":"cursor-grab"}`,children:M.jsx("svg",{className:"h-full w-full",children:M.jsxs("g",{transform:`translate(${h.x}, ${h.y}) scale(${h.scale})`,children:[t.map(S=>{const P=n.get(S.source),N=n.get(S.target);if(!P||!N)return null;const Q=I!==null&&(S.source===I||S.target===I),x=d!==null&&!d.has(S.source)&&!d.has(S.target);let D="#CBD5E1",b=1,z=1;return x?z=.2:I!==null&&(Q?(D=Pt,b=1.5,z=1):z=.3),M.jsx("line",{x1:P.x,y1:P.y,x2:N.x,y2:N.y,stroke:D,strokeWidth:b,opacity:z},S.id)}),e.map(S=>{const P=i===S.id,N=a===S.id,Q=(E==null?void 0:E.has(S.id))??!1,x=(d==null?void 0:d.has(S.id))??!1;let D=1;d!==null?D=x||P?1:.22:I!==null&&(D=P||N||Q?1:.3);const b=P||N||x?Pt:"#111111",z=U=>{U.stopPropagation(),!O.current.moved&&(S.kind==="root"?o("root"):o(S.id))};if(S.kind==="root"||S.kind==="pillar"){const U=S.kind==="root"?28:40,it=S.shortLabel.split(" "),Ue=Math.ceil(it.length/2),yn=it.slice(0,Ue).join(" "),Re=it.slice(Ue).join(" ");return M.jsxs("g",{transform:`translate(${S.x}, ${S.y})`,opacity:D,onMouseEnter:()=>s(S.id),onMouseLeave:()=>s(null),onClick:z,className:"cursor-pointer",children:[M.jsx("circle",{r:U,fill:"#FFFFFF",stroke:b,strokeWidth:N||P?2.2:1.5}),M.jsx("text",{textAnchor:"middle",y:Re?-2:3,fill:P||x?Pt:"#111111",fontSize:S.kind==="root"?10:9.5,fontWeight:700,fontFamily:"Inter, sans-serif",children:yn}),Re&&M.jsx("text",{textAnchor:"middle",y:10,fill:P||x?Pt:"#111111",fontSize:9.5,fontWeight:700,fontFamily:"Inter, sans-serif",children:Re})]},S.id)}return S.kind==="subtopic"?M.jsxs("g",{transform:`translate(${S.x}, ${S.y})`,opacity:D,onMouseEnter:()=>s(S.id),onMouseLeave:()=>s(null),onClick:z,className:"cursor-pointer",children:[M.jsx("circle",{r:13,fill:"#FFFFFF",stroke:b,strokeWidth:N||P?1.8:1}),M.jsx("text",{x:18,y:3,fill:P||x?Pt:"#111111",fontSize:10,fontWeight:600,fontFamily:"Inter, sans-serif",children:S.shortLabel})]},S.id):M.jsxs("g",{transform:`translate(${S.x}, ${S.y})`,opacity:D,onMouseEnter:()=>s(S.id),onMouseLeave:()=>s(null),onClick:z,className:"cursor-pointer",children:[M.jsx("circle",{r:N||P?4.5:3.5,fill:P||N||x?Pt:"#111111"}),M.jsx("text",{x:9,y:3,fill:P||x?Pt:"#64748B",fontSize:9,fontWeight:P||N?600:400,fontFamily:"JetBrains Mono, monospace",children:S.shortLabel})]},S.id)})]})})}),M.jsxs("div",{className:"fixed bottom-4 left-4 z-10 flex items-center border border-[#E2E8F0] bg-white font-mono text-xs text-[#111111]",children:[M.jsx("button",{onClick:()=>T(1.2),className:"px-3 py-1.5 hover:bg-[#F8FAFC] hover:text-[#0055FF]","aria-label":"Zoom in",children:"+"}),M.jsx("span",{className:"h-4 w-px bg-[#E2E8F0]"}),M.jsx("button",{onClick:()=>T(.8),className:"px-3 py-1.5 hover:bg-[#F8FAFC] hover:text-[#0055FF]","aria-label":"Zoom out",children:"-"}),M.jsx("span",{className:"h-4 w-px bg-[#E2E8F0]"}),M.jsx("button",{onClick:c,className:"px-3 py-1.5 hover:bg-[#F8FAFC] hover:text-[#0055FF]",children:"Reset"})]}),M.jsxs("div",{className:"pointer-events-none fixed bottom-4 left-44 z-10 hidden items-center gap-4 border border-[#E2E8F0] bg-white px-3 py-1.5 font-mono text-[10px] text-[#64748B] sm:flex",children:[M.jsxs("span",{children:["NODES: ",e.length]}),M.jsxs("span",{children:["BONDS: ",t.length]}),d&&M.jsxs("span",{className:"text-[#0055FF]",children:["MATCHES: ",d.size]})]}),M.jsx("aside",{className:`fixed right-0 top-12 z-30 flex h-[calc(100vh-3rem)] w-full flex-col border-l border-[#111111] bg-white transition-transform duration-200 ease-out sm:w-[500px] ${C?"translate-x-0":"translate-x-full"}`,"aria-hidden":!C,children:C&&M.jsxs(M.Fragment,{children:[M.jsxs("div",{className:"flex shrink-0 items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4",children:[M.jsxs("div",{className:"min-w-0",children:[M.jsx("div",{className:"font-mono text-[10px] uppercase tracking-widest text-[#64748B]",children:C.meta}),M.jsx("h2",{className:"mt-1 text-base font-bold leading-snug text-[#111111]",children:C.label})]}),M.jsx("button",{onClick:()=>o(null),className:"shrink-0 border border-[#E2E8F0] px-2.5 py-1 font-mono text-[11px] text-[#111111] hover:border-[#111111]",children:"CLOSE"})]}),M.jsx("div",{className:"flex-1 overflow-y-auto px-6 py-5",children:M.jsx(Vp,{content:C.markdown,highlight:u})}),C.tags.length>0&&M.jsx("div",{className:"flex shrink-0 flex-wrap gap-1.5 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3",children:C.tags.slice(0,6).map(S=>M.jsxs("button",{onClick:()=>p(S),className:"border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[10px] text-[#64748B] hover:border-[#0055FF] hover:text-[#0055FF]",children:["#",S]},S))})]})})]})]})}Yi.createRoot(document.getElementById("root")).render(M.jsx(qo.StrictMode,{children:M.jsx($p,{})}));
