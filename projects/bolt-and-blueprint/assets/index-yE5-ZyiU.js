var yb=Object.defineProperty;var Mb=(r,e,i)=>e in r?yb(r,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[e]=i;var Ve=(r,e,i)=>Mb(r,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var fp={exports:{}},Gl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cS;function bb(){if(cS)return Gl;cS=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:r,type:s,key:h,ref:l!==void 0?l:null,props:u}}return Gl.Fragment=e,Gl.jsx=i,Gl.jsxs=i,Gl}var fS;function Eb(){return fS||(fS=1,fp.exports=bb()),fp.exports}var P=Eb(),hp={exports:{}},gt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hS;function Tb(){if(hS)return gt;hS=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),b=Symbol.iterator;function E(R){return R===null||typeof R!="object"?null:(R=b&&R[b]||R["@@iterator"],typeof R=="function"?R:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,M={};function U(R,J,_e){this.props=R,this.context=J,this.refs=M,this.updater=_e||D}U.prototype.isReactComponent={},U.prototype.setState=function(R,J){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,J,"setState")},U.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function H(){}H.prototype=U.prototype;function O(R,J,_e){this.props=R,this.context=J,this.refs=M,this.updater=_e||D}var I=O.prototype=new H;I.constructor=O,y(I,U.prototype),I.isPureReactComponent=!0;var N=Array.isArray;function x(){}var C={H:null,A:null,T:null,S:null},q=Object.prototype.hasOwnProperty;function z(R,J,_e){var be=_e.ref;return{$$typeof:r,type:R,key:J,ref:be!==void 0?be:null,props:_e}}function V(R,J){return z(R.type,J,R.props)}function $(R){return typeof R=="object"&&R!==null&&R.$$typeof===r}function k(R){var J={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(_e){return J[_e]})}var le=/\/+/g;function ie(R,J){return typeof R=="object"&&R!==null&&R.key!=null?k(""+R.key):J.toString(36)}function Y(R){switch(R.status){case"fulfilled":return R.value;case"rejected":throw R.reason;default:switch(typeof R.status=="string"?R.then(x,x):(R.status="pending",R.then(function(J){R.status==="pending"&&(R.status="fulfilled",R.value=J)},function(J){R.status==="pending"&&(R.status="rejected",R.reason=J)})),R.status){case"fulfilled":return R.value;case"rejected":throw R.reason}}throw R}function G(R,J,_e,be,Se){var ke=typeof R;(ke==="undefined"||ke==="boolean")&&(R=null);var st=!1;if(R===null)st=!0;else switch(ke){case"bigint":case"string":case"number":st=!0;break;case"object":switch(R.$$typeof){case r:case e:st=!0;break;case _:return st=R._init,G(st(R._payload),J,_e,be,Se)}}if(st)return Se=Se(R),st=be===""?"."+ie(R,0):be,N(Se)?(_e="",st!=null&&(_e=st.replace(le,"$&/")+"/"),G(Se,J,_e,"",function(et){return et})):Se!=null&&($(Se)&&(Se=V(Se,_e+(Se.key==null||R&&R.key===Se.key?"":(""+Se.key).replace(le,"$&/")+"/")+st)),J.push(Se)),1;st=0;var Ee=be===""?".":be+":";if(N(R))for(var me=0;me<R.length;me++)be=R[me],ke=Ee+ie(be,me),st+=G(be,J,_e,ke,Se);else if(me=E(R),typeof me=="function")for(R=me.call(R),me=0;!(be=R.next()).done;)be=be.value,ke=Ee+ie(be,me++),st+=G(be,J,_e,ke,Se);else if(ke==="object"){if(typeof R.then=="function")return G(Y(R),J,_e,be,Se);throw J=String(R),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return st}function Q(R,J,_e){if(R==null)return R;var be=[],Se=0;return G(R,be,"","",function(ke){return J.call(_e,ke,Se++)}),be}function ne(R){if(R._status===-1){var J=R._result,_e=J();_e.then(function(be){(R._status===0||R._status===-1)&&(R._status=1,R._result=be,_e.status===void 0&&(_e.status="fulfilled",_e.value=be))},function(be){(R._status===0||R._status===-1)&&(R._status=2,R._result=be,_e.status===void 0&&(_e.status="rejected",_e.reason=be))}),R._status===-1&&(R._status=0,R._result=_e)}if(R._status===1)return R._result.default;throw R._result}var he=typeof reportError=="function"?reportError:function(R){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof R=="object"&&R!==null&&typeof R.message=="string"?String(R.message):String(R),error:R});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",R);return}console.error(R)};function De(R){var J=C.T,_e={};_e.types=J!==null?J.types:null,C.T=_e;try{var be=R(),Se=C.S;Se!==null&&Se(_e,be),typeof be=="object"&&be!==null&&typeof be.then=="function"&&be.then(x,he)}catch(ke){he(ke)}finally{J!==null&&_e.types!==null&&(J.types=_e.types),C.T=J}}function ae(R){var J=C.T;if(J!==null){var _e=J.types;_e===null?J.types=[R]:_e.indexOf(R)===-1&&_e.push(R)}else De(ae.bind(null,R))}var Re={map:Q,forEach:function(R,J,_e){Q(R,function(){J.apply(this,arguments)},_e)},count:function(R){var J=0;return Q(R,function(){J++}),J},toArray:function(R){return Q(R,function(J){return J})||[]},only:function(R){if(!$(R))throw Error("React.Children.only expected to receive a single React element child.");return R}};return gt.Activity=g,gt.Children=Re,gt.Component=U,gt.Fragment=i,gt.Profiler=l,gt.PureComponent=O,gt.StrictMode=s,gt.Suspense=p,gt.ViewTransition=S,gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,gt.__COMPILER_RUNTIME={__proto__:null,c:function(R){return C.H.useMemoCache(R)}},gt.addTransitionType=ae,gt.cache=function(R){return function(){return R.apply(null,arguments)}},gt.cacheSignal=function(){return null},gt.cloneElement=function(R,J,_e){if(R==null)throw Error("The argument must be a React element, but you passed "+R+".");var be=y({},R.props),Se=R.key;if(J!=null)for(ke in J.key!==void 0&&(Se=""+J.key),J)!q.call(J,ke)||ke==="key"||ke==="__self"||ke==="__source"||ke==="ref"&&J.ref===void 0||(be[ke]=J[ke]);var ke=arguments.length-2;if(ke===1)be.children=_e;else if(1<ke){for(var st=Array(ke),Ee=0;Ee<ke;Ee++)st[Ee]=arguments[Ee+2];be.children=st}return z(R.type,Se,be)},gt.createContext=function(R){return R={$$typeof:h,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null},R.Provider=R,R.Consumer={$$typeof:u,_context:R},R},gt.createElement=function(R,J,_e){var be,Se={},ke=null;if(J!=null)for(be in J.key!==void 0&&(ke=""+J.key),J)q.call(J,be)&&be!=="key"&&be!=="__self"&&be!=="__source"&&(Se[be]=J[be]);var st=arguments.length-2;if(st===1)Se.children=_e;else if(1<st){for(var Ee=Array(st),me=0;me<st;me++)Ee[me]=arguments[me+2];Se.children=Ee}if(R&&R.defaultProps)for(be in st=R.defaultProps,st)Se[be]===void 0&&(Se[be]=st[be]);return z(R,ke,Se)},gt.createRef=function(){return{current:null}},gt.forwardRef=function(R){return{$$typeof:d,render:R}},gt.isValidElement=$,gt.lazy=function(R){return{$$typeof:_,_payload:{_status:-1,_result:R},_init:ne}},gt.memo=function(R,J){return{$$typeof:m,type:R,compare:J===void 0?null:J}},gt.startTransition=De,gt.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},gt.use=function(R){return C.H.use(R)},gt.useActionState=function(R,J,_e){return C.H.useActionState(R,J,_e)},gt.useCallback=function(R,J){return C.H.useCallback(R,J)},gt.useContext=function(R){return C.H.useContext(R)},gt.useDebugValue=function(){},gt.useDeferredValue=function(R,J){return C.H.useDeferredValue(R,J)},gt.useEffect=function(R,J){return C.H.useEffect(R,J)},gt.useEffectEvent=function(R){return C.H.useEffectEvent(R)},gt.useId=function(){return C.H.useId()},gt.useImperativeHandle=function(R,J,_e){return C.H.useImperativeHandle(R,J,_e)},gt.useInsertionEffect=function(R,J){return C.H.useInsertionEffect(R,J)},gt.useLayoutEffect=function(R,J){return C.H.useLayoutEffect(R,J)},gt.useMemo=function(R,J){return C.H.useMemo(R,J)},gt.useOptimistic=function(R,J){return C.H.useOptimistic(R,J)},gt.useReducer=function(R,J,_e){return C.H.useReducer(R,J,_e)},gt.useRef=function(R){return C.H.useRef(R)},gt.useState=function(R){return C.H.useState(R)},gt.useSyncExternalStore=function(R,J,_e){return C.H.useSyncExternalStore(R,J,_e)},gt.useTransition=function(){return C.H.useTransition()},gt.version="19.3.1",gt}var dS;function Bm(){return dS||(dS=1,hp.exports=Tb()),hp.exports}var vt=Bm(),dp={exports:{}},Vl={},pp={exports:{}},mp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pS;function Ab(){return pS||(pS=1,(function(r){function e(Y,G){var Q=Y.length;Y.push(G);e:for(;0<Q;){var ne=Q-1>>>1,he=Y[ne];if(0<l(he,G))Y[ne]=G,Y[Q]=he,Q=ne;else break e}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var G=Y[0],Q=Y.pop();if(Q!==G){Y[0]=Q;e:for(var ne=0,he=Y.length,De=he>>>1;ne<De;){var ae=2*(ne+1)-1,Re=Y[ae],R=ae+1,J=Y[R];if(0>l(Re,Q))R<he&&0>l(J,Re)?(Y[ne]=J,Y[R]=Q,ne=R):(Y[ne]=Re,Y[ae]=Q,ne=ae);else if(R<he&&0>l(J,Q))Y[ne]=J,Y[R]=Q,ne=R;else break e}}return G}function l(Y,G){var Q=Y.sortIndex-G.sortIndex;return Q!==0?Q:Y.id-G.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();r.unstable_now=function(){return h.now()-d}}var p=[],m=[],_=1,g=null,S=3,b=!1,E=!1,D=!1,y=!1,M=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,H=typeof setImmediate<"u"?setImmediate:null;function O(Y){for(var G=i(m);G!==null;){if(G.callback===null)s(m);else if(G.startTime<=Y)s(m),G.sortIndex=G.expirationTime,e(p,G);else break;G=i(m)}}function I(Y){if(D=!1,O(Y),!E)if(i(p)!==null)E=!0,N||(N=!0,$());else{var G=i(m);G!==null&&ie(I,G.startTime-Y)}}var N=!1,x=-1,C=5,q=-1;function z(){return y?!0:!(r.unstable_now()-q<C)}function V(){if(y=!1,N){var Y=r.unstable_now();q=Y;var G=!0;try{e:{E=!1,D&&(D=!1,U(x),x=-1),b=!0;var Q=S;try{t:{for(O(Y),g=i(p);g!==null&&!(g.expirationTime>Y&&z());){var ne=g.callback;if(typeof ne=="function"){g.callback=null,S=g.priorityLevel;var he=ne(g.expirationTime<=Y);if(Y=r.unstable_now(),typeof he=="function"){g.callback=he,O(Y),G=!0;break t}g===i(p)&&s(p),O(Y)}else s(p);g=i(p)}if(g!==null)G=!0;else{var De=i(m);De!==null&&ie(I,De.startTime-Y),G=!1}}break e}finally{g=null,S=Q,b=!1}G=void 0}}finally{G?$():N=!1}}}var $;if(typeof H=="function")$=function(){H(V)};else if(typeof MessageChannel<"u"){var k=new MessageChannel,le=k.port2;k.port1.onmessage=V,$=function(){le.postMessage(null)}}else $=function(){M(V,0)};function ie(Y,G){x=M(function(){Y(r.unstable_now())},G)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(Y){Y.callback=null},r.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<Y?Math.floor(1e3/Y):5},r.unstable_getCurrentPriorityLevel=function(){return S},r.unstable_next=function(Y){switch(S){case 1:case 2:case 3:var G=3;break;default:G=S}var Q=S;S=G;try{return Y()}finally{S=Q}},r.unstable_requestPaint=function(){y=!0},r.unstable_runWithPriority=function(Y,G){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var Q=S;S=Y;try{return G()}finally{S=Q}},r.unstable_scheduleCallback=function(Y,G,Q){var ne=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?ne+Q:ne):Q=ne,Y){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=Q+he,Y={id:_++,callback:G,priorityLevel:Y,startTime:Q,expirationTime:he,sortIndex:-1},Q>ne?(Y.sortIndex=Q,e(m,Y),i(p)===null&&Y===i(m)&&(D?(U(x),x=-1):D=!0,ie(I,Q-ne))):(Y.sortIndex=he,e(p,Y),E||b||(E=!0,N||(N=!0,$()))),Y},r.unstable_shouldYield=z,r.unstable_wrapCallback=function(Y){var G=S;return function(){var Q=S;S=G;try{return Y.apply(this,arguments)}finally{S=Q}}}})(mp)),mp}var mS;function wb(){return mS||(mS=1,pp.exports=Ab()),pp.exports}var gp={exports:{}},qn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gS;function Rb(){if(gS)return qn;gS=1;var r=Bm();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)g+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,S){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===h?h:""+b,children:_,containerInfo:g,implementation:S}}var p=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return qn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,qn.browser=function(_){return{$$typeof:u,_reason:_}},qn.createPortal=function(_,g){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,S)},qn.flushSync=function(_){var g=p.T,S=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=S,s.d.f()}},qn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},qn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},qn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var S=g.as,b=m(S,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,D=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;S==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:b,integrity:E,fetchPriority:D}):S==="script"&&s.d.X(_,{crossOrigin:b,integrity:E,fetchPriority:D,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},qn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var S=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},qn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var S=g.as,b=m(S,g.crossOrigin);s.d.L(_,S,{crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},qn.preloadModule=function(_,g){if(typeof _=="string")if(g){var S=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},qn.requestFormReset=function(_){s.d.r(_)},qn.unstable_batchedUpdates=function(_,g){return _(g)},qn.useFormState=function(_,g,S){return p.H.useFormState(_,g,S)},qn.useFormStatus=function(){return p.H.useHostTransitionStatus()},qn.version="19.3.1",qn}var _S;function Cb(){if(_S)return gp.exports;_S=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),gp.exports=Rb(),gp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vS;function Db(){if(vS)return Vl;vS=1;var r=wb(),e=Bm(),i=Cb();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===o)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=c,o=f;else{for(var v=!1,T=c.child;T;){if(T===a){v=!0,a=c,o=f;break}if(T===o){v=!0,o=c,a=f;break}T=T.sibling}if(!v){for(T=f.child;T;){if(T===a){v=!0,a=f,o=c;break}if(T===o){v=!0,o=f,a=c;break}T=T.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,o,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,o,c,f))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=S(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,o))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,U=null;function H(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function O(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(M=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function N(t,n,a){for(var o=0,c=t;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)t=a(t),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var x=Object.assign,C=Symbol.for("react.element"),q=Symbol.for("react.transitional.element"),z=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),le=Symbol.for("react.consumer"),ie=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),he=Symbol.for("react.lazy"),De=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),Re=Symbol.for("react.memo_cache_sentinel"),R=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),_e=Symbol.iterator;function be(t){return t===null||typeof t!="object"?null:(t=_e&&t[_e]||t["@@iterator"],typeof t=="function"?t:null)}var Se=Symbol.for("react.client.reference");function ke(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Se?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case k:return"Profiler";case $:return"StrictMode";case G:return"Suspense";case Q:return"SuspenseList";case De:return"Activity";case R:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case z:return"Portal";case ie:return t.displayName||"Context";case le:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ne:return n=t.displayName||null,n!==null?n:ke(t.type)||"Memo";case he:n=t._payload,t=t._init;try{return ke(t(n))}catch{}}return null}var st=Array.isArray,Ee=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,et={pending:!1,data:null,method:null,action:null},lt=[],Jt=-1;function Ft(t){return{current:t}}function Xt(t){0>Jt||(t.current=lt[Jt],lt[Jt]=null,Jt--)}function ct(t,n){Jt++,lt[Jt]=t.current,t.current=n}var vn=Ft(null),pn=Ft(null),Sn=Ft(null),Bn=Ft(null);function Fn(t,n){switch(ct(Sn,n),ct(pn,t),ct(vn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Sv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Sv(n),t=xv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Xt(vn),ct(vn,t)}function Z(){Xt(vn),Xt(pn),Xt(Sn)}function Yn(t){var n=t.memoizedState;n!==null&&(fo._currentValue=n.memoizedState,ct(Bn,t)),n=vn.current;var a=xv(n,t.type);n!==a&&(ct(pn,t),ct(vn,a))}function qt(t){pn.current===t&&(Xt(vn),Xt(pn)),Bn.current===t&&(Xt(Bn),fo._currentValue=et)}var $t,Pe;function en(t){if($t===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);$t=n&&n[1]||"",Pe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$t+t+Pe}var ut=!1;function ht(t,n){if(!t||ut)return"";ut=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Me=function(){throw Error()};if(Object.defineProperty(Me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Me,[])}catch(He){var K=He}Reflect.construct(t,[],Me)}else{try{Me.call()}catch(He){K=He}Me=!1;try{var ue=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Me=!0,new t}finally{Me&&(ue!==void 0?Object.defineProperty(t.prototype,"props",ue):delete t.prototype.props)}}}else{try{throw Error()}catch(He){K=He}(Me=t())&&typeof Me.catch=="function"&&Me.catch(function(){})}}catch(He){if(He&&K&&typeof He.stack=="string")return[He.stack,K.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),v=f[0],T=f[1];if(v&&T){var B=v.split(`
`),te=T.split(`
`);for(c=o=0;o<B.length&&!B[o].includes("DetermineComponentFrameRoot");)o++;for(;c<te.length&&!te[c].includes("DetermineComponentFrameRoot");)c++;if(o===B.length||c===te.length)for(o=B.length-1,c=te.length-1;1<=o&&0<=c&&B[o]!==te[c];)c--;for(;1<=o&&0<=c;o--,c--)if(B[o]!==te[c]){if(o!==1||c!==1)do if(o--,c--,0>c||B[o]!==te[c]){var fe=`
`+B[o].replace(" at new "," at ");return t.displayName&&fe.includes("<anonymous>")&&(fe=fe.replace("<anonymous>",t.displayName)),fe}while(1<=o&&0<=c);break}}}finally{ut=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?en(a):""}function L(t,n){switch(t.tag){case 26:case 27:case 5:return en(t.type);case 16:return en("Lazy");case 13:return t.child!==n&&n!==null?en("Suspense Fallback"):en("Suspense");case 19:return en("SuspenseList");case 0:case 15:return ht(t.type,!1);case 11:return ht(t.type.render,!1);case 1:return ht(t.type,!0);case 31:return en("Activity");case 30:return en("ViewTransition");default:return""}}function A(t){try{var n="",a=null;do n+=L(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var re=Object.prototype.hasOwnProperty,Ae=r.unstable_scheduleCallback,ye=r.unstable_cancelCallback,Ue=r.unstable_shouldYield,Ie=r.unstable_requestPaint,pe=r.unstable_now,ve=r.unstable_getCurrentPriorityLevel,Le=r.unstable_ImmediatePriority,je=r.unstable_UserBlockingPriority,F=r.unstable_NormalPriority,ge=r.unstable_LowPriority,we=r.unstable_IdlePriority,Ce=r.log,Be=r.unstable_setDisableYieldValue,ze=null,$e=null;function Te(t){if(typeof Ce=="function"&&Be(t),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(ze,t)}catch{}}var at=Math.clz32?Math.clz32:Mt,tt=Math.log,Xe=Math.LN2;function Mt(t){return t>>>=0,t===0?32:31-(tt(t)/Xe|0)|0}var cn=256,Zn=262144,Ws=4194304;function qi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Er(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var T=o&134217727;return T!==0?(o=T&~f,o!==0?c=qi(o):(v&=T,v!==0?c=qi(v):a||(a=T&~t,a!==0&&(c=qi(a))))):(T=o&~f,T!==0?c=qi(T):v!==0?c=qi(v):a||(a=o&~t,a!==0&&(c=qi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function rs(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Zo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-at(a),c=1<<o;n|=t[o],a&=~c}return n}function wa(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tr(){var t=Ws;return Ws<<=1,(Ws&62914560)===0&&(Ws=4194304),t}function Ar(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function os(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function wr(t,n,a,o,c,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,B=t.expirationTimes,te=t.hiddenUpdates;for(a=v&~a;0<a;){var fe=31-at(a),Me=1<<fe;T[fe]=0,B[fe]=-1;var K=te[fe];if(K!==null)for(te[fe]=null,fe=0;fe<K.length;fe++){var ue=K[fe];ue!==null&&(ue.lane&=-536870913)}a&=~Me}o!==0&&jo(t,o,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function jo(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-at(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Ko(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-at(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function ls(t,n){var a=n&-n;return a=(a&42)!==0?1:Qo(a),(a&(t.suspendedLanes|n))!==0?0:a}function Qo(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Rr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Jo(){var t=me.p;return t!==0?t:(t=window.event,t===void 0?32:iS(t.type))}function hu(t,n){var a=me.p;try{return me.p=t,n()}finally{me.p=a}}var Yi=Math.random().toString(36).slice(2),Cn="__reactFiber$"+Yi,Hn="__reactProps$"+Yi,w="__reactContainer$"+Yi,W="__reactEvents$"+Yi,de="__reactListeners$"+Yi,oe="__reactHandles$"+Yi,ce="__reactResources$"+Yi,Ne="__reactMarker$"+Yi,Ye="__reactLoad$"+Yi;function Oe(t){delete t[Cn],delete t[Hn],delete t[de],delete t[oe]}function Fe(t){var n;if(n=t[Cn])return n;for(var a=t.parentNode;a;){if(n=a[w]||a[Cn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=zv(t);t!==null;){if(a=t[Cn])return a;t=zv(t)}return n}t=a,a=t.parentNode}return null}function nt(t){if(t=t[Cn]||t[w]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function rt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function St(t){var n=t[ce];return n||(n=t[ce]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ge(t){t[Ne]=!0}function Tt(t){t[Ye]=void 0}var fn=new Set,Yt={};function Ot(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(Yt[t]=n,t=0;t<n.length;t++)fn.add(n[t])}var Qe=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ln={},zt={};function Ra(t){return re.call(zt,t)?!0:re.call(Ln,t)?!1:Qe.test(t)?zt[t]=!0:(Ln[t]=!0,!1)}var dt=!1;function qs(){var t=dt;return dt=!1,t}function Si(t,n,a){if(Ra(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Oi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function xt(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function Vt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function li(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function nn(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function gn(t){if(!t._valueTracker){var n=li(t)?"checked":"value";t._valueTracker=nn(t,n,""+t[n])}}function xi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=li(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var du=/[\n"\\]/g;function Pi(t){return t.replace(du,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Vf(t,n,a,o,c,f,v,T){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Vt(n)):t.value!==""+Vt(n)&&(t.value=""+Vt(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?kf(t,Vt(t.value)):kf(t,Vt(n)):a!=null?kf(t,Vt(a)):o!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+Vt(T):t.removeAttribute("name")}function l0(t,n,a,o,c,f,v,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){gn(t);return}a=a!=null?""+Vt(a):"",n=n!=null?""+Vt(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=T?t.checked:!!o,t.defaultChecked=!!o,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),gn(t)}function kf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Cr(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+Vt(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function u0(t,n,a){if(n!=null&&(n=""+Vt(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Vt(a):""}function c0(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(st(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=Vt(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),gn(t)}function Dr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ky=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function f0(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||ky.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function h0(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",dt=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(f0(t,c,o),dt=!0)}else for(var f in n)n.hasOwnProperty(f)&&f0(t,f,n[f])}function Xf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Wy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pu(t){return Wy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ra(){}var Wf=null;function qf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Nr=null,Ur=null;function d0(t){var n=nt(t);if(n&&(t=n.stateNode)){var a=t[Hn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Vf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[Hn]||null;if(!c)throw Error(s(90));Vf(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&xi(o)}break e;case"textarea":u0(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Cr(t,!!a.multiple,n,!1)}}}var Yf=!1;function p0(t,n,a){if(Yf)return t(n,a);Yf=!0;try{var o=t(n);return o}finally{if(Yf=!1,(Nr!==null||Ur!==null)&&(pc(),Nr&&(n=Nr,t=Ur,Ur=Nr=null,d0(n),t)))for(n=0;n<t.length;n++)d0(t[n])}}function $o(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Hn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ca=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zf=!1;if(Ca)try{var el={};Object.defineProperty(el,"passive",{get:function(){Zf=!0}}),window.addEventListener("test",el,el),window.removeEventListener("test",el,el)}catch{Zf=!1}var us=null,jf=null,mu=null;function m0(){if(mu)return mu;var t,n=jf,a=n.length,o,c="value"in us?us.value:us.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var v=a-t;for(o=1;o<=v&&n[a-o]===c[f-o];o++);return mu=c.slice(t,1<o?1-o:void 0)}function gu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function _u(){return!0}function g0(){return!1}function $n(t){function n(a,o,c,f,v){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?_u:g0,this.isPropagationStopped=g0,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=_u)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=_u)},persist:function(){},isPersistent:_u}),n}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vu=$n(cs),tl=x({},cs,{view:0,detail:0}),qy=$n(tl),Kf,Qf,nl,Su=x({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$f,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==nl&&(nl&&t.type==="mousemove"?(Kf=t.screenX-nl.screenX,Qf=t.screenY-nl.screenY):Qf=Kf=0,nl=t),Kf)},movementY:function(t){return"movementY"in t?t.movementY:Qf}}),_0=$n(Su),Yy=x({},Su,{dataTransfer:0}),Zy=$n(Yy),jy=x({},tl,{relatedTarget:0}),Jf=$n(jy),Ky=x({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),Qy=$n(Ky),Jy=x({},cs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$y=$n(Jy),eM=x({},cs,{data:0}),v0=$n(eM),tM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function aM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=iM[t])?!!n[t]:!1}function $f(){return aM}var sM=x({},tl,{key:function(t){if(t.key){var n=tM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=gu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?nM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$f,charCode:function(t){return t.type==="keypress"?gu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?gu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),rM=$n(sM),oM=x({},Su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),S0=$n(oM),lM=x({},cs,{submitter:0}),uM=$n(lM),cM=x({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$f}),fM=$n(cM),hM=x({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),dM=$n(hM),pM=x({},Su,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),mM=$n(pM),gM=x({},cs,{newState:0,oldState:0,source:0}),_M=$n(gM),vM=[9,13,27,32],eh=Ca&&"CompositionEvent"in window,il=null;Ca&&"documentMode"in document&&(il=document.documentMode);var SM=Ca&&"TextEvent"in window&&!il,x0=Ca&&(!eh||il&&8<il&&11>=il),y0=" ",M0=!1;function b0(t,n){switch(t){case"keyup":return vM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function E0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Lr=!1;function xM(t,n){switch(t){case"compositionend":return E0(n);case"keypress":return n.which!==32?null:(M0=!0,y0);case"textInput":return t=n.data,t===y0&&M0?null:t;default:return null}}function yM(t,n){if(Lr)return t==="compositionend"||!eh&&b0(t,n)?(t=m0(),mu=jf=us=null,Lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return x0&&n.locale!=="ko"?null:n.data;default:return null}}var MM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function T0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!MM[t.type]:n==="textarea"}function A0(t,n,a,o){Nr?Ur?Ur.push(o):Ur=[o]:Nr=o,n=xc(n,"onChange"),0<n.length&&(a=new vu("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var al=null,sl=null;function bM(t){dv(t,0)}function xu(t){var n=rt(t);if(xi(n))return t}function w0(t,n){if(t==="change")return n}var R0=!1;if(Ca){var th;if(Ca){var nh="oninput"in document;if(!nh){var C0=document.createElement("div");C0.setAttribute("oninput","return;"),nh=typeof C0.oninput=="function"}th=nh}else th=!1;R0=th&&(!document.documentMode||9<document.documentMode)}function D0(){al&&(al.detachEvent("onpropertychange",N0),sl=al=null)}function N0(t){if(t.propertyName==="value"&&xu(sl)){var n=[];A0(n,sl,t,qf(t)),p0(bM,n)}}function EM(t,n,a){t==="focusin"?(D0(),al=n,sl=a,al.attachEvent("onpropertychange",N0)):t==="focusout"&&D0()}function TM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return xu(sl)}function AM(t,n){if(t==="click")return xu(n)}function wM(t,n){if(t==="input"||t==="change")return xu(n)}function RM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var yi=typeof Object.is=="function"?Object.is:RM;function rl(t,n){if(yi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!re.call(n,c)||!yi(t[c],n[c]))return!1}return!0}function ih(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function U0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function L0(t,n){var a=U0(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=U0(a)}}function O0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?O0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function P0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=ih(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=ih(t.document)}return n}function ah(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var CM=Ca&&"documentMode"in document&&11>=document.documentMode,Or=null,sh=null,ol=null,rh=!1;function I0(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;rh||Or==null||Or!==ih(o)||(o=Or,"selectionStart"in o&&ah(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),ol&&rl(ol,o)||(ol=o,o=xc(sh,"onSelect"),0<o.length&&(n=new vu("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Or)))}function Ys(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Pr={animationend:Ys("Animation","AnimationEnd"),animationiteration:Ys("Animation","AnimationIteration"),animationstart:Ys("Animation","AnimationStart"),transitionrun:Ys("Transition","TransitionRun"),transitionstart:Ys("Transition","TransitionStart"),transitioncancel:Ys("Transition","TransitionCancel"),transitionend:Ys("Transition","TransitionEnd")},oh={},z0={};Ca&&(z0=document.createElement("div").style,"AnimationEvent"in window||(delete Pr.animationend.animation,delete Pr.animationiteration.animation,delete Pr.animationstart.animation),"TransitionEvent"in window||delete Pr.transitionend.transition);function Zs(t){if(oh[t])return oh[t];if(!Pr[t])return t;var n=Pr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in z0)return oh[t]=n[a];return t}var B0=Zs("animationend"),F0=Zs("animationiteration"),H0=Zs("animationstart"),DM=Zs("transitionrun"),NM=Zs("transitionstart"),UM=Zs("transitioncancel"),G0=Zs("transitionend"),V0=new Map,lh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lh.push("scrollEnd");function Zi(t,n){V0.set(t,n),Ot(n,[t])}var LM=0;function Da(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ji.identifierPrefix;var a=LM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function k0(t){if(t==null||typeof t=="string")return t;var n=null,a=to;if(a!==null)for(var o=0;o<a.length;o++){var c=t[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Na(t,n){return t=k0(t),n=k0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var yu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ii=[],Ir=0,uh=0;function Mu(){for(var t=Ir,n=uh=Ir=0;n<t;){var a=Ii[n];Ii[n++]=null;var o=Ii[n];Ii[n++]=null;var c=Ii[n];Ii[n++]=null;var f=Ii[n];if(Ii[n++]=null,o!==null&&c!==null){var v=o.pending;v===null?c.next=c:(c.next=v.next,v.next=c),o.pending=c}f!==0&&X0(a,c,f)}}function bu(t,n,a,o){Ii[Ir++]=t,Ii[Ir++]=n,Ii[Ir++]=a,Ii[Ir++]=o,uh|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function ch(t,n,a,o){return bu(t,n,a,o),Eu(t)}function js(t,n){return bu(t,null,null,n),Eu(t)}function X0(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-at(a),t=f.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function Eu(t){if(50<Cl)throw Cl=0,dc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var zr={};function OM(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(t,n,a,o){return new OM(t,n,a,o)}function fh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ua(t,n){var a=t.alternate;return a===null?(a=ui(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function W0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Tu(t,n,a,o,c,f){var v=0;if(o=t,typeof o=="function")fh(o)&&(v=1);else if(typeof o=="string")v=lb(t,a,vn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(o){case De:return t=ui(31,a,n,c),t.elementType=De,t.lanes=f,t;case V:return Ks(a.children,c,f,n);case $:v=8,c|=24;break;case k:return t=ui(12,a,n,c|2),t.elementType=k,t.lanes=f,t;case G:return t=ui(13,a,n,c),t.elementType=G,t.lanes=f,t;case Q:return t=ui(19,a,n,c),t.elementType=Q,t.lanes=f,t;case ae:case R:return t=c|32,t=ui(30,a,n,t),t.elementType=R,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case ie:v=10;break e;case le:v=9;break e;case Y:v=11;break e;case ne:v=14;break e;case he:v=16,o=null;break e}v=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=ui(v,a,n,c),n.elementType=t,n.type=o,n.lanes=f,n}function Ks(t,n,a,o){return t=ui(7,t,o,n),t.lanes=a,t}function hh(t,n,a){return t=ui(6,t,null,n),t.lanes=a,t}function q0(t){var n=ui(18,null,null,0);return n.stateNode=t,n}function dh(t,n,a){return n=ui(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Y0=new WeakMap;function zi(t,n){if(typeof t=="object"&&t!==null){var a=Y0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:A(n)},Y0.set(t,n),n)}return{value:t,source:n,stack:A(n)}}var Br=[],Fr=0,Au=null,ll=0,Bi=[],Fi=0,fs=null,oa=1,la="";function La(t,n){Br[Fr++]=ll,Br[Fr++]=Au,Au=t,ll=n}function Z0(t,n,a){Bi[Fi++]=oa,Bi[Fi++]=la,Bi[Fi++]=fs,fs=t;var o=oa;t=la;var c=32-at(o)-1;o&=~(1<<c),a+=1;var f=32-at(n)+c;if(30<f){var v=c-c%5;f=(o&(1<<v)-1).toString(32),o>>=v,c-=v,oa=1<<32-at(n)+c|a<<c|o,la=f+t}else oa=1<<f|a<<c|o,la=t}function wu(t){t.return!==null&&(La(t,1),Z0(t,1,0))}function ph(t){for(;t===Au;)Au=Br[--Fr],Br[Fr]=null,ll=Br[--Fr],Br[Fr]=null;for(;t===fs;)fs=Bi[--Fi],Bi[Fi]=null,la=Bi[--Fi],Bi[Fi]=null,oa=Bi[--Fi],Bi[Fi]=null}function j0(t,n){Bi[Fi++]=oa,Bi[Fi++]=la,Bi[Fi++]=fs,oa=n.id,la=n.overflow,fs=t}var On=null,rn=null,Rt=!1,hs=null,Hi=!1,mh=Error(s(519));function ds(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ul(zi(n,t)),mh}function K0(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[Cn]=t,n[Hn]=o,a){case"dialog":Dt("cancel",n),Dt("close",n);break;case"iframe":case"object":case"embed":Dt("load",n);break;case"video":case"audio":for(a=0;a<Nl.length;a++)Dt(Nl[a],n);break;case"source":Dt("error",n);break;case"img":case"image":case"link":Dt("error",n),Dt("load",n);break;case"details":Dt("toggle",n);break;case"input":Dt("invalid",n),l0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Dt("invalid",n);break;case"textarea":Dt("invalid",n),c0(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||_v(n.textContent,a)?(o.popover!=null&&(Dt("beforetoggle",n),Dt("toggle",n)),o.onScroll!=null&&Dt("scroll",n),o.onScrollEnd!=null&&Dt("scrollend",n),o.onClick!=null&&(n.onclick=ra),n=!0):n=!1,n||ds(t,!0)}function Ru(t){for(On=t.return;On;)switch(On.tag){case 5:case 31:case 13:Hi=!1;return;case 27:case 3:Hi=!0;return;default:On=On.return}}function Hr(t){if(t!==On)return!1;if(!Rt)return Ru(t),Rt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Wd(t.type,t.memoizedProps)),a=!a),a&&rn&&ds(t),Ru(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));rn=Iv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));rn=Iv(t)}else n===27?(n=rn,Cs(t.type)?(t=ep,ep=null,rn=t):rn=n):rn=On?Vi(t.stateNode.nextSibling):null;return!0}function Qs(){rn=On=null,Rt=!1}function gh(){var t=hs;return t!==null&&(hi===null?hi=t:hi.push.apply(hi,t),hs=null),t}function ul(t){hs===null?hs=[t]:hs.push(t)}var _h=Ft(null),Js=null,Oa=null;function ps(t,n,a){ct(_h,n._currentValue),n._currentValue=a}function Pa(t){t._currentValue=_h.current,Xt(_h)}function Cu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function vh(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var v=c.child;f=f.firstContext;e:for(;f!==null;){var T=f;f=c;for(var B=0;B<n.length;B++)if(T.context===n[B]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),Cu(f.return,a,t),o||(v=null);break e}f=T.next}}else if(c.tag===18){if(v=c.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),Cu(v,a,t),v=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,v=c.alternate,v!==null&&(v.lanes|=a),Cu(c.return,a,t),v=c.child,v=v!==null?v.sibling:null):v=c.child;if(v!==null)v.return=c;else for(v=c;v!==null;){if(v===t){v=null;break}if(c=v.sibling,c!==null){c.return=v.return,v=c;break}v=v.return}c=v}}function $s(t,n,a,o){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var v=c.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var T=c.type;yi(c.pendingProps.value,v.value)||(t!==null?t.push(T):t=[T])}}else if(c===Bn.current){if(v=c.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(fo):t=[fo])}c=c.return}return t!==null&&vh(n,t,a,o),n.flags|=262144,t!==null}function Du(t){for(t=t.firstContext;t!==null;){if(!yi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function er(t){Js=t,Oa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Gn(t){return Q0(Js,t)}function Nu(t,n){return Js===null&&er(t),Q0(t,n)}function Q0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Oa===null){if(t===null)throw Error(s(308));Oa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Oa=Oa.next=n;return a}var PM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},IM=r.unstable_scheduleCallback,zM=r.unstable_NormalPriority,En={$$typeof:ie,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sh(){return{controller:new PM,data:new Map,refCount:0}}function cl(t){t.refCount--,t.refCount===0&&IM(zM,function(){t.controller.abort()})}function J0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var fl=null;function BM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var hl=null,xh=0,tr=0,Gr=null;function FM(t,n){if(hl===null){var a=hl=[];xh=0,tr=Id(),Gr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return xh++,n.then($0,$0),n}function $0(){if(--xh===0&&(fl=null,hl!==null)){Gr!==null&&(Gr.status="fulfilled");var t=hl;hl=null,tr=0,Gr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function HM(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var eg=Ee.S;Ee.S=function(t,n){if(q_=pe(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&FM(t,n),fl!==null)for(var a=so;a!==null;)J0(a,fl),a=a.next;if(a=t.types,a!==null){for(var o=so;o!==null;)J0(o,a),o=o.next;if(tr!==0){o=fl,o===null&&(o=fl=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}eg!==null&&eg(t,n)};var nr=Ft(null);function yh(){var t=nr.current;return t!==null?t:an.pooledCache}function Uu(t,n){n===null?ct(nr,nr.current):ct(nr,n.pool)}function tg(){var t=yh();return t===null?null:{parent:En._currentValue,pool:t}}var Vr=Error(s(460)),Mh=Error(s(474)),Lu=Error(s(542)),Ou={then:function(){}};function ng(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ig(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ra,ra),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,sg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ra,ra);else{if(t=an,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,sg(t),t}throw ar=n,Vr}}function ir(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ar=a,Vr):a}}var ar=null;function ag(){if(ar===null)throw Error(s(459));var t=ar;return ar=null,t}function sg(t){if(t===Vr||t===Lu)throw Error(s(483))}var kr=null,dl=0;function Pu(t){var n=dl;return dl+=1,kr===null&&(kr=[]),ig(kr,t,n)}function ms(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Iu(t,n){throw n.$$typeof===C?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function rg(t){function n(ee,X){if(t){var se=ee.deletions;se===null?(ee.deletions=[X],ee.flags|=16):se.push(X)}}function a(ee,X){if(!t)return null;for(;X!==null;)n(ee,X),X=X.sibling;return null}function o(ee){for(var X=new Map;ee!==null;)ee.key===null?X.set(ee.index,ee):X.set(ee.key,ee),ee=ee.sibling;return X}function c(ee,X){return ee=Ua(ee,X),ee.index=0,ee.sibling=null,ee}function f(ee,X,se){return ee.index=se,t?(se=ee.alternate,se!==null?(se=se.index,se<X?(ee.flags|=2,X):se):(ee.flags|=134217730,X)):(ee.flags|=1048576,X)}function v(ee){return t&&ee.alternate===null&&(ee.flags|=134217730),ee}function T(ee,X,se,xe){return X===null||X.tag!==6?(X=hh(se,ee.mode,xe),X.return=ee,X):(X=c(X,se),X.return=ee,X)}function B(ee,X,se,xe){var Ze=se.type;return Ze===V?(ee=fe(ee,X,se.props.children,xe,se.key),ms(ee,se),ee):X!==null&&(X.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===he&&ir(Ze)===X.type)?(X=c(X,se.props),ms(X,se),X.return=ee,X):(X=Tu(se.type,se.key,se.props,null,ee.mode,xe),ms(X,se),X.return=ee,X)}function te(ee,X,se,xe){return X===null||X.tag!==4||X.stateNode.containerInfo!==se.containerInfo||X.stateNode.implementation!==se.implementation?(X=dh(se,ee.mode,xe),X.return=ee,X):(X=c(X,se.children||[]),X.return=ee,X)}function fe(ee,X,se,xe,Ze){return X===null||X.tag!==7?(X=Ks(se,ee.mode,xe,Ze),X.return=ee,X):(X=c(X,se),X.return=ee,X)}function Me(ee,X,se){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=hh(""+X,ee.mode,se),X.return=ee,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case q:return se=Tu(X.type,X.key,X.props,null,ee.mode,se),ms(se,X),se.return=ee,se;case z:return X=dh(X,ee.mode,se),X.return=ee,X;case he:return X=ir(X),Me(ee,X,se)}if(st(X)||be(X))return X=Ks(X,ee.mode,se,null),X.return=ee,X;if(typeof X.then=="function")return Me(ee,Pu(X),se);if(X.$$typeof===ie)return Me(ee,Nu(ee,X),se);Iu(ee,X)}return null}function K(ee,X,se,xe){var Ze=X!==null?X.key:null;if(typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint")return Ze!==null?null:T(ee,X,""+se,xe);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case q:return se.key===Ze?B(ee,X,se,xe):null;case z:return se.key===Ze?te(ee,X,se,xe):null;case he:return se=ir(se),K(ee,X,se,xe)}if(st(se)||be(se))return Ze!==null?null:fe(ee,X,se,xe,null);if(typeof se.then=="function")return K(ee,X,Pu(se),xe);if(se.$$typeof===ie)return K(ee,X,Nu(ee,se),xe);Iu(ee,se)}return null}function ue(ee,X,se,xe,Ze){if(typeof xe=="string"&&xe!==""||typeof xe=="number"||typeof xe=="bigint")return ee=ee.get(se)||null,T(X,ee,""+xe,Ze);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case q:return ee=ee.get(xe.key===null?se:xe.key)||null,B(X,ee,xe,Ze);case z:return ee=ee.get(xe.key===null?se:xe.key)||null,te(X,ee,xe,Ze);case he:return xe=ir(xe),ue(ee,X,se,xe,Ze)}if(st(xe)||be(xe))return ee=ee.get(se)||null,fe(X,ee,xe,Ze,null);if(typeof xe.then=="function")return ue(ee,X,se,Pu(xe),Ze);if(xe.$$typeof===ie)return ue(ee,X,se,Nu(X,xe),Ze);Iu(X,xe)}return null}function He(ee,X,se,xe){for(var Ze=null,Lt=null,it=X,ft=X=0,wn=null;it!==null&&ft<se.length;ft++){it.index>ft?(wn=it,it=null):wn=it.sibling;var Bt=K(ee,it,se[ft],xe);if(Bt===null){it===null&&(it=wn);break}t&&it&&Bt.alternate===null&&n(ee,it),X=f(Bt,X,ft),Lt===null?Ze=Bt:Lt.sibling=Bt,Lt=Bt,it=wn}if(ft===se.length)return a(ee,it),Rt&&La(ee,ft),Ze;if(it===null){for(;ft<se.length;ft++)it=Me(ee,se[ft],xe),it!==null&&(X=f(it,X,ft),Lt===null?Ze=it:Lt.sibling=it,Lt=it);return Rt&&La(ee,ft),Ze}for(it=o(it);ft<se.length;ft++)wn=ue(it,ee,ft,se[ft],xe),wn!==null&&(t&&(Bt=wn.alternate,Bt!==null&&it.delete(Bt.key===null?ft:Bt.key)),X=f(wn,X,ft),Lt===null?Ze=wn:Lt.sibling=wn,Lt=wn);return t&&it.forEach(function(Os){return n(ee,Os)}),Rt&&La(ee,ft),Ze}function Je(ee,X,se,xe){if(se==null)throw Error(s(151));for(var Ze=null,Lt=null,it=X,ft=X=0,wn=null,Bt=se.next();it!==null&&!Bt.done;ft++,Bt=se.next()){it.index>ft?(wn=it,it=null):wn=it.sibling;var Os=K(ee,it,Bt.value,xe);if(Os===null){it===null&&(it=wn);break}t&&it&&Os.alternate===null&&n(ee,it),X=f(Os,X,ft),Lt===null?Ze=Os:Lt.sibling=Os,Lt=Os,it=wn}if(Bt.done)return a(ee,it),Rt&&La(ee,ft),Ze;if(it===null){for(;!Bt.done;ft++,Bt=se.next())Bt=Me(ee,Bt.value,xe),Bt!==null&&(X=f(Bt,X,ft),Lt===null?Ze=Bt:Lt.sibling=Bt,Lt=Bt);return Rt&&La(ee,ft),Ze}for(it=o(it);!Bt.done;ft++,Bt=se.next())Bt=ue(it,ee,ft,Bt.value,xe),Bt!==null&&(t&&(wn=Bt.alternate,wn!==null&&it.delete(wn.key===null?ft:wn.key)),X=f(Bt,X,ft),Lt===null?Ze=Bt:Lt.sibling=Bt,Lt=Bt);return t&&it.forEach(function(xb){return n(ee,xb)}),Rt&&La(ee,ft),Ze}function Et(ee,X,se,xe){if(typeof se=="object"&&se!==null&&se.type===V&&se.key===null&&se.props.ref===void 0&&(se=se.props.children),typeof se=="object"&&se!==null){switch(se.$$typeof){case q:e:{for(var Ze=se.key;X!==null;){if(X.key===Ze){if(Ze=se.type,Ze===V){if(X.tag===7){a(ee,X.sibling),xe=c(X,se.props.children),ms(xe,se),xe.return=ee,ee=xe;break e}}else if(X.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===he&&ir(Ze)===X.type){a(ee,X.sibling),xe=c(X,se.props),ms(xe,se),xe.return=ee,ee=xe;break e}a(ee,X);break}else n(ee,X);X=X.sibling}se.type===V?(xe=Ks(se.props.children,ee.mode,xe,se.key),ms(xe,se),xe.return=ee,ee=xe):(xe=Tu(se.type,se.key,se.props,null,ee.mode,xe),ms(xe,se),xe.return=ee,ee=xe)}return v(ee);case z:e:{for(Ze=se.key;X!==null;){if(X.key===Ze)if(X.tag===4&&X.stateNode.containerInfo===se.containerInfo&&X.stateNode.implementation===se.implementation){a(ee,X.sibling),xe=c(X,se.children||[]),xe.return=ee,ee=xe;break e}else{a(ee,X);break}else n(ee,X);X=X.sibling}xe=dh(se,ee.mode,xe),xe.return=ee,ee=xe}return v(ee);case he:return se=ir(se),Et(ee,X,se,xe)}if(st(se))return He(ee,X,se,xe);if(be(se)){if(Ze=be(se),typeof Ze!="function")throw Error(s(150));return se=Ze.call(se),Je(ee,X,se,xe)}if(typeof se.then=="function")return Et(ee,X,Pu(se),xe);if(se.$$typeof===ie)return Et(ee,X,Nu(ee,se),xe);Iu(ee,se)}return typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint"?(se=""+se,X!==null&&X.tag===6?(a(ee,X.sibling),xe=c(X,se),xe.return=ee,ee=xe):(a(ee,X),xe=hh(se,ee.mode,xe),xe.return=ee,ee=xe),v(ee)):a(ee,X)}return function(ee,X,se,xe){try{dl=0;var Ze=Et(ee,X,se,xe);return kr=null,Ze}catch(it){if(it===Vr||it===Lu)throw it;var Lt=ui(29,it,null,ee.mode);return Lt.lanes=xe,Lt.return=ee,Lt}finally{}}}var sr=rg(!0),og=rg(!1),gs=!1;function bh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Eh(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function _s(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function vs(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(kt&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=Eu(t),X0(t,null,a),n}return bu(t,o,n,a),Eu(t)}function pl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Ko(t,a)}}function Th(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ah=!1;function ml(){if(Ah){var t=Gr;if(t!==null)throw t}}function gl(t,n,a,o){Ah=!1;var c=t.updateQueue;gs=!1;var f=c.firstBaseUpdate,v=c.lastBaseUpdate,T=c.shared.pending;if(T!==null){c.shared.pending=null;var B=T,te=B.next;B.next=null,v===null?f=te:v.next=te,v=B;var fe=t.alternate;fe!==null&&(fe=fe.updateQueue,T=fe.lastBaseUpdate,T!==v&&(T===null?fe.firstBaseUpdate=te:T.next=te,fe.lastBaseUpdate=B))}if(f!==null){var Me=c.baseState;v=0,fe=te=B=null,T=f;do{var K=T.lane&-536870913,ue=K!==T.lane;if(ue?(Ut&K)===K:(o&K)===K){K!==0&&K===tr&&(Ah=!0),fe!==null&&(fe=fe.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});e:{var He=t,Je=T;K=n;var Et=a;switch(Je.tag){case 1:if(He=Je.payload,typeof He=="function"){Me=He.call(Et,Me,K);break e}Me=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Je.payload,K=typeof He=="function"?He.call(Et,Me,K):He,K==null)break e;Me=x({},Me,K);break e;case 2:gs=!0}}K=T.callback,K!==null&&(t.flags|=64,ue&&(t.flags|=8192),ue=c.callbacks,ue===null?c.callbacks=[K]:ue.push(K))}else ue={lane:K,tag:T.tag,payload:T.payload,callback:T.callback,next:null},fe===null?(te=fe=ue,B=Me):fe=fe.next=ue,v|=K;if(T=T.next,T===null){if(T=c.shared.pending,T===null)break;ue=T,T=ue.next,ue.next=null,c.lastBaseUpdate=ue,c.shared.pending=null}}while(!0);fe===null&&(B=Me),c.baseState=B,c.firstBaseUpdate=te,c.lastBaseUpdate=fe,f===null&&(c.shared.lanes=0),Ts|=v,t.lanes=v,t.memoizedState=Me}}function lg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function ug(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)lg(a[t],n)}var Ss=Ft(null),zu=Ft(0);function cg(t,n){t=Ha,ct(zu,t),ct(Ss,n),Ha=t|n.baseLanes}function wh(){ct(zu,Ha),ct(Ss,Ss.current)}function Rh(){Ha=zu.current,Xt(Ss),Xt(zu)}var Vn=Ft(null),jn=null;function xs(t){var n=t.alternate;ct(kn,kn.current&1),ct(Vn,t),jn===null&&(n===null||Ss.current!==null||n.memoizedState!==null)&&(jn=t)}function Ch(t){ct(kn,kn.current),ct(Vn,t),jn===null&&(jn=t)}function fg(t){t.tag===22?(ct(kn,kn.current),ct(Vn,t),jn===null&&(jn=t)):ys()}function ys(){ct(kn,kn.current),ct(Vn,Vn.current)}function Mi(t){Xt(Vn),jn===t&&(jn=null),Xt(kn)}var kn=Ft(0);function _l(t,n){ct(Vn,Vn.current),ct(kn,n)}function Dh(t){Xt(kn),Xt(Vn),jn===t&&(jn=null)}function Bu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Jd(a)||$d(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ia=0,bt=null,tn=null,Tn=null,Fu=!1,Xr=!1,rr=!1,Hu=0,vl=0,Wr=null,GM=0;function xn(){throw Error(s(321))}function Nh(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!yi(t[a],n[a]))return!1;return!0}function Uh(t,n,a,o,c,f){return Ia=f,bt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ee.H=t===null||t.memoizedState===null?Zg:jg,rr=!1,f=a(o,c),rr=!1,Xr&&(f=dg(n,a,o,c)),hg(t),f}function hg(t){Ee.H=Yu;var n=tn!==null&&tn.next!==null;if(Ia=0,Tn=tn=bt=null,Fu=!1,vl=0,Wr=null,n)throw Error(s(300));t===null||An||(t=t.dependencies,t!==null&&Du(t)&&(An=!0))}function dg(t,n,a,o){bt=t;var c=0;do{if(Xr&&(Wr=null),vl=0,Xr=!1,25<=c)throw Error(s(301));if(c+=1,Tn=tn=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Ee.H=jM,f=n(a,o)}while(Xr);return f}function VM(){var t=Ee.H,n=t.useState()[0];return n=typeof n.then=="function"?Sl(n):n,t=t.useState()[0],(tn!==null?tn.memoizedState:null)!==t&&(bt.flags|=1024),n}function Lh(){var t=Hu!==0;return Hu=0,t}function Oh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ph(t){if(Fu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Fu=!1}Ia=0,Tn=tn=bt=null,Xr=!1,vl=Hu=0,Wr=null}function ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?bt.memoizedState=Tn=t:Tn=Tn.next=t,Tn}function bn(){if(tn===null){var t=bt.alternate;t=t!==null?t.memoizedState:null}else t=tn.next;var n=Tn===null?bt.memoizedState:Tn.next;if(n!==null)Tn=n,tn=t;else{if(t===null)throw bt.alternate===null?Error(s(467)):Error(s(310));tn=t,t={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},Tn===null?bt.memoizedState=Tn=t:Tn=Tn.next=t}return Tn}function Gu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sl(t){var n=vl;return vl+=1,Wr===null&&(Wr=[]),t=ig(Wr,t,n),n=bt,(Tn===null?n.memoizedState:Tn.next)===null&&(n=n.alternate,Ee.H=n===null||n.memoizedState===null?Zg:jg),t}function Vu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Sl(t);if(t.$$typeof===J)return;if(t.$$typeof===ie)return Gn(t)}throw Error(s(438,String(t)))}function Ih(t){var n=null,a=bt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=bt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Gu(),bt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Re;return n.index++,a}function za(t,n){return typeof n=="function"?n(t):n}function ku(t){var n=bn();return zh(n,tn,t)}function zh(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var c=t.baseQueue,f=o.pending;if(f!==null){if(c!==null){var v=c.next;c.next=f.next,f.next=v}n.baseQueue=c=f,o.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var T=v=null,B=null,te=n,fe=!1;do{var Me=te.lane&-536870913;if(Me!==te.lane?(Ut&Me)===Me:(Ia&Me)===Me){var K=te.revertLane;if(K===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),Me===tr&&(fe=!0);else if((Ia&K)===K){te=te.next,K===tr&&(fe=!0);continue}else Me={lane:0,revertLane:te.revertLane,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},B===null?(T=B=Me,v=f):B=B.next=Me,bt.lanes|=K,Ts|=K;Me=te.action,rr&&a(f,Me),f=te.hasEagerState?te.eagerState:a(f,Me)}else K={lane:Me,revertLane:te.revertLane,gesture:te.gesture,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},B===null?(T=B=K,v=f):B=B.next=K,bt.lanes|=Me,Ts|=Me;te=te.next}while(te!==null&&te!==n);if(B===null?v=f:B.next=T,!yi(f,t.memoizedState)&&(An=!0,fe&&(a=Gr,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=B,o.lastRenderedState=f}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Bh(t){var n=bn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var v=c=c.next;do f=t(f,v.action),v=v.next;while(v!==c);yi(f,n.memoizedState)||(An=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function pg(t,n,a){var o=bt,c=bn(),f=Rt;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!yi((tn||c).memoizedState,a);if(v&&(c.memoizedState=a,An=!0),c=c.queue,Gh(_g.bind(null,o,c,t),[t]),t=c.getSnapshot!==n||v||Tn!==null&&(Tn.memoizedState.tag&1)!==0,qr(t?9:8,{destroy:void 0},gg.bind(null,o,c,a,n),null),t){if(o.flags|=2048,an===null)throw Error(s(349));f||(Ia&127)!==0||mg(o,n,a)}return a}function mg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=bt.updateQueue,n===null?(n=Gu(),bt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function gg(t,n,a,o){n.value=a,n.getSnapshot=o,vg(n)&&Sg(t)}function _g(t,n,a){return a(function(){vg(n)&&Sg(t)})}function vg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!yi(t,a)}catch{return!0}}function Sg(t){var n=js(t,2);n!==null&&di(n,t,2)}function Fh(t){var n=ei();if(typeof t=="function"){var a=t;if(t=a(),rr){Te(!0);try{a()}finally{Te(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:t},n}function xg(t,n,a,o){return t.baseState=a,zh(t,tn,typeof o=="function"?o:za)}function kM(t,n,a,o,c){if(qu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Ee.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,yg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function yg(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var f=Ee.T,v={};v.types=f!==null?f.types:null,Ee.T=v;try{var T=a(c,o),B=Ee.S;B!==null&&B(v,T),Mg(t,n,T)}catch(te){Hh(t,n,te)}finally{f!==null&&v.types!==null&&(f.types=v.types),Ee.T=f}}else try{f=a(c,o),Mg(t,n,f)}catch(te){Hh(t,n,te)}}function Mg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){bg(t,n,o)},function(o){return Hh(t,n,o)}):bg(t,n,a)}function bg(t,n,a){n.status="fulfilled",n.value=a,Eg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,yg(t,a)))}function Hh(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Eg(n),n=n.next;while(n!==o)}t.action=null}function Eg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Tg(t,n){return n}function Ag(t,n){if(Rt){var a=an.formState;if(a!==null){e:{var o=bt;if(Rt){if(rn){t:{for(var c=rn,f=Hi;c.nodeType!==8;){if(!f){c=null;break t}if(c=Vi(c.nextSibling),c===null){c=null;break t}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){rn=Vi(c.nextSibling),o=c.data==="F!";break e}}ds(o)}o=!1}o&&(n=a[0])}}return a=ei(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tg,lastRenderedState:n},a.queue=o,a=Wg.bind(null,bt,o),o.dispatch=a,o=Fh(!1),f=qh.bind(null,bt,!1,o.queue),o=ei(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=kM.bind(null,bt,c,f,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function wg(t){var n=bn();return Rg(n,tn,t)}function Rg(t,n,a){if(n=zh(t,n,Tg)[0],t=ku(za)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Sl(n)}catch(v){throw v===Vr?Lu:v}else o=n;n=bn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(bt.flags|=2048,qr(9,{destroy:void 0},XM.bind(null,c,a),null)),[o,f,t]}function XM(t,n){t.action=n}function Cg(t){var n=bn(),a=tn;if(a!==null)return Rg(n,a,t);bn(),n=n.memoizedState,a=bn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function qr(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=bt.updateQueue,n===null&&(n=Gu(),bt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Dg(){return bn().memoizedState}function Xu(t,n,a,o){var c=ei();bt.flags|=t,c.memoizedState=qr(1|n,{destroy:void 0},a,o===void 0?null:o)}function Wu(t,n,a,o){var c=bn();o=o===void 0?null:o;var f=c.memoizedState.inst;tn!==null&&o!==null&&Nh(o,tn.memoizedState.deps)?c.memoizedState=qr(n,f,a,o):(bt.flags|=t,c.memoizedState=qr(1|n,f,a,o))}function Ng(t,n){Xu(8390656,8,t,n)}function Gh(t,n){Wu(2048,8,t,n)}function WM(t){bt.flags|=4;var n=bt.updateQueue;if(n===null)n=Gu(),bt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Ug(t){var n=bn().memoizedState;return WM({ref:n,nextImpl:t}),function(){if((kt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Lg(t,n){return Wu(4,2,t,n)}function Og(t,n){return Wu(4,4,t,n)}function Pg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Ig(t,n,a){a=a!=null?a.concat([t]):null,Wu(4,4,Pg.bind(null,n,t),a)}function Vh(){}function zg(t,n){var a=bn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Nh(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Bg(t,n){var a=bn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Nh(n,o[1]))return o[0];if(o=t(),rr){Te(!0);try{t()}finally{Te(!1)}}return a.memoizedState=[o,n],o}function kh(t,n,a){return a===void 0||(Ia&1073741824)!==0&&(Ut&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Z_(),bt.lanes|=t,Ts|=t,a)}function Fg(t,n,a,o){return yi(a,n)?a:Ss.current!==null?(t=kh(t,a,o),yi(t,n)||(An=!0),t):(Ia&106)===0||(Ia&1073741824)!==0&&(Ut&261930)===0?(An=!0,t.memoizedState=a):(t=Z_(),bt.lanes|=t,Ts|=t,n)}function Hg(t,n,a,o,c){var f=me.p;me.p=f!==0&&8>f?f:8;var v=Ee.T,T={};T.types=v!==null?v.types:null,Ee.T=T,qh(t,!1,n,a);try{var B=c(),te=Ee.S;if(te!==null&&te(T,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var fe=HM(B,o);xl(t,n,fe,Ai(t))}else xl(t,n,o,Ai(t))}catch(Me){xl(t,n,{then:function(){},status:"rejected",reason:Me},Ai())}finally{me.p=f,v!==null&&T.types!==null&&(v.types=T.types),Ee.T=v}}function qM(){}function Xh(t,n,a,o){if(t.tag!==5)throw Error(s(476));var c=Gg(t).queue;Hg(t,c,n,et,a===null?qM:function(){return Vg(t),a(o)})}function Gg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:et,baseState:et,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:et},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Vg(t){var n=Gg(t);n.next===null&&(n=t.alternate.memoizedState),xl(t,n.next.queue,{},Ai())}function Wh(){return Gn(fo)}function kg(){return bn().memoizedState}function Xg(){return bn().memoizedState}function YM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Ai();t=_s(a);var o=vs(n,t,a);o!==null&&(di(o,n,a),pl(o,n,a)),n={cache:Sh()},t.payload=n;return}n=n.return}}function ZM(t,n,a){var o=Ai();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},qu(t)?qg(n,a):(a=ch(t,n,a,o),a!==null&&(di(a,t,o),Yg(a,n,o)))}function Wg(t,n,a){var o=Ai();xl(t,n,a,o)}function xl(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(qu(t))qg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,T=f(v,a);if(c.hasEagerState=!0,c.eagerState=T,yi(T,v))return bu(t,n,c,0),an===null&&Mu(),!1}catch{}finally{}if(a=ch(t,n,c,o),a!==null)return di(a,t,o),Yg(a,n,o),!0}return!1}function qh(t,n,a,o){if(o={lane:2,revertLane:Id(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},qu(t)){if(n)throw Error(s(479))}else n=ch(t,a,o,2),n!==null&&di(n,t,2)}function qu(t){var n=t.alternate;return t===bt||n!==null&&n===bt}function qg(t,n){Xr=Fu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Yg(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Ko(t,a)}}var Yu={readContext:Gn,use:Vu,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useLayoutEffect:xn,useInsertionEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useSyncExternalStore:xn,useId:xn,useHostTransitionStatus:xn,useFormState:xn,useActionState:xn,useOptimistic:xn,useMemoCache:xn,useCacheRefresh:xn,useEffectEvent:xn},Zg={readContext:Gn,use:Vu,useCallback:function(t,n){return ei().memoizedState=[t,n===void 0?null:n],t},useContext:Gn,useEffect:Ng,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Xu(4194308,4,Pg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Xu(4194308,4,t,n)},useInsertionEffect:function(t,n){Xu(4,2,t,n)},useMemo:function(t,n){var a=ei();n=n===void 0?null:n;var o=t();if(rr){Te(!0);try{t()}finally{Te(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=ei();if(a!==void 0){var c=a(n);if(rr){Te(!0);try{a(n)}finally{Te(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=ZM.bind(null,bt,t),[o.memoizedState,t]},useRef:function(t){var n=ei();return t={current:t},n.memoizedState=t},useState:function(t){t=Fh(t);var n=t.queue,a=Wg.bind(null,bt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Vh,useDeferredValue:function(t,n){var a=ei();return kh(a,t,n)},useTransition:function(){var t=Fh(!1);return t=Hg.bind(null,bt,t.queue,!0,!1),ei().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=bt,c=ei();if(Rt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),an===null)throw Error(s(349));(Ut&127)!==0||mg(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Ng(_g.bind(null,o,f,t),[t]),o.flags|=2048,qr(9,{destroy:void 0},gg.bind(null,o,f,a,n),null),a},useId:function(){var t=ei(),n=an.identifierPrefix;if(Rt){var a=la,o=oa;a=(o&~(1<<32-at(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Hu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=GM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Wh,useFormState:Ag,useActionState:Ag,useOptimistic:function(t){var n=ei();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=qh.bind(null,bt,!0,a),a.dispatch=n,[t,n]},useMemoCache:Ih,useCacheRefresh:function(){return ei().memoizedState=YM.bind(null,bt)},useEffectEvent:function(t){var n=ei(),a={impl:t};return n.memoizedState=a,function(){if((kt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},jg={readContext:Gn,use:Vu,useCallback:zg,useContext:Gn,useEffect:Gh,useImperativeHandle:Ig,useInsertionEffect:Lg,useLayoutEffect:Og,useMemo:Bg,useReducer:ku,useRef:Dg,useState:function(){return ku(za)},useDebugValue:Vh,useDeferredValue:function(t,n){var a=bn();return Fg(a,tn.memoizedState,t,n)},useTransition:function(){var t=ku(za)[0],n=bn().memoizedState;return[typeof t=="boolean"?t:Sl(t),n]},useSyncExternalStore:pg,useId:kg,useHostTransitionStatus:Wh,useFormState:wg,useActionState:wg,useOptimistic:function(t,n){var a=bn();return xg(a,tn,t,n)},useMemoCache:Ih,useCacheRefresh:Xg,useEffectEvent:Ug},jM={readContext:Gn,use:Vu,useCallback:zg,useContext:Gn,useEffect:Gh,useImperativeHandle:Ig,useInsertionEffect:Lg,useLayoutEffect:Og,useMemo:Bg,useReducer:Bh,useRef:Dg,useState:function(){return Bh(za)},useDebugValue:Vh,useDeferredValue:function(t,n){var a=bn();return tn===null?kh(a,t,n):Fg(a,tn.memoizedState,t,n)},useTransition:function(){var t=Bh(za)[0],n=bn().memoizedState;return[typeof t=="boolean"?t:Sl(t),n]},useSyncExternalStore:pg,useId:kg,useHostTransitionStatus:Wh,useFormState:Cg,useActionState:Cg,useOptimistic:function(t,n){var a=bn();return tn!==null?xg(a,tn,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ih,useCacheRefresh:Xg,useEffectEvent:Ug};function Yh(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:x({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Zh={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Ai(),c=_s(o);c.payload=n,a!=null&&(c.callback=a),n=vs(t,c,o),n!==null&&(di(n,t,o),pl(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Ai(),c=_s(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=vs(t,c,o),n!==null&&(di(n,t,o),pl(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Ai(),o=_s(a);o.tag=2,n!=null&&(o.callback=n),n=vs(t,o,a),n!==null&&(di(n,t,a),pl(n,t,a))}};function Kg(t,n,a,o,c,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,v):n.prototype&&n.prototype.isPureReactComponent?!rl(a,o)||!rl(c,f):!0}function Qg(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&Zh.enqueueReplaceState(n,n.state,null)}function or(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=x({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Jg(t){yu(t)}function $g(t){console.error(t)}function e_(t){yu(t)}function Zu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function t_(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function jh(t,n,a){return a=_s(a),a.tag=3,a.payload={element:null},a.callback=function(){Zu(t,n)},a}function n_(t){return t=_s(t),t.tag=3,t}function i_(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;t.payload=function(){return c(f)},t.callback=function(){t_(n,a,o)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){t_(n,a,o),typeof c!="function"&&(As===null?As=new Set([this]):As.add(this));var T=o.stack;this.componentDidCatch(o.value,{componentStack:T!==null?T:""})})}function KM(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&$s(n,a,c,!0),a=Vn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return jn===null?mc():a.alternate===null&&yn===0&&(yn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===Ou?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Ld(t,o,c)),!1;case 22:return a.flags|=65536,o===Ou?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Ld(t,o,c)),!1}throw Error(s(435,a.tag))}return Ld(t,o,c),mc(),!1}if(Rt)return n=Vn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==mh&&(t=Error(s(422),{cause:o}),ul(zi(t,a)))):(o!==mh&&(n=Error(s(423),{cause:o}),ul(zi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=zi(o,a),c=jh(t.stateNode,o,c),Th(t,c),yn!==4&&(yn=2)),!1;var f=Error(s(520),{cause:o});if(f=zi(f,a),Rl===null?Rl=[f]:Rl.push(f),yn!==4&&(yn=2),n===null)return!0;o=zi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=jh(a.stateNode,o,t),Th(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(As===null||!As.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=n_(c),i_(c,t,a,o),Th(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Kh=Error(s(461)),An=!1;function Dn(t,n,a,o){n.child=t===null?og(n,null,a,o):sr(n,t.child,a,o)}function a_(t,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var v={};for(var T in o)T!=="ref"&&(v[T]=o[T])}else v=o;return er(n),o=Uh(t,n,a,v,f,c),T=Lh(),t!==null&&!An?(Oh(t,n,c),Ba(t,n,c)):(Rt&&T&&wu(n),n.flags|=1,Dn(t,n,o,c),n.child)}function s_(t,n,a,o,c){if(t===null){var f=a.type;return typeof f=="function"&&!fh(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,r_(t,n,f,o,c)):(t=Tu(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!ad(t,c)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:rl,a(v,o)&&t.ref===n.ref)return Ba(t,n,c)}return n.flags|=1,t=Ua(f,o),t.ref=n.ref,t.return=n,n.child=t}function r_(t,n,a,o,c){if(t!==null){var f=t.memoizedProps;if(rl(f,o)&&t.ref===n.ref)if(An=!1,n.pendingProps=o=f,ad(t,c))(t.flags&131072)!==0&&(An=!0);else return n.lanes=t.lanes,Ba(t,n,c)}return Qh(t,n,a,o,c)}function o_(t,n,a,o){var c=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return l_(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Uu(n,f!==null?f.cachePool:null),f!==null?cg(n,f):wh(),fg(n);else return o=n.lanes=536870912,l_(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Uu(n,f.cachePool),cg(n,f),ys(),n.memoizedState=null):(t!==null&&Uu(n,null),wh(),ys());return Dn(t,n,c,a),n.child}function yl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function l_(t,n,a,o,c){var f=yh();return f=f===null?null:{parent:En._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Uu(n,null),wh(),fg(n),t!==null&&$s(t,n,o,!0),n.childLanes=c,null}function ju(t,n){return n=Ku({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function u_(t,n,a){return sr(n,t.child,null,a),t=ju(n,n.pendingProps),t.flags|=2,Mi(n),n.memoizedState=null,t}function QM(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Rt){if(o.mode==="hidden")return t=ju(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},yl(null,t);if(Ch(n),(t=rn)?(t=Pv(t,Hi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:fs!==null?{id:oa,overflow:la}:null,retryLane:536870912,hydrationErrors:null},a=q0(t),a.return=n,n.child=a,On=n,rn=null)):t=null,t===null)throw ds(n);return n.lanes=536870912,null}return ju(n,o)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Ch(n),c)if(n.flags&256)n.flags&=-257,n=u_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(An||$s(t,n,a,!1),c=(a&t.childLanes)!==0,An||c){if(Ss.current===null){if(o=an,o!==null&&(v=ls(o,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,js(t,v),di(o,t,v),Kh;mc()}n=u_(t,n,a)}else t=f.treeContext,rn=Vi(v.nextSibling),On=n,Rt=!0,hs=null,Hi=!1,t!==null&&j0(n,t),n=ju(n,o),n.flags|=134221824;return n}return t=Ua(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Yr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Qh(t,n,a,o,c){return er(n),a=Uh(t,n,a,o,void 0,c),o=Lh(),t!==null&&!An?(Oh(t,n,c),Ba(t,n,c)):(Rt&&o&&wu(n),n.flags|=1,Dn(t,n,a,c),n.child)}function c_(t,n,a,o,c,f){return er(n),n.updateQueue=null,a=dg(n,o,a,c),hg(t),o=Lh(),t!==null&&!An?(Oh(t,n,f),Ba(t,n,f)):(Rt&&o&&wu(n),n.flags|=1,Dn(t,n,a,f),n.child)}function f_(t,n,a,o,c){if(er(n),n.stateNode===null){var f=zr,v=a.contextType;typeof v=="object"&&v!==null&&(f=Gn(v)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Zh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},bh(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Gn(v):zr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Yh(n,a,v,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Zh.enqueueReplaceState(f,f.state,null),gl(n,o,f,c),ml(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,B=or(a,T);f.props=B;var te=f.context,fe=a.contextType;v=zr,typeof fe=="object"&&fe!==null&&(v=Gn(fe));var Me=a.getDerivedStateFromProps;fe=typeof Me=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,fe||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||te!==v)&&Qg(n,f,o,v),gs=!1;var K=n.memoizedState;f.state=K,gl(n,o,f,c),ml(),te=n.memoizedState,T||K!==te||gs?(typeof Me=="function"&&(Yh(n,a,Me,o),te=n.memoizedState),(B=gs||Kg(n,a,B,o,K,te,v))?(fe||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=te),f.props=o,f.state=te,f.context=v,o=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Eh(t,n),v=n.memoizedProps,fe=or(a,v),f.props=fe,Me=n.pendingProps,K=f.context,te=a.contextType,B=zr,typeof te=="object"&&te!==null&&(B=Gn(te)),T=a.getDerivedStateFromProps,(te=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==Me||K!==B)&&Qg(n,f,o,B),gs=!1,K=n.memoizedState,f.state=K,gl(n,o,f,c),ml();var ue=n.memoizedState;v!==Me||K!==ue||gs||t!==null&&t.dependencies!==null&&Du(t.dependencies)?(typeof T=="function"&&(Yh(n,a,T,o),ue=n.memoizedState),(fe=gs||Kg(n,a,fe,o,K,ue,B)||t!==null&&t.dependencies!==null&&Du(t.dependencies))?(te||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ue,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ue,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ue),f.props=o,f.state=ue,f.context=B,o=fe):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Yr(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=sr(n,t.child,null,c),n.child=sr(n,null,a,c)):Dn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Ba(t,n,c),t}function h_(t,n,a,o){return Qs(),n.flags|=256,Dn(t,n,a,o),n.child}var Jh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $h(t){return{baseLanes:t,cachePool:tg()}}function ed(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Ti),t}function d_(t,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(kn.current&2)!==0),v&&(c=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(Rt){if(c?xs(n):ys(),(t=rn)?(t=Pv(t,Hi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:fs!==null?{id:oa,overflow:la}:null,retryLane:536870912,hydrationErrors:null},a=q0(t),a.return=n,n.child=a,On=n,rn=null)):t=null,t===null)throw ds(n);return $d(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(ys(),c=n.mode,f=Ku({mode:"hidden",children:f},c),o=Ks(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=$h(a),o.childLanes=ed(t,v,a),n.memoizedState=Jh,yl(null,o)):(xs(n),td(n,f))}var T=t.memoizedState;if(T!==null){var B=T.dehydrated;if(B!==null)return JM(t,n,f,v,o,B,T,a)}return c?(ys(),c=o.fallback,f=n.mode,T=t.child,B=T.sibling,o=Ua(T,{mode:"hidden",children:o.children}),o.subtreeFlags=T.subtreeFlags&1206910976,B!==null?c=Ua(B,c):(c=Ks(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,yl(null,o),o=n.child,c=t.child.memoizedState,c===null?c=$h(a):(f=c.cachePool,f!==null?(T=En._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=tg(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=ed(t,v,a),n.memoizedState=Jh,yl(t.child,o)):(xs(n),a=t.child,t=a.sibling,a=Ua(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function td(t,n){return n=Ku({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ku(t,n){return t=ui(22,t,null,n),t.lanes=0,t}function Qu(t,n,a){return sr(n,t.child,null,a),t=td(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function JM(t,n,a,o,c,f,v,T){if(a)return n.flags&256?(xs(n),n.flags&=-257,Qu(t,n,T)):n.memoizedState!==null?(ys(),n.child=t.child,n.flags|=128,null):(ys(),f=c.fallback,v=n.mode,c=Ku({mode:"visible",children:c.children},v),f=Ks(f,v,T,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,sr(n,t.child,null,T),c=n.child,c.memoizedState=$h(T),c.childLanes=ed(t,o,T),n.memoizedState=Jh,yl(null,c));if(xs(n),$d(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var B=o.dgst;return o=B,o!==""&&(c=Error(s(419)),c.stack="",c.digest=o,ul({value:c,source:null,stack:null})),Qu(t,n,T)}if(An||$s(t,n,T,!1),o=(T&t.childLanes)!==0,An||o){if(Ss.current!==null)return Qu(t,n,T);if(o=an,o!==null&&(c=ls(o,T),c!==0&&c!==v.retryLane))throw v.retryLane=c,js(t,c),di(o,t,c),Kh;return Jd(f)||mc(),Qu(t,n,T)}return Jd(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,rn=Vi(f.nextSibling),On=n,Rt=!0,hs=null,Hi=!1,t!==null&&j0(n,t),n=td(n,c.children),n.flags|=134221824,n)}function p_(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Cu(t.return,n,a)}function m_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Bu(a)===null&&(n=t),t=t.sibling}return n}function Ju(t,n,a,o,c,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=o,v.tail=a,v.tailMode=c,v.treeForkCount=f)}function nd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function id(t,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var v=kn.current;if(n.flags&128)return _l(n,v),null;var T=(v&2)!==0;if(T?(v=v&1|2,n.flags|=128):v&=1,_l(n,v),c==="backwards"&&t!==null?(nd(t),Dn(t,n,o,a),nd(t)):Dn(t,n,o,a),o=Rt?ll:0,!T&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&p_(t,a,n);else if(t.tag===19)p_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=m_(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,nd(n)),Ju(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Bu(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Ju(n,!0,a,null,f,o);break;case"together":Ju(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=m_(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Ju(n,!1,c,a,f,o)}return n.child}function g_(t,n,a){var o=n.pendingProps;return ps(n,n.type,o.value),Dn(t,n,o.children,a),n.child}function Ba(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ts|=n.lanes,(a&n.childLanes)===0)if(t!==null){if($s(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ad(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Du(t)))}function $M(t,n,a){switch(n.tag){case 3:Fn(n,n.stateNode.containerInfo),ps(n,En,t.memoizedState.cache),Qs();break;case 27:case 5:Yn(n);break;case 4:Fn(n,n.stateNode.containerInfo);break;case 10:ps(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ch(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return xs(n),n.flags|=128,null;o=$s(t,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?d_(t,n,a):(xs(n),t=Ba(t,n,a),t!==null?t.sibling:null)}xs(n);break;case 19:if(n.flags&128)return id(t,n,a);if(c=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||($s(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return id(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),_l(n,kn.current),o)break;return null;case 22:return n.lanes=0,o_(t,n,a,n.pendingProps);case 24:ps(n,En,t.memoizedState.cache)}return Ba(t,n,a)}function __(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)An=!0;else{if(!ad(t,a)&&(n.flags&128)===0)return An=!1,$M(t,n,a);An=(t.flags&131072)!==0}else An=!1,Rt&&(n.flags&1048576)!==0&&Z0(n,ll,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=ir(n.elementType),n.type=t,typeof t=="function")fh(t)?(o=or(t,o),n.tag=1,n=f_(null,n,t,o,a)):(n.tag=0,n=Qh(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===Y){n.tag=11,n=a_(null,n,t,o,a);break e}else if(c===ne){n.tag=14,n=s_(null,n,t,o,a);break e}else if(c===ie){n.tag=10,n.type=t,n=g_(null,n,a);break e}}throw n=ke(t)||t,Error(s(306,n,""))}}return n;case 0:return Qh(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=or(o,n.pendingProps),f_(t,n,o,c,a);case 3:e:{if(Fn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,Eh(t,n),gl(n,o,null,a);var v=n.memoizedState;if(o=v.cache,ps(n,En,o),o!==f.cache&&vh(n,[En],a,!0),ml(),o=v.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=h_(t,n,o,a);break e}else if(o!==c){c=zi(Error(s(424)),n),ul(c),n=h_(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(rn=Vi(t.firstChild),On=n,Rt=!0,hs=null,Hi=!0,a=og(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Qs(),o===c){n=Ba(t,n,a);break e}Dn(t,n,o,a)}n=n.child}return n;case 26:return Yr(t,n),t===null?(a=Vv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Rt||(n.stateNode=yv(n.type,n.pendingProps,Sn.current,n)):n.memoizedState=Vv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Yn(n),t===null&&Rt&&(o=n.stateNode=Bv(n.type,n.pendingProps,Sn.current),On=n,Hi=!0,c=rn,Cs(n.type)?(ep=c,rn=Vi(o.firstChild)):rn=c),Dn(t,n,n.pendingProps.children,a),Yr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Rt&&((c=o=rn)&&(o=Y1(o,n.type,n.pendingProps,Hi),o!==null?(n.stateNode=o,On=n,rn=Vi(o.firstChild),Hi=!1,c=!0):c=!1),c||ds(n)),Yn(n),c=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,o=f.children,Wd(c,f)?o=null:v!==null&&Wd(c,v)&&(n.flags|=32),n.memoizedState!==null&&(c=Uh(t,n,VM,null,null,a),fo._currentValue=c),Yr(t,n),Dn(t,n,o,a),n.child;case 6:return t===null&&Rt&&((t=a=rn)&&(a=Z1(a,n.pendingProps,Hi),a!==null?(n.stateNode=a,On=n,rn=null,t=!0):t=!1),t||ds(n)),null;case 13:return d_(t,n,a);case 4:return Fn(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=sr(n,null,o,a):Dn(t,n,o,a),n.child;case 11:return a_(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Yr(t,n),Dn(t,n,o,a),n.child;case 8:return Dn(t,n,n.pendingProps.children,a),n.child;case 12:return Dn(t,n,n.pendingProps.children,a),n.child;case 10:return g_(t,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,er(n),c=Gn(c),o=o(c),n.flags|=1,Dn(t,n,o,a),n.child;case 14:return s_(t,n,n.type,n.pendingProps,a);case 15:return r_(t,n,n.type,n.pendingProps,a);case 19:return id(t,n,a);case 31:return QM(t,n,a);case 22:return o_(t,n,a,n.pendingProps);case 24:return er(n),o=Gn(En),t===null?(c=yh(),c===null&&(c=an,f=Sh(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},bh(n),ps(n,En,c)):((t.lanes&a)!==0&&(Eh(t,n),gl(n,null,null,a),ml()),c=t.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ps(n,En,o)):(o=f.cache,ps(n,En,o),o!==c.cache&&vh(n,[En],a,!0))),Dn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:Rt&&wu(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Yr(t,n),Dn(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Fa(t){t.flags|=4}function sd(t,n,a,o,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?qv(n,o):qv(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(J_())t.flags|=8192;else throw ar=Ou,Mh}else t.flags&=-16777217}function v_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Yv(n))if(J_())t.flags|=8192;else throw ar=Ou,Mh}function $u(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Tr():536870912,t.lanes|=n,Jr|=n)}function Ml(t,n){if(!Rt)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function on(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function e1(t,n,a){var o=n.pendingProps;switch(ph(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(n),null;case 1:return on(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Pa(En),Z(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Hr(n)?Fa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,gh())),on(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Fa(n),f!==null?(on(n),v_(n,f)):(on(n),sd(n,c,null,o,a))):f?f!==t.memoizedState?(Fa(n),on(n),v_(n,f)):(on(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Fa(n),on(n),sd(n,c,t,o,a)),null;case 27:if(qt(n),a=Sn.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Fa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return on(n),n.subtreeFlags&=-33554433,null}t=vn.current,Hr(n)?K0(n):(t=Bv(c,o,a),n.stateNode=t,Fa(n))}return on(n),n.subtreeFlags&=-33554433,null;case 5:if(qt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Fa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return on(n),n.subtreeFlags&=-33554433,null}if(f=vn.current,Hr(n))K0(n);else{var v=Ll(Sn.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?v.createElement("select",{is:o.is}):v.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?v.createElement(c,{is:o.is}):v.createElement(c)}}f[Cn]=n,f[Hn]=o;e:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break e;for(;v.sibling===null;){if(v.return===null||v.return===n)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;e:switch(Wn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Fa(n)}}return on(n),n.subtreeFlags&=-33554433,sd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Fa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=Sn.current,Hr(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=On,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[Cn]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||_v(t.nodeValue,a)),t||ds(n,!0)}else t=Ll(t).createTextNode(o),t[Cn]=n,n.stateNode=t}return on(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=Hr(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Cn]=n}else Qs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;on(n),t=!1}else a=gh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Mi(n),n):(Mi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return on(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Hr(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Cn]=n}else Qs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;on(n),c=!1}else c=gh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Mi(n),n):(Mi(n),null)}return Mi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),$u(n,n.updateQueue),on(n),null);case 4:return Z(),t===null&&Hd(n.stateNode.containerInfo),n.flags|=67108864,on(n),null;case 10:return Pa(n.type),on(n),null;case 19:if(Dh(n),o=n.memoizedState,o===null)return on(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)Ml(o,!1);else{if(yn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Bu(t),f!==null){for(n.flags|=128,Ml(o,!1),t=f.updateQueue,n.updateQueue=t,$u(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)W0(a,t),a=a.sibling;return _l(n,kn.current&1|2),Rt&&La(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&pe()>fc&&(n.flags|=128,c=!0,Ml(o,!1),n.lanes=4194304)}else{if(!c)if(t=Bu(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,$u(n,t),Ml(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!Rt)return on(n),null}else 2*pe()-o.renderingStartTime>fc&&a!==536870912&&(n.flags|=128,c=!0,Ml(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=pe(),t.sibling=null,f=kn.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Rt?_l(n,f):(a=f,ct(Vn,n),ct(kn,a),jn===null&&(jn=n)),Rt&&La(n,o.treeForkCount),t}return on(n),null;case 22:case 23:return Mi(n),Rh(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(on(n),n.subtreeFlags&6&&(n.flags|=8192)):on(n),a=n.updateQueue,a!==null&&$u(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&Xt(nr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Pa(En),on(n),null;case 25:return null;case 30:return n.flags|=33554432,on(n),null}throw Error(s(156,n.tag))}function t1(t,n){switch(ph(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Pa(En),Z(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return qt(n),null;case 31:if(n.memoizedState!==null){if(Mi(n),n.alternate===null)throw Error(s(340));Qs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Mi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Qs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Dh(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Z(),null;case 10:return Pa(n.type),null;case 22:case 23:return Mi(n),Rh(),t!==null&&Xt(nr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Pa(En),null;case 25:return null;default:return null}}function S_(t,n){switch(ph(n),n.tag){case 3:Pa(En),Z();break;case 26:case 27:case 5:qt(n);break;case 4:Z();break;case 31:n.memoizedState!==null&&Mi(n);break;case 13:Mi(n);break;case 19:Dh(n);break;case 10:Pa(n.type);break;case 22:case 23:Mi(n),Rh(),t!==null&&Xt(nr);break;case 24:Pa(En)}}function bl(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var f=a.create,v=a.inst;o=f(),v.destroy=o}a=a.next}while(a!==c)}}catch(T){jt(n,n.return,T)}}function Ms(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&t)===t){var v=o.inst,T=v.destroy;if(T!==void 0){v.destroy=void 0,c=n;var B=a,te=T;try{te()}catch(fe){jt(c,B,fe)}}}o=o.next}while(o!==f)}}catch(fe){jt(n,n.return,fe)}}function x_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{ug(n,a)}catch(o){jt(t,t.return,o)}}}function y_(t,n,a){a.props=or(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){jt(t,n,o)}}function ua(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var c=t.stateNode,f=Da(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Rv(f)),o=c.ref;break;case 7:if(t.stateNode===null){var v=new wi(t);g(t.child,!1,W1,v,void 0,void 0),t.stateNode=v}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(T){jt(t,n,T)}}function Xn(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){jt(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){jt(t,n,c)}else a.current=null}function ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ov(t.stateNode,n[a])}function M_(t){for(var n=t.return;n!==null&&(od(n)&&Ov(t.stateNode,n.stateNode),!rd(n));)n=n.return}function El(t){for(var n=t.return;n!==null&&(od(n)&&q1(t.stateNode,n.stateNode),!rd(n));)n=n.return}function rd(t){return t.tag===5||t.tag===3||t.tag===27}function od(t){return t&&t.tag===7&&t.stateNode!==null}function ld(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){jt(t,t.return,c)}}function ud(t,n,a){try{var o=t.stateNode;w1(o,t.type,a,n),o[Hn]=n}catch(c){jt(t,t.return,c)}}function b_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Cs(t.type)||t.tag===4}function cd(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||b_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Cs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function fd(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ra)),ec(t,o),dt=!0;else if(c!==4&&(c===27&&(ec(t,o),o=null,Cs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(fd(t,n,a,o),t=t.sibling;t!==null;)fd(t,n,a,o),t=t.sibling}function tc(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),ec(t,o),dt=!0;else if(c!==4&&(c===27&&(ec(t,o),o=null,Cs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(tc(t,n,a,o),t=t.sibling;t!==null;)tc(t,n,a,o),t=t.sibling}function E_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Wn(n,o,a),n[Cn]=t,n[Hn]=a}catch(f){jt(t,t.return,f)}}var nc=!1,bi=null;function T_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(nc=!0)}var ca=null;function A_(){var t=ca;return ca=null,t}var ci=0;function Zr(t,n,a,o,c){return ci=0,w_(t.child,n,a,o,c)}function w_(t,n,a,o,c){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(o!==null){var T=Zd(v);o.push(T),T.view&&(f=!0)}else f||Zd(v).view&&(f=!0);nc=!0,Av(v,ci===0?n:n+"_"+ci,a),ci++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||w_(t.child,n,a,o,c)&&(f=!0));t=t.sibling}return f}function fa(t,n){for(;t!==null;)t.tag===5?wv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||fa(t.child,n)),t=t.sibling}function ic(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(ic(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Na(n.default,n.share),n!=="none"&&(Zr(t,a,n,null,!1)||fa(t.child,!1))}t=t.sibling}}function hd(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,c=Da(o,a),f=Na(o.default,a.paired?o.share:o.enter);f!=="none"?Zr(t,c,f,null,!1)?(ic(t),a.paired||n||no(t,o.onEnter)):fa(t.child,!1):ic(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hd(t,n),t=t.sibling;else ic(t)}function dd(t){if(bi!==null&&bi.size!==0){var n=bi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=Na(a.default,a.share);if(f!=="none"&&(Zr(t,o,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,no(t,a.onShare)):fa(t.child,!1)),n.delete(o),n.size===0)break}}}dd(t)}t=t.sibling}}}function pd(t){if(t.tag===30){var n=t.memoizedProps,a=Da(n,t.stateNode),o=bi!==null?bi.get(a):void 0,c=Na(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(Zr(t,a,c,null,!1)?o!==void 0?(c=t.stateNode,o.paired=c,c.paired=o,bi.delete(a),no(t,n.onShare)):no(t,n.onExit):fa(t.child,!1)),bi!==null&&dd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pd(t),t=t.sibling;else bi!==null&&dd(t)}function R_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Da(n,t.stateNode);n=Na(n.default,n.update),t.flags&=-5,n!=="none"&&Zr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&R_(t);t=t.sibling}}function md(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,fa(t.child,!1))}md(t)}t=t.sibling}}function ac(t){if(t.tag===30)t.stateNode.paired=null,fa(t.child,!1),md(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ac(t),t=t.sibling;else md(t)}function C_(t){for(t=t.child;t!==null;)t.tag===30?fa(t.child,!1):(t.subtreeFlags&33554432)!==0&&C_(t),t=t.sibling}function gd(t,n,a,o,c,f,v){for(var T=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&ci<f.length){var te=f[ci],fe=Zd(B);(te.view||fe.view)&&(T=!0);var Me;if(Me=(t.flags&4)===0)if(fe.clip)Me=!0;else{Me=te.rect;var K=fe.rect;Me=Me.y!==K.y||Me.x!==K.x||Me.height!==K.height||Me.width!==K.width}Me&&(t.flags|=4),fe.abs?fe=!te.abs:(te=te.rect,fe=fe.rect,fe=te.height!==fe.height||te.width!==fe.width),fe&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Av(B,ci===0?a:a+"_"+ci,c),T&&(t.flags&4)!==0||(ca===null&&(ca=[]),ca.push(B,ci===0?o:o+"_"+ci,n.memoizedProps)),ci++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:gd(t,n.child,a,o,c,f,v)&&(T=!0));n=n.sibling}return T}function D_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,c=Da(a,o),f=Na(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,o=t;var T=t.child;ci=0,c=gd(o,T,c,c,f,v,!1),(t.flags&4)!==0&&c&&no(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&D_(t);t=t.sibling}}var Pn=!1,Wt=!1,ha=!1,_d=!1,N_=typeof WeakSet=="function"?WeakSet:Set,In=null,da=!1,Tl=!1,sc=!1,vd=!1;function n1(t,n,a){if(t=t.containerInfo,kd=ho,t=P0(t),ah(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break e}var T=0,B=-1,te=-1,fe=0,Me=0,K=t,ue=null;t:for(;;){for(var He;K!==o||f!==0&&K.nodeType!==3||(B=T+f),K!==v||c!==0&&K.nodeType!==3||(te=T+c),K.nodeType===3&&(T+=K.nodeValue.length),(He=K.firstChild)!==null;)ue=K,K=He;for(;;){if(K===t)break t;if(ue===o&&++fe===f&&(B=T),ue===v&&++Me===c&&(te=T),(He=K.nextSibling)!==null)break;K=ue,ue=K.parentNode}K=He}o=B===-1||te===-1?null:{start:B,end:te}}else o=null}o=o||{start:0,end:0}}else o=null;for(Xd={focusedElem:t,selectionRange:o},ho=!1,a=(a&335544064)===a,In=n,n=a?9270:1024;In!==null;){if(t=In,a&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)a&&pd(o[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&T_(t),rc(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&pd(o),rc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&T_(t),rc(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,In=o):(a&&R_(t),rc(a))}}bi=null}function rc(t){for(;In!==null;){var n=In,a=t,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var v=or(n.type,c);a=f.getSnapshotBeforeUpdate(v,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){jt(n,n.return,T)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)Qd(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Qd(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Da(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Na(c.default,c.update),c!=="none"&&Zr(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,In=o;break}In=n.return}}function U_(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:pa(t,a),o&4&&bl(5,a);break;case 1:if(pa(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){jt(a,a.return,v)}else{var c=or(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){jt(a,a.return,v)}}o&64&&x_(a),o&512&&ua(a,a.return);break;case 3:if(pa(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{ug(t,n)}catch(v){jt(a,a.return,v)}}break;case 27:n===null&&o&4&&E_(a);case 26:case 5:pa(t,a),n===null&&o&4&&ld(a),o&512&&ua(a,a.return);break;case 12:pa(t,a);break;case 31:pa(t,a),o&4&&I_(t,a);break;case 13:pa(t,a),o&4&&z_(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=p1.bind(null,a),j1(t,a))));break;case 22:if(o=a.memoizedState!==null||Pn,!o){var f=n!==null&&n.memoizedState!==null||Wt;n=Pn,c=Wt,Pn=o,(Wt=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Qi(t,a,o)):pa(t,a),Pn=n,Wt=c}break;case 30:pa(t,a),o&512&&ua(a,a.return);break;case 7:o&512&&ua(a,a.return);default:pa(t,a)}}function Sd(t,n){for(t=t.child;t!==null;)L_(t,n),t=t.sibling}function L_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(B){jt(t,t.return,B)}xd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,dt=!0}catch(B){jt(t,t.return,B)}break;case 18:try{var T=t.stateNode;n?Tv(T,!0):Tv(t.stateNode,!1)}catch(B){jt(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Sd(t,n);break;default:Sd(t,n)}}function xd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,o=n;switch(a.tag){case 4:L_(a,o);break e;case 22:a.memoizedState===null&&xd(a,o);break e;default:xd(a,o)}}t=t.sibling}}function O_(t){var n=t.alternate;n!==null&&(t.alternate=null,O_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Oe(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var dn=null,fi=!1;function ji(t,n,a){for(a=a.child;a!==null;)P_(t,n,a),a=a.sibling}function P_(t,n,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(ze,a)}catch{}switch(a.tag){case 26:Wt||Xn(a,n),ji(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Wt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Wt||Xn(a,n),El(a);var o=dn,c=fi;Cs(a.type)&&(dn=a.stateNode,fi=!1),ji(t,n,a),Fv(a.stateNode,a.type,a.memoizedProps),dn=o,fi=c;break;case 5:Wt||Xn(a,n),El(a);case 6:if(a.tag===6&&El(a),o=dn,c=fi,dn=null,ji(t,n,a),dn=o,fi=c,dn!==null)if(fi)try{(dn.nodeType===9?dn.body:dn.nodeName==="HTML"?dn.ownerDocument.body:dn).removeChild(a.stateNode),dt=!0}catch(f){jt(a,n,f)}else try{dn.removeChild(a.stateNode),dt=!0}catch(f){jt(a,n,f)}break;case 18:dn!==null&&(fi?(t=dn,Ev(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),po(t)):Ev(dn,a.stateNode));break;case 4:o=dn,c=fi,dn=a.stateNode.containerInfo,fi=!0,ji(t,n,a),dn=o,fi=c;break;case 0:case 11:case 14:case 15:Ms(2,a,n),Wt||Ms(4,a,n),ji(t,n,a);break;case 1:Wt||(Xn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&y_(a,n,o)),ji(t,n,a);break;case 21:ji(t,n,a);break;case 22:Wt=(o=Wt)||a.memoizedState!==null,ji(t,n,a),Wt=o;break;case 30:Xn(a,n),ji(t,n,a);break;case 7:Wt||Xn(a,n),ji(t,n,a);break;default:ji(t,n,a)}}function I_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{po(t)}catch(a){jt(n,n.return,a)}}}function z_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{po(t)}catch(a){jt(n,n.return,a)}}function i1(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new N_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new N_),n;default:throw Error(s(435,t.tag))}}function oc(t,n){var a=i1(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=m1.bind(null,t,o);o.then(c,c)}})}function ti(t,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],v=t,T=n,B=T;e:for(;B!==null;){switch(B.tag){case 27:if(Cs(B.type)){dn=B.stateNode,fi=!1;break e}break;case 5:dn=B.stateNode,fi=!1;break e;case 3:case 4:dn=B.stateNode.containerInfo,fi=!0;break e}B=B.return}if(dn===null)throw Error(s(160));P_(v,T,f),dn=null,fi=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)B_(n,t,a),n=n.sibling}var Ki=null;function B_(t,n,a){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var v=o[f];v.ref.impl=v.nextImpl}ti(n,t,a),ni(t),c&4&&(Ms(3,t,t.return),bl(3,t),Ms(5,t,t.return));break;case 1:ti(n,t,a),ni(t),c&512&&(Wt||o===null||Xn(o,o.return)),c&64&&Pn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ki,ti(n,t,a),ni(t),c&512&&(Wt||o===null||Xn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(Pn)t.stateNode=yv(t.type,t.memoizedProps,n.containerInfo,t);else{e:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;t:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[Ne]||o[Cn]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),Wn(o,n,a),o[Cn]=t,Ge(o),n=o;break e;case"link":if(f=Wv("link","href",c).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break t}}o=c.createElement(n),Wn(o,n,a),c.head.appendChild(o);break;case"meta":if(f=Wv("meta","content",c).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break t}}o=c.createElement(n),Wn(o,n,a),c.head.appendChild(o);break;default:throw Error(s(468,n))}o[Cn]=t,Ge(o),n=o}t.stateNode=n}else Pn||ap(f,t.type,t.stateNode);else t.stateNode=Xv(f,a,t.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||Wt||n.parentNode.removeChild(n)):c.count--,a===null?Pn||ap(f,t.type,t.stateNode):Xv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ud(t,t.memoizedProps,o.memoizedProps);break;case 27:ti(n,t,a),ni(t),c&512&&(Wt||o===null||Xn(o,o.return)),o!==null&&c&4&&ud(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=ha,ha=!1,ti(n,t,a),ha=f,ni(t),c&512&&(Wt||o===null||Xn(o,o.return)),t.flags&32){n=t.stateNode;try{Dr(n,""),dt=!0}catch(fe){jt(t,t.return,fe)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,ud(t,n,o!==null?o.memoizedProps:n)),c&1024&&(_d=!0);break;case 6:if(ti(n,t,a),ni(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,dt=!0}catch(fe){jt(t,t.return,fe)}}break;case 3:if(dt=!1,Mc=null,f=Ki,Ki=Ol(n.containerInfo),ti(n,t,a),Ki=f,ni(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{po(n.containerInfo)}catch(fe){jt(t,t.return,fe)}_d&&(_d=!1,F_(t)),dt=!1;break;case 4:c=ha,ha=Pn,o=qs(),f=Ki,Ki=Ol(t.stateNode.containerInfo),ti(n,t,a),ni(t),Ki=f,dt&&Tl&&(sc=!0),dt=o,ha=c;break;case 12:ti(n,t,a),ni(t);break;case 31:ti(n,t,a),ni(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,oc(t,n)));break;case 13:ti(n,t,a),ni(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(cc=pe()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,oc(t,n)));break;case 22:f=t.memoizedState!==null,v=o!==null&&o.memoizedState!==null;var T=Pn,B=Wt,te=ha;Pn=T||f,ha=te||f,Wt=B||v,ti(n,t,a),Wt=B,ha=te,Pn=T,ni(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||v||Pn||Wt||(n=v||Wt,a=Pn,o=Wt,Pn=f||Pn,Wt=n,bs(t,2),Pn=a,Wt=o),!f&&ha||Sd(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,oc(t,a))));break;case 19:ti(n,t,a),ni(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,oc(t,n)));break;case 30:c&512&&(Wt||o===null||Xn(o,o.return)),c=qs(),f=Tl,v=(a&335544064)===a,T=t.memoizedProps,Tl=v&&Na(T.default,T.update)!=="none",ti(n,t,a),ni(t),v&&o!==null&&dt&&(t.flags|=4),Tl=f,dt=c;break;case 21:break;case 7:c&512&&(Wt||o===null||Xn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:ti(n,t,a),ni(t)}}function ni(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(b_(o)){a=o;break}o=o.return}o=null;for(var c=t.return;c!==null;){if(od(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(rd(c))break;c=c.return}var v=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,B=cd(t);tc(t,B,T,v);break;case 5:var te=a.stateNode;a.flags&32&&(Dr(te,""),a.flags&=-33);var fe=cd(t);tc(t,fe,te,v);break;case 3:case 4:var Me=a.stateNode.containerInfo,K=cd(t);fd(t,K,Me,v);break;default:throw Error(s(161))}}catch(ue){jt(t,t.return,ue)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function F_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;F_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ho=!0,n.reset(),ho=!1),t=t.sibling}}function jr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)H_(n,t),n=n.sibling;else D_(n)}function H_(t,n){var a=t.alternate;if(a===null)hd(t,!1);else switch(t.tag){case 3:if(vd=da=!1,A_(),jr(n,t),!da&&!sc){if(t=ca,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var c=t[o+1];wv(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),vd=!0}ca=null;break;case 5:jr(n,t);break;case 4:o=da,da=!1,jr(n,t),da&&(sc=!0),da=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?hd(t,!1):jr(n,t));break;case 30:o=da,c=A_(),da=!1,jr(n,t),da&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=Da(f,v),v=Da(a.memoizedProps,v);var T=Na(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ci=0,n=gd(t,a,n,v,T,f,!0),ci!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(no(t,t.memoizedProps.onUpdate),ca=c):c!==null&&(c.push.apply(c,ca),ca=c),da=(t.flags&32)!==0?!0:o;break;default:jr(n,t)}}function pa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)U_(t,n.alternate,n),n=n.sibling}function bs(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:Ms(4,a,a.return),bs(a,o);break;case 1:Xn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&y_(a,a.return,c),bs(a,o);break;case 27:(o&2)!==0&&Fv(a.stateNode,a.type,a.memoizedProps);case 5:Xn(a,a.return),a.tag!==5&&a.tag!==27||El(a),bs(a,o);break;case 6:El(a);break;case 26:Xn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Wt||c.parentNode.removeChild(c),bs(a,o);break;case 22:a.memoizedState===null&&bs(a,o);break;case 30:Xn(a,a.return),bs(a,o);break;case 7:Xn(a,a.return);default:bs(a,o)}t=t.sibling}}function Qi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=t,f=n,v=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Qi(c,f,a),bl(4,f);break;case 1:if(Qi(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(fe){jt(o,o.return,fe)}if(o=f,c=o.updateQueue,c!==null){var B=o.stateNode;try{var te=c.shared.hiddenCallbacks;if(te!==null)for(c.shared.hiddenCallbacks=null,c=0;c<te.length;c++)lg(te[c],B)}catch(fe){jt(o,o.return,fe)}}T&&v&64&&x_(f),ua(f,f.return);break;case 27:(a&2)!==0&&E_(f);case 5:f.tag!==5&&f.tag!==27||M_(f),Qi(c,f,a),T&&o===null&&v&4&&ld(f),ua(f,f.return);break;case 6:M_(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Pn||ap(Ol(B.ownerDocument),f.type,B),Qi(c,f,a),T&&o===null&&v&4&&ld(f),ua(f,f.return);break;case 12:Qi(c,f,a);break;case 31:Qi(c,f,a),T&&v&4&&I_(c,f);break;case 13:Qi(c,f,a),T&&v&4&&z_(c,f);break;case 22:f.memoizedState===null&&Qi(c,f,a),ua(f,f.return);break;case 30:Qi(c,f,a),ua(f,f.return);break;case 7:ua(f,f.return);default:Qi(c,f,a)}n=n.sibling}}function yd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&cl(a))}function Md(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&cl(t))}function Gi(t,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)G_(t,n,a,o),n=n.sibling;else c&&C_(n)}function G_(t,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&ac(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Gi(t,n,a,o),f&2048&&bl(9,n);break;case 1:Gi(t,n,a,o);break;case 3:Gi(t,n,a,o),c&&vd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&cl(f)));break;case 12:if(f&2048){Gi(t,n,a,o),f=n.stateNode;try{var v=n.memoizedProps,T=v.id,B=v.onPostCommit;typeof B=="function"&&B(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(te){jt(n,n.return,te)}}else Gi(t,n,a,o);break;case 31:Gi(t,n,a,o);break;case 13:Gi(t,n,a,o);break;case 23:break;case 22:v=n.stateNode,T=n.alternate,n.memoizedState!==null?(c&&T!==null&&T.memoizedState===null&&ac(T),v._visibility&2?Gi(t,n,a,o):Al(t,n)):(c&&T!==null&&T.memoizedState!==null&&ac(n),v._visibility&2?Gi(t,n,a,o):(v._visibility|=2,Kr(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&yd(T,n);break;case 24:Gi(t,n,a,o),f&2048&&Md(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(fa(f.child,!0),fa(n.child,!0))),Gi(t,n,a,o);break;default:Gi(t,n,a,o)}}function Kr(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,T=a,B=o,te=v.flags;switch(v.tag){case 0:case 11:case 15:Kr(f,v,T,B,c),bl(8,v);break;case 23:break;case 22:var fe=v.stateNode;v.memoizedState!==null?fe._visibility&2?Kr(f,v,T,B,c):Al(f,v):(fe._visibility|=2,Kr(f,v,T,B,c)),c&&te&2048&&yd(v.alternate,v);break;case 24:Kr(f,v,T,B,c),c&&te&2048&&Md(v.alternate,v);break;default:Kr(f,v,T,B,c)}n=n.sibling}}function Al(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:Al(a,o),c&2048&&yd(o.alternate,o);break;case 24:Al(a,o),c&2048&&Md(o.alternate,o);break;default:Al(a,o)}n=n.sibling}}var lr=8192;function ur(t,n,a){if(t.subtreeFlags&lr)for(t=t.child;t!==null;)V_(t,n,a),t=t.sibling}function V_(t,n,a){switch(t.tag){case 26:ur(t,n,a),t.flags&lr&&(t.memoizedState!==null?ub(a,Ki,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&jv(a,t)));break;case 5:ur(t,n,a),t.flags&lr&&(t=t.stateNode,(n&335544128)===n&&jv(a,t));break;case 3:case 4:var o=Ki;Ki=Ol(t.stateNode.containerInfo),ur(t,n,a),Ki=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=lr,lr=16777216,ur(t,n,a),lr=o):ur(t,n,a));break;case 30:if((t.flags&lr)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var c=t.stateNode;c.paired=null,bi===null&&(bi=new Map),bi.set(o,c)}ur(t,n,a);break;default:ur(t,n,a)}}function k_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function wl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];In=o,W_(o,t)}k_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)X_(t),t=t.sibling}function X_(t){switch(t.tag){case 0:case 11:case 15:wl(t),t.flags&2048&&Ms(9,t,t.return);break;case 3:wl(t);break;case 12:wl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,lc(t)):wl(t);break;default:wl(t)}}function lc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];In=o,W_(o,t)}k_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ms(8,n,n.return),lc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,lc(n));break;default:lc(n)}t=t.sibling}}function W_(t,n){for(;In!==null;){var a=In;switch(a.tag){case 0:case 11:case 15:Ms(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:cl(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,In=o;else e:for(a=t;In!==null;){o=In;var c=o.sibling,f=o.return;if(O_(o),o===a){In=null;break e}if(c!==null){c.return=f,In=c;break e}In=f}}}var a1={getCacheForType:function(t){var n=Gn(En),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Gn(En).controller.signal}},s1=typeof WeakMap=="function"?WeakMap:Map,kt=0,an=null,Ct=null,Ut=0,Zt=0,Ei=null,Es=!1,Qr=!1,bd=!1,Ha=0,yn=0,Ts=0,cr=0,uc=0,Ti=0,Jr=0,Rl=null,hi=null,Ed=!1,cc=0,q_=0,fc=1/0,hc=null,As=null,_n=0,Ji=null,fr=null,ma=0,Td=0,Ad=null,Y_=null,$r=null,eo=null,to=null,Cl=0,dc=null;function Ai(){return(kt&2)!==0&&Ut!==0?Ut&-Ut:Ee.T!==null?Id():Jo()}function Z_(){if(Ti===0)if((Ut&536870912)===0||Rt){var t=Zn;Zn<<=1,(Zn&3932160)===0&&(Zn=262144),Ti=t}else Ti=536870912;return t=Vn.current,t!==null&&(t.flags|=32),Ti}function no(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=Rv(Da(t.memoizedProps,a))),eo===null&&(eo=[]),eo.push(n.bind(null,o))}}function di(t,n,a){(t===an&&(Zt===2||Zt===9)||t.cancelPendingCommit!==null)&&(io(t,0),ws(t,Ut,Ti,!1)),os(t,a),((kt&2)===0||t!==an)&&(t===an&&((kt&2)===0&&(cr|=a),yn===4&&ws(t,Ut,Ti,!1)),ga(t))}function j_(t,n,a){if((kt&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||rs(t,n),c=o?l1(t,n):Rd(t,n,!0),f=o;do{if(c===0){Qr&&!o&&ws(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!r1(a)){c=Rd(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;e:{var T=t;c=Rl;var B=T.current.memoizedState.isDehydrated;if(B&&(io(T,v).flags|=256),v=Rd(T,v,!1),v!==2&&v!==6){if(bd&&!B){T.errorRecoveryDisabledLanes|=f,cr|=f,c=4;break e}f=hi,hi=c,f!==null&&(hi===null?hi=f:hi.push.apply(hi,f))}c=v}if(f=!1,c!==2)continue}}if(c===1){io(t,0),ws(t,n,0,!0);break}e:{switch(o=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ws(o,n,Ti,!Es);break e;case 2:hi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=cc+300-pe(),10<c)){if(ws(o,n,Ti,!Es),Er(o,0,!0)!==0)break e;ma=n,o.timeoutHandle=Yd(K_.bind(null,o,a,hi,hc,Ed,n,Ti,cr,Jr,Es,f,"Throttled",-0,0),c);break e}K_(o,a,hi,hc,Ed,n,Ti,cr,Jr,Es,f,null,-0,0)}}break}while(!0);ga(t)}function K_(t,n,a,o,c,f,v,T,B,te,fe,Me,K,ue){t.timeoutHandle=-1;var He=n.subtreeFlags,Je=(f&335544064)===f;if(Me=null,(Je||He&8192||(He&16785408)===16785408)&&(Me={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ra},bi=null,V_(n,f,Me),Je&&(He=Me,Je=t.containerInfo,Je=(Je.nodeType===9?Je:Je.ownerDocument).__reactViewTransition,Je!=null&&(He.count++,He.waitingForViewTransition=!0,He=zl.bind(He),Je.finished.then(He,He))),He=(f&62914560)===f?cc-pe():(f&4194048)===f?q_-pe():0,He=cb(Me,He),He!==null)){ma=f,t.cancelPendingCommit=He(av.bind(null,t,n,f,a,o,c,v,T,B,te,fe,Me,null,K,ue)),ws(t,f,v,!te);return}av(t,n,f,a,o,c,v,T,B,te,fe,Me)}function r1(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!yi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ws(t,n,a,o){n=Zo(t,n),n&=~uc,n&=~cr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var f=31-at(c),v=1<<f;o[f]=-1,c&=~v}a!==0&&jo(t,a,n)}function pc(){return(kt&6)===0?(Dl(0),!1):!0}function wd(){if(Ct!==null){if(Zt===0)var t=Ct.return;else t=Ct,Oa=Js=null,Ph(t),kr=null,dl=0,t=Ct;for(;t!==null;)S_(t.alternate,t),t=t.return;Ct=null}}function io(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,D1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ma=0,wd(),an=t,Ct=a=Ua(t.current,null),Ut=n,Zt=0,Ei=null,Es=!1,Qr=rs(t,n),bd=!1,Jr=Ti=uc=cr=Ts=yn=0,hi=Rl=null,Ed=!1,Ha=Zo(t,n),Mu(),a}function Q_(t,n){bt=null,Ee.H=Yu,n===Vr||n===Lu?(n=ag(),Zt=3):n===Mh?(n=ag(),Zt=4):Zt=n===Kh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ei=n,Ct===null&&(yn=1,Zu(t,zi(n,t.current)))}function J_(){var t=Vn.current;return t===null?!0:(Ut&4194048)===Ut?jn===null:(Ut&62914560)===Ut||(Ut&536870912)!==0?t===jn:!1}function $_(){var t=Ee.H;return Ee.H=Yu,t===null?Yu:t}function ev(){var t=Ee.A;return Ee.A=a1,t}function mc(){yn=4,Es||(Ut&4194048)!==Ut&&Vn.current!==null||(Qr=!0),(Ts&134217727)===0&&(cr&134217727)===0||an===null||ws(an,Ut,Ti,!1)}function Rd(t,n,a){var o=kt;kt|=2;var c=$_(),f=ev();(an!==t||Ut!==n)&&(hc=null,io(t,n)),n=!1;var v=yn;e:do try{if(Zt!==0&&Ct!==null){var T=Ct,B=Ei;switch(Zt){case 8:wd(),v=6;break e;case 3:case 2:case 9:case 6:Vn.current===null&&(n=!0);var te=Zt;if(Zt=0,Ei=null,ao(t,T,B,te),a&&Qr){v=0;break e}break;default:te=Zt,Zt=0,Ei=null,ao(t,T,B,te)}}o1(),v=yn;break}catch(fe){Q_(t,fe)}while(!0);return n&&t.shellSuspendCounter++,Oa=Js=null,kt=o,Ee.H=c,Ee.A=f,Ct===null&&(an=null,Ut=0,Mu()),v}function o1(){for(;Ct!==null;)tv(Ct)}function l1(t,n){var a=kt;kt|=2;var o=$_(),c=ev();an!==t||Ut!==n?(hc=null,fc=pe()+500,io(t,n)):Qr=rs(t,n);e:do try{if(Zt!==0&&Ct!==null){n=Ct;var f=Ei;t:switch(Zt){case 1:Zt=0,Ei=null,ao(t,n,f,1);break;case 2:case 9:if(ng(f)){Zt=0,Ei=null,nv(n);break}n=function(){Zt!==2&&Zt!==9||an!==t||(Zt=7),ga(t)},f.then(n,n);break e;case 3:Zt=7;break e;case 4:Zt=5;break e;case 7:ng(f)?(Zt=0,Ei=null,nv(n)):(Zt=0,Ei=null,ao(t,n,f,7));break;case 5:var v=null;switch(Ct.tag){case 26:v=Ct.memoizedState;case 5:case 27:var T=Ct;if(v?Yv(v):T.stateNode.complete){Zt=0,Ei=null;var B=T.sibling;if(B!==null)Ct=B;else{var te=T.return;te!==null?(Ct=te,gc(te)):Ct=null}break t}}Zt=0,Ei=null,ao(t,n,f,5);break;case 6:Zt=0,Ei=null,ao(t,n,f,6);break;case 8:wd(),yn=6;break e;default:throw Error(s(462))}}u1();break}catch(fe){Q_(t,fe)}while(!0);return Oa=Js=null,Ee.H=o,Ee.A=c,kt=a,Ct!==null?0:(an=null,Ut=0,Mu(),yn)}function u1(){for(;Ct!==null&&!Ue();)tv(Ct)}function tv(t){var n=__(t.alternate,t,Ha);t.memoizedProps=t.pendingProps,n===null?gc(t):Ct=n}function nv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=c_(a,n,n.pendingProps,n.type,void 0,Ut);break;case 11:n=c_(a,n,n.pendingProps,n.type.render,n.ref,Ut);break;case 5:Ph(n);var o=n;o===On&&(Rt?(Ru(o),o.tag===5&&o.stateNode!=null&&(rn=o.stateNode)):(Ru(o),Rt=!0));default:S_(a,n),n=Ct=W0(n,Ha),n=__(a,n,Ha)}t.memoizedProps=t.pendingProps,n===null?gc(t):Ct=n}function ao(t,n,a,o){Oa=Js=null,Ph(n),kr=null,dl=0;var c=n.return;try{if(KM(t,c,n,a,Ut)){yn=1,Zu(t,zi(a,t.current)),Ct=null;return}}catch(f){if(c!==null)throw Ct=c,f;yn=1,Zu(t,zi(a,t.current)),Ct=null;return}n.flags&32768?(Rt||o===1?t=!0:Qr||(Ut&536870912)!==0?t=!1:(Es=t=!0,(o===2||o===9||o===3||o===6)&&(o=Vn.current,o!==null&&o.tag===13&&(o.flags|=16384))),iv(n,t)):gc(n)}function gc(t){var n=t;do{if((n.flags&32768)!==0){iv(n,Es);return}t=n.return;var a=e1(n.alternate,n,Ha);if(a!==null){Ct=a;return}if(n=n.sibling,n!==null){Ct=n;return}Ct=n=t}while(n!==null);yn===0&&(yn=5)}function iv(t,n){do{var a=t1(t.alternate,t);if(a!==null){a.flags&=32767,Ct=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ct=t;return}Ct=t=a}while(t!==null);yn=6,Ct=null}function av(t,n,a,o,c,f,v,T,B,te,fe,Me){t.cancelPendingCommit=null;do _c();while(_n!==0);if((kt&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===an&&(Ct=an=null,Ut=0),fr=n,Ji=t,ma=a,Ad=c,Y_=o,c1(t,n,a,v,T,B,Me)}}function c1(t,n,a,o,c,f,v){var T=n.lanes|n.childLanes;if(Td=T,T|=uh,wr(t,a,T,o,c,f),eo=null,(a&335544064)===a?(to=BM(t),o=10262):(to=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,g1(F,function(){return Ud(),null})):(t.callbackNode=null,t.callbackPriority=0),nc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Ee.T,Ee.T=null,c=me.p,me.p=2,f=kt,kt|=4;try{n1(t,n,a)}finally{kt=f,me.p=c,Ee.T=o}}_n=1,nc?$r=I1(v,t.containerInfo,to,Cd,Dd,h1,Nd,Ud,f1):(Cd(),Dd(),Nd())}function f1(t){if(_n!==0){var n=Ji.onRecoverableError;n(t,{componentStack:null})}}function h1(){_n===3&&(_n=0,H_(fr,Ji),_n=4)}function Cd(){if(_n===1){_n=0;var t=Ji,n=fr,a=ma,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Ee.T,Ee.T=null;var c=me.p;me.p=2;var f=kt;kt|=4;try{Tl=sc=!1,B_(n,t,a),a=Xd;var v=P0(t.containerInfo),T=a.focusedElem,B=a.selectionRange;if(v!==T&&T&&T.ownerDocument&&O0(T.ownerDocument.documentElement,T)){if(B!==null&&ah(T)){var te=B.start,fe=B.end;if(fe===void 0&&(fe=te),"selectionStart"in T)T.selectionStart=te,T.selectionEnd=Math.min(fe,T.value.length);else{var Me=T.ownerDocument||document,K=Me&&Me.defaultView||window;if(K.getSelection){var ue=K.getSelection(),He=T.textContent.length,Je=Math.min(B.start,He),Et=B.end===void 0?Je:Math.min(B.end,He);!ue.extend&&Je>Et&&(v=Et,Et=Je,Je=v);var ee=L0(T,Je),X=L0(T,Et);if(ee&&X&&(ue.rangeCount!==1||ue.anchorNode!==ee.node||ue.anchorOffset!==ee.offset||ue.focusNode!==X.node||ue.focusOffset!==X.offset)){var se=Me.createRange();se.setStart(ee.node,ee.offset),ue.removeAllRanges(),Je>Et?(ue.addRange(se),ue.extend(X.node,X.offset)):(se.setEnd(X.node,X.offset),ue.addRange(se))}}}}for(Me=[],ue=T;ue=ue.parentNode;)ue.nodeType===1&&Me.push({element:ue,left:ue.scrollLeft,top:ue.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<Me.length;T++){var xe=Me[T];xe.element.scrollLeft=xe.left,xe.element.scrollTop=xe.top}}ho=!!kd,Xd=kd=null}finally{kt=f,me.p=c,Ee.T=o}}t.current=n,_n=2}}function Dd(){if(_n===2){_n=0;var t=Ji,n=fr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ee.T,Ee.T=null;var o=me.p;me.p=2;var c=kt;kt|=4;try{U_(t,n.alternate,n)}finally{kt=c,me.p=o,Ee.T=a}}_n=3}}function Nd(){if(_n===4||_n===3){_n=0;var t=$r;$r=null,Ie();var n=Ji,a=fr,o=ma,c=Y_,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?_n=5:(_n=0,fr=Ji=null,sv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(As=null),Rr(o),a=a.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(ze,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Ee.T,f=me.p,me.p=2,Ee.T=null;try{for(var v=n.onRecoverableError,T=0;T<c.length;T++){var B=c[T];v(B.value,{componentStack:B.stack})}}finally{Ee.T=a,me.p=f}}if(c=eo,v=to,to=null,c!==null&&(eo=null,v===null&&(v=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(v),a!==void 0&&t.finished.finally(a);(ma&3)!==0&&_c(),ga(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===dc?Cl++:(Cl=0,dc=n):(Cl=0,dc=null),Dl(0)}}function sv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,cl(n)))}function _c(){return $r!==null&&($r.skipTransition(),$r=null),Cd(),Dd(),Nd(),Ud()}function Ud(){if(_n!==5)return!1;var t=Ji,n=Td;Td=0;var a=Rr(ma),o=Ee.T,c=me.p;try{me.p=32>a?32:a,Ee.T=null,a=Ad,Ad=null;var f=Ji,v=ma;if(_n=0,fr=Ji=null,ma=0,(kt&6)!==0)throw Error(s(331));var T=kt;if(kt|=4,X_(f.current),G_(f,f.current,v,a),kt=T,Dl(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(ze,f)}catch{}return!0}finally{me.p=c,Ee.T=o,sv(t,n)}}function rv(t,n,a){n=zi(a,n),n=jh(t.stateNode,n,2),t=vs(t,n,2),t!==null&&(os(t,2),ga(t))}function jt(t,n,a){if(t.tag===3)rv(t,t,a);else for(;n!==null;){if(n.tag===3){rv(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(As===null||!As.has(o))){t=zi(a,t),a=n_(2),o=vs(n,a,2),o!==null&&(i_(a,o,n,t),os(o,2),ga(o));break}}n=n.return}}function Ld(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new s1;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(bd=!0,c.add(a),t=d1.bind(null,t,n,a),n.then(t,t))}function d1(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,an===t&&(Ut&a)===a&&((yn===4||yn===3&&(Ut&62914560)===Ut&&300>pe()-cc)&&(kt&2)===0?io(t,0):uc|=a,Jr===Ut&&(Jr=0)),ga(t)}function ov(t,n){n===0&&(n=Tr()),t=js(t,n),t!==null&&(os(t,n),ga(t))}function p1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ov(t,a)}function m1(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),ov(t,a)}function g1(t,n){return Ae(t,n)}var so=null,ro=null,Od=!1,vc=!1,Pd=!1,Rs=0;function ga(t){t!==ro&&t.next===null&&(ro===null?so=ro=t:ro=ro.next=t),vc=!0,Od||(Od=!0,v1())}function Dl(t,n){if(!Pd&&vc){Pd=!0;do for(var a=!1,o=so;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var v=o.suspendedLanes,T=o.pingedLanes;f=(1<<31-at(42|t)+1)-1,f&=c&~(v&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,fv(o,f))}else f=Ut,f=Er(o,o===an?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||rs(o,f)||(a=!0,fv(o,f));o=o.next}while(a);Pd=!1}}function _1(){lv()}function lv(){vc=Od=!1;var t=0;Rs!==0&&C1()&&(t=Rs);for(var n=pe(),a=null,o=so;o!==null;){var c=o.next,f=uv(o,n);f===0?(o.next=null,a===null?so=c:a.next=c,c===null&&(ro=a)):(a=o,(t!==0||(f&3)!==0)&&(vc=!0)),o=c}_n!==0&&_n!==5||Dl(t),Rs!==0&&(Rs=0)}function uv(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-at(f),T=1<<v,B=c[v];B===-1?((T&a)===0||(T&o)!==0)&&(c[v]=wa(T,n)):B<=n&&(t.expiredLanes|=T),f&=~T}if(n=an,a=Ut,a=Er(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Zt===2||Zt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&ye(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||rs(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&ye(o),Rr(a)){case 2:case 8:a=je;break;case 32:a=F;break;case 268435456:a=we;break;default:a=F}return o=cv.bind(null,t),a=Ae(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&ye(o),t.callbackPriority=2,t.callbackNode=null,2}function cv(t,n){if(_n!==0&&_n!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(_c()&&t.callbackNode!==a)return null;var o=Ut;return o=Er(t,t===an?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(j_(t,o,n),uv(t,pe()),t.callbackNode!=null&&t.callbackNode===a?cv.bind(null,t):null)}function fv(t,n){if(_c())return null;j_(t,n,!0)}function v1(){N1(function(){(kt&6)!==0?Ae(Le,_1):lv()})}function Id(){if(Rs===0){var t=tr;t===0&&(t=cn,cn<<=1,(cn&261888)===0&&(cn=256)),Rs=t}return Rs}function hv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:pu(t)}function S1(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=hv((c[Hn]||null).action),v=o.submitter;v&&(n=(n=v[Hn]||null)?hv(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var T=new vu("action","action",null,o,c);t.push({event:T,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Rs!==0){var B=new FormData(c,v);Xh(a,{pending:!0,data:B,method:c.method,action:f},null,B)}}else typeof f=="function"&&(T.preventDefault(),B=new FormData(c,v),Xh(a,{pending:!0,data:B,method:c.method,action:f},f,B))},currentTarget:c}]})}}for(var zd=0;zd<lh.length;zd++){var Bd=lh[zd],x1=Bd.toLowerCase(),y1=Bd[0].toUpperCase()+Bd.slice(1);Zi(x1,"on"+y1)}Zi(B0,"onAnimationEnd"),Zi(F0,"onAnimationIteration"),Zi(H0,"onAnimationStart"),Zi("dblclick","onDoubleClick"),Zi("focusin","onFocus"),Zi("focusout","onBlur"),Zi(DM,"onTransitionRun"),Zi(NM,"onTransitionStart"),Zi(UM,"onTransitionCancel"),Zi(G0,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),Ot("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ot("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ot("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ot("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ot("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ot("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),M1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Nl));function dv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;e:{var f=void 0;if(n)for(var v=o.length-1;0<=v;v--){var T=o[v],B=T.instance,te=T.currentTarget;if(T=T.listener,B!==f&&c.isPropagationStopped())break e;f=T,c.currentTarget=te;try{f(c)}catch(fe){yu(fe)}c.currentTarget=null,f=B}else for(v=0;v<o.length;v++){if(T=o[v],B=T.instance,te=T.currentTarget,T=T.listener,B!==f&&c.isPropagationStopped())break e;f=T,c.currentTarget=te;try{f(c)}catch(fe){yu(fe)}c.currentTarget=null,f=B}}}}function Dt(t,n){var a=n[W];a===void 0&&(a=n[W]=new Set);var o=t+"__bubble";a.has(o)||(pv(n,t,2,!1),a.add(o))}function Fd(t,n,a){var o=0;n&&(o|=4),pv(a,t,o,n)}var Sc="_reactListening"+Math.random().toString(36).slice(2);function Hd(t){if(!t[Sc]){t[Sc]=!0,fn.forEach(function(a){a!=="selectionchange"&&(M1.has(a)||Fd(a,!1,t),Fd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Sc]||(n[Sc]=!0,Fd("selectionchange",!1,n))}}function pv(t,n,a,o){switch(iS(n)){case 2:var c=pb;break;case 8:c=mb;break;default:c=rp}a=c.bind(null,n,a,t),c=void 0,!Zf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Gd(t,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var v=o.tag;if(v===3||v===4){var T=o.stateNode.containerInfo;if(T===c)break;if(v===4)for(v=o.return;v!==null;){var B=v.tag;if((B===3||B===4)&&v.stateNode.containerInfo===c)return;v=v.return}for(;T!==null;){if(v=Fe(T),v===null)return;if(B=v.tag,B===5||B===6||B===26||B===27){o=f=v;continue e}T=T.parentNode}}o=o.return}p0(function(){var te=f,fe=qf(a),Me=[];e:{var K=V0.get(t);if(K!==void 0){var ue=vu,He=t;switch(t){case"keypress":if(gu(a)===0)break e;case"keydown":case"keyup":ue=rM;break;case"focusin":He="focus",ue=Jf;break;case"focusout":He="blur",ue=Jf;break;case"beforeblur":case"afterblur":ue=Jf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ue=_0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ue=Zy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ue=fM;break;case B0:case F0:case H0:ue=Qy;break;case G0:ue=dM;break;case"scroll":case"scrollend":ue=qy;break;case"wheel":ue=mM;break;case"copy":case"cut":case"paste":ue=$y;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ue=S0;break;case"submit":ue=uM;break;case"toggle":case"beforetoggle":ue=_M}var Je=(n&4)!==0,Et=!Je&&(t==="scroll"||t==="scrollend"),ee=Je?K!==null?K+"Capture":null:K;Je=[];for(var X=te,se;X!==null;){var xe=X;if(se=xe.stateNode,xe=xe.tag,xe!==5&&xe!==26&&xe!==27||se===null||ee===null||(xe=$o(X,ee),xe!=null&&Je.push(Ul(X,xe,se))),Et)break;X=X.return}0<Je.length&&(K=new ue(K,He,null,a,fe),Me.push({event:K,listeners:Je}))}}if((n&7)===0){e:{if(ue=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",ue&&a!==Wf&&(He=a.relatedTarget||a.fromElement)&&(Fe(He)||He[w]))break e;(K||ue)&&(He=fe.window===fe?fe:(ue=fe.ownerDocument)?ue.defaultView||ue.parentWindow:window,K?(ue=a.relatedTarget||a.toElement,K=te,ue=ue?Fe(ue):null,ue!==null&&(Et=u(ue),Je=ue.tag,ue!==Et||Je!==5&&Je!==27&&Je!==6)&&(ue=null)):(K=null,ue=te),K!==ue&&(Je=_0,xe="onMouseLeave",ee="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Je=S0,xe="onPointerLeave",ee="onPointerEnter",X="pointer"),Et=K==null?He:rt(K),se=ue==null?He:rt(ue),He=new Je(xe,X+"leave",K,a,fe),He.target=Et,He.relatedTarget=se,xe=null,Fe(fe)===te&&(Je=new Je(ee,X+"enter",ue,a,fe),Je.target=se,Je.relatedTarget=Et,xe=Je),Et=xe,Je=K&&ue?N(K,ue,b1):null,K!==null&&mv(Me,He,K,Je,!1),ue!==null&&Et!==null&&mv(Me,Et,ue,Je,!0)))}e:{if(K=te?rt(te):window,ue=K.nodeName&&K.nodeName.toLowerCase(),ue==="select"||ue==="input"&&K.type==="file")var Ze=w0;else if(T0(K))if(R0)Ze=wM;else{Ze=TM;var Lt=EM}else ue=K.nodeName,!ue||ue.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?te&&Xf(te.elementType)&&(Ze=w0):Ze=AM;if(Ze&&(Ze=Ze(t,te))){A0(Me,Ze,a,fe);break e}Lt&&Lt(t,K,te)}switch(Lt=te?rt(te):window,t){case"focusin":(T0(Lt)||Lt.contentEditable==="true")&&(Or=Lt,sh=te,ol=null);break;case"focusout":ol=sh=Or=null;break;case"mousedown":rh=!0;break;case"contextmenu":case"mouseup":case"dragend":rh=!1,I0(Me,a,fe);break;case"selectionchange":if(CM)break;case"keydown":case"keyup":I0(Me,a,fe)}var it;if(eh)e:{switch(t){case"compositionstart":var ft="onCompositionStart";break e;case"compositionend":ft="onCompositionEnd";break e;case"compositionupdate":ft="onCompositionUpdate";break e}ft=void 0}else Lr?b0(t,a)&&(ft="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ft="onCompositionStart");ft&&(x0&&a.locale!=="ko"&&(Lr||ft!=="onCompositionStart"?ft==="onCompositionEnd"&&Lr&&(it=m0()):(us=fe,jf="value"in us?us.value:us.textContent,Lr=!0)),Lt=xc(te,ft),0<Lt.length&&(ft=new v0(ft,t,null,a,fe),Me.push({event:ft,listeners:Lt}),it?ft.data=it:(it=E0(a),it!==null&&(ft.data=it)))),(it=SM?xM(t,a):yM(t,a))&&(ft=xc(te,"onBeforeInput"),0<ft.length&&(Lt=new v0("onBeforeInput","beforeinput",null,a,fe),Me.push({event:Lt,listeners:ft}),Lt.data=it)),S1(Me,t,te,a,fe)}dv(Me,n)})}function Ul(t,n,a){return{instance:t,listener:n,currentTarget:a}}function xc(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=$o(t,a),c!=null&&o.unshift(Ul(t,c,f)),c=$o(t,n),c!=null&&o.push(Ul(t,c,f))),t.tag===3)return o;t=t.return}return[]}function b1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function mv(t,n,a,o,c){for(var f=n._reactName,v=[];a!==null&&a!==o;){var T=a,B=T.alternate,te=T.stateNode;if(T=T.tag,B!==null&&B===o)break;T!==5&&T!==26&&T!==27||te===null||(B=te,c?(te=$o(a,f),te!=null&&v.unshift(Ul(a,te,B))):c||(te=$o(a,f),te!=null&&v.push(Ul(a,te,B)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var E1=/\r\n?/g,T1=/\u0000|\uFFFD/g;function gv(t){return(typeof t=="string"?t:""+t).replace(E1,`
`).replace(T1,"")}function _v(t,n){return n=gv(n),gv(t)===n}function Kt(t,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Dr(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Dr(t,""+o);else return;break;case"className":Oi(t,"class",o);break;case"tabIndex":Oi(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Oi(t,a,o);break;case"style":h0(t,o,f);return;case"data":if(n!=="object"){Oi(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=pu(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Kt(t,n,"name",c.name,c,null),Kt(t,n,"formEncType",c.formEncType,c,null),Kt(t,n,"formMethod",c.formMethod,c,null),Kt(t,n,"formTarget",c.formTarget,c,null)):(Kt(t,n,"encType",c.encType,c,null),Kt(t,n,"method",c.method,c,null),Kt(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=pu(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=ra);return;case"onScroll":o!=null&&Dt("scroll",t);return;case"onScrollEnd":o!=null&&Dt("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=pu(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":Dt("beforetoggle",t),Dt("toggle",t),Si(t,"popover",o);break;case"xlinkActuate":xt(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":xt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":xt(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":xt(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":xt(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":xt(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":xt(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":xt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":xt(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Si(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Xy.get(a)||a,Si(t,a,o);else return}dt=!0}function Vd(t,n,a,o,c,f){switch(a){case"style":h0(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")Dr(t,o);else if(typeof o=="number"||typeof o=="bigint")Dr(t,""+o);else return;break;case"onScroll":o!=null&&Dt("scroll",t);return;case"onScrollEnd":o!=null&&Dt("scrollend",t);return;case"onClick":o!=null&&(t.onclick=ra);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Yt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Hn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,o,c);break e}dt=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):Si(t,a,o)}return}dt=!0}function Wn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Dt("error",t),Dt("load",t);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Kt(t,n,f,v,a,null)}}c&&Kt(t,n,"srcSet",a.srcSet,a,null),o&&Kt(t,n,"src",a.src,a,null);return;case"input":Dt("invalid",t);var T=f=v=c=null,B=null,te=null;for(o in a)if(a.hasOwnProperty(o)){var fe=a[o];if(fe!=null)switch(o){case"name":c=fe;break;case"type":v=fe;break;case"checked":B=fe;break;case"defaultChecked":te=fe;break;case"value":f=fe;break;case"defaultValue":T=fe;break;case"children":case"dangerouslySetInnerHTML":if(fe!=null)throw Error(s(137,n));break;default:Kt(t,n,o,fe,a,null)}}l0(t,f,T,B,te,v,c,!1);return;case"select":Dt("invalid",t),o=v=f=null;for(c in a)if(a.hasOwnProperty(c)&&(T=a[c],T!=null))switch(c){case"value":f=T;break;case"defaultValue":v=T;break;case"multiple":o=T;default:Kt(t,n,c,T,a,null)}n=f,a=v,t.multiple=!!o,n!=null?Cr(t,!!o,n,!1):a!=null&&Cr(t,!!o,a,!0);return;case"textarea":Dt("invalid",t),f=c=o=null;for(v in a)if(a.hasOwnProperty(v)&&(T=a[v],T!=null))switch(v){case"value":o=T;break;case"defaultValue":c=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Kt(t,n,v,T,a,null)}c0(t,o,c,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(o=a[B],o!=null))switch(B){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Kt(t,n,B,o,a,null)}return;case"dialog":Dt("beforetoggle",t),Dt("toggle",t),Dt("cancel",t),Dt("close",t);break;case"iframe":case"object":Dt("load",t);break;case"video":case"audio":for(o=0;o<Nl.length;o++)Dt(Nl[o],t);break;case"image":Dt("error",t),Dt("load",t);break;case"details":Dt("toggle",t);break;case"embed":case"source":case"link":Dt("error",t),Dt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(te in a)if(a.hasOwnProperty(te)&&(o=a[te],o!=null))switch(te){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Kt(t,n,te,o,a,null)}return;default:if(Xf(n)){for(fe in a)a.hasOwnProperty(fe)&&(o=a[fe],o!==void 0&&Vd(t,n,fe,o,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(o=a[T],o!=null&&Kt(t,n,T,o,a,null))}var A1={};function w1(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,v=null,T=null,B=null,te=null,fe=null;for(ue in a){var Me=a[ue];if(a.hasOwnProperty(ue)&&Me!=null)switch(ue){case"checked":break;case"value":break;case"defaultValue":B=Me;default:o.hasOwnProperty(ue)||Kt(t,n,ue,null,o,Me)}}for(var K in o){var ue=o[K];if(Me=a[K],o.hasOwnProperty(K)&&(ue!=null||Me!=null))switch(K){case"type":ue!==Me&&(dt=!0),f=ue;break;case"name":ue!==Me&&(dt=!0),c=ue;break;case"checked":ue!==Me&&(dt=!0),te=ue;break;case"defaultChecked":ue!==Me&&(dt=!0),fe=ue;break;case"value":ue!==Me&&(dt=!0),v=ue;break;case"defaultValue":ue!==Me&&(dt=!0),T=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(s(137,n));break;default:ue!==Me&&Kt(t,n,K,ue,o,Me)}}Vf(t,v,T,B,te,fe,f,c);return;case"select":ue=v=T=K=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":ue=B;default:o.hasOwnProperty(f)||Kt(t,n,f,null,o,B)}for(c in o)if(f=o[c],B=a[c],o.hasOwnProperty(c)&&(f!=null||B!=null))switch(c){case"value":f!==B&&(dt=!0),K=f;break;case"defaultValue":f!==B&&(dt=!0),T=f;break;case"multiple":f!==B&&(dt=!0),v=f;default:f!==B&&Kt(t,n,c,f,o,B)}n=T,a=v,o=ue,K!=null?Cr(t,!!a,K,!1):!!o!=!!a&&(n!=null?Cr(t,!!a,n,!0):Cr(t,!!a,a?[]:"",!1));return;case"textarea":ue=K=null;for(T in a)if(c=a[T],a.hasOwnProperty(T)&&c!=null&&!o.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Kt(t,n,T,null,o,c)}for(v in o)if(c=o[v],f=a[v],o.hasOwnProperty(v)&&(c!=null||f!=null))switch(v){case"value":c!==f&&(dt=!0),K=c;break;case"defaultValue":c!==f&&(dt=!0),ue=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Kt(t,n,v,c,o,f)}u0(t,K,ue);return;case"option":for(var He in a)if(K=a[He],a.hasOwnProperty(He)&&K!=null&&!o.hasOwnProperty(He))switch(He){case"selected":t.selected=!1;break;default:Kt(t,n,He,null,o,K)}for(B in o)if(K=o[B],ue=a[B],o.hasOwnProperty(B)&&K!==ue&&(K!=null||ue!=null))switch(B){case"selected":K!==ue&&(dt=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:Kt(t,n,B,K,o,ue)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Je in a)K=a[Je],a.hasOwnProperty(Je)&&K!=null&&!o.hasOwnProperty(Je)&&Kt(t,n,Je,null,o,K);for(te in o)if(K=o[te],ue=a[te],o.hasOwnProperty(te)&&K!==ue&&(K!=null||ue!=null))switch(te){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:Kt(t,n,te,K,o,ue)}return;default:if(Xf(n)){for(var Et in a)K=a[Et],a.hasOwnProperty(Et)&&K!==void 0&&!o.hasOwnProperty(Et)&&Vd(t,n,Et,void 0,o,K);for(fe in o)K=o[fe],ue=a[fe],!o.hasOwnProperty(fe)||K===ue||K===void 0&&ue===void 0||Vd(t,n,fe,K,o,ue);return}}for(var ee in a)K=a[ee],a.hasOwnProperty(ee)&&K!=null&&!o.hasOwnProperty(ee)&&Kt(t,n,ee,null,o,K);for(Me in o)K=o[Me],ue=a[Me],!o.hasOwnProperty(Me)||K===ue||K==null&&ue==null||Kt(t,n,Me,K,o,ue)}function vv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function R1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,v=c.initiatorType,T=c.duration;if(f&&T&&vv(v)){for(v=0,T=c.responseEnd,o+=1;o<a.length;o++){var B=a[o],te=B.startTime;if(te>T)break;var fe=B.transferSize,Me=B.initiatorType;fe&&vv(Me)&&(B=B.responseEnd,v+=fe*(B<T?1:(T-te)/(B-te)))}if(--o,n+=8*(f+v)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var kd=null,Xd=null;function Ll(t){return t.nodeType===9?t:t.ownerDocument}function Sv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function yv(t,n,a,o){return a=Ll(a).createElement(t),a[Cn]=o,a[Hn]=n,Wn(a,t,n),Ge(a),a}function Wd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var qd=null;function C1(){var t=window.event;return t&&t.type==="popstate"?t===qd?!1:(qd=t,!0):(qd=null,!1)}var Yd=typeof setTimeout=="function"?setTimeout:void 0,D1=typeof clearTimeout=="function"?clearTimeout:void 0,Mv=typeof Promise=="function"?Promise:void 0,bv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Yd,N1=typeof queueMicrotask=="function"?queueMicrotask:typeof Mv<"u"?function(t){return Mv.resolve(null).then(t).catch(U1)}:Yd;function U1(t){setTimeout(function(){throw t})}function Cs(t){return t==="head"}function Ev(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),po(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")tp(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,tp(a);for(var f=a.firstChild;f;){var v=f.nextSibling,T=f.nodeName;f[Ne]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&tp(t.ownerDocument.body);a=c}while(a);po(n)}function Tv(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Av(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function wv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function L1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Zd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return L1(n,a,t)}function O1(t){return t.documentElement.clientHeight}function P1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function I1(t,n,a,o,c,f,v,T,B){var te=n.nodeType===9?n:n.ownerDocument;try{var fe=te.startViewTransition({update:function(){var K=te.defaultView,ue=K.navigation&&K.navigation.transition,He=te.fonts.status;o();var Je=[];if(He==="loaded"&&(O1(te),te.fonts.status==="loading"&&Je.push(te.fonts.ready)),He=Je.length,t!==null)for(var Et=t.suspenseyImages,ee=0,X=0;X<Et.length;X++){var se=Et[X];if(!se.complete){var xe=se.getBoundingClientRect();if(0<xe.bottom&&0<xe.right&&xe.top<K.innerHeight&&xe.left<K.innerWidth){if(ee+=Zv(se),ee>bc){Je.length=He;break}se=new Promise(P1.bind(se)),Je.push(se)}}}if(0<Je.length)return K=Promise.race([Promise.all(Je),new Promise(function(Ze){return setTimeout(Ze,500)})]).then(c,c),(ue?Promise.allSettled([ue.finished,K]):K).then(f,f);if(c(),ue)return ue.finished.then(f,f);f()},types:a});te.__reactViewTransition=fe;var Me=[];return fe.ready.then(function(){for(var K=te.documentElement.getAnimations({subtree:!0}),ue=0;ue<K.length;ue++){var He=K[ue],Je=He.effect,Et=Je.pseudoElement;if(Et!=null&&Et.startsWith("::view-transition")){Me.push(He),He=Je.getKeyframes();for(var ee=Et=void 0,X=!0,se=0;se<He.length;se++){var xe=He[se],Ze=xe.width;if(Et===void 0)Et=Ze;else if(Et!==Ze){X=!1;break}if(Ze=xe.height,ee===void 0)ee=Ze;else if(ee!==Ze){X=!1;break}delete xe.width,delete xe.height,xe.transform==="none"&&delete xe.transform}X&&Et!==void 0&&ee!==void 0&&(Je.setKeyframes(He),X=getComputedStyle(Je.target,Je.pseudoElement),X.width!==Et||X.height!==ee)&&(X=He[0],X.width=Et,X.height=ee,X=He[He.length-1],X.width=Et,X.height=ee,Je.setKeyframes(He))}}v()},function(K){te.__reactViewTransition===fe&&(te.__reactViewTransition=null);try{if(typeof K=="object"&&K!==null)switch(K.name){case"InvalidStateError":(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null)}K!==null&&B(K)}finally{o(),c(),v()}}),fe.finished.finally(function(){for(var K=0;K<Me.length;K++)Me[K].cancel();te.__reactViewTransition===fe&&(te.__reactViewTransition=null),T()}),fe}catch{return o(),c(),v(),null}}function hr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}hr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:x({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},hr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(a[c])}return o},hr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Rv(t){return{name:t,group:new hr("group",t),imagePair:new hr("image-pair",t),old:new hr("old",t),new:new hr("new",t)}}function wi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}wi.prototype.addEventListener=function(t,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Dv(f,t,n,a)===-1){var v=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(B){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),o!==null&&(c=v.removeEventListener.bind(v,t,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=oo(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:c}),g(this._fragmentFiber.child,!1,z1,t,T,o)}this._eventListeners=f}};function z1(t,n,a,o){return y(t).addEventListener(n,a,o),!1}wi.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=Dv(o,t,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=oo(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,B1,t,a,c),o.splice(n,1),f!==null&&f()}};function B1(t,n,a,o){return y(t).removeEventListener(n,a,o),!1}function oo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Cv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Dv(t,n,a,o){if(t.length===0)return-1;o=Cv(o);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Cv(f.optionsOrUseCapture)===o)return c}return-1}wi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,oo(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,oo(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},wi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Nv,t,void 0,void 0)};function Nv(t,n){return t.tag===6?!1:(t=y(t),K1(t,n))}wi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,jd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Nv(n[a],t);a--);};function jd(t,n){return n.push(t),!1}wi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=Ll(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,F1,t,void 0,void 0))};function F1(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}wi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,H1,t,void 0,void 0)};function H1(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}wi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,G1,t,void 0,void 0);for(var a=n=0;a<$i.length;a++){var o=$i[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):$i[n++]=o}$i.length=n}};function G1(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var $i=[],Kd=!1;function V1(t,n,a){$i.push({fragmentInstance:t,observer:n,instance:a}),Kd||(Kd=!0,Q1(function(){Kd=!1;var o=$i;$i=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}wi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,k1,t,void 0,void 0),t};function k1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}wi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},wi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,jd,a,void 0,void 0);var o=y(n);if(a.length===0){if(a=o,b(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),c=y(a[a.length-1]);var f=b(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),T=c.compareDocumentPosition(t),B=v&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=o&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&c===t||B||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||X1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function X1(t,n,a,o,c){var f=Fe(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break e}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;e:{for(f=n,n=S(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break e}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=N(a,f,I),n===null?n=!1:(g(n,!0,H,f,a),f=M,M=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=N(o,f,I),n===null?n=!1:(g(n,!0,O,f,o),f=M,U=M=null,n=f!==null)),n):!1}function Uv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}wi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,jd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||S(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=y(o),Uv(t,a);return}if(o=y(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=y(c),Uv(c,a)):y(c).scrollIntoView(t),o+=a?-1:1}};function W1(t,n){return t=y(t),Lv(t,n),!1}function Lv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ov(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.addEventListener(c.type,c.attachedListener,oo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,T=0;T<$i.length;T++){var B=$i[T];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&($i[v++]=B)}$i.length=v,f.observe(t)}),Lv(t,n))}function q1(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.removeEventListener(c.type,c.attachedListener,oo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?V1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Qd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qd(a),Oe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Y1(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Ne])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Vi(t.nextSibling),t===null)break}return null}function Z1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Vi(t.nextSibling),t===null))return null;return t}function Pv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Vi(t.nextSibling),t===null))return null;return t}function Jd(t){return t.data==="$?"||t.data==="$~"}function $d(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function j1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Vi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ep=null;function Iv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Vi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function zv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function K1(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function Q1(t){bv(function(){bv(function(n){return t(n)})})}function Bv(t,n,a){switch(n=Ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Fv(t,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&Kt(t,n,o,null,A1,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ra&&(t.onclick=null),Oe(t)}function tp(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Oe(t)}var ki=new Map,Hv=new Set;function Ol(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ga=me.d;me.d={f:J1,r:$1,D:eb,C:tb,L:nb,m:ib,X:sb,S:ab,M:rb};function J1(){var t=Ga.f(),n=pc();return t||n}function $1(t){var n=nt(t);n!==null&&n.tag===5&&n.type==="form"?Vg(n):Ga.r(t)}var lo=typeof document>"u"?null:document;function Gv(t,n,a){var o=lo;if(o&&typeof n=="string"&&n){var c=Pi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Hv.has(c)||(Hv.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Wn(n,"link",t),Ge(n),o.head.appendChild(n)))}}function eb(t){Ga.D(t),Gv("dns-prefetch",t,null)}function tb(t,n){Ga.C(t,n),Gv("preconnect",t,n)}function nb(t,n,a){Ga.L(t,n,a);var o=lo;if(o&&t&&n){var c='link[rel="preload"][as="'+Pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Pi(a.imageSizes)+'"]')):c+='[href="'+Pi(t)+'"]';var f=c;switch(n){case"style":f=uo(t);break;case"script":f=co(t)}if(!(ki.has(f)||(t=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),ki.set(f,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(Pl(f))||n==="script"&&o.querySelector(Il(f))))){var v=o.createElement("link");Wn(v,"link",t),n==="style"&&(v[Ye]=!0,v.onload=v.onerror=function(){Tt(v)}),Ge(v),o.head.appendChild(v)}}}function ib(t,n){Ga.m(t,n);var a=lo;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Pi(o)+'"][href="'+Pi(t)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=co(t)}if(!ki.has(f)&&(t=x({rel:"modulepreload",href:t},n),ki.set(f,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Il(f)))return}o=a.createElement("link"),Wn(o,"link",t),Ge(o),a.head.appendChild(o)}}}function ab(t,n,a){Ga.S(t,n,a);var o=lo;if(o&&t){var c=St(o).hoistableStyles,f=uo(t);n=n||"default";var v=c.get(f);if(!v){var T={loading:0,preload:null};if(v=o.querySelector(Pl(f)))T.loading=5;else{t=x({rel:"stylesheet",href:t,"data-precedence":n},a),(a=ki.get(f))&&np(t,a);var B=v=o.createElement("link");Ge(B),Wn(B,"link",t),B._p=new Promise(function(te,fe){B.onload=te,B.onerror=fe}),B.addEventListener("load",function(){T.loading|=1}),B.addEventListener("error",function(){T.loading|=2}),T.loading|=4,yc(v,n,o)}v={type:"stylesheet",instance:v,count:1,state:T},c.set(f,v)}}}function sb(t,n){Ga.X(t,n);var a=lo;if(a&&t){var o=St(a).hoistableScripts,c=co(t),f=o.get(c);f||(f=a.querySelector(Il(c)),f||(t=x({src:t,async:!0},n),(n=ki.get(c))&&ip(t,n),f=a.createElement("script"),Ge(f),Wn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function rb(t,n){Ga.M(t,n);var a=lo;if(a&&t){var o=St(a).hoistableScripts,c=co(t),f=o.get(c);f||(f=a.querySelector(Il(c)),f||(t=x({src:t,async:!0,type:"module"},n),(n=ki.get(c))&&ip(t,n),f=a.createElement("script"),Ge(f),Wn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Vv(t,n,a,o){var c=(c=Sn.current)?Ol(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=uo(a.href),n=St(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=uo(a.href);var f=St(c).hoistableStyles,v=f.get(t);if(v||(c=c.ownerDocument||c,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=c.querySelector(Pl(t)))?f._p||(v.instance=f,v.state.loading=5):(f=ki.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ki.set(t,f)),ob(c,t,f,v.state))),n&&o===null)throw Error(s(528,""));return v}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=co(a),n=St(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function uo(t){return'href="'+Pi(t)+'"'}function Pl(t){return'link[rel="stylesheet"]['+t+"]"}function kv(t){return x({},t,{"data-precedence":t.precedence,precedence:null})}function ob(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ye]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[Ye]=!0,n.onload=n.onerror=Tt.bind(null,n),Wn(n,"link",a),Ge(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function co(t){return'[src="'+Pi(t)+'"]'}function Il(t){return"script[async]"+t}function Xv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Pi(a.href)+'"]');if(o)return n.instance=o,Ge(o),o;var c=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),Ge(o),Wn(o,"style",c),yc(o,a.precedence,t),n.instance=o;case"stylesheet":c=uo(a.href);var f=t.querySelector(Pl(c));if(f)return n.state.loading|=4,n.instance=f,Ge(f),f;o=kv(a),(c=ki.get(c))&&np(o,c),f=(t.ownerDocument||t).createElement("link"),Ge(f);var v=f;return v._p=new Promise(function(T,B){v.onload=T,v.onerror=B}),Wn(f,"link",o),n.state.loading|=4,yc(f,a.precedence,t),n.instance=f;case"script":return f=co(a.src),(c=t.querySelector(Il(f)))?(n.instance=c,Ge(c),c):(o=a,(c=ki.get(f))&&(o=x({},a),ip(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ge(c),Wn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,yc(o,a.precedence,t));return n.instance}function yc(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,v=0;v<o.length;v++){var T=o[v];if(T.dataset.precedence===n)f=T;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function np(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ip(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Mc=null;function Wv(t,n,a){if(Mc===null){var o=new Map,c=Mc=new Map;c.set(a,o)}else c=Mc,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ne]||f[Cn]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var T=o.get(v);T?T.push(f):o.set(v,[f])}}return o}function ap(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function lb(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function qv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Yv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Zv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function jv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Zv(n),t.suspenseyImages.push(n)),t=fb.bind(t),n.decode().then(t,t))}function ub(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=uo(o.href),f=n.querySelector(Pl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=zl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ge(f);return}f=n.ownerDocument||n,o=kv(o),(c=ki.get(c))&&np(o,c),f=f.createElement("link"),Ge(f);var v=f;v._p=new Promise(function(T,B){v.onload=T,v.onerror=B}),Wn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=zl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var bc=0;function cb(t,n){return t.stylesheets&&t.count===0&&Tc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&Tc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&bc===0&&(bc=62500*R1());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Tc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>bc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function Kv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Tc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function zl(){this.count--,Kv(this)}function fb(){this.imgCount--,Kv(this)}var Ec=null;function Tc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ec=new Map,n.forEach(hb,t),Ec=null,zl.call(t))}function hb(t,n){if(!(n.state.loading&4)){var a=Ec.get(t);if(a)var o=a.get(null);else{a=new Map,Ec.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var v=c[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),o=v)}o&&a.set(null,o)}c=n.instance,v=c.getAttribute("data-precedence"),f=a.get(v)||o,f===o&&a.set(null,c),a.set(v,c),this.count++,o=zl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var fo={$$typeof:ie,Provider:null,Consumer:null,_currentValue:et,_currentValue2:et,_threadCount:0};function db(t,n,a,o,c,f,v,T,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ar(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ar(0),this.hiddenUpdates=Ar(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function Qv(t,n,a,o,c,f,v,T,B,te,fe,Me){return t=new db(t,n,a,v,B,te,fe,Me,T),n=1,f===!0&&(n|=24),f=ui(3,null,null,n),t.current=f,f.stateNode=t,n=Sh(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},bh(f),t}function Jv(t){return t?(t=zr,t):zr}function $v(t,n,a,o,c,f){c=Jv(c),o.context===null?o.context=c:o.pendingContext=c,o=_s(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=vs(t,o,n),a!==null&&(di(a,t,n),pl(a,t,n))}function eS(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function sp(t,n){eS(t,n),(t=t.alternate)&&eS(t,n)}function tS(t){if(t.tag===13||t.tag===31){var n=js(t,67108864);n!==null&&di(n,t,67108864),sp(t,67108864)}}function nS(t){if(t.tag===13||t.tag===31){var n=Ai();n=Qo(n);var a=js(t,n);a!==null&&di(a,t,n),sp(t,n)}}var ho=!0;function pb(t,n,a,o){var c=Ee.T;Ee.T=null;var f=me.p;try{me.p=2,rp(t,n,a,o)}finally{me.p=f,Ee.T=c}}function mb(t,n,a,o){var c=Ee.T;Ee.T=null;var f=me.p;try{me.p=8,rp(t,n,a,o)}finally{me.p=f,Ee.T=c}}function rp(t,n,a,o){if(ho){var c=op(o);if(c===null)Gd(t,n,o,Ac,a),aS(t,o);else if(_b(c,t,n,a,o))o.stopPropagation();else if(aS(t,o),n&4&&-1<gb.indexOf(t)){for(;c!==null;){var f=nt(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=qi(f.pendingLanes);if(v!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;v;){var B=1<<31-at(v);T.entanglements[1]|=B,v&=~B}ga(f),(kt&6)===0&&(fc=pe()+500,Dl(0))}}break;case 31:case 13:T=js(f,2),T!==null&&di(T,f,2),pc(),sp(f,2)}if(f=op(o),f===null&&Gd(t,n,o,Ac,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else Gd(t,n,o,null,a)}}function op(t){return t=qf(t),lp(t)}var Ac=null;function lp(t){if(Ac=null,t=Fe(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Ac=t,null}function iS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ve()){case Le:return 2;case je:return 8;case F:case ge:return 32;case we:return 268435456;default:return 32}default:return 32}}var up=!1,Ds=null,Ns=null,Us=null,Bl=new Map,Fl=new Map,Ls=[],gb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function aS(t,n){switch(t){case"focusin":case"focusout":Ds=null;break;case"dragenter":case"dragleave":Ns=null;break;case"mouseover":case"mouseout":Us=null;break;case"pointerover":case"pointerout":Bl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fl.delete(n.pointerId)}}function Hl(t,n,a,o,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=nt(n),n!==null&&tS(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function _b(t,n,a,o,c){switch(n){case"focusin":return Ds=Hl(Ds,t,n,a,o,c),!0;case"dragenter":return Ns=Hl(Ns,t,n,a,o,c),!0;case"mouseover":return Us=Hl(Us,t,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return Bl.set(f,Hl(Bl.get(f)||null,t,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,Fl.set(f,Hl(Fl.get(f)||null,t,n,a,o,c)),!0}return!1}function sS(t){var n=Fe(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,hu(t.priority,function(){nS(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,hu(t.priority,function(){nS(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function wc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=op(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Wf=o,a.target.dispatchEvent(o),Wf=null}else return n=nt(a),n!==null&&tS(n),t.blockedOn=a,!1;n.shift()}return!0}function rS(t,n,a){wc(t)&&a.delete(n)}function vb(){up=!1,Ds!==null&&wc(Ds)&&(Ds=null),Ns!==null&&wc(Ns)&&(Ns=null),Us!==null&&wc(Us)&&(Us=null),Bl.forEach(rS),Fl.forEach(rS)}function Rc(t,n){t.blockedOn===n&&(t.blockedOn=null,up||(up=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,vb)))}var Cc=null;function oS(t){Cc!==t&&(Cc=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Cc===t&&(Cc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(lp(o||a)===null)continue;break}var f=nt(a);f!==null&&(t.splice(n,3),n-=3,Xh(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function po(t){function n(B){return Rc(B,t)}Ds!==null&&Rc(Ds,t),Ns!==null&&Rc(Ns,t),Us!==null&&Rc(Us,t),Bl.forEach(n),Fl.forEach(n);for(var a=0;a<Ls.length;a++){var o=Ls[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Ls.length&&(a=Ls[0],a.blockedOn===null);)sS(a),a.blockedOn===null&&Ls.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],v=c[Hn]||null;if(typeof f=="function")v||oS(a);else if(v){var T=null;if(f&&f.hasAttribute("formAction")){if(c=f,v=f[Hn]||null)T=v.formAction;else if(lp(c)!==null)continue}else T=v.action;typeof T=="function"?a[o+1]=T:(a.splice(o,3),o-=3),oS(a)}}}function lS(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return c=v})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function cp(t){this._internalRoot=t}Dc.prototype.render=cp.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Ai();$v(a,o,t,n,null,null)},Dc.prototype.unmount=cp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;$v(t.current,2,null,t,null,null),pc(),n[w]=null}};function Dc(t){this._internalRoot=t}Dc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Jo();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ls.length&&n!==0&&n<Ls[a].priority;a++);Ls.splice(a,0,t),a===0&&sS(t)}};var uS=e.version;if(uS!=="19.3.1")throw Error(s(527,uS,"19.3.1"));me.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var Sb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ee,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nc.isDisabled&&Nc.supportsFiber)try{ze=Nc.inject(Sb),$e=Nc}catch{}}return Vl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",c=Jg,f=$g,v=e_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Qv(t,1,!1,null,null,a,o,null,c,f,v,lS),t[w]=n.current,Hd(t),new cp(n)},Vl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,c="",f=Jg,v=$g,T=e_,B=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=Qv(t,1,!0,n,a??null,o,c,B,f,v,T,lS),n.context=Jv(null),a=n.current,o=Ai(),o=Qo(o),c=_s(o),c.callback=null,vs(a,c,o),a=o,n.current.lanes=a,os(n,a),ga(n),t[w]=n.current,Hd(t),new Dc(n)},Vl.version="19.3.1",Vl}var SS;function Nb(){if(SS)return dp.exports;SS=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),dp.exports=Db(),dp.exports}var Ub=Nb();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fm="188",Lb=0,xS=1,Ob=2,gf=1,Vx=2,Ql=3,is=0,vi=1,ri=2,Oo=0,$l=1,Ef=2,yS=3,MS=4,Pb=5,Uo=100,Ib=101,zb=102,Bb=103,Fb=104,Hb=200,Gb=201,Vb=202,kb=203,kx=204,Xx=205,Xb=206,Wb=207,qb=208,Yb=209,Zb=210,jb=211,Kb=212,Qb=213,Jb=214,Zp=0,jp=1,Kp=2,au=3,Qp=4,Jp=5,$p=6,em=7,Wx=0,$b=1,eE=2,es=0,qx=1,Yx=2,Zx=3,Hm=4,jx=5,Kx=6,Qx=7,Jx=300,Gs=301,Sr=302,_f=303,vf=304,su=1e3,Ja=1001,tm=1002,Mn=1003,_p=1004,bS=1005,_i=1006,tE=1007,zo=1008,Ni=1009,$x=1010,ey=1011,ru=1012,Gm=1013,Ta=1014,aa=1015,Aa=1016,Vm=1017,km=1018,Bo=1020,ty=35902,ny=35899,iy=1021,ay=1022,Ma=1023,as=1026,ja=1027,sy=1028,Xm=1029,xr=1030,Wm=1031,qm=1033,Sf=33776,xf=33777,yf=33778,Mf=33779,nm=35840,im=35841,am=35842,sm=35843,rm=36196,om=37492,lm=37496,um=37488,cm=37489,Tf=37490,fm=37491,hm=37808,dm=37809,pm=37810,mm=37811,gm=37812,_m=37813,vm=37814,Sm=37815,xm=37816,ym=37817,Mm=37818,bm=37819,Em=37820,Tm=37821,Am=36492,wm=36494,Rm=36495,Cm=36283,Dm=36284,Af=36285,Nm=36286,nE=3200,Um=0,iE=1,Ka="",mi="srgb",wf="srgb-linear",Rf="linear",Qt="srgb",vp=7680,aE=519,sE=512,rE=513,oE=514,ry=515,lE=516,uE=517,oy=518,ly=519,uy=35044,ES="300 es",sa=2e3,ou=2001;function cE(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Cf(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function fE(){const r=Cf("canvas");return r.style.display="block",r}const TS={};function Df(...r){const e="THREE."+r.shift();console.log(e,...r)}function cy(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function pt(...r){r=cy(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...r)}}function Gt(...r){r=cy(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...r)}}function $a(...r){const e=r.join(" ");e in TS||(TS[e]=!0,pt(...r))}function hE(r,e,i){return new Promise(function(s,l){function u(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const dE={[Zp]:Zp,[Kp]:$p,[Qp]:Qp,[au]:Jp,[jp]:jp,[$p]:Kp,[em]:em,[Jp]:au};class Mr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let AS=1234567;const eu=Math.PI/180,lu=180/Math.PI;function Xs(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Kn[r&255]+Kn[r>>8&255]+Kn[r>>16&255]+Kn[r>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[i&63|128]+Kn[i>>8&255]+"-"+Kn[i>>16&255]+Kn[i>>24&255]+Kn[s&255]+Kn[s>>8&255]+Kn[s>>16&255]+Kn[s>>24&255]).toLowerCase()}function Nt(r,e,i){return Math.max(e,Math.min(i,r))}function Ym(r,e){return(r%e+e)%e}function pE(r,e,i,s,l){return s+(r-e)*(l-s)/(i-e)}function mE(r,e,i){return r!==e?(i-r)/(e-r):0}function tu(r,e,i){return(1-i)*r+i*e}function gE(r,e,i,s){return tu(r,e,1-Math.exp(-i*s))}function _E(r,e=1){return e-Math.abs(Ym(r,e*2)-e)}function vE(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*(3-2*r))}function SE(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*r*(r*(r*6-15)+10))}function xE(r,e){return r+Math.floor(Math.random()*(e-r+1))}function yE(r,e){return r+Math.random()*(e-r)}function ME(r){return r*(.5-Math.random())}function bE(r){r!==void 0&&(AS=r);let e=AS+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function EE(r){return r*eu}function TE(r){return r*lu}function AE(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function wE(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Nf(r){return Math.pow(2,Math.floor(Math.log2(r)))}function RE(r,e,i,s,l){const u=Math.cos,h=Math.sin,d=u(i/2),p=h(i/2),m=u((e+s)/2),_=h((e+s)/2),g=u((e-s)/2),S=h((e-s)/2),b=u((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":r.set(d*_,p*g,p*S,d*m);break;case"YZY":r.set(p*S,d*_,p*g,d*m);break;case"ZXZ":r.set(p*g,p*S,d*_,d*m);break;case"XZX":r.set(d*_,p*E,p*b,d*m);break;case"YXY":r.set(p*b,d*_,p*E,d*m);break;case"ZYZ":r.set(p*E,p*b,d*_,d*m);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Bf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zm(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const i=Bf(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/i,-1)}function jm(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const i=Bf(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*i)}const fy={DEG2RAD:eu,RAD2DEG:lu,generateUUID:Xs,clamp:Nt,euclideanModulo:Ym,mapLinear:pE,inverseLerp:mE,lerp:tu,damp:gE,pingpong:_E,smoothstep:vE,smootherstep:SE,randInt:xE,randFloat:yE,randFloatSpread:ME,seededRandom:bE,degToRad:EE,radToDeg:TE,isPowerOfTwo:AE,ceilPowerOfTwo:wE,floorPowerOfTwo:Nf,setQuaternionFromProperEuler:RE,normalize:jm,denormalize:Zm},a0=class a0{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Nt(this.x,e.x,i.x),this.y=Nt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Nt(this.x,e,i),this.y=Nt(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Nt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Nt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};a0.prototype.isVector2=!0;let mt=a0;class Wo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let p=s[l+0],m=s[l+1],_=s[l+2],g=s[l+3],S=u[h+0],b=u[h+1],E=u[h+2],D=u[h+3];if(g!==D||p!==S||m!==b||_!==E){let y=p*S+m*b+_*E+g*D;y<0&&(S=-S,b=-b,E=-E,D=-D,y=-y);let M=1-d;if(y<.9995){const U=Math.acos(y),H=Math.sin(U);M=Math.sin(M*U)/H,d=Math.sin(d*U)/H,p=p*M+S*d,m=m*M+b*d,_=_*M+E*d,g=g*M+D*d}else{p=p*M+S*d,m=m*M+b*d,_=_*M+E*d,g=g*M+D*d;const U=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=U,m*=U,_*=U,g*=U}}e[i]=p,e[i+1]=m,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],p=s[l+1],m=s[l+2],_=s[l+3],g=u[h],S=u[h+1],b=u[h+2],E=u[h+3];return e[i]=d*E+_*g+p*b-m*S,e[i+1]=p*E+_*S+m*g-d*b,e[i+2]=m*E+_*b+d*S-p*g,e[i+3]=_*E-d*g-p*S-m*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(l/2),g=d(u/2),S=p(s/2),b=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=S*_*g+m*b*E,this._y=m*b*g-S*_*E,this._z=m*_*E+S*b*g,this._w=m*_*g-S*b*E;break;case"YXZ":this._x=S*_*g+m*b*E,this._y=m*b*g-S*_*E,this._z=m*_*E-S*b*g,this._w=m*_*g+S*b*E;break;case"ZXY":this._x=S*_*g-m*b*E,this._y=m*b*g+S*_*E,this._z=m*_*E+S*b*g,this._w=m*_*g-S*b*E;break;case"ZYX":this._x=S*_*g-m*b*E,this._y=m*b*g+S*_*E,this._z=m*_*E-S*b*g,this._w=m*_*g+S*b*E;break;case"YZX":this._x=S*_*g+m*b*E,this._y=m*b*g+S*_*E,this._z=m*_*E-S*b*g,this._w=m*_*g-S*b*E;break;case"XZY":this._x=S*_*g-m*b*E,this._y=m*b*g-S*_*E,this._z=m*_*E+S*b*g,this._w=m*_*g+S*b*E;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],S=s+d+g;if(S>0){const b=.5/Math.sqrt(S+1);this._w=.25/b,this._x=(_-p)*b,this._y=(u-m)*b,this._z=(h-l)*b}else if(s>d&&s>g){const b=2*Math.sqrt(1+s-d-g);this._w=(_-p)/b,this._x=.25*b,this._y=(l+h)/b,this._z=(u+m)/b}else if(d>g){const b=2*Math.sqrt(1+d-s-g);this._w=(u-m)/b,this._x=(l+h)/b,this._y=.25*b,this._z=(p+_)/b}else{const b=2*Math.sqrt(1+g-s-d);this._w=(h-l)/b,this._x=(u+m)/b,this._y=(p+_)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+h*d+l*m-u*p,this._y=l*_+h*p+u*d-s*m,this._z=u*_+h*m+s*p-l*d,this._w=h*_-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,u=e._z,h=e._w,d=this.dot(e);d<0&&(s=-s,l=-l,u=-u,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);p=Math.sin(p*m)/_,i=Math.sin(i*m)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const s0=class s0{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(wS.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(wS.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*s),_=2*(d*i-u*l),g=2*(u*s-h*i);return this.x=i+p*m+h*g-d*_,this.y=s+p*_+d*m-u*g,this.z=l+p*g+u*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Nt(this.x,e.x,i.x),this.y=Nt(this.y,e.y,i.y),this.z=Nt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Nt(this.x,e,i),this.y=Nt(this.y,e,i),this.z=Nt(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Nt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Sp.copy(this).projectOnVector(e),this.sub(Sp)}reflect(e){return this.sub(Sp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Nt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};s0.prototype.isVector3=!0;let j=s0;const Sp=new j,wS=new Wo,r0=class r0{constructor(e,i,s,l,u,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m)}set(e,i,s,l,u,h,d,p,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],_=s[4],g=s[7],S=s[2],b=s[5],E=s[8],D=l[0],y=l[3],M=l[6],U=l[1],H=l[4],O=l[7],I=l[2],N=l[5],x=l[8];return u[0]=h*D+d*U+p*I,u[3]=h*y+d*H+p*N,u[6]=h*M+d*O+p*x,u[1]=m*D+_*U+g*I,u[4]=m*y+_*H+g*N,u[7]=m*M+_*O+g*x,u[2]=S*D+b*U+E*I,u[5]=S*y+b*H+E*N,u[8]=S*M+b*O+E*x,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-s*u*_+s*d*p+l*u*m-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=_*h-d*m,S=d*p-_*u,b=m*u-h*p,E=i*g+s*S+l*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/E;return e[0]=g*D,e[1]=(l*m-_*s)*D,e[2]=(d*s-l*h)*D,e[3]=S*D,e[4]=(_*i-l*p)*D,e[5]=(l*u-d*i)*D,e[6]=b*D,e[7]=(s*p-m*i)*D,e[8]=(h*i-s*u)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return $a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xp.makeScale(e,i)),this}rotate(e){return $a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xp.makeRotation(-e)),this}translate(e,i){return $a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};r0.prototype.isMatrix3=!0;let _t=r0;const xp=new _t,RS=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),CS=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function CE(){const r={enabled:!0,workingColorSpace:wf,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Qt&&(l.r=ts(l.r),l.g=ts(l.g),l.b=ts(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Qt&&(l.r=Po(l.r),l.g=Po(l.g),l.b=Po(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ka?Rf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[wf]:{primaries:e,whitePoint:s,transfer:Rf,toXYZ:RS,fromXYZ:CS,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:e,whitePoint:s,transfer:Qt,toXYZ:RS,fromXYZ:CS,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),r}const Pt=CE();function ts(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Po(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let mo;class DE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{mo===void 0&&(mo=Cf("canvas")),mo.width=e.width,mo.height=e.height;const l=mo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=mo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Cf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=ts(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ts(i[s]/255)*255):i[s]=ts(i[s]);return{data:i,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let NE=0;class Km{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:NE++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(yp(l[h].image)):u.push(yp(l[h]))}else u=yp(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function yp(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?DE.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}let UE=0;const Mp=new j;class Jn extends Mr{constructor(e=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,s=Ja,l=Ja,u=_i,h=zo,d=Ma,p=Ni,m=Jn.DEFAULT_ANISOTROPY,_=Ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=Xs(),this.name="",this.source=new Km(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mp).x}get height(){return this.source.getSize(Mp).y}get depth(){return this.source.getSize(Mp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){pt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){pt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case su:e.x=e.x-Math.floor(e.x);break;case Ja:e.x=e.x<0?0:1;break;case tm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case su:e.y=e.y-Math.floor(e.y);break;case Ja:e.y=e.y<0?0:1;break;case tm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Jx;Jn.DEFAULT_ANISOTROPY=1;const o0=class o0{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const i=Nt(e.w,-1,1);this.w=2*Math.acos(i);const s=Math.sqrt(1-i*i);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/s,this.y=e.y/s,this.z=e.z/s),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,m=p[0],_=p[4],g=p[8],S=p[1],b=p[5],E=p[9],D=p[2],y=p[6],M=p[10];if(Math.abs(_-S)<.01&&Math.abs(g-D)<.01&&Math.abs(E-y)<.01){if(Math.abs(_+S)<.1&&Math.abs(g+D)<.1&&Math.abs(E+y)<.1&&Math.abs(m+b+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const H=(m+1)/2,O=(b+1)/2,I=(M+1)/2,N=(_+S)/4,x=(g+D)/4,C=(E+y)/4;return H>O&&H>I?H<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(H),l=N/s,u=x/s):O>I?O<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(O),s=N/l,u=C/l):I<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(I),s=x/u,l=C/u),this.set(s,l,u,i),this}let U=Math.sqrt((y-E)*(y-E)+(g-D)*(g-D)+(S-_)*(S-_));return Math.abs(U)<.001&&(U=1),this.x=(y-E)/U,this.y=(g-D)/U,this.z=(S-_)/U,this.w=Math.acos((m+b+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Nt(this.x,e.x,i.x),this.y=Nt(this.y,e.y,i.y),this.z=Nt(this.z,e.z,i.z),this.w=Nt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Nt(this.x,e,i),this.y=Nt(this.y,e,i),this.z=Nt(this.z,e,i),this.w=Nt(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Nt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};o0.prototype.isVector4=!0;let hn=o0;class LE extends Mr{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new hn(0,0,e,i),this.scissorTest=!1,this.viewport=new hn(0,0,e,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new Jn({width:e,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,h=this.textures.length;u<h;u++){const d=this.textures[u],p=d.images?d.images[0]:d.image;p.width=e,p.height=i,p.depth=s,d.isData3DTexture!==!0&&(d.isArrayTexture=p.depth>1)}const l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=e,l.image.height=i,l.image.depth=s),this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Km(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ea extends LE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class hy extends Jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ja,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class OE extends Jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ja,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const zf=class zf{constructor(e,i,s,l,u,h,d,p,m,_,g,S,b,E,D,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m,_,g,S,b,E,D,y)}set(e,i,s,l,u,h,d,p,m,_,g,S,b,E,D,y){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=u,M[5]=h,M[9]=d,M[13]=p,M[2]=m,M[6]=_,M[10]=g,M[14]=S,M[3]=b,M[7]=E,M[11]=D,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/go.setFromMatrixColumn(e,0).length(),u=1/go.setFromMatrixColumn(e,1).length(),h=1/go.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(u),g=Math.sin(u);if(e.order==="XYZ"){const S=h*_,b=h*g,E=d*_,D=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=b+E*m,i[5]=S-D*m,i[9]=-d*p,i[2]=D-S*m,i[6]=E+b*m,i[10]=h*p}else if(e.order==="YXZ"){const S=p*_,b=p*g,E=m*_,D=m*g;i[0]=S+D*d,i[4]=E*d-b,i[8]=h*m,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=b*d-E,i[6]=D+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*_,b=p*g,E=m*_,D=m*g;i[0]=S-D*d,i[4]=-h*g,i[8]=E+b*d,i[1]=b+E*d,i[5]=h*_,i[9]=D-S*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*_,b=h*g,E=d*_,D=d*g;i[0]=p*_,i[4]=E*m-b,i[8]=S*m+D,i[1]=p*g,i[5]=D*m+S,i[9]=b*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,b=h*m,E=d*p,D=d*m;i[0]=p*_,i[4]=D-S*g,i[8]=E*g+b,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=b*g+E,i[10]=S-D*g}else if(e.order==="XZY"){const S=h*p,b=h*m,E=d*p,D=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=S*g+D,i[5]=h*_,i[9]=b*g-E,i[2]=E*g-b,i[6]=d*_,i[10]=D*g+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(PE,e,IE)}lookAt(e,i,s){const l=this.elements;return Ri.subVectors(e,i),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ps.crossVectors(s,Ri),Ps.lengthSq()===0&&(Math.abs(s.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ps.crossVectors(s,Ri)),Ps.normalize(),Uc.crossVectors(Ri,Ps),l[0]=Ps.x,l[4]=Uc.x,l[8]=Ri.x,l[1]=Ps.y,l[5]=Uc.y,l[9]=Ri.y,l[2]=Ps.z,l[6]=Uc.z,l[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],_=s[1],g=s[5],S=s[9],b=s[13],E=s[2],D=s[6],y=s[10],M=s[14],U=s[3],H=s[7],O=s[11],I=s[15],N=l[0],x=l[4],C=l[8],q=l[12],z=l[1],V=l[5],$=l[9],k=l[13],le=l[2],ie=l[6],Y=l[10],G=l[14],Q=l[3],ne=l[7],he=l[11],De=l[15];return u[0]=h*N+d*z+p*le+m*Q,u[4]=h*x+d*V+p*ie+m*ne,u[8]=h*C+d*$+p*Y+m*he,u[12]=h*q+d*k+p*G+m*De,u[1]=_*N+g*z+S*le+b*Q,u[5]=_*x+g*V+S*ie+b*ne,u[9]=_*C+g*$+S*Y+b*he,u[13]=_*q+g*k+S*G+b*De,u[2]=E*N+D*z+y*le+M*Q,u[6]=E*x+D*V+y*ie+M*ne,u[10]=E*C+D*$+y*Y+M*he,u[14]=E*q+D*k+y*G+M*De,u[3]=U*N+H*z+O*le+I*Q,u[7]=U*x+H*V+O*ie+I*ne,u[11]=U*C+H*$+O*Y+I*he,u[15]=U*q+H*k+O*G+I*De,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],m=e[13],_=e[2],g=e[6],S=e[10],b=e[14],E=e[3],D=e[7],y=e[11],M=e[15],U=p*b-m*S,H=d*b-m*g,O=d*S-p*g,I=h*b-m*_,N=h*S-p*_,x=h*g-d*_;return i*(D*U-y*H+M*O)-s*(E*U-y*I+M*N)+l*(E*H-D*I+M*x)-u*(E*O-D*N+y*x)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[1],h=e[5],d=e[9],p=e[2],m=e[6],_=e[10];return i*(h*_-d*m)-s*(u*_-d*p)+l*(u*m-h*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=e[9],S=e[10],b=e[11],E=e[12],D=e[13],y=e[14],M=e[15],U=i*d-s*h,H=i*p-l*h,O=i*m-u*h,I=s*p-l*d,N=s*m-u*d,x=l*m-u*p,C=_*D-g*E,q=_*y-S*E,z=_*M-b*E,V=g*y-S*D,$=g*M-b*D,k=S*M-b*y,le=U*k-H*$+O*V+I*z-N*q+x*C;if(le===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ie=1/le;return e[0]=(d*k-p*$+m*V)*ie,e[1]=(l*$-s*k-u*V)*ie,e[2]=(D*x-y*N+M*I)*ie,e[3]=(S*N-g*x-b*I)*ie,e[4]=(p*z-h*k-m*q)*ie,e[5]=(i*k-l*z+u*q)*ie,e[6]=(y*O-E*x-M*H)*ie,e[7]=(_*x-S*O+b*H)*ie,e[8]=(h*$-d*z+m*C)*ie,e[9]=(s*z-i*$-u*C)*ie,e[10]=(E*N-D*O+M*U)*ie,e[11]=(g*O-_*N-b*U)*ie,e[12]=(d*q-h*V-p*C)*ie,e[13]=(i*V-s*q+l*C)*ie,e[14]=(D*H-E*I-y*U)*ie,e[15]=(_*I-g*H+S*U)*ie,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,p=e.z,m=u*h,_=u*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+s,_*p-l*h,0,m*p-l*d,_*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,_=h+h,g=d+d,S=u*m,b=u*_,E=u*g,D=h*_,y=h*g,M=d*g,U=p*m,H=p*_,O=p*g,I=s.x,N=s.y,x=s.z;return l[0]=(1-(D+M))*I,l[1]=(b+O)*I,l[2]=(E-H)*I,l[3]=0,l[4]=(b-O)*N,l[5]=(1-(S+M))*N,l[6]=(y+U)*N,l[7]=0,l[8]=(E+H)*x,l[9]=(y-U)*x,l[10]=(1-(S+D))*x,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let h=go.set(l[0],l[1],l[2]).length();const d=go.set(l[4],l[5],l[6]).length(),p=go.set(l[8],l[9],l[10]).length();u<0&&(h=-h),ea.copy(this);const m=1/h,_=1/d,g=1/p;return ea.elements[0]*=m,ea.elements[1]*=m,ea.elements[2]*=m,ea.elements[4]*=_,ea.elements[5]*=_,ea.elements[6]*=_,ea.elements[8]*=g,ea.elements[9]*=g,ea.elements[10]*=g,i.setFromRotationMatrix(ea),s.x=h,s.y=d,s.z=p,this}makePerspective(e,i,s,l,u,h,d=sa,p=!1){const m=this.elements,_=2*u/(i-e),g=2*u/(s-l),S=(i+e)/(i-e),b=(s+l)/(s-l);let E,D;if(p)E=u/(h-u),D=h*u/(h-u);else if(d===sa)E=-(h+u)/(h-u),D=-2*h*u/(h-u);else if(d===ou)E=-h/(h-u),D=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=g,m[9]=b,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=D,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=sa,p=!1){const m=this.elements,_=2/(i-e),g=2/(s-l),S=-(i+e)/(i-e),b=-(s+l)/(s-l);let E,D;if(p)E=1/(h-u),D=h/(h-u);else if(d===sa)E=-2/(h-u),D=-(h+u)/(h-u);else if(d===ou)E=-1/(h-u),D=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=g,m[9]=0,m[13]=b,m[2]=0,m[6]=0,m[10]=E,m[14]=D,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};zf.prototype.isMatrix4=!0;let un=zf;const go=new j,ea=new un,PE=new j(0,0,0),IE=new j(1,1,1),Ps=new j,Uc=new j,Ri=new j,DS=new un,NS=new Wo;class Vs{constructor(e=0,i=0,s=0,l=Vs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],g=l[2],S=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,b),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-g,b),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Nt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(S,b),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Nt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,b),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return DS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(DS,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return NS.setFromEuler(this),this.setFromQuaternion(NS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vs.DEFAULT_ORDER="XYZ";class Qm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zE=0;const US=new j,_o=new Wo,Va=new un,Lc=new j,kl=new j,BE=new j,FE=new Wo,LS=new j(1,0,0),OS=new j(0,1,0),PS=new j(0,0,1),IS={type:"added"},HE={type:"removed"},vo={type:"childadded",child:null},bp={type:"childremoved",child:null};let Ep=!0,Tp=!0;class oi extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new j,i=new Vs,s=new Wo,l=new j(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new un},normalMatrix:{value:new _t}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=Ep,this.matrixWorldAutoUpdate=Tp,this.matrixWorldNeedsUpdate=!1,this.layers=new Qm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return _o.setFromAxisAngle(e,i),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,i){return _o.setFromAxisAngle(e,i),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(LS,e)}rotateY(e){return this.rotateOnAxis(OS,e)}rotateZ(e){return this.rotateOnAxis(PS,e)}translateOnAxis(e,i){return US.copy(e).applyQuaternion(this.quaternion),this.position.add(US.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(LS,e)}translateY(e){return this.translateOnAxis(OS,e)}translateZ(e){return this.translateOnAxis(PS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Va.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Lc.copy(e):Lc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),kl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Va.lookAt(kl,Lc,this.up):Va.lookAt(Lc,kl,this.up),this.quaternion.setFromRotationMatrix(Va),l&&(Va.extractRotation(l.matrixWorld),_o.setFromRotationMatrix(Va),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(IS),vo.child=e,this.dispatchEvent(vo),vo.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(HE),bp.child=e,this.dispatchEvent(bp),bp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Va.multiply(e.parent.matrixWorld)),e.applyMatrix4(Va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(IS),vo.child=e,this.dispatchEvent(vo),vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kl,e,BE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kl,FE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let h=0,d=u.length;h<d;h++)u[h].updateWorldMatrix(!1,!0,s)}return s}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(e.shapes,g)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),_=h(e.images),g=h(e.shapes),S=h(e.skeletons),b=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),S.length>0&&(s.skeletons=S),b.length>0&&(s.animations=b),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $a('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ep}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$a('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ep=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $a('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$a('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tp=e}}oi.DEFAULT_UP=new j(0,1,0);class yt extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GE={type:"move"};class Ap{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const D of e.hand.values()){const y=i.getJointPose(D,s),M=this._getHandJoint(m,D);y!==null&&(M.matrix.fromArray(y.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=y.radius),M.visible=y!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],S=_.position.distanceTo(g.position),b=.02,E=.005;m.inputState.pinching&&S>b+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=b-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(GE)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new yt;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const dy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ta={h:0,s:0,l:0},dr={h:0,s:0,l:0};function wp(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class At{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Pt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Pt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Pt.workingColorSpace){if(e=Ym(e,1),i=Nt(i,0,1),s=Nt(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=wp(h,u,e+1/3),this.g=wp(h,u,e),this.b=wp(h,u,e-1/3)}return Pt.colorSpaceToWorking(this,l),this}setStyle(e,i=mi){function s(u){u!==void 0&&parseFloat(u)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:pt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=mi){const s=dy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return Pt.workingToColorSpace(Qn.copy(this),e),Math.round(Nt(Qn.r*255,0,255))*65536+Math.round(Nt(Qn.g*255,0,255))*256+Math.round(Nt(Qn.b*255,0,255))}getHexString(e=mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pt.workingColorSpace){Pt.workingToColorSpace(Qn.copy(this),i);const s=Qn.r,l=Qn.g,u=Qn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const _=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=_<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-u)/g+(l<u?6:0);break;case l:p=(u-s)/g+2;break;case u:p=(s-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,i=Pt.workingColorSpace){return Pt.workingToColorSpace(Qn.copy(this),i),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=mi){Pt.workingToColorSpace(Qn.copy(this),e);const i=Qn.r,s=Qn.g,l=Qn.b;return e!==mi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ta),this.setHSL(ta.h+e,ta.s+i,ta.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ta),e.getHSL(dr),ta.s===0&&(ta.h=dr.h),dr.s===0&&(dr.h=ta.h);const s=tu(ta.h,dr.h,i),l=tu(ta.s,dr.s,i),u=tu(ta.l,dr.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qn=new At;At.NAMES=dy;class Jm{constructor(e,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new At(e),this.near=i,this.far=s}clone(){return new Jm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class VE extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vs,this.environmentIntensity=1,this.environmentRotation=new Vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const na=new j,ka=new j,Rp=new j,Xa=new j,So=new j,xo=new j,zS=new j,Cp=new j,Dp=new j,Np=new j,Up=new hn,Lp=new hn,Op=new hn;class Qa{constructor(e=new j,i=new j,s=new j){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),na.subVectors(e,i),l.cross(na);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){na.subVectors(l,i),ka.subVectors(s,i),Rp.subVectors(e,i);const h=na.dot(na),d=na.dot(ka),p=na.dot(Rp),m=ka.dot(ka),_=ka.dot(Rp),g=h*m-d*d;if(g===0)return u.set(0,0,0),null;const S=1/g,b=(m*p-d*_)*S,E=(h*_-d*p)*S;return u.set(1-b-E,E,b)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Xa)===null?!1:Xa.x>=0&&Xa.y>=0&&Xa.x+Xa.y<=1}static getInterpolation(e,i,s,l,u,h,d,p){return this.getBarycoord(e,i,s,l,Xa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Xa.x),p.addScaledVector(h,Xa.y),p.addScaledVector(d,Xa.z),p)}static getInterpolatedAttribute(e,i,s,l,u,h){return Up.setScalar(0),Lp.setScalar(0),Op.setScalar(0),Up.fromBufferAttribute(e,i),Lp.fromBufferAttribute(e,s),Op.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Up,u.x),h.addScaledVector(Lp,u.y),h.addScaledVector(Op,u.z),h}static isFrontFacing(e,i,s,l){return na.subVectors(s,i),ka.subVectors(e,i),na.cross(ka).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return na.subVectors(this.c,this.b),ka.subVectors(this.a,this.b),na.cross(ka).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Qa.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Qa.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Qa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;So.subVectors(l,s),xo.subVectors(u,s),Cp.subVectors(e,s);const p=So.dot(Cp),m=xo.dot(Cp);if(p<=0&&m<=0)return i.copy(s);Dp.subVectors(e,l);const _=So.dot(Dp),g=xo.dot(Dp);if(_>=0&&g<=_)return i.copy(l);const S=p*g-_*m;if(S<=0&&p>=0&&_<=0&&p-_>0)return h=p/(p-_),i.copy(s).addScaledVector(So,h);Np.subVectors(e,u);const b=So.dot(Np),E=xo.dot(Np);if(E>=0&&b<=E)return i.copy(u);const D=b*m-p*E;if(D<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(xo,d);const y=_*E-b*g;if(y<=0&&g-_>=0&&b-E>=0)return zS.subVectors(u,l),d=(g-_)/(g-_+(b-E)),i.copy(l).addScaledVector(zS,d);const M=1/(y+D+S);return h=D*M,d=S*M,i.copy(s).addScaledVector(So,h).addScaledVector(xo,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fu{constructor(e=new j(1/0,1/0,1/0),i=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(ia.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(ia.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=ia.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,ia):ia.fromBufferAttribute(u,h),ia.applyMatrix4(e.matrixWorld),this.expandByPoint(ia);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Oc.copy(s.boundingBox)),Oc.applyMatrix4(e.matrixWorld),this.union(Oc)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ia),ia.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xl),Pc.subVectors(this.max,Xl),yo.subVectors(e.a,Xl),Mo.subVectors(e.b,Xl),bo.subVectors(e.c,Xl),!Pp(kE,yo,Mo,bo,Pc)))return!1;Is.subVectors(Mo,yo),zs.subVectors(bo,Mo),pr.subVectors(yo,bo);let i=[0,-Is.z,Is.y,0,-zs.z,zs.y,0,-pr.z,pr.y,Is.z,0,-Is.x,zs.z,0,-zs.x,pr.z,0,-pr.x,-Is.y,Is.x,0,-zs.y,zs.x,0,-pr.y,pr.x,0];return Pp(i,yo,Mo,bo,Pc)?(Ic.crossVectors(Is,zs),i=[Ic.x,Ic.y,Ic.z],Pp(i,yo,Mo,bo,Pc)):!1}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ia).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ia).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Wa=[new j,new j,new j,new j,new j,new j,new j,new j],ia=new j,Oc=new fu,yo=new j,Mo=new j,bo=new j,Is=new j,zs=new j,pr=new j,Xl=new j,Pc=new j,Ic=new j,mr=new j,kE=[1,0,0,0,1,0,0,0,1];function Pp(r,e,i,s,l){for(let u=0,h=r.length-3;u<=h;u+=3){mr.fromArray(r,u);const d=l.x*Math.abs(mr.x)+l.y*Math.abs(mr.y)+l.z*Math.abs(mr.z),p=e.dot(mr),m=i.dot(mr),_=s.dot(mr);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const Rn=new j,zc=new mt;let XE=0;class ns extends Mr{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=uy,this.updateRanges=[],this.gpuType=aa,this.version=0,this._normalizationScale=e!==void 0?Bf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)zc.fromBufferAttribute(this,i),zc.applyMatrix3(e),this.setXY(i,zc.x,zc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyMatrix3(e),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyMatrix4(e),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyNormalMatrix(e),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.transformDirection(e),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):Zm(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):jm(e,this.array)}}class py extends ns{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class my extends ns{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class zn extends ns{constructor(e,i,s){super(new Float32Array(e),i,s)}}const WE=new fu,Wl=new j,Ip=new j;class Ff{constructor(e=new j,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):WE.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wl.subVectors(e,this.center);const i=Wl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Wl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ip.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wl.copy(e.center).add(Ip)),this.expandByPoint(Wl.copy(e.center).sub(Ip))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let qE=0;const Xi=new un,zp=new oi,Eo=new j,Ci=new fu,ql=new fu,_a=new j,Bc=new j,Fc=new j;class Ui extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cE(e)?my:py)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new _t().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,i,s){return Xi.makeTranslation(e,i,s),this.applyMatrix4(Xi),this}scale(e,i,s){return Xi.makeScale(e,i,s),this.applyMatrix4(Xi),this}lookAt(e){return zp.lookAt(e),zp.updateMatrix(),this.applyMatrix4(zp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new zn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Ci.setFromBufferAttribute(u),this.morphTargetsRelative?(Bc.addVectors(this.boundingBox.min,Ci.min),Fc.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Bc),this.boundingBox.expandByPoint(Fc)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ff);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const s=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];ql.setFromBufferAttribute(d),this.morphTargetsRelative?(Bc.addVectors(Ci.min,ql.min),Fc.addVectors(Ci.max,ql.max),Ci.expandByPoint(Bc),Ci.expandByPoint(Fc)):(Ci.expandByPoint(ql.min),Ci.expandByPoint(ql.max))}Ci.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)_a.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(_a));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)_a.fromBufferAttribute(d,m),p&&(Eo.fromBufferAttribute(e,m),_a.add(Eo)),l=Math.max(l,s.distanceToSquared(_a))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new ns(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[],m=new Uint8Array(s.count);for(let q=0;q<s.count;q++)d[q]=new j,p[q]=new j;const _=new j,g=new j,S=new j,b=new mt,E=new mt,D=new mt,y=new j,M=new j;function U(q,z,V){m[q]=m[z]=m[V]=1,_.fromBufferAttribute(s,q),g.fromBufferAttribute(s,z),S.fromBufferAttribute(s,V),b.fromBufferAttribute(u,q),E.fromBufferAttribute(u,z),D.fromBufferAttribute(u,V),g.sub(_),S.sub(_),E.sub(b),D.sub(b);const $=1/(E.x*D.y-D.x*E.y);isFinite($)&&(y.copy(g).multiplyScalar(D.y).addScaledVector(S,-E.y).multiplyScalar($),M.copy(S).multiplyScalar(E.x).addScaledVector(g,-D.x).multiplyScalar($),d[q].add(y),d[z].add(y),d[V].add(y),p[q].add(M),p[z].add(M),p[V].add(M))}let H=this.groups;H.length===0&&(H=[{start:0,count:e.count}]);for(let q=0,z=H.length;q<z;++q){const V=H[q],$=V.start,k=V.count;for(let le=$,ie=Math.min(e.count,$+k);le<ie;le+=3)U(e.getX(le+0),e.getX(le+1),e.getX(le+2))}const O=new j,I=new j,N=new j,x=new j;function C(q){N.fromBufferAttribute(l,q),x.copy(N);const z=d[q];O.copy(z),O.sub(N.multiplyScalar(N.dot(z))).normalize(),O.lengthSq()===0&&(Math.abs(x.x)<.9?O.set(1,0,0):O.set(0,1,0),O.crossVectors(x,O).normalize()),I.crossVectors(x,z);const $=I.dot(p[q])<0?-1:1;h.setXYZW(q,O.x,O.y,O.z,$)}for(let q=0,z=s.count;q<z;++q)m[q]&&C(q);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new ns(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,b=s.count;S<b;S++)s.setXYZ(S,0,0,0);const l=new j,u=new j,h=new j,d=new j,p=new j,m=new j,_=new j,g=new j;if(e)for(let S=0,b=e.count;S<b;S+=3){const E=e.getX(S+0),D=e.getX(S+1),y=e.getX(S+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,y),_.subVectors(h,u),g.subVectors(l,u),_.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,y),d.add(_),p.add(_),m.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(D,p.x,p.y,p.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,b=i.count;S<b;S+=3)l.fromBufferAttribute(i,S+0),u.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),_.subVectors(h,u),g.subVectors(l,u),_.cross(g),s.setXYZ(S+0,_.x,_.y,_.z),s.setXYZ(S+1,_.x,_.y,_.z),s.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)_a.fromBufferAttribute(e,i),_a.normalize(),e.setXYZ(i,_a.x,_a.y,_a.z)}toNonIndexed(){function e(d,p){const m=d.array,_=d.itemSize,g=d.normalized,S=new m.constructor(p.length*_);let b=0,E=0;for(let D=0,y=p.length;D<y;D++){d.isInterleavedBufferAttribute?b=p[D]*d.data.stride+d.offset:b=p[D]*_;for(let M=0;M<_;M++)S[E++]=m[b++]}return new ns(S,_,g)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ui,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,g=m.length;_<g;_++){const S=m[_],b=e(S,s);p.push(b)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,S=m.length;g<S;g++){const b=m[g];_.push(b.toJSON(e.data))}_.length>0&&(l[p]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const u=e.morphAttributes;for(const m in u){const _=[],g=u[m];for(let S=0,b=g.length;S<b;S++)_.push(g[S].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class YE{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=uy,this.updateRanges=[],this.version=0,this.uuid=Xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=BS(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(e.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=BS(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function BS(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Xs()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const ii=new j;class Uf{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=e!==void 0?Bf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)ii.fromBufferAttribute(this,i),ii.applyMatrix4(e),this.setXYZ(i,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)ii.fromBufferAttribute(this,i),ii.applyNormalMatrix(e),this.setXYZ(i,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)ii.fromBufferAttribute(this,i),ii.transformDirection(e),this.setXYZ(i,ii.x,ii.y,ii.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=u,this}clone(e){if(e===void 0){Df("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new ns(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Uf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Df("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):Zm(e,this.data.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):jm(e,this.data.array)}}const Bp=new j,ZE=new j,jE=new _t;class Fs{constructor(e=new j(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Bp.subVectors(s,i).cross(ZE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Bp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(l,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||jE.getNormalMatrix(e),l=this.coplanarPoint(Bp).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let KE=0;class br extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=$l,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kx,this.blendDst=Xx,this.blendEquation=Uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=au,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vp,this.stencilZFail=vp,this.stencilZPass=vp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){pt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){pt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new At().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Fs().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new mt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Io extends br{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let To;const Yl=new j,Ao=new j,wo=new j,Ro=new mt,Zl=new mt,gy=new un,Hc=new j,jl=new j,Gc=new j,FS=new mt,Fp=new mt,HS=new mt;class nu extends oi{constructor(e=new Io){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new Ui;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new YE(i,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new Uf(s,3,0,!1)),To.setAttribute("uv",new Uf(s,2,3,!1))}this.geometry=To,this.material=e,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,i){e.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ao.setFromMatrixScale(this.matrixWorld),gy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ao.multiplyScalar(-wo.z);const s=this.material.rotation;let l,u;s!==0&&(u=Math.cos(s),l=Math.sin(s));const h=this.center;Vc(Hc.set(-.5,-.5,0),wo,h,Ao,l,u),Vc(jl.set(.5,-.5,0),wo,h,Ao,l,u),Vc(Gc.set(.5,.5,0),wo,h,Ao,l,u),FS.set(0,0),Fp.set(1,0),HS.set(1,1);let d=e.ray.intersectTriangle(Hc,jl,Gc,!1,Yl);if(d===null&&(Vc(jl.set(-.5,.5,0),wo,h,Ao,l,u),Fp.set(0,1),d=e.ray.intersectTriangle(Hc,Gc,jl,!1,Yl),d===null))return;const p=e.ray.origin.distanceTo(Yl);p<e.near||p>e.far||i.push({distance:p,point:Yl.clone(),uv:Qa.getInterpolation(Yl,Hc,jl,Gc,FS,Fp,HS,new mt),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const i=super.toJSON(e);return i.object.center=this.center.toArray(),i.object.count=this.count,i}}function Vc(r,e,i,s,l,u){Ro.subVectors(r,i).addScalar(.5).multiply(s),l!==void 0?(Zl.x=u*Ro.x-l*Ro.y,Zl.y=l*Ro.x+u*Ro.y):Zl.copy(Ro),r.copy(e),r.x+=Zl.x,r.y+=Zl.y,r.applyMatrix4(gy)}const qa=new j,Hp=new j,kc=new j,Xc=new j;class $m{constructor(e=new j,i=new j(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=qa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(qa.copy(this.origin).addScaledVector(this.direction,i),qa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Hp.copy(e).add(i).multiplyScalar(.5),kc.copy(i).sub(e).normalize(),Xc.copy(this.origin).sub(Hp);const u=e.distanceTo(i)*.5,h=-this.direction.dot(kc),d=Xc.dot(this.direction),p=-Xc.dot(kc),m=Xc.lengthSq(),_=Math.abs(1-h*h);let g,S,b,E;if(_>0)if(g=h*p-d,S=h*d-p,E=u*_,g>=0)if(S>=-E)if(S<=E){const D=1/_;g*=D,S*=D,b=g*(g+h*S+2*d)+S*(h*g+S+2*p)+m}else S=u,g=Math.max(0,-(h*S+d)),b=-g*g+S*(S+2*p)+m;else S=-u,g=Math.max(0,-(h*S+d)),b=-g*g+S*(S+2*p)+m;else S<=-E?(g=Math.max(0,-(-h*u+d)),S=g>0?-u:Math.min(Math.max(-u,-p),u),b=-g*g+S*(S+2*p)+m):S<=E?(g=0,S=Math.min(Math.max(-u,-p),u),b=S*(S+2*p)+m):(g=Math.max(0,-(h*u+d)),S=g>0?u:Math.min(Math.max(-u,-p),u),b=-g*g+S*(S+2*p)+m);else S=h>0?-u:u,g=Math.max(0,-(h*S+d)),b=-g*g+S*(S+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Hp).addScaledVector(kc,S),b}intersectSphere(e,i){if(e.radius<0)return null;qa.subVectors(e.center,this.origin);const s=qa.dot(this.direction),l=qa.dot(qa)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,S=this.origin;return m>=0?(s=(e.min.x-S.x)*m,l=(e.max.x-S.x)*m):(s=(e.max.x-S.x)*m,l=(e.min.x-S.x)*m),_>=0?(u=(e.min.y-S.y)*_,h=(e.max.y-S.y)*_):(u=(e.max.y-S.y)*_,h=(e.min.y-S.y)*_),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-S.z)*g,p=(e.max.z-S.z)*g):(d=(e.max.z-S.z)*g,p=(e.min.z-S.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,qa)!==null}intersectTriangle(e,i,s,l,u){const h=this.origin,d=this.direction,p=d.x,m=d.y,_=d.z,g=e.x-h.x,S=e.y-h.y,b=e.z-h.z,E=i.x-h.x,D=i.y-h.y,y=i.z-h.z,M=s.x-h.x,U=s.y-h.y,H=s.z-h.z,O=Math.abs(p),I=Math.abs(m),N=Math.abs(_);let x,C,q,z,V,$,k,le,ie,Y,G,Q;if(O>=I&&O>=N?(q=p,$=g,ie=E,Q=M,p>=0?(x=m,C=_,z=S,V=b,k=D,le=y,Y=U,G=H):(x=_,C=m,z=b,V=S,k=y,le=D,Y=H,G=U)):I>=N?(q=m,$=S,ie=D,Q=U,m>=0?(x=_,C=p,z=b,V=g,k=y,le=E,Y=H,G=M):(x=p,C=_,z=g,V=b,k=E,le=y,Y=M,G=H)):(q=_,$=b,ie=y,Q=H,_>=0?(x=p,C=m,z=g,V=S,k=E,le=D,Y=M,G=U):(x=m,C=p,z=S,V=g,k=D,le=E,Y=U,G=M)),q===0)return null;const ne=x/q,he=C/q,De=1/q,ae=z-ne*$,Re=V-he*$,R=k-ne*ie,J=le-he*ie,_e=Y-ne*Q,be=G-he*Q,Se=_e*J-be*R,ke=ae*be-Re*_e,st=R*Re-J*ae;if(l){if(Se<0||ke<0||st<0)return null}else if((Se<0||ke<0||st<0)&&(Se>0||ke>0||st>0))return null;const Ee=Se+ke+st;if(Ee===0)return null;const me=De*(Se*$+ke*ie+st*Q);return(Ee>0?me<0:me>0)?null:this.at(me/Ee,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hs extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.combine=Wx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const GS=new un,gr=new $m,Wc=new Ff,VS=new j,qc=new j,Yc=new j,Zc=new j,kS=new j,XS=new j,WS=new j,jc=new mt,Kc=new mt,Qc=new mt,Gp=new hn,Jc=new hn,qS=new j,$c=new j;class qe extends oi{constructor(e=new Ui,i=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){return this.getVertexAttribute("position",e,i)}getVertexAttribute(e,i,s){const l=this.geometry,u=l.attributes[e],h=l.morphAttributes[e],d=l.morphTargetsRelative;s.fromBufferAttribute(u,i);const p=this.morphTargetInfluences;if(h&&p){Jc.setScalar(0);for(let m=0,_=h.length;m<_;m++){const g=p[m];g!==0&&(Gp.fromBufferAttribute(h[m],i),d?Jc.addScaledVector(Gp,g):Jc.addScaledVector(Gp.sub(s),g))}s.add(Jc)}return s}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Wc.copy(s.boundingSphere),Wc.applyMatrix4(u),gr.copy(e.ray).recast(e.near),!(Wc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Wc,VS)===null||gr.origin.distanceToSquared(VS)>(e.far-e.near)**2))&&(GS.copy(u).invert(),gr.copy(e.ray).applyMatrix4(GS),!(s.boundingBox!==null&&gr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,gr)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,S=u.groups,b=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,D=S.length;E<D;E++){const y=S[E],M=h[y.materialIndex],U=Math.max(y.start,b.start),H=Math.min(d.count,Math.min(y.start+y.count,b.start+b.count));for(let O=U,I=H;O<I;O+=3){const N=d.getX(O),x=d.getX(O+1),C=d.getX(O+2);l=ef(this,M,e,s,m,_,g,N,x,C),l&&(l.faceIndex=Math.floor(O/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),D=Math.min(d.count,b.start+b.count);for(let y=E,M=D;y<M;y+=3){const U=d.getX(y),H=d.getX(y+1),O=d.getX(y+2);l=ef(this,h,e,s,m,_,g,U,H,O),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,D=S.length;E<D;E++){const y=S[E],M=h[y.materialIndex],U=Math.max(y.start,b.start),H=Math.min(p.count,Math.min(y.start+y.count,b.start+b.count));for(let O=U,I=H;O<I;O+=3){const N=O,x=O+1,C=O+2;l=ef(this,M,e,s,m,_,g,N,x,C),l&&(l.faceIndex=Math.floor(O/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),D=Math.min(p.count,b.start+b.count);for(let y=E,M=D;y<M;y+=3){const U=y,H=y+1,O=y+2;l=ef(this,h,e,s,m,_,g,U,H,O),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function QE(r,e,i,s,l,u,h,d){let p;if(e.side===vi?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,e.side===is,d),p===null)return null;$c.copy(d),$c.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo($c);return m<i.near||m>i.far?null:{distance:m,point:$c.clone(),object:r}}function ef(r,e,i,s,l,u,h,d,p,m){r.getVertexAttribute("position",d,qc),r.getVertexAttribute("position",p,Yc),r.getVertexAttribute("position",m,Zc);const _=QE(r,e,i,s,qc,Yc,Zc,qS);if(_){const g=new j;Qa.getBarycoord(qS,qc,Yc,Zc,g),l&&(r.getVertexAttribute("uv",d,jc),r.getVertexAttribute("uv",p,Kc),r.getVertexAttribute("uv",m,Qc),_.uv=new mt().addScaledVector(jc,g.x).addScaledVector(Kc,g.y).addScaledVector(Qc,g.z)),u&&(r.getVertexAttribute("uv1",d,jc),r.getVertexAttribute("uv1",p,Kc),r.getVertexAttribute("uv1",m,Qc),_.uv1=new mt().addScaledVector(jc,g.x).addScaledVector(Kc,g.y).addScaledVector(Qc,g.z)),h&&(r.getVertexAttribute("normal",d,kS),r.getVertexAttribute("normal",p,XS),r.getVertexAttribute("normal",m,WS),_.normal=new j().addScaledVector(kS,g.x).addScaledVector(XS,g.y).addScaledVector(WS,g.z),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:p,c:m,normal:new j,materialIndex:0};Qa.getNormal(qc,Yc,Zc,S.normal),_.face=S,_.barycoord=g}return _}class JE extends Jn{constructor(e=null,i=1,s=1,l,u,h,d,p,m=Mn,_=Mn,g,S){super(null,h,d,p,m,_,l,u,g,S),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _r=new Ff,$E=new mt(.5,.5),tf=new j;class uu{constructor(e=new Fs,i=new Fs,s=new Fs,l=new Fs,u=new Fs,h=new Fs){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=sa,s=!1){const l=this.planes,u=e.elements,h=u[0],d=u[1],p=u[2],m=u[3],_=u[4],g=u[5],S=u[6],b=u[7],E=u[8],D=u[9],y=u[10],M=u[11],U=u[12],H=u[13],O=u[14],I=u[15];if(l[0].setComponents(m-h,b-_,M-E,I-U).normalize(),l[1].setComponents(m+h,b+_,M+E,I+U).normalize(),l[2].setComponents(m+d,b+g,M+D,I+H).normalize(),l[3].setComponents(m-d,b-g,M-D,I-H).normalize(),s)l[4].setComponents(p,S,y,O).normalize(),l[5].setComponents(m-p,b-S,M-y,I-O).normalize();else if(l[4].setComponents(m-p,b-S,M-y,I-O).normalize(),i===sa)l[5].setComponents(m+p,b+S,M+y,I+O).normalize();else if(i===ou)l[5].setComponents(p,S,y,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);const i=$E.distanceTo(e.center);return _r.radius=.7071067811865476+i,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(tf.x=l.normal.x>0?e.max.x:e.min.x,tf.y=l.normal.y>0?e.max.y:e.min.y,tf.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(tf)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const YS=new un;class e0{constructor(){this.coordinateSystem=sa,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];YS.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new uu),s[l].setFromProjectionMatrix(YS,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new uu),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new e0().copy(this)}}class _y extends br{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ZS=new un,Lm=new $m,nf=new Ff,af=new j;class eT extends oi{constructor(e=new Ui,i=new _y){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),nf.copy(s.boundingSphere),nf.applyMatrix4(l),nf.radius+=u,e.ray.intersectsSphere(nf)===!1)return;ZS.copy(l).invert(),Lm.copy(e.ray).applyMatrix4(ZS);const d=u/l.getMaxScaleOnAxis(),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const S=Math.max(0,h.start),b=Math.min(m.count,h.start+h.count);for(let E=S,D=b;E<D;E++){const y=m.getX(E);af.fromBufferAttribute(g,y),jS(af,y,p,l,e,i,this)}}else{const S=Math.max(0,h.start),b=Math.min(g.count,h.start+h.count);for(let E=S,D=b;E<D;E++)af.fromBufferAttribute(g,E),jS(af,E,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function jS(r,e,i,s,l,u,h){const d=Lm.distanceSqToPoint(r);if(d<i){const p=new j;Lm.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class vy extends Jn{constructor(e=[],i=Gs,s,l,u,h,d,p,m,_){super(e,i,s,l,u,h,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tT extends Jn{constructor(e,i,s,l,u,h,d,p,m){super(e,i,s,l,u,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fo extends Jn{constructor(e,i,s=Ta,l,u,h,d=Mn,p=Mn,m,_=as,g=1){if(_!==as&&_!==ja)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:g};super(S,l,u,h,d,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Km(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class Sy extends Fo{constructor(e,i=Ta,s=Gs,l,u,h=Mn,d=Mn,p,m=as){const _={width:e,height:e,depth:1},g=[_,_,_,_,_,_];super(e,e,i,s,l,u,h,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xy extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ht extends Ui{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],_=[],g=[];let S=0,b=0;E("z","y","x",-1,-1,s,i,e,h,u,0),E("z","y","x",1,-1,s,i,-e,h,u,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new zn(m,3)),this.setAttribute("normal",new zn(_,3)),this.setAttribute("uv",new zn(g,2));function E(D,y,M,U,H,O,I,N,x,C,q){const z=O/x,V=I/C,$=O/2,k=I/2,le=N/2,ie=x+1,Y=C+1;let G=0,Q=0;const ne=new j;for(let he=0;he<Y;he++){const De=he*V-k;for(let ae=0;ae<ie;ae++){const Re=ae*z-$;ne[D]=Re*U,ne[y]=De*H,ne[M]=le,m.push(ne.x,ne.y,ne.z),ne[D]=0,ne[y]=0,ne[M]=N>0?1:-1,_.push(ne.x,ne.y,ne.z),g.push(ae/x),g.push(1-he/C),G+=1}}for(let he=0;he<C;he++)for(let De=0;De<x;De++){const ae=S+De+ie*he,Re=S+De+ie*(he+1),R=S+(De+1)+ie*(he+1),J=S+(De+1)+ie*he;p.push(ae,Re,J),p.push(Re,R,J),Q+=6}d.addGroup(b,Q,q),b+=Q,S+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ss extends Ui{constructor(e=1,i=1,s=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const _=[],g=[],S=[],b=[];let E=0;const D=[],y=s/2;let M=0;U(),h===!1&&(e>0&&H(!0),i>0&&H(!1)),this.setIndex(_),this.setAttribute("position",new zn(g,3)),this.setAttribute("normal",new zn(S,3)),this.setAttribute("uv",new zn(b,2));function U(){const O=new j,I=new j;let N=0;const x=(i-e)/s;for(let C=0;C<=u;C++){const q=[],z=C/u,V=z*(i-e)+e;for(let $=0;$<=l;$++){const k=$/l,le=k*p+d,ie=Math.sin(le),Y=Math.cos(le);I.x=V*ie,I.y=-z*s+y,I.z=V*Y,g.push(I.x,I.y,I.z),O.set(ie,x,Y).normalize(),S.push(O.x,O.y,O.z),b.push(k,1-z),q.push(E++)}D.push(q)}for(let C=0;C<l;C++)for(let q=0;q<u;q++){const z=D[q][C],V=D[q+1][C],$=D[q+1][C+1],k=D[q][C+1];(e>0||q!==0)&&(_.push(z,V,k),N+=3),(i>0||q!==u-1)&&(_.push(V,$,k),N+=3)}m.addGroup(M,N,0),M+=N}function H(O){const I=E,N=new mt,x=new j;let C=0;const q=O===!0?e:i,z=O===!0?1:-1;for(let $=1;$<=l;$++)g.push(0,y*z,0),S.push(0,z,0),b.push(.5,.5),E++;const V=E;for(let $=0;$<=l;$++){const le=$/l*p+d,ie=Math.cos(le),Y=Math.sin(le);x.x=q*Y,x.y=y*z,x.z=q*ie,g.push(x.x,x.y,x.z),S.push(0,z,0),N.x=ie*.5+.5,N.y=Y*.5*z+.5,b.push(N.x,N.y),E++}for(let $=0;$<l;$++){const k=I+$,le=V+$;O===!0?_.push(le,le+1,k):_.push(le+1,le,k),C+=3}m.addGroup(M,C,O===!0?1:2),M+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pi extends Ui{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,_=p+1,g=e/d,S=i/p,b=[],E=[],D=[],y=[];for(let M=0;M<_;M++){const U=M*S-h;for(let H=0;H<m;H++){const O=H*g-u;E.push(O,-U,0),D.push(0,0,1),y.push(H/d),y.push(1-M/p)}}for(let M=0;M<p;M++)for(let U=0;U<d;U++){const H=U+m*M,O=U+m*(M+1),I=U+1+m*(M+1),N=U+1+m*M;b.push(H,O,N),b.push(O,I,N)}this.setIndex(b),this.setAttribute("position",new zn(E,3)),this.setAttribute("normal",new zn(D,3)),this.setAttribute("uv",new zn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ho extends Ui{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const _=[],g=new j,S=new j,b=[],E=[],D=[],y=[];for(let M=0;M<=s;M++){const U=[],H=M/s,O=h+H*d,I=e*Math.cos(O),N=Math.sqrt(e*e-I*I);let x=0;M===0&&h===0?x=.5/i:M===s&&p===Math.PI&&(x=-.5/i);for(let C=0;C<=i;C++){const q=C/i,z=l+q*u;g.x=-N*Math.cos(z),g.y=I,g.z=N*Math.sin(z),E.push(g.x,g.y,g.z),S.copy(g).normalize(),D.push(S.x,S.y,S.z),y.push(q+x,1-H),U.push(m++)}_.push(U)}for(let M=0;M<s;M++)for(let U=0;U<i;U++){const H=_[M][U+1],O=_[M][U],I=_[M+1][U],N=_[M+1][U+1];(M!==0||h>0)&&b.push(H,O,N),(M!==s-1||p<Math.PI)&&b.push(O,I,N)}this.setIndex(b),this.setAttribute("position",new zn(E,3)),this.setAttribute("normal",new zn(D,3)),this.setAttribute("uv",new zn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ba extends Ui{constructor(e=1,i=.4,s=12,l=48,u=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:h,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],_=[],g=[],S=new j,b=new j,E=new j;for(let D=0;D<=s;D++){const y=h+D/s*d;for(let M=0;M<=l;M++){const U=M/l*u;b.x=(e+i*Math.cos(y))*Math.cos(U),b.y=(e+i*Math.cos(y))*Math.sin(U),b.z=i*Math.sin(y),m.push(b.x,b.y,b.z),S.x=e*Math.cos(U),S.y=e*Math.sin(U),E.subVectors(b,S).normalize(),_.push(E.x,E.y,E.z),g.push(M/l),g.push(D/s)}}for(let D=1;D<=s;D++)for(let y=1;y<=l;y++){const M=(l+1)*D+y-1,U=(l+1)*(D-1)+y-1,H=(l+1)*(D-1)+y,O=(l+1)*D+y;p.push(M,U,O),p.push(U,H,O)}this.setIndex(p),this.setAttribute("position",new zn(m,3)),this.setAttribute("normal",new zn(_,3)),this.setAttribute("uv",new zn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Go(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];if(KS(l))l.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(KS(l[0])){const u=[];for(let h=0,d=l.length;h<d;h++)u[h]=l[h].clone();e[i][s]=u}else e[i][s]=l.slice();else e[i][s]=l}}return e}function ai(r){const e={};for(let i=0;i<r.length;i++){const s=Go(r[i]);for(const l in s)e[l]=s[l]}return e}function KS(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function nT(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function yy(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const iT={clone:Go,merge:ai};var aT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yr extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aT,this.fragmentShader=sT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Go(e.uniforms),this.uniformsGroups=nT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new At().setHex(l.value);break;case"v2":this.uniforms[s].value=new mt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new j().fromArray(l.value);break;case"v4":this.uniforms[s].value=new hn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new _t().fromArray(l.value);break;case"m4":this.uniforms[s].value=new un().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rT extends yr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sn extends br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Um,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oT extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lT extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class t0 extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class uT extends t0{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Vp=new un,QS=new j,JS=new j;class My{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uu,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;QS.setFromMatrixPosition(e.matrixWorld),i.position.copy(QS),JS.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(JS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){Vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(Vp,e.coordinateSystem,e.reversedDepth);const u=this._frameExtents,h=l?l.z/u.x:1,d=l?l.w/u.y:1,p=l?l.x/u.x:0,m=l?l.y/u.y:0;e.coordinateSystem===ou||e.reversedDepth?i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),i.multiply(Vp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sf=new j,rf=new Wo,va=new j;class by extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sf,rf,va),va.x===1&&va.y===1&&va.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sf,rf,va.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){const l=super.updateWorldMatrix(e,i,s);return this.matrixWorld.decompose(sf,rf,va),va.x===1&&va.y===1&&va.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sf,rf,va.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}}const Bs=new j,$S=new mt,ex=new mt;class Wi extends by{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=lu*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lu*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,i){return this.getViewBounds(e,$S,ex),i.subVectors(ex,$S)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(eu*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class cT extends My{constructor(){super(new Wi(90,1,.5,500)),this.isPointLightShadow=!0}}class fT extends t0{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new cT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Ey extends by{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class hT extends My{constructor(){super(new Ey(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tx extends t0{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new hT}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const Co=-90,Do=1;class n0 extends oi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Wi(Co,Do,e,i);l.layers=this.layers,this.add(l);const u=new Wi(Co,Do,e,i);u.layers=this.layers,this.add(u);const h=new Wi(Co,Do,e,i);h.layers=this.layers,this.add(h);const d=new Wi(Co,Do,e,i);d.layers=this.layers,this.add(d);const p=new Wi(Co,Do,e,i);p.layers=this.layers,this.add(p);const m=new Wi(Co,Do,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(e===sa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===ou)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,_]=this.children,g=e.getRenderTarget(),S=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const D=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(s,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),s.texture.mipmapsAutoUpdate=D,e.setRenderTarget(s,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,_),e.setRenderTarget(g,S,b),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class dT extends Wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const nx=new un;class pT{constructor(e,i,s=0,l=1/0){this.ray=new $m(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Qm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Gt("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return nx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nx),this}intersectObject(e,i=!0,s=[]){return Om(e,this,s,i),s.sort(ix),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)Om(e[l],this,s,i);return s.sort(ix),s}}function ix(r,e){return r.distance-e.distance}function Om(r,e,i,s){let l=!0;if(r.layers.test(e.layers)&&r.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=r.children;for(let h=0,d=u.length;h<d;h++)Om(u[h],e,i,!0)}}class mT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,pt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function ax(r,e,i,s){const l=gT(s);switch(i){case iy:return r*e;case sy:return r*e/l.components*l.byteLength;case Xm:return r*e/l.components*l.byteLength;case xr:return r*e*2/l.components*l.byteLength;case Wm:return r*e*2/l.components*l.byteLength;case ay:return r*e*3/l.components*l.byteLength;case Ma:return r*e*4/l.components*l.byteLength;case qm:return r*e*4/l.components*l.byteLength;case Sf:case xf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case yf:case Mf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case im:case sm:return Math.max(r,16)*Math.max(e,8)/4;case nm:case am:return Math.max(r,8)*Math.max(e,8)/2;case rm:case om:case um:case cm:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case lm:case Tf:case fm:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case hm:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case dm:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case pm:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case mm:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case gm:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case _m:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case vm:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Sm:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case xm:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ym:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Mm:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case bm:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Em:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Tm:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Am:case wm:case Rm:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Cm:case Dm:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Af:case Nm:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function gT(r){switch(r){case Ni:case $x:return{byteLength:1,components:1};case ru:case ey:case Aa:return{byteLength:2,components:1};case Vm:case km:return{byteLength:2,components:4};case Ta:case Gm:case aa:return{byteLength:4,components:1};case ty:case ny:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fm}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ty(){let r=null,e=!1,i=null,s=null;function l(u,h){s=r.requestAnimationFrame(l),i(u,h)}return{start:function(){e!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function _T(r){const e=new WeakMap;function i(p,m){const _=p.array,g=p.usage,S=_.byteLength,b=r.createBuffer();r.bindBuffer(m,b),r.bufferData(m,_,g),p.onUploadCallback();let E;if(_ instanceof Float32Array)E=r.FLOAT;else if(typeof Float16Array<"u"&&_ instanceof Float16Array)E=r.HALF_FLOAT;else if(_ instanceof Uint16Array)E=r.UNSIGNED_SHORT;else if(_ instanceof Int16Array)E=r.SHORT;else if(_ instanceof Uint32Array)E=r.UNSIGNED_INT;else if(_ instanceof Int32Array)E=r.INT;else if(_ instanceof Int8Array)E=r.BYTE;else if(_ instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:b,type:E,bytesPerElement:_.BYTES_PER_ELEMENT,version:p.version,size:S}}function s(p,m,_){const g=m.array,S=m.updateRanges;if(r.bindBuffer(_,p),S.length===0)r.bufferSubData(_,0,g);else{S.sort(l);let b=0;for(let E=1;E<S.length;E++){const D=S[b],y=S[E];y.start<=D.start+D.count+1?D.count=Math.max(D.count,y.start+y.count-D.start):(++b,S[b]=y)}S.length=b+1;for(let E=0,D=S.length;E<D;E++){const y=S[E];r.bufferSubData(_,y.start*g.BYTES_PER_ELEMENT,g,y.start,y.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p,m){return p.start-m.start}function u(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function h(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(r.deleteBuffer(m.buffer),e.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const g=e.get(p);(!g||g.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const _=e.get(p);if(_===void 0)e.set(p,i(p,m));else if(_.version<p.version){if(_.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,p,m),_.version=p.version}}return{get:u,remove:h,update:d}}var vT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ST=`#ifdef USE_ALPHAHASH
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
#endif`,xT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ET=`#ifdef USE_AOMAP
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
#endif`,TT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,AT=`#ifdef USE_BATCHING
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
#endif`,wT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,RT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NT=`#ifdef USE_IRIDESCENCE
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
#endif`,UT=`#ifdef USE_BUMPMAP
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
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,BT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,FT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,HT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,GT=`#define PI 3.141592653589793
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
} // validated`,VT=`vec3 transformedNormal = objectNormal;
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
#endif`,kT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jT=`#ifdef USE_ENVMAP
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
#endif`,KT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,QT=`#ifdef USE_ENVMAP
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
#endif`,JT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$T=`#ifdef USE_ENVMAP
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
#endif`,e2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a2=`#ifdef USE_GRADIENTMAP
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
}`,s2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u2=`#ifdef USE_ANISOTROPY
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
#endif`,c2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p2=`PhysicalMaterial material;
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
#endif`,m2=`uniform sampler2D dfgLUT;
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
}`,g2=`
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
#endif`,_2=`#if defined( RE_IndirectDiffuse )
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
#endif`,v2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w2=`#if defined( USE_POINTS_UV )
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
#endif`,R2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N2=`#if defined( USE_MORPHCOLORS )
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
#endif`,U2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L2=`#ifdef USE_MORPHTARGETS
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
#endif`,O2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H2=`#ifdef USE_NORMALMAP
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
#endif`,G2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nA=`float getShadowMask() {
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
}`,iA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aA=`#ifdef USE_SKINNING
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
#endif`,sA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rA=`#ifdef USE_SKINNING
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
#endif`,oA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fA=`#ifdef USE_TRANSMISSION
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
#endif`,hA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vA=`uniform sampler2D t2D;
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
}`,SA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xA=`uniform float backgroundBlurriness;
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`#include <common>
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
}`,EA=`#if DEPTH_PACKING == 3200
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
}`,TA=`#define DISTANCE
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
}`,AA=`#define DISTANCE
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CA=`uniform float scale;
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
}`,DA=`uniform vec3 diffuse;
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
}`,NA=`#include <common>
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
}`,UA=`uniform vec3 diffuse;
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
}`,LA=`#define LAMBERT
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
}`,OA=`#define LAMBERT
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
}`,PA=`#define MATCAP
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
}`,IA=`#define MATCAP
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
}`,zA=`#define NORMAL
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
}`,BA=`#define NORMAL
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
}`,FA=`#define PHONG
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
}`,HA=`#define PHONG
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
}`,GA=`#define STANDARD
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
}`,VA=`#define STANDARD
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
}`,kA=`#define TOON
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
}`,XA=`#define TOON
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
}`,WA=`uniform float size;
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
}`,qA=`uniform vec3 diffuse;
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
}`,YA=`#include <common>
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
}`,ZA=`uniform vec3 color;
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
}`,jA=`uniform float rotation;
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
}`,KA=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:vT,alphahash_pars_fragment:ST,alphamap_fragment:xT,alphamap_pars_fragment:yT,alphatest_fragment:MT,alphatest_pars_fragment:bT,aomap_fragment:ET,aomap_pars_fragment:TT,batching_pars_vertex:AT,batching_vertex:wT,begin_vertex:RT,beginnormal_vertex:CT,bsdfs:DT,iridescence_fragment:NT,bumpmap_pars_fragment:UT,clipping_planes_fragment:LT,clipping_planes_pars_fragment:OT,clipping_planes_pars_vertex:PT,clipping_planes_vertex:IT,color_fragment:zT,color_pars_fragment:BT,color_pars_vertex:FT,color_vertex:HT,common:GT,defaultnormal_vertex:VT,displacementmap_pars_vertex:kT,displacementmap_vertex:XT,emissivemap_fragment:WT,emissivemap_pars_fragment:qT,colorspace_fragment:YT,colorspace_pars_fragment:ZT,envmap_fragment:jT,envmap_common_pars_fragment:KT,envmap_pars_fragment:QT,envmap_pars_vertex:JT,envmap_physical_pars_fragment:u2,envmap_vertex:$T,fog_vertex:e2,fog_pars_vertex:t2,fog_fragment:n2,fog_pars_fragment:i2,gradientmap_pars_fragment:a2,lightmap_pars_fragment:s2,lights_lambert_fragment:r2,lights_lambert_pars_fragment:o2,lights_pars_begin:l2,lights_toon_fragment:c2,lights_toon_pars_fragment:f2,lights_phong_fragment:h2,lights_phong_pars_fragment:d2,lights_physical_fragment:p2,lights_physical_pars_fragment:m2,lights_fragment_begin:g2,lights_fragment_maps:_2,lights_fragment_end:v2,lightprobes_pars_fragment:S2,logdepthbuf_fragment:x2,logdepthbuf_pars_fragment:y2,logdepthbuf_pars_vertex:M2,logdepthbuf_vertex:b2,map_fragment:E2,map_pars_fragment:T2,map_particle_fragment:A2,map_particle_pars_fragment:w2,metalnessmap_fragment:R2,metalnessmap_pars_fragment:C2,morphinstance_vertex:D2,morphcolor_vertex:N2,morphnormal_vertex:U2,morphtarget_pars_vertex:L2,morphtarget_vertex:O2,normal_fragment_begin:P2,normal_fragment_maps:I2,normal_pars_fragment:z2,normal_pars_vertex:B2,normal_vertex:F2,normalmap_pars_fragment:H2,clearcoat_normal_fragment_begin:G2,clearcoat_normal_fragment_maps:V2,clearcoat_pars_fragment:k2,iridescence_pars_fragment:X2,opaque_fragment:W2,packing:q2,premultiplied_alpha_fragment:Y2,project_vertex:Z2,dithering_fragment:j2,dithering_pars_fragment:K2,roughnessmap_fragment:Q2,roughnessmap_pars_fragment:J2,shadowmap_pars_fragment:$2,shadowmap_pars_vertex:eA,shadowmap_vertex:tA,shadowmask_pars_fragment:nA,skinbase_vertex:iA,skinning_pars_vertex:aA,skinning_vertex:sA,skinnormal_vertex:rA,specularmap_fragment:oA,specularmap_pars_fragment:lA,tonemapping_fragment:uA,tonemapping_pars_fragment:cA,transmission_fragment:fA,transmission_pars_fragment:hA,uv_pars_fragment:dA,uv_pars_vertex:pA,uv_vertex:mA,worldpos_vertex:gA,background_vert:_A,background_frag:vA,backgroundCube_vert:SA,backgroundCube_frag:xA,cube_vert:yA,cube_frag:MA,depth_vert:bA,depth_frag:EA,distance_vert:TA,distance_frag:AA,equirect_vert:wA,equirect_frag:RA,linedashed_vert:CA,linedashed_frag:DA,meshbasic_vert:NA,meshbasic_frag:UA,meshlambert_vert:LA,meshlambert_frag:OA,meshmatcap_vert:PA,meshmatcap_frag:IA,meshnormal_vert:zA,meshnormal_frag:BA,meshphong_vert:FA,meshphong_frag:HA,meshphysical_vert:GA,meshphysical_frag:VA,meshtoon_vert:kA,meshtoon_frag:XA,points_vert:WA,points_frag:qA,shadow_vert:YA,shadow_frag:ZA,sprite_vert:jA,sprite_frag:KA};class i0 extends Ea{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new vy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ht(5,5,5),u=new yr({name:"CubemapFromEquirect",uniforms:Go(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:vi,blending:Oo});u.uniforms.tEquirect.value=i;const h=new qe(l,u),d=i.minFilter;return i.minFilter===zo&&(i.minFilter=_i),new n0(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class Ay{constructor(e,i){this._renderer=e,this._name=i,this._cubeCamera=new n0(1,10,null),this._boxMesh=new qe(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,i){let s;return e.mapping===Gs||e.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rx(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sx(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=e,this.render(i,0,s),i}render(e,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=e,u.activeMipmapLevel=i;const h=e.width>>i;e.viewport.set(0,0,h,h),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Lf(r,e,i){return new i0(r,{minFilter:zo,generateMipmaps:e,type:Aa,colorSpace:wf,depthBuffer:i})}function qo(r,e,i){return new yr({name:r,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:i,side:vi,blending:Oo,depthTest:!1,depthWrite:!1})}function sx(r){return qo(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rx(r){return qo(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const QA=256,ox=256,JA=512;class $A{constructor(e){this._cubeMapGenerator=new Ay(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,i,s=null){const l=i*9-1,u=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,h=Math.min(Math.max(Nf(6/u),16),QA),d=Math.min(2*h,ox),p=2/d,m=2/h,_=Math.max(Math.sqrt(Math.max(u*u-m*m/3-p*p/6,0)),.25*m);s!==null&&s.width!==h&&(s.dispose(),s=null),s===null&&(s=Lf(h,!1,!1),s.texture.minFilter=_i);const g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=e3());const S=this._blurMaterial.uniforms;return S.envMap.value=g.texture,S.falloff.value=-.5/(_*_),S.level.value=Math.log2(g.width/d),S.sourceSize.value=d,S.radius.value=h>16?Math.ceil(4*_/p):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const i=e.image,l=e.mapping===Gs||e.mapping===Sr?i[0].width||i[0].image.width:i.width/8,u=Math.min(Math.max(Nf(l),ox),JA);return this._sourceTarget!==null&&this._sourceTarget.width!==u&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lf(u,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function e3(){return qo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const We={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},xa={basic:{uniforms:ai([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:ai([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:ai([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:ai([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:ai([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new At(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:ai([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:ai([We.points,We.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:ai([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:ai([We.common,We.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:ai([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:ai([We.sprite,We.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:ai([We.common,We.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:ai([We.lights,We.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};xa.physical={uniforms:ai([xa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const of={r:0,b:0,g:0},t3=new un,wy=new _t;wy.set(-1,0,0,0,1,0,0,0,1);function n3(r,e,i,s,l,u){const h=new At(0);let d=l===!0?0:1,p,m,_=null,g=0,S=null,b=new WeakMap,E=null;function D(I){let N=I.isScene===!0?I.background:null;if(N&&N.isTexture){const x=N.mapping;(x===Gs||x===Sr||x===_f||x===vf)&&I.backgroundBlurriness>0&&N.isPMREMTexture===!1?N=y(I):N=e.get(N)}return N}function y(I){const N=I.background;let x=b.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},b.set(I,x));const C=I.backgroundBlurriness;if(x.texture!==N||x.version!==N.pmremVersion||x.blurriness!==C){const q=N.image;if(!(q&&(N.isCubeTexture===!0?q.length===6&&q.includes(void 0)===!1:q.height>0)))return null;E===null&&(E=new $A(r)),x.renderTarget=E.fromTexture(N,C,x.renderTarget),x.texture!==N&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),N.addEventListener("dispose",x.onTextureDispose),x.texture=N),x.version=N.pmremVersion,x.blurriness=C}return x.renderTarget.texture}function M(I){let N=!1;const x=D(I);x===null?H(h,d):x&&x.isColor&&(H(x,1),N=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,u):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(r.autoClear||N)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function U(I,N){const x=D(N);x&&x.isCubeTexture?(m===void 0&&(m=new qe(new Ht(1,1,1),new yr({name:"BackgroundCubeMaterial",uniforms:Go(xa.backgroundCube.uniforms),vertexShader:xa.backgroundCube.vertexShader,fragmentShader:xa.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(C,q,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=x,m.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(t3.makeRotationFromEuler(N.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(wy),m.material.toneMapped=Pt.getTransfer(x.colorSpace)!==Qt,(_!==x||g!==x.version||S!==r.toneMapping)&&(m.material.needsUpdate=!0,_=x,g=x.version,S=r.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null)):x&&x.isTexture&&(p===void 0&&(p=new qe(new pi(2,2),new yr({name:"BackgroundMaterial",uniforms:Go(xa.background.uniforms),vertexShader:xa.background.vertexShader,fragmentShader:xa.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=x,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Pt.getTransfer(x.colorSpace)!==Qt,x.matrixAutoUpdate===!0&&x.updateMatrix(),p.material.uniforms.uvTransform.value.copy(x.matrix),(_!==x||g!==x.version||S!==r.toneMapping)&&(p.material.needsUpdate=!0,_=x,g=x.version,S=r.toneMapping),p.layers.enableAll(),I.unshift(p,p.geometry,p.material,0,0,null))}function H(I,N){I.getRGB(of,yy(r)),i.buffers.color.setClear(of.r,of.g,of.b,N,u)}function O(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),b=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return h},setClearColor:function(I,N=1){h.set(I),d=N,H(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(I){d=I,H(h,d)},render:M,addToRenderList:U,dispose:O}}function i3(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=S(null);let u=l,h=!1;function d(V,$,k,le,ie){let Y=!1;const G=g(V,le,k,$);u!==G&&(u=G,m(u.object)),Y=b(V,le,k,ie),Y&&E(V,le,k,ie),ie!==null&&e.update(ie,r.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,O(V,$,k,le),ie!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function p(){return r.createVertexArray()}function m(V){return r.bindVertexArray(V)}function _(V){return r.deleteVertexArray(V)}function g(V,$,k,le){const ie=le.wireframe===!0;let Y=s[$.id];Y===void 0&&(Y={},s[$.id]=Y);const G=V.isInstancedMesh===!0?V.id:0;let Q=Y[G];Q===void 0&&(Q={},Y[G]=Q);let ne=Q[k.id];ne===void 0&&(ne={},Q[k.id]=ne);let he=ne[ie];return he===void 0&&(he=S(p()),ne[ie]=he),he}function S(V){const $=[],k=[],le=[];for(let ie=0;ie<i;ie++)$[ie]=0,k[ie]=0,le[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:k,attributeDivisors:le,object:V,attributes:{},index:null}}function b(V,$,k,le){const ie=u.attributes,Y=$.attributes;let G=0;const Q=k.getAttributes();for(const ne in Q)if(Q[ne].location>=0){const De=ie[ne];let ae=Y[ne];if(ae===void 0&&(ne==="instanceMatrix"&&V.instanceMatrix&&(ae=V.instanceMatrix),ne==="instanceColor"&&V.instanceColor&&(ae=V.instanceColor)),De===void 0||De.attribute!==ae||ae&&De.data!==ae.data)return!0;G++}return u.attributesNum!==G||u.index!==le}function E(V,$,k,le){const ie={},Y=$.attributes;let G=0;const Q=k.getAttributes();for(const ne in Q)if(Q[ne].location>=0){let De=Y[ne];De===void 0&&(ne==="instanceMatrix"&&V.instanceMatrix&&(De=V.instanceMatrix),ne==="instanceColor"&&V.instanceColor&&(De=V.instanceColor));const ae={};ae.attribute=De,De&&De.data&&(ae.data=De.data),ie[ne]=ae,G++}u.attributes=ie,u.attributesNum=G,u.index=le}function D(){const V=u.newAttributes;for(let $=0,k=V.length;$<k;$++)V[$]=0}function y(V){M(V,0)}function M(V,$){const k=u.newAttributes,le=u.enabledAttributes,ie=u.attributeDivisors;k[V]=1,le[V]===0&&(r.enableVertexAttribArray(V),le[V]=1),ie[V]!==$&&(r.vertexAttribDivisor(V,$),ie[V]=$)}function U(){const V=u.newAttributes,$=u.enabledAttributes;for(let k=0,le=$.length;k<le;k++)$[k]!==V[k]&&(r.disableVertexAttribArray(k),$[k]=0)}function H(V,$,k,le,ie,Y,G){G===!0?r.vertexAttribIPointer(V,$,k,ie,Y):r.vertexAttribPointer(V,$,k,le,ie,Y)}function O(V,$,k,le){D();const ie=le.attributes,Y=k.getAttributes(),G=$.defaultAttributeValues;for(const Q in Y){const ne=Y[Q];if(ne.location>=0){let he=ie[Q];if(he===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(he=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(he=V.instanceColor)),he!==void 0){const De=he.normalized,ae=he.itemSize,Re=e.get(he);if(Re===void 0)continue;const R=Re.buffer,J=Re.type,_e=Re.bytesPerElement,be=J===r.INT||J===r.UNSIGNED_INT||he.gpuType===Gm;if(he.isInterleavedBufferAttribute){const Se=he.data,ke=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,st=he.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ee=0;Ee<ne.locationSize;Ee++)M(ne.location+Ee,Se.meshPerAttribute);V.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ee=0;Ee<ne.locationSize;Ee++)y(ne.location+Ee);r.bindBuffer(r.ARRAY_BUFFER,R);for(let Ee=0;Ee<ne.locationSize;Ee++)H(ne.location+Ee,ae/ne.locationSize,J,De,ke*_e,(st+ae/ne.locationSize*Ee)*_e,be)}else{if(he.isInstancedBufferAttribute){for(let Se=0;Se<ne.locationSize;Se++)M(ne.location+Se,he.meshPerAttribute);V.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Se=0;Se<ne.locationSize;Se++)y(ne.location+Se);r.bindBuffer(r.ARRAY_BUFFER,R);for(let Se=0;Se<ne.locationSize;Se++)H(ne.location+Se,ae/ne.locationSize,J,De,ae*_e,ae/ne.locationSize*Se*_e,be)}}else if(G!==void 0){const De=G[Q];if(De!==void 0)switch(De.length){case 2:r.vertexAttrib2fv(ne.location,De);break;case 3:r.vertexAttrib3fv(ne.location,De);break;case 4:r.vertexAttrib4fv(ne.location,De);break;default:r.vertexAttrib1fv(ne.location,De)}}}}U()}function I(){q();for(const V in s){const $=s[V];for(const k in $){const le=$[k];for(const ie in le){const Y=le[ie];for(const G in Y)_(Y[G].object),delete Y[G];delete le[ie]}}delete s[V]}}function N(V){if(s[V.id]===void 0)return;const $=s[V.id];for(const k in $){const le=$[k];for(const ie in le){const Y=le[ie];for(const G in Y)_(Y[G].object),delete Y[G];delete le[ie]}}delete s[V.id]}function x(V){for(const $ in s){const k=s[$];for(const le in k){const ie=k[le];if(ie[V.id]===void 0)continue;const Y=ie[V.id];for(const G in Y)_(Y[G].object),delete Y[G];delete ie[V.id]}}}function C(V){for(const $ in s){const k=s[$],le=V.isInstancedMesh===!0?V.id:0,ie=k[le];if(ie!==void 0){for(const Y in ie){const G=ie[Y];for(const Q in G)_(G[Q].object),delete G[Q];delete ie[Y]}delete k[le],Object.keys(k).length===0&&delete s[$]}}}function q(){z(),h=!0,u!==l&&(u=l,m(u.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:q,resetDefaultState:z,dispose:I,releaseStatesOfGeometry:N,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:D,enableAttribute:y,disableUnusedAttributes:U}}function a3(r,e,i){let s;function l(p){s=p}function u(p,m){r.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,_){_!==0&&(r.drawArraysInstanced(s,p,m,_),i.update(m,s,_))}function d(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,_);let S=0;for(let b=0;b<_;b++)S+=m[b];i.update(S,s,1)}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function s3(r,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(x){return!(x!==Ma&&s.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(x){const C=x===Aa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ni&&x!==aa&&!C&&s.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function p(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(pt("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const b=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),M=r.getParameter(r.MAX_VERTEX_ATTRIBS),U=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),H=r.getParameter(r.MAX_VARYING_VECTORS),O=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=r.getParameter(r.MAX_SAMPLES),N=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:S,reversedDepthBuffer:g,maxTextures:b,maxVertexTextures:E,maxTextureSize:D,maxCubemapSize:y,maxAttributes:M,maxVertexUniforms:U,maxVaryings:H,maxFragmentUniforms:O,maxSamples:I,samples:N}}function r3(r){const e=this;let i=null,s=0,l=!1,u=!1;const h=new Fs,d=new _t,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,S){const b=g.length!==0||S||s!==0||l;return l=S,s=g.length,b},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,S){i=_(g,S,0)},this.setState=function(g,S,b){const E=g.clippingPlanes,D=g.clipIntersection,y=g.clipShadows,M=r.get(g);if(!l||E===null||E.length===0||u&&!y)u?_(null):m();else{const U=u?0:s,H=U*4;let O=M.clippingState||null;p.value=O,O=_(E,S,H,b);for(let I=0;I!==H;++I)O[I]=i[I];M.clippingState=O,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(g,S,b,E){const D=g!==null?g.length:0;let y=null;if(D!==0){if(y=p.value,E!==!0||y===null){const M=b+D*4,U=S.matrixWorldInverse;d.getNormalMatrix(U),(y===null||y.length<M)&&(y=new Float32Array(M));for(let H=0,O=b;H!==D;++H,O+=4)h.copy(g[H]).applyMatrix4(U,d),h.normal.toArray(y,O),y[O+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,y}}const lx=256,o3=3,l3=20,Ry=256,Cy=16,u3=3,c3=new j,f3=new At;class Of{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ay(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=c3}=u,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,S=p.autoClearColor,b=p.autoClearDepth,E=p.autoClearStencil,D=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,D===null&&(e.background=p.getClearColor(f3));const y=new n0(s,l,_);return y.position.copy(d),y.update(p,e),p.autoClear=g,p.autoClearColor=S,p.autoClearDepth=b,p.autoClearStencil=E,e.background=D,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(lx,Nf(e))}_fromTexture(e,i){e.mapping===Gs||e.mapping===Sr?this._setSize(e.image.length===0?lx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=Lf(e,!1,!1),s=Math.log2(e)-o3;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Lf(i,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=h3(),this._integrationMaterial=d3());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/Cy);for(let h=0;h<=s;h++){const d=Of.lodToRoughness(h,s);if(h>s-u3)u.roughness.value=d,this._cubeMapGenerator.render(e,h,this._integrationMaterial);else{const p=d>0?Math.log2(i)+.5*Math.log2(6/(Ry*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=p,this._cubeMapGenerator.render(e,h,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=p3());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._cubeMapGenerator.render(e,0,s),l.envMap.value=e.texture,this._cubeMapGenerator.render(u,0,s)}}function h3(){return qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ry}u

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
	`)}function d3(){return qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cy}},`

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
	`)}function p3(){return qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l3}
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
	`)}function m3(r){let e=new WeakMap,i=new WeakMap,s=null;function l(S,b=!1){return S==null?null:b?h(S):u(S)}function u(S){if(S&&S.isTexture){const b=S.mapping;if(b===_f||b===vf)if(e.has(S)){const E=e.get(S).texture;return d(E,S.mapping)}else{const E=S.image;if(E&&E.height>0){const D=new i0(E.height);return D.fromEquirectangularTexture(r,S),e.set(S,D),S.addEventListener("dispose",m),d(D.texture,S.mapping)}else return null}}return S}function h(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const b=S.mapping,E=b===_f||b===vf,D=b===Gs||b===Sr;if(E||D){let y=i.get(S);const M=y!==void 0?y.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==M)return s===null&&(s=new Of(r)),y=E?s.fromEquirectangular(S,y):s.fromCubemap(S,y),y.texture.pmremVersion=S.pmremVersion,i.set(S,y),y.texture;if(y!==void 0)return y.texture;{const U=S.image;return E&&U&&U.height>0||D&&U&&p(U)?(s===null&&(s=new Of(r)),y=E?s.fromEquirectangular(S):s.fromCubemap(S),y.texture.pmremVersion=S.pmremVersion,i.set(S,y),S.addEventListener("dispose",_),y.texture):null}}}return S}function d(S,b){return b===_f?S.mapping=Gs:b===vf&&(S.mapping=Sr),S}function p(S){let b=0;const E=6;for(let D=0;D<E;D++)S[D]!==void 0&&b++;return b===E}function m(S){const b=S.target;b.removeEventListener("dispose",m);const E=e.get(b);E!==void 0&&(e.delete(b),E.dispose())}function _(S){const b=S.target;b.removeEventListener("dispose",_);const E=i.get(b);E!==void 0&&(i.delete(b),E.dispose())}function g(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function g3(r){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=r.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&$a("WebGLRenderer: "+s+" extension not supported."),l}}}function _3(r,e,i,s){const l={},u=new WeakMap,h=new FinalizationRegistry(E=>delete l[E]);function d(E){p(E.target)}function p(E){E.index!==null&&e.remove(E.index);for(const y in E.attributes)e.remove(E.attributes[y]);E.removeEventListener("dispose",d),delete l[E.id],h.unregister(E);const D=u.get(E);D&&(e.remove(D),u.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,i.memory.geometries--}function m(E,D){return l[D.id]!==void 0||(D.addEventListener("dispose",d),l[D.id]=new WeakRef(D),h.register(D,D.id,D),i.memory.geometries++),D}function _(E){const D=E.attributes;for(const y in D)e.update(D[y],r.ARRAY_BUFFER)}function g(E){const D=E.index,y=E.attributes.position;let M=0;if(y===void 0)return;const U=D!==null?D.count:y.count-1,H=y.count>=65535?my:py,O=new H(Math.ceil(U/3)*6,1),I=O.array;if(D!==null){const x=D.array;M=D.version;for(let C=0,q=0;C<U;C+=3){const z=x[C+0],V=x[C+1],$=x[C+2];I[q++]=z,I[q++]=V,I[q++]=V,I[q++]=$,I[q++]=$,I[q++]=z}}else{M=y.version;for(let x=0,C=0;x<U;x+=3){const q=x+0,z=x+1,V=x+2;I[C++]=q,I[C++]=z,I[C++]=z,I[C++]=V,I[C++]=V,I[C++]=q}}O.version=M;const N=u.get(E);N&&e.remove(N),u.set(E,O)}function S(E){const D=u.get(E);if(D){const y=E.index;y!==null&&D.version<y.version&&g(E)}else g(E);return u.get(E)}function b(){for(const E in l){const D=l[E].deref();D!==void 0&&p(D)}}return{get:m,update:_,getWireframeAttribute:S,dispose:b}}function v3(r,e,i){let s;function l(g){s=g}let u,h;function d(g){u=g.type,h=g.bytesPerElement}function p(g,S){r.drawElements(s,S,u,g*h),i.update(S,s,1)}function m(g,S,b){b!==0&&(r.drawElementsInstanced(s,S,u,g*h,b),i.update(S,s,b))}function _(g,S,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,g,0,b);let D=0;for(let y=0;y<b;y++)D+=S[y];i.update(D,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function S3(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case r.TRIANGLES:i.triangles+=d*(u/3);break;case r.LINES:i.lines+=d*(u/2);break;case r.LINE_STRIP:i.lines+=d*(u-1);break;case r.LINE_LOOP:i.lines+=d*u;break;case r.POINTS:i.points+=d*u;break;default:Gt("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function x3(r,e,i){const s=new WeakMap,l=new hn;function u(h,d,p){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let S=s.get(d);if(S===void 0||S.count!==g){let z=function(){C.dispose(),s.delete(d),d.removeEventListener("dispose",z)};var b=z;S!==void 0&&S.texture.dispose();const E=d.morphAttributes.position!==void 0,D=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],H=d.morphAttributes.color||[];let O=0;E===!0&&(O=1),D===!0&&(O=2),y===!0&&(O=3);let I=d.attributes.position.count*O,N=1;I>e.maxTextureSize&&(N=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const x=new Float32Array(I*N*4*g),C=new hy(x,I,N,g);C.type=aa,C.needsUpdate=!0;const q=O*4;for(let V=0;V<g;V++){const $=M[V],k=U[V],le=H[V],ie=I*N*4*V;for(let Y=0;Y<$.count;Y++){const G=Y*q;E===!0&&(l.fromBufferAttribute($,Y),x[ie+G+0]=l.x,x[ie+G+1]=l.y,x[ie+G+2]=l.z,x[ie+G+3]=0),D===!0&&(l.fromBufferAttribute(k,Y),x[ie+G+4]=l.x,x[ie+G+5]=l.y,x[ie+G+6]=l.z,x[ie+G+7]=0),y===!0&&(l.fromBufferAttribute(le,Y),x[ie+G+8]=l.x,x[ie+G+9]=l.y,x[ie+G+10]=l.z,x[ie+G+11]=le.itemSize===4?l.w:1)}}S={count:g,texture:C,size:new mt(I,N)},s.set(d,S),d.addEventListener("dispose",z)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",h.morphTexture,i);else{let E=0;for(let y=0;y<m.length;y++)E+=m[y];const D=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(r,"morphTargetBaseInfluence",D),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",S.size)}return{update:u}}function y3(r,e,i,s,l){let u=new WeakMap;function h(m){const _=l.render.frame,g=m.geometry,S=e.get(m,g);if(u.get(S)!==_&&(e.update(S),u.set(S,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==_&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),u.set(m,_))),m.isSkinnedMesh){const b=m.skeleton;u.get(b)!==_&&(b.update(),u.set(b,_))}return S}function d(){u=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:h,dispose:d}}const M3={[qx]:"LINEAR_TONE_MAPPING",[Yx]:"REINHARD_TONE_MAPPING",[Zx]:"CINEON_TONE_MAPPING",[Hm]:"ACES_FILMIC_TONE_MAPPING",[Kx]:"AGX_TONE_MAPPING",[Qx]:"NEUTRAL_TONE_MAPPING",[jx]:"CUSTOM_TONE_MAPPING"};function b3(r,e,i,s,l,u){const h=new Ea(e,i,{type:r,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const _=new Ui;_.setAttribute("position",new zn([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new zn([0,2,0,0,2,0],2));const g=new rT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new qe(_,g),b=new Ey(-1,1,1,-1,0,1);let E=null,D=null,y=!1,M,U=null,H=[],O=!1,I=performance.now();this.setSize=function(N,x){h.setSize(N,x),d!==null&&d.setSize(N,x),p!==null&&p.setSize(N,x);for(let C=0;C<H.length;C++){const q=H[C];q.setSize&&q.setSize(N,x)}},this.setEffects=function(N){H=N,O=H.length>0&&H[0].isRenderPass===!0;const x=h.width,C=h.height;H.length>0&&d===null&&(d=new Ea(x,C,{type:Aa,depthBuffer:!1,stencilBuffer:!1}),p=new Ea(x,C,{type:Aa,depthBuffer:!1,stencilBuffer:!1}));const q=l===!0&&H.some(z=>z.needsDepthTexture===!0);q!==(h.depthTexture!==null)&&(q===!0&&m===null&&(m=new Fo(x,C),u===!0&&(m.format=ja,m.type=Bo)),h.dispose(),h.depthTexture=q?m:null,h.resolveDepthBuffer=q,h.storeMultisampledDepthBuffer=q);for(let z=0;z<H.length;z++){const V=H[z];V.setSize&&V.setSize(x,C),q&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(m)}},this.begin=function(N,x){if(y||N.toneMapping===es&&H.length===0)return!1;if(U=x,x!==null){const C=x.width,q=x.height;(h.width!==C||h.height!==q)&&this.setSize(C,q)}return O===!1&&N.setRenderTarget(h),M=N.toneMapping,N.toneMapping=es,!0},this.hasRenderPass=function(){return O},this.end=function(N){N.toneMapping=M,y=!0;const x=performance.now(),C=(x-I)/1e3;I=x;let q=h,z=d;for(let V=0;V<H.length;V++){const $=H[V];$.enabled!==!1&&($.render(N,z,q,C),$.needsSwap!==!1&&(q=z,z=z===d?p:d))}if(E!==N.outputColorSpace||D!==N.toneMapping){E=N.outputColorSpace,D=N.toneMapping,g.defines={},Pt.getTransfer(E)===Qt&&(g.defines.SRGB_TRANSFER="");const V=M3[D];V&&(g.defines[V]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=q.texture,N.setRenderTarget(U),N.render(S,b),U=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),_.dispose(),g.dispose()}}const Dy=new Jn,Ny=new Fo(1,1),Uy=new Sy(1),Ly=new hy,Oy=new OE,Py=new vy,ux=[],cx=[],fx=new Float32Array(16),hx=new Float32Array(9),dx=new Float32Array(4);function Yo(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let u=ux[l];if(u===void 0&&(u=new Float32Array(l),ux[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,r[h].toArray(u,d)}return u}function Nn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function Un(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function Hf(r,e){let i=cx[e];i===void 0&&(i=new Int32Array(e),cx[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function E3(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function T3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;r.uniform2fv(this.addr,e),Un(i,e)}}function A3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Nn(i,e))return;r.uniform3fv(this.addr,e),Un(i,e)}}function w3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;r.uniform4fv(this.addr,e),Un(i,e)}}function R3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),Un(i,e)}else{if(Nn(i,s))return;dx.set(s),r.uniformMatrix2fv(this.addr,!1,dx),Un(i,s)}}function C3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),Un(i,e)}else{if(Nn(i,s))return;hx.set(s),r.uniformMatrix3fv(this.addr,!1,hx),Un(i,s)}}function D3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),Un(i,e)}else{if(Nn(i,s))return;fx.set(s),r.uniformMatrix4fv(this.addr,!1,fx),Un(i,s)}}function N3(r,e){const i=this.cache;e=Number(e),i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function U3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;r.uniform2iv(this.addr,e),Un(i,e)}}function L3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Nn(i,e))return;r.uniform3iv(this.addr,e),Un(i,e)}}function O3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;r.uniform4iv(this.addr,e),Un(i,e)}}function P3(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function I3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;r.uniform2uiv(this.addr,e),Un(i,e)}}function z3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Nn(i,e))return;r.uniform3uiv(this.addr,e),Un(i,e)}}function B3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;r.uniform4uiv(this.addr,e),Un(i,e)}}function Gf(r){return r.version===0&&(r.compareFunction=ly,r.needsUpdate=!0),r}function F3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?u=Gf(Ny):u=Dy,i.setTexture2D(e||u,l)}function H3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Oy,l)}function G3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_CUBE_SHADOW?u=Gf(Uy):u=Py,i.setTextureCube(e||u,l)}function V3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Ly,l)}function k3(r){switch(r){case 5126:return E3;case 35664:return T3;case 35665:return A3;case 35666:return w3;case 35674:return R3;case 35675:return C3;case 35676:return D3;case 5124:case 35670:return N3;case 35667:case 35671:return U3;case 35668:case 35672:return L3;case 35669:case 35673:return O3;case 5125:return P3;case 36294:return I3;case 36295:return z3;case 36296:return B3;case 35678:case 36198:case 36298:case 36306:case 35682:return F3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return G3;case 36289:case 36303:case 36311:case 36292:return V3}}function X3(r,e){r.uniform1fv(this.addr,e)}function W3(r,e){const i=Yo(e,this.size,2);r.uniform2fv(this.addr,i)}function q3(r,e){const i=Yo(e,this.size,3);r.uniform3fv(this.addr,i)}function Y3(r,e){const i=Yo(e,this.size,4);r.uniform4fv(this.addr,i)}function Z3(r,e){const i=Yo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function j3(r,e){const i=Yo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function K3(r,e){const i=Yo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function Q3(r,e){r.uniform1iv(this.addr,e)}function J3(r,e){r.uniform2iv(this.addr,e)}function $3(r,e){r.uniform3iv(this.addr,e)}function ew(r,e){r.uniform4iv(this.addr,e)}function tw(r,e){r.uniform1uiv(this.addr,e)}function nw(r,e){r.uniform2uiv(this.addr,e)}function iw(r,e){r.uniform3uiv(this.addr,e)}function aw(r,e){r.uniform4uiv(this.addr,e)}function sw(r,e,i){const s=this.cache,l=e.length,u=Hf(i,l);Nn(s,u)||(r.uniform1iv(this.addr,u),Un(s,u));let h;this.type===r.SAMPLER_2D_SHADOW?h=Gf(Ny):h=Dy;for(let d=0;d!==l;++d)i.setTexture2D(e[d]||h,u[d])}function rw(r,e,i){const s=this.cache,l=e.length,u=Hf(i,l);Nn(s,u)||(r.uniform1iv(this.addr,u),Un(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Oy,u[h])}function ow(r,e,i){const s=this.cache,l=e.length,u=Hf(i,l);Nn(s,u)||(r.uniform1iv(this.addr,u),Un(s,u));let h;this.type===r.SAMPLER_CUBE_SHADOW?h=Gf(Uy):h=Py;for(let d=0;d!==l;++d)i.setTextureCube(e[d]||h,u[d])}function lw(r,e,i){const s=this.cache,l=e.length,u=Hf(i,l);Nn(s,u)||(r.uniform1iv(this.addr,u),Un(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Ly,u[h])}function uw(r){switch(r){case 5126:return X3;case 35664:return W3;case 35665:return q3;case 35666:return Y3;case 35674:return Z3;case 35675:return j3;case 35676:return K3;case 5124:case 35670:return Q3;case 35667:case 35671:return J3;case 35668:case 35672:return $3;case 35669:case 35673:return ew;case 5125:return tw;case 36294:return nw;case 36295:return iw;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return sw;case 35679:case 36299:case 36307:return rw;case 35680:case 36300:case 36308:case 36293:return ow;case 36289:case 36303:case 36311:case 36292:return lw}}class cw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=k3(i.type)}}class fw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=uw(i.type)}}class hw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const kp=/(\w+)(\])?(\[|\.)?/g;function px(r,e){r.seq.push(e),r.map[e.id]=e}function dw(r,e,i){const s=r.name,l=s.length;for(kp.lastIndex=0;;){const u=kp.exec(s),h=kp.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){px(i,m===void 0?new cw(d,r,e):new fw(d,r,e));break}else{let g=i.map[d];g===void 0&&(g=new hw(d),px(i,g)),i=g}}}class bf{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=e.getActiveUniform(i,h),p=e.getUniformLocation(i,d.name);dw(d,p,this)}const l=[],u=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(h):u.push(h);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function mx(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const pw=37297;let mw=0;function gw(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const gx=new _t;function _w(r){Pt._getMatrix(gx,Pt.workingColorSpace,r);const e=`mat3( ${gx.elements.map(i=>i.toFixed(4))} )`;switch(Pt.getTransfer(r)){case Rf:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function _x(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),u=(r.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+gw(r.getShaderSource(e),d)}else return u}function vw(r,e){const i=_w(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Sw={[qx]:"Linear",[Yx]:"Reinhard",[Zx]:"Cineon",[Hm]:"ACESFilmic",[Kx]:"AgX",[Qx]:"Neutral",[jx]:"Custom"};function xw(r,e){const i=Sw[e];return i===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const lf=new j;function yw(){Pt.getLuminanceCoefficients(lf);const r=lf.x.toFixed(4),e=lf.y.toFixed(4),i=lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jl).join(`
`)}function bw(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function Ew(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=r.getActiveAttrib(e,l),h=u.name;let d=1;u.type===r.FLOAT_MAT2&&(d=2),u.type===r.FLOAT_MAT3&&(d=3),u.type===r.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:r.getAttribLocation(e,h),locationSize:d}}return i}function Jl(r){return r!==""}function vx(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sx(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pm(r){return r.replace(Tw,Aw)}function Aw(r,e){const i=wt[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pm(i)}const ww=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xx(r){return r.replace(ww,Rw)}function Rw(r,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function yx(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Cw={[gf]:"SHADOWMAP_TYPE_PCF",[Ql]:"SHADOWMAP_TYPE_VSM"};function Dw(r){return Cw[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Nw={[Sr]:"ENVMAP_MODE_REFRACTION"};function Uw(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Nw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lw={[Wx]:"ENVMAP_BLENDING_MULTIPLY",[$b]:"ENVMAP_BLENDING_MIX",[eE]:"ENVMAP_BLENDING_ADD"};function Ow(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Lw[r.combine]||"ENVMAP_BLENDING_NONE"}function Pw(r,e,i,s){const l=r.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=Dw(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=Uw(i),g=Ow(i),S=Mw(i),b=bw(u),E=l.createProgram();let D,y,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Jl).join(`
`),D.length>0&&(D+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Jl).join(`
`),y.length>0&&(y+=`
`)):(D=[yx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jl).join(`
`),y=[yx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==es?"#define TONE_MAPPING":"",i.toneMapping!==es?wt.tonemapping_pars_fragment:"",i.toneMapping!==es?xw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,vw("linearToOutputTexel",i.outputColorSpace),yw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Jl).join(`
`)),h=Pm(h),h=vx(h,i),h=Sx(h,i),d=Pm(d),d=vx(d,i),d=Sx(d,i),h=xx(h),d=xx(d),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,D=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,y=["#define varying in",i.glslVersion===ES?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ES?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const U=M+D+h,H=M+y+d,O=mx(l,l.VERTEX_SHADER,U),I=mx(l,l.FRAGMENT_SHADER,H);l.attachShader(E,O),l.attachShader(E,I),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function N(z){if(r.debug.checkShaderErrors){const V=l.getProgramInfoLog(E)||"",$=l.getShaderInfoLog(O)||"",k=l.getShaderInfoLog(I)||"",le=V.trim(),ie=$.trim(),Y=k.trim();let G=!0,Q=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,E,O,I);else{const ne=_x(l,O,"vertex"),he=_x(l,I,"fragment");Gt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+le+`
`+ne+`
`+he)}else le!==""?pt("WebGLProgram: Program Info Log:",le):(ie===""||Y==="")&&(Q=!1);Q&&(z.diagnostics={runnable:G,programLog:le,vertexShader:{log:ie,prefix:D},fragmentShader:{log:Y,prefix:y}})}l.deleteShader(O),l.deleteShader(I),x=new bf(l,E),C=Ew(l,E)}let x;this.getUniforms=function(){return x===void 0&&N(this),x};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let q=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=l.getProgramParameter(E,pw)),q},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=mw++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=O,this.fragmentShader=I,this}let Iw=0;class zw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new Bw(e),i.set(e,s)),s}}class Bw{constructor(e){this.id=Iw++,this.code=e,this.usedTimes=0}}function Fw(r){return r===xr||r===Tf||r===Af}function Hw(r,e,i,s,l,u){const h=new Qm,d=new zw,p=new Set,m=[],_=new Map,g=s.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(x){return p.add(x),x===0?"uv":`uv${x}`}function E(x,C,q,z,V,$){const k=z.fog,le=V.geometry,ie=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||ie,Y),Q=S[x.type];let ne=s.precision;x.precision!==null&&(ne=s.getMaxPrecision(x.precision),ne!==x.precision&&pt("WebGLProgram.getParameters:",x.precision,"not supported, using",ne,"instead."));const he=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,De=he!==void 0?he.length:0;let ae=0;le.morphAttributes.position!==void 0&&(ae=1),le.morphAttributes.normal!==void 0&&(ae=2),le.morphAttributes.color!==void 0&&(ae=3);let Re,R,J,_e;if(Q){const Xe=xa[Q];Re=Xe.vertexShader,R=Xe.fragmentShader}else{Re=x.vertexShader,R=x.fragmentShader;const Xe=d.getVertexShaderStage(x),Mt=d.getFragmentShaderStage(x);d.update(x,Xe,Mt),J=Xe.id,_e=Mt.id}const be=r.getRenderTarget(),Se=r.state.buffers.depth.getReversed(),ke=V.isInstancedMesh===!0,st=V.isBatchedMesh===!0,Ee=!!x.map,me=!!x.matcap,et=!!G,lt=et&&G.isPMREMTexture===!0,Jt=!!x.aoMap,Ft=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,vn=!!x.displacementMap,pn=!!x.emissiveMap,Sn=!!x.metalnessMap,Bn=!!x.roughnessMap,Fn=x.anisotropy>0,Z=x.clearcoat>0,Yn=x.diffuseRoughness>0,qt=x.dispersion>0,$t=x.retroreflectivity>0,Pe=x.iridescence>0,en=x.sheen>0,ut=x.transmission>0,ht=Fn&&!!x.anisotropyMap,L=Z&&!!x.clearcoatMap,A=Z&&!!x.clearcoatNormalMap,re=Z&&!!x.clearcoatRoughnessMap,Ae=Yn&&!!x.diffuseRoughnessMap,ye=Pe&&!!x.iridescenceMap,Ue=Pe&&!!x.iridescenceThicknessMap,Ie=en&&!!x.sheenColorMap,pe=en&&!!x.sheenRoughnessMap,ve=!!x.specularMap,Le=!!x.specularColorMap,je=!!x.specularIntensityMap,F=ut&&!!x.transmissionMap,ge=ut&&!!x.thicknessMap,we=!!x.gradientMap,Ce=!!x.alphaMap,Be=x.alphaTest>0,ze=!!x.alphaHash,$e=!!x.extensions;let Te=es;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Te=r.toneMapping);const at=lt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,tt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Re,fragmentShader:R,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ne,batching:st,batchingColor:st&&V._colorsTexture!==null,instancing:ke,instancingColor:ke&&V.instanceColor!==null,instancingMorph:ke&&V.morphTexture!==null,outputColorSpace:be===null?r.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ee,matcap:me,envMap:et,envMapMode:et&&G.mapping,envMapPMREM:lt,envMapMaxLod:lt?at.length-1:null,envMapSize:lt?at[0].width:null,aoMap:Jt,lightMap:Ft,bumpMap:Xt,normalMap:ct,displacementMap:vn,emissiveMap:pn,normalMapObjectSpace:ct&&x.normalMapType===iE,normalMapTangentSpace:ct&&x.normalMapType===Um,packedNormalMap:ct&&x.normalMapType===Um&&Fw(x.normalMap.format),metalnessMap:Sn,roughnessMap:Bn,anisotropy:Fn,anisotropyMap:ht,clearcoat:Z,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:re,diffuseRoughness:Yn,diffuseRoughnessMap:Ae,dispersion:qt,retroreflection:$t,iridescence:Pe,iridescenceMap:ye,iridescenceThicknessMap:Ue,sheen:en,sheenColorMap:Ie,sheenRoughnessMap:pe,specularMap:ve,specularColorMap:Le,specularIntensityMap:je,transmission:ut,transmissionMap:F,thicknessMap:ge,gradientMap:we,opaque:x.transparent===!1&&x.blending===$l&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Be,alphaHash:ze,combine:x.combine,mapUv:Ee&&b(x.map.channel),aoMapUv:Jt&&b(x.aoMap.channel),lightMapUv:Ft&&b(x.lightMap.channel),bumpMapUv:Xt&&b(x.bumpMap.channel),normalMapUv:ct&&b(x.normalMap.channel),displacementMapUv:vn&&b(x.displacementMap.channel),emissiveMapUv:pn&&b(x.emissiveMap.channel),metalnessMapUv:Sn&&b(x.metalnessMap.channel),roughnessMapUv:Bn&&b(x.roughnessMap.channel),anisotropyMapUv:ht&&b(x.anisotropyMap.channel),clearcoatMapUv:L&&b(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&b(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&b(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&b(x.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&b(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&b(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&b(x.sheenColorMap.channel),sheenRoughnessMapUv:pe&&b(x.sheenRoughnessMap.channel),specularMapUv:ve&&b(x.specularMap.channel),specularColorMapUv:Le&&b(x.specularColorMap.channel),specularIntensityMapUv:je&&b(x.specularIntensityMap.channel),transmissionMapUv:F&&b(x.transmissionMap.channel),thicknessMapUv:ge&&b(x.thicknessMap.channel),alphaMapUv:Ce&&b(x.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(ct||Fn),vertexNormals:!!le.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!le.attributes.uv&&(Ee||Ce),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||le.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Se,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:le.attributes.position!==void 0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:ae,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&q.length>0,shadowMapType:r.shadowMap.type,toneMapping:Te,decodeVideoTexture:Ee&&x.map.isVideoTexture===!0&&Pt.getTransfer(x.map.colorSpace)===Qt,decodeVideoTextureEmissive:pn&&x.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(x.emissiveMap.colorSpace)===Qt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ri,flipSided:x.side===vi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=p.has(1),tt.vertexUv2s=p.has(2),tt.vertexUv3s=p.has(3),p.clear(),tt}function D(x){const C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(const q in x.defines)C.push(q),C.push(x.defines[q]);return x.isRawShaderMaterial===!1&&(y(C,x),M(C,x)),C.push(x.customProgramCacheKey),C.join()}function y(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function M(x,C){h.disableAll(),C.instancing&&h.enable(0),C.instancingColor&&h.enable(1),C.instancingMorph&&h.enable(2),C.matcap&&h.enable(3),C.envMap&&h.enable(4),C.normalMapObjectSpace&&h.enable(5),C.normalMapTangentSpace&&h.enable(6),C.clearcoat&&h.enable(7),C.iridescence&&h.enable(8),C.alphaTest&&h.enable(9),C.vertexColors&&h.enable(10),C.vertexAlphas&&h.enable(11),C.vertexUv1s&&h.enable(12),C.vertexUv2s&&h.enable(13),C.vertexUv3s&&h.enable(14),C.vertexTangents&&h.enable(15),C.anisotropy&&h.enable(16),C.alphaHash&&h.enable(17),C.batching&&h.enable(18),C.dispersion&&h.enable(19),C.retroreflection&&h.enable(24),C.diffuseRoughness&&h.enable(25),C.batchingColor&&h.enable(20),C.gradientMap&&h.enable(21),C.packedNormalMap&&h.enable(22),C.vertexNormals&&h.enable(23),x.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),C.numLightProbeGrids>0&&h.enable(22),C.hasPositionAttribute&&h.enable(23),x.push(h.mask)}function U(x){const C=S[x.type];let q;if(C){const z=xa[C];q=iT.clone(z.uniforms)}else q=x.uniforms;return q}function H(x,C){let q=_.get(C);return q!==void 0?++q.usedTimes:(q=new Pw(r,C,x,l),m.push(q),_.set(C,q)),q}function O(x){if(--x.usedTimes===0){const C=m.indexOf(x);m[C]=m[m.length-1],m.pop(),_.delete(x.cacheKey),x.destroy()}}function I(x){d.remove(x)}function N(){d.dispose()}return{getParameters:E,getProgramCacheKey:D,getUniforms:U,acquireProgram:H,releaseProgram:O,releaseShaderCache:I,programs:m,dispose:N}}function Gw(){let r=new WeakMap;function e(h){return r.has(h)}function i(h){let d=r.get(h);return d===void 0&&(d={},r.set(h,d)),d}function s(h){r.delete(h)}function l(h,d,p){r.get(h)[d]=p}function u(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function Vw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Mx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function bx(){const r=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(S){let b=0;return S.isInstancedMesh&&(b+=2),S.isSkinnedMesh&&(b+=1),b}function d(S,b,E,D,y,M){let U=r[e];return U===void 0?(U={id:S.id,object:S,geometry:b,material:E,materialVariant:h(S),groupOrder:D,renderOrder:S.renderOrder,z:y,group:M},r[e]=U):(U.id=S.id,U.object=S,U.geometry=b,U.material=E,U.materialVariant=h(S),U.groupOrder=D,U.renderOrder=S.renderOrder,U.z=y,U.group=M),e++,U}function p(S,b,E,D,y,M,U){U.reversedDepth===!0&&(y=-y);const H=d(S,b,E,D,y,M);E.transmission>0?s.push(H):E.transparent===!0?l.push(H):i.push(H)}function m(S,b,E,D,y,M){const U=d(S,b,E,D,y,M);E.transmission>0?s.unshift(U):E.transparent===!0?l.unshift(U):i.unshift(U)}function _(S,b){i.length>1&&i.sort(S||Vw),s.length>1&&s.sort(b||Mx),l.length>1&&l.sort(b||Mx)}function g(){for(let S=e,b=r.length;S<b;S++){const E=r[S];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:g,sort:_}}function kw(){let r=new WeakMap;function e(s,l){const u=r.get(s);let h;return u===void 0?(h=new bx,r.set(s,[h])):l>=u.length?(h=new bx,u.push(h)):h=u[l],h}function i(){r=new WeakMap}return{get:e,dispose:i}}function Xw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new j,color:new At};break;case"SpotLight":i={position:new j,direction:new j,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new j,color:new At,distance:0,decay:0};break;case"HemisphereLight":i={direction:new j,skyColor:new At,groundColor:new At};break;case"RectAreaLight":i={color:new At,position:new j,halfWidth:new j,halfHeight:new j};break}return r[e.id]=i,i}}}function Ww(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let qw=0;function Yw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Zw(r){const e=new Xw,i=Ww(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new j,u=new un,h=new un;function d(m){let _=0,g=0,S=0,b=0,E=0,D=0,y=0,M=0,U=0,H=0,O=0,I=0,N=0,x=0,C=0,q=0;m.sort(Yw);for(let V=0,$=m.length;V<$;V++){const k=m[V],le=k.color,ie=k.intensity,Y=k.distance;let G=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===xr?G=k.shadow.map.texture:G=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)_+=le.r*ie,g+=le.g*ie,S+=le.b*ie;else if(k.isSunLight){const Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ne=k.shadow,he=i.get(k);he.shadowIntensity=ne.intensity,he.shadowBias=ne.bias,he.shadowNormalBias=ne.normalBias,he.shadowRadius=ne.radius,he.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),s.sunShadow[E]=he,s.sunShadowMap[E]=G;const De=ne.getViewportCount();for(let ae=0;ae<De;ae++)s.sunShadowMatrix[D+ae]=ne.getMatrix(ae),s.sunShadowCascade[D+ae]=ne._cascadeData[ae];D+=De,E++}s.sun[b]=Q,b++}else if(k.isDirectionalLight){const Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ne=k.shadow,he=i.get(k);he.shadowIntensity=ne.intensity,he.shadowBias=ne.bias,he.shadowNormalBias=ne.normalBias,he.shadowRadius=ne.radius,he.shadowMapSize=ne.mapSize,s.directionalShadow[y]=he,s.directionalShadowMap[y]=G,s.directionalShadowMatrix[y]=k.shadow.matrix,I++}s.directional[y]=Q,y++}else if(k.isSpotLight){const Q=e.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(le).multiplyScalar(ie),Q.distance=Y,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,s.spot[U]=Q;const ne=k.shadow;if(k.map&&(s.spotLightMap[C]=k.map,C++,ne.updateMatrices(k),k.castShadow&&q++),s.spotLightMatrix[U]=ne.matrix,k.castShadow){const he=i.get(k);he.shadowIntensity=ne.intensity,he.shadowBias=ne.bias,he.shadowNormalBias=ne.normalBias,he.shadowRadius=ne.radius,he.shadowMapSize=ne.mapSize,s.spotShadow[U]=he,s.spotShadowMap[U]=G,x++}U++}else if(k.isRectAreaLight){const Q=e.get(k);Q.color.copy(le).multiplyScalar(ie),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),s.rectArea[H]=Q,H++}else if(k.isPointLight){const Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){const ne=k.shadow,he=i.get(k);he.shadowIntensity=ne.intensity,he.shadowBias=ne.bias,he.shadowNormalBias=ne.normalBias,he.shadowRadius=ne.radius,he.shadowMapSize=ne.mapSize,he.shadowCameraNear=ne.camera.near,he.shadowCameraFar=ne.camera.far,s.pointShadow[M]=he,s.pointShadowMap[M]=G,s.pointShadowMatrix[M]=k.shadow.matrix,N++}s.point[M]=Q,M++}else if(k.isHemisphereLight){const Q=e.get(k);Q.skyColor.copy(k.color).multiplyScalar(ie),Q.groundColor.copy(k.groundColor).multiplyScalar(ie),s.hemi[O]=Q,O++}}H>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=We.LTC_FLOAT_1,s.rectAreaLTC2=We.LTC_FLOAT_2):(s.rectAreaLTC1=We.LTC_HALF_1,s.rectAreaLTC2=We.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=S;const z=s.hash;(z.sunLength!==b||z.directionalLength!==y||z.pointLength!==M||z.spotLength!==U||z.rectAreaLength!==H||z.hemiLength!==O||z.numSunShadows!==E||z.numDirectionalShadows!==I||z.numPointShadows!==N||z.numSpotShadows!==x||z.numSpotMaps!==C)&&(s.sun.length=b,s.directional.length=y,s.spot.length=U,s.rectArea.length=H,s.point.length=M,s.hemi.length=O,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=D,s.sunShadowCascade.length=D,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=N,s.pointShadowMap.length=N,s.pointShadowMatrix.length=N,s.spotShadow.length=x,s.spotShadowMap.length=x,s.spotLightMatrix.length=x+C-q,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=q,z.sunLength=b,z.directionalLength=y,z.pointLength=M,z.spotLength=U,z.rectAreaLength=H,z.hemiLength=O,z.numSunShadows=E,z.numDirectionalShadows=I,z.numPointShadows=N,z.numSpotShadows=x,z.numSpotMaps=C,s.version=qw++)}function p(m,_){let g=0,S=0,b=0,E=0,D=0,y=0;const M=_.matrixWorldInverse;for(let U=0,H=m.length;U<H;U++){const O=m[U];if(O.isSunLight){const I=s.sun[g];I.direction.setFromMatrixPosition(O.matrixWorld),I.direction.transformDirection(M),g++}else if(O.isDirectionalLight){const I=s.directional[S];I.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),S++}else if(O.isSpotLight){const I=s.spot[E];I.position.setFromMatrixPosition(O.matrixWorld),I.position.applyMatrix4(M),I.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),E++}else if(O.isRectAreaLight){const I=s.rectArea[D];I.position.setFromMatrixPosition(O.matrixWorld),I.position.applyMatrix4(M),h.identity(),u.copy(O.matrixWorld),u.premultiply(M),h.extractRotation(u),I.halfWidth.set(O.width*.5,0,0),I.halfHeight.set(0,O.height*.5,0),I.halfWidth.applyMatrix4(h),I.halfHeight.applyMatrix4(h),D++}else if(O.isPointLight){const I=s.point[b];I.position.setFromMatrixPosition(O.matrixWorld),I.position.applyMatrix4(M),b++}else if(O.isHemisphereLight){const I=s.hemi[y];I.direction.setFromMatrixPosition(O.matrixWorld),I.direction.transformDirection(M),y++}}}return{setup:d,setupView:p,state:s}}function Ex(r){const e=new Zw(r),i=[],s=[],l=[];function u(g){_.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function p(){e.setup(i),l.sort((g,S)=>g.priority-S.priority||g.id-S.id)}function m(g){e.setupView(i,g)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:_,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function jw(r){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new Ex(r),e.set(l,[d])):u>=h.length?(d=new Ex(r),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const Kw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qw=`uniform sampler2D shadow_pass;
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
}`,Jw=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],$w=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Tx=new un,Kl=new j,Xp=new j;function eR(r,e,i){let s=new uu;const l=new mt,u=new mt,h=new hn,d=new oT,p=new lT,m={},_=i.maxTextureSize,g={[is]:vi,[vi]:is,[ri]:ri},S=new yr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Kw,fragmentShader:Qw}),b=S.clone();b.defines.HORIZONTAL_PASS=1;const E=new Ui;E.setAttribute("position",new ns(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new qe(E,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gf;let M=this.type;this.render=function(N,x,C){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;this.type===Vx&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gf);const q=r.getRenderTarget(),z=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),$=r.state;$.setBlending(Oo),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const k=M!==this.type;k&&x.traverse(function(le){le.material&&(Array.isArray(le.material)?le.material.forEach(ie=>ie.needsUpdate=!0):le.material.needsUpdate=!0)});for(let le=0,ie=N.length;le<ie;le++){const Y=N[le],G=Y.shadow;if(G===void 0){pt("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const Q=G.getFrameExtents();l.multiply(Q),u.copy(G.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/Q.x),l.x=u.x*Q.x,G.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/Q.y),l.y=u.y*Q.y,G.mapSize.y=u.y));const ne=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ne,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ql){if(Y.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ea(l.x,l.y,{format:xr,type:Aa,minFilter:_i,magFilter:_i,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Fo(l.x,l.y,aa),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=as,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn}else Y.isPointLight?(G.map=new i0(l.x),G.map.depthTexture=new Sy(l.x,Ta)):(G.map=new Ea(l.x,l.y),G.map.depthTexture=new Fo(l.x,l.y,Ta)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=as,this.type===gf?(G.map.depthTexture.compareFunction=ne?oy:ry,G.map.depthTexture.minFilter=_i,G.map.depthTexture.magFilter=_i):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const he=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,C);const De=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:C.layers;for(let ae=0;ae<he;ae++){const Re=G.getCamera(ae);if(Y.isPointLight){const R=G.camera,J=G.matrix,_e=Y.distance||R.far;_e!==R.far&&(R.far=_e,R.updateProjectionMatrix()),Kl.setFromMatrixPosition(Y.matrixWorld),R.position.copy(Kl),Xp.copy(R.position),Xp.add(Jw[ae]),R.up.copy($w[ae]),R.lookAt(Xp),R.updateMatrixWorld(),J.makeTranslation(-Kl.x,-Kl.y,-Kl.z),Tx.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Tx,R.coordinateSystem,R.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,ae),r.clear();else{ae===0&&(r.setRenderTarget(G.map),r.clear());const R=G.getViewport(ae);h.set(u.x*R.x,u.y*R.y,u.x*R.z,u.y*R.w),$.viewport(h)}s=G.getFrustum(ae),O(x,C,Re,Y,De,this.type)}G.isPointLightShadow!==!0&&this.type===Ql&&U(G,C),G.needsUpdate=!1}M=this.type,y.needsUpdate=!1,r.setRenderTarget(q,z,V)};function U(N,x){const C=e.update(D);S.defines.VSM_SAMPLES!==N.blurSamples&&(S.defines.VSM_SAMPLES=N.blurSamples,b.defines.VSM_SAMPLES=N.blurSamples,S.needsUpdate=!0,b.needsUpdate=!0),N.mapPass===null?N.mapPass=new Ea(l.x,l.y,{format:xr,type:Aa}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),S.uniforms.shadow_pass.value=N.map.depthTexture,S.uniforms.resolution.value.set(N.map.width,N.map.height),S.uniforms.radius.value=N.radius,r.setRenderTarget(N.mapPass),r.clear(),r.renderBufferDirect(x,null,C,S,D,null),b.uniforms.shadow_pass.value=N.mapPass.texture,b.uniforms.resolution.value.set(N.map.width,N.map.height),b.uniforms.radius.value=N.radius,r.setRenderTarget(N.map),r.clear(),r.renderBufferDirect(x,null,C,b,D,null)}function H(N,x,C,q){let z=null;const V=C.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(V!==void 0)z=V;else if(z=C.isPointLight===!0?p:d,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const $=z.uuid,k=x.uuid;let le=m[$];le===void 0&&(le={},m[$]=le);let ie=le[k];ie===void 0&&(ie=z.clone(),le[k]=ie,x.addEventListener("dispose",I)),z=ie}if(z.visible=x.visible,z.wireframe=x.wireframe,q===Ql?z.side=x.shadowSide!==null?x.shadowSide:x.side:z.side=x.shadowSide!==null?x.shadowSide:g[x.side],z.alphaMap=x.alphaMap,z.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,z.map=x.map,z.clipShadows=x.clipShadows,z.clippingPlanes=x.clippingPlanes,z.clipIntersection=x.clipIntersection,z.displacementMap=x.displacementMap,z.displacementScale=x.displacementScale,z.displacementBias=x.displacementBias,z.wireframeLinewidth=x.wireframeLinewidth,z.linewidth=x.linewidth,C.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const $=r.properties.get(z);$.light=C}return z}function O(N,x,C,q,z,V){if(N.visible===!1)return;if(N.layers.test(z)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&V===Ql)&&(!N.frustumCulled||N.intersectsFrustum(s))){N.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,N.matrixWorld);const le=e.update(N),ie=N.material;if(Array.isArray(ie)){const Y=le.groups;for(let G=0,Q=Y.length;G<Q;G++){const ne=Y[G],he=ie[ne.materialIndex];if(he&&he.visible){const De=H(N,he,q,V);N.onBeforeShadow(r,N,x,C,le,De,ne),r.renderBufferDirect(C,null,le,De,N,ne),N.onAfterShadow(r,N,x,C,le,De,ne)}}}else if(ie.visible){const Y=H(N,ie,q,V);N.onBeforeShadow(r,N,x,C,le,Y,null),r.renderBufferDirect(C,null,le,Y,N,null),N.onAfterShadow(r,N,x,C,le,Y,null)}}const k=N.children;for(let le=0,ie=k.length;le<ie;le++)O(k[le],x,C,q,z,V)}function I(N){N.target.removeEventListener("dispose",I);for(const C in m){const q=m[C],z=N.target.uuid;z in q&&(q[z].dispose(),delete q[z])}}}function tR(r,e){function i(){let F=!1;const ge=new hn;let we=null;const Ce=new hn(0,0,0,0);return{setMask:function(Be){we!==Be&&!F&&(r.colorMask(Be,Be,Be,Be),we=Be)},setLocked:function(Be){F=Be},setClear:function(Be,ze,$e,Te,at){at===!0&&(Be*=Te,ze*=Te,$e*=Te),ge.set(Be,ze,$e,Te),Ce.equals(ge)===!1&&(r.clearColor(Be,ze,$e,Te),Ce.copy(ge))},reset:function(){F=!1,we=null,Ce.set(-1,0,0,0)}}}function s(){let F=!1,ge=!1,we=null,Ce=null,Be=null;return{setReversed:function(ze){if(ge!==ze){const $e=e.get("EXT_clip_control");ze?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ge=ze;const Te=Be;Be=null,this.setClear(Te)}},getReversed:function(){return ge},setTest:function(ze){ze?Se(r.DEPTH_TEST):ke(r.DEPTH_TEST)},setMask:function(ze){we!==ze&&!F&&(r.depthMask(ze),we=ze)},setFunc:function(ze){if(ge&&(ze=dE[ze]),Ce!==ze){switch(ze){case Zp:r.depthFunc(r.NEVER);break;case jp:r.depthFunc(r.ALWAYS);break;case Kp:r.depthFunc(r.LESS);break;case au:r.depthFunc(r.LEQUAL);break;case Qp:r.depthFunc(r.EQUAL);break;case Jp:r.depthFunc(r.GEQUAL);break;case $p:r.depthFunc(r.GREATER);break;case em:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ce=ze}},setLocked:function(ze){F=ze},setClear:function(ze){Be!==ze&&(Be=ze,ge&&(ze=1-ze),r.clearDepth(ze))},reset:function(){F=!1,we=null,Ce=null,Be=null,ge=!1}}}function l(){let F=!1,ge=null,we=null,Ce=null,Be=null,ze=null,$e=null,Te=null,at=null;return{setTest:function(tt){F||(tt?Se(r.STENCIL_TEST):ke(r.STENCIL_TEST))},setMask:function(tt){ge!==tt&&!F&&(r.stencilMask(tt),ge=tt)},setFunc:function(tt,Xe,Mt){(we!==tt||Ce!==Xe||Be!==Mt)&&(r.stencilFunc(tt,Xe,Mt),we=tt,Ce=Xe,Be=Mt)},setOp:function(tt,Xe,Mt){(ze!==tt||$e!==Xe||Te!==Mt)&&(r.stencilOp(tt,Xe,Mt),ze=tt,$e=Xe,Te=Mt)},setLocked:function(tt){F=tt},setClear:function(tt){at!==tt&&(r.clearStencil(tt),at=tt)},reset:function(){F=!1,ge=null,we=null,Ce=null,Be=null,ze=null,$e=null,Te=null,at=null}}}const u=new i,h=new s,d=new l;let p={};const m=new WeakMap;let _={},g={},S={},b=new WeakMap,E=[],D=null,y=!1,M=null,U=null,H=null,O=null,I=null,N=null,x=null,C=new At(0,0,0),q=0,z=!1,V=null,$=null,k=null,le=null,ie=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Q=0;const ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),G=Q>=1):ne.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),G=Q>=2);let he=null,De={};const ae=r.getParameter(r.SCISSOR_BOX),Re=r.getParameter(r.VIEWPORT),R=new hn().fromArray(ae),J=new hn().fromArray(Re);function _e(F,ge,we,Ce){const Be=new Uint8Array(4),ze=r.createTexture();r.bindTexture(F,ze),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $e=0;$e<we;$e++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ge,0,r.RGBA,1,1,Ce,0,r.RGBA,r.UNSIGNED_BYTE,Be):r.texImage2D(ge+$e,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Be);return ze}const be={};be[r.TEXTURE_2D]=_e(r.TEXTURE_2D,r.TEXTURE_2D,1),be[r.TEXTURE_CUBE_MAP]=_e(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[r.TEXTURE_2D_ARRAY]=_e(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),be[r.TEXTURE_3D]=_e(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Se(r.DEPTH_TEST),h.setFunc(au),ct(!1),vn(xS),Se(r.CULL_FACE),Ft(Oo);function Se(F){_[F]!==!0&&(r.enable(F),_[F]=!0)}function ke(F){_[F]!==!1&&(r.disable(F),_[F]=!1)}function st(F,ge){return F===r.FRAMEBUFFER?S[r.DRAW_FRAMEBUFFER]===ge&&S[r.READ_FRAMEBUFFER]===ge?!1:(r.bindFramebuffer(r.FRAMEBUFFER,ge),S[r.DRAW_FRAMEBUFFER]=ge,S[r.READ_FRAMEBUFFER]=ge,!0):S[F]===ge?!1:(r.bindFramebuffer(F,ge),S[F]=ge,!0)}function Ee(F){return F===r.FRAMEBUFFER&&(F=r.DRAW_FRAMEBUFFER),S[F]||null}function me(F,ge){let we=E,Ce=!1;if(F){we=b.get(ge),we===void 0&&(we=[],b.set(ge,we));const Be=F.textures;if(we.length!==Be.length||we[0]!==r.COLOR_ATTACHMENT0){for(let ze=0,$e=Be.length;ze<$e;ze++)we[ze]=r.COLOR_ATTACHMENT0+ze;we.length=Be.length,Ce=!0}}else we[0]!==r.BACK&&(we[0]=r.BACK,Ce=!0);Ce&&r.drawBuffers(we)}function et(F){return D!==F?(r.useProgram(F),D=F,!0):!1}const lt={[Uo]:r.FUNC_ADD,[Ib]:r.FUNC_SUBTRACT,[zb]:r.FUNC_REVERSE_SUBTRACT};lt[Bb]=r.MIN,lt[Fb]=r.MAX;const Jt={[Hb]:r.ZERO,[Gb]:r.ONE,[Vb]:r.SRC_COLOR,[kx]:r.SRC_ALPHA,[Zb]:r.SRC_ALPHA_SATURATE,[qb]:r.DST_COLOR,[Xb]:r.DST_ALPHA,[kb]:r.ONE_MINUS_SRC_COLOR,[Xx]:r.ONE_MINUS_SRC_ALPHA,[Yb]:r.ONE_MINUS_DST_COLOR,[Wb]:r.ONE_MINUS_DST_ALPHA,[jb]:r.CONSTANT_COLOR,[Kb]:r.ONE_MINUS_CONSTANT_COLOR,[Qb]:r.CONSTANT_ALPHA,[Jb]:r.ONE_MINUS_CONSTANT_ALPHA};function Ft(F,ge,we,Ce,Be,ze,$e,Te,at,tt){if(F===Oo){y===!0&&(ke(r.BLEND),y=!1);return}if(y===!1&&(Se(r.BLEND),y=!0),F!==Pb){if(F!==M||tt!==z){if((U!==Uo||I!==Uo)&&(r.blendEquation(r.FUNC_ADD),U=Uo,I=Uo),tt)switch(F){case $l:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ef:r.blendFunc(r.ONE,r.ONE);break;case yS:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case MS:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Gt("WebGLState: Invalid blending: ",F);break}else switch(F){case $l:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ef:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yS:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case MS:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",F);break}H=null,O=null,N=null,x=null,C.set(0,0,0),q=0,M=F,z=tt}return}Be=Be||ge,ze=ze||we,$e=$e||Ce,(ge!==U||Be!==I)&&(r.blendEquationSeparate(lt[ge],lt[Be]),U=ge,I=Be),(we!==H||Ce!==O||ze!==N||$e!==x)&&(r.blendFuncSeparate(Jt[we],Jt[Ce],Jt[ze],Jt[$e]),H=we,O=Ce,N=ze,x=$e),(Te.equals(C)===!1||at!==q)&&(r.blendColor(Te.r,Te.g,Te.b,at),C.copy(Te),q=at),M=F,z=!1}function Xt(F,ge){F.side===ri?ke(r.CULL_FACE):Se(r.CULL_FACE);let we=F.side===vi;ge&&(we=!we),ct(we),F.blending===$l&&F.transparent===!1?Ft(Oo):Ft(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),u.setMask(F.colorWrite);const Ce=F.stencilWrite;d.setTest(Ce),Ce&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Sn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Se(r.SAMPLE_ALPHA_TO_COVERAGE):ke(r.SAMPLE_ALPHA_TO_COVERAGE)}function ct(F){V!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),V=F)}function vn(F){F!==Lb?(Se(r.CULL_FACE),F!==$&&(F===xS?r.cullFace(r.BACK):F===Ob?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ke(r.CULL_FACE),$=F}function pn(F){F!==k&&(G&&r.lineWidth(F),k=F)}function Sn(F,ge,we){F?(Se(r.POLYGON_OFFSET_FILL),(le!==ge||ie!==we)&&(le=ge,ie=we,h.getReversed()&&(ge=-ge,we=-we),r.polygonOffset(ge,we))):ke(r.POLYGON_OFFSET_FILL)}function Bn(F){F?Se(r.SCISSOR_TEST):ke(r.SCISSOR_TEST)}function Fn(F){F===void 0&&(F=r.TEXTURE0+Y-1),he!==F&&(r.activeTexture(F),he=F)}function Z(F,ge,we){we===void 0&&(he===null?we=r.TEXTURE0+Y-1:we=he);let Ce=De[we];Ce===void 0&&(Ce={type:void 0,texture:void 0},De[we]=Ce),(Ce.type!==F||Ce.texture!==ge)&&(he!==we&&(r.activeTexture(we),he=we),r.bindTexture(F,ge||be[F]),Ce.type=F,Ce.texture=ge)}function Yn(){const F=De[he];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function qt(){try{r.compressedTexImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function $t(){try{r.compressedTexImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Pe(){try{r.texSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function en(){try{r.texSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ut(){try{r.compressedTexSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ht(){try{r.compressedTexSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function L(){try{r.texStorage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function A(){try{r.texStorage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function re(){try{r.texImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Ae(){try{r.texImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ye(F){return g[F]!==void 0?g[F]:r.getParameter(F)}function Ue(F,ge){g[F]!==ge&&(r.pixelStorei(F,ge),g[F]=ge)}function Ie(F){R.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),R.copy(F))}function pe(F){J.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function ve(F,ge){let we=m.get(ge);we===void 0&&(we=new WeakMap,m.set(ge,we));let Ce=we.get(F);Ce===void 0&&(Ce=r.getUniformBlockIndex(ge,F.name),r.uniformBlockBinding(ge,Ce,Ce),we.set(F,Ce))}function Le(F,ge,we){const Be=m.get(ge).get(F);p[Be]!==we&&(r.bindBufferBase(r.UNIFORM_BUFFER,Be,we),p[Be]=we)}function je(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),h.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),_={},g={},he=null,De={},S={},p={},b=new WeakMap,E=[],D=null,y=!1,M=null,U=null,H=null,O=null,I=null,N=null,x=null,C=new At(0,0,0),q=0,z=!1,V=null,$=null,k=null,le=null,ie=null,R.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:Se,disable:ke,bindFramebuffer:st,getBoundFramebuffer:Ee,drawBuffers:me,useProgram:et,setBlending:Ft,setMaterial:Xt,setFlipSided:ct,setCullFace:vn,setLineWidth:pn,setPolygonOffset:Sn,setScissorTest:Bn,activeTexture:Fn,bindTexture:Z,unbindTexture:Yn,compressedTexImage2D:qt,compressedTexImage3D:$t,texImage2D:re,texImage3D:Ae,pixelStorei:Ue,getParameter:ye,updateUBOMapping:ve,uniformBlockBinding:Le,texStorage2D:L,texStorage3D:A,texSubImage2D:Pe,texSubImage3D:en,compressedTexSubImage2D:ut,compressedTexSubImage3D:ht,scissor:Ie,viewport:pe,reset:je}}function nR(r,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new mt,_=new WeakMap,g=new Set;let S;const b=new WeakMap,E=new Set,D=new FinalizationRegistry(L=>E.delete(L));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,A){return y?new OffscreenCanvas(L,A):Cf("canvas")}function U(L,A,re){let Ae=1;const ye=ht(L);if((ye.width>re||ye.height>re)&&(Ae=re/Math.max(ye.width,ye.height)),Ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Ue=Math.floor(Ae*ye.width),Ie=Math.floor(Ae*ye.height);S===void 0&&(S=M(Ue,Ie));const pe=A?M(Ue,Ie):S;return pe.width=Ue,pe.height=Ie,pe.getContext("2d").drawImage(L,0,0,Ue,Ie),pt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Ue+"x"+Ie+")."),pe}else return"data"in L&&pt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),L;return L}function H(L){return L.type===aa&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function O(L){r.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(L,A,re,Ae,ye,Ue=!1){if(L!==null){if(r[L]!==void 0)return r[L];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ie;Ae&&(Ie=e.get("EXT_texture_norm16"),Ie||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=A;if(A===r.RED&&(re===r.FLOAT&&(pe=r.R32F),re===r.HALF_FLOAT&&(pe=r.R16F),re===r.UNSIGNED_BYTE&&(pe=r.R8),re===r.UNSIGNED_SHORT&&Ie&&(pe=Ie.R16_EXT),re===r.SHORT&&Ie&&(pe=Ie.R16_SNORM_EXT)),A===r.RED_INTEGER&&(re===r.UNSIGNED_BYTE&&(pe=r.R8UI),re===r.UNSIGNED_SHORT&&(pe=r.R16UI),re===r.UNSIGNED_INT&&(pe=r.R32UI),re===r.BYTE&&(pe=r.R8I),re===r.SHORT&&(pe=r.R16I),re===r.INT&&(pe=r.R32I)),A===r.RG&&(re===r.FLOAT&&(pe=r.RG32F),re===r.HALF_FLOAT&&(pe=r.RG16F),re===r.UNSIGNED_BYTE&&(pe=r.RG8),re===r.UNSIGNED_SHORT&&Ie&&(pe=Ie.RG16_EXT),re===r.SHORT&&Ie&&(pe=Ie.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(re===r.UNSIGNED_BYTE&&(pe=r.RG8UI),re===r.UNSIGNED_SHORT&&(pe=r.RG16UI),re===r.UNSIGNED_INT&&(pe=r.RG32UI),re===r.BYTE&&(pe=r.RG8I),re===r.SHORT&&(pe=r.RG16I),re===r.INT&&(pe=r.RG32I)),A===r.RGB_INTEGER&&(re===r.UNSIGNED_BYTE&&(pe=r.RGB8UI),re===r.UNSIGNED_SHORT&&(pe=r.RGB16UI),re===r.UNSIGNED_INT&&(pe=r.RGB32UI),re===r.BYTE&&(pe=r.RGB8I),re===r.SHORT&&(pe=r.RGB16I),re===r.INT&&(pe=r.RGB32I)),A===r.RGBA_INTEGER&&(re===r.UNSIGNED_BYTE&&(pe=r.RGBA8UI),re===r.UNSIGNED_SHORT&&(pe=r.RGBA16UI),re===r.UNSIGNED_INT&&(pe=r.RGBA32UI),re===r.BYTE&&(pe=r.RGBA8I),re===r.SHORT&&(pe=r.RGBA16I),re===r.INT&&(pe=r.RGBA32I)),A===r.RGB&&(re===r.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGB16_EXT),re===r.SHORT&&Ie&&(pe=Ie.RGB16_SNORM_EXT),re===r.UNSIGNED_INT_5_9_9_9_REV&&(pe=r.RGB9_E5),re===r.UNSIGNED_INT_10F_11F_11F_REV&&(pe=r.R11F_G11F_B10F)),A===r.RGBA){const ve=Ue?Rf:Pt.getTransfer(ye);re===r.FLOAT&&(pe=r.RGBA32F),re===r.HALF_FLOAT&&(pe=r.RGBA16F),re===r.UNSIGNED_BYTE&&(pe=ve===Qt?r.SRGB8_ALPHA8:r.RGBA8),re===r.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGBA16_EXT),re===r.SHORT&&Ie&&(pe=Ie.RGBA16_SNORM_EXT),re===r.UNSIGNED_SHORT_4_4_4_4&&(pe=r.RGBA4),re===r.UNSIGNED_SHORT_5_5_5_1&&(pe=r.RGB5_A1)}return(pe===r.R16F||pe===r.R32F||pe===r.RG16F||pe===r.RG32F||pe===r.RGBA16F||pe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function x(L,A){let re;return L?A===null||A===Ta||A===Bo?re=r.DEPTH24_STENCIL8:A===aa?re=r.DEPTH32F_STENCIL8:A===ru&&(re=r.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ta||A===Bo?re=r.DEPTH_COMPONENT24:A===aa?re=r.DEPTH_COMPONENT32F:A===ru&&(re=r.DEPTH_COMPONENT16),re}function C(L,A){return H(L)===!0||L.isFramebufferTexture&&L.minFilter!==Mn&&L.minFilter!==_i?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function q(L){const A=new WeakRef(L);s.get(L).__ref=A,E.add(A),D.register(L,A,A)}function z(L){const A=s.get(L).__ref;A!==void 0&&(E.delete(A),D.unregister(A))}function V(L){k(L.target)}function $(L){le(L.target)}function k(L){L.removeEventListener("dispose",V),z(L),Y(L),L.isVideoTexture&&_.delete(L),L.isHTMLTexture&&g.delete(L)}function le(L){L.removeEventListener("dispose",$),z(L),Q(L)}function ie(){for(const L of E){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?le(A):k(A))}E.clear(),g.clear()}function Y(L){const A=s.get(L);if(A.__webglInit===void 0)return;const re=L.source,Ae=b.get(re);if(Ae){const ye=Ae[A.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&G(L),Object.keys(Ae).length===0&&b.delete(re)}s.remove(L)}function G(L){const A=s.get(L);r.deleteTexture(A.__webglTexture);const re=L.source,Ae=b.get(re);delete Ae[A.__cacheKey],h.memory.textures--}function Q(L){const A=s.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const re=L.depthTexture;if(re&&re.renderTarget===L&&k(re),L.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(A.__webglFramebuffer[ye]))for(let Ue=0;Ue<A.__webglFramebuffer[ye].length;Ue++)r.deleteFramebuffer(A.__webglFramebuffer[ye][Ue]);else r.deleteFramebuffer(A.__webglFramebuffer[ye]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[ye])}else{if(Array.isArray(A.__webglFramebuffer))for(let ye=0;ye<A.__webglFramebuffer.length;ye++)r.deleteFramebuffer(A.__webglFramebuffer[ye]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ye=0;ye<A.__webglColorRenderbuffer.length;ye++)A.__webglColorRenderbuffer[ye]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[ye]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Ae=L.textures;for(let ye=0,Ue=Ae.length;ye<Ue;ye++){const Ie=s.get(Ae[ye]);Ie.__webglTexture&&(r.deleteTexture(Ie.__webglTexture),h.memory.textures--),s.remove(Ae[ye])}s.remove(L)}let ne=0;function he(){ne=0}function De(){return ne}function ae(L){ne=L}function Re(){const L=ne;return L>=l.maxTextures&&pt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+l.maxTextures),ne+=1,L}function R(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function J(L,A){const re=s.get(L);if(L.isVideoTexture&&en(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&re.__version!==L.version){const Ae=L.image;if(Ae===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(re,L,A);return}}else L.isExternalTexture&&(re.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,re.__webglTexture,r.TEXTURE0+A)}function _e(L,A){const re=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&re.__version!==L.version){Ft(re,L,A);return}else L.isExternalTexture&&(re.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,re.__webglTexture,r.TEXTURE0+A)}function be(L,A){const re=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&re.__version!==L.version){Ft(re,L,A);return}i.bindTexture(r.TEXTURE_3D,re.__webglTexture,r.TEXTURE0+A)}function Se(L,A){const re=s.get(L);if(L.version>0&&re.__version!==L.version){Xt(re,L,A);return}i.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture,r.TEXTURE0+A)}const ke={[su]:r.REPEAT,[Ja]:r.CLAMP_TO_EDGE,[tm]:r.MIRRORED_REPEAT},st={[Mn]:r.NEAREST,[_p]:r.NEAREST_MIPMAP_NEAREST,[bS]:r.NEAREST_MIPMAP_LINEAR,[_i]:r.LINEAR,[tE]:r.LINEAR_MIPMAP_NEAREST,[zo]:r.LINEAR_MIPMAP_LINEAR},Ee={[sE]:r.NEVER,[ly]:r.ALWAYS,[rE]:r.LESS,[ry]:r.LEQUAL,[oE]:r.EQUAL,[oy]:r.GEQUAL,[lE]:r.GREATER,[uE]:r.NOTEQUAL};function me(L,A){let re=A.magFilter,Ae=A.minFilter;if(A.type===aa&&A.format!==as&&A.format!==ja&&e.has("OES_texture_float_linear")===!1&&((re!==Mn||Ae!==Mn&&Ae!==_p)&&$a("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),re=Mn,Ae=Ae!==Mn&&Ae!==_i&&A.mipmaps.length>0?_p:Mn),r.texParameteri(L,r.TEXTURE_WRAP_S,ke[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,ke[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,ke[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,st[re]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,st[Ae]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Ee[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mn||A.minFilter!==bS&&A.minFilter!==zo||A.type===aa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const ye=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function et(L,A){let re=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",V),q(A));const Ae=A.source;let ye=b.get(Ae);ye===void 0&&(ye={},b.set(Ae,ye));const Ue=R(A);if(Ue!==L.__cacheKey){ye[Ue]===void 0&&(ye[Ue]={texture:r.createTexture(),usedTimes:0},h.memory.textures++,re=!0),ye[Ue].usedTimes++;const Ie=ye[L.__cacheKey];Ie!==void 0&&(ye[L.__cacheKey].usedTimes--,Ie.usedTimes===0&&G(A)),L.__cacheKey=Ue,L.__webglTexture=ye[Ue].texture}return re}function lt(L,A,re){return Math.floor(Math.floor(L/re)/A)}function Jt(L,A,re,Ae){const Ue=L.updateRanges;if(Ue.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,re,Ae,A.data);else{Ue.sort((je,F)=>je.start-F.start);let Ie=0;for(let je=1;je<Ue.length;je++){const F=Ue[Ie],ge=Ue[je],we=F.start+F.count,Ce=lt(ge.start,A.width,4),Be=lt(F.start,A.width,4);ge.start<=we+1&&Ce===Be&&lt(ge.start+ge.count-1,A.width,4)===Ce?F.count=Math.max(F.count,ge.start+ge.count-F.start):(++Ie,Ue[Ie]=ge)}Ue.length=Ie+1;const pe=i.getParameter(r.UNPACK_ROW_LENGTH),ve=i.getParameter(r.UNPACK_SKIP_PIXELS),Le=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let je=0,F=Ue.length;je<F;je++){const ge=Ue[je],we=Math.floor(ge.start/4),Ce=Math.ceil(ge.count/4),Be=we%A.width,ze=Math.floor(we/A.width),$e=Ce,Te=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(r.UNPACK_SKIP_ROWS,ze),i.texSubImage2D(r.TEXTURE_2D,0,Be,ze,$e,Te,re,Ae,A.data)}L.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,pe),i.pixelStorei(r.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(r.UNPACK_SKIP_ROWS,Le)}}function Ft(L,A,re){let Ae=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ae=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ae=r.TEXTURE_3D);const ye=et(L,A),Ue=A.source;i.bindTexture(Ae,L.__webglTexture,r.TEXTURE0+re);const Ie=s.get(Ue);if(Ue.version!==Ie.__version||ye===!0){if(i.activeTexture(r.TEXTURE0+re),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Te=Pt.getPrimaries(Pt.workingColorSpace),at=A.colorSpace===Ka?null:Pt.getPrimaries(A.colorSpace),tt=A.colorSpace===Ka||Te===at?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}i.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let ve=U(A.image,!1,l.maxTextureSize);ve=ut(A,ve);const Le=u.convert(A.format,A.colorSpace),je=u.convert(A.type);let F=N(A.internalFormat,Le,je,A.normalized,A.colorSpace,A.isVideoTexture);me(Ae,A);let ge;const we=A.mipmaps,Ce=A.isVideoTexture!==!0,Be=Ie.__version===void 0||ye===!0,ze=Ue.dataReady,$e=C(A,ve);if(A.isDepthTexture)F=x(A.format===ja,A.type),Be&&(Ce?i.texStorage2D(r.TEXTURE_2D,1,F,ve.width,ve.height):i.texImage2D(r.TEXTURE_2D,0,F,ve.width,ve.height,0,Le,je,null));else if(A.isDataTexture)if(we.length>0){Ce&&Be&&i.texStorage2D(r.TEXTURE_2D,$e,F,we[0].width,we[0].height);for(let Te=0,at=we.length;Te<at;Te++)ge=we[Te],Ce?ze&&i.texSubImage2D(r.TEXTURE_2D,Te,0,0,ge.width,ge.height,Le,je,ge.data):i.texImage2D(r.TEXTURE_2D,Te,F,ge.width,ge.height,0,Le,je,ge.data);A.generateMipmaps=!1}else Ce?(Be&&i.texStorage2D(r.TEXTURE_2D,$e,F,ve.width,ve.height),ze&&Jt(A,ve,Le,je)):i.texImage2D(r.TEXTURE_2D,0,F,ve.width,ve.height,0,Le,je,ve.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ce&&Be&&i.texStorage3D(r.TEXTURE_2D_ARRAY,$e,F,we[0].width,we[0].height,ve.depth);for(let Te=0,at=we.length;Te<at;Te++)if(ge=we[Te],A.format!==Ma)if(Le!==null)if(Ce){if(ze)if(A.layerUpdates.size>0){const tt=ax(ge.width,ge.height,A.format,A.type);for(const Xe of A.layerUpdates){const Mt=ge.data.subarray(Xe*tt/ge.data.BYTES_PER_ELEMENT,(Xe+1)*tt/ge.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,Xe,ge.width,ge.height,1,Le,Mt)}}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,0,ge.width,ge.height,ve.depth,Le,ge.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Te,F,ge.width,ge.height,ve.depth,0,ge.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?ze&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,0,ge.width,ge.height,ve.depth,Le,je,ge.data):i.texImage3D(r.TEXTURE_2D_ARRAY,Te,F,ge.width,ge.height,ve.depth,0,Le,je,ge.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ce&&Be&&i.texStorage2D(r.TEXTURE_2D,$e,F,we[0].width,we[0].height);for(let Te=0,at=we.length;Te<at;Te++)ge=we[Te],A.format!==Ma?Le!==null?Ce?ze&&i.compressedTexSubImage2D(r.TEXTURE_2D,Te,0,0,ge.width,ge.height,Le,ge.data):i.compressedTexImage2D(r.TEXTURE_2D,Te,F,ge.width,ge.height,0,ge.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?ze&&i.texSubImage2D(r.TEXTURE_2D,Te,0,0,ge.width,ge.height,Le,je,ge.data):i.texImage2D(r.TEXTURE_2D,Te,F,ge.width,ge.height,0,Le,je,ge.data)}else if(A.isDataArrayTexture)if(Ce){if(Be&&i.texStorage3D(r.TEXTURE_2D_ARRAY,$e,F,ve.width,ve.height,ve.depth),ze)if(A.layerUpdates.size>0){const Te=ax(ve.width,ve.height,A.format,A.type);for(const at of A.layerUpdates){const tt=ve.data.subarray(at*Te/ve.data.BYTES_PER_ELEMENT,(at+1)*Te/ve.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,at,ve.width,ve.height,1,Le,je,tt)}A.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Le,je,ve.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,F,ve.width,ve.height,ve.depth,0,Le,je,ve.data);else if(A.isData3DTexture)Ce?(Be&&i.texStorage3D(r.TEXTURE_3D,$e,F,ve.width,ve.height,ve.depth),ze&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Le,je,ve.data)):i.texImage3D(r.TEXTURE_3D,0,F,ve.width,ve.height,ve.depth,0,Le,je,ve.data);else if(A.isFramebufferTexture){if(Be)if(Ce)i.texStorage2D(r.TEXTURE_2D,$e,F,ve.width,ve.height);else{let Te=ve.width,at=ve.height;for(let tt=0;tt<$e;tt++)i.texImage2D(r.TEXTURE_2D,tt,F,Te,at,0,Le,je,null),Te>>=1,at>>=1}}else if(A.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const Te=r.canvas;if(Te.getAttribute("content")!=="drawable"&&Te.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==Te){Te.appendChild(ve),g.add(A),Te.onpaint=Mt=>{const cn=Mt.changedElements;for(const Zn of g)cn.includes(Zn.image)&&(Zn.needsUpdate=!0)},Te.requestPaint();return}let at;try{at=Te.getElementImageDefaultSize(ve)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;Te.requestPaint();return}const tt=Math.ceil(at.width),Xe=Math.ceil(at.height);if(tt===0||Xe===0)return;(Be||L.__width!==tt||L.__height!==Xe)&&(i.texImage2D(r.TEXTURE_2D,0,r.RGBA8,tt,Xe,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=tt,L.__height=Xe),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ve,{width:tt,height:Xe}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(we.length>0){if(Ce&&Be){const Te=ht(we[0]);i.texStorage2D(r.TEXTURE_2D,$e,F,Te.width,Te.height)}for(let Te=0,at=we.length;Te<at;Te++)ge=we[Te],Ce?ze&&i.texSubImage2D(r.TEXTURE_2D,Te,0,0,Le,je,ge):i.texImage2D(r.TEXTURE_2D,Te,F,Le,je,ge);A.generateMipmaps=!1}else if(Ce){if(Be){const Te=ht(ve);i.texStorage2D(r.TEXTURE_2D,$e,F,Te.width,Te.height)}ze&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Le,je,ve)}else i.texImage2D(r.TEXTURE_2D,0,F,Le,je,ve);H(A)&&A.mipmapsAutoUpdate===!0&&O(Ae),Ie.__version=Ue.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Xt(L,A,re){if(A.image.length!==6)return;const Ae=et(L,A),ye=A.source;i.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+re);const Ue=s.get(ye);if(ye.version!==Ue.__version||Ae===!0){i.activeTexture(r.TEXTURE0+re);const Ie=Pt.getPrimaries(Pt.workingColorSpace),pe=A.colorSpace===Ka?null:Pt.getPrimaries(A.colorSpace),ve=A.colorSpace===Ka||Ie===pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Le=A.isCompressedTexture||A.image[0].isCompressedTexture,je=A.image[0]&&A.image[0].isDataTexture,F=[];for(let Xe=0;Xe<6;Xe++)!Le&&!je?F[Xe]=U(A.image[Xe],!0,l.maxCubemapSize):F[Xe]=je?A.image[Xe].image:A.image[Xe],F[Xe]=ut(A,F[Xe]);const ge=F[0],we=u.convert(A.format,A.colorSpace),Ce=u.convert(A.type);let Be=N(A.internalFormat,we,Ce,A.normalized,A.colorSpace);const ze=A.isVideoTexture!==!0,$e=Ue.__version===void 0||Ae===!0,Te=ye.dataReady;let at=C(A,ge);me(r.TEXTURE_CUBE_MAP,A);let tt;if(A.isDepthTexture){if(Be=x(A.format===ja,A.type),$e)if(ze)i.texStorage2D(r.TEXTURE_CUBE_MAP,1,Be,ge.width,ge.height);else for(let Xe=0;Xe<6;Xe++)i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Be,ge.width,ge.height,0,we,Ce,null)}else if(Le){ze&&$e&&i.texStorage2D(r.TEXTURE_CUBE_MAP,at,Be,ge.width,ge.height);for(let Xe=0;Xe<6;Xe++){tt=F[Xe].mipmaps;for(let Mt=0;Mt<tt.length;Mt++){const cn=tt[Mt];A.format!==Ma?we!==null?ze?Te&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Mt,0,0,cn.width,cn.height,we,cn.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Mt,Be,cn.width,cn.height,0,cn.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Mt,0,0,cn.width,cn.height,we,Ce,cn.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Mt,Be,cn.width,cn.height,0,we,Ce,cn.data)}}}else{if(tt=A.mipmaps,ze&&$e){tt.length>0&&at++;const Xe=ht(F[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,at,Be,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(je){ze?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,F[Xe].width,F[Xe].height,we,Ce,F[Xe].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Be,F[Xe].width,F[Xe].height,0,we,Ce,F[Xe].data);for(let Mt=0;Mt<tt.length;Mt++){const Zn=tt[Mt].image[Xe].image;ze?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Mt+1,0,0,Zn.width,Zn.height,we,Ce,Zn.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Mt+1,Be,Zn.width,Zn.height,0,we,Ce,Zn.data)}}else{ze?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,we,Ce,F[Xe]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Be,we,Ce,F[Xe]);for(let Mt=0;Mt<tt.length;Mt++){const cn=tt[Mt];ze?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Mt+1,0,0,we,Ce,cn.image[Xe]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Mt+1,Be,we,Ce,cn.image[Xe])}}}H(A)&&A.mipmapsAutoUpdate===!0&&O(r.TEXTURE_CUBE_MAP),Ue.__version=ye.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ct(L,A,re,Ae,ye,Ue){const Ie=u.convert(re.format,re.colorSpace),pe=u.convert(re.type),ve=N(re.internalFormat,Ie,pe,re.normalized,re.colorSpace),Le=s.get(A),je=s.get(re);if(je.__renderTarget=A,!Le.__hasExternalTextures){const F=Math.max(1,A.width>>Ue),ge=Math.max(1,A.height>>Ue);ye===r.TEXTURE_3D||ye===r.TEXTURE_2D_ARRAY?i.texImage3D(ye,Ue,ve,F,ge,A.depth,0,Ie,pe,null):i.texImage2D(ye,Ue,ve,F,ge,0,Ie,pe,null)}i.bindFramebuffer(r.FRAMEBUFFER,L),Pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ae,ye,je.__webglTexture,0,$t(A)):(ye===r.TEXTURE_2D||ye>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Ae,ye,je.__webglTexture,Ue),i.bindFramebuffer(r.FRAMEBUFFER,null)}function vn(L,A,re){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){const Ae=A.depthTexture,ye=Ae&&Ae.isDepthTexture?Ae.type:null,Ue=x(A.stencilBuffer,ye),Ie=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Pe(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$t(A),Ue,A.width,A.height):re?r.renderbufferStorageMultisample(r.RENDERBUFFER,$t(A),Ue,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Ue,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ie,r.RENDERBUFFER,L)}else{const Ae=A.textures;for(let ye=0;ye<Ae.length;ye++){const Ue=Ae[ye],Ie=u.convert(Ue.format,Ue.colorSpace),pe=u.convert(Ue.type),ve=N(Ue.internalFormat,Ie,pe,Ue.normalized,Ue.colorSpace);Pe(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$t(A),ve,A.width,A.height):re?r.renderbufferStorageMultisample(r.RENDERBUFFER,$t(A),ve,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,ve,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function pn(L,A,re){const Ae=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ye=s.get(A.depthTexture);ye.__renderTarget=A;const Ue=Ae?A.depthTexture.image[0]:A.depthTexture.image;(!ye.__webglTexture||Ue.width!==A.width||Ue.height!==A.height)&&(Ue.width=A.width,Ue.height=A.height,A.depthTexture.needsUpdate=!0),Ae?Se(A.depthTexture,0):J(A.depthTexture,0);const Ie=ye.__webglTexture,pe=$t(A),ve=Ae?r.TEXTURE_CUBE_MAP_POSITIVE_X+re:r.TEXTURE_2D,Le=A.depthTexture.format===ja?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===as)Pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Le,ve,Ie,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,Le,ve,Ie,0);else if(A.depthTexture.format===ja)Pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Le,ve,Ie,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,Le,ve,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(L){const A=s.get(L),re=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const Ae=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ae){const ye=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ae.removeEventListener("dispose",ye)};Ae.addEventListener("dispose",ye),A.__depthDisposeCallback=ye}A.__boundDepthTexture=Ae}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(re)for(let Ae=0;Ae<6;Ae++)pn(A.__webglFramebuffer[Ae],L,Ae);else L.texture.mipmaps.length>0?pn(A.__webglFramebuffer[0],L,0):pn(A.__webglFramebuffer,L,0);else if(re){A.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[Ae]),A.__webglDepthbuffer[Ae]===void 0)A.__webglDepthbuffer[Ae]=r.createRenderbuffer(),vn(A.__webglDepthbuffer[Ae],L,!1);else{const ye=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ue=A.__webglDepthbuffer[Ae];r.bindRenderbuffer(r.RENDERBUFFER,Ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,Ue)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),vn(A.__webglDepthbuffer,L,!1);else{const ye=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ue=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,Ue)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function Bn(L,A,re){const Ae=s.get(L);A!==void 0&&ct(Ae.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),re!==void 0&&Sn(L)}function Fn(L){const A=L.texture,re=s.get(L),Ae=s.get(A);L.addEventListener("dispose",$),q(L);const ye=L.textures,Ue=L.isWebGLCubeRenderTarget===!0,Ie=ye.length>1;if(Ie||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=r.createTexture()),Ae.__version=A.version,h.memory.textures++),Ue){re.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0){re.__webglFramebuffer[pe]=[];for(let ve=0;ve<A.mipmaps.length;ve++)re.__webglFramebuffer[pe][ve]=r.createFramebuffer()}else re.__webglFramebuffer[pe]=r.createFramebuffer()}else{if(A.mipmaps.length>0){re.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)re.__webglFramebuffer[pe]=r.createFramebuffer()}else re.__webglFramebuffer=r.createFramebuffer();if(Ie)for(let pe=0,ve=ye.length;pe<ve;pe++){const Le=s.get(ye[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=r.createTexture(),h.memory.textures++)}if(L.samples>0&&Pe(L)===!1){re.__webglMultisampledFramebuffer=r.createFramebuffer(),re.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let pe=0;pe<ye.length;pe++){const ve=ye[pe];re.__webglColorRenderbuffer[pe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,re.__webglColorRenderbuffer[pe]);const Le=u.convert(ve.format,ve.colorSpace),je=u.convert(ve.type),F=N(ve.internalFormat,Le,je,ve.normalized,ve.colorSpace,L.isXRRenderTarget===!0),ge=$t(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,F,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,re.__webglColorRenderbuffer[pe])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(re.__webglDepthRenderbuffer=r.createRenderbuffer(),vn(re.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Ue){i.bindTexture(r.TEXTURE_CUBE_MAP,Ae.__webglTexture),me(r.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)ct(re.__webglFramebuffer[pe][ve],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ve);else ct(re.__webglFramebuffer[pe],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);H(A)?O(r.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Ie){for(let pe=0,ve=ye.length;pe<ve;pe++){const Le=ye[pe],je=s.get(Le);let F=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(F,je.__webglTexture),me(F,Le),ct(re.__webglFramebuffer,L,Le,r.COLOR_ATTACHMENT0+pe,F,0),H(Le)&&O(F)}i.unbindTexture()}else{let pe=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pe=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(pe,Ae.__webglTexture),me(pe,A),A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)ct(re.__webglFramebuffer[ve],L,A,r.COLOR_ATTACHMENT0,pe,ve);else ct(re.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,pe,0);H(A)?O(pe):A.mipmaps.length>0&&r.texParameteri(pe,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&Sn(L)}function Z(L){const A=L.textures;for(let re=0,Ae=A.length;re<Ae;re++){const ye=A[re];if(H(ye)&&ye.mipmapsAutoUpdate===!0){const Ue=I(L),Ie=s.get(ye).__webglTexture;i.bindTexture(Ue,Ie),O(Ue),i.unbindTexture()}}}const Yn=[];function qt(L){if(L.samples>0){if(Pe(L)===!1){const A=L.textures,re=L.width,Ae=L.height;let ye=r.COLOR_BUFFER_BIT;const Ue=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=s.get(L),pe=A.length>1;if(pe)for(let Le=0;Le<A.length;Le++)i.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Le,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Le,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Le=0;Le<A.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ye|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ye|=r.STENCIL_BUFFER_BIT)),pe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);const je=s.get(A[Le]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,je,0)}r.blitFramebuffer(0,0,re,Ae,0,0,re,Ae,ye,r.NEAREST),p===!0&&(Yn.length=0,Yn.push(r.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Yn.push(Ue),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Yn))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<A.length;Le++){i.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Le,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);const je=s.get(A[Le]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Le,r.TEXTURE_2D,je,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&p){const A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function $t(L){return Math.min(l.maxSamples,L.samples)}function Pe(L){const A=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function en(L){const A=h.render.frame;_.get(L)!==A&&(_.set(L,A),L.update())}function ut(L,A){const re=L.colorSpace,Ae=L.format,ye=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||re!==wf&&re!==Ka&&(Pt.getTransfer(re)===Qt?(Ae!==Ma||ye!==Ni)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",re)),A}function ht(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=Re,this.resetTextureUnits=he,this.getTextureUnits=De,this.setTextureUnits=ae,this.setTexture2D=J,this.setTexture2DArray=_e,this.setTexture3D=be,this.setTextureCube=Se,this.rebindTextures=Bn,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Pe,this.dispose=ie}function iR(r,e){function i(s,l=Ka){let u;const h=Pt.getTransfer(l);if(s===Ni)return r.UNSIGNED_BYTE;if(s===Vm)return r.UNSIGNED_SHORT_4_4_4_4;if(s===km)return r.UNSIGNED_SHORT_5_5_5_1;if(s===ty)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===ny)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===$x)return r.BYTE;if(s===ey)return r.SHORT;if(s===ru)return r.UNSIGNED_SHORT;if(s===Gm)return r.INT;if(s===Ta)return r.UNSIGNED_INT;if(s===aa)return r.FLOAT;if(s===Aa)return r.HALF_FLOAT;if(s===iy)return r.ALPHA;if(s===ay)return r.RGB;if(s===Ma)return r.RGBA;if(s===as)return r.DEPTH_COMPONENT;if(s===ja)return r.DEPTH_STENCIL;if(s===sy)return r.RED;if(s===Xm)return r.RED_INTEGER;if(s===xr)return r.RG;if(s===Wm)return r.RG_INTEGER;if(s===qm)return r.RGBA_INTEGER;if(s===Sf||s===xf||s===yf||s===Mf)if(h===Qt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Sf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===xf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===yf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Mf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Sf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===xf)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===yf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Mf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===nm||s===im||s===am||s===sm)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===nm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===im)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===am)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===sm)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===rm||s===om||s===lm||s===um||s===cm||s===Tf||s===fm)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===rm||s===om)return h===Qt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===lm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===um)return u.COMPRESSED_R11_EAC;if(s===cm)return u.COMPRESSED_SIGNED_R11_EAC;if(s===Tf)return u.COMPRESSED_RG11_EAC;if(s===fm)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===hm||s===dm||s===pm||s===mm||s===gm||s===_m||s===vm||s===Sm||s===xm||s===ym||s===Mm||s===bm||s===Em||s===Tm)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===hm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===dm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===pm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===mm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===gm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===_m)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===vm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Sm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ym)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Mm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===bm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Em)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Tm)return h===Qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Am||s===wm||s===Rm)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Am)return h===Qt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===wm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Rm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Cm||s===Dm||s===Af||s===Nm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Cm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Dm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Af)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Nm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Bo?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const aR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sR=`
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

}`;class rR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new xy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new yr({vertexShader:aR,fragmentShader:sR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new qe(new pi(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class oR extends Mr{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,_=null,g=null,S=null,b=null,E=null;const D=typeof XRWebGLBinding<"u",y=new rR,M={},U=i.getContextAttributes();let H=null,O=null;const I=[],N=[],x=new mt;let C=null,q=null;const z=new Wi;z.viewport=new hn;const V=new Wi;V.viewport=new hn;const $=[z,V],k=new dT;let le=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let J=I[R];return J===void 0&&(J=new Ap,I[R]=J),J.getTargetRaySpace()},this.getControllerGrip=function(R){let J=I[R];return J===void 0&&(J=new Ap,I[R]=J),J.getGripSpace()},this.getHand=function(R){let J=I[R];return J===void 0&&(J=new Ap,I[R]=J),J.getHandSpace()};function Y(R){const J=N.indexOf(R.inputSource);if(J===-1)return;const _e=I[J];_e!==void 0&&(_e.update(R.inputSource,R.frame,m||h),_e.dispatchEvent({type:R.type,data:R.inputSource}))}function G(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",Q);for(let R=0;R<I.length;R++){const J=N[R];J!==null&&(N[R]=null,I[R].disconnect(J))}le=null,ie=null,y.reset();for(const R in M)delete M[R];if(e.setRenderTarget(H),b=null,S=null,g=null,l=null,O=null,Re.stop(),s.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),q!==null){const R=q.camera;R.fov=q.fov,R.zoom=q.zoom,R.updateProjectionMatrix(),q=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){u=R,s.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){d=R,s.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(R){m=R},this.getBaseLayer=function(){return S!==null?S:b},this.getBinding=function(){return g===null&&D&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(R){if(l=R,l!==null){if(H=e.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",G),l.addEventListener("inputsourceschange",Q),U.xrCompatible!==!0&&await i.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,be=null,Se=null;U.depth&&(Se=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_e=U.stencil?ja:as,be=U.stencil?Bo:Ta);const ke={colorFormat:i.RGBA8,depthFormat:Se,scaleFactor:u};g=this.getBinding(),S=g.createProjectionLayer(ke),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),O=new Ea(S.textureWidth,S.textureHeight,{format:Ma,type:Ni,depthTexture:new Fo(S.textureWidth,S.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const _e={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:u};b=new XRWebGLLayer(l,i,_e),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),O=new Ea(b.framebufferWidth,b.framebufferHeight,{format:Ma,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),Re.setContext(l),Re.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Q(R){for(let J=0;J<R.removed.length;J++){const _e=R.removed[J],be=N.indexOf(_e);be>=0&&(N[be]=null,I[be].disconnect(_e))}for(let J=0;J<R.added.length;J++){const _e=R.added[J];let be=N.indexOf(_e);if(be===-1){for(let ke=0;ke<I.length;ke++)if(ke>=N.length){N.push(_e),be=ke;break}else if(N[ke]===null){N[ke]=_e,be=ke;break}if(be===-1)break}const Se=I[be];Se&&Se.connect(_e)}}function ne(R,J){J===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(J.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(l===null)return;let J=R.near,_e=R.far;y.texture!==null&&(y.depthNear>0&&(J=y.depthNear),y.depthFar>0&&(_e=y.depthFar)),k.near=V.near=z.near=J,k.far=V.far=z.far=_e,(le!==k.near||ie!==k.far)&&(l.updateRenderState({depthNear:k.near,depthFar:k.far}),le=k.near,ie=k.far),k.layers.mask=R.layers.mask|6,z.layers.mask=k.layers.mask&-5,V.layers.mask=k.layers.mask&-3;const be=R.parent,Se=k.cameras;ne(k,be);for(let ke=0;ke<Se.length;ke++)ne(Se[ke],be);k.projectionMatrix.copy(z.projectionMatrix),k.projectionMatrixInverse.copy(z.projectionMatrixInverse),q===null&&R.isPerspectiveCamera&&(q={camera:R,fov:R.fov,zoom:R.zoom}),he(R,k,be)};function he(R,J,_e){_e===null?R.matrix.copy(J.matrixWorld):(R.matrix.copy(_e.matrixWorld),R.matrix.invert(),R.matrix.multiply(J.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(J.projectionMatrix),R.projectionMatrixInverse.copy(J.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=lu*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(S===null&&b===null))return p},this.setFoveation=function(R){p=R,S!==null&&(S.fixedFoveation=R),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=R)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(k)},this.getCameraTexture=function(R){return M[R]};let De=null;function ae(R,J){if(_=J.getViewerPose(m||h),E=J,_!==null){const _e=_.views;b!==null&&(e.setRenderTargetFramebuffer(O,b.framebuffer),e.setRenderTarget(O));let be=!1;_e.length!==k.cameras.length&&(k.cameras.length=0,be=!0);for(let Ee=0;Ee<_e.length;Ee++){const me=_e[Ee];let et=null;if(b!==null)et=b.getViewport(me);else{const Jt=g.getViewSubImage(S,me);et=Jt.viewport,Ee===0&&(e.setRenderTargetTextures(O,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(O))}let lt=$[Ee];lt===void 0&&(lt=new Wi,lt.layers.enable(Ee),lt.viewport=new hn,$[Ee]=lt),lt.matrix.fromArray(me.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(me.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(et.x,et.y,et.width,et.height),Ee===0&&(k.matrix.copy(lt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),be===!0&&k.cameras.push(lt)}const Se=l.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){g=s.getBinding();const Ee=g.getDepthInformation(_e[0]);Ee&&Ee.isValid&&Ee.texture&&y.init(Ee,l.renderState)}if(Se&&Se.includes("camera-access")&&D){e.state.unbindTexture(),g=s.getBinding();for(let Ee=0;Ee<_e.length;Ee++){const me=_e[Ee].camera;if(me){let et=M[me];et||(et=new xy,M[me]=et);const lt=g.getCameraImage(me);et.sourceTexture=lt}}}}for(let _e=0;_e<I.length;_e++){const be=N[_e],Se=I[_e];be!==null&&Se!==void 0&&Se.update(be,J,m||h)}De&&De(R,J),J.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:J}),E=null}const Re=new Ty;Re.setAnimationLoop(ae),this.setAnimationLoop=function(R){De=R},this.dispose=function(){}}}const lR=new un,Iy=new _t;Iy.set(-1,0,0,0,1,0,0,0,1);function uR(r,e){function i(y,M){y.matrixAutoUpdate===!0&&y.updateMatrix(),M.value.copy(y.matrix)}function s(y,M){M.color.getRGB(y.fogColor.value,yy(r)),M.isFog?(y.fogNear.value=M.near,y.fogFar.value=M.far):M.isFogExp2&&(y.fogDensity.value=M.density)}function l(y,M,U,H,O){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?u(y,M):M.isMeshLambertMaterial?(u(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(u(y,M),g(y,M)):M.isMeshPhongMaterial?(u(y,M),_(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(u(y,M),S(y,M),M.isMeshPhysicalMaterial&&b(y,M,O)):M.isMeshMatcapMaterial?(u(y,M),E(y,M)):M.isMeshDepthMaterial?u(y,M):M.isMeshDistanceMaterial?(u(y,M),D(y,M)):M.isMeshNormalMaterial?u(y,M):M.isLineBasicMaterial?(h(y,M),M.isLineDashedMaterial&&d(y,M)):M.isPointsMaterial?p(y,M,U,H):M.isSpriteMaterial?m(y,M):M.isShadowMaterial?(y.color.value.copy(M.color),y.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function u(y,M){y.opacity.value=M.opacity,M.color&&y.diffuse.value.copy(M.color),M.emissive&&y.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.bumpMap&&(y.bumpMap.value=M.bumpMap,i(M.bumpMap,y.bumpMapTransform),y.bumpScale.value=M.bumpScale,M.side===vi&&(y.bumpScale.value*=-1)),M.normalMap&&(y.normalMap.value=M.normalMap,i(M.normalMap,y.normalMapTransform),y.normalScale.value.copy(M.normalScale),M.side===vi&&y.normalScale.value.negate()),M.displacementMap&&(y.displacementMap.value=M.displacementMap,i(M.displacementMap,y.displacementMapTransform),y.displacementScale.value=M.displacementScale,y.displacementBias.value=M.displacementBias),M.emissiveMap&&(y.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,y.emissiveMapTransform)),M.specularMap&&(y.specularMap.value=M.specularMap,i(M.specularMap,y.specularMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest);const U=e.get(M),H=U.envMap,O=U.envMapRotation;H&&(y.envMap.value=H,y.envMapRotation.value.setFromMatrix4(lR.makeRotationFromEuler(O)).transpose(),H.isCubeTexture&&H.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Iy),y.reflectivity.value=M.reflectivity,y.ior.value=M.ior,y.refractionRatio.value=M.refractionRatio),M.lightMap&&(y.lightMap.value=M.lightMap,y.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,y.lightMapTransform)),M.aoMap&&(y.aoMap.value=M.aoMap,y.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,y.aoMapTransform))}function h(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform))}function d(y,M){y.dashSize.value=M.dashSize,y.totalSize.value=M.dashSize+M.gapSize,y.scale.value=M.scale}function p(y,M,U,H){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.size.value=M.size*U,y.scale.value=H*.5,M.map&&(y.map.value=M.map,i(M.map,y.uvTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function m(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.rotation.value=M.rotation,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function _(y,M){y.specular.value.copy(M.specular),y.shininess.value=Math.max(M.shininess,1e-4)}function g(y,M){M.gradientMap&&(y.gradientMap.value=M.gradientMap)}function S(y,M){y.metalness.value=M.metalness,M.metalnessMap&&(y.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,y.metalnessMapTransform)),y.roughness.value=M.roughness,M.roughnessMap&&(y.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,y.roughnessMapTransform)),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)}function b(y,M,U){y.ior.value=M.ior,M.diffuseRoughness>0&&(y.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),M.sheen>0&&(y.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),y.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(y.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,y.sheenColorMapTransform)),M.sheenRoughnessMap&&(y.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,y.sheenRoughnessMapTransform))),M.clearcoat>0&&(y.clearcoat.value=M.clearcoat,y.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(y.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,y.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(y.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===vi&&y.clearcoatNormalScale.value.negate())),M.dispersion>0&&(y.dispersion.value=M.dispersion),M.retroreflectivity>0&&(y.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(y.iridescence.value=M.iridescence,y.iridescenceIOR.value=M.iridescenceIOR,y.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(y.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,y.iridescenceMapTransform)),M.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),M.transmission>0&&(y.transmission.value=M.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),M.transmissionMap&&(y.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,y.transmissionMapTransform)),y.thickness.value=M.thickness,M.thicknessMap&&(y.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=M.attenuationDistance,y.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(y.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(y.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=M.specularIntensity,y.specularColor.value.copy(M.specularColor),M.specularColorMap&&(y.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,y.specularColorMapTransform)),M.specularIntensityMap&&(y.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,M){M.matcap&&(y.matcap.value=M.matcap)}function D(y,M){const U=e.get(M).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function cR(r,e,i,s){let l={},u={};function h(U,H){const O=H.program;s.uniformBlockBinding(U,O,l[U.id])}function d(U,H){let O=l[U.id];O===void 0&&(E(U),O=p(U),l[U.id]=O,U.addEventListener("dispose",y));const I=H.program;s.updateUBOMapping(U,I);const N=e.render.frame;u[U.id]!==N&&(m(U),u[U.id]=N)}function p(U){const H=r.createBuffer(),O=U.__size,I=U.usage;return r.bindBuffer(r.UNIFORM_BUFFER,H),r.bufferData(r.UNIFORM_BUFFER,O,I),r.bindBuffer(r.UNIFORM_BUFFER,null),H}function m(U){const H=l[U.id],O=U.uniforms,I=U.__cache;r.bindBuffer(r.UNIFORM_BUFFER,H);for(let N=0,x=O.length;N<x;N++){const C=O[N];if(Array.isArray(C))for(let q=0,z=C.length;q<z;q++)_(C[q],N,q,I);else _(C,N,0,I)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function _(U,H,O,I){if(S(U,H,O,I)===!0){const N=U.__offset,x=U.value;if(Array.isArray(x)){let C=0;for(let q=0;q<x.length;q++){const z=x[q],V=D(z,!0);g(z,U.__data,C),C+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,U.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,N,U.__data)}}function g(U,H,O){typeof U=="number"||typeof U=="boolean"?H[O]=U:U.isMatrix3?(H[O]=U.elements[0],H[O+1]=U.elements[1],H[O+2]=U.elements[2],H[O+3]=0,H[O+4]=U.elements[3],H[O+5]=U.elements[4],H[O+6]=U.elements[5],H[O+7]=0,H[O+8]=U.elements[6],H[O+9]=U.elements[7],H[O+10]=U.elements[8],H[O+11]=0):ArrayBuffer.isView(U)?H.set(U.subarray(0,H.length-O),O):U.toArray(H,O)}function S(U,H,O,I){const N=U.value,x=H+"_"+O;if(Array.isArray(N)){I[x]===void 0&&(I[x]=[]);const C=I[x];let q=!1;for(let z=0;z<N.length;z++)b(N[z],C,z)===!0&&(q=!0);return q}return b(N,I,x)}function b(U,H,O){if(H[O]===void 0)return typeof U=="number"||typeof U=="boolean"?H[O]=U:ArrayBuffer.isView(U)?H[O]=U.slice():H[O]=U.clone(),!0;{const I=H[O];if(typeof U=="number"||typeof U=="boolean"){if(I!==U)return H[O]=U,!0}else{if(ArrayBuffer.isView(U))return!0;if(I.equals(U)===!1)return I.copy(U),!0}}return!1}function E(U){const H=U.uniforms;let O=0;const I=16;for(let x=0,C=H.length;x<C;x++){const q=Array.isArray(H[x])?H[x]:[H[x]];for(let z=0,V=q.length;z<V;z++){const $=q[z],k=Array.isArray($.value)?$.value:[$.value],le=Array.isArray(H[x])||Array.isArray($.value);let ie=O;for(let G=0,Q=k.length;G<Q;G++){const ne=k[G],he=D(ne,le),De=O%I,ae=De%he.boundary,Re=De+ae;O+=ae,Re!==0&&I-Re<he.storage&&(O+=I-Re),G===0&&(ie=O),O+=he.storage}const Y=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new Y((O-ie)/Float32Array.BYTES_PER_ELEMENT),$.__offset=ie}}const N=O%I;return N>0&&(O+=I-N),U.__size=O,U.__cache={},this}function D(U,H){const O={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(O.boundary=4,O.storage=4):U.isVector2?(O.boundary=8,O.storage=8):U.isVector3||U.isColor?(O.boundary=16,O.storage=12):U.isVector4?(O.boundary=16,O.storage=16):U.isMatrix3?(O.boundary=16,O.storage=48):U.isMatrix4?(O.boundary=16,O.storage=64):U.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(U)?(O.boundary=16,O.storage=U.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",U),H===!0&&(O.boundary=16,O.storage=Math.ceil(O.storage/16)*16),O}function y(U){const H=U.target;H.removeEventListener("dispose",y),r.deleteBuffer(l[H.id]),delete l[H.id],delete u[H.id]}function M(){for(const U in l)r.deleteBuffer(l[U]);l={},u={}}return{bind:h,update:d,dispose:M}}const fR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sa=null;function hR(){return Sa===null&&(Sa=new JE(fR,16,16,xr,Aa),Sa.name="DFG_LUT",Sa.minFilter=_i,Sa.magFilter=_i,Sa.wrapS=Ja,Sa.wrapT=Ja,Sa.generateMipmaps=!1,Sa.needsUpdate=!0),Sa}class dR{constructor(e={}){const{canvas:i=fE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:S=!1,outputBufferType:b=Ni}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=h;const D=b,y=new Set([qm,Wm,Xm]),M=new Set([Ni,Ta,ru,Bo,Vm,km]),U=new Uint32Array(4),H=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]};let I=null,N=null;const x=[],C=[];let q=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let V=!1,$=null,k=null,le=null,ie=null;this._outputColorSpace=mi;let Y=0,G=0,Q=null,ne=-1,he=null;const De=new hn,ae=new hn;let Re=null;const R=new At(0);let J=0,_e=i.width,be=i.height,Se=1,ke=null,st=null;const Ee=new hn(0,0,_e,be),me=new hn(0,0,_e,be);let et=!1;const lt=new uu,Jt=new e0;let Ft=!1,Xt=!1;const ct=new un,vn=new j,pn=new hn,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bn=!1;function Fn(){return Q===null?Se:1}let Z=s;function Yn(w,W){return i.getContext(w,W)}let qt,$t,Pe,en,ut,ht,L,A,re,Ae,ye,Ue,Ie,pe,ve,Le,je,F,ge,we,Ce,Be,ze;try{const w={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Fm}`),i.addEventListener("webglcontextlost",at,!1),i.addEventListener("webglcontextrestored",tt,!1),i.addEventListener("webglcontextcreationerror",Xe,!1),Z===null){const W="webgl2";if(Z=Yn(W,w),Z===null)throw Yn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(w){throw i.removeEventListener("webglcontextlost",at,!1),i.removeEventListener("webglcontextrestored",tt,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),Gt("WebGLRenderer: "+w.message),w}function $e(){qt=new g3(Z),qt.init(),Ce=new iR(Z,qt),$t=new s3(Z,qt,e,Ce),Pe=new tR(Z,qt),$t.reversedDepthBuffer&&S&&Pe.buffers.depth.setReversed(!0),k=Z.createFramebuffer(),le=Z.createFramebuffer(),ie=Z.createFramebuffer(),en=new S3(Z),ut=new Gw,ht=new nR(Z,qt,Pe,ut,$t,Ce,en),L=new m3(z),A=new _T(Z),Be=new i3(Z,A),re=new _3(Z,A,en,Be),Ae=new y3(Z,re,A,Be,en),F=new x3(Z,$t,ht),ve=new r3(ut),ye=new Hw(z,L,qt,$t,Be,ve),Ue=new uR(z,ut),Ie=new kw,pe=new jw(qt),je=new n3(z,L,Pe,Ae,E,p),Le=new eR(z,Ae,$t),ze=new cR(Z,en,$t,Pe),ge=new a3(Z,qt,en),we=new v3(Z,qt,en),en.programs=ye.programs,z.capabilities=$t,z.extensions=qt,z.properties=ut,z.renderLists=Ie,z.shadowMap=Le,z.state=Pe,z.info=en}D!==Ni&&(q=new b3(D,i.width,i.height,d,l,u));const Te=new oR(z,Z);this.xr=Te,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(w){w===void 0||w===Se||(Se=w,this.setSize(_e,be,!1))},this.getSize=function(w){return w.set(_e,be)},this.setSize=function(w,W,de=!0){if(Te.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=w,be=W,i.width=Math.floor(w*Se),i.height=Math.floor(W*Se),de===!0&&(i.style.width=w+"px",i.style.height=W+"px"),q!==null&&q.setSize(i.width,i.height),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(_e*Se,be*Se).floor()},this.setDrawingBufferSize=function(w,W,de){_e=w,be=W,Se=de,i.width=Math.floor(w*de),i.height=Math.floor(W*de),q!==null&&q.setSize(i.width,i.height),this.setViewport(0,0,w,W)},this.setEffects=function(w){if(D===Ni){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let W=0;W<w.length;W++)if(w[W].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(De)},this.getViewport=function(w){return w.copy(Ee)},this.setViewport=function(w,W,de,oe){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,W,de,oe),Pe.viewport(De.copy(Ee).multiplyScalar(Fn()).round())},this.getScissor=function(w){return w.copy(me)},this.setScissor=function(w,W,de,oe){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,W,de,oe),Pe.scissor(ae.copy(me).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(w){Pe.setScissorTest(et=w)},this.setOpaqueSort=function(w){ke=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,de=!0){let oe=0;if(w){let ce=!1;if(Q!==null){const Ne=Q.texture.format;ce=y.has(Ne)}if(ce){const Ne=Q.texture.type,Ye=M.has(Ne),Oe=je.getClearColor(),Fe=je.getClearAlpha(),nt=Oe.r,rt=Oe.g,St=Oe.b;Ye?(U[0]=nt,U[1]=rt,U[2]=St,U[3]=Fe,Z.clearBufferuiv(Z.COLOR,0,U)):(H[0]=nt,H[1]=rt,H[2]=St,H[3]=Fe,Z.clearBufferiv(Z.COLOR,0,H))}else oe|=Z.COLOR_BUFFER_BIT}W&&(oe|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(oe|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&Z.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),$=w},this.dispose=function(){i.removeEventListener("webglcontextlost",at,!1),i.removeEventListener("webglcontextrestored",tt,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),q!==null&&q.dispose(),je.dispose(),Ie.dispose(),pe.dispose(),ht.dispose(),ut.dispose(),L.dispose(),Ae.dispose(),re.dispose(),Be.dispose(),ze.dispose(),ye.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",rs),Te.removeEventListener("sessionend",Zo),wa.stop()};function at(w){w.preventDefault(),Df("WebGLRenderer: Context Lost."),V=!0}function tt(){Df("WebGLRenderer: Context Restored."),V=!1;const w=en.autoReset,W=Le.enabled,de=Le.autoUpdate,oe=Le.needsUpdate,ce=Le.type;$e(),en.autoReset=w,Le.enabled=W,Le.autoUpdate=de,Le.needsUpdate=oe,Le.type=ce}function Xe(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){const W=w.target;W.removeEventListener("dispose",Mt),cn(W)}function cn(w){Zn(w),ut.remove(w)}function Zn(w){const W=ut.get(w).programs;W!==void 0&&(W.forEach(function(de){ye.releaseProgram(de)}),(w.isShaderMaterial||w.isNodeMaterial)&&ye.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,de,oe,ce,Ne){W===null&&(W=Sn);const Ye=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Oe=hu(w,W,de,oe,ce);Pe.setMaterial(oe,Ye);let Fe=de.index,nt=1;if(oe.wireframe===!0){if(Fe=re.getWireframeAttribute(de),Fe===void 0)return;nt=2}const rt=de.drawRange,St=de.attributes.position;let Ge=rt.start*nt,Tt=(rt.start+rt.count)*nt;Ne!==null&&(Ge=Math.max(Ge,Ne.start*nt),Tt=Math.min(Tt,(Ne.start+Ne.count)*nt)),Fe!==null?(Ge=Math.max(Ge,0),Tt=Math.min(Tt,Fe.count)):St!=null&&(Ge=Math.max(Ge,0),Tt=Math.min(Tt,St.count));const fn=Tt-Ge;if(fn<0||fn===1/0)return;Be.setup(ce,oe,Oe,de,Fe);let Yt,Ot=ge;if(Fe!==null&&(Yt=A.get(Fe),Ot=we,Ot.setIndex(Yt)),ce.isMesh)oe.wireframe===!0?(Pe.setLineWidth(oe.wireframeLinewidth*Fn()),Ot.setMode(Z.LINES)):Ot.setMode(Z.TRIANGLES);else if(ce.isLine){let mn=oe.linewidth;mn===void 0&&(mn=1),Pe.setLineWidth(mn*Fn()),ce.isLineSegments?Ot.setMode(Z.LINES):ce.isLineLoop?Ot.setMode(Z.LINE_LOOP):Ot.setMode(Z.LINE_STRIP)}else ce.isPoints?Ot.setMode(Z.POINTS):ce.isSprite&&Ot.setMode(Z.TRIANGLES);if(ce.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{const mn=ce._multiDrawStarts,Qe=ce._multiDrawCounts,Ln=ce._multiDrawCount,zt=Fe?A.get(Fe).bytesPerElement:1,Ra=ut.get(oe).currentProgram.getUniforms();for(let dt=0;dt<Ln;dt++)Ra.setValue(Z,"_gl_DrawID",dt),Ot.render(mn[dt]/zt,Qe[dt])}else if(ce.isInstancedMesh)Ot.renderInstances(Ge,fn,ce.count);else if(de.isInstancedBufferGeometry){const mn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Qe=Math.min(de.instanceCount,mn);Ot.renderInstances(Ge,fn,Qe)}else Ot.render(Ge,fn)};function Ws(w,W,de,oe){$!==null&&w.isNodeMaterial&&$.setObject(oe,w),Ft===!0&&ve.setState(w,de,!1),w.transparent===!0&&w.side===ri&&w.forceSinglePass===!1?(w.side=vi,w.needsUpdate=!0,ls(w,W,oe),w.side=is,w.needsUpdate=!0,ls(w,W,oe),w.side=ri):ls(w,W,oe)}this.compile=function(w,W,de=null){de===null&&(de=w),$!==null&&$.renderStart(w,W,de),N=pe.get(de),N.init(W),C.push(N),de.traverseVisible(function(ce){ce.isLight&&ce.layers.test(W.layers)&&(N.pushLight(ce),ce.castShadow&&N.pushShadow(ce))}),w!==de&&w.traverseVisible(function(ce){ce.isLight&&ce.layers.test(W.layers)&&(N.pushLight(ce),ce.castShadow&&N.pushShadow(ce))}),N.setupLights(),$!==null&&$.updateLights(N.state.lightsArray),Xt=this.localClippingEnabled,Ft=ve.init(this.clippingPlanes,Xt),Ft===!0&&ve.setGlobalState(this.clippingPlanes,W),$!==null&&Le.render(N.state.shadowsArray,de,W);const oe=new Set;return w.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;const Ne=ce.material;if(Ne)if(Array.isArray(Ne))for(let Ye=0;Ye<Ne.length;Ye++){const Oe=Ne[Ye];Ws(Oe,de,W,ce),oe.add(Oe)}else Ws(Ne,de,W,ce),oe.add(Ne)}),N=C.pop(),$!==null&&$.renderEnd(),oe},this.compileAsync=function(w,W,de=null){const oe=this.compile(w,W,de);return new Promise(ce=>{function Ne(){if(oe.forEach(function(Ye){const Fe=ut.get(Ye).currentProgram;(Fe===void 0||Fe.isReady())&&oe.delete(Ye)}),oe.size===0){ce(w);return}setTimeout(Ne,10)}qt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let qi=null;function Er(w){qi&&qi(w)}function rs(){wa.stop()}function Zo(){wa.start()}const wa=new Ty;wa.setAnimationLoop(Er),typeof self<"u"&&wa.setContext(self),this.setAnimationLoop=function(w){qi=w,Te.setAnimationLoop(w),w===null?wa.stop():wa.start()},Te.addEventListener("sessionstart",rs),Te.addEventListener("sessionend",Zo),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;$!==null&&$.renderStart(w,W);const de=Te.enabled===!0&&Te.isPresenting===!0,oe=q!==null&&(Q===null||de)&&q.begin(z,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(W),W=Te.getCamera()),w.isScene===!0&&w.onBeforeRender(z,w,W,Q),N=pe.get(w,C.length),N.init(W),N.state.textureUnits=ht.getTextureUnits(),C.push(N),ct.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Jt.setFromArrayCamera(W):lt.setFromProjectionMatrix(ct,sa,W.reversedDepth),Xt=this.localClippingEnabled,Ft=ve.init(this.clippingPlanes,Xt),I=Ie.get(w,x.length),I.init(),x.push(I),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){const Ye=z.xr.getDepthSensingMesh();Ye!==null&&Tr(Ye,W,-1/0,z.sortObjects)}Tr(w,W,0,z.sortObjects),I.finish(),$!==null&&$.updateLights(N.state.lightsArray),z.sortObjects===!0&&I.sort(ke,st),Bn=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Bn&&je.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&ve.beginShadows();const ce=N.state.shadowsArray;if(Le.render(ce,w,W),Ft===!0&&ve.endShadows(),(oe&&q.hasRenderPass())===!1){const Ye=I.opaque,Oe=I.transmissive;if(N.setupLights(),W.isArrayCamera){const Fe=W.cameras;if(Oe.length>0)for(let nt=0,rt=Fe.length;nt<rt;nt++){const St=Fe[nt];os(Ye,Oe,w,St)}Bn&&je.render(w);for(let nt=0,rt=Fe.length;nt<rt;nt++){const St=Fe[nt];Ar(I,w,St,St.viewport)}}else Oe.length>0&&os(Ye,Oe,w,W),Bn&&je.render(w),Ar(I,w,W)}Q!==null&&G===0&&(ht.updateMultisampleRenderTarget(Q),ht.updateRenderTargetMipmap(Q)),oe&&q.end(z),w.isScene===!0&&w.onAfterRender(z,w,W),Be.resetDefaultState(),ne=-1,he=null,C.pop(),C.length>0?(N=C[C.length-1],ht.setTextureUnits(N.state.textureUnits),Ft===!0&&ve.setGlobalState(z.clippingPlanes,N.state.camera)):N=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,$!==null&&$.renderEnd()};function Tr(w,W,de,oe){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)de=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)N.pushLight(w),w.castShadow&&N.pushShadow(w);else if(w.isSprite){const Ye=W.isArrayCamera?Jt:lt;if(!w.frustumCulled||w.intersectsFrustum(Ye)){oe&&pn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ct);const Oe=Ae.update(w),Fe=w.material;Fe.visible&&I.push(w,Oe,Fe,de,pn.z,null,W)}}else if(w.isMesh||w.isLine||w.isPoints){const Ye=W.isArrayCamera?Jt:lt;if(!w.frustumCulled||w.intersectsFrustum(Ye)){const Oe=Ae.update(w),Fe=w.material;if(oe&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),pn.copy(w.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),pn.copy(Oe.boundingSphere.center)),pn.applyMatrix4(w.matrixWorld).applyMatrix4(ct)),Array.isArray(Fe)){const nt=Oe.groups;for(let rt=0,St=nt.length;rt<St;rt++){const Ge=nt[rt],Tt=Fe[Ge.materialIndex];Tt&&Tt.visible&&I.push(w,Oe,Tt,de,pn.z,Ge,W)}}else Fe.visible&&I.push(w,Oe,Fe,de,pn.z,null,W)}}}const Ne=w.children;for(let Ye=0,Oe=Ne.length;Ye<Oe;Ye++)Tr(Ne[Ye],W,de,oe)}function Ar(w,W,de,oe){const{opaque:ce,transmissive:Ne,transparent:Ye}=w;N.setupLightsView(de),Ft===!0&&ve.setGlobalState(z.clippingPlanes,de),oe&&Pe.viewport(De.copy(oe)),ce.length>0&&wr(ce,W,de),Ne.length>0&&wr(Ne,W,de),Ye.length>0&&wr(Ye,W,de),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function os(w,W,de,oe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[oe.id]===void 0){const Ge=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[oe.id]=new Ea(1,1,{generateMipmaps:!0,type:Ge?Aa:Ni,minFilter:zo,samples:Math.max(4,$t.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}const Ne=N.state.transmissionRenderTarget[oe.id],Ye=oe.viewport||De;Ne.setSize(Ye.z*z.transmissionResolutionScale,Ye.w*z.transmissionResolutionScale);const Oe=z.getRenderTarget(),Fe=z.getActiveCubeFace(),nt=z.getActiveMipmapLevel();z.setRenderTarget(Ne),z.getClearColor(R),J=z.getClearAlpha(),J<1&&z.setClearColor(16777215,.5),z.clear(),Bn&&je.render(de);const rt=z.toneMapping;z.toneMapping=es;const St=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),N.setupLightsView(oe),Ft===!0&&ve.setGlobalState(z.clippingPlanes,oe),wr(w,de,oe),ht.updateMultisampleRenderTarget(Ne),ht.updateRenderTargetMipmap(Ne),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Tt=0,fn=W.length;Tt<fn;Tt++){const Yt=W[Tt],{object:Ot,geometry:mn,material:Qe,group:Ln}=Yt;if(Qe.side===ri&&Ot.layers.test(oe.layers)){const zt=Qe.side;Qe.side=vi,Qe.needsUpdate=!0,jo(Ot,de,oe,mn,Qe,Ln),Qe.side=zt,Qe.needsUpdate=!0,Ge=!0}}Ge===!0&&(ht.updateMultisampleRenderTarget(Ne),ht.updateRenderTargetMipmap(Ne))}z.setRenderTarget(Oe,Fe,nt),z.setClearColor(R,J),St!==void 0&&(oe.viewport=St),z.toneMapping=rt}function wr(w,W,de){const oe=W.isScene===!0?W.overrideMaterial:null;for(let ce=0,Ne=w.length;ce<Ne;ce++){const Ye=w[ce],{object:Oe,geometry:Fe,group:nt}=Ye;let rt=Ye.material;rt.allowOverride===!0&&oe!==null&&(rt=oe),Oe.layers.test(de.layers)&&jo(Oe,W,de,Fe,rt,nt)}}function jo(w,W,de,oe,ce,Ne){$!==null&&ce.isNodeMaterial&&$.setObject(w,ce),w.onBeforeRender(z,W,de,oe,ce,Ne),w.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ce.onBeforeRender(z,W,de,oe,w,Ne),ce.transparent===!0&&ce.side===ri&&ce.forceSinglePass===!1?(ce.side=vi,ce.needsUpdate=!0,z.renderBufferDirect(de,W,oe,ce,w,Ne),ce.side=is,ce.needsUpdate=!0,z.renderBufferDirect(de,W,oe,ce,w,Ne),ce.side=ri):z.renderBufferDirect(de,W,oe,ce,w,Ne),w.onAfterRender(z,W,de,oe,ce,Ne)}function Ko(w){let W=0;for(const de of w)de.texture!==null&&W++;return W}function ls(w,W,de){W.isScene!==!0&&(W=Sn);const oe=ut.get(w),ce=N.state.lights,Ne=N.state.shadowsArray,Ye=ce.state.version,Oe=ye.getParameters(w,ce.state,Ne,W,de,N.state.lightProbeGridArray),Fe=ye.getProgramCacheKey(Oe);let nt=oe.programs;oe.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?W.environment:null,oe.fog=W.fog;const rt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;oe.envMap=L.get(w.envMap||oe.environment,rt),oe.envMapRotation=oe.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,nt===void 0&&(w.addEventListener("dispose",Mt),nt=new Map,oe.programs=nt,oe.programVariants=new Map);let St=nt.get(Fe);if(St!==void 0){if(oe.currentProgram===St&&oe.lightsStateVersion===Ye)return Jo(w,Oe),St}else Oe.uniforms=ye.getUniforms(w),$!==null&&w.isNodeMaterial&&$.build(w,de,Oe),w.onBeforeCompile(Oe,z),St=ye.acquireProgram(Oe,Fe),nt.set(Fe,St),oe.uniforms=Oe.uniforms;const Ge=oe.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ge.clippingPlanes=ve.uniform),Jo(w,Oe),oe.needsLights=Cn(w),oe.lightsStateVersion=Ye,oe.needsLights&&(Ge.ambientLightColor.value=ce.state.ambient,Ge.sunLights.value=ce.state.sun,Ge.sunLightShadows.value=ce.state.sunShadow,Ge.directionalLights.value=ce.state.directional,Ge.directionalLightShadows.value=ce.state.directionalShadow,Ge.spotLights.value=ce.state.spot,Ge.spotLightShadows.value=ce.state.spotShadow,Ge.rectAreaLights.value=ce.state.rectArea,Ge.ltc_1.value=ce.state.rectAreaLTC1,Ge.ltc_2.value=ce.state.rectAreaLTC2,Ge.pointLights.value=ce.state.point,Ge.pointLightShadows.value=ce.state.pointShadow,Ge.hemisphereLights.value=ce.state.hemi,Ge.sunShadowMatrix.value=ce.state.sunShadowMatrix,Ge.sunShadowCascade.value=ce.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ce.state.spotLightMatrix,Ge.spotLightMap.value=ce.state.spotLightMap,Ge.pointShadowMatrix.value=ce.state.pointShadowMatrix),oe.numLightProbeGrids=Ko(N.state.lightProbeGridArray),oe.currentProgram=St,oe.uniformsList=null,St}function Qo(w,W,de,oe,ce){const Ne=ut.get(w),Ye=Ne.currentProgram.id+","+oe+","+ce;let Oe=Ne.programVariants.get(Ye);return Oe===void 0?(Oe=ls(w,W,de),Ne.programVariants.set(Ye,Oe)):(Ne.currentProgram=Oe,Ne.uniformsList=null,Ne.outputColorSpace=oe,Ne.toneMapping=ce),Oe}function Rr(w){if(w.uniformsList===null){const W=w.currentProgram.getUniforms();w.uniformsList=bf.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Jo(w,W){const de=ut.get(w);de.outputColorSpace=W.outputColorSpace,de.batching=W.batching,de.batchingColor=W.batchingColor,de.instancing=W.instancing,de.instancingColor=W.instancingColor,de.instancingMorph=W.instancingMorph,de.skinning=W.skinning,de.morphTargets=W.morphTargets,de.morphNormals=W.morphNormals,de.morphColors=W.morphColors,de.morphTargetsCount=W.morphTargetsCount,de.numClippingPlanes=W.numClippingPlanes,de.numIntersection=W.numClipIntersection,de.vertexAlphas=W.vertexAlphas,de.vertexTangents=W.vertexTangents,de.toneMapping=W.toneMapping}function hu(w,W,de,oe,ce){W.isScene!==!0&&(W=Sn),ht.resetTextureUnits();const Ne=W.fog,Ye=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?W.environment:null,Oe=Q===null?z.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Pt.workingColorSpace,Fe=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,nt=L.get(oe.envMap||Ye,Fe),rt=oe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,St=!!de.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ge=!!de.morphAttributes.position,Tt=!!de.morphAttributes.normal,fn=!!de.morphAttributes.color;let Yt=es;oe.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Yt=z.toneMapping);const Ot=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,mn=Ot!==void 0?Ot.length:0,Qe=ut.get(oe),Ln=N.state.lights;if(Ft===!0&&(Xt===!0||w!==he)){const nn=w===he&&oe.id===ne;ve.setState(oe,w,nn)}let zt=!1,Ra=!1;oe.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Ln.state.version||ce.isBatchedMesh&&Qe.batching===!1||!ce.isBatchedMesh&&Qe.batching===!0||ce.isBatchedMesh&&Qe.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&Qe.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&Qe.instancing===!1||!ce.isInstancedMesh&&Qe.instancing===!0||ce.isSkinnedMesh&&Qe.skinning===!1||!ce.isSkinnedMesh&&Qe.skinning===!0||ce.isInstancedMesh&&Qe.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Qe.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Qe.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Qe.instancingMorph===!1&&ce.morphTexture!==null||Qe.envMap!==nt||oe.fog===!0&&Qe.fog!==Ne||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ve.numPlanes||Qe.numIntersection!==ve.numIntersection)||Qe.vertexAlphas!==rt||Qe.vertexTangents!==St||Qe.morphTargets!==Ge||Qe.morphNormals!==Tt||Qe.morphColors!==fn||Qe.morphTargetsCount!==mn||Qe.numLightProbeGrids!==Ko(N.state.lightProbeGridArray)?zt=!0:(Qe.outputColorSpace!==Oe||Qe.toneMapping!==Yt)&&(Ra=!0):(zt=!0,Qe.__version=oe.version);let dt=Qe.currentProgram;(zt===!0||Ra===!0)&&(dt=Ra===!0?Qo(oe,W,ce,Oe,Yt):ls(oe,W,ce),$&&oe.isNodeMaterial&&$.onUpdateProgram(oe,dt,Qe));let qs=!1,Si=!1,Oi=!1;const xt=dt.getUniforms(),Vt=Qe.uniforms;if(Pe.useProgram(dt.program)&&(qs=!0,Si=!0,Oi=!0),oe.id!==ne&&(ne=oe.id,Si=!0),qs||he!==w){Pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(Z,"projectionMatrix",w.projectionMatrix),xt.setValue(Z,"viewMatrix",w.matrixWorldInverse);const gn=xt.map.cameraPosition;gn!==void 0&&gn.setValue(Z,vn.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&xt.setValue(Z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&xt.setValue(Z,"isOrthographic",w.isOrthographicCamera===!0),he!==w&&(he=w,Si=!0,Oi=!0)}if(Qe.needsLights&&(Ln.state.sunShadowMap.length>0&&xt.setValue(Z,"sunShadowMap",Ln.state.sunShadowMap,ht),Ln.state.directionalShadowMap.length>0&&xt.setValue(Z,"directionalShadowMap",Ln.state.directionalShadowMap,ht),Ln.state.spotShadowMap.length>0&&xt.setValue(Z,"spotShadowMap",Ln.state.spotShadowMap,ht),Ln.state.pointShadowMap.length>0&&xt.setValue(Z,"pointShadowMap",Ln.state.pointShadowMap,ht)),ce.isSkinnedMesh){xt.setOptional(Z,ce,"bindMatrix"),xt.setOptional(Z,ce,"bindMatrixInverse");const nn=ce.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),xt.setValue(Z,"boneTexture",nn.boneTexture,ht))}ce.isBatchedMesh&&(xt.setOptional(Z,ce,"batchingTexture"),xt.setValue(Z,"batchingTexture",ce._matricesTexture,ht),xt.setOptional(Z,ce,"batchingIdTexture"),xt.setValue(Z,"batchingIdTexture",ce._indirectTexture,ht),xt.setOptional(Z,ce,"batchingColorTexture"),ce._colorsTexture!==null&&xt.setValue(Z,"batchingColorTexture",ce._colorsTexture,ht));const li=de.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&F.update(ce,de,dt),(Si||Qe.receiveShadow!==ce.receiveShadow)&&(Qe.receiveShadow=ce.receiveShadow,xt.setValue(Z,"receiveShadow",ce.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&W.environment!==null&&(Vt.envMapIntensity.value=W.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=hR()),Si){if(xt.setValue(Z,"toneMappingExposure",z.toneMappingExposure),Qe.needsLights&&Yi(Vt,Oi),Ne&&oe.fog===!0&&Ue.refreshFogUniforms(Vt,Ne),Ue.refreshMaterialUniforms(Vt,oe,Se,be,N.state.transmissionRenderTarget[w.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){const nn=O;let gn=0;for(const xi of N.state.lightProbeGridArray)xi.texture!==null&&(nn.textures[gn]=xi.texture,nn.min[gn]=xi.boundingBox.min,nn.max[gn]=xi.boundingBox.max,nn.resolution[gn]=xi.resolution,nn.intensity[gn]=xi.intensity,gn++);for(const xi in nn)nn[xi].length=gn;Vt.probesSH.value=nn.textures,Vt.probesMin.value=nn.min,Vt.probesMax.value=nn.max,Vt.probesResolution.value=nn.resolution,Vt.probesIntensity.value=nn.intensity}bf.upload(Z,Rr(Qe),Vt,ht)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(bf.upload(Z,Rr(Qe),Vt,ht),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&xt.setValue(Z,"center",ce.center),xt.setValue(Z,"modelViewMatrix",ce.modelViewMatrix),xt.setValue(Z,"normalMatrix",ce.normalMatrix),xt.setValue(Z,"modelMatrix",ce.matrixWorld),oe.uniformsGroups!==void 0){const nn=oe.uniformsGroups;for(let gn=0,xi=nn.length;gn<xi;gn++){const du=nn[gn];ze.update(du,dt),ze.bind(du,dt)}}return dt}function Yi(w,W){w.ambientLightColor.needsUpdate=W,w.sunLights.needsUpdate=W,w.sunLightShadows.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Cn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,W,de){const oe=ut.get(w);oe.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ut.get(w.texture).__webglTexture=W,ut.get(w.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:de,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){const de=ut.get(w);de.__webglFramebuffer=W,de.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,de=0){Q=w,Y=W,G=de;let oe=null,ce=!1,Ne=!1;if(w){const Oe=ut.get(w);if(Oe.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(Z.FRAMEBUFFER,Oe.__webglFramebuffer),De.copy(w.viewport),ae.copy(w.scissor),Re=w.scissorTest,Pe.viewport(De),Pe.scissor(ae),Pe.setScissorTest(Re),ne=-1;return}else if(Oe.__webglFramebuffer===void 0)ht.setupRenderTarget(w);else if(Oe.__hasExternalTextures)ht.rebindTextures(w,ut.get(w.texture).__webglTexture,ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const rt=w.depthTexture;if(Oe.__boundDepthTexture!==rt){if(rt!==null&&ut.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(w)}}const Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ne=!0);const nt=ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?oe=nt[W][de]:oe=nt[W],ce=!0):w.samples>0&&ht.useMultisampledRTT(w)===!1?oe=ut.get(w).__webglMultisampledFramebuffer:Array.isArray(nt)?oe=nt[de]:oe=nt,De.copy(w.viewport),ae.copy(w.scissor),Re=w.scissorTest}else De.copy(Ee).multiplyScalar(Se).round(),ae.copy(me).multiplyScalar(Se).round(),Re=et;if(de!==0&&(oe=k),Pe.bindFramebuffer(Z.FRAMEBUFFER,oe)&&Pe.drawBuffers(w,oe),Pe.viewport(De),Pe.scissor(ae),Pe.setScissorTest(Re),ce){const Oe=ut.get(w.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Oe.__webglTexture,de)}else if(Ne){const Oe=W;for(let Fe=0;Fe<w.textures.length;Fe++){const nt=ut.get(w.textures[Fe]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Fe,nt.__webglTexture,de,Oe)}}else if(w!==null&&de!==0){const Oe=ut.get(w.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Oe.__webglTexture,de)}ne=-1};function Hn(w){const W=ut.get(w);return(W.__readFormat!==w.format||W.__readType!==w.type)&&(W.__readFormat=w.format,W.__readType=w.type,W.__formatReadable=$t.textureFormatReadable(w.format),W.__typeReadable=$t.textureTypeReadable(w.type)),W}this.readRenderTargetPixels=function(w,W,de,oe,ce,Ne,Ye,Oe=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ye!==void 0&&(Fe=Fe[Ye]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){const nt=Pe.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,Fe);try{const rt=w.textures[Oe],St=rt.format,Ge=rt.type;w.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Oe);const Tt=Hn(rt);if(Tt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-oe&&de>=0&&de<=w.height-ce&&Z.readPixels(W,de,oe,ce,Ce.convert(St),Ce.convert(Ge),Ne)}finally{Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(w,W,de,oe,ce,Ne,Ye,Oe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ye!==void 0&&(Fe=Fe[Ye]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(W>=0&&W<=w.width-oe&&de>=0&&de<=w.height-ce){const nt=Pe.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,Fe);const rt=w.textures[Oe],St=rt.format,Ge=rt.type;w.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Oe);const Tt=Hn(rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,fn),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ne.byteLength,Z.STREAM_READ),Z.readPixels(W,de,oe,ce,Ce.convert(St),Ce.convert(Ge),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,nt);const Yt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await hE(Z,Yt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,fn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ne),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(fn),Z.deleteSync(Yt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,de=0){const oe=Math.pow(2,-de),ce=Math.floor(w.image.width*oe),Ne=Math.floor(w.image.height*oe),Ye=W!==null?W.x:0,Oe=W!==null?W.y:0;ht.setTexture2D(w,0),Pe.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,de,0,0,Ye,Oe,ce,Ne),Pe.unbindTexture()},this.copyTextureToTexture=function(w,W,de=null,oe=null,ce=0,Ne=0){let Ye,Oe,Fe,nt,rt,St,Ge,Tt,fn;const Yt=w.isCompressedTexture?w.mipmaps[Ne]:w.image;if(de!==null)Ye=de.max.x-de.min.x,Oe=de.max.y-de.min.y,Fe=de.isBox3?de.max.z-de.min.z:1,nt=de.min.x,rt=de.min.y,St=de.isBox3?de.min.z:0;else{const xt=Math.pow(2,-ce);Ye=Math.floor(w.width*xt),Oe=Math.floor(w.height*xt),w.isDataArrayTexture?Fe=Yt.depth:w.isData3DTexture?Fe=Math.floor(Yt.depth*xt):Fe=1,nt=0,rt=0,St=0}oe!==null?(Ge=oe.x,Tt=oe.y,fn=oe.z):(Ge=0,Tt=0,fn=0);const Ot=Ce.convert(W.format),mn=Ce.convert(W.type);let Qe;W.isData3DTexture?(ht.setTexture3D(W,0),Qe=Z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ht.setTexture2DArray(W,0),Qe=Z.TEXTURE_2D_ARRAY):(ht.setTexture2D(W,0),Qe=Z.TEXTURE_2D),Pe.activeTexture(Z.TEXTURE0),Pe.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,W.flipY),Pe.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Pe.pixelStorei(Z.UNPACK_ALIGNMENT,W.unpackAlignment);const Ln=Pe.getParameter(Z.UNPACK_ROW_LENGTH),zt=Pe.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ra=Pe.getParameter(Z.UNPACK_SKIP_PIXELS),dt=Pe.getParameter(Z.UNPACK_SKIP_ROWS),qs=Pe.getParameter(Z.UNPACK_SKIP_IMAGES);Pe.pixelStorei(Z.UNPACK_ROW_LENGTH,Yt.width),Pe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Yt.height),Pe.pixelStorei(Z.UNPACK_SKIP_PIXELS,nt),Pe.pixelStorei(Z.UNPACK_SKIP_ROWS,rt),Pe.pixelStorei(Z.UNPACK_SKIP_IMAGES,St);const Si=w.isDataArrayTexture||w.isData3DTexture,Oi=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){const xt=ut.get(w),Vt=ut.get(W),li=ut.get(xt.__renderTarget),nn=ut.get(Vt.__renderTarget);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,li.__webglFramebuffer),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let gn=0;gn<Fe;gn++)Si&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ut.get(w).__webglTexture,ce,St+gn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ut.get(W).__webglTexture,Ne,fn+gn)),Z.blitFramebuffer(nt,rt,nt+Ye,rt+Oe,Ge,Tt,Ge+Ye,Tt+Oe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ce!==0||w.isRenderTargetTexture||ut.has(w)){const xt=ut.get(w),Vt=ut.get(W);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,le),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ie);for(let li=0;li<Fe;li++)Si?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,xt.__webglTexture,ce,St+li):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,xt.__webglTexture,ce),Oi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Vt.__webglTexture,Ne,fn+li):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Vt.__webglTexture,Ne),ce!==0?Z.blitFramebuffer(nt,rt,nt+Ye,rt+Oe,Ge,Tt,Ge+Ye,Tt+Oe,Z.COLOR_BUFFER_BIT,Z.NEAREST):Oi?Z.copyTexSubImage3D(Qe,Ne,Ge,Tt,fn+li,nt,rt,Ye,Oe):Z.copyTexSubImage2D(Qe,Ne,Ge,Tt,nt,rt,Ye,Oe);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Oi?w.isDataTexture||w.isData3DTexture?Z.texSubImage3D(Qe,Ne,Ge,Tt,fn,Ye,Oe,Fe,Ot,mn,Yt.data):W.isCompressedArrayTexture?Z.compressedTexSubImage3D(Qe,Ne,Ge,Tt,fn,Yt.width,Yt.height,Fe,Ot,Yt.data):Z.texSubImage3D(Qe,Ne,Ge,Tt,fn,Ye,Oe,Fe,Ot,mn,Yt):w.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ne,Ge,Tt,Ye,Oe,Ot,mn,Yt.data):w.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ne,Ge,Tt,Yt.width,Yt.height,Ot,Yt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ne,Ge,Tt,Ye,Oe,Ot,mn,Yt);Pe.pixelStorei(Z.UNPACK_ROW_LENGTH,Ln),Pe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,zt),Pe.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ra),Pe.pixelStorei(Z.UNPACK_SKIP_ROWS,dt),Pe.pixelStorei(Z.UNPACK_SKIP_IMAGES,qs),Ne===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Z.generateMipmap(Qe),Pe.unbindTexture()},this.initRenderTarget=function(w){ut.get(w).__webglFramebuffer===void 0&&ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ht.setTextureCube(w,0):w.isData3DTexture?ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ht.setTexture2DArray(w,0):ht.setTexture2D(w,0),Pe.unbindTexture()},this.resetState=function(){Y=0,G=0,Q=null,Pe.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pt._getUnpackColorSpace()}}const Di=[{id:"chassis",name:"Chassis",blurb:"The skeleton everything bolts to.",color:"#5aa9e6",parts:["chassisFrame","floorPan","wheelSet"]},{id:"engine",name:"Engine",blurb:"Power, valves, and a little smoke.",color:"#e76f51",parts:["engineBlock","cylinderHead","exhaustPipe"]},{id:"steering",name:"Steering",blurb:"Point the roadster where it goes.",color:"#e9b44c",parts:["steeringWheel","steeringColumn","steeringRack"]},{id:"cabin",name:"Cabin",blurb:"Where you actually sit.",color:"#4ecdc4",parts:["seat","dashboard","windshield"]}],gi={chassisFrame:{id:"chassisFrame",name:"Chassis frame",component:"chassis",slot:0,blurb:"Two rails, cross members, and a lot of bolt holes.",spot:"Floor · left of the bench"},floorPan:{id:"floorPan",name:"Floor pan",component:"chassis",slot:1,blurb:"The sheet-metal floor that holds everything else.",spot:"Floor · left wall corner"},wheelSet:{id:"wheelSet",name:"Wheel set",component:"chassis",slot:2,blurb:"An axle with four wheels and no excuses.",spot:"Floor · right side"},engineBlock:{id:"engineBlock",name:"Engine block",component:"engine",slot:0,blurb:"The bulky heart of the engine.",spot:"Floor · centre"},cylinderHead:{id:"cylinderHead",name:"Cylinder head",component:"engine",slot:1,blurb:"Valves, spark plugs, and the top end.",spot:"Floor · on a crate by the engine"},exhaustPipe:{id:"exhaustPipe",name:"Exhaust pipe",component:"engine",slot:2,blurb:"Carries the engine's breath away.",spot:"Floor · front centre"},steeringWheel:{id:"steeringWheel",name:"Steering wheel",component:"steering",slot:0,blurb:"Three-spoke, greased, and very important.",spot:"Floor · front left, on a stool"},steeringColumn:{id:"steeringColumn",name:"Steering column",component:"steering",slot:1,blurb:"The shaft between wheel and rack.",spot:"Floor · left wall"},steeringRack:{id:"steeringRack",name:"Steering rack",component:"steering",slot:2,blurb:"The toothed pinion and its arms.",spot:"Floor · right centre"},seat:{id:"seat",name:"Seat",component:"cabin",slot:0,blurb:"Fabric, foam, and a slight lean.",spot:"Floor · centre-left"},dashboard:{id:"dashboard",name:"Dashboard",component:"cabin",slot:1,blurb:"Gauges, a screen, and a little glow.",spot:"Floor · on a crate by the bench"},windshield:{id:"windshield",name:"Windshield",component:"cabin",slot:2,blurb:"One big piece of glass.",spot:"Floor · right wall"}},ya=Object.fromEntries(Di.map(r=>[r.id,r])),Ax=Object.keys(gi),uf=r=>ya[r].parts.map(e=>gi[e]),pR={chassisFrame:{x:-6,z:-4,yaw:.15,label:"Floor · left of the bench"},floorPan:{x:-8.8,z:-6.2,yaw:-.3,label:"Floor · left wall corner"},wheelSet:{x:7.5,z:-5,yaw:.4,label:"Floor · right side"},engineBlock:{x:1.8,z:-1.8,yaw:.1,label:"Floor · centre"},cylinderHead:{x:3.6,z:-3.2,yaw:-.3,label:"Floor · on a crate by the engine",lift:.45},exhaustPipe:{x:-2.8,z:1.2,yaw:.3,label:"Floor · front centre"},steeringWheel:{x:-5.6,z:4.2,yaw:.8,label:"Floor · front left, on a stool",lift:.72},steeringColumn:{x:-10,z:1,yaw:1.3,label:"Floor · left wall"},steeringRack:{x:6.4,z:1.8,yaw:-.6,label:"Floor · right centre"},seat:{x:-4,z:-1.2,yaw:2.3,label:"Floor · centre-left"},dashboard:{x:.9,z:-5,yaw:0,label:"Floor · on a crate by the bench",lift:.45},windshield:{x:9,z:-7,yaw:2.4,label:"Floor · right wall"}},Za={z:-7.2,top:1.05,left:-6,right:6,front:-6.3,back:-8.1},cf=2.8,ff=1.55,hf=[-.86,0,.86],iu={chassis:{id:"chassis",x:-4.5,z:-7.2,width:cf,depth:ff,slots:hf.map(r=>({x:r,z:.18}))},engine:{id:"engine",x:-1.5,z:-7.2,width:cf,depth:ff,slots:hf.map(r=>({x:r,z:.18}))},steering:{id:"steering",x:1.5,z:-7.2,width:cf,depth:ff,slots:hf.map(r=>({x:r,z:.18}))},cabin:{id:"cabin",x:4.5,z:-7.2,width:cf,depth:ff,slots:hf.map(r=>({x:r,z:.18}))}};function wx(r){const e=iu[r.component],i=e.slots[r.slot];return{x:e.x+i.x,y:Za.top+.015,z:e.z+i.z}}uf("chassis"),uf("engine"),uf("steering"),uf("cabin");const Im=[{id:"roadster",name:"Roadster",tagline:"Light and quick",description:"A low two-seater with a short hood.",shape:"roadster",bodyColor:15262420,accentColor:15316044,wheelColor:2830131,tireColor:1316890},{id:"pickup",name:"Pickup",tagline:"Load-bearing",description:"A useful bed and a chunky stance.",shape:"pickup",bodyColor:4157327,accentColor:15167313,wheelColor:3356732,tireColor:1316890},{id:"offroad",name:"Off-Roader",tagline:"Big clearance",description:"Tall panels and extra ground clearance.",shape:"offroad",bodyColor:5991242,accentColor:15316044,wheelColor:2830131,tireColor:1053718},{id:"sedan",name:"Sedan",tagline:"Comfortable cruise",description:"A four-door profile with a proper roof.",shape:"sedan",bodyColor:3096142,accentColor:5164484,wheelColor:3356732,tireColor:1316890}],Vo=Object.fromEntries(Im.map(r=>[r.id,r])),Pf="roadster";function Rx(r){return Vo[r]??Vo[Pf]}function Li(r,e,i,s={}){const l=document.createElement("canvas");l.width=r,l.height=e;const u=l.getContext("2d");if(!u)throw new Error("Could not create 2D canvas");i(u);const h=new tT(l);return h.colorSpace=s.srgb===!1?Ka:mi,s.repeat&&(h.wrapS=su,h.wrapT=su,h.repeat.set(s.repeat[0],s.repeat[1])),h.anisotropy=4,h.needsUpdate=!0,h}function cu(r,e,i,s,l,u){const h=Math.min(u,s/2,l/2);r.beginPath(),r.moveTo(e+h,i),r.arcTo(e+s,i,e+s,i+l,h),r.arcTo(e+s,i+l,e,i+l,h),r.arcTo(e,i+l,e,i,h),r.arcTo(e,i,e+s,i,h),r.closePath()}function mR(){return Li(512,512,r=>{r.fillStyle="#8b8d86",r.fillRect(0,0,512,512);const e=4,i=4,s=512/e;for(let l=0;l<i;l++)for(let u=0;u<e;u++){const h=(u+l)%2===0?"#999b93":"#8d8f88";r.fillStyle=h,r.fillRect(u*s+3,l*s+3,s-6,s-6);for(let d=0;d<26;d++){const p=u*s+8+Math.random()*(s-16),m=l*s+8+Math.random()*(s-16);r.fillStyle=`rgba(40,42,38,${.03+Math.random()*.06})`,r.fillRect(p,m,2+Math.random()*10,1+Math.random()*4)}(u+l)%3===0&&(r.strokeStyle="rgba(50,52,48,0.14)",r.lineWidth=2,r.beginPath(),r.moveTo(u*s+s*.2,l*s+s*.7),r.lineTo(u*s+s*.55,l*s+s*.35),r.stroke())}r.strokeStyle="#5c5f59",r.lineWidth=7;for(let l=0;l<=e;l++)r.beginPath(),r.moveTo(l*s,0),r.lineTo(l*s,512),r.stroke(),r.beginPath(),r.moveTo(0,l*s),r.lineTo(512,l*s),r.stroke();for(let l=0;l<5;l++){const u=Math.random()*512,h=Math.random()*512,d=8+Math.random()*26,p=r.createRadialGradient(u,h,0,u,h,d);p.addColorStop(0,"rgba(35,32,26,0.16)"),p.addColorStop(1,"rgba(35,32,26,0)"),r.fillStyle=p,r.fillRect(u-d,h-d,d*2,d*2)}},{repeat:[9,8],srgb:!0})}function gR(){return Li(256,256,r=>{r.fillStyle="#8b6242",r.fillRect(0,0,256,256);const e=64;for(let i=0;i<4;i++){r.fillStyle=i%2===0?"#8b6242":"#7d5538",r.fillRect(0,i*e,256,e);for(let s=0;s<26;s++){r.strokeStyle=`rgba(55,34,20,${.08+Math.random()*.14})`,r.lineWidth=1+Math.random()*2,r.beginPath();const l=i*e+6+Math.random()*(e-12);r.moveTo(0,l),r.bezierCurveTo(64,l+(Math.random()-.5)*14,192,l+(Math.random()-.5)*18,256,l+(Math.random()-.5)*8),r.stroke()}r.fillStyle="#3d271a",r.fillRect(0,i*e-2,256,4)}for(let i=0;i<4;i++){const s=Math.random()*256,l=Math.random()*256;r.strokeStyle="rgba(55,34,20,0.35)";for(let u=3;u<12;u+=3)r.lineWidth=1.5,r.beginPath(),r.ellipse(s,l,u,u*.6,0,0,Math.PI*2),r.stroke()}},{repeat:[2,1],srgb:!0})}function _R(){return Li(512,256,r=>{const e=r.createLinearGradient(0,0,0,256);e.addColorStop(0,"#8db8cf"),e.addColorStop(.62,"#c9d8d2"),e.addColorStop(1,"#e5dcc2"),r.fillStyle=e,r.fillRect(0,0,512,256);const i=r.createRadialGradient(390,58,4,390,58,55);i.addColorStop(0,"rgba(255,246,214,0.95)"),i.addColorStop(.35,"rgba(255,232,170,0.65)"),i.addColorStop(1,"rgba(255,232,170,0)"),r.fillStyle=i,r.fillRect(320,0,200,180),r.fillStyle="rgba(255,255,255,0.62)";for(const[s,l,u]of[[110,55,1],[190,80,.7],[285,45,.8],[75,105,.6]])r.beginPath(),r.ellipse(s,l,48*u,18*u,0,0,Math.PI*2),r.ellipse(s+26*u,l+6*u,32*u,14*u,0,0,Math.PI*2),r.fill();r.fillStyle="#7f9b7d",r.beginPath(),r.moveTo(0,190),r.quadraticCurveTo(120,130,250,190),r.quadraticCurveTo(360,145,512,200),r.lineTo(512,256),r.lineTo(0,256),r.closePath(),r.fill(),r.fillStyle="#5f7f68",r.beginPath(),r.moveTo(0,214),r.quadraticCurveTo(140,175,300,218),r.quadraticCurveTo(410,195,512,224),r.lineTo(512,256),r.lineTo(0,256),r.closePath(),r.fill();for(const[s,l]of[[70,55],[105,40],[340,50],[385,62],[430,42]])r.fillStyle="#3f5b47",r.fillRect(s-4,190,8,l),r.beginPath(),r.arc(s,188,22,Math.PI,0),r.fill(),r.beginPath(),r.arc(s-14,198,16,Math.PI,0),r.fill(),r.beginPath(),r.arc(s+15,199,17,Math.PI,0),r.fill();r.fillStyle="rgba(70,78,80,0.65)",r.fillRect(250,160,90,96),r.strokeStyle="rgba(40,45,47,0.65)",r.lineWidth=4;for(let s=1;s<4;s++)r.beginPath(),r.moveTo(250+s*22,160),r.lineTo(250+s*22,256),r.stroke()},{srgb:!0})}function vR(){return Li(1024,420,r=>{r.fillStyle="#172b42",r.fillRect(0,0,1024,420),r.strokeStyle="rgba(140,190,220,0.13)",r.lineWidth=1;for(let i=0;i<=1024;i+=32)r.beginPath(),r.moveTo(i,0),r.lineTo(i,420),r.stroke();for(let i=0;i<=420;i+=32)r.beginPath(),r.moveTo(0,i),r.lineTo(1024,i),r.stroke();r.fillStyle="#f2b45c",r.font='bold 34px "Trebuchet MS", "Segoe UI", sans-serif',r.fillText("PROJECT ROADSTER",44,62),r.fillStyle="rgba(226,236,240,0.72)",r.font='600 19px "Trebuchet MS", "Segoe UI", sans-serif',r.fillText("ASSEMBLY BOARD  /  BAY 01",46,94),r.strokeStyle="rgba(242,180,92,0.5)",r.lineWidth=2,r.beginPath(),r.moveTo(44,112),r.lineTo(980,112),r.stroke(),r.save(),r.translate(512,238),r.strokeStyle="#f2b45c",r.lineWidth=7,r.lineJoin="round",r.fillStyle="rgba(242,180,92,0.08)",r.beginPath(),r.moveTo(-350,34),r.lineTo(-300,-20),r.lineTo(-150,-34),r.lineTo(-40,-100),r.lineTo(120,-100),r.lineTo(230,-28),r.lineTo(340,-20),r.lineTo(350,34),r.closePath(),r.fill(),r.stroke(),r.beginPath(),r.moveTo(-20,-82),r.lineTo(92,-82),r.lineTo(140,-24),r.lineTo(-40,-24),r.closePath(),r.fillStyle="rgba(120,200,220,0.18)",r.fill(),r.stroke();for(const i of[-230,245]){r.beginPath(),r.arc(i,34,58,0,Math.PI*2),r.fillStyle="#10171d",r.fill(),r.stroke(),r.beginPath(),r.arc(i,34,30,0,Math.PI*2),r.strokeStyle="rgba(242,180,92,0.8)",r.stroke();for(let s=0;s<5;s++){const l=s/5*Math.PI*2;r.beginPath(),r.moveTo(i,34),r.lineTo(i+Math.cos(l)*28,34+Math.sin(l)*28),r.stroke()}}const e=[{x:-390,y:-120,label:"CHASSIS",color:"#5aa9e6"},{x:-90,y:-170,label:"ENGINE",color:"#e76f51"},{x:260,y:-150,label:"STEERING",color:"#e9b44c"},{x:380,y:-110,label:"CABIN",color:"#4ecdc4"}];for(const i of e)r.beginPath(),r.arc(i.x,i.y,26,0,Math.PI*2),r.fillStyle=i.color,r.globalAlpha=.9,r.fill(),r.globalAlpha=1,r.fillStyle="#10202f",r.font='bold 15px "Trebuchet MS", "Segoe UI", sans-serif',r.textAlign="center",r.fillText(i.label,i.x,i.y+5),r.textAlign="left";r.restore(),r.fillStyle="rgba(226,236,240,0.55)",r.font='600 17px "Trebuchet MS", "Segoe UI", sans-serif',r.fillText("12 PARTS  /  4 COMPONENTS",46,376),r.textAlign="right",r.fillText("DRAWING NO. BB-01",980,376),r.textAlign="left"},{srgb:!0})}function Cx(r,e,i,s){return Li(256,384,l=>{l.fillStyle=i,l.fillRect(0,0,256,384),l.strokeStyle=s,l.lineWidth=6,l.strokeRect(14,14,228,356),l.fillStyle=s,l.font='bold 27px "Trebuchet MS", "Segoe UI", sans-serif',l.fillText(r,28,76),l.font='600 17px "Trebuchet MS", "Segoe UI", sans-serif';let u=122;for(const h of e)l.fillText(h,28,u),u+=32;l.beginPath(),l.arc(128,276,62,0,Math.PI*2),l.strokeStyle=s,l.lineWidth=4,l.stroke(),l.beginPath(),l.arc(128,276,38,0,Math.PI*2),l.stroke()},{srgb:!0})}function SR(){return Li(128,128,r=>{r.clearRect(0,0,128,128),r.fillStyle="#2f9d7a",r.beginPath(),r.arc(64,64,58,0,Math.PI*2),r.fill(),r.strokeStyle="#f6fff9",r.lineWidth=11,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(34,66),r.lineTo(56,88),r.lineTo(96,40),r.stroke()},{srgb:!0})}function Dx(r,e,i,s,l){return Li(512,160,u=>{u.clearRect(0,0,512,160),cu(u,4,4,504,152,22),u.fillStyle="rgba(17,20,23,0.9)",u.fill(),u.fillStyle=s,cu(u,4,4,504,16,22),u.fill(),u.fillStyle=s,u.fillRect(4,12,504,8),u.fillStyle="#f4efe6",u.font='bold 40px "Trebuchet MS", "Segoe UI", sans-serif',u.fillText(r.toUpperCase(),30,92),u.textAlign="right",u.font='bold 32px "Trebuchet MS", "Segoe UI", sans-serif',u.fillStyle=l?"#7fe0b4":"rgba(244,239,230,0.82)",u.fillText(`${e} / ${i}`,478,90),u.textAlign="left",l&&(u.strokeStyle="#7fe0b4",u.lineWidth=7,u.lineCap="round",u.beginPath(),u.moveTo(386,116),u.lineTo(410,140),u.lineTo(470,92),u.stroke())},{srgb:!0})}function xR(r,e){return Li(512,140,i=>{i.clearRect(0,0,512,140),cu(i,4,4,504,132,24),i.fillStyle="rgba(17,20,23,0.92)",i.fill(),i.fillStyle=e,i.beginPath(),i.arc(42,70,14,0,Math.PI*2),i.fill(),i.fillStyle="#f4efe6",i.font='bold 36px "Trebuchet MS", "Segoe UI", sans-serif',i.fillText(r.toUpperCase(),72,82)},{srgb:!0})}function yR(r,e){return Li(512,180,i=>{i.clearRect(0,0,512,180),cu(i,4,4,504,172,24),i.fillStyle="rgba(17,20,23,0.94)",i.fill(),i.fillStyle=e,cu(i,4,4,504,18,24),i.fill(),i.fillStyle="#f4efe6",i.font='bold 38px "Trebuchet MS", "Segoe UI", sans-serif',i.fillText(r.toUpperCase(),30,84),i.fillStyle="#7fe0b4",i.font='bold 28px "Trebuchet MS", "Segoe UI", sans-serif',i.fillText("ASSEMBLED",32,138),i.strokeStyle="#7fe0b4",i.lineWidth=6,i.lineCap="round",i.beginPath(),i.moveTo(424,118),i.lineTo(448,142),i.lineTo(492,100),i.stroke()},{srgb:!0})}function MR(){return Li(128,128,r=>{const e=r.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,244,214,0.8)"),e.addColorStop(1,"rgba(255,244,214,0)"),r.fillStyle=e,r.fillRect(0,0,128,128)},{srgb:!0})}function bR(){return Li(1024,256,r=>{r.fillStyle="#141a1f",r.fillRect(0,0,1024,256),r.strokeStyle="#f2b45c",r.lineWidth=10,r.strokeRect(12,12,1e3,232),r.fillStyle="#f2b45c",r.font='bold 104px "Trebuchet MS", "Segoe UI", sans-serif',r.fillText("CAR COMPLETE",76,152),r.fillStyle="#7fe0b4",r.beginPath(),r.arc(880,128,58,0,Math.PI*2),r.fill(),r.strokeStyle="#10202f",r.lineWidth=14,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(850,130),r.lineTo(874,156),r.lineTo(916,96),r.stroke()},{srgb:!0})}function ER(){return Li(1024,512,r=>{const e=r.createLinearGradient(0,0,0,512);e.addColorStop(0,"#9fb8c4"),e.addColorStop(.55,"#c9cfc2"),e.addColorStop(1,"#ded6c2"),r.fillStyle=e,r.fillRect(0,0,1024,512);const i=r.createRadialGradient(800,110,6,800,110,110);i.addColorStop(0,"rgba(255,248,220,0.95)"),i.addColorStop(1,"rgba(255,248,220,0)"),r.fillStyle=i,r.fillRect(680,0,240,240),r.fillStyle="#8b9294",r.fillRect(40,320,220,130),r.fillRect(280,350,260,100),r.fillRect(560,300,180,150),r.fillRect(760,340,220,110),r.fillStyle="#6f777a";for(const[s,l,u,h]of[[120,250,40,90],[330,280,34,70],[620,240,44,100],[830,270,36,80]])r.fillStyle="#7c8385",r.fillRect(s,l,u,h),r.fillStyle="#5f6668",r.fillRect(s-10,l-24,u+20,24);r.fillStyle="#b9b09d",r.fillRect(0,430,1024,82),r.fillStyle="#6f7f6d";for(const s of[70,210,470,700,940])r.beginPath(),r.arc(s,420,44,Math.PI,0),r.fill(),r.fillRect(s-6,410,12,40)},{srgb:!0})}function TR(){return Li(512,512,r=>{r.fillStyle="#f0b429",r.fillRect(0,0,512,512),r.strokeStyle="#202427",r.lineWidth=18,r.beginPath(),r.moveTo(256,34),r.lineTo(492,468),r.lineTo(20,468),r.closePath(),r.stroke(),r.fillStyle="#202427",r.font='bold 170px "Trebuchet MS", "Segoe UI", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("!",256,220),r.font='bold 64px "Trebuchet MS", "Segoe UI", sans-serif',r.fillText("CAUTION",256,380),r.textAlign="left",r.textBaseline="alphabetic"},{srgb:!0})}const Nx=new Map;function si(r,e={}){var u;const i=[r,e.roughness??.6,e.metalness??0,e.emissive??"",e.emissiveIntensity??0,((u=e.map)==null?void 0:u.uuid)??"",e.transparent?1:0,e.opacity??1,e.side??0].join("|"),s=Nx.get(i);if(s)return s;const l=new sn({color:r,roughness:e.roughness??.6,metalness:e.metalness??0,emissive:e.emissive,emissiveIntensity:e.emissiveIntensity??0,map:e.map,transparent:e.transparent??!1,opacity:e.opacity??1,side:e.side??is});return Nx.set(i,l),l}function Ke(r,e,i,s,l,u,h,d,p={}){const m=typeof d=="string"?si(d,p):d,_=new qe(new Ht(e,i,s),m);return _.position.set(l,u,h),_.rotation.set(p.rx??0,p.ry??0,p.rz??0),_.castShadow=p.cast??!0,_.receiveShadow=p.receive??!0,r.add(_),_}function ln(r,e,i,s,l,u,h,d,p={}){const m=typeof d=="string"?si(d,p):d,_=new qe(new ss(e,i,s,p.segments??18),m);return _.position.set(l,u,h),p.axis==="x"?_.rotation.z=Math.PI/2:p.axis==="z"&&(_.rotation.x=Math.PI/2),_.castShadow=p.cast??!0,_.receiveShadow=p.receive??!0,r.add(_),_}function df(r,e,i,s,l){const u=new yt;u.position.set(e,0,i),r.add(u);const h="#8a6242",d="#5d3b27";Ke(u,s,l,s,0,l/2,0,h,{roughness:.82,metalness:.02});for(let p=0;p<3;p++)Ke(u,s-.06,l*.22,.08,0,l*(.25+p*.25),s/2+.01,d,{roughness:.9,cast:!1});for(const p of[-s/2+.06,s/2-.06])for(const m of[-s/2+.06,s/2-.06])Ke(u,.1,l,.1,p,l/2,m,d,{roughness:.85,cast:!1});Ke(u,s+.06,.08,s+.06,0,l+.02,0,"#9a7050",{roughness:.8,cast:!1})}function Wp(r,e,i,s,l){const u=new yt;u.position.set(e,0,i),r.add(u),ln(u,s,s*.94,l,0,l/2,0,"#7f4b35",{roughness:.8,metalness:.05});for(const h of[l*.22,l*.78])ln(u,s*1.02,s*1.02,l*.05,0,h,0,"#3b3f42",{roughness:.45,metalness:.85});ln(u,s*.98,s*.98,.06,0,l+.02,0,"#4b5157",{roughness:.6,metalness:.5}),ln(u,.035,.035,s*1.5,0,l+.12,0,"#2f3337",{roughness:.6,metalness:.5})}function qp(r,e,i,s,l,u){const h=new yt;h.position.set(e,0,i),r.add(h);const d=.5,p="#4b5157",m="#5a6167";Ke(h,d,l,s,0,l/2,0,p,{roughness:.6,metalness:.4});const _=s*.42,g=l*.82,S=2,b=u==="right"?-d/2-.03:d/2+.03,E=b+(u==="right"?-.1:.1);for(let D=0;D<S;D++){const y=(D-(S-1)/2)*(_+.08);Ke(h,.06,g,_,b,l/2,y,m,{roughness:.55,metalness:.5}),Ke(h,.1,.1,.1,E,l/2,y,"#c9a15a",{roughness:.35,metalness:.95,cast:!1})}Ke(h,d,.1,.42,0,l+.05,0,"#6d5440",{roughness:.8,cast:!1});for(let D=0;D<4;D++){const y=(D-1.5)*.32;ln(h,.1,.1,.32,u==="right"?-.13:.13,l+.27,y,D%2?"#c9a15a":"#8a6242",{roughness:.5,metalness:.2})}}function Yp(r,e,i,s,l=5.2){const u=new yt;u.position.set(e,0,i),r.add(u),ln(u,.018,.018,l-4.05,0,(l+4.05)/2,0,"#2f3337",{roughness:.6,metalness:.7,cast:!1});const h=new qe(new ss(.16,.58,.5,24,1,!0),si("#3a3f42",{roughness:.6,metalness:.6,side:ri}));h.position.y=3.92,h.castShadow=!0,u.add(h),ln(u,.62,.62,.06,0,3.66,0,"#24282b",{roughness:.5,metalness:.8});const d=new qe(new Ho(.13,16,12),si("#ffd9a0",{emissive:"#ffd9a0",emissiveIntensity:2.4,roughness:.4}));d.position.y=3.55,u.add(d);const p=new fT(16763274,18,15,2);return p.position.y=3.5,u.add(p),s.push(p),{light:p,bulb:d}}function Ux(r,e,i,s,l,u,h){const d=new yt;d.position.set(e,i,s),r.add(d);const p=new qe(new pi(u,h),new sn({map:l,roughness:.95,metalness:0}));p.castShadow=!1,p.receiveShadow=!0,d.add(p),Ke(d,u+.12,.08,.08,0,h/2+.04,.02,"#6b4a34",{roughness:.8,cast:!1}),Ke(d,u+.12,.08,.08,0,-h/2-.04,.02,"#6b4a34",{roughness:.8,cast:!1}),Ke(d,.08,h+.12,.08,-(u/2+.04),0,.02,"#6b4a34",{roughness:.8,cast:!1}),Ke(d,.08,h+.12,.08,u/2+.04,0,.02,"#6b4a34",{roughness:.8,cast:!1})}function AR(r,e,i,s,l){const u=new yt;u.position.set(e,0,i),r.add(u),Ke(u,s,l,.08,0,l/2+.6,0,"#3d4245",{roughness:.95,metalness:0});for(let d=.75;d<l+.5;d+=.22)Ke(u,s-.1,.05,.02,0,d+.6,.05,"#2f3337",{roughness:.9,cast:!1});const h="#b9bec2";for(let d=0;d<5;d++)Ke(u,.28,.08,.08,-1.1+d*.55,1.9+d%2*.35,.12,h,{roughness:.45,metalness:.85,rz:-.2,cast:!1}),ln(u,.035,.035,.5,-1.1+d*.55,1.55+d%2*.35,.1,"#6d747a",{roughness:.5,metalness:.8,cast:!1});Ke(u,1.35,.08,.12,.45,1.25,.12,"#8e969c",{roughness:.5,metalness:.8,rz:-.12}),Ke(u,.08,1.1,.08,1.15,1.15,.1,"#5d6469",{roughness:.6,metalness:.6}),ln(u,.035,.035,.8,-1.35,1.2,.12,"#3b3f42",{roughness:.6,metalness:.5}),Ke(u,.18,.14,.12,-1.35,1.65,.12,"#9aa1a7",{roughness:.4,metalness:.9})}function wR(r,e,i,s){const l=new yt;l.position.set(e,i,s),r.add(l),ln(l,.55,.55,.08,0,0,0,"#d8d0bb",{axis:"z",roughness:.7,metalness:.1});const u=new qe(new ba(.55,.07,10,40),si("#6b4a34",{roughness:.6,metalness:.4}));u.position.z=.06,l.add(u);for(const[h,d,p]of[[.34,.05,-Math.PI/2],[.22,.06,-Math.PI/2+.7]])Ke(l,d,h,.035,0,h/2-.05,.12,"#2b2f33",{rz:p,roughness:.6,metalness:.4,cast:!1});ln(l,.045,.045,.05,0,0,.14,"#c9a15a",{axis:"z",roughness:.4,metalness:.9})}function RR(r){const e=new yt;e.name="workshop",r.add(e);const i=[],s=mR(),l=new qe(new pi(24,20),new sn({map:s,roughness:.94,metalness:0}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,e.add(l);const u=si("#d5c6ad",{roughness:.96,metalness:0});si("#3f5b57",{roughness:.8,metalness:.05});const h=si("#2f3337",{roughness:.7,metalness:.3}),d=new qe(new pi(24,5),u);d.position.set(0,2.5,-9),d.receiveShadow=!0,e.add(d);const p=new qe(new pi(18,5),u);p.position.set(-11,2.5,0),p.rotation.y=Math.PI/2,p.receiveShadow=!0,e.add(p);const m=new qe(new pi(18,5),u);m.position.set(11,2.5,0),m.rotation.y=-Math.PI/2,m.receiveShadow=!0,e.add(m),Ke(e,24,1.08,.12,0,.54,-8.94,"#3f5b57",{roughness:.8,metalness:.05}),Ke(e,.12,1.08,18,-10.94,.54,0,"#3f5b57",{roughness:.8,metalness:.05}),Ke(e,.12,1.08,18,10.94,.54,0,"#3f5b57",{roughness:.8,metalness:.05}),Ke(e,24,.14,.2,0,1.14,-8.93,h,{roughness:.7,metalness:.4}),Ke(e,.2,.14,18,-10.93,1.14,0,h,{roughness:.7,metalness:.4}),Ke(e,.2,.14,18,10.93,1.14,0,h,{roughness:.7,metalness:.4}),Ke(e,24,.18,.24,0,.09,-8.92,"#4b5157",{roughness:.7,metalness:.4}),Ke(e,.24,.18,18,-10.92,.09,0,"#4b5157",{roughness:.7,metalness:.4}),Ke(e,.24,.18,18,10.92,.09,0,"#4b5157",{roughness:.7,metalness:.4});const _=_R(),g=new qe(new pi(6.4,2.4),new sn({map:_,roughness:.35,metalness:.05}));g.position.set(-10.97,2.25,-3),g.rotation.y=Math.PI/2,g.receiveShadow=!0,e.add(g);for(const ae of[-6.2,-3.1,-.2])Ke(e,.16,2.75,.18,-10.88,2.25,ae,"#6b4a34",{roughness:.7,metalness:.3});for(const ae of[1.05,3.45])Ke(e,.18,.18,6.8,-10.88,ae,-3,"#6b4a34",{roughness:.7,metalness:.3});Ke(e,.7,.18,7.2,-10.7,.96,-3,"#7d5a40",{roughness:.8,metalness:.1});const S=new qe(new pi(5.7,1.9),new Hs({color:16773320,transparent:!0,opacity:.08,depthWrite:!1}));S.position.set(-10.93,2.35,-3),S.rotation.y=Math.PI/2,e.add(S);const b=new qe(new pi(60,18),new sn({map:ER(),roughness:1,metalness:0}));b.position.set(0,4,16),e.add(b),si("#4b4f52",{roughness:.8,metalness:.4});for(const ae of[-9,9])Ke(e,.42,.45,20,ae,5.15,0,"#4b4f52",{roughness:.8,metalness:.4});Ke(e,22,.42,.42,0,5.15,0,"#4b4f52",{roughness:.8,metalness:.4});for(const ae of[-10.4,10.4])for(const Re of[-8.4,8.4])Ke(e,.45,5.2,.45,ae,2.6,Re,"#5b6064",{roughness:.8,metalness:.35});const E=new yt;E.position.set(0,0,Za.z),e.add(E);const D=gR();si("#6b4a34",{roughness:.72,metalness:.08}),new sn({map:D,color:16777215,roughness:.58,metalness:.05});const y=si("#3f4448",{roughness:.5,metalness:.75}),M=si("#2f3337",{roughness:.65,metalness:.4});Ke(E,12,.99,1.8,0,.495,0,"#6b4a34",{roughness:.72,metalness:.08});for(let ae=0;ae<4;ae++){const Re=-4.5+ae*3;Ke(E,2.62,.82,.08,Re,.5,.87,"#7d5740",{roughness:.7,metalness:.05}),Ke(E,.1,.1,.12,Re+1.05,.5,.93,"#c9a15a",{roughness:.35,metalness:.95,cast:!1})}Ke(E,12.1,.12,1.82,0,.99,0,"#ffffff",{map:D,roughness:.55,metalness:.04}),Ke(E,12,.16,1.62,0,.9,0,M,{roughness:.6,metalness:.5});for(const ae of[-5.6,5.6])for(const Re of[-.72,.72])Ke(E,.24,.95,.24,ae,.475,Re,y,{roughness:.45,metalness:.8});Ke(E,11.7,.12,1.7,0,.06,0,"#24282b",{roughness:.7,metalness:.4,cast:!1});const U=new Map,H=new Map,O=new Map;for(const ae of Di){const Re=iu[ae.id],R=ae.color;Ke(E,Re.width-.2,.018,Re.depth,Re.x,1.06,Re.z,"#1b1e21",{roughness:.9,metalness:.05,cast:!1}),si(R,{roughness:.45,metalness:.65}),Ke(E,Re.width+.12,.05,.07,Re.x,1.095,Re.z-Re.depth/2+.02,R,{roughness:.45,metalness:.65,cast:!1}),Ke(E,Re.width+.12,.05,.07,Re.x,1.095,Re.z+Re.depth/2-.02,R,{roughness:.45,metalness:.65,cast:!1}),Ke(E,.07,.05,Re.depth,Re.x-Re.width/2+.02,1.095,Re.z,R,{roughness:.45,metalness:.65,cast:!1}),Ke(E,.07,.05,Re.depth,Re.x+Re.width/2-.02,1.095,Re.z,R,{roughness:.45,metalness:.65,cast:!1});for(const Se of Re.slots)Ke(E,.66,.012,.92,Re.x+Se.x,1.067,Re.z+Se.z,"#15181b",{roughness:.95,metalness:0,cast:!1}),Ke(E,.7,.018,.04,Re.x+Se.x,1.072,Re.z+Se.z-.44,R,{roughness:.5,metalness:.6,cast:!1});const J=Dx(ae.name,0,3,R,!1),_e=new Io({map:J,transparent:!0,depthWrite:!1}),be=new nu(_e);be.position.set(Re.x,1.9,Re.z+.55),be.scale.set(2.9,.9,1),e.add(be),H.set(ae.id,be),U.set(ae.id,J),O.set(ae.id,_e)}const I=new qe(new pi(9,3.2),new sn({map:vR(),roughness:.82,metalness:.02}));I.position.set(0,2.9,-8.94),e.add(I);const N=si("#6b4a34",{roughness:.8,metalness:.1});Ke(e,9.3,.2,.22,0,4.52,-8.84,N,{roughness:.8,metalness:.1}),Ke(e,9.3,.2,.22,0,1.28,-8.84,N,{roughness:.8,metalness:.1}),Ke(e,.2,3.36,.22,-4.68,2.9,-8.84,N,{roughness:.8,metalness:.1}),Ke(e,.2,3.36,.22,4.68,2.9,-8.84,N,{roughness:.8,metalness:.1});const x={chassis:{x:-3.45,y:3.55},engine:{x:-.8,y:3.95},steering:{x:2.3,y:3.8},cabin:{x:3.35,y:3.62}},C=new Map,q=SR();for(const ae of Di){const Re=x[ae.id],R=new yt;R.position.set(Re.x,Re.y,-8.86),e.add(R);const J=si("#4b5157",{roughness:.45,metalness:.8}),_e=new qe(new ba(.22,.035,10,32),J);R.add(_e);const be=new Io({map:q,transparent:!0,depthWrite:!1}),Se=new nu(be);Se.position.y=.48,Se.scale.set(.62,.62,1),Se.visible=!1,R.add(Se),C.set(ae.id,{ring:_e,ringMaterial:J,check:Se})}const z=new nu(new Io({map:bR(),transparent:!0,depthWrite:!1}));z.position.set(0,5.02,-8.8),z.scale.set(5.8,1.45,1),z.visible=!1,e.add(z);const V=new yt;V.name="props",e.add(V),qp(V,10.45,2,2.6,2.2,"right"),qp(V,10.45,5.6,2.4,2.1,"right"),qp(V,-10.45,4.6,2.4,2,"left"),AR(V,7.4,-8.93,3.4,2.5),Ke(V,3.8,.12,.5,7.4,1.55,-8.72,"#6b4a34",{roughness:.8,metalness:.1});for(const ae of[5.9,8.9])Ke(V,.12,1.55,.4,ae,.78,-8.85,"#5b4030",{roughness:.85,cast:!1});for(const ae of[6.2,7,7.8,8.6])ln(V,.12,.12,.5,ae,1.85,-8.6,ae%2?"#c9a15a":"#8a6242",{roughness:.5,metalness:.2});Ke(V,3,.12,.45,-7.5,2.35,-8.75,"#6b4a34",{roughness:.8,metalness:.1});for(const ae of[-8.9,-6.1])Ke(V,.12,2.35,.4,ae,1.18,-8.85,"#5b4030",{roughness:.85,cast:!1});for(const ae of[-8.2,-7.5,-6.8])ln(V,.16,.16,.42,ae,2.7,-8.62,ae%2?"#4b5157":"#8a6242",{roughness:.5,metalness:.25});Ux(V,-5.4,2.5,-8.9,Cx("SAFETY",["Wear glasses","Tie hair back","No loose sleeves"],"#26343b","#f2b45c"),1,1.5),Ux(V,7.4,3.95,-8.9,Cx("ROADSTER",["Wind","Light","Freedom"],"#26343b","#4ecdc4"),1.15,1.75);const $=new qe(new pi(1.15,1.15),new sn({map:TR(),roughness:.9,metalness:0}));$.position.set(-10.3,1.85,-8.9),e.add($),Ke(e,1.4,.1,.14,-10.3,2.46,-8.82,"#6b4a34",{roughness:.8,metalness:.1,cast:!1}),wR(V,8.8,3.95,-8.9);{const ae=new yt;ae.position.set(7.95,0,-7.75),V.add(ae),ln(ae,.11,.11,.62,0,.36,0,"#c2503f",{roughness:.55,metalness:.25}),ln(ae,.14,.14,.06,0,.68,0,"#3b3f42",{roughness:.6,metalness:.5}),ln(ae,.025,.025,.3,.14,.68,0,"#2b2f33",{roughness:.6,metalness:.4})}{const ae=new yt;ae.position.set(7.25,0,-4.7),V.add(ae),Ke(ae,.72,.12,.46,0,.08,0,"#4b5157",{roughness:.6,metalness:.6}),Ke(ae,.16,.72,.16,0,.52,0,"#3b4044",{roughness:.5,metalness:.75}),ln(ae,.24,.24,.1,0,.26,.28,"#c9a15a",{axis:"x",roughness:.4,metalness:.9}),Ke(ae,.55,.09,.1,0,.78,-.12,"#8e969c",{roughness:.5,metalness:.8,rz:-.3})}{const ae=new yt;ae.position.set(-5.6,0,4.2),V.add(ae),ln(ae,.31,.31,.12,0,.65,0,"#8a6242",{roughness:.8,metalness:.05});for(const[Re,R]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])ln(ae,.035,.035,.64,Re,.32,R,"#3b3f42",{roughness:.6,metalness:.5});Ke(ae,.56,.42,.08,0,.9,-.3,"#6d4b33",{roughness:.8,metalness:.05}),Ke(ae,.62,.08,.16,0,1.12,-.3,"#7d5740",{roughness:.8,metalness:.05})}df(V,3.6,-3.2,1.4,.45),df(V,.9,-5,1.1,.45),df(V,7.9,6.5,1.2,.9),df(V,-9.4,4.3,1.1,.9),Wp(V,8.6,4.2,.36,1),Wp(V,9.15,4.8,.34,.92),Wp(V,8.4,5.4,.32,.98);{const ae=new yt;ae.position.set(7,0,6.8),V.add(ae);for(let Re=-1;Re<=1;Re++)Ke(ae,1.5,.12,.14,0,.1,Re*.42,"#8a6242",{roughness:.85,cast:!1});for(const Re of[-.62,0,.62])Ke(ae,.14,.16,1.4,Re,.08,0,"#7d5740",{roughness:.85,cast:!1})}for(const[ae,Re]of[[-8.2,7.2],[-7.65,7.55],[5.6,7.5]]){const R=new yt;R.position.set(ae,0,Re),V.add(R),ln(R,.3,.24,.06,0,.03,0,"#2f3337",{roughness:.9,metalness:0,cast:!1}),ln(R,.03,.29,.55,0,.34,0,"#d97b45",{roughness:.8,metalness:0}),ln(R,.18,.18,.05,0,.46,0,"#f2efe6",{roughness:.9,metalness:0,cast:!1})}{const ae=new yt;ae.position.set(-8.8,0,6.9),V.add(ae),ln(ae,.28,.22,.42,0,.21,0,"#4b5157",{roughness:.6,metalness:.5}),ln(ae,.2,.2,.06,0,.44,0,"#3b3f42",{roughness:.6,metalness:.5}),ln(ae,.025,.025,1.35,.18,1.1,0,"#b9bec2",{roughness:.5,metalness:.7}),ln(ae,.16,.16,.08,.18,1.78,0,"#6d4b33",{roughness:.9,metalness:0})}{const ae=new yt;ae.position.set(-8.6,0,7.8),V.add(ae),Ke(ae,1.6,1,.5,0,.5,0,"#4b5157",{roughness:.6,metalness:.5});for(const Re of[-.55,.55])Ke(ae,.06,.85,.06,Re,.5,.27,"#6d747a",{roughness:.5,metalness:.8}),Ke(ae,.12,.12,.12,Re,.5,.32,"#c9a15a",{roughness:.35,metalness:.95,cast:!1})}const k=[];Yp(e,-3,-3.5,k),Yp(e,3.5,2.5,k),Yp(e,7.5,-1.5,k),i.push({minX:-6.18,maxX:6.18,minZ:-8.28,maxZ:-6.22},{minX:10.12,maxX:10.9,minZ:.65,maxZ:3.35},{minX:10.12,maxX:10.9,minZ:4.4,maxZ:6.85},{minX:-10.9,maxX:-10.12,minZ:3.4,maxZ:5.8},{minX:2.9,maxX:4.3,minZ:-3.9,maxZ:-2.5},{minX:.35,maxX:1.45,minZ:-5.55,maxZ:-4.45},{minX:7.3,maxX:8.5,minZ:5.9,maxZ:7.1},{minX:-9.95,maxX:-8.85,minZ:3.75,maxZ:4.85},{minX:8.1,maxX:9.1,minZ:3.7,maxZ:4.7},{minX:8.65,maxX:9.65,minZ:4.3,maxZ:5.3},{minX:7.9,maxX:8.9,minZ:4.9,maxZ:5.9},{minX:-6.35,maxX:-4.85,minZ:3.55,maxZ:4.85},{minX:6.85,maxX:7.7,minZ:-5,maxZ:-4.35},{minX:6.2,maxX:7.8,minZ:6.15,maxZ:7.45},{minX:-9.5,maxX:-7.7,minZ:7.55,maxZ:8.05});const le=420,ie=new Float32Array(le*3);for(let ae=0;ae<le;ae++)ie[ae*3]=-10+Math.random()*20,ie[ae*3+1]=.3+Math.random()*4.6,ie[ae*3+2]=-8.5+Math.random()*17;const Y=new Ui;Y.setAttribute("position",new ns(ie,3));const G=new eT(Y,new _y({map:MR(),color:16770744,size:.075,sizeAttenuation:!0,transparent:!0,opacity:.6,depthWrite:!1,blending:Ef}));G.frustumCulled=!1,e.add(G);const Q=Object.fromEntries(Di.map(ae=>[ae.id,ae.color]));return{bayLabels:H,bayLabelTextures:U,boardMounts:C,banner:z,dust:G,colliders:i,setBayProgress:(ae,Re,R,J)=>{const _e=O.get(ae);if(!_e)return;const be=U.get(ae);be&&be.dispose();const Se=Dx(ya[ae].name,Re,R,Q[ae],J);U.set(ae,Se),_e.map=Se,_e.needsUpdate=!0},setBoardComplete:(ae,Re)=>{const R=C.get(ae);if(!R)return;const J=Q[ae];R.ringMaterial.color.set(J),R.ringMaterial.emissive.set(J),R.ringMaterial.emissiveIntensity=Re?.8:0,R.check.visible=Re},setBannerVisible:ae=>{z.visible=ae}}}class CR{constructor(){Ve(this,"ctx",null);Ve(this,"master",null);Ve(this,"noiseBuffer",null);Ve(this,"enabled",!0)}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext??window.webkitAudioContext;if(!e)return;const i=new e;this.ctx=i,this.master=i.createGain(),this.master.gain.value=this.enabled?.55:0,this.master.connect(i.destination);const s=Math.floor(i.sampleRate*.4),l=i.createBuffer(1,s,i.sampleRate),u=l.getChannelData(0);for(let h=0;h<s;h++)u[h]=Math.random()*2-1;this.noiseBuffer=l}setEnabled(e){this.enabled=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?.55:0,this.ctx.currentTime,.02)}get isEnabled(){return this.enabled}toggle(){return this.setEnabled(!this.enabled),this.enabled}now(){var e;return((e=this.ctx)==null?void 0:e.currentTime)??0}tone(e,i=.1,s="square",l=.08,u,h=0){if(!this.ctx||!this.master||!this.enabled)return;const d=this.ctx,p=d.currentTime+h,m=d.createOscillator(),_=d.createGain();m.type=s,m.frequency.setValueAtTime(e,p),u&&m.frequency.exponentialRampToValueAtTime(Math.max(30,u),p+i),_.gain.setValueAtTime(1e-4,p),_.gain.exponentialRampToValueAtTime(l,p+.012),_.gain.exponentialRampToValueAtTime(1e-4,p+i),m.connect(_),_.connect(this.master),m.start(p),m.stop(p+i+.03)}noise(e=.12,i=.12,s=900,l=0){if(!this.ctx||!this.master||!this.enabled||!this.noiseBuffer)return;const u=this.ctx,h=u.currentTime+l,d=u.createBufferSource();d.buffer=this.noiseBuffer;const p=u.createBiquadFilter();p.type="bandpass",p.frequency.value=s,p.Q.value=.9;const m=u.createGain();m.gain.setValueAtTime(1e-4,h),m.gain.exponentialRampToValueAtTime(i,h+.008),m.gain.exponentialRampToValueAtTime(1e-4,h+e),d.connect(p),p.connect(m),m.connect(this.master),d.start(h),d.stop(h+e+.02)}ui(){this.tone(760,.055,"triangle",.045)}pickup(){this.tone(620,.07,"square",.055),this.tone(930,.09,"square",.045,void 0,.06)}place(){this.noise(.1,.16,1400),this.tone(140,.13,"sine",.16,55)}snap(){this.tone(440,.055,"square",.07),this.tone(660,.09,"square",.06,void 0,.055)}drop(){this.noise(.09,.1,700),this.tone(110,.1,"sine",.1,45)}error(){this.tone(180,.16,"sawtooth",.07,110)}complete(e){[523.25,659.25,783.99,1046.5].forEach((s,l)=>{this.tone(s,.16,"triangle",.075,void 0,l*.09),this.tone(s/2,.2,"sine",.05,void 0,l*.09)})}win(){[523.25,659.25,783.99,1046.5,1318.5].forEach((i,s)=>{this.tone(i,.28,"triangle",.085,void 0,s*.14),this.tone(i*2,.22,"sine",.035,void 0,s*.14)}),this.noise(.8,.08,3200)}step(){this.noise(.075,.05,520)}flip(){this.tone(320,.09,"triangle",.06,520)}}const DR=new j(0,1,0),Lx=new Map,ks=new Map;function ko(r,e={}){const i=[r,e.roughness??.6,e.metalness??0,e.emissive??"",e.emissiveIntensity??0,e.transparent?1:0,e.opacity??1,e.side??0,e.depthWrite?1:0].join("|"),s=Lx.get(i);if(s)return s;const l=new sn({color:r,roughness:e.roughness??.6,metalness:e.metalness??0,emissive:e.emissive,emissiveIntensity:e.emissiveIntensity??0,transparent:e.transparent??!1,opacity:e.opacity??1,side:e.side??is,depthWrite:e.depthWrite??!0});return Lx.set(i,l),l}function NR(r,e,i){const s=`box:${r.toFixed(3)}:${e.toFixed(3)}:${i.toFixed(3)}`,l=ks.get(s);if(l)return l;const u=new Ht(r,e,i);return ks.set(s,u),u}function zy(r,e,i,s){const l=`cyl:${r.toFixed(3)}:${e.toFixed(3)}:${i.toFixed(3)}:${s}`,u=ks.get(l);if(u)return u;const h=new ss(r,e,i,s);return ks.set(l,h),h}function By(r,e=14,i=10){const s=`sph:${r.toFixed(3)}:${e}:${i}`,l=ks.get(s);if(l)return l;const u=new Ho(r,e,i);return ks.set(s,u),u}function UR(r,e,i=8,s=28){const l=`torus:${r.toFixed(3)}:${e.toFixed(3)}:${i}:${s}`,u=ks.get(l);if(u)return u;const h=new ba(r,e,i,s);return ks.set(l,h),h}function ot(r,e,i,s,l,u,h,d,p={}){const m=new qe(NR(e,i,s),ko(d,p));return m.position.set(l,u,h),m.rotation.set(p.rx??0,p.ry??0,p.rz??0),m.castShadow=p.cast??!0,m.receiveShadow=p.receive??!0,r.add(m),m}function It(r,e,i,s,l,u,h,d,p={}){const m=new qe(zy(e,i,s,p.segments??16),ko(d,p));return m.position.set(l,u,h),p.axis==="x"?m.rotation.z=Math.PI/2:p.axis==="z"&&(m.rotation.x=Math.PI/2),m.castShadow=p.cast??!0,m.receiveShadow=p.receive??!0,r.add(m),m}function Xo(r,e,i,s,l,u,h={}){const d=new qe(By(e),ko(u,h));return d.position.set(i,s,l),d.castShadow=h.cast??!0,d.receiveShadow=h.receive??!0,r.add(d),d}function Lo(r,e,i,s,l,u,h,d,p,m={}){const _=new j(e,i,s),g=new j(l,u,h),S=new j().subVectors(g,_),b=S.length();if(b<1e-5){const D=new qe(By(d),ko(p,m));return D.position.copy(_),r.add(D),D}const E=new qe(zy(d,d,b,14),ko(p,m));return E.position.copy(_).addScaledVector(S.normalize(),b/2),E.quaternion.setFromUnitVectors(DR,S.clone().normalize()),E.castShadow=!0,E.receiveShadow=!0,r.add(E),E}function Ox(r,e,i,s){const l=new yt;l.position.set(e,i,s),r.add(l);const u=.42,h=It(l,.42,.42,.24,0,u,0,"#1b1d1f",{axis:"x",roughness:.92,metalness:0});h.castShadow=!0,It(l,.27,.27,.26,0,u,0,"#b9c0c6",{axis:"x",roughness:.38,metalness:.85}),It(l,.1,.1,.3,0,u,0,"#c9a15a",{axis:"x",roughness:.45,metalness:.9}),It(l,.23,.23,.04,-.13,u,0,"#6d747a",{axis:"x",roughness:.5,metalness:.8});for(let d=0;d<5;d++){const p=d/5*Math.PI*2;ot(l,.36,.035,.04,.145,u+Math.cos(p)*.18,Math.sin(p)*.18,"#8e969c",{rx:p,cast:!1,roughness:.5,metalness:.75})}It(l,.12,.12,.045,.145,u,0,"#d8b56e",{axis:"x",roughness:.4,metalness:.9})}function LR(){const r=new yt,e="#7c858d",i="#4e555c",s="#e08a3c";for(const l of[-.56,.56]){ot(r,2.6,.34,.42,0,.17,l,e,{roughness:.55,metalness:.7}),ot(r,2.5,.055,.055,0,.355,l,s,{roughness:.5,metalness:.4,cast:!1});for(const u of[-1.15,0,1.15])It(r,.035,.035,.06,u,.39,l+(l>0?-.28:.28),"#d8b56e",{roughness:.4,metalness:.9,cast:!1})}for(const l of[-1.15,0,1.15])ot(r,.5,.24,.42,l,.12,0,i,{roughness:.6,metalness:.6});ot(r,.9,.18,.4,0,.17,0,"#6d767e",{roughness:.55,metalness:.7});for(const l of[-.7,-.35,0,.35,.7])Xo(r,.035,l,.27,0,"#c9a15a",{roughness:.4,metalness:.9,cast:!1});return r}function OR(){const r=new yt,e="#b7bec4",i="#4d545a";ot(r,1.64,.08,1.04,0,.05,0,e,{roughness:.42,metalness:.9}),ot(r,1.7,.06,.1,0,.1,.5,i,{roughness:.5,metalness:.8}),ot(r,1.7,.06,.1,0,.1,-.5,i,{roughness:.5,metalness:.8}),ot(r,.1,.06,1.1,.82,.1,0,i,{roughness:.5,metalness:.8}),ot(r,.1,.06,1.1,-.82,.1,0,i,{roughness:.5,metalness:.8});for(let s=-2;s<=2;s++)ot(r,1.5,.045,.075,0,.12,s*.22,"#9aa1a7",{roughness:.45,metalness:.85,cast:!1});for(const s of[-.65,.65]){ot(r,.16,.12,.7,s,.19,0,"#5d646b",{roughness:.5,metalness:.8});for(const l of[-.28,.28])It(r,.035,.035,.05,s,.27,l,"#d8b56e",{roughness:.4,metalness:.9,cast:!1})}return r}function PR(){const r=new yt,e=.42;for(const i of[-1,1])It(r,.075,.075,.92,i,e,0,"#5b6269",{axis:"z",roughness:.5,metalness:.8}),Ox(r,i,e,-.44),Ox(r,i,e,.44);ot(r,.6,.12,.5,0,.16,0,"#6b737a",{roughness:.55,metalness:.75}),ot(r,1.7,.1,.7,0,.08,0,"#3e4449",{roughness:.6,metalness:.7});for(const i of[-.8,.8])It(r,.05,.05,.6,i,.18,0,"#c9a15a",{axis:"x",roughness:.4,metalness:.9,cast:!1});return r}function IR(){const r=new yt,e="#c2503f",i="#8f3529",s="#9aa1a7";ot(r,1.08,.26,.88,0,.17,0,"#34393e",{roughness:.6,metalness:.4}),ot(r,1,.42,.8,0,.48,0,e,{roughness:.5,metalness:.25}),ot(r,1.04,.12,.84,0,.74,0,i,{roughness:.55,metalness:.2});for(const u of[-.28,.28])for(const h of[-.22,.22])It(r,.165,.165,.44,u,.98,h,s,{roughness:.42,metalness:.85}),It(r,.18,.18,.055,u,1.22,h,"#d8b56e",{roughness:.4,metalness:.9});It(r,.21,.21,.13,.58,.6,0,"#d8b56e",{axis:"z",roughness:.4,metalness:.9}),It(r,.25,.25,.04,.58,.6,.09,"#8e969c",{axis:"z",roughness:.5,metalness:.8}),It(r,.07,.07,.3,0,.34,.5,"#d8b56e",{roughness:.4,metalness:.9}),ot(r,.7,.18,.2,0,.1,.5,"#2e3236",{roughness:.7,metalness:.2});for(const u of[-.35,.35])It(r,.08,.08,.16,u,.62,.44,"#2c3034",{roughness:.6,metalness:.4});for(const u of[-.42,.42])for(const h of[-.34,.34])Xo(r,.035,u,.76,h,"#c9a15a",{roughness:.4,metalness:.9,cast:!1});return r}function zR(){const r=new yt,e="#4b5157",i="#d97b45",s="#a8aeb3";ot(r,.86,.2,.76,0,.22,0,e,{roughness:.55,metalness:.6}),ot(r,.82,.26,.72,0,.48,0,"#6d747a",{roughness:.5,metalness:.7}),ot(r,.9,.1,.8,0,.66,0,i,{roughness:.5,metalness:.35});for(const l of[-.28,.28])for(const u of[-.22,.22])It(r,.035,.035,.16,l,.78,u,"#d8b56e",{roughness:.35,metalness:.95}),It(r,.055,.055,.045,l,.89,u,"#c9ced2",{roughness:.4,metalness:.9});It(r,.11,.11,.38,.46,.55,-.28,s,{roughness:.45,metalness:.85}),It(r,.13,.13,.06,.46,.76,-.28,"#3b4044",{roughness:.6,metalness:.4}),It(r,.09,.09,.3,-.46,.48,.22,"#2f3337",{axis:"x",roughness:.6,metalness:.3});for(const l of[-.36,.36])for(const u of[-.32,.32])Xo(r,.035,l,.73,u,"#c9a15a",{roughness:.4,metalness:.9,cast:!1});return r}function BR(){const r=new yt,e="#8b9298",i="#3d4246",s="#6f777c",l=[[-1.25,.28,0],[-1,.8,0],[-.45,1.02,0],[.35,1,0],[.95,.8,0],[1.2,.5,0]];for(let u=0;u<l.length-1;u++){const[h,d,p]=l[u],[m,_,g]=l[u+1];Lo(r,h,d,p,m,_,g,.075,e,{roughness:.45,metalness:.85})}It(r,.2,.2,.72,1.65,.42,0,s,{axis:"x",roughness:.55,metalness:.8}),It(r,.235,.235,.06,1.65,.42,0,"#3f4448",{axis:"x",roughness:.6,metalness:.5}),ot(r,.8,.18,.1,1.6,.78,0,"#aeb4b8",{roughness:.6,metalness:.7,rx:-.25});for(const u of[-1.2,1.35])It(r,.11,.11,.08,u,.42,0,"#c9a15a",{roughness:.4,metalness:.9});return It(r,.06,.06,.55,1.25,.42,.35,i,{axis:"z",roughness:.6,metalness:.5}),r}function FR(){const r=new yt,e="#2a2622",i="#c9a15a",s=new qe(UR(.32,.045,8,32),ko(e,{roughness:.72}));s.rotation.x=-Math.PI/2,s.position.y=.055,s.castShadow=!0,s.receiveShadow=!0,r.add(s),It(r,.095,.095,.075,0,.09,0,i,{roughness:.38,metalness:.9});for(const l of[Math.PI/2,Math.PI/2+Math.PI*2/3,Math.PI/2+Math.PI*4/3])ot(r,.64,.04,.055,0,.085,0,e,{rz:l,roughness:.8,cast:!1});return It(r,.12,.12,.035,0,.045,0,"#d8b56e",{roughness:.4,metalness:.9}),It(r,.045,.045,.06,0,.015,0,"#4b5157",{roughness:.5,metalness:.7}),ot(r,.1,.06,.07,.26,.075,0,"#b65b45",{rx:-.4,roughness:.8,cast:!1}),r}function HR(){const r=new yt,e="#7f878d",i="#34393d";return ot(r,.42,.08,.42,0,.05,0,"#4b5157",{roughness:.55,metalness:.7}),Lo(r,-.55,.14,0,.6,1.42,0,.075,e,{roughness:.45,metalness:.85}),Xo(r,.16,0,.78,0,"#5b6269",{roughness:.45,metalness:.85}),Xo(r,.11,-.55,.2,0,"#3b4044",{roughness:.55,metalness:.6}),It(r,.085,.085,.24,.48,1.12,0,"#8b5b3c",{roughness:.85,metalness:0}),ot(r,.24,.1,.1,.22,1.24,0,"#d8b56e",{rz:-.4,roughness:.5,metalness:.6}),It(r,.045,.045,.22,-.28,1.02,0,i,{axis:"z",roughness:.6,metalness:.4}),It(r,.09,.09,.03,.05,.9,.12,"#2c3034",{axis:"x",roughness:.4,metalness:.7}),r}function GR(){const r=new yt,e="#9ba3a9",i="#34393d";ot(r,1.08,.5,.58,0,.34,0,e,{roughness:.45,metalness:.8}),ot(r,1.16,.14,.2,0,.64,0,i,{roughness:.55,metalness:.5});for(let s=0;s<18;s++){const l=-.54+s*.06;ot(r,.028,.14,.2,l,.74,0,"#c9ced2",{roughness:.4,metalness:.85,cast:!1})}It(r,.18,.18,.22,-.52,.64,0,"#c9a15a",{axis:"z",roughness:.38,metalness:.95}),Lo(r,-.6,.72,-.12,-1.18,1.02,-.42,.045,"#7f878d",{roughness:.45,metalness:.85}),Lo(r,-.6,.72,.12,-1.18,1.02,.42,.045,"#7f878d",{roughness:.45,metalness:.85}),Lo(r,.6,.72,-.12,1.18,1.02,-.42,.045,"#7f878d",{roughness:.45,metalness:.85}),Lo(r,.6,.72,.12,1.18,1.02,.42,.045,"#7f878d",{roughness:.45,metalness:.85});for(const s of[-.65,.65])ot(r,.24,.16,.72,s,.12,0,"#4b5157",{roughness:.55,metalness:.7});return ot(r,.9,.08,.66,0,.84,0,"#2f3337",{roughness:.65,metalness:.35}),r}function VR(){const r=new yt,e="#5d7f7a",i="#3c5b57",s="#3a3e42";ot(r,.82,.18,.92,0,.12,0,s,{roughness:.7,metalness:.2}),ot(r,.76,.24,.84,0,.36,0,e,{roughness:1,metalness:0}),ot(r,.76,.68,.22,0,.92,-.33,e,{roughness:1,metalness:0}),ot(r,.82,.1,.28,0,.66,-.38,i,{roughness:1,metalness:0});for(const l of[-.43,.43])ot(r,.14,.48,.82,l,.47,.02,i,{rx:l>0?.06:-.06,roughness:1,metalness:0});ot(r,.46,.24,.18,0,1.38,-.33,e,{roughness:1,metalness:0});for(const l of[-.4,.4])ot(r,.1,.9,.12,l,.6,-.3,s,{roughness:.7,metalness:.3});ot(r,.7,.045,.035,0,.76,-.23,"#c9a15a",{roughness:.9,metalness:0,cast:!1}),ot(r,.62,.12,.24,0,.08,.48,s,{roughness:.7,metalness:.3});for(const l of[-.3,.3])Xo(r,.035,l,.5,.36,"#c9a15a",{roughness:.4,metalness:.9,cast:!1});return r}function kR(){const r=new yt,e="#6b4a34",i="#2b2f33",s="#a9afb4",l="#ffb45c";ot(r,1.5,.22,.64,0,.18,0,e,{roughness:.65,metalness:.2}),ot(r,1.44,.52,.58,0,.56,0,i,{roughness:.55,metalness:.4}),ot(r,1.2,.08,.12,0,.88,.26,"#3f4449",{roughness:.5,metalness:.7}),ot(r,.82,.38,.035,0,.83,.34,l,{roughness:.25,metalness:.1,emissive:l,emissiveIntensity:.85,cast:!1});for(const u of[-.5,0,.5])It(r,.13,.13,.035,u,.9,.33,s,{axis:"x",roughness:.35,metalness:.9}),It(r,.095,.095,.04,u,.9,.355,"#202427",{axis:"x",roughness:.7,metalness:.1});ot(r,.34,.16,.14,-.52,.66,.32,"#4c5257",{roughness:.55,metalness:.6}),ot(r,.12,.03,.08,-.52,.76,.36,"#c9a15a",{roughness:.4,metalness:.9});for(let u=0;u<3;u++)ot(r,.9,.035,.04,0,.68+u*.045,.33,"#8e969c",{roughness:.5,metalness:.8,cast:!1});return ot(r,.2,.06,.08,.62,.74,.3,"#d8b56e",{roughness:.4,metalness:.9}),r}function XR(){const r=new yt,e="#3c4146";ot(r,1.82,1.12,.06,0,.66,0,"#b9dedb",{roughness:.08,metalness:0,transparent:!0,opacity:.42,side:ri,depthWrite:!1}),ot(r,1.96,.14,.18,0,1.26,0,e,{roughness:.45,metalness:.8}),ot(r,1.96,.12,.16,0,.06,0,e,{roughness:.45,metalness:.8});for(const s of[-.95,.95])ot(r,.16,1.34,.18,s,.68,0,e,{roughness:.45,metalness:.8});return ot(r,.05,.72,.035,.68,.55,.14,"#202427",{rx:-.5,roughness:.6,metalness:.4}),It(r,.035,.035,.1,.68,.2,.16,"#c9a15a",{axis:"z",roughness:.4,metalness:.9}),ot(r,.28,.08,.06,-.45,1.18,.12,"#b9bec2",{rx:-.2,roughness:.4,metalness:.8}),It(r,.04,.04,.26,-.45,1.1,.06,"#3c4146",{axis:"x",roughness:.5,metalness:.7}),r}const WR={chassisFrame:LR,floorPan:OR,wheelSet:PR,engineBlock:IR,cylinderHead:zR,exhaustPipe:BR,steeringWheel:FR,steeringColumn:HR,steeringRack:GR,seat:VR,dashboard:kR,windshield:XR};function qR(r){const e=new yt;return e.name=`part:${r}`,e.add(WR[r]()),e}function YR(r){const e=new yt;e.position.set(0,0,-3.8);const i=new sn({color:r.bodyColor,metalness:.62,roughness:.3,transparent:!0,opacity:.22}),s=new sn({color:r.accentColor,metalness:.45,roughness:.4}),l=new sn({color:1780528,metalness:.9,roughness:.08,transparent:!0,opacity:.72}),u=new sn({color:1514012,roughness:.95,metalness:.02}),h=r.shape==="pickup",d=r.shape==="offroad",p=r.shape==="sedan",m=h?4.8:p?4.6:d?4.4:3.9,_=d?.72:.55,g=p?2:d?1.9:h?1.7:1.4,S=d?.3:.22,b=d?1.58:1.45,E=-.35,D=d?.5:.42,y=D+.02,M=m/2-.85,U=new qe(new Ht(1.95,_,m),i);U.position.set(0,.78,0),U.castShadow=!0,U.receiveShadow=!0,e.add(U);const H=new qe(new Ht(1.68,S,g),i);H.position.set(0,b,E),H.castShadow=!0,H.receiveShadow=!0,e.add(H);for(const G of[-.82,.82])for(const Q of[E-g/2+.12,E+g/2-.12]){const ne=new qe(new Ht(.12,S+.12,.12),i);ne.position.set(G,b+.06,Q),ne.castShadow=!0,e.add(ne)}const O=new qe(new Ht(1.46,.2,.06),l);O.position.set(0,b+.13,E+g/2-.14),O.rotation.x=-.55,e.add(O);const I=new qe(new Ht(1.46,.2,.06),l);I.position.set(0,b+.13,E-g/2+.14),e.add(I);for(const G of[-.86,.86]){const Q=new qe(new Ht(.06,.2,.92),l);Q.position.set(G,b+.1,E),e.add(Q)}const N=new qe(new Ht(1.98,.16,m*.92),i);N.position.set(0,.52,0),e.add(N);const x=new qe(new Ht(1.98,.055,m*.72),s);if(x.position.set(0,1.08,.08),e.add(x),h){const G=new qe(new Ht(1.7,.22,1.35),i);G.position.set(0,1.02,-m/2+.95),e.add(G);for(const ne of[-.86,.86]){const he=new qe(new Ht(.12,.5,1.35),i);he.position.set(ne,1.18,-m/2+.95),e.add(he)}const Q=new qe(new Ht(1.7,.16,.2),i);Q.position.set(0,1.18,-m/2+.25),e.add(Q)}if(d){const G=new qe(new ba(.62,.12,8,24,Math.PI),s);G.position.set(0,.72,m/2-.55),e.add(G)}const C=(G,Q)=>{const ne=new qe(new ss(D,D,.24,24),u);ne.rotation.z=Math.PI/2,ne.position.set(G,y,Q),ne.castShadow=!0,e.add(ne);const he=new qe(new ss(D*.58,D*.58,.25,20),s);he.rotation.z=Math.PI/2,he.position.set(G,y,Q),e.add(he)};C(-.92,M),C(.92,M),C(-.92,-M),C(.92,-M);const q=new qe(new Ht(.62,.11,.06),s);q.position.set(0,.82,m/2-.1),e.add(q);const z=new qe(new Ht(.62,.11,.06),s);z.position.set(0,.82,-m/2+.1),e.add(z);const V=new yt,$=new Hs({color:16774084}),k=new Hs({color:16734794}),le=m/2-.06,ie=-m/2+.06;for(const G of[-.62,.62]){const Q=new qe(new Ht(.32,.15,.08),$);Q.position.set(G,.92,le),V.add(Q);const ne=new qe(new Ht(.32,.15,.08),k);ne.position.set(G,.92,ie),V.add(ne)}e.add(V);const Y=G=>{const Q=fy.clamp(G,0,1);i.opacity=.22+.78*Q,i.transparent=Q<.999,i.needsUpdate=!0,l.opacity=.55+.17*Q,l.transparent=!0,l.needsUpdate=!0,V.visible=Q>.01,V.scale.setScalar(Q*Q)};return Y(0),e.visible=!1,{group:e,bodyMaterial:i,setReveal:Y}}const Px=-10.45,Ix=10.45,zx=-8.45,Bx=8.45,ZR=.45,pf=new mt(0,4.6),jR=new j(0,1,0);function Ya(r,e,i){return Math.min(i,Math.max(e,r))}function vr(r,e,i,s){return fy.damp(r,e,i,s)}class KR{constructor(e,i,s){Ve(this,"container");Ve(this,"onState");Ve(this,"onHover");Ve(this,"renderer");Ve(this,"scene");Ve(this,"camera");Ve(this,"clock");Ve(this,"raf",0);Ve(this,"resizeObserver");Ve(this,"workshop");Ve(this,"parts",new Map);Ve(this,"markers",new Map);Ve(this,"pickables",[]);Ve(this,"slots",{chassis:[null,null,null],engine:[null,null,null],steering:[null,null,null],cabin:[null,null,null]});Ve(this,"completed",new Set);Ve(this,"hand",null);Ve(this,"focused","chassis");Ve(this,"hovered",null);Ve(this,"phase","title");Ve(this,"paused",!1);Ve(this,"ready",!1);Ve(this,"soundOn",!0);Ve(this,"elapsed",0);Ve(this,"clockTime",0);Ve(this,"winTimer",0);Ve(this,"busy",!1);Ve(this,"assembling",!1);Ve(this,"carPartsInPlace",!1);Ve(this,"carReveal",0);Ve(this,"buildComponentsRemaining",0);Ve(this,"vehicle",Vo[Pf]);Ve(this,"car",null);Ve(this,"assemblies",new Map);Ve(this,"toastText",null);Ve(this,"toastTimer",0);Ve(this,"player",{group:new yt,x:pf.x,z:pf.y,yaw:Math.PI,vx:0,vz:0,walkPhase:0,moving:!1});Ve(this,"keys",new Set);Ve(this,"virtualMove",{forward:0,strafe:0});Ve(this,"cameraAzimuth",.45);Ve(this,"cameraPolar",1.45);Ve(this,"cameraRadius",5);Ve(this,"titleRadius",17.5);Ve(this,"cameraTarget",new j(0,1.7,-1));Ve(this,"desiredAzimuth",.45);Ve(this,"desiredPolar",1.45);Ve(this,"desiredRadius",5);Ve(this,"desiredTarget",new j(0,1.15,0));Ve(this,"raycaster",new pT);Ve(this,"pointer",new mt(0,0));Ve(this,"pointerClient",{x:0,y:0});Ve(this,"pointerDown",!1);Ve(this,"pointerDownX",0);Ve(this,"pointerDownY",0);Ve(this,"dragged",!1);Ve(this,"mouseSensitivity",.6);Ve(this,"hoverRing");Ve(this,"hoverRingMaterial");Ve(this,"tweens",[]);Ve(this,"particles",[]);Ve(this,"prompt",null);Ve(this,"onKeyDown",e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const i=e.key.toLowerCase();(i==="w"||i==="a"||i==="s"||i==="d"||i==="arrowup"||i==="arrowdown"||i==="arrowleft"||i==="arrowright")&&(this.keys.add(i),e.preventDefault()),i==="e"&&(e.preventDefault(),this.performInteract())});Ve(this,"onKeyUp",e=>{this.keys.delete(e.key.toLowerCase())});Ve(this,"onBlur",()=>{this.keys.clear(),this.pointerDown=!1,this.dragged=!1});Ve(this,"onContextMenu",e=>{e.preventDefault()});Ve(this,"onPointerDown",e=>{var i,s;this.phase==="playing"&&e.button===0&&(this.setPointer(e),this.pointerDown=!0,this.dragged=!1,this.pointerDownX=e.clientX,this.pointerDownY=e.clientY,(s=(i=this.renderer.domElement).setPointerCapture)==null||s.call(i,e.pointerId))});Ve(this,"onPointerMove",e=>{if(this.setPointer(e),this.pointerDown&&!this.dragged){const i=e.clientX-this.pointerDownX,s=e.clientY-this.pointerDownY;Math.hypot(i,s)>6&&(this.dragged=!0)}this.pointerDown&&this.dragged&&this.phase==="playing"&&(this.cameraAzimuth=Ya(this.cameraAzimuth-(e.clientX-this.pointerDownX)*.0025*this.mouseSensitivity,-1.2,1.2),this.cameraPolar=Ya(this.cameraPolar+(e.clientY-this.pointerDownY)*.0015*this.mouseSensitivity,1.12,1.52)),this.updateHover()});Ve(this,"onPointerUp",e=>{var i,s;if(this.pointerDown){if(this.setPointer(e),this.pointerDown=!1,(s=(i=this.renderer.domElement).releasePointerCapture)==null||s.call(i,e.pointerId),this.dragged){this.dragged=!1;return}this.performPickDrop(),this.dragged=!1}});Ve(this,"onPointerLeave",()=>{this.hovered=null,this.hoverRing.visible=!1,this.onHover(null,this.pointerClient.x,this.pointerClient.y)});Ve(this,"onWheel",e=>{e.preventDefault(),this.pointerDown&&(this.phase==="title"?this.titleRadius=Ya(this.titleRadius+e.deltaY*.01*this.mouseSensitivity,12,24):this.phase==="won"||(this.cameraRadius=Ya(this.cameraRadius+e.deltaY*.012*this.mouseSensitivity,3.2,9)))});Ve(this,"animate",()=>{this.raf=requestAnimationFrame(this.animate);const e=Math.min(this.clock.getDelta(),.05);this.clockTime+=e,this.phase==="playing"&&!this.paused?(this.elapsed+=e,this.updatePlayer(e),this.updateWinTimer(e),this.updateToasts(e)):(this.updateWinTimer(e),this.updateToasts(e)),this.updateHeld(e),this.updateTweens(e),this.updateCarBuild(e),this.updateParticles(e),this.updateMarkers(e),this.updateCamera(e),this.updateDust(e),this.updatePrompt(),this.phase==="playing"&&!this.paused&&(Math.floor(this.elapsed),Math.floor(this.elapsed-e)),this.notifyTimer+=e,this.notifyTimer>.25&&(this.notifyTimer=0,this.notify()),this.renderer.render(this.scene,this.camera)});Ve(this,"notifyTimer",0);Ve(this,"audio",new CR);Ve(this,"interact",()=>{this.performInteract()});Ve(this,"getState",()=>this.buildState());this.container=e,this.onState=i,this.onHover=s,this.init()}init(){this.renderer=new dR({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(this.container.clientWidth||window.innerWidth,this.container.clientHeight||window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Vx,this.renderer.toneMapping=Hm,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=mi,this.renderer.domElement.setAttribute("aria-label","Workshop 3D scene"),this.renderer.domElement.style.display="block",this.container.appendChild(this.renderer.domElement),this.scene=new VE,this.scene.background=new At(12174012),this.scene.fog=new Jm(12174012,26,62),this.camera=new Wi(48,1,.1,100),this.scene.add(new uT(14477551,7035720,.85));const e=new tx(16773336,2.65);e.position.set(-9,13,7),e.target.position.set(0,0,-2),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-18,e.shadow.camera.right=18,e.shadow.camera.top=18,e.shadow.camera.bottom=-18,e.shadow.camera.near=1,e.shadow.camera.far=42,e.shadow.bias=-4e-4,e.shadow.normalBias=.025,this.scene.add(e),this.scene.add(e.target);const i=new tx(12376040,.55);i.position.set(8,7,10),this.scene.add(i),this.workshop=RR(this.scene),this.hoverRingMaterial=new Hs({color:16773583,transparent:!0,opacity:.85,side:ri,depthWrite:!1}),this.hoverRing=new qe(new ba(.58,.035,8,32),this.hoverRingMaterial),this.hoverRing.rotation.x=-Math.PI/2,this.hoverRing.visible=!1,this.scene.add(this.hoverRing),this.buildPlayer(),this.resetWorld(!0),this.clock=new mT,this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container),this.resize(),this.bindInput(),this.animate(),this.ready=!0,this.notify()}buildPlayer(){const e=this.player.group;e.name="mechanic",e.position.set(this.player.x,0,this.player.z),e.rotation.y=this.player.yaw;const i=14251580,s=11097388,l=14262660,u=15777093,h=5978664,d=new Ht(.19,.78,.24),p=new Ht(.24,.12,.36),m=new sn({color:i,roughness:.9}),_=new sn({color:2895924,roughness:.8}),g=new qe(d,m),S=new qe(d,m);g.position.set(-.15,.43,0),S.position.set(.15,.43,0);const b=new qe(p,_),E=new qe(p,_);b.position.set(-.15,.08,.05),E.position.set(.15,.08,.05),g.castShadow=S.castShadow=!0,b.castShadow=E.castShadow=!0,e.add(g,S,b,E);const D=new qe(new Ht(.54,.76,.32),new sn({color:i,roughness:.92}));D.position.y=1.18,D.castShadow=!0,e.add(D);const y=new qe(new Ht(.58,.5,.1),new sn({color:s,roughness:.95}));y.position.set(0,1.22,.17),e.add(y);const M=new qe(new Ht(.46,.14,.34),new sn({color:3093303,roughness:.8}));M.position.y=.92,e.add(M);const U=new qe(new Ht(.16,.18,.16),new sn({color:h,roughness:.9}));U.position.set(.2,.9,.2),e.add(U);const H=new qe(new Ho(.17,20,16),new sn({color:l,roughness:.8}));H.position.y=1.66,H.castShadow=!0,e.add(H);const O=new qe(new Ho(.19,20,12,0,Math.PI*2,0,Math.PI*.62),new sn({color:u,roughness:.65}));O.position.y=1.76,O.castShadow=!0,e.add(O);const I=new qe(new ss(.26,.26,.045,24),new sn({color:u,roughness:.7}));I.position.y=1.71,I.castShadow=!0,e.add(I);const N=new Ht(.17,.56,.2),x=new sn({color:i,roughness:.92}),C=new yt,q=new yt;for(const[z,V]of[[C,-.34],[q,.34]]){const $=new qe(N,x);$.position.y=-.28,$.castShadow=!0;const k=new qe(new Ht(.16,.18,.24),new sn({color:l,roughness:.85}));k.position.y=-.62,z.add($,k),z.position.set(V,1.45,0),e.add(z)}C.userData.side=-1,q.userData.side=1,this.player.group.userData.legs=[g,S],this.player.group.userData.arms=[C,q]}resetWorld(e=!1){for(const i of this.assemblies.values())this.scene.remove(i);this.assemblies.clear(),this.car&&(this.scene.remove(this.car.group),this.car.group.traverse(i=>{if(i instanceof qe){i.geometry.dispose();const s=i.material;Array.isArray(s)?s.forEach(l=>l.dispose()):s.dispose()}}),this.car=null);for(const i of this.parts.values())this.scene.remove(i.group);for(const i of this.markers.values())this.scene.remove(i.group);this.parts.clear(),this.markers.clear(),this.pickables=[];for(const i of Ax){const s=gi[i],l=pR[i],u=qR(i);u.position.set(l.x,l.lift??0,l.z),u.rotation.y=l.yaw,u.userData.partId=i,u.traverse(D=>{D instanceof qe&&(D.castShadow=!0,D.receiveShadow=!0)}),this.scene.add(u),this.parts.set(i,{def:s,group:u,location:"floor"}),this.pickables.push(u);const h=new At(ya[s.component].color),d=new yt;d.position.set(l.x,(l.lift??0)+.025,l.z);const p=new Hs({color:h,transparent:!0,opacity:.16,blending:Ef,depthWrite:!1,side:ri}),m=new qe(new ss(.045,.11,2.5,8,1,!0),p);m.position.y=1.28,d.add(m);const _=new Hs({color:h,transparent:!0,opacity:.7,side:ri,depthWrite:!1}),g=new qe(new ba(.56,.035,8,36),_);g.rotation.x=-Math.PI/2,g.position.y=.02,d.add(g);const S=_.clone(),b=new qe(new ba(.82,.018,6,36),S);b.rotation.x=-Math.PI/2,b.position.y=.03,S.opacity=.28,d.add(b);const E=new nu(new Io({map:xR(s.name,ya[s.component].color),transparent:!0,depthWrite:!1}));E.position.y=3.08,E.scale.set(2,.55,1),d.add(E),this.scene.add(d),this.markers.set(i,{group:d,beam:m,ring:g,ringFine:b,label:E,beamMaterial:p,ringMaterial:_,ringFineMaterial:S})}this.slots={chassis:[null,null,null],engine:[null,null,null],steering:[null,null,null],cabin:[null,null,null]},this.completed.clear(),this.hand=null,this.focused="chassis",this.hovered=null,this.elapsed=0,this.winTimer=0,this.busy=!1,this.toastText=null,this.toastTimer=0,this.player.x=pf.x,this.player.z=pf.y,this.player.yaw=Math.PI,this.player.vx=0,this.player.vz=0,this.player.walkPhase=0,this.player.group.position.set(this.player.x,0,this.player.z),this.player.group.rotation.y=this.player.yaw,this.tweens=[],this.particles=[];for(const i of Di)this.workshop.setBayProgress(i.id,0,3,!1),this.workshop.setBoardComplete(i.id,!1);this.workshop.setBannerVisible(!1),this.car=YR(this.vehicle),this.scene.add(this.car.group),this.car.group.visible=!1,this.assembling=!1,this.carPartsInPlace=!1,this.carReveal=0,this.buildComponentsRemaining=0,(this.phase==="playing"||this.phase==="won")&&this.cameraModeFollow(),e||this.notify()}cameraModeFollow(){this.cameraAzimuth=.45,this.cameraPolar=1.45,this.cameraRadius=5,this.desiredAzimuth=.45,this.desiredPolar=1.45,this.desiredRadius=5,this.desiredTarget.set(this.player.x,1.15,this.player.z)}countSlots(e){return this.slots[e].filter(i=>i!==null).length}isBayComplete(e){return this.completed.has(e)}buildState(){var e,i;return{phase:this.phase,hand:this.hand,slots:{chassis:[...this.slots.chassis],engine:[...this.slots.engine],steering:[...this.slots.steering],cabin:[...this.slots.cabin]},completed:[...this.completed],focused:this.focused,hovered:this.hovered,prompt:((e=this.prompt)==null?void 0:e.text)??null,promptAction:((i=this.prompt)==null?void 0:i.action)??null,time:Math.floor(this.elapsed),soundOn:this.soundOn,ready:this.ready,toast:this.toastText}}notify(){this.onState(this.buildState())}getDesiredCamera(){return this.phase==="title"?{azimuth:.48+Math.sin(this.clockTime*.11)*.18,polar:1.24,radius:this.titleRadius,target:new j(0,1.7,-1)}:this.assembling?{azimuth:.55,polar:1.18,radius:13,target:new j(0,1.6,-3.8)}:this.phase==="won"?{azimuth:.55,polar:1.12,radius:14,target:new j(0,1.7,-3.8)}:{azimuth:this.cameraAzimuth,polar:this.cameraPolar,radius:this.cameraRadius,target:new j(this.player.x,1.15,this.player.z)}}updateCamera(e){const i=this.getDesiredCamera();this.desiredAzimuth=i.azimuth,this.desiredPolar=i.polar,this.desiredRadius=i.radius,this.desiredTarget.copy(i.target);const s=1-Math.exp(-e*2.8);this.cameraAzimuth=vr(this.cameraAzimuth,this.desiredAzimuth,2.8,e),this.cameraPolar=vr(this.cameraPolar,this.desiredPolar,2.8,e),this.cameraRadius=vr(this.cameraRadius,this.desiredRadius,2.8,e),this.cameraTarget.lerp(this.desiredTarget,s);const l=Math.sin(this.cameraPolar),u=Math.cos(this.cameraPolar);this.camera.position.set(this.cameraTarget.x+this.cameraRadius*l*Math.sin(this.cameraAzimuth),this.cameraTarget.y+this.cameraRadius*u,this.cameraTarget.z+this.cameraRadius*l*Math.cos(this.cameraAzimuth)),this.camera.lookAt(this.cameraTarget)}resize(){const e=this.container.clientWidth||window.innerWidth,i=this.container.clientHeight||window.innerHeight;e===0||i===0||(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(e,i),this.camera.aspect=e/i,this.camera.updateProjectionMatrix())}updatePlayer(e){if(this.assembling)return;const i=(this.keys.has("w")||this.keys.has("arrowup")?1:0)-(this.keys.has("s")||this.keys.has("arrowdown")?1:0)+this.virtualMove.forward,s=(this.keys.has("d")||this.keys.has("arrowright")?1:0)-(this.keys.has("a")||this.keys.has("arrowleft")?1:0)+this.virtualMove.strafe,l=new j,u=new j;l.subVectors(this.cameraTarget,this.camera.position),l.y=0,l.lengthSq()<1e-4&&l.set(0,0,-1),l.normalize(),u.crossVectors(l,jR).normalize();const h=new j().addScaledVector(l,i).addScaledVector(u,s),d=4.1,p=h.lengthSq()>1e-4;p&&h.normalize();const m=p?h.x*d:0,_=p?h.z*d:0,g=p?12:14;this.player.vx=vr(this.player.vx,m,g,e),this.player.vz=vr(this.player.vz,_,g,e);const S=this.player.x+this.player.vx*e,b=this.player.z+this.player.vz*e;this.isWalkable(S,this.player.z)&&(this.player.x=S),this.isWalkable(this.player.x,b)&&(this.player.z=b),this.player.group.position.set(this.player.x,0,this.player.z);const E=Math.hypot(this.player.vx,this.player.vz)>.3;if(this.player.moving=E,E){let H=Math.atan2(this.player.vx,this.player.vz)-this.player.yaw;for(;H>Math.PI;)H-=Math.PI*2;for(;H<-Math.PI;)H+=Math.PI*2;this.player.yaw+=H*Math.min(1,e*12),this.player.group.rotation.y=this.player.yaw,this.player.walkPhase+=e*(9+Math.hypot(this.player.vx,this.player.vz)*1.4)}const D=this.player.group.userData.legs,y=this.player.group.userData.arms;if(D&&D.length===2){const U=E?Math.sin(this.player.walkPhase)*.55:0;D[0].rotation.x=U,D[1].rotation.x=-U}if(y&&y.length===2){const U=E?Math.sin(this.player.walkPhase+.6)*.35:0;y[0].rotation.x=U,y[1].rotation.x=-U-.25}const M=E?Math.abs(Math.cos(this.player.walkPhase))*.025:0;this.player.group.position.y=M}isWalkable(e,i){if(e<Px||e>Ix||i<zx||i>Bx)return!1;const s=ZR;for(const l of this.workshop.colliders)if(e+s>l.minX&&e-s<l.maxX&&i+s>l.minZ&&i-s<l.maxZ)return!1;return!0}isNearBench(){const e=Ya(this.player.x,Za.left,Za.right),i=Ya(this.player.z,Za.front,Za.back);return Math.hypot(this.player.x-e,this.player.z-i)<2.75}updateHeld(e){if(!this.hand)return;const i=this.parts.get(this.hand);if(!i||this.tweens.find(u=>u.object===i.group))return;const l=new j(.46,1.28,.3);this.player.group.localToWorld(l),l.y+=Math.sin(this.clockTime*3.4)*.018,i.group.position.copy(l),i.group.rotation.y=this.player.yaw}updatePrompt(){if(this.assembling){this.prompt=null;return}if(this.phase!=="playing"||this.paused){this.prompt=null;return}if(this.hand){if(this.isNearBench()){const i=gi[this.hand].component;this.completed.has(i)?this.prompt={text:"Bay complete — choose another part",action:null}:this.prompt={text:"Place on bench",action:"place"}}else this.prompt={text:"Drop part",action:"drop"};return}const e=this.findNearestPickable(2.55);e?this.prompt={text:`Pick up ${gi[e].name}`,action:"pick"}:this.prompt=null}findNearestPickable(e){let i=null,s=e;for(const[l,u]of this.parts){if(u.location==="hand"||u.location==="bench"&&this.completed.has(u.def.component))continue;const h=u.group.position.x-this.player.x,d=u.group.position.z-this.player.z,p=Math.hypot(h,d);p<s&&(s=p,i=l)}return i}pickUp(e){if(this.phase!=="playing"||this.paused||this.busy||this.assembling)return;const i=this.parts.get(e);if(!i||i.location==="hand"||i.location==="bench"&&this.completed.has(i.def.component))return;if(i.location==="bench"){const l=i.def.component,u=i.def.slot;if(this.slots[l][u]!==e)return;this.slots[l][u]=null,this.workshop.setBayProgress(l,this.countSlots(l),3,!1),this.audio.pickup()}else this.audio.pickup();i.location="hand",this.hand=e,this.focused=i.def.component,this.busy=!0;const s=new j(.46,1.28,.3);this.player.group.localToWorld(s),this.startTween(i.group,i.group.position.clone(),i.group.rotation.y,s,this.player.yaw,.27,()=>{this.busy=!1,this.notify()}),this.showToast(`${gi[e].name} in your hands`),this.notify()}placeHeld(){if(!this.hand||this.busy||this.assembling)return;const e=this.hand,i=this.parts.get(e);if(!i)return;if(!this.isNearBench()){this.dropHeld();return}const s=i.def.component;if(this.completed.has(s)){this.audio.error(),this.showToast("That bay is already built — pick another part.");return}const l=i.def.slot;if(this.slots[s][l]!==null){this.audio.error(),this.showToast("That slot is already occupied.");return}const u=wx(i.def);this.busy=!0,this.startTween(i.group,i.group.position.clone(),i.group.rotation.y,new j(u.x,u.y,u.z),0,.24,()=>{i.location="bench",i.bay=s,i.slot=l,this.slots[s][l]=e,this.hand=null,this.busy=!1,this.workshop.setBayProgress(s,this.countSlots(s),3,this.completed.has(s)),this.audio.place(),this.audio.snap(),!this.completed.has(s)&&this.countSlots(s)===3?this.completeBay(s):this.notify()})}dropHeld(){if(!this.hand||this.assembling)return;const e=this.hand,i=this.parts.get(e);if(!i)return;const s=new j;s.subVectors(this.cameraTarget,this.camera.position),s.y=0,s.lengthSq()<1e-4&&s.set(0,0,-1),s.normalize();const l=Ya(this.player.x+s.x*.9,Px+.6,Ix-.6),u=Ya(this.player.z+s.z*.9,zx+.6,Bx-.6);i.group.position.set(l,0,u),i.group.rotation.y=this.player.yaw,i.location="floor",this.hand=null,this.audio.drop(),this.notify()}performInteract(){if(this.phase!=="playing"||this.paused||this.busy||this.assembling)return;if(this.hand){if(this.isNearBench()){const i=gi[this.hand].component;if(this.completed.has(i)){this.audio.error(),this.showToast("That bay is already built — pick another part.");return}this.placeHeld()}else this.dropHeld();return}const e=this.findNearestPickable(2.75);e&&this.pickUp(e)}startTween(e,i,s,l,u,h,d,p=1,m=1){this.tweens.push({object:e,from:i,to:l,rotFrom:s,rotTo:u,t:0,duration:h,scaleFrom:p,scaleTo:m,onComplete:d})}updateTweens(e){var i;for(let s=this.tweens.length-1;s>=0;s--){const l=this.tweens[s];l.t+=e/l.duration;const u=Ya(l.t,0,1),h=1-Math.pow(1-u,3);l.object.position.lerpVectors(l.from,l.to,h),l.object.rotation.y=vr(l.rotFrom,l.rotTo,14,e),l.object.scale.setScalar(vr(l.scaleFrom,l.scaleTo,14,e)),u>=1&&(this.tweens.splice(s,1),l.object.position.copy(l.to),l.object.rotation.y=l.rotTo,l.object.scale.setScalar(l.scaleTo),(i=l.onComplete)==null||i.call(l))}}completeBay(e){if(this.completed.has(e))return;this.completed.add(e),this.workshop.setBayProgress(e,3,3,!0),this.workshop.setBoardComplete(e,!0),this.audio.complete(Di.findIndex(u=>u.id===e)),this.assembleComponent(e);const i=ya[e];this.spawnCompletionParticles(e);const s=Di.filter(u=>!this.completed.has(u.id)).length;this.showToast(`${i.name} complete! ${s} component${s===1?"":"s"} to go.`);const l=Di.find(u=>!this.completed.has(u.id));this.focused=l?l.id:e,this.completed.size===Di.length&&this.beginCarAssembly(),this.notify()}assembleComponent(e){const i=ya[e],s=iu[e],l=new yt;l.position.set(s.x,Za.top,s.z);const u=new sn({color:1779243,roughness:.6,metalness:.55}),h=new qe(new Ht(2.4,.09,1.5),u);h.position.y=.045,h.castShadow=!0,h.receiveShadow=!0,l.add(h);const d=new Hs({color:new At(i.color),transparent:!0,opacity:.55,side:ri,depthWrite:!1}),p=new qe(new ba(1.02,.045,8,40),d);p.rotation.x=-Math.PI/2,p.position.y=.11,l.add(p);const m=new nu(new Io({map:yR(i.name,i.color),transparent:!0,depthWrite:!1}));m.position.set(0,1.95,0),m.scale.set(2.5,.7,1),l.add(m);const _=new j(s.x,Za.top,s.z),g=i.parts.map(b=>this.parts.get(b).group);for(const b of g)b.position.copy(b.position.clone().sub(_)),l.add(b);this.scene.add(l),this.assemblies.set(e,l);const S=[new j(-.58,.17,.34),new j(.08,.17,-.22),new j(.64,.17,.3)];g.forEach((b,E)=>{this.startTween(b,b.position.clone(),b.rotation.y,S[E],0,.9)})}beginCarAssembly(){if(this.assembling||!this.car)return;this.assembling=!0,this.carPartsInPlace=!1,this.carReveal=0,this.buildComponentsRemaining=Di.length,this.car.group.visible=!0,this.car.setReveal(0),this.showToast("All four components ready — building the car…");const e={chassis:{position:new j(0,.02,-3.8),scale:.82,rotation:0},engine:{position:new j(0,.72,-2.35),scale:.7,rotation:0},steering:{position:new j(0,1.18,-1.95),scale:.66,rotation:0},cabin:{position:new j(0,1.18,-4.4),scale:.82,rotation:0}};for(const i of Di){const s=this.assemblies.get(i.id),l=e[i.id];!s||!l||this.startTween(s,s.position.clone(),s.rotation.y,l.position,l.rotation,1,()=>{this.buildComponentsRemaining-=1,this.buildComponentsRemaining<=0&&(this.carPartsInPlace=!0)},1,l.scale)}}updateCarBuild(e){if(!(!this.assembling||!this.car)&&this.carPartsInPlace){if(this.carReveal=Math.min(1,this.carReveal+e/.9),this.car.setReveal(1-Math.pow(1-this.carReveal,2)),this.carReveal>=.85)for(const i of this.assemblies.values())i.visible=!1;this.carReveal>=1&&(this.car.setReveal(1),this.phase="won",this.assembling=!1,this.workshop.setBannerVisible(!0),this.audio.win(),this.spawnWinConfetti(),this.notify())}}updateWinTimer(e){this.winTimer>0&&(this.winTimer-=e,this.winTimer<=0&&(this.winTimer=0,this.phase==="playing"&&(this.phase="won",this.workshop.setBannerVisible(!0),this.audio.win(),this.spawnWinConfetti(),this.notify())))}spawnCompletionParticles(e){const i=new At(ya[e].color),s=new j(iu[e].x,Za.top+.9,iu[e].z+.2);for(let l=0;l<36;l++){const u=new qe(new Ht(.055+Math.random()*.06,.055+Math.random()*.06,.055+Math.random()*.06),new sn({color:l%5===0?16777215:i,roughness:.6,metalness:.2}));u.position.copy(s).add(new j((Math.random()-.5)*1.6,Math.random()*.4,(Math.random()-.5)*1.2)),u.castShadow=!1,this.scene.add(u),this.particles.push({mesh:u,velocity:new j((Math.random()-.5)*2.4,1.4+Math.random()*2.2,(Math.random()-.5)*2.4),life:0,maxLife:1.4+Math.random()*1.1,spin:new j((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)})}}spawnWinConfetti(){const e=[15905884,5164484,15167313,5941734,16052198,15316044];for(let i=0;i<180;i++){const s=new qe(new Ht(.08+Math.random()*.09,.035+Math.random()*.05,.08+Math.random()*.09),new sn({color:e[i%e.length],roughness:.7,metalness:.1}));s.position.set((Math.random()-.5)*12,1.2+Math.random()*3.5,(Math.random()-.5)*9),this.scene.add(s),this.particles.push({mesh:s,velocity:new j((Math.random()-.5)*1.6,2.5+Math.random()*2.5,(Math.random()-.5)*1.6),life:0,maxLife:4+Math.random()*3,spin:new j((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)})}}updateParticles(e){for(let i=this.particles.length-1;i>=0;i--){const s=this.particles[i];if(s.life+=e,s.life>=s.maxLife){this.scene.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),this.particles.splice(i,1);continue}s.velocity.y-=7.5*e,s.mesh.position.addScaledVector(s.velocity,e),s.mesh.rotation.x+=s.spin.x*e,s.mesh.rotation.y+=s.spin.y*e,s.mesh.rotation.z+=s.spin.z*e;const l=s.life/s.maxLife;s.mesh.material.opacity=1-l*l,s.mesh.material.transparent=!0}}updateMarkers(e){const i=this.phase==="playing",s=this.getNextPart(),l=this.clockTime;for(const[u,h]of this.parts){const d=this.markers.get(u);if(!d)continue;const p=h.def,m=!this.slots[p.component][p.slot],_=s===u,g=i&&!this.completed.has(p.component)&&m&&h.location==="floor"&&this.focused===p.component;if(d.group.visible=g,!g)continue;const S=.72+.28*Math.sin(l*2.8+u.length*1.7);d.ringMaterial.opacity=.52*S+(_?.24:0),d.ringFineMaterial.opacity=.2*S,d.ring.scale.setScalar(_?1.08:.94),d.ringFine.scale.setScalar(_?1.12:1),d.beamMaterial.opacity=(_?.3:.16)*(.8+.2*Math.sin(l*3.4)),d.beam.scale.y=_?2.9:2.35,d.beam.position.y=_?1.45:1.2,d.label.material.opacity=.92,d.label.scale.setScalar(_?1.08:1)}if(this.hovered){const u=this.parts.get(this.hovered);u?(this.hoverRing.position.set(u.group.position.x,u.group.position.y+.035,u.group.position.z),this.hoverRing.visible=!0):this.hoverRing.visible=!1}else this.hoverRing.visible=!1}getNextPart(){for(const e of Di){if(this.completed.has(e.id)||this.focused!==e.id)continue;const i=this.slots[e.id];for(let s=0;s<3;s++)if(i[s]===null)return e.parts[s]}return null}spotLight(e){const i=gi[e];this.focused=i.component,this.notify()}setFocus(e){this.focused=e,this.notify()}showToast(e,i=3.4){this.toastText=e,this.toastTimer=i}updateToasts(e){this.toastTimer>0&&(this.toastTimer-=e,this.toastTimer<=0&&(this.toastTimer=0,this.toastText=null,this.notify()))}setPointer(e){const i=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-i.left)/i.width*2-1,this.pointer.y=-((e.clientY-i.top)/i.height)*2+1,this.pointerClient.x=e.clientX,this.pointerClient.y=e.clientY}pickAtPointer(){this.raycaster.setFromCamera(this.pointer,this.camera);const e=this.raycaster.intersectObjects(this.pickables,!0);for(const i of e){let s=i.object;for(;s;){if(s.userData.partId){const l=s.userData.partId,u=this.parts.get(l);if(u&&u.location!=="hand"&&!(u.location==="bench"&&this.completed.has(u.def.component)))return l;break}s=s.parent}}return null}updateHover(){const e=this.pickAtPointer();if(e!==this.hovered&&(this.hovered=e,this.notify()),e){const i=this.parts.get(e);i&&(this.hoverRing.position.set(i.group.position.x,i.group.position.y+.035,i.group.position.z),this.hoverRing.visible=!0)}else this.hoverRing.visible=!1;this.onHover(e,this.pointerClient.x,this.pointerClient.y)}bindInput(){const e=this.renderer.domElement;window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),e.addEventListener("pointerdown",this.onPointerDown),e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerup",this.onPointerUp),e.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("pointerleave",this.onPointerLeave),e.addEventListener("contextmenu",this.onContextMenu),e.addEventListener("wheel",this.onWheel,{passive:!1}),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)}performPickDrop(){if(this.phase!=="playing"||this.paused||this.busy||this.assembling)return;if(this.hand){this.dropHeld();return}const e=this.findNearestPickable(2.75);e&&this.pickUp(e)}updateDust(e){const s=this.workshop.dust.geometry.getAttribute("position"),l=s.array;for(let u=0;u<l.length;u+=3){const h=u*1.7;l[u]+=Math.cos(this.clockTime*.17+h)*e*.08,l[u+1]+=Math.sin(this.clockTime*.21+h*1.3)*e*.06}s.needsUpdate=!0}startVehicle(e){this.setVehicle(e),this.audioEnsure(),this.phase="playing",this.paused=!1,this.assembling=!1,this.cameraModeFollow(),this.elapsed=0,this.notify()}setVehicle(e){const i=Vo[e];i&&(this.vehicle=i,this.resetWorld(!0))}start(){this.startVehicle(this.vehicle.id)}reset(){this.audioEnsure(),this.resetWorld(!1),this.phase="playing",this.paused=!1,this.assembling=!1,this.cameraModeFollow(),this.elapsed=0,this.notify()}audioEnsure(){this.audio.ensure()}setMouseSensitivity(e){this.mouseSensitivity=Math.min(2,Math.max(.25,e))}setVirtualMove(e,i){this.virtualMove.forward=e,this.virtualMove.strafe=i}setPaused(e){this.paused=e,!e&&(this.phase==="playing"||this.phase==="won")&&(this.paused=this.phase!=="playing"),this.notify()}setSoundEnabled(e){this.soundOn=e,this.audio.setEnabled(e),this.notify()}toggleSound(){return this.setSoundEnabled(!this.soundOn),this.soundOn}spotlight(e){this.spotLight(e)}focusComponent(e){this.setFocus(e)}debugSetPlayer(e,i){this.player.x=e,this.player.z=i,this.player.group.position.set(e,0,i)}debugPick(e){this.phase==="playing"&&!this.paused&&this.pickUp(e)}debugInteract(){this.interact()}debugCompleteAll(){if(this.phase==="playing"){this.player.x=0,this.player.z=-5.2,this.player.group.position.set(this.player.x,0,this.player.z);for(const e of Ax)this.pickUp(e),this.flushTweensForDebug(),this.placeHeldNow(),this.flushTweensForDebug();this.notify()}}placeHeldNow(){if(!this.hand)return;const e=this.hand,i=this.parts.get(e);if(!i)return;const s=i.def.component;if(this.completed.has(s))return;const l=i.def.slot;if(this.slots[s][l]!==null)return;const u=wx(i.def);i.group.position.set(u.x,u.y,u.z),i.group.rotation.y=0,i.location="bench",i.bay=s,i.slot=l,this.slots[s][l]=e,this.hand=null,this.audio.place(),this.audio.snap(),this.workshop.setBayProgress(s,this.countSlots(s),3,this.completed.has(s)),!this.completed.has(s)&&this.countSlots(s)===3?this.completeBay(s):this.notify()}flushTweensForDebug(){var e;for(const i of this.tweens)i.t=1,i.object.position.copy(i.to),i.object.rotation.y=i.rotTo,i.object.scale.setScalar(i.scaleTo),(e=i.onComplete)==null||e.call(i);this.tweens=[]}debugGetPart(e){const i=this.parts.get(e);return i?{location:i.location,slot:i.slot??null}:null}dispose(){var i,s,l;cancelAnimationFrame(this.raf),(i=this.resizeObserver)==null||i.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur);const e=(s=this.renderer)==null?void 0:s.domElement;e==null||e.removeEventListener("pointerdown",this.onPointerDown),e==null||e.removeEventListener("pointermove",this.onPointerMove),e==null||e.removeEventListener("pointerup",this.onPointerUp),e==null||e.removeEventListener("pointercancel",this.onPointerUp),e==null||e.removeEventListener("pointerleave",this.onPointerLeave),e==null||e.removeEventListener("contextmenu",this.onContextMenu),e==null||e.removeEventListener("wheel",this.onWheel),e==null||e.remove(),(l=this.renderer)==null||l.dispose(),this.container.innerHTML=""}}function QR({onReady:r,onState:e,onHover:i}){const s=vt.useRef(null),l=vt.useRef(null),u=vt.useRef({onReady:r,onState:e,onHover:i});return u.current={onReady:r,onState:e,onHover:i},vt.useEffect(()=>{const h=s.current;if(!h)return;const d=new KR(h,p=>u.current.onState(p),(p,m,_)=>u.current.onHover(p,m,_));return l.current=d,u.current.onReady(d),()=>{d.dispose(),l.current=null}},[]),P.jsx("div",{ref:s,className:"stage-canvas"})}function Fy(r,e){const i=gi[r],s=i.component;return e.completed.includes(s)?{kind:"locked",label:"Installed · locked",hint:"This bay is complete."}:e.hand===r?{kind:"held",label:"In your hands",hint:"Press E to place it on the bench."}:e.slots[s][i.slot]===r?{kind:"bench",label:`On the bench · ${ya[s].name}`,hint:"Press E to pick it back up."}:{kind:"floor",label:`On the floor · ${i.spot}`,hint:"Walk up and press E to pick it up."}}function zm(r){return Object.values(r.slots).reduce((e,i)=>e+i.filter(Boolean).length,0)}function If(r){const e=Math.max(0,Math.floor(r)),i=Math.floor(e/60),s=e%60;return`${i}:${String(s).padStart(2,"0")}`}const mf=r=>`#${r.toString(16).padStart(6,"0")}`;function JR({ready:r,best:e,onStart:i,vehicles:s,selectedVehicleId:l,onSelectVehicle:u}){const h=s.find(d=>d.id===l)??s[0];return P.jsxs("div",{className:"title-screen",children:[P.jsxs("div",{className:"title-panel",children:[P.jsx("p",{className:"eyebrow",children:"Workshop puzzle · 12 parts · 4 components"}),P.jsxs("h1",{children:["Bolt ",P.jsx("span",{children:"&"})," Blueprint"]}),P.jsx("p",{className:"title-lede",children:"Build a vehicle from scratch. Collect the parts scattered around the workshop, then seat each one in its bay on the assembly bench. Finished components assemble themselves; when all four are ready, the car builds."}),P.jsxs("div",{className:"title-notes",children:[P.jsxs("div",{children:[P.jsx("span",{className:"note-key",children:"WASD"}),P.jsx("span",{children:"Walk around"})]}),P.jsxs("div",{children:[P.jsx("span",{className:"note-key",children:"E"}),P.jsx("span",{children:"Pick up / place"})]}),P.jsxs("div",{children:[P.jsx("span",{className:"note-key",children:"M"}),P.jsx("span",{children:"Checklist"})]})]}),P.jsxs("div",{className:"vehicle-picker",children:[P.jsxs("div",{className:"vehicle-picker-head",children:[P.jsx("span",{children:"Choose your vehicle"}),P.jsxs("span",{children:[s.length," options"]})]}),P.jsx("div",{className:"vehicle-grid",children:s.map(d=>{const p=d.id===l;return P.jsxs("button",{type:"button",className:`vehicle-card ${p?"is-selected":""}`,onClick:()=>u(d.id),"aria-pressed":p,children:[P.jsx("span",{className:"vehicle-swatch",style:{background:mf(d.bodyColor)}}),P.jsxs("span",{className:"vehicle-card-copy",children:[P.jsx("strong",{children:d.name}),P.jsx("small",{children:d.tagline})]}),p&&P.jsx("span",{className:"vehicle-check","aria-hidden":"true",children:"✓"})]},d.id)})}),P.jsxs("p",{className:"vehicle-blurb",children:[h.name," — ",h.description]})]}),P.jsxs("button",{type:"button",className:"start-button",onClick:i,disabled:!r,children:[r?"Enter the workshop":"Warming up the workshop…",P.jsx("span",{"aria-hidden":"true",children:"→"})]}),e>0&&P.jsxs("p",{className:"title-best",children:["Best build ",P.jsx("strong",{children:If(e)})]}),P.jsx("p",{className:"title-foot",children:"A small Three.js workshop. No downloads, no account."})]}),P.jsx("div",{className:"title-art","aria-hidden":"true",children:P.jsxs("div",{className:"art-card",children:[P.jsxs("div",{className:"art-head",children:[P.jsx("span",{children:"Your build · side view"}),P.jsx("span",{children:"4 components"})]}),P.jsxs("svg",{viewBox:"0 0 640 300",role:"img","aria-label":`${h.name} with four colored component panels`,children:[P.jsx("defs",{children:P.jsxs("linearGradient",{id:"bodyGradient",x1:"0",y1:"0",x2:"0",y2:"1",children:[P.jsx("stop",{offset:"0%",stopColor:"#2b3b42"}),P.jsx("stop",{offset:"100%",stopColor:"#162126"})]})}),P.jsx("ellipse",{cx:"320",cy:"258",rx:"250",ry:"16",fill:"#000",opacity:"0.35"}),P.jsxs("g",{children:[P.jsx("rect",{x:"70",y:"176",width:"430",height:"52",rx:"20",fill:mf(h.bodyColor),opacity:"0.95"}),P.jsx("rect",{x:"92",y:"150",width:"170",height:"46",rx:"14",fill:mf(h.accentColor)}),P.jsx("path",{d:"M262 146 L330 104 Q346 96 366 104 L438 128 L444 172 Z",fill:mf(h.accentColor)}),P.jsx("path",{d:"M276 146 L330 116 Q340 112 350 118 L410 138 L404 164 L282 164 Z",fill:"#101b1f",opacity:"0.9"}),P.jsx("path",{d:"M300 140 L330 120 L340 128 L318 150 Z",fill:"#e9b44c"}),P.jsx("circle",{cx:"330",cy:"126",r:"10",fill:"#16120a"}),P.jsx("circle",{cx:"150",cy:"228",r:"42",fill:"#1b2529",stroke:"#4b5b60",strokeWidth:"4"}),P.jsx("circle",{cx:"150",cy:"228",r:"18",fill:"#e9b44c"}),P.jsx("circle",{cx:"470",cy:"228",r:"42",fill:"#1b2529",stroke:"#4b5b60",strokeWidth:"4"}),P.jsx("circle",{cx:"470",cy:"228",r:"18",fill:"#e9b44c"}),P.jsx("rect",{x:"486",y:"188",width:"24",height:"16",rx:"6",fill:"#f2e6a8"}),P.jsx("rect",{x:"86",y:"206",width:"70",height:"10",rx:"5",fill:"#0d161a",opacity:"0.55"}),P.jsx("rect",{x:"330",y:"206",width:"104",height:"10",rx:"5",fill:"#0d161a",opacity:"0.55"})]})]}),P.jsxs("div",{className:"art-legend",children:[P.jsxs("span",{children:[P.jsx("i",{style:{background:"#5aa9e6"}})," Chassis"]}),P.jsxs("span",{children:[P.jsx("i",{style:{background:"#e76f51"}})," Engine"]}),P.jsxs("span",{children:[P.jsx("i",{style:{background:"#e9b44c"}})," Steering"]}),P.jsxs("span",{children:[P.jsx("i",{style:{background:"#4ecdc4"}})," Cabin"]})]})]})})]})}function $R({state:r,vehicleName:e,onOpenChecklist:i,onOpenHelp:s,onOpenSettings:l,onToggleSound:u}){const h=ya[r.focused];return P.jsxs("div",{className:"hud",children:[P.jsxs("header",{className:"hud-top",children:[P.jsxs("div",{className:"brand",children:[P.jsx("span",{className:"brand-mark","aria-hidden":"true",children:"B&B"}),P.jsxs("div",{className:"brand-text",children:[P.jsx("strong",{children:"Bolt & Blueprint"}),P.jsxs("span",{children:["Build the ",e]})]})]}),P.jsxs("div",{className:"hud-stats",children:[P.jsxs("div",{className:"hud-stat",children:[P.jsx("span",{children:"Time"}),P.jsx("strong",{children:If(r.time)})]}),P.jsxs("div",{className:"hud-stat",children:[P.jsx("span",{children:"Parts"}),P.jsxs("strong",{children:[zm(r),"/12"]})]}),P.jsxs("div",{className:"hud-stat",children:[P.jsx("span",{children:"Built"}),P.jsxs("strong",{children:[r.completed.length,"/4"]})]})]}),P.jsxs("div",{className:"hud-actions",children:[P.jsxs("button",{type:"button",className:"hud-button primary",onClick:i,children:["Checklist ",P.jsx("kbd",{children:"M"})]}),P.jsx("button",{type:"button",className:"hud-button",onClick:s,"aria-label":"Help",children:"?"}),P.jsx("button",{type:"button",className:"hud-button",onClick:l,"aria-label":"Settings",children:"⚙"}),P.jsx("button",{type:"button",className:"hud-button icon",onClick:u,"aria-label":r.soundOn?"Mute sound":"Unmute sound",children:r.soundOn?"Sound on":"Sound off"})]})]}),P.jsx("div",{className:`toast ${r.toast?"is-visible":""}`,children:r.toast},r.toast??"empty"),P.jsxs("div",{className:"hud-bottom",children:[P.jsxs("div",{className:"focused-chip",children:[P.jsx("span",{className:"focused-dot",style:{background:h.color},"aria-hidden":"true"}),P.jsxs("span",{children:["Focusing ",P.jsx("strong",{children:h.name})]})]}),r.prompt&&P.jsxs("div",{className:"prompt-card",children:[P.jsx("kbd",{children:"E"}),P.jsx("span",{children:r.prompt})]},r.prompt),P.jsx("div",{className:"controls-hint",children:"WASD move · Hold left click + drag to look · Click pick/drop · E place · ⚙ settings · M checklist · H help"})]})]})}function eC({state:r,vehicleName:e,onClose:i,onSpotlight:s,onFocus:l}){return P.jsx("div",{className:"drawer-backdrop",onMouseDown:i,children:P.jsxs("aside",{className:"checklist",role:"dialog","aria-modal":"true","aria-label":"Build checklist",onMouseDown:u=>u.stopPropagation(),children:[P.jsxs("header",{className:"checklist-head",children:[P.jsxs("div",{children:[P.jsx("p",{className:"eyebrow",children:"Build checklist"}),P.jsx("h2",{children:e})]}),P.jsx("button",{type:"button",className:"icon-button",onClick:i,"aria-label":"Close checklist",children:"✕"})]}),P.jsxs("div",{className:"checklist-progress",children:[P.jsxs("div",{className:"progress-line",children:[P.jsx("span",{children:"Parts on the bench"}),P.jsxs("strong",{children:[zm(r),"/12"]})]}),P.jsx("div",{className:"progress-track",children:P.jsx("i",{style:{width:`${zm(r)/12*100}%`}})}),P.jsxs("div",{className:"progress-line sub",children:[P.jsx("span",{children:"Components built"}),P.jsxs("strong",{children:[r.completed.length,"/4"]})]}),P.jsxs("p",{className:"focus-note",children:["Focusing ",P.jsx("strong",{children:ya[r.focused].name})," — missing parts glow in the workshop."]})]}),P.jsx("div",{className:"component-list",children:Di.map(u=>{const h=r.completed.includes(u.id),d=r.focused===u.id,p=u.parts.filter(_=>r.slots[u.id][gi[_].slot]===_).length,m=u.parts.find(_=>r.slots[u.id][gi[_].slot]!==_);return P.jsxs("section",{className:`component ${h?"is-complete":""} ${d?"is-active":""}`,children:[P.jsxs("button",{type:"button",className:"component-head",onClick:()=>l(u.id),children:[P.jsx("span",{className:"component-dot",style:{background:u.color},"aria-hidden":"true"}),P.jsx("span",{className:"component-name",children:u.name}),P.jsxs("span",{className:"component-count",children:[p,"/3"]}),h&&P.jsx("span",{className:"complete-mark","aria-label":"Complete",children:"✓"})]}),P.jsx("div",{className:"part-rows",children:u.parts.map(_=>{const g=Fy(_,r),S=!h&&d&&m===_;return P.jsxs("button",{type:"button",className:`part-row ${g.kind}`,onClick:()=>s(_),children:[P.jsx("span",{className:"part-slot",children:String(gi[_].slot+1).padStart(2,"0")}),P.jsxs("span",{className:"part-name",children:[gi[_].name,S&&P.jsx("span",{className:"next-badge",children:"Next"})]}),P.jsx("span",{className:`part-status ${g.kind}`,children:g.label}),P.jsx("span",{className:"part-arrow","aria-hidden":"true",children:"↗"})]},_)})})]},u.id)})}),P.jsxs("footer",{className:"checklist-foot",children:[P.jsx("span",{children:"Click a part to spotlight it in the workshop."}),P.jsx("kbd",{children:"M"}),P.jsx("span",{children:"or"}),P.jsx("kbd",{children:"Esc"}),P.jsx("span",{children:"to close"})]})]})})}function tC({onClose:r,onRestart:e}){return P.jsx("div",{className:"modal-backdrop",onMouseDown:r,children:P.jsxs("div",{className:"modal help-modal",role:"dialog","aria-modal":"true","aria-labelledby":"help-title",onMouseDown:i=>i.stopPropagation(),children:[P.jsx("button",{type:"button",className:"icon-button modal-close",onClick:r,"aria-label":"Close help",children:"✕"}),P.jsx("p",{className:"eyebrow",children:"How to play"}),P.jsx("h2",{id:"help-title",children:"Build it one part at a time"}),P.jsxs("ol",{className:"help-steps",children:[P.jsxs("li",{children:[P.jsx("strong",{children:"Open the checklist."})," It lists the four components and the three parts in each. Press ",P.jsx("kbd",{children:"M"})," or click ",P.jsx("em",{children:"Checklist"})," in the top bar."]}),P.jsxs("li",{children:[P.jsx("strong",{children:"Walk around the workshop."})," Use ",P.jsx("kbd",{children:"W"}),P.jsx("kbd",{children:"A"}),P.jsx("kbd",{children:"S"}),P.jsx("kbd",{children:"D"})," or the arrow keys. Hold the left mouse button and drag to look around; the camera only moves while the left button is held."]}),P.jsxs("li",{children:[P.jsx("strong",{children:"Pick up a part."})," Walk up to one on the floor and press ",P.jsx("kbd",{children:"E"})," or click it. The part comes into your hands."]}),P.jsxs("li",{children:[P.jsx("strong",{children:"Carry it to the bench."})," With a part in hand, press ",P.jsx("kbd",{children:"E"})," or click near the assembly bench to place it in its bay. Clicking while holding a part drops it back to the floor. The bay lights up the parts that still need to go in."]}),P.jsxs("li",{children:[P.jsx("strong",{children:"Finish all four components."})," Three parts per bay. When a bay is full, it locks and the component is complete. Complete all four and the car builds itself."]})]}),P.jsxs("div",{className:"keys-grid",children:[P.jsxs("div",{children:[P.jsx("kbd",{children:"W"}),P.jsx("kbd",{children:"A"}),P.jsx("kbd",{children:"S"}),P.jsx("kbd",{children:"D"}),P.jsx("span",{children:"Move"})]}),P.jsxs("div",{children:[P.jsx("kbd",{children:"E"}),P.jsx("span",{children:"Pick up / place / drop"})]}),P.jsxs("div",{children:[P.jsx("kbd",{children:"Click"}),P.jsx("span",{children:"Pick up / drop"})]}),P.jsxs("div",{children:[P.jsx("kbd",{children:"M"}),P.jsx("span",{children:"Checklist"})]}),P.jsxs("div",{children:[P.jsx("kbd",{children:"H"}),P.jsx("span",{children:"This help"})]}),P.jsxs("div",{children:[P.jsx("kbd",{children:"Esc"}),P.jsx("span",{children:"Close overlay"})]}),P.jsxs("div",{children:[P.jsx("kbd",{children:"Click + drag"}),P.jsx("span",{children:"Look around (hold left click)"})]})]}),P.jsxs("div",{className:"help-actions",children:[P.jsx("button",{type:"button",className:"button primary",onClick:r,children:"Back to the workshop"}),P.jsx("button",{type:"button",className:"button",onClick:e,children:"Restart workshop"})]}),P.jsx("p",{className:"help-note",children:"Tip: the bays light up the parts that still need to go in. If a bay is complete, its parts are locked. You can pick a part back up and move it if you need to rearrange."})]})})}function nC({sensitivity:r,onChange:e,onClose:i}){return P.jsx("div",{className:"modal-backdrop",onMouseDown:i,children:P.jsxs("div",{className:"modal settings-modal",role:"dialog","aria-modal":"true","aria-labelledby":"settings-title",onMouseDown:s=>s.stopPropagation(),children:[P.jsx("button",{type:"button",className:"icon-button modal-close",onClick:i,"aria-label":"Close settings",children:"✕"}),P.jsx("p",{className:"eyebrow",children:"Settings"}),P.jsx("h2",{id:"settings-title",children:"Mouse sensitivity"}),P.jsx("p",{className:"settings-copy",children:"How much the camera turns for each pixel you drag. Lower is calmer; the default is tuned for a relaxed workshop tour."}),P.jsxs("label",{className:"settings-row",children:[P.jsx("span",{children:"Sensitivity"}),P.jsx("input",{type:"range",min:"0.25",max:"2",step:"0.05",value:r,onChange:s=>e(Number(s.target.value))}),P.jsxs("strong",{children:[Math.round(r*100),"%"]})]}),P.jsxs("div",{className:"settings-foot",children:[P.jsx("button",{type:"button",className:"button",onClick:()=>e(.6),children:"Reset to default"}),P.jsx("button",{type:"button",className:"button primary",onClick:i,children:"Done"})]})]})})}const No=r=>`#${r.toString(16).padStart(6,"0")}`;function iC({time:r,best:e,isNewBest:i,onPlayAgain:s,vehicles:l,selectedVehicleId:u,builtVehicleId:h,onSelectVehicle:d}){const p=l.find(_=>_.id===h)??l[0],m=l.find(_=>_.id===u)??p;return P.jsx("div",{className:"modal-backdrop win-backdrop",children:P.jsxs("div",{className:"modal win-modal",role:"dialog","aria-modal":"true","aria-labelledby":"win-title",children:[P.jsx("div",{className:"win-crown","aria-hidden":"true",children:"✓"}),P.jsx("p",{className:"eyebrow",children:"Build complete"}),P.jsxs("h2",{id:"win-title",children:["Your ",p.name," is ready."]}),P.jsx("p",{className:"win-lede",children:"All four components are on the bench. The blueprint board is signed off. Pick the next build below, or rebuild the same vehicle."}),P.jsx("div",{className:"win-car","aria-hidden":"true",children:P.jsxs("svg",{viewBox:"0 0 480 210",children:[P.jsx("ellipse",{cx:"240",cy:"190",rx:"190",ry:"14",fill:"#000",opacity:"0.35"}),P.jsx("rect",{x:"52",y:"120",width:"290",height:"44",rx:"16",fill:No(p.bodyColor)}),P.jsx("rect",{x:"74",y:"98",width:"130",height:"40",rx:"12",fill:No(p.accentColor)}),P.jsx("path",{d:"M204 100 L254 72 Q268 64 286 72 L354 94 L360 132 Z",fill:No(p.accentColor)}),P.jsx("path",{d:"M222 100 L254 84 Q262 80 270 86 L326 102 L320 124 L228 124 Z",fill:"#101b1f",opacity:"0.9"}),P.jsx("circle",{cx:"120",cy:"164",r:"32",fill:"#1b2529",stroke:"#4b5b60",strokeWidth:"4"}),P.jsx("circle",{cx:"120",cy:"164",r:"13",fill:No(p.accentColor)}),P.jsx("circle",{cx:"368",cy:"164",r:"32",fill:"#1b2529",stroke:"#4b5b60",strokeWidth:"4"}),P.jsx("circle",{cx:"368",cy:"164",r:"13",fill:No(p.accentColor)}),P.jsx("rect",{x:"372",y:"134",width:"22",height:"14",rx:"5",fill:"#f2e6a8"})]})}),P.jsxs("div",{className:"win-stats",children:[P.jsxs("div",{children:[P.jsx("span",{children:"Time"}),P.jsx("strong",{children:If(r)})]}),P.jsxs("div",{children:[P.jsx("span",{children:"Parts"}),P.jsx("strong",{children:"12/12"})]}),P.jsxs("div",{children:[P.jsx("span",{children:"Components"}),P.jsx("strong",{children:"4/4"})]}),P.jsxs("div",{children:[P.jsx("span",{children:"Best"}),P.jsx("strong",{children:e>0?If(e):"—"})]})]}),i&&P.jsx("p",{className:"new-best",children:"New best build!"}),P.jsxs("div",{className:"win-vehicles",children:[P.jsxs("div",{className:"win-vehicles-head",children:[P.jsx("span",{children:"Next build"}),P.jsxs("span",{children:[l.length," options"]})]}),P.jsx("div",{className:"win-vehicle-grid",children:l.map(_=>{const g=_.id===u,S=_.id===h;return P.jsxs("button",{type:"button",className:`win-vehicle ${g?"is-selected":""} ${S?"is-built":""}`,onClick:()=>d(_.id),"aria-pressed":g,children:[P.jsx("span",{className:"vehicle-swatch",style:{background:No(_.bodyColor)}}),P.jsxs("span",{className:"win-vehicle-copy",children:[P.jsx("strong",{children:_.name}),P.jsx("small",{children:S?"Built":"Ready"})]}),g&&P.jsx("span",{className:"vehicle-check","aria-hidden":"true",children:"✓"})]},_.id)})})]}),P.jsxs("button",{type:"button",className:"button primary wide",onClick:s,children:["Build another · ",m.name]}),P.jsxs("p",{className:"win-foot",children:[m.name," is queued as your next build. Click it above to change."]})]})})}function aC({hasHand:r,onMove:e,onAction:i,onChecklist:s}){const l=()=>e(0,0);return P.jsxs("div",{className:"touch-controls","aria-label":"Touch controls",children:[P.jsxs("div",{className:"dpad",children:[P.jsx("button",{type:"button",className:"dpad-btn dpad-up","aria-label":"Move forward",onPointerDown:u=>{u.preventDefault(),e(1,0)},onPointerUp:l,onPointerCancel:l,onPointerLeave:l,children:"▲"}),P.jsx("button",{type:"button",className:"dpad-btn dpad-left","aria-label":"Move left",onPointerDown:u=>{u.preventDefault(),e(0,-1)},onPointerUp:l,onPointerCancel:l,onPointerLeave:l,children:"◀"}),P.jsx("button",{type:"button",className:"dpad-btn dpad-right","aria-label":"Move right",onPointerDown:u=>{u.preventDefault(),e(0,1)},onPointerUp:l,onPointerCancel:l,onPointerLeave:l,children:"▶"}),P.jsx("button",{type:"button",className:"dpad-btn dpad-down","aria-label":"Move back",onPointerDown:u=>{u.preventDefault(),e(-1,0)},onPointerUp:l,onPointerCancel:l,onPointerLeave:l,children:"▼"})]}),P.jsxs("div",{className:"touch-actions",children:[P.jsx("button",{type:"button",className:"touch-action",onClick:i,children:r?"PLACE":"PICK"}),P.jsx("button",{type:"button",className:"touch-menu",onClick:s,children:"Checklist"})]})]})}const Hy="bolt-and-blueprint.best-time",Gy="bolt-and-blueprint.vehicle",sC="bolt-and-blueprint.mouse-sensitivity",Fx=.6;function rC(){return{phase:"title",hand:null,slots:{chassis:[null,null,null],engine:[null,null,null],steering:[null,null,null],cabin:[null,null,null]},completed:[],focused:"chassis",hovered:null,prompt:null,promptAction:null,time:0,soundOn:!0,ready:!1,toast:null}}function oC(){try{return Number(window.localStorage.getItem(Hy)||0)||0}catch{return 0}}function Hx(){try{const r=window.localStorage.getItem(Gy);return r&&Vo[r]?r:Pf}catch{return Pf}}function Gx(){try{const r=Number(window.localStorage.getItem(sC));return Number.isFinite(r)&&r>0?Math.min(2,Math.max(.25,r)):Fx}catch{return Fx}}function lC(){const[r,e]=vt.useState(rC),[i,s]=vt.useState(!1),[l,u]=vt.useState(!1),[h,d]=vt.useState(!1),[p,m]=vt.useState({id:null,x:0,y:0}),[_,g]=vt.useState(oC),[S,b]=vt.useState(!1),[E,D]=vt.useState(Hx),[y,M]=vt.useState(Hx),[U,H]=vt.useState(Gx),[O,I]=vt.useState(!1),N=vt.useRef(null),x=vt.useRef(_),C=vt.useRef(E),q=vt.useRef(!1);vt.useEffect(()=>{C.current=E},[E]);const z=vt.useCallback(me=>{N.current=me,new URLSearchParams(window.location.search).has("debug")&&(window.__workshop=me),me.setMouseSensitivity(Gx()),s(!0)},[]),V=vt.useCallback(me=>{if(e(me),me.phase==="won"){if(!q.current){q.current=!0,M(C.current);const et=x.current,lt=et===0||me.time<et;if(lt){x.current=me.time,g(me.time);try{window.localStorage.setItem(Hy,String(me.time))}catch{}}b(lt)}}else q.current=!1},[]),$=vt.useCallback((me,et,lt)=>{m({id:me,x:et,y:lt})},[]),k=vt.useCallback(me=>{if(Vo[me]){D(me);try{window.localStorage.setItem(Gy,me)}catch{}}},[]),le=vt.useCallback(()=>{var me;(me=N.current)==null||me.startVehicle(E)},[E]),ie=vt.useCallback(()=>{var me;d(!1),u(!0),(me=N.current)==null||me.setPaused(!0)},[]),Y=vt.useCallback(()=>{var me;u(!1),(me=N.current)==null||me.setPaused(h)},[h]),G=vt.useCallback(()=>{var me;u(!1),d(!0),(me=N.current)==null||me.setPaused(!0)},[]),Q=vt.useCallback(()=>{var me;d(!1),(me=N.current)==null||me.setPaused(l)},[l]),ne=vt.useCallback(()=>{l?Y():ie()},[l,Y,ie]),he=vt.useCallback(()=>{h?Q():G()},[h,Q,G]),De=vt.useCallback(()=>{var me;u(!1),d(!1),I(!0),(me=N.current)==null||me.setPaused(!0)},[]),ae=vt.useCallback(()=>{var me;I(!1),(me=N.current)==null||me.setPaused(l||h)},[l,h]);vt.useCallback(()=>{O?ae():De()},[O,ae,De]);const Re=vt.useCallback(()=>{var et;window.confirm("Restart the workshop? Your current build will be lost.")&&(u(!1),d(!1),I(!1),b(!1),(et=N.current)==null||et.reset())},[]),R=vt.useCallback(()=>{var me;u(!1),d(!1),b(!1),(me=N.current)==null||me.startVehicle(E)},[E]),J=vt.useCallback(()=>{var me;(me=N.current)==null||me.toggleSound()},[]),_e=vt.useCallback(me=>{var et;(et=N.current)==null||et.spotlight(me)},[]),be=vt.useCallback(me=>{var et;(et=N.current)==null||et.focusComponent(me)},[]),Se=vt.useCallback((me,et)=>{var lt;(lt=N.current)==null||lt.setVirtualMove(me,et)},[]),ke=vt.useCallback(()=>{var me;(me=N.current)==null||me.interact()},[]);vt.useEffect(()=>{var me;(me=N.current)==null||me.setMouseSensitivity(U)},[U]),vt.useEffect(()=>{const me=et=>{const lt=et.target;if(lt&&(lt.tagName==="INPUT"||lt.tagName==="TEXTAREA"||lt.isContentEditable)||et.repeat)return;const Jt=et.key.toLowerCase();Jt==="m"?(et.preventDefault(),ne()):Jt==="h"||Jt==="?"?(et.preventDefault(),he()):et.key==="Escape"&&(O?(et.preventDefault(),ae()):l?(et.preventDefault(),Y()):h&&(et.preventDefault(),Q()))};return window.addEventListener("keydown",me),()=>window.removeEventListener("keydown",me)},[ne,he,l,h,Y,Q,O,ae]);const st=r.phase==="playing"&&!l&&!h&&!O&&p.id!==null,Ee=p.id?Fy(p.id,r):null;return P.jsxs("div",{className:"app",children:[P.jsx(QR,{onReady:z,onState:V,onHover:$}),P.jsxs("div",{className:"ui-layer",children:[r.phase==="title"&&P.jsx(JR,{ready:i,best:_,onStart:le,vehicles:Im,selectedVehicleId:E,onSelectVehicle:k}),r.phase!=="title"&&P.jsx($R,{state:r,vehicleName:Rx(E).name,onOpenChecklist:ie,onOpenHelp:G,onOpenSettings:De,onToggleSound:J}),l&&r.phase==="playing"&&P.jsx(eC,{state:r,vehicleName:Rx(E).name,onClose:Y,onSpotlight:_e,onFocus:be}),h&&r.phase==="playing"&&P.jsx(tC,{onClose:Q,onRestart:Re}),O&&r.phase==="playing"&&P.jsx(nC,{sensitivity:U,onChange:H,onClose:ae}),r.phase==="won"&&P.jsx(iC,{time:r.time,best:_,isNewBest:S,onPlayAgain:R,vehicles:Im,selectedVehicleId:E,builtVehicleId:y,onSelectVehicle:k}),r.phase==="playing"&&!l&&!h&&P.jsx(aC,{hasHand:r.hand!==null,onMove:Se,onAction:ke,onChecklist:ie}),st&&P.jsx("div",{className:`tooltip ${p.id?"is-visible":""}`,style:{left:p.x+18,top:p.y+18},children:p.id&&Ee&&P.jsxs(P.Fragment,{children:[P.jsx("span",{className:"tooltip-title",children:gi[p.id].name}),P.jsx("span",{className:"tooltip-status",children:Ee.label}),P.jsx("span",{className:"tooltip-hint",children:Ee.hint})]})})]})]})}const Vy=document.getElementById("root");if(!Vy)throw new Error("Root container not found");Ub.createRoot(Vy).render(P.jsx(vt.StrictMode,{children:P.jsx(lC,{})}));
