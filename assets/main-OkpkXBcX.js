var H0=Object.defineProperty;var G0=(r,e,t)=>e in r?H0(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var we=(r,e,t)=>G0(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();function er(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Sp(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},oo={duration:.5,overwrite:!1,delay:0},Af,_n,It,_i=1e8,yt=1/_i,hu=Math.PI*2,V0=hu/4,W0=0,Mp=Math.sqrt,X0=Math.cos,Y0=Math.sin,dn=function(e){return typeof e=="string"},Vt=function(e){return typeof e=="function"},mr=function(e){return typeof e=="number"},Rf=function(e){return typeof e>"u"},Xi=function(e){return typeof e=="object"},Hn=function(e){return e!==!1},Cf=function(){return typeof window<"u"},Do=function(e){return Vt(e)||dn(e)},yp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},An=Array.isArray,q0=/random\([^)]+\)/g,$0=/,\s*/g,Eh=/(?:-?\.?\d|\.)+/gi,Ep=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,js=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Tp=/[+-]=-?[.\d]+/,K0=/[^,'"\[\]\s]+/gi,Q0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ft,Ii,du,Pf,ai={},Hl={},bp,wp=function(e){return(Hl=ha(e,ai))&&Yn},Lf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},lo=function(e,t){return!t&&console.warn(e)},Ap=function(e,t){return e&&(ai[e]=t)&&Hl&&(Hl[e]=t)||ai},co=function(){return 0},Z0={suppressEvents:!0,isStart:!0,kill:!1},yl={suppressEvents:!0,kill:!1},J0={suppressEvents:!0},Df={},Ir=[],pu={},Rp,jn={},Mc={},Th=30,El=[],Nf="",If=function(e){var t=e[0],n,i;if(Xi(t)||Vt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=El.length;i--&&!El[i].targetTest(t););n=El[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Qp(e[i],n)))||e.splice(i,1);return e},fs=function(e){return e._gsap||If(gi(e))[0]._gsap},Cp=function(e,t,n){return(n=e[t])&&Vt(n)?e[t]():Rf(n)&&e.getAttribute&&e.getAttribute(t)||n},Gn=function(e,t){return(e=e.split(",")).forEach(t)||e},Yt=function(e){return Math.round(e*1e5)/1e5||0},Ut=function(e){return Math.round(e*1e7)/1e7||0},ia=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},j0=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Gl=function(){var e=Ir.length,t=Ir.slice(0),n,i;for(pu={},Ir.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Uf=function(e){return!!(e._initted||e._startAt||e.add)},Pp=function(e,t,n,i){Ir.length&&!_n&&Gl(),e.render(t,n,!!(_n&&t<0&&Uf(e))),Ir.length&&!_n&&Gl()},Lp=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(K0).length<2?t:dn(e)?e.trim():e},Dp=function(e){return e},oi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},e_=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ha=function(e,t){for(var n in t)e[n]=t[n];return e},bh=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Xi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Vl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},$a=function(e){var t=e.parent||Ft,n=e.keyframes?e_(An(e.keyframes)):oi;if(Hn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},t_=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Np=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},fc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Br=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},hs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},n_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},mu=function(e,t,n,i){return e._startAt&&(_n?e._startAt.revert(yl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},i_=function r(e){return!e||e._ts&&r(e.parent)},wh=function(e){return e._repeat?da(e._tTime,e=e.duration()+e._rDelay)*e:0},da=function(e,t){var n=Math.floor(e=Ut(e/t));return e&&n===e?n-1:n},Wl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},hc=function(e){return e._end=Ut(e._start+(e._tDur/Math.abs(e._ts||e._rts||yt)||0))},dc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ut(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),hc(e),n._dirty||hs(n,e)),e},Ip=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Wl(e.rawTime(),t),(!t._dur||yo(0,t.totalDuration(),n)-t._tTime>yt)&&t.render(n,!0)),hs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-yt}},Bi=function(e,t,n,i){return t.parent&&Br(t),t._start=Ut((mr(n)?n:!n&&Xl(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ft?fi(e,n,t):e._time)+t._delay),t._end=Ut(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Np(e,t,"_first","_last",e._sort?"_start":0),Xl(t)||(e._recent=t),i||Ip(e,t),e._ts<0&&dc(e,e._tTime),e},Up=function(e,t){return(ai.ScrollTrigger||Lf("scrollTrigger",t))&&ai.ScrollTrigger.create(t,e)},Fp=function(e,t,n,i,s){if(Of(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!_n&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Rp!==ti.frame)return Ir.push(e),e._lazy=[s,i],1},r_=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Xl=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},s_=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&r_(e)&&!(!e._initted&&Xl(e))||(e._ts<0||e._dp._ts<0)&&!Xl(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=yo(0,e._tDur,t),u=da(l,o),e._yoyo&&u&1&&(a=1-a),u!==da(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||_n||i||e._zTime===yt||!t&&e._zTime){if(!e._initted&&Fp(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?yt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&mu(e,t,n,!0),e._onUpdate&&!n&&ni(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ni(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Br(e,1),!n&&!_n&&(ni(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},a_=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},pa=function(e,t,n,i){var s=e._repeat,a=Ut(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Ut(a*(s+1)+e._rDelay*s):a,o>0&&!i&&dc(e,e._tTime=e._tDur*o),e.parent&&hc(e),n||hs(e.parent,e),e},Ah=function(e){return e instanceof kn?hs(e):pa(e,e._dur)},o_={_start:0,endTime:co,totalDuration:co},fi=function r(e,t,n){var i=e.labels,s=e._recent||o_,a=e.duration()>=_i?s.endTime(!1):e._dur,o,l,c;return dn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(An(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Ka=function(e,t,n){var i=mr(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Hn(l.vars.inherit)&&l.parent;a.immediateRender=Hn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new jt(t[0],a,t[s+1])},Yr=function(e,t){return e||e===0?t(e):t},yo=function(e,t,n){return n<e?e:n>t?t:n},Tn=function(e,t){return!dn(e)||!(t=Q0.exec(e))?"":t[1]},l_=function(e,t,n){return Yr(n,function(i){return yo(e,t,i)})},_u=[].slice,Op=function(e,t){return e&&Xi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Xi(e[0]))&&!e.nodeType&&e!==Ii},c_=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return dn(i)&&!t||Op(i,1)?(s=n).push.apply(s,gi(i)):n.push(i)})||n},gi=function(e,t,n){return It&&!t&&It.selector?It.selector(e):dn(e)&&!n&&(du||!ma())?_u.call((t||Pf).querySelectorAll(e),0):An(e)?c_(e,n):Op(e)?_u.call(e,0):e?[e]:[]},gu=function(e){return e=gi(e)[0]||lo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return gi(t,n.querySelectorAll?n:n===e?lo("Invalid scope")||Pf.createElement("div"):e)}},Bp=function(e){return e.sort(function(){return .5-Math.random()})},kp=function(e){if(Vt(e))return e;var t=Xi(e)?e:{each:e},n=ds(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return dn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(f,h,g){var v=(g||t).length,m=a[v],_,S,A,x,b,M,p,y,P;if(!m){if(P=t.grid==="auto"?0:(t.grid||[1,_i])[1],!P){for(p=-_i;p<(p=g[P++].getBoundingClientRect().left)&&P<v;);P<v&&P--}for(m=a[v]=[],_=l?Math.min(P,v)*u-.5:i%P,S=P===_i?0:l?v*d/P-.5:i/P|0,p=0,y=_i,M=0;M<v;M++)A=M%P-_,x=S-(M/P|0),m[M]=b=c?Math.abs(c==="y"?x:A):Mp(A*A+x*x),b>p&&(p=b),b<y&&(y=b);i==="random"&&Bp(m),m.max=p-y,m.min=y,m.v=v=(parseFloat(t.amount)||parseFloat(t.each)*(P>v?v-1:c?c==="y"?v/P:P:Math.max(P,v/P))||0)*(i==="edges"?-1:1),m.b=v<0?s-v:s,m.u=Tn(t.amount||t.each)||0,n=n&&v<0?y_(n):n}return v=(m[f]-m.min)/m.max||0,Ut(m.b+(n?n(v):v)*m.v)+m.u}},vu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Ut(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(mr(n)?0:Tn(n))}},zp=function(e,t){var n=An(e),i,s;return!n&&Xi(e)&&(i=n=e.radius||_i,e.values?(e=gi(e.values),(s=!mr(e[0]))&&(i*=i)):e=vu(e.increment)),Yr(t,n?Vt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=_i,u=0,d=e.length,f,h;d--;)s?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<c&&(c=f,u=d);return u=!i||c<=i?e[u]:a,s||u===a||mr(a)?u:u+Tn(a)}:vu(e))},Hp=function(e,t,n,i){return Yr(An(e)?!t:n===!0?!!(n=0):!i,function(){return An(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},u_=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},f_=function(e,t){return function(n){return e(parseFloat(n))+(t||Tn(n))}},h_=function(e,t,n){return Vp(e,t,0,1,n)},Gp=function(e,t,n){return Yr(n,function(i){return e[~~t(i)]})},d_=function r(e,t,n){var i=t-e;return An(e)?Gp(e,r(0,e.length),t):Yr(n,function(s){return(i+(s-e)%i)%i+e})},p_=function r(e,t,n){var i=t-e,s=i*2;return An(e)?Gp(e,r(0,e.length-1),t):Yr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},uo=function(e){return e.replace(q0,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split($0);return Hp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Vp=function(e,t,n,i,s){var a=t-e,o=i-n;return Yr(s,function(l){return n+((l-e)/a*o||0)})},m_=function r(e,t,n,i){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=dn(e),o={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(An(e)&&!An(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(g){g*=d;var v=Math.min(f,~~g);return u[v](g-v)},n=t}else i||(e=ha(An(e)?[]:{},e));if(!u){for(l in t)Ff.call(o,e,l,"get",t[l]);s=function(g){return zf(g,o)||(a?e.p:e)}}}return Yr(n,s)},Rh=function(e,t,n){var i=e.labels,s=_i,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},ni=function(e,t,n){var i=e.vars,s=i[t],a=It,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ir.length&&Gl(),o&&(It=o),u=l?s.apply(c,l):s.call(c),It=a,u},Ba=function(e){return Br(e),e.scrollTrigger&&e.scrollTrigger.kill(!!_n),e.progress()<1&&ni(e,"onInterrupt"),e},ea,Wp=[],Xp=function(e){if(e)if(e=!e.name&&e.default||e,Cf()||e.headless){var t=e.name,n=Vt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:co,render:zf,add:Ff,kill:D_,modifier:L_,rawVars:0},a={targetTest:0,get:0,getSetter:kf,aliases:{},register:0};if(ma(),e!==i){if(jn[t])return;oi(i,oi(Vl(e,s),a)),ha(i.prototype,ha(s,Vl(e,a))),jn[i.prop=t]=i,e.targetTest&&(El.push(i),Df[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Ap(t,i),e.register&&e.register(Yn,i,Vn)}else Wp.push(e)},wt=255,ka={aqua:[0,wt,wt],lime:[0,wt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,wt],navy:[0,0,128],white:[wt,wt,wt],olive:[128,128,0],yellow:[wt,wt,0],orange:[wt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[wt,0,0],pink:[wt,192,203],cyan:[0,wt,wt],transparent:[wt,wt,wt,0]},yc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*wt+.5|0},Yp=function(e,t,n){var i=e?mr(e)?[e>>16,e>>8&wt,e&wt]:0:ka.black,s,a,o,l,c,u,d,f,h,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ka[e])i=ka[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&wt,i&wt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&wt,e&wt]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Eh),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=yc(l+1/3,s,a),i[1]=yc(l,s,a),i[2]=yc(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(Ep),n&&i.length<4&&(i[3]=1),i}else i=e.match(Eh)||ka.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/wt,a=i[1]/wt,o=i[2]/wt,d=Math.max(s,a,o),f=Math.min(s,a,o),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(a-o)/h+(a<o?6:0):d===a?(o-s)/h+2:(s-a)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},qp=function(e){var t=[],n=[],i=-1;return e.split(Ur).forEach(function(s){var a=s.match(js)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},Ch=function(e,t,n){var i="",s=(e+i).match(Ur),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(f){return(f=Yp(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=qp(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Ur,"1").split(js),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Ur),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},Ur=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ka)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),__=/hsl[a]?\(/,$p=function(e){var t=e.join(" "),n;if(Ur.lastIndex=0,Ur.test(t))return n=__.test(t),e[1]=Ch(e[1],n),e[0]=Ch(e[0],n,qp(e[1])),!0},fo,ti=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,d,f,h,g=function v(m){var _=r()-i,S=m===!0,A,x,b,M;if((_>e||_<0)&&(n+=_-t),i+=_,b=i-n,A=b-a,(A>0||S)&&(M=++d.frame,f=b-d.time*1e3,d.time=b=b/1e3,a+=A+(A>=s?0:s-A),x=1),S||(l=c(v)),x)for(h=0;h<o.length;h++)o[h](b,f,M,m)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){bp&&(!du&&Cf()&&(Ii=du=window,Pf=Ii.document||{},ai.gsap=Yn,(Ii.gsapVersions||(Ii.gsapVersions=[])).push(Yn.version),wp(Hl||Ii.GreenSockGlobals||!Ii.gsap&&Ii||{}),Wp.forEach(Xp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,a-d.time*1e3+1|0)},fo=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),fo=0,c=co},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){s=1e3/(m||240),a=d.time*1e3+s},add:function(m,_,S){var A=_?function(x,b,M,p){m(x,b,M,p),d.remove(A)}:m;return d.remove(m),o[S?"unshift":"push"](A),ma(),A},remove:function(m,_){~(_=o.indexOf(m))&&o.splice(_,1)&&h>=_&&h--},_listeners:o},d})(),ma=function(){return!fo&&ti.wake()},ot={},g_=/^[\d.\-M][\d.\-,\s]/,v_=/["']/g,x_=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(v_,"").trim():+c,i=l.substr(o+1).trim();return t},S_=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},M_=function(e){var t=(e+"").split("("),n=ot[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[x_(t[1])]:S_(e).split(",").map(Lp)):ot._CE&&g_.test(e)?ot._CE("",e):n},y_=function(e){return function(t){return 1-e(1-t)}},ds=function(e,t){return e&&(Vt(e)?e:ot[e]||M_(e))||t},Rs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return Gn(e,function(o){ot[o]=ai[o]=s,ot[a=o.toLowerCase()]=n;for(var l in s)ot[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ot[o+"."+l]=s[l]}),s},Kp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Ec=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/hu*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*Y0((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Kp(o);return s=hu/s,l.config=function(c,u){return r(e,c,u)},l},Tc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Kp(n);return i.config=function(s){return r(e,s)},i};Gn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Rs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ot.Linear.easeNone=ot.none=ot.Linear.easeIn;Rs("Elastic",Ec("in"),Ec("out"),Ec());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};Rs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Rs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Rs("Circ",function(r){return-(Mp(1-r*r)-1)});Rs("Sine",function(r){return r===1?1:-X0(r*V0)+1});Rs("Back",Tc("in"),Tc("out"),Tc());ot.SteppedEase=ot.steps=ai.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-yt;return function(o){return((i*yo(0,a,o)|0)+s)*n}}};oo.ease=ot["quad.out"];Gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Nf+=r+","+r+"Params,"});var Qp=function(e,t){this.id=W0++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Cp,this.set=t?t.getSetter:kf},ho=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,pa(this,+t.duration,1,1),this.data=t.data,It&&(this._ctx=It,It.data.push(this)),fo||ti.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,pa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(ma(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(dc(this,n),!s._dp||s.parent||Ip(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Bi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===yt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Pp(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+wh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+wh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?da(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-yt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Wl(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-yt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(yo(-Math.abs(this._delay),o,s),i!==!1),hc(this),n_(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ma(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==yt,a;if(s)for(this._tTime-=yt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+yt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Ut(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Bi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Hn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Wl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=J0);var i=_n;return _n=n,Uf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),_n=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ah(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ah(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(fi(this,n),Hn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Hn(i)),this._dur||(this._zTime=-yt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-yt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-yt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-yt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Vt(n)?n:Dp,l=function(){var u=i.then;i.then=null,s&&s(),Vt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Ba(this)},r})();oi(ho.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-yt,_prom:0,_ps:!1,_rts:1});var kn=(function(r){Sp(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Hn(n.sortChildren),Ft&&Bi(n.parent||Ft,er(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Up(er(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return Ka(0,arguments,this),this},t.from=function(i,s,a){return Ka(1,arguments,this),this},t.fromTo=function(i,s,a,o){return Ka(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,$a(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new jt(i,s,fi(this,a),1),this},t.call=function(i,s,a){return Bi(this,jt.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new jt(i,a,fi(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,$a(a).immediateRender=Hn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,d){return o.startAt=a,$a(o).immediateRender=Hn(o.immediateRender),this.staggerTo(i,s,o,l,c,u,d)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Ut(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,g,v,m,_,S,A,x,b,M,p;if(this!==Ft&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),f=u,x=this._start,A=this._ts,_=!A,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(M=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,a);if(f=Ut(u%m),u===l?(v=this._repeat,f=c):(b=Ut(u/m),v=~~b,v&&v===b&&(f=c,v--),f>c&&(f=c)),b=da(this._tTime,m),!o&&this._tTime&&b!==v&&this._tTime-b*m-this._dur<=0&&(b=v),M&&v&1&&(f=c-f,p=1),v!==b&&!this._lock){var y=M&&b&1,P=y===(M&&v&1);if(v<b&&(y=!y),o=y?0:u%c?c:u,this._lock=1,this.render(o||(p?0:Ut(v*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ni(this,"onRepeat"),this.vars.repeatRefresh&&!p&&(this.invalidate()._lock=1,b=v),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=y?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!p&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=a_(this,Ut(o),Ut(f)),S&&(u-=f-(f=S._start))),this._tTime=u,this._time=f,this._act=!!A,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!b&&(ni(this,"onStart"),this._tTime!==u))return this;if(f>=o&&i>=0)for(h=this._first;h;){if(g=h._next,(h._act||f>=h._start)&&h._ts&&S!==h){if(h.parent!==this)return this.render(i,s,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,a),f!==this._time||!this._ts&&!_){S=0,g&&(u+=this._zTime=-yt);break}}h=g}else{h=this._last;for(var w=i<0?i:f;h;){if(g=h._prev,(h._act||w<=h._end)&&h._ts&&S!==h){if(h.parent!==this)return this.render(i,s,a);if(h.render(h._ts>0?(w-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(w-h._start)*h._ts,s,a||_n&&Uf(h)),f!==this._time||!this._ts&&!_){S=0,g&&(u+=this._zTime=w?-yt:yt);break}}h=g}}if(S&&!s&&(this.pause(),S.render(f>=o?0:-yt)._zTime=f>=o?1:-1,this._ts))return this._start=x,hc(this),this.render(i,s,a);this._onUpdate&&!s&&ni(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(x===this._start||Math.abs(A)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Br(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(ni(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(mr(s)||(s=fi(this,s,i)),!(i instanceof ho)){if(An(i))return i.forEach(function(o){return a.add(o,s)}),this;if(dn(i))return this.addLabel(i,s);if(Vt(i))i=jt.delayedCall(0,i);else return this}return this!==i?Bi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-_i);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof jt?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return dn(i)?this.removeLabel(i):Vt(i)?this.killTweensOf(i):(i.parent===this&&fc(this,i),i===this._recent&&(this._recent=this._last),hs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ut(ti.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=fi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=jt.delayedCall(0,s||co,a);return o.data="isPause",this._hasPause=1,Bi(this,o,fi(this,i))},t.removePause=function(i){var s=this._first;for(i=fi(this,i);s;)s._start===i&&s.data==="isPause"&&Br(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Cr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=gi(i),l=this._first,c=mr(s),u;l;)l instanceof jt?j0(l._targets,o)&&(c?(!Cr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=fi(a,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,g=jt.to(a,oi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||yt,onStart:function(){if(a.pause(),!h){var m=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==m&&pa(g,m,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,d||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,oi({startAt:{time:fi(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Rh(this,fi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Rh(this,fi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+yt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Ut(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return hs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),hs(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=_i,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Bi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Ut(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;pa(a,a===Ft&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Ft._ts&&(Pp(Ft,Wl(i,Ft)),Rp=ti.frame),ti.frame>=Th){Th+=si.autoSleep||120;var s=Ft._first;if((!s||!s._ts)&&si.autoSleep&&ti._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ti.sleep()}}},e})(ho);oi(kn.prototype,{_lock:0,_hasPause:0,_forcing:0});var E_=function(e,t,n,i,s,a,o){var l=new Vn(this._pt,e,t,0,1,tm,null,s),c=0,u=0,d,f,h,g,v,m,_,S;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=uo(i)),a&&(S=[n,i],a(S,e,t),n=S[0],i=S[1]),f=n.match(Sc)||[];d=Sc.exec(i);)g=d[0],v=i.substring(c,d.index),h?h=(h+1)%5:v.substr(-5)==="rgba("&&(h=1),g!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:v||u===1?v:",",s:m,c:g.charAt(1)==="="?ia(m,g)-m:parseFloat(g)-m,m:h&&h<4?Math.round:0},c=Sc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Tp.test(i)||_)&&(l.e=0),this._pt=l,l},Ff=function(e,t,n,i,s,a,o,l,c,u){Vt(i)&&(i=i(s||0,e,a));var d=e[t],f=n!=="get"?n:Vt(d)?c?e[t.indexOf("set")||!Vt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=Vt(d)?c?R_:jp:Bf,g;if(dn(i)&&(~i.indexOf("random(")&&(i=uo(i)),i.charAt(1)==="="&&(g=ia(f,i)+(Tn(f)||0),(g||g===0)&&(i=g))),!u||f!==i||xu)return!isNaN(f*i)&&i!==""?(g=new Vn(this._pt,e,t,+f||0,i-(f||0),typeof d=="boolean"?P_:em,0,h),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!d&&!(t in e)&&Lf(t,i),E_.call(this,e,t,f,i,h,l||si.stringFilter,c))},T_=function(e,t,n,i,s){if(Vt(e)&&(e=Qa(e,s,t,n,i)),!Xi(e)||e.style&&e.nodeType||An(e)||yp(e))return dn(e)?Qa(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=Qa(e[o],s,t,n,i);return a},Zp=function(e,t,n,i,s,a){var o,l,c,u;if(jn[e]&&(o=new jn[e]).init(s,o.rawVars?t[e]:T_(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Vn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==ea))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Cr,xu,Of=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,g=e._dur,v=e._startAt,m=e._targets,_=e.parent,S=_&&_.data==="nested"?_.vars.targets:m,A=e._overwrite==="auto"&&!Af,x=e.timeline,b=i.easeReverse||d,M,p,y,P,w,I,D,N,k,B,W,U,Y;if(x&&(!f||!s)&&(s="none"),e._ease=ds(s,oo.ease),e._rEase=b&&(ds(b)||e._ease),e._from=!x&&!!i.runBackwards,e._from&&(e.ratio=1),!x||f&&!i.stagger){if(N=m[0]?fs(m[0]).harness:0,U=N&&i[N.prop],M=Vl(i,Df),v&&(v._zTime<0&&v.progress(1),t<0&&u&&o&&!h?v.render(-1,!0):v.revert(u&&g?yl:Z0),v._lazy=0),a){if(Br(e._startAt=jt.set(m,oi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!v&&Hn(l),startAt:null,delay:0,onUpdate:c&&function(){return ni(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(_n||!o&&!h)&&e._startAt.revert(yl),o&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!v){if(t&&(o=!1),y=oi({overwrite:!1,data:"isFromStart",lazy:o&&!v&&Hn(l),immediateRender:o,stagger:0,parent:_},M),U&&(y[N.prop]=U),Br(e._startAt=jt.set(m,y)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(_n?e._startAt.revert(yl):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,yt,yt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Hn(l)||l&&!g,p=0;p<m.length;p++){if(w=m[p],D=w._gsap||If(m)[p]._gsap,e._ptLookup[p]=B={},pu[D.id]&&Ir.length&&Gl(),W=S===m?p:S.indexOf(w),N&&(k=new N).init(w,U||M,e,W,S)!==!1&&(e._pt=P=new Vn(e._pt,w,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(z){B[z]=P}),k.priority&&(I=1)),!N||U)for(y in M)jn[y]&&(k=Zp(y,M,e,W,w,S))?k.priority&&(I=1):B[y]=P=Ff.call(e,w,y,"get",M[y],W,S,0,i.stringFilter);e._op&&e._op[p]&&e.kill(w,e._op[p]),A&&e._pt&&(Cr=e,Ft.killTweensOf(w,B,e.globalTime(t)),Y=!e.parent,Cr=0),e._pt&&l&&(pu[D.id]=1)}I&&nm(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Y,f&&t<=0&&x.render(_i,!0,!0)},b_=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return xu=1,e.vars[t]="+=0",Of(e,o),xu=0,l?lo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=Yt(n)+Tn(d.e)),d.b&&(d.b=u.s+Tn(d.b))},w_=function(e,t){var n=e[0]?fs(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=ha({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},A_=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(An(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Qa=function(e,t,n,i,s){return Vt(e)?e.call(t,n,i,s):dn(e)&&~e.indexOf("random(")?uo(e):e},Yl=Nf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Jp={};Gn(Yl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Jp[r]=1});Yl=Yl.split(",");var jt=(function(r){Sp(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:$a(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,g=l.keyframes,v=l.defaults,m=l.scrollTrigger,_=i.parent||Ft,S=(An(n)||yp(n)?mr(n[0]):"length"in i)?[n]:gi(n),A,x,b,M,p,y,P,w;if(o._targets=S.length?If(S):lo("GSAP target "+n+" not found. https://gsap.com",!si.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,g||f||Do(c)||Do(u)){i=o.vars;var I=i.easeReverse||i.yoyoEase;if(A=o.timeline=new kn({data:"nested",defaults:v||{},targets:_&&_.data==="nested"?_.vars.targets:S}),A.kill(),A.parent=A._dp=er(o),A._start=0,f||Do(c)||Do(u)){if(M=S.length,P=f&&kp(f),Xi(f))for(p in f)~Yl.indexOf(p)&&(w||(w={}),w[p]=f[p]);for(x=0;x<M;x++)b=Vl(i,Jp),b.stagger=0,I&&(b.easeReverse=I),w&&ha(b,w),y=S[x],b.duration=+Qa(c,er(o),x,y,S),b.delay=(+Qa(u,er(o),x,y,S)||0)-o._delay,!f&&M===1&&b.delay&&(o._delay=u=b.delay,o._start+=u,b.delay=0),A.to(y,b,P?P(x,y,S):0),A._ease=ot.none;A.duration()?c=u=0:o.timeline=0}else if(g){$a(oi(A.vars.defaults,{ease:"none"})),A._ease=ds(g.ease||i.ease||"none");var D=0,N,k,B;if(An(g))g.forEach(function(W){return A.to(S,W,">")}),A.duration();else{b={};for(p in g)p==="ease"||p==="easeEach"||A_(p,g[p],b,g.easeEach);for(p in b)for(N=b[p].sort(function(W,U){return W.t-U.t}),D=0,x=0;x<N.length;x++)k=N[x],B={ease:k.e,duration:(k.t-(x?N[x-1].t:0))/100*c},B[p]=k.v,A.to(S,B,D),D+=B.duration;A.duration()<c&&A.to({},{duration:c-A.duration()})}}c||o.duration(c=A.duration())}else o.timeline=0;return h===!0&&!Af&&(Cr=er(o),Ft.killTweensOf(S),Cr=0),Bi(_,er(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!g&&o._start===Ut(_._time)&&Hn(d)&&i_(er(o))&&_.data!=="nested")&&(o._tTime=-yt,o.render(Math.max(0,-u)||0)),m&&Up(er(o),m),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-yt&&!u?l:i<yt?0:i,f,h,g,v,m,_,S,A;if(!c)s_(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,A=this.timeline,this._repeat){if(v=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(v*100+i,s,a);if(f=Ut(d%v),d===l?(g=this._repeat,f=c):(m=Ut(d/v),g=~~m,g&&g===m?(f=c,g--):f>c&&(f=c)),_=this._yoyo&&g&1,_&&(f=c-f),m=da(this._tTime,v),f===o&&!a&&this._initted&&g===m)return this._tTime=d,this;g!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==v&&this._initted&&(this._lock=a=1,this.render(Ut(v*g),!0).invalidate()._lock=0)}if(!this._initted){if(Fp(this,u?i:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var x=f<o;if(x!==this._inv){var b=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(x?-1:1)/b:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=S=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=S=this._ease(f/c);if(this._from&&(this.ratio=S=1-S),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!m&&(ni(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(S,h.d),h=h._next;A&&A.render(i<0?i:A._dur*A._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&mu(this,i,s,a),ni(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&ni(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&mu(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Br(this,1),!s&&!(u&&!o)&&(d||o||_)&&(ni(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){fo||ti.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Of(this,c),u=this._ease(c/this._dur),b_(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(dc(this,0),this.parent||Np(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ba(this):this.scrollTrigger&&this.scrollTrigger.kill(!!_n),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Cr&&Cr.vars.overwrite!==!0)._first||Ba(this),this.parent&&a!==this.timeline.totalDuration()&&pa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?gi(i):o,c=this._ptLookup,u=this._pt,d,f,h,g,v,m,_;if((!s||s==="all")&&t_(o,l))return s==="all"&&(this._pt=0),Ba(this);for(d=this._op=this._op||[],s!=="all"&&(dn(s)&&(v={},Gn(s,function(S){return v[S]=1}),s=v),s=w_(o,s)),_=o.length;_--;)if(~l.indexOf(o[_])){f=c[_],s==="all"?(d[_]=s,g=f,h={}):(h=d[_]=d[_]||{},g=s);for(v in g)m=f&&f[v],m&&((!("kill"in m.d)||m.d.kill(v)===!0)&&fc(this,m,"_pt"),delete f[v]),h!=="all"&&(h[v]=1)}return this._initted&&!this._pt&&u&&Ba(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Ka(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return Ka(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Ft.killTweensOf(i,s,a)},e})(ho);oi(jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Gn("staggerTo,staggerFrom,staggerFromTo",function(r){jt[r]=function(){var e=new kn,t=_u.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Bf=function(e,t,n){return e[t]=n},jp=function(e,t,n){return e[t](n)},R_=function(e,t,n,i){return e[t](i.fp,n)},C_=function(e,t,n){return e.setAttribute(t,n)},kf=function(e,t){return Vt(e[t])?jp:Rf(e[t])&&e.setAttribute?C_:Bf},em=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},P_=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},tm=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},zf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},L_=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},D_=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?fc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},N_=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},nm=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Vn=(function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||em,this.d=l||this,this.set=c||Bf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=N_,this.m=n,this.mt=s,this.tween=i},r})();Gn(Nf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Df[r]=1});ai.TweenMax=ai.TweenLite=jt;ai.TimelineLite=ai.TimelineMax=kn;Ft=new kn({sortChildren:!1,defaults:oo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});si.stringFilter=$p;var ps=[],Tl={},I_=[],Ph=0,U_=0,bc=function(e){return(Tl[e]||I_).map(function(t){return t()})},po=function(){var e=Date.now(),t=[];e-Ph>2&&(bc("matchMediaInit"),ps.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Ii.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),bc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ph=e,bc("matchMedia"))},im=(function(){function r(t,n){this.selector=n&&gu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=U_++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Vt(n)&&(s=i,i=n,n=Vt);var a=this,o=function(){var c=It,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=gu(s)),It=a,d=i.apply(a,arguments),Vt(d)&&a._r.push(d),It=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Vt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=It;It=null,n(this),It=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof jt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof kn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof jt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=ps.length;a--;)ps[a].id===this.id&&ps.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(po):o.removeEventListener("change",po)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),F_=(function(){function r(t){this.contexts=[],this.scope=t,It&&It.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Xi(n)||(n={matches:n});var a=new im(0,s||this.scope),o=a.conditions={},l,c,u;It&&!a.selector&&(a.selector=It.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Ii.matchMedia(n[c]),l&&(ps.indexOf(a)<0&&ps.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(po):l.addEventListener("change",po),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),ql={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Xp(i)})},timeline:function(e){return new kn(e)},getTweensOf:function(e,t){return Ft.getTweensOf(e,t)},getProperty:function(e,t,n,i){dn(e)&&(e=gi(e)[0]);var s=fs(e||{}).get,a=n?Dp:Lp;return n==="native"&&(n=""),e&&(t?a((jn[t]&&jn[t].get||s)(e,t,n,i)):function(o,l,c){return a((jn[o]&&jn[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=gi(e),e.length>1){var i=e.map(function(u){return Yn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var a=jn[t],o=fs(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;ea._pt=0,d.init(e,n?u+n:u,ea,0,[e]),d.render(1,d),ea._pt&&zf(1,ea)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=Yn.to(e,oi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Ft.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ds(e.ease,oo.ease)),bh(oo,e||{})},config:function(e){return bh(si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!jn[o]&&!ai[o]&&lo(t+" effect requires "+o+" plugin.")}),Mc[t]=function(o,l,c){return n(gi(o),oi(l||{},s),c)},a&&(kn.prototype[t]=function(o,l,c){return this.add(Mc[t](o,Xi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ot[e]=ds(t)},parseEase:function(e,t){return arguments.length?ds(e,t):ot},getById:function(e){return Ft.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new kn(e),i,s;for(n.smoothChildTiming=Hn(e.smoothChildTiming),Ft.remove(n),n._dp=0,n._time=n._tTime=Ft._time,i=Ft._first;i;)s=i._next,(t||!(!i._dur&&i instanceof jt&&i.vars.onComplete===i._targets[0]))&&Bi(n,i,i._start-i._delay),i=s;return Bi(Ft,n,0),n},context:function(e,t){return e?new im(e,t):It},matchMedia:function(e){return new F_(e)},matchMediaRefresh:function(){return ps.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||po()},addEventListener:function(e,t){var n=Tl[e]||(Tl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Tl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:d_,wrapYoyo:p_,distribute:kp,random:Hp,snap:zp,normalize:h_,getUnit:Tn,clamp:l_,splitColor:Yp,toArray:gi,selector:gu,mapRange:Vp,pipe:u_,unitize:f_,interpolate:m_,shuffle:Bp},install:wp,effects:Mc,ticker:ti,updateRoot:kn.updateRoot,plugins:jn,globalTimeline:Ft,core:{PropTween:Vn,globals:Ap,Tween:jt,Timeline:kn,Animation:ho,getCache:fs,_removeLinkedListItem:fc,reverting:function(){return _n},context:function(e){return e&&It&&(It.data.push(e),e._ctx=It),It},suppressOverwrites:function(e){return Af=e}}};Gn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return ql[r]=jt[r]});ti.add(kn.updateRoot);ea=ql.to({},{duration:0});var O_=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},B_=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=O_(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},wc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(dn(s)&&(l={},Gn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}B_(o,s)}}}},Yn=ql.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)_n?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},wc("roundProps",vu),wc("modifiers"),wc("snap",zp))||ql;jt.version=kn.version=Yn.version="3.15.1";bp=1;Cf()&&ma();ot.Power0;ot.Power1;ot.Power2;ot.Power3;ot.Power4;ot.Linear;ot.Quad;ot.Cubic;ot.Quart;ot.Quint;ot.Strong;ot.Elastic;ot.Back;ot.SteppedEase;ot.Bounce;ot.Sine;ot.Expo;ot.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Lh,Pr,ra,Hf,os,Dh,Gf,k_=function(){return typeof window<"u"},_r={},rs=180/Math.PI,sa=Math.PI/180,Ns=Math.atan2,Nh=1e8,Vf=/([A-Z])/g,z_=/(left|right|width|margin|padding|x)/i,H_=/[\s,\(]\S/,ki={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Su=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},G_=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},V_=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},W_=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},X_=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},rm=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},sm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Y_=function(e,t,n){return e.style[t]=n},q_=function(e,t,n){return e.style.setProperty(t,n)},$_=function(e,t,n){return e._gsap[t]=n},K_=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Q_=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},Z_=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Ot="transform",Wn=Ot+"Origin",J_=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in _r&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ki[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=tr(i,o)}):this.tfm[e]=a.x?a[e]:tr(i,e),e===Wn&&(this.tfm.zOrigin=a.zOrigin);else return ki.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Ot)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Wn,t,"")),e=Ot}(s||t)&&this.props.push(e,t,s[e])},am=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},j_=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Vf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Gf(),(!s||!s.isStart)&&!n[Ot]&&(am(n),i.zOrigin&&n[Wn]&&(n[Wn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},om=function(e,t){var n={target:e,props:[],revert:j_,save:J_};return e._gsap||Yn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},lm,Mu=function(e,t){var n=Pr.createElementNS?Pr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Pr.createElement(e);return n&&n.style?n:Pr.createElement(e)},ii=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Vf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,_a(t)||t,1)||""},Ih="O,Moz,ms,Ms,Webkit".split(","),_a=function(e,t,n){var i=t||os,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Ih[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Ih[a]:"")+e},yu=function(){k_()&&window.document&&(Lh=window,Pr=Lh.document,ra=Pr.documentElement,os=Mu("div")||{style:{}},Mu("div"),Ot=_a(Ot),Wn=Ot+"Origin",os.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",lm=!!_a("perspective"),Gf=Yn.core.reverting,Hf=1)},Uh=function(e){var t=e.ownerSVGElement,n=Mu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),ra.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),ra.removeChild(n),s},Fh=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},cm=function(e){var t,n;try{t=e.getBBox()}catch{t=Uh(e),n=1}return t&&(t.width||t.height)||n||(t=Uh(e)),t&&!t.width&&!t.x&&!t.y?{x:+Fh(e,["x","cx","x1"])||0,y:+Fh(e,["y","cy","y1"])||0,width:0,height:0}:t},um=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&cm(e))},kr=function(e,t){if(t){var n=e.style,i;t in _r&&t!==Wn&&(t=Ot),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Vf,"-$1").toLowerCase())):n.removeAttribute(t)}},Lr=function(e,t,n,i,s,a){var o=new Vn(e._pt,t,n,0,1,a?sm:rm);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},Oh={deg:1,rad:1,turn:1},eg={grid:1,flex:1},zr=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=os.style,l=z_.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",g,v,m,_;if(i===a||!s||Oh[i]||Oh[a])return s;if(a!=="px"&&!f&&(s=r(e,t,n,"px")),_=e.getCTM&&um(e),(h||a==="%")&&(_r[t]||~t.indexOf("adius")))return g=_?e.getBBox()[l?"width":"height"]:e[u],Yt(h?s/g*d:s/100*g);if(o[l?"width":"height"]=d+(f?a:i),v=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(v=(e.ownerSVGElement||{}).parentNode),(!v||v===Pr||!v.appendChild)&&(v=Pr.body),m=v._gsap,m&&h&&m.width&&l&&m.time===ti.time&&!m.uncache)return Yt(s/m.width*d);if(h&&(t==="height"||t==="width")){var S=e.style[t];e.style[t]=d+i,g=e[u],S?e.style[t]=S:kr(e,t)}else(h||a==="%")&&!eg[ii(v,"display")]&&(o.position=ii(e,"position")),v===e&&(o.position="static"),v.appendChild(os),g=os[u],v.removeChild(os),o.position="absolute";return l&&h&&(m=fs(v),m.time=ti.time,m.width=v[u]),Yt(f?g*s/d:g&&s?d/g*s:0)},tr=function(e,t,n,i){var s;return Hf||yu(),t in ki&&t!=="transform"&&(t=ki[t],~t.indexOf(",")&&(t=t.split(",")[0])),_r[t]&&t!=="transform"?(s=_o(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Kl(ii(e,Wn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=$l[t]&&$l[t](e,t,n)||ii(e,t)||Cp(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?zr(e,t,s,n)+n:s},tg=function(e,t,n,i){if(!n||n==="none"){var s=_a(t,e,1),a=s&&ii(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=ii(e,"borderTopColor"))}var o=new Vn(this._pt,e.style,t,0,1,tm),l=0,c=0,u,d,f,h,g,v,m,_,S,A,x,b;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ii(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(v=e.style[t],e.style[t]=i,i=ii(e,t)||i,v?e.style[t]=v:kr(e,t)),u=[n,i],$p(u),n=u[0],i=u[1],f=n.match(js)||[],b=i.match(js)||[],b.length){for(;d=js.exec(i);)m=d[0],S=i.substring(l,d.index),g?g=(g+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(g=1),m!==(v=f[c++]||"")&&(h=parseFloat(v)||0,x=v.substr((h+"").length),m.charAt(1)==="="&&(m=ia(h,m)+x),_=parseFloat(m),A=m.substr((_+"").length),l=js.lastIndex-A.length,A||(A=A||si.units[t]||x,l===i.length&&(i+=A,o.e+=A)),x!==A&&(h=zr(e,t,v,A)||0),o._pt={_next:o._pt,p:S||c===1?S:",",s:h,c:_-h,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?sm:rm;return Tp.test(i)&&(o.e=0),this._pt=o,o},Bh={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ng=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Bh[n]||n,t[1]=Bh[i]||i,t.join(" ")},ig=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],_r[o]&&(l=1,o=o==="transformOrigin"?Wn:Ot),kr(n,o);l&&(kr(n,Ot),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",_o(n,1),a.uncache=1,am(i)))}},$l={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Vn(e._pt,t,n,0,0,ig);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},mo=[1,0,0,1,0,0],fm={},hm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},kh=function(e){var t=ii(e,Ot);return hm(t)?mo:t.substr(7).match(Ep).map(Yt)},Wf=function(e,t){var n=e._gsap||fs(e),i=e.style,s=kh(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?mo:s):(s===mo&&!e.offsetParent&&e!==ra&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,ra.appendChild(e)),s=kh(e),l?i.display=l:kr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):ra.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Eu=function(e,t,n,i,s,a){var o=e._gsap,l=s||Wf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],g=l[1],v=l[2],m=l[3],_=l[4],S=l[5],A=t.split(" "),x=parseFloat(A[0])||0,b=parseFloat(A[1])||0,M,p,y,P;n?l!==mo&&(p=h*m-g*v)&&(y=x*(m/p)+b*(-v/p)+(v*S-m*_)/p,P=x*(-g/p)+b*(h/p)-(h*S-g*_)/p,x=y,b=P):(M=cm(e),x=M.x+(~A[0].indexOf("%")?x/100*M.width:x),b=M.y+(~(A[1]||A[0]).indexOf("%")?b/100*M.height:b)),i||i!==!1&&o.smooth?(_=x-c,S=b-u,o.xOffset=d+(_*h+S*v)-_,o.yOffset=f+(_*g+S*m)-S):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=b,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Wn]="0px 0px",a&&(Lr(a,o,"xOrigin",c,x),Lr(a,o,"yOrigin",u,b),Lr(a,o,"xOffset",d,o.xOffset),Lr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",x+" "+b)},_o=function(e,t){var n=e._gsap||new Qp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=ii(e,Wn)||"0",u,d,f,h,g,v,m,_,S,A,x,b,M,p,y,P,w,I,D,N,k,B,W,U,Y,z,C,ae,ve,ze,$,de;return u=d=f=v=m=_=S=A=x=0,h=g=1,n.svg=!!(e.getCTM&&um(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ot]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ot]!=="none"?l[Ot]:"")),i.scale=i.rotate=i.translate="none"),p=Wf(e,n.svg),n.svg&&(n.uncache?(Y=e.getBBox(),c=n.xOrigin-Y.x+"px "+(n.yOrigin-Y.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),Eu(e,U||c,!!U||n.originIsAbsolute,n.smooth!==!1,p)),b=n.xOrigin||0,M=n.yOrigin||0,p!==mo&&(I=p[0],D=p[1],N=p[2],k=p[3],u=B=p[4],d=W=p[5],p.length===6?(h=Math.sqrt(I*I+D*D),g=Math.sqrt(k*k+N*N),v=I||D?Ns(D,I)*rs:0,S=N||k?Ns(N,k)*rs+v:0,S&&(g*=Math.abs(Math.cos(S*sa))),n.svg&&(u-=b-(b*I+M*N),d-=M-(b*D+M*k))):(de=p[6],ze=p[7],C=p[8],ae=p[9],ve=p[10],$=p[11],u=p[12],d=p[13],f=p[14],y=Ns(de,ve),m=y*rs,y&&(P=Math.cos(-y),w=Math.sin(-y),U=B*P+C*w,Y=W*P+ae*w,z=de*P+ve*w,C=B*-w+C*P,ae=W*-w+ae*P,ve=de*-w+ve*P,$=ze*-w+$*P,B=U,W=Y,de=z),y=Ns(-N,ve),_=y*rs,y&&(P=Math.cos(-y),w=Math.sin(-y),U=I*P-C*w,Y=D*P-ae*w,z=N*P-ve*w,$=k*w+$*P,I=U,D=Y,N=z),y=Ns(D,I),v=y*rs,y&&(P=Math.cos(y),w=Math.sin(y),U=I*P+D*w,Y=B*P+W*w,D=D*P-I*w,W=W*P-B*w,I=U,B=Y),m&&Math.abs(m)+Math.abs(v)>359.9&&(m=v=0,_=180-_),h=Yt(Math.sqrt(I*I+D*D+N*N)),g=Yt(Math.sqrt(W*W+de*de)),y=Ns(B,W),S=Math.abs(y)>2e-4?y*rs:0,x=$?1/($<0?-$:$):0),n.svg&&(U=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!hm(ii(e,Ot)),U&&e.setAttribute("transform",U))),Math.abs(S)>90&&Math.abs(S)<270&&(s?(h*=-1,S+=v<=0?180:-180,v+=v<=0?180:-180):(g*=-1,S+=S<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Yt(h),n.scaleY=Yt(g),n.rotation=Yt(v)+o,n.rotationX=Yt(m)+o,n.rotationY=Yt(_)+o,n.skewX=S+o,n.skewY=A+o,n.transformPerspective=x+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Wn]=Kl(c)),n.xOffset=n.yOffset=0,n.force3D=si.force3D,n.renderTransform=n.svg?sg:lm?dm:rg,n.uncache=0,n},Kl=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ac=function(e,t,n){var i=Tn(t);return Yt(parseFloat(t)+parseFloat(zr(e,"x",n+"px",i)))+i},rg=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,dm(e,t)},Qr="0deg",Ra="0px",Zr=") ",dm=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,g=n.scaleX,v=n.scaleY,m=n.transformPerspective,_=n.force3D,S=n.target,A=n.zOrigin,x="",b=_==="auto"&&e&&e!==1||_===!0;if(A&&(d!==Qr||u!==Qr)){var M=parseFloat(u)*sa,p=Math.sin(M),y=Math.cos(M),P;M=parseFloat(d)*sa,P=Math.cos(M),a=Ac(S,a,p*P*-A),o=Ac(S,o,-Math.sin(M)*-A),l=Ac(S,l,y*P*-A+A)}m!==Ra&&(x+="perspective("+m+Zr),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(b||a!==Ra||o!==Ra||l!==Ra)&&(x+=l!==Ra||b?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Zr),c!==Qr&&(x+="rotate("+c+Zr),u!==Qr&&(x+="rotateY("+u+Zr),d!==Qr&&(x+="rotateX("+d+Zr),(f!==Qr||h!==Qr)&&(x+="skew("+f+", "+h+Zr),(g!==1||v!==1)&&(x+="scale("+g+", "+v+Zr),S.style[Ot]=x||"translate(0, 0)"},sg=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,g=n.xOrigin,v=n.yOrigin,m=n.xOffset,_=n.yOffset,S=n.forceCSS,A=parseFloat(a),x=parseFloat(o),b,M,p,y,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=sa,c*=sa,b=Math.cos(l)*d,M=Math.sin(l)*d,p=Math.sin(l-c)*-f,y=Math.cos(l-c)*f,c&&(u*=sa,P=Math.tan(c-u),P=Math.sqrt(1+P*P),p*=P,y*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),b*=P,M*=P)),b=Yt(b),M=Yt(M),p=Yt(p),y=Yt(y)):(b=d,y=f,M=p=0),(A&&!~(a+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(A=zr(h,"x",a,"px"),x=zr(h,"y",o,"px")),(g||v||m||_)&&(A=Yt(A+g-(g*b+v*p)+m),x=Yt(x+v-(g*M+v*y)+_)),(i||s)&&(P=h.getBBox(),A=Yt(A+i/100*P.width),x=Yt(x+s/100*P.height)),P="matrix("+b+","+M+","+p+","+y+","+A+","+x+")",h.setAttribute("transform",P),S&&(h.style[Ot]=P)},ag=function(e,t,n,i,s){var a=360,o=dn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?rs:1),c=l-i,u=i+c+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Nh)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Nh)%a-~~(c/a)*a)),e._pt=f=new Vn(e._pt,t,n,i,c,G_),f.e=u,f.u="deg",e._props.push(n),f},zh=function(e,t){for(var n in t)e[n]=t[n];return e},og=function(e,t,n){var i=zh({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,f,h,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ot]=t,o=_o(n,1),kr(n,Ot),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ot],a[Ot]=t,o=_o(n,1),a[Ot]=c);for(l in _r)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(h=Tn(c),g=Tn(u),d=h!==g?zr(n,l,c,g):parseFloat(c),f=parseFloat(u),e._pt=new Vn(e._pt,o,l,d,f-d,Su),e._pt.u=g||0,e._props.push(l));zh(o,i)};Gn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});$l[e>1?"border"+r:r]=function(o,l,c,u,d){var f,h;if(arguments.length<4)return f=a.map(function(g){return tr(o,g,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},a.forEach(function(g,v){return h[g]=f[v]=f[v]||f[(v-1)/2|0]}),o.init(l,h,d)}});var pm={name:"css",register:yu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,f,h,g,v,m,_,S,A,x,b,M,p,y,P;Hf||yu(),this.styles=this.styles||om(e),y=this.styles.props,this.tween=n;for(v in t)if(v!=="autoRound"&&(u=t[v],!(jn[v]&&Zp(v,t,n,i,e,s)))){if(h=typeof u,g=$l[v],h==="function"&&(u=u.call(n,i,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=uo(u)),g)g(this,e,v,u,n)&&(p=1);else if(v.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(v)+"").trim(),u+="",Ur.lastIndex=0,Ur.test(c)||(m=Tn(c),_=Tn(u),_?m!==_&&(c=zr(e,v,c,_)+_):m&&(u+=m)),this.add(o,"setProperty",c,u,i,s,0,0,v),a.push(v),y.push(v,0,o[v]);else if(h!=="undefined"){if(l&&v in l?(c=typeof l[v]=="function"?l[v].call(n,i,e,s):l[v],dn(c)&&~c.indexOf("random(")&&(c=uo(c)),Tn(c+"")||c==="auto"||(c+=si.units[v]||Tn(tr(e,v))||""),(c+"").charAt(1)==="="&&(c=tr(e,v))):c=tr(e,v),f=parseFloat(c),S=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),S&&(u=u.substr(2)),d=parseFloat(u),v in ki&&(v==="autoAlpha"&&(f===1&&tr(e,"visibility")==="hidden"&&d&&(f=0),y.push("visibility",0,o.visibility),Lr(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),v!=="scale"&&v!=="transform"&&(v=ki[v],~v.indexOf(",")&&(v=v.split(",")[0]))),A=v in _r,A){if(this.styles.save(v),P=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=ii(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var w=e.style.perspective;e.style.perspective=u,u=ii(e,"perspective"),w?e.style.perspective=w:kr(e,"perspective")}d=parseFloat(u)}if(x||(b=e._gsap,b.renderTransform&&!t.parseTransform||_o(e,t.parseTransform),M=t.smoothOrigin!==!1&&b.smooth,x=this._pt=new Vn(this._pt,o,Ot,0,1,b.renderTransform,b,0,-1),x.dep=1),v==="scale")this._pt=new Vn(this._pt,b,"scaleY",b.scaleY,(S?ia(b.scaleY,S+d):d)-b.scaleY||0,Su),this._pt.u=0,a.push("scaleY",v),v+="X";else if(v==="transformOrigin"){y.push(Wn,0,o[Wn]),u=ng(u),b.svg?Eu(e,u,0,M,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==b.zOrigin&&Lr(this,b,"zOrigin",b.zOrigin,_),Lr(this,o,v,Kl(c),Kl(u)));continue}else if(v==="svgOrigin"){Eu(e,u,1,M,0,this);continue}else if(v in fm){ag(this,b,v,f,S?ia(f,S+u):u);continue}else if(v==="smoothOrigin"){Lr(this,b,"smooth",b.smooth,u);continue}else if(v==="force3D"){b[v]=u;continue}else if(v==="transform"){og(this,u,e);continue}}else v in o||(v=_a(v)||v);if(A||(d||d===0)&&(f||f===0)&&!H_.test(u)&&v in o)m=(c+"").substr((f+"").length),d||(d=0),_=Tn(u)||(v in si.units?si.units[v]:m),m!==_&&(f=zr(e,v,c,_)),this._pt=new Vn(this._pt,A?b:o,v,f,(S?ia(f,S+d):d)-f,!A&&(_==="px"||v==="zIndex")&&t.autoRound!==!1?X_:Su),this._pt.u=_||0,A&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=W_):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=V_);else if(v in o)tg.call(this,e,v,c,S?S+u:u);else if(v in e)this.add(e,v,c||e[v],S?S+u:u,i,s);else if(v!=="parseTransform"){Lf(v,u);continue}A||(v in o?y.push(v,0,o[v]):typeof e[v]=="function"?y.push(v,2,e[v]()):y.push(v,1,c||e[v])),a.push(v)}}p&&nm(this)},render:function(e,t){if(t.tween._time||!Gf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:tr,aliases:ki,getSetter:function(e,t,n){var i=ki[t];return i&&i.indexOf(",")<0&&(t=i),t in _r&&t!==Wn&&(e._gsap.x||tr(e,"x"))?n&&Dh===n?t==="scale"?K_:$_:(Dh=n||{})&&(t==="scale"?Q_:Z_):e.style&&!Rf(e.style[t])?Y_:~t.indexOf("-")?q_:kf(e,t)},core:{_removeProperty:kr,_getMatrix:Wf}};Yn.utils.checkPrefix=_a;Yn.core.getStyleSaver=om;(function(r,e,t,n){var i=Gn(r+","+e+","+t,function(s){_r[s]=1});Gn(e,function(s){si.units[s]="deg",fm[s]=1}),ki[i[13]]=r+","+e,Gn(n,function(s){var a=s.split(":");ki[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){si.units[r]="px"});Yn.registerPlugin(pm);var Nt=Yn.registerPlugin(pm)||Yn;Nt.core.Tween;function lg(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function cg(r,e,t){return e&&lg(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var mn,bl,zn,Dr,Nr,aa,mm,ss,oa,_m,or,bi,gm,vm=function(){return mn||typeof window<"u"&&(mn=window.gsap)&&mn.registerPlugin&&mn},xm=1,ta=[],Je=[],Gi=[],Za=Date.now,Tu=function(e,t){return t},ug=function(){var e=oa.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,Je),i.push.apply(i,Gi),Je=n,Gi=i,Tu=function(a,o){return t[a](o)}},Fr=function(e,t){return~Gi.indexOf(e)&&Gi[Gi.indexOf(e)+1][t]},Ja=function(e){return!!~_m.indexOf(e)},Ln=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Pn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},No="scrollLeft",Io="scrollTop",bu=function(){return or&&or.isPressed||Je.cache++},Ql=function(e,t){var n=function i(s){if(s||s===0){xm&&zn.history.scrollRestoration!=="manual"&&(zn.history.scrollRestoration="manual");var a=or&&or.isPressed;s=i.v=Math.round(s)||(or&&or.iOS?1:0),e(s),i.cacheID=Je.cache,a&&Tu("ss",s)}else(t||Je.cache!==i.cacheID||Tu("ref"))&&(i.cacheID=Je.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Fn={s:No,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ql(function(r){return arguments.length?zn.scrollTo(r,on.sc()):zn.pageXOffset||Dr[No]||Nr[No]||aa[No]||0})},on={s:Io,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Fn,sc:Ql(function(r){return arguments.length?zn.scrollTo(Fn.sc(),r):zn.pageYOffset||Dr[Io]||Nr[Io]||aa[Io]||0})},On=function(e,t){return(t&&t._ctx&&t._ctx.selector||mn.utils.toArray)(e)[0]||(typeof e=="string"&&mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},fg=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Hr=function(e,t){var n=t.s,i=t.sc;Ja(e)&&(e=Dr.scrollingElement||Nr);var s=Je.indexOf(e),a=i===on.sc?1:2;!~s&&(s=Je.push(e)-1),Je[s+a]||Ln(e,"scroll",bu);var o=Je[s+a],l=o||(Je[s+a]=Ql(Fr(e,n),!0)||(Ja(e)?i:Ql(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=mn.getProperty(e,"scrollBehavior")==="smooth"),l},wu=function(e,t,n){var i=e,s=e,a=Za(),o=a,l=t||50,c=Math.max(500,l*3),u=function(g,v){var m=Za();v||m-a>l?(s=i,i=g,o=a,a=m):n?i+=g:i=s+(g-s)/(m-o)*(a-o)},d=function(){s=i=n?0:i,o=a=0},f=function(g){var v=o,m=s,_=Za();return(g||g===0)&&g!==i&&u(g),a===o||_-o>c?0:(i+(n?m:-m))/((n?_:a)-v)*1e3};return{update:u,reset:d,getVelocity:f}},Ca=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Hh=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Sm=function(){oa=mn.core.globals().ScrollTrigger,oa&&oa.core&&ug()},Mm=function(e){return mn=e||vm(),!bl&&mn&&typeof document<"u"&&document.body&&(zn=window,Dr=document,Nr=Dr.documentElement,aa=Dr.body,_m=[zn,Dr,Nr,aa],mn.utils.clamp,gm=mn.core.context||function(){},ss="onpointerenter"in aa?"pointer":"mouse",mm=qt.isTouch=zn.matchMedia&&zn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in zn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,bi=qt.eventTypes=("ontouchstart"in Nr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Nr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return xm=0},500),bl=1),oa||Sm(),bl};Fn.op=on;Je.cache=0;var qt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){bl||Mm(mn)||console.warn("Please gsap.registerPlugin(Observer)"),oa||Sm();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,g=n.wheelSpeed,v=n.event,m=n.onDragStart,_=n.onDragEnd,S=n.onDrag,A=n.onPress,x=n.onRelease,b=n.onRight,M=n.onLeft,p=n.onUp,y=n.onDown,P=n.onChangeX,w=n.onChangeY,I=n.onChange,D=n.onToggleX,N=n.onToggleY,k=n.onHover,B=n.onHoverEnd,W=n.onMove,U=n.ignoreCheck,Y=n.isNormalizer,z=n.onGestureStart,C=n.onGestureEnd,ae=n.onWheel,ve=n.onEnable,ze=n.onDisable,$=n.onClick,de=n.scrollSpeed,Me=n.capture,Te=n.allowClicks,pe=n.lockAxis,De=n.onLockAxis;this.target=o=On(o)||Nr,this.vars=n,h&&(h=mn.utils.toArray(h)),i=i||1e-9,s=s||0,g=g||1,de=de||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(zn.getComputedStyle(aa).lineHeight)||22);var vt,Ae,Xe,Ue,Fe,ut,nt,K=this,je=0,Wt=0,At=n.passive||!u&&n.passive!==!1,it=Hr(o,Fn),Bt=Hr(o,on),Xt=it(),O=Bt(),ht=~a.indexOf("touch")&&!~a.indexOf("pointer")&&bi[0]==="pointerdown",lt=Ja(o),Ve=o.ownerDocument||Dr,fe=[0,0,0],ft=[0,0,0],Ie=0,ke=function(){return Ie=Za()},R=function(ce,j){return(K.event=ce)&&h&&fg(ce.target,h)||j&&ht&&ce.pointerType!=="touch"||U&&U(ce,j)},E=function(){K._vx.reset(),K._vy.reset(),Ae.pause(),d&&d(K)},H=function(){var ce=K.deltaX=Hh(fe),j=K.deltaY=Hh(ft),ie=Math.abs(ce)>=i,oe=Math.abs(j)>=i;I&&(ie||oe)&&I(K,ce,j,fe,ft),ie&&(b&&K.deltaX>0&&b(K),M&&K.deltaX<0&&M(K),P&&P(K),D&&K.deltaX<0!=je<0&&D(K),je=K.deltaX,fe[0]=fe[1]=fe[2]=0),oe&&(y&&K.deltaY>0&&y(K),p&&K.deltaY<0&&p(K),w&&w(K),N&&K.deltaY<0!=Wt<0&&N(K),Wt=K.deltaY,ft[0]=ft[1]=ft[2]=0),(Ue||Xe)&&(W&&W(K),Xe&&(m&&Xe===1&&m(K),S&&S(K),Xe=0),Ue=!1),ut&&!(ut=!1)&&De&&De(K),Fe&&(ae(K),Fe=!1),vt=0},re=function(ce,j,ie){fe[ie]+=ce,ft[ie]+=j,K._vx.update(ce),K._vy.update(j),c?vt||(vt=requestAnimationFrame(H)):H()},te=function(ce,j){pe&&!nt&&(K.axis=nt=Math.abs(ce)>Math.abs(j)?"x":"y",ut=!0),nt!=="y"&&(fe[2]+=ce,K._vx.update(ce,!0)),nt!=="x"&&(ft[2]+=j,K._vy.update(j,!0)),c?vt||(vt=requestAnimationFrame(H)):H()},he=function(ce){if(!R(ce,1)){ce=Ca(ce,u);var j=ce.clientX,ie=ce.clientY,oe=j-K.x,ee=ie-K.y,ge=K.isDragging;K.x=j,K.y=ie,(ge||(oe||ee)&&(Math.abs(K.startX-j)>=s||Math.abs(K.startY-ie)>=s))&&(Xe||(Xe=ge?2:1),ge||(K.isDragging=!0),te(oe,ee))}},me=K.onPress=function(ne){R(ne,1)||ne&&ne.button||(K.axis=nt=null,Ae.pause(),K.isPressed=!0,ne=Ca(ne),je=Wt=0,K.startX=K.x=ne.clientX,K.startY=K.y=ne.clientY,K._vx.reset(),K._vy.reset(),Ln(Y?o:Ve,bi[1],he,At,!0),K.deltaX=K.deltaY=0,A&&A(K))},V=K.onRelease=function(ne){if(!R(ne,1)){Pn(Y?o:Ve,bi[1],he,!0);var ce=!isNaN(K.y-K.startY),j=K.isDragging,ie=j&&(Math.abs(K.x-K.startX)>3||Math.abs(K.y-K.startY)>3),oe=Ca(ne);!ie&&ce&&(K._vx.reset(),K._vy.reset(),u&&Te&&mn.delayedCall(.08,function(){if(Za()-Ie>300&&!ne.defaultPrevented){if(ne.target.click)ne.target.click();else if(Ve.createEvent){var ee=Ve.createEvent("MouseEvents");ee.initMouseEvent("click",!0,!0,zn,1,oe.screenX,oe.screenY,oe.clientX,oe.clientY,!1,!1,!1,!1,0,null),ne.target.dispatchEvent(ee)}}})),K.isDragging=K.isGesturing=K.isPressed=!1,d&&j&&!Y&&Ae.restart(!0),Xe&&H(),_&&j&&_(K),x&&x(K,ie)}},J=function(ce){return ce.touches&&ce.touches.length>1&&(K.isGesturing=!0)&&z(ce,K.isDragging)},ue=function(){return(K.isGesturing=!1)||C(K)},ye=function(ce){if(!R(ce)){var j=it(),ie=Bt();re((j-Xt)*de,(ie-O)*de,1),Xt=j,O=ie,d&&Ae.restart(!0)}},L=function(ce){if(!R(ce)){ce=Ca(ce,u),ae&&(Fe=!0);var j=(ce.deltaMode===1?l:ce.deltaMode===2?zn.innerHeight:1)*g;re(ce.deltaX*j,ce.deltaY*j,0),d&&!Y&&Ae.restart(!0)}},Z=function(ce){if(!R(ce)){var j=ce.clientX,ie=ce.clientY,oe=j-K.x,ee=ie-K.y;K.x=j,K.y=ie,Ue=!0,d&&Ae.restart(!0),(oe||ee)&&te(oe,ee)}},se=function(ce){K.event=ce,k(K)},le=function(ce){K.event=ce,B(K)},_e=function(ce){return R(ce)||Ca(ce,u)&&$(K)};Ae=K._dc=mn.delayedCall(f||.25,E).pause(),K.deltaX=K.deltaY=0,K._vx=wu(0,50,!0),K._vy=wu(0,50,!0),K.scrollX=it,K.scrollY=Bt,K.isDragging=K.isGesturing=K.isPressed=!1,gm(this),K.enable=function(ne){return K.isEnabled||(Ln(lt?Ve:o,"scroll",bu),a.indexOf("scroll")>=0&&Ln(lt?Ve:o,"scroll",ye,At,Me),a.indexOf("wheel")>=0&&Ln(o,"wheel",L,At,Me),(a.indexOf("touch")>=0&&mm||a.indexOf("pointer")>=0)&&(Ln(o,bi[0],me,At,Me),Ln(Ve,bi[2],V),Ln(Ve,bi[3],V),Te&&Ln(o,"click",ke,!0,!0),$&&Ln(o,"click",_e),z&&Ln(Ve,"gesturestart",J),C&&Ln(Ve,"gestureend",ue),k&&Ln(o,ss+"enter",se),B&&Ln(o,ss+"leave",le),W&&Ln(o,ss+"move",Z)),K.isEnabled=!0,K.isDragging=K.isGesturing=K.isPressed=Ue=Xe=!1,K._vx.reset(),K._vy.reset(),Xt=it(),O=Bt(),ne&&ne.type&&me(ne),ve&&ve(K)),K},K.disable=function(){K.isEnabled&&(ta.filter(function(ne){return ne!==K&&Ja(ne.target)}).length||Pn(lt?Ve:o,"scroll",bu),K.isPressed&&(K._vx.reset(),K._vy.reset(),Pn(Y?o:Ve,bi[1],he,!0)),Pn(lt?Ve:o,"scroll",ye,Me),Pn(o,"wheel",L,Me),Pn(o,bi[0],me,Me),Pn(Ve,bi[2],V),Pn(Ve,bi[3],V),Pn(o,"click",ke,!0),Pn(o,"click",_e),Pn(Ve,"gesturestart",J),Pn(Ve,"gestureend",ue),Pn(o,ss+"enter",se),Pn(o,ss+"leave",le),Pn(o,ss+"move",Z),K.isEnabled=K.isPressed=K.isDragging=!1,ze&&ze(K))},K.kill=K.revert=function(){K.disable();var ne=ta.indexOf(K);ne>=0&&ta.splice(ne,1),or===K&&(or=0)},ta.push(K),Y&&Ja(o)&&(or=K),K.enable(v)},cg(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();qt.version="3.15.1";qt.create=function(r){return new qt(r)};qt.register=Mm;qt.getAll=function(){return ta.slice()};qt.getById=function(r){return ta.filter(function(e){return e.vars.id===r})[0]};vm()&&mn.registerPlugin(qt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Re,Qs,Ze,xt,ei,gt,Xf,Zl,go,ja,za,Uo,yn,pc,Au,In,Gh,Vh,Zs,ym,Rc,Em,Nn,Ru,Tm,bm,wr,Cu,Yf,la,qf,Or,Pu,Cc,Fo=1,En=Date.now,Pc=En(),vi=0,Ha=0,Wh=function(e,t,n){var i=Jn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Xh=function(e,t){return t&&(!Jn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},hg=function r(){return Ha&&requestAnimationFrame(r)},Yh=function(){return pc=1},qh=function(){return pc=0},Ui=function(e){return e},Ga=function(e){return Math.round(e*1e5)/1e5||0},wm=function(){return typeof window<"u"},Am=function(){return Re||wm()&&(Re=window.gsap)&&Re.registerPlugin&&Re},xs=function(e){return!!~Xf.indexOf(e)},Rm=function(e){return(e==="Height"?qf:Ze["inner"+e])||ei["client"+e]||gt["client"+e]},Cm=function(e){return Fr(e,"getBoundingClientRect")||(xs(e)?function(){return Pl.width=Ze.innerWidth,Pl.height=qf,Pl}:function(){return nr(e)})},dg=function(e,t,n){var i=n.d,s=n.d2,a=n.a;return(a=Fr(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?Rm(s):e["client"+s])||0}},pg=function(e,t){return!t||~Gi.indexOf(e)?Cm(e):function(){return Pl}},zi=function(e,t){var n=t.s,i=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=Fr(e,n))?a()-Cm(e)()[s]:xs(e)?(ei[n]||gt[n])-Rm(i):e[n]-e["offset"+i])},Oo=function(e,t){for(var n=0;n<Zs.length;n+=3)(!t||~t.indexOf(Zs[n+1]))&&e(Zs[n],Zs[n+1],Zs[n+2])},Jn=function(e){return typeof e=="string"},bn=function(e){return typeof e=="function"},Va=function(e){return typeof e=="number"},as=function(e){return typeof e=="object"},Pa=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Is=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Us=Math.abs,Pm="left",Lm="top",$f="right",Kf="bottom",ms="width",_s="height",eo="Right",to="Left",no="Top",io="Bottom",Jt="padding",di="margin",ga="Width",Qf="Height",an="px",pi=function(e){return Ze.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},mg=function(e){var t=pi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},$h=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},nr=function(e,t){var n=t&&pi(e)[Au]!=="matrix(1, 0, 0, 1, 0, 0)"&&Re.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Jl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Dm=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},_g=function(e){return function(t){return Re.utils.snap(Dm(e),t)}},Zf=function(e){var t=Re.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return t(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=t(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:t(s<0?i-e:i+e)}},gg=function(e){return function(t,n){return Zf(Dm(e))(t,n.direction)}},Bo=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},hn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},fn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},ko=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Kh={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},zo={toggleActions:"play",anticipatePin:0},jl={top:0,left:0,center:.5,bottom:1,right:1},wl=function(e,t){if(Jn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in jl?jl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Ho=function(e,t,n,i,s,a,o,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,g=xt.createElement("div"),v=xs(n)||Fr(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=v?gt:n.tagName==="IFRAME"?n.contentDocument.body:n,S=e.indexOf("start")!==-1,A=S?c:u,x="border-color:"+A+";font-size:"+d+";color:"+A+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&v?"fixed;":"absolute;"),(m||l||!v)&&(x+=(i===on?$f:Kf)+":"+(a+parseFloat(f))+"px;"),o&&(x+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),g._isStart=S,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=x,g.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(g,_.children[0]):_.appendChild(g),g._offset=g["offset"+i.op.d2],Al(g,0,i,S),g},Al=function(e,t,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+ga]=1,s["border"+o+ga]=0,s[n.p]=t+"px",Re.set(e,s)},Qe=[],Lu={},vo,Qh=function(){return En()-vi>34&&(vo||(vo=requestAnimationFrame(fr)))},Fs=function(){(!Nn||!Nn.isPressed||Nn.startX>gt.clientWidth)&&(Je.cache++,Nn?vo||(vo=requestAnimationFrame(fr)):fr(),vi||Ms("scrollStart"),vi=En())},Lc=function(){bm=Ze.innerWidth,Tm=Ze.innerHeight},Wa=function(e){Je.cache++,(e===!0||!yn&&!Em&&!xt.fullscreenElement&&!xt.webkitFullscreenElement&&(!Ru||bm!==Ze.innerWidth||Math.abs(Ze.innerHeight-Tm)>Ze.innerHeight*.25))&&Zl.restart(!0)},Ss={},vg=[],Nm=function r(){return fn($e,"scrollEnd",r)||ls(!0)},Ms=function(e){return Ss[e]&&Ss[e].map(function(t){return t()})||vg},Zn=[],Im=function(e){for(var t=0;t<Zn.length;t+=5)(!e||Zn[t+4]&&Zn[t+4].query===e)&&(Zn[t].style.cssText=Zn[t+1],Zn[t].getBBox&&Zn[t].setAttribute("transform",Zn[t+2]||""),Zn[t+3].uncache=1)},Um=function(){Je.cache++,Je.forEach(function(e){return bn(e)&&(e.rec=e())})},Jf=function(e,t){var n;for(In=0;In<Qe.length;In++)n=Qe[In],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Or=!0,t&&Im(t),t||Ms("revert")},Fm=function(e,t){Je.cache++,(t||!Un)&&Je.forEach(function(n){return bn(n)&&n.cacheID++&&(n.rec=0)}),Jn(e)&&(Yf=e,Ze.history.scrollRestoration!==e&&(Ze.history.scrollRestoration=e))},Un,gs=0,Zh,xg=function(){if(Zh!==gs){var e=Zh=gs;requestAnimationFrame(function(){return e===gs&&ls(!0)})}},Om=function(){gt.appendChild(la),qf=!Nn&&la.offsetHeight||Ze.innerHeight,gt.removeChild(la)},Jh=function(e){return go(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},ls=function(e,t){if(ei=xt.documentElement,gt=xt.body,Xf=[Ze,xt,ei,gt],vi&&!e&&!Or){hn($e,"scrollEnd",Nm);return}Om(),Un=$e.isRefreshing=!0,Or||Um();var n=Ms("refreshInit");ym&&$e.sort(),t||Jf(),Je.forEach(function(i){bn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),Qe.slice(0).forEach(function(i){return i.refresh()}),Or=!1,Qe.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),Pu=1,Jh(!0),Qe.forEach(function(i){var s=zi(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),Jh(!1),Pu=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Je.forEach(function(i){bn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Fm(Yf,1),Zl.pause(),gs++,Un=2,fr(2),Qe.forEach(function(i){return bn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Un=$e.isRefreshing=!1,Ms("refresh")},Du=0,Rl=1,ro,fr=function(e){if(e===2||!Un&&!Or){$e.isUpdating=!0,ro&&ro.update(0);var t=Qe.length,n=En(),i=n-Pc>=50,s=t&&Qe[0].scroll();if(Rl=Du>s?-1:1,Un||(Du=s),i&&(vi&&!pc&&n-vi>200&&(vi=0,Ms("scrollEnd")),za=Pc,Pc=n),Rl<0){for(In=t;In-- >0;)Qe[In]&&Qe[In].update(0,i);Rl=1}else for(In=0;In<t;In++)Qe[In]&&Qe[In].update(0,i);$e.isUpdating=!1}vo=0},Nu=[Pm,Lm,Kf,$f,di+io,di+eo,di+no,di+to,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Cl=Nu.concat([ms,_s,"boxSizing","max"+ga,"max"+Qf,"position",di,Jt,Jt+no,Jt+eo,Jt+io,Jt+to]),Sg=function(e,t,n){ca(n);var i=e._gsap;if(i.spacerIsNative)ca(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Dc=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Nu.length,a=t.style,o=e.style,l;s--;)l=Nu[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Kf]=o[$f]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[ms]=Jl(e,Fn)+an,a[_s]=Jl(e,on)+an,a[Jt]=o[di]=o[Lm]=o[Pm]="0",ca(i),o[ms]=o["max"+ga]=n[ms],o[_s]=o["max"+Qf]=n[_s],o[Jt]=n[Jt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Mg=/([A-Z])/g,ca=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,a;for((e.t._gsap||Re.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],s=e[i],a?t[s]=a:t[s]&&t.removeProperty(s.replace(Mg,"-$1").toLowerCase())}},Go=function(e){for(var t=Cl.length,n=e.style,i=[],s=0;s<t;s++)i.push(Cl[s],n[Cl[s]]);return i.t=e,i},yg=function(e,t,n){for(var i=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},Pl={left:0,top:0},jh=function(e,t,n,i,s,a,o,l,c,u,d,f,h,g){bn(e)&&(e=e(l)),Jn(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?wl("0"+e.substr(3),n):0));var v=h?h.time():0,m,_,S;if(h&&h.seek(0),isNaN(e)||(e=+e),Va(e))h&&(e=Re.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&Al(o,n,i,!0);else{bn(t)&&(t=t(l));var A=(e||"0").split(" "),x,b,M,p;S=On(t,l)||gt,x=nr(S)||{},(!x||!x.left&&!x.top)&&pi(S).display==="none"&&(p=S.style.display,S.style.display="block",x=nr(S),p?S.style.display=p:S.style.removeProperty("display")),b=wl(A[0],x[i.d]),M=wl(A[1]||"0",n),e=x[i.p]-c[i.p]-u+b+s-M,o&&Al(o,M,i,n-M<20||o._isStart&&M>20),n-=n-M}if(g&&(l[g]=e||-.001,e<0&&(e=0)),a){var y=e+n,P=a._isStart;m="scroll"+i.d2,Al(a,y,i,P&&y>20||!P&&(d?Math.max(gt[m],ei[m]):a.parentNode[m])<=y+1),d&&(c=nr(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+an))}return h&&S&&(m=nr(S),h.seek(f),_=nr(S),h._caScrollDist=m[i.p]-_[i.p],e=e/h._caScrollDist*f),h&&h.seek(v),h?e:Math.round(e)},Eg=/(webkit|moz|length|cssText|inset)/i,ed=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,a,o;if(t===gt){e._stOrig=s.cssText,o=pi(e);for(a in o)!+a&&!Eg.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=e._stOrig;Re.core.getCache(e).uncache=1,t.appendChild(e)}},Bm=function(e,t,n){var i=t,s=i;return function(a){var o=Math.round(e());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},Vo=function(e,t,n){var i={};i[t.p]="+="+n,Re.set(e,i)},td=function(e,t){var n=Hr(e,t),i="_scroll"+t.p2,s=function a(o,l,c,u,d){var f=a.tween,h=l.onComplete,g={};c=c||n();var v=Bm(n,c,function(){f.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,f&&f.kill(),l[i]=o,l.inherit=!1,l.modifiers=g,g[i]=function(){return v(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){Je.cache++,a.tween&&fr()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Re.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},hn(e,"wheel",n.wheelHandler),$e.isTouch&&hn(e,"touchmove",n.wheelHandler),s},$e=(function(){function r(t,n){Qs||r.register(Re)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Cu(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ha){this.update=this.refresh=this.kill=Ui;return}n=$h(Jn(n)||Va(n)||n.nodeType?{trigger:n}:n,zo);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,g=s.pinSpacing,v=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,S=s.onSnapComplete,A=s.once,x=s.snap,b=s.pinReparent,M=s.pinSpacer,p=s.containerAnimation,y=s.fastScrollEnd,P=s.preventOverlaps,w=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Fn:on,I=!d&&d!==0,D=On(n.scroller||Ze),N=Re.core.getCache(D),k=xs(D),B=("pinType"in n?n.pinType:Fr(D,"pinType")||k&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],U=I&&n.toggleActions.split(" "),Y="markers"in n?n.markers:zo.markers,z=k?0:parseFloat(pi(D)["border"+w.p2+ga])||0,C=this,ae=n.onRefreshInit&&function(){return n.onRefreshInit(C)},ve=dg(D,k,w),ze=pg(D,k),$=0,de=0,Me=0,Te=Hr(D,w),pe,De,vt,Ae,Xe,Ue,Fe,ut,nt,K,je,Wt,At,it,Bt,Xt,O,ht,lt,Ve,fe,ft,Ie,ke,R,E,H,re,te,he,me,V,J,ue,ye,L,Z,se,le;if(C._startClamp=C._endClamp=!1,C._dir=w,m*=45,C.scroller=D,C.scroll=p?p.time.bind(p):Te,Ae=Te(),Or&&Te.rec==null&&(Te.rec=Ae),C.vars=n,i=i||n.animation,"refreshPriority"in n&&(ym=1,n.refreshPriority===-9999&&(ro=C)),N.tweenScroll=N.tweenScroll||{top:td(D,on),left:td(D,Fn)},C.tweenTo=pe=N.tweenScroll[w.p],C.scrubDuration=function(ie){J=Va(ie)&&ie,J?V?V.duration(ie):V=Re.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:J,paused:!0,onComplete:function(){return _&&_(C)}}):(V&&V.progress(1).kill(),V=0)},i&&(i.vars.lazy=!1,i._initted&&!C.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),C.animation=i.pause(),i.scrollTrigger=C,C.scrubDuration(d),he=0,l||(l=i.vars.id)),x&&((!as(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in gt.style&&Re.set(k?[gt,ei]:D,{scrollBehavior:"auto"}),Je.forEach(function(ie){return bn(ie)&&ie.target===(k?xt.scrollingElement||ei:D)&&(ie.smooth=!1)}),vt=bn(x.snapTo)?x.snapTo:x.snapTo==="labels"?_g(i):x.snapTo==="labelsDirectional"?gg(i):x.directional!==!1?function(ie,oe){return Zf(x.snapTo)(ie,En()-de<500?0:oe.direction)}:Re.utils.snap(x.snapTo),ue=x.duration||{min:.1,max:2},ue=as(ue)?ja(ue.min,ue.max):ja(ue,ue),ye=Re.delayedCall(x.delay||J/2||.1,function(){var ie=Te(),oe=En()-de<500,ee=pe.tween;if((oe||Math.abs(C.getVelocity())<10)&&!ee&&!pc&&$!==ie){var ge=(ie-Ue)/it,Ke=i&&!I?i.totalProgress():ge,Ge=oe?0:(Ke-me)/(En()-za)*1e3||0,Lt=Re.utils.clamp(-ge,1-ge,Us(Ge/2)*Ge/.185),Kt=ge+(x.inertia===!1?0:Lt),Dt,Et,_t=x,tn=_t.onStart,Tt=_t.onInterrupt,gn=_t.onComplete;if(Dt=vt(Kt,C),Va(Dt)||(Dt=Kt),Et=Math.max(0,Math.round(Ue+Dt*it)),ie<=Fe&&ie>=Ue&&Et!==ie){if(ee&&!ee._initted&&ee.data<=Us(Et-ie))return;x.inertia===!1&&(Lt=Dt-ge),pe(Et,{duration:ue(Us(Math.max(Us(Kt-Ke),Us(Dt-Ke))*.185/Ge/.05||0)),ease:x.ease||"power3",data:Us(Et-ie),onInterrupt:function(){return ye.restart(!0)&&Tt&&Is(C,Tt)},onComplete:function(){C.update(),$=Te(),i&&!I&&(V?V.resetTo("totalProgress",Dt,i._tTime/i._tDur):i.progress(Dt)),he=me=i&&!I?i.totalProgress():C.progress,S&&S(C),gn&&Is(C,gn)}},ie,Lt*it,Et-ie-Lt*it),tn&&Is(C,tn,pe.tween)}}else C.isActive&&$!==ie&&ye.restart(!0)}).pause()),l&&(Lu[l]=C),f=C.trigger=On(f||h!==!0&&h),le=f&&f._gsap&&f._gsap.stRevert,le&&(le=le(C)),h=h===!0?f:On(h),Jn(o)&&(o={targets:f,className:o}),h&&(g===!1||g===di||(g=!g&&h.parentNode&&h.parentNode.style&&pi(h.parentNode).display==="flex"?!1:Jt),C.pin=h,De=Re.core.getCache(h),De.spacer?Bt=De.pinState:(M&&(M=On(M),M&&!M.nodeType&&(M=M.current||M.nativeElement),De.spacerIsNative=!!M,M&&(De.spacerState=Go(M))),De.spacer=ht=M||xt.createElement("div"),ht.classList.add("pin-spacer"),l&&ht.classList.add("pin-spacer-"+l),De.pinState=Bt=Go(h)),n.force3D!==!1&&Re.set(h,{force3D:!0}),C.spacer=ht=De.spacer,te=pi(h),ke=te[g+w.os2],Ve=Re.getProperty(h),fe=Re.quickSetter(h,w.a,an),Dc(h,ht,te),O=Go(h)),Y){Wt=as(Y)?$h(Y,Kh):Kh,K=Ho("scroller-start",l,D,w,Wt,0),je=Ho("scroller-end",l,D,w,Wt,0,K),lt=K["offset"+w.op.d2];var _e=On(Fr(D,"content")||D);ut=this.markerStart=Ho("start",l,_e,w,Wt,lt,0,p),nt=this.markerEnd=Ho("end",l,_e,w,Wt,lt,0,p),p&&(se=Re.quickSetter([ut,nt],w.a,an)),!B&&!(Gi.length&&Fr(D,"fixedMarkers")===!0)&&(mg(k?gt:D),Re.set([K,je],{force3D:!0}),E=Re.quickSetter(K,w.a,an),re=Re.quickSetter(je,w.a,an))}if(p){var ne=p.vars.onUpdate,ce=p.vars.onUpdateParams;p.eventCallback("onUpdate",function(){C.update(0,0,1),ne&&ne.apply(p,ce||[])})}if(C.previous=function(){return Qe[Qe.indexOf(C)-1]},C.next=function(){return Qe[Qe.indexOf(C)+1]},C.revert=function(ie,oe){if(!oe)return C.kill(!0);var ee=ie!==!1||!C.enabled,ge=yn;ee!==C.isReverted&&(ee&&(L=Math.max(Te(),C.scroll.rec||0),Me=C.progress,Z=i&&i.progress()),ut&&[ut,nt,K,je].forEach(function(Ke){return Ke.style.display=ee?"none":"block"}),ee&&(yn=C,C.update(ee)),h&&(!b||!C.isActive)&&(ee?Sg(h,ht,Bt):Dc(h,ht,pi(h),R)),ee||C.update(ee),yn=ge,C.isReverted=ee)},C.refresh=function(ie,oe,ee,ge){if(!((yn||!C.enabled)&&!oe)){if(h&&ie&&vi){hn(r,"scrollEnd",Nm);return}!Un&&ae&&ae(C),yn=C,pe.tween&&!ee&&(pe.tween.kill(),pe.tween=0),V&&V.pause(),v&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(G){return G.vars.immediateRender&&G.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var Ke=ve(),Ge=ze(),Lt=p?p.duration():zi(D,w),Kt=it<=.01||!it,Dt=0,Et=ge||0,_t=as(ee)?ee.end:n.end,tn=n.endTrigger||f,Tt=as(ee)?ee.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),gn=C.pinnedContainer=n.pinnedContainer&&On(n.pinnedContainer,C),qn=f&&Math.max(0,Qe.indexOf(C))||0,kt=qn,Qt,nn,$n,Ds,rn,zt,li,Aa,Po,xr,T,F,q;for(Y&&as(ee)&&(F=Re.getProperty(K,w.p),q=Re.getProperty(je,w.p));kt-- >0;)zt=Qe[kt],zt.end||zt.refresh(0,1)||(yn=C),li=zt.pin,li&&(li===f||li===h||li===gn)&&!zt.isReverted&&(xr||(xr=[]),xr.unshift(zt),zt.revert(!0,!0)),zt!==Qe[kt]&&(qn--,kt--);for(bn(Tt)&&(Tt=Tt(C)),Tt=Wh(Tt,"start",C),Ue=jh(Tt,f,Ke,w,Te(),ut,K,C,Ge,z,B,Lt,p,C._startClamp&&"_startClamp")||(h?-.001:0),bn(_t)&&(_t=_t(C)),Jn(_t)&&!_t.indexOf("+=")&&(~_t.indexOf(" ")?_t=(Jn(Tt)?Tt.split(" ")[0]:"")+_t:(Dt=wl(_t.substr(2),Ke),_t=Jn(Tt)?Tt:(p?Re.utils.mapRange(0,p.duration(),p.scrollTrigger.start,p.scrollTrigger.end,Ue):Ue)+Dt,tn=f)),_t=Wh(_t,"end",C),Fe=Math.max(Ue,jh(_t||(tn?"100% 0":Lt),tn,Ke,w,Te()+Dt,nt,je,C,Ge,z,B,Lt,p,C._endClamp&&"_endClamp"))||-.001,Dt=0,kt=qn;kt--;)zt=Qe[kt]||{},li=zt.pin,li&&zt.start-zt._pinPush<=Ue&&!p&&zt.end>0&&(Qt=zt.end-(C._startClamp?Math.max(0,zt.start):zt.start),(li===f&&zt.start-zt._pinPush<Ue||li===gn)&&isNaN(Tt)&&(Dt+=Qt*(1-zt.progress)),li===h&&(Et+=Qt));if(Ue+=Dt,Fe+=Dt,C._startClamp&&(C._startClamp+=Dt),C._endClamp&&!Un&&(C._endClamp=Fe||-.001,Fe=Math.min(Fe,zi(D,w))),it=Fe-Ue||(Ue-=.01)&&.001,Kt&&(Me=Re.utils.clamp(0,1,Re.utils.normalize(Ue,Fe,L))),C._pinPush=Et,ut&&Dt&&(Qt={},Qt[w.a]="+="+Dt,gn&&(Qt[w.p]="-="+Te()),Re.set([ut,nt],Qt)),h&&!(Pu&&C.end>=zi(D,w)))Qt=pi(h),Ds=w===on,$n=Te(),ft=parseFloat(Ve(w.a))+Et,!Lt&&Fe>1&&(T=(k?xt.scrollingElement||ei:D).style,T={style:T,value:T["overflow"+w.a.toUpperCase()]},k&&pi(gt)["overflow"+w.a.toUpperCase()]!=="scroll"&&(T.style["overflow"+w.a.toUpperCase()]="scroll")),Dc(h,ht,Qt),O=Go(h),nn=nr(h,!0),Aa=B&&Hr(D,Ds?Fn:on)(),g?(R=[g+w.os2,it+Et+an],R.t=ht,kt=g===Jt?Jl(h,w)+it+Et:0,kt&&(R.push(w.d,kt+an),ht.style.flexBasis!=="auto"&&(ht.style.flexBasis=kt+an)),ca(R),gn&&Qe.forEach(function(G){G.pin===gn&&G.vars.pinSpacing!==!1&&(G._subPinOffset=!0)}),B&&Te(L)):(kt=Jl(h,w),kt&&ht.style.flexBasis!=="auto"&&(ht.style.flexBasis=kt+an)),B&&(rn={top:nn.top+(Ds?$n-Ue:Aa)+an,left:nn.left+(Ds?Aa:$n-Ue)+an,boxSizing:"border-box",position:"fixed"},rn[ms]=rn["max"+ga]=Math.ceil(nn.width)+an,rn[_s]=rn["max"+Qf]=Math.ceil(nn.height)+an,rn[di]=rn[di+no]=rn[di+eo]=rn[di+io]=rn[di+to]="0",rn[Jt]=Qt[Jt],rn[Jt+no]=Qt[Jt+no],rn[Jt+eo]=Qt[Jt+eo],rn[Jt+io]=Qt[Jt+io],rn[Jt+to]=Qt[Jt+to],Xt=yg(Bt,rn,b),Un&&Te(0)),i?(Po=i._initted,Rc(1),i.render(i.duration(),!0,!0),Ie=Ve(w.a)-ft+it+Et,H=Math.abs(it-Ie)>1,B&&H&&Xt.splice(Xt.length-2,2),i.render(0,!0,!0),Po||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Rc(0)):Ie=it,T&&(T.value?T.style["overflow"+w.a.toUpperCase()]=T.value:T.style.removeProperty("overflow-"+w.a));else if(f&&Te()&&!p)for(nn=f.parentNode;nn&&nn!==gt;)nn._pinOffset&&(Ue-=nn._pinOffset,Fe-=nn._pinOffset),nn=nn.parentNode;xr&&xr.forEach(function(G){return G.revert(!1,!0)}),C.start=Ue,C.end=Fe,Ae=Xe=Un?L:Te(),!p&&!Un&&!Or&&(Ae<L&&Te(L),C.scroll.rec=0),C.revert(!1,!0),de=En(),ye&&($=-1,ye.restart(!0)),yn=0,i&&I&&(i._initted||Z)&&i.progress()!==Z&&i.progress(Z||0,!0).render(i.time(),!0,!0),(Kt||Me!==C.progress||p||v||i&&!i._initted)&&(i&&!I&&(i._initted||Me||i.vars.immediateRender!==!1)&&i.totalProgress(p&&Ue<-.001&&!Me?Re.utils.normalize(Ue,Fe,0):Me,!0),C.progress=Kt||(Ae-Ue)/it===Me?0:Me),h&&g&&(ht._pinOffset=Math.round(C.progress*Ie)),V&&V.invalidate(),isNaN(F)||(F-=Re.getProperty(K,w.p),q-=Re.getProperty(je,w.p),Vo(K,w,F),Vo(ut,w,F-(ge||0)),Vo(je,w,q),Vo(nt,w,q-(ge||0))),Kt&&!Un&&C.update(),u&&!Un&&!At&&(At=!0,u(C),At=!1)}},C.getVelocity=function(){return(Te()-Xe)/(En()-za)*1e3||0},C.endAnimation=function(){Pa(C.callbackAnimation),i&&(V?V.progress(1):i.paused()?I||Pa(i,C.direction<0,1):Pa(i,i.reversed()))},C.labelToScroll=function(ie){return i&&i.labels&&(Ue||C.refresh()||Ue)+i.labels[ie]/i.duration()*it||0},C.getTrailing=function(ie){var oe=Qe.indexOf(C),ee=C.direction>0?Qe.slice(0,oe).reverse():Qe.slice(oe+1);return(Jn(ie)?ee.filter(function(ge){return ge.vars.preventOverlaps===ie}):ee).filter(function(ge){return C.direction>0?ge.end<=Ue:ge.start>=Fe})},C.update=function(ie,oe,ee){if(!(p&&!ee&&!ie)){var ge=Un===!0?L:C.scroll(),Ke=ie?0:(ge-Ue)/it,Ge=Ke<0?0:Ke>1?1:Ke||0,Lt=C.progress,Kt,Dt,Et,_t,tn,Tt,gn,qn;if(oe&&(Xe=Ae,Ae=p?Te():ge,x&&(me=he,he=i&&!I?i.totalProgress():Ge)),m&&h&&!yn&&!Fo&&vi&&(!Ge&&Ue<ge+(ge-Xe)/(En()-za)*m?Ge=1e-4:Ge===1&&Fe>ge+(ge-Xe)/(En()-za)*m&&(Ge=.9999)),Ge!==Lt&&C.enabled){if(Kt=C.isActive=!!Ge&&Ge<1,Dt=!!Lt&&Lt<1,Tt=Kt!==Dt,tn=Tt||!!Ge!=!!Lt,C.direction=Ge>Lt?1:-1,C.progress=Ge,tn&&!yn&&(Et=Ge&&!Lt?0:Ge===1?1:Lt===1?2:3,I&&(_t=!Tt&&U[Et+1]!=="none"&&U[Et+1]||U[Et],qn=i&&(_t==="complete"||_t==="reset"||_t in i))),P&&(Tt||qn)&&(qn||d||!i)&&(bn(P)?P(C):C.getTrailing(P).forEach(function($n){return $n.endAnimation()})),I||(V&&!yn&&!Fo?(V._dp._time-V._start!==V._time&&V.render(V._dp._time-V._start),V.resetTo?V.resetTo("totalProgress",Ge,i._tTime/i._tDur):(V.vars.totalProgress=Ge,V.invalidate().restart())):i&&i.totalProgress(Ge,!!(yn&&(de||ie)))),h){if(ie&&g&&(ht.style[g+w.os2]=ke),!B)fe(Ga(ft+Ie*Ge));else if(tn){if(gn=!ie&&Ge>Lt&&Fe+1>ge&&ge+1>=zi(D,w),b)if(!ie&&(Kt||gn)){var kt=nr(h,!0),Qt=ge-Ue;ed(h,gt,kt.top+(w===on?Qt:0)+an,kt.left+(w===on?0:Qt)+an)}else ed(h,ht);ca(Kt||gn?Xt:O),H&&Ge<1&&Kt||fe(ft+(Ge===1&&!gn?Ie:0))}}x&&!pe.tween&&!yn&&!Fo&&ye.restart(!0),o&&(Tt||A&&Ge&&(Ge<1||!Cc))&&go(o.targets).forEach(function($n){return $n.classList[Kt||A?"add":"remove"](o.className)}),a&&!I&&!ie&&a(C),tn&&!yn?(I&&(qn&&(_t==="complete"?i.pause().totalProgress(1):_t==="reset"?i.restart(!0).pause():_t==="restart"?i.restart(!0):i[_t]()),a&&a(C)),(Tt||!Cc)&&(c&&Tt&&Is(C,c),W[Et]&&Is(C,W[Et]),A&&(Ge===1?C.kill(!1,1):W[Et]=0),Tt||(Et=Ge===1?1:3,W[Et]&&Is(C,W[Et]))),y&&!Kt&&Math.abs(C.getVelocity())>(Va(y)?y:2500)&&(Pa(C.callbackAnimation),V?V.progress(1):Pa(i,_t==="reverse"?1:!Ge,1))):I&&a&&!yn&&a(C)}if(re){var nn=p?ge/p.duration()*(p._caScrollDist||0):ge;E(nn+(K._isFlipped?1:0)),re(nn)}se&&se(-ge/p.duration()*(p._caScrollDist||0))}},C.enable=function(ie,oe){C.enabled||(C.enabled=!0,hn(D,"resize",Wa),k||hn(D,"scroll",Fs),ae&&hn(r,"refreshInit",ae),ie!==!1&&(C.progress=Me=0,Ae=Xe=$=Te()),oe!==!1&&C.refresh())},C.getTween=function(ie){return ie&&pe?pe.tween:V},C.setPositions=function(ie,oe,ee,ge){if(p){var Ke=p.scrollTrigger,Ge=p.duration(),Lt=Ke.end-Ke.start;ie=Ke.start+Lt*ie/Ge,oe=Ke.start+Lt*oe/Ge}C.refresh(!1,!1,{start:Xh(ie,ee&&!!C._startClamp),end:Xh(oe,ee&&!!C._endClamp)},ge),C.update()},C.adjustPinSpacing=function(ie){if(R&&ie){var oe=R.indexOf(w.d)+1;R[oe]=parseFloat(R[oe])+ie+an,R[1]=parseFloat(R[1])+ie+an,ca(R)}},C.disable=function(ie,oe){if(ie!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,oe||V&&V.pause(),L=0,De&&(De.uncache=1),ae&&fn(r,"refreshInit",ae),ye&&(ye.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!k)){for(var ee=Qe.length;ee--;)if(Qe[ee].scroller===D&&Qe[ee]!==C)return;fn(D,"resize",Wa),k||fn(D,"scroll",Fs)}},C.kill=function(ie,oe){C.disable(ie,oe),V&&!oe&&V.kill(),l&&delete Lu[l];var ee=Qe.indexOf(C);ee>=0&&Qe.splice(ee,1),ee===In&&Rl>0&&In--,ee=0,Qe.forEach(function(ge){return ge.scroller===C.scroller&&(ee=1)}),ee||Un||Or||(C.scroll.rec=0),i&&(i.scrollTrigger=null,ie&&i.revert({kill:!1}),oe||i.kill()),ut&&[ut,nt,K,je].forEach(function(ge){return ge.parentNode&&ge.parentNode.removeChild(ge)}),ro===C&&(ro=0),h&&(De&&(De.uncache=1),ee=0,Qe.forEach(function(ge){return ge.pin===h&&ee++}),ee||(De.spacer=0)),n.onKill&&n.onKill(C)},Qe.push(C),C.enable(!1,!1),le&&le(C),i&&i.add&&!it){var j=C.update;C.update=function(){C.update=j,Je.cache++,Ue||Fe||C.refresh()},Re.delayedCall(.01,C.update),it=.01,Ue=Fe=0}else C.refresh();h&&xg()},r.register=function(n){return Qs||(Re=n||Am(),wm()&&window.document&&r.enable(),Qs=Ha),Qs},r.defaults=function(n){if(n)for(var i in n)zo[i]=n[i];return zo},r.disable=function(n,i){Ha=0,Qe.forEach(function(a){return a[i?"kill":"disable"](n)}),fn(Ze,"wheel",Fs),fn(xt,"scroll",Fs),clearInterval(Uo),fn(xt,"touchcancel",Ui),fn(gt,"touchstart",Ui),Bo(fn,xt,"pointerdown,touchstart,mousedown",Yh),Bo(fn,xt,"pointerup,touchend,mouseup",qh),Zl.kill(),Oo(fn);for(var s=0;s<Je.length;s+=3)ko(fn,Je[s],Je[s+1]),ko(fn,Je[s],Je[s+2])},r.enable=function(){if(Ze=window,xt=document,ei=xt.documentElement,gt=xt.body,Re){if(go=Re.utils.toArray,ja=Re.utils.clamp,Cu=Re.core.context||Ui,Rc=Re.core.suppressOverwrites||Ui,Yf=Ze.history.scrollRestoration||"auto",Du=Ze.pageYOffset||0,Re.core.globals("ScrollTrigger",r),gt){Ha=1,la=document.createElement("div"),la.style.height="100vh",la.style.position="absolute",Om(),hg(),qt.register(Re),r.isTouch=qt.isTouch,wr=qt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ru=qt.isTouch===1,hn(Ze,"wheel",Fs),Xf=[Ze,xt,ei,gt],Re.matchMedia?(r.matchMedia=function(u){var d=Re.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},Re.addEventListener("matchMediaInit",function(){Um(),Jf()}),Re.addEventListener("matchMediaRevert",function(){return Im()}),Re.addEventListener("matchMedia",function(){ls(0,1),Ms("matchMedia")}),Re.matchMedia().add("(orientation: portrait)",function(){return Lc(),Lc})):console.warn("Requires GSAP 3.11.0 or later"),Lc(),hn(xt,"scroll",Fs);var n=gt.hasAttribute("style"),i=gt.style,s=i.borderTopStyle,a=Re.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=nr(gt),on.m=Math.round(o.top+on.sc())||0,Fn.m=Math.round(o.left+Fn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(gt.setAttribute("style",""),gt.removeAttribute("style")),Uo=setInterval(Qh,250),Re.delayedCall(.5,function(){return Fo=0}),hn(xt,"touchcancel",Ui),hn(gt,"touchstart",Ui),Bo(hn,xt,"pointerdown,touchstart,mousedown",Yh),Bo(hn,xt,"pointerup,touchend,mouseup",qh),Au=Re.utils.checkPrefix("transform"),Cl.push(Au),Qs=En(),Zl=Re.delayedCall(.2,ls).pause(),Zs=[xt,"visibilitychange",function(){var u=Ze.innerWidth,d=Ze.innerHeight;xt.hidden?(Gh=u,Vh=d):(Gh!==u||Vh!==d)&&Wa()},xt,"DOMContentLoaded",ls,Ze,"load",ls,Ze,"resize",Wa],Oo(hn),Qe.forEach(function(u){return u.enable(0,1)}),l=0;l<Je.length;l+=3)ko(fn,Je[l],Je[l+1]),ko(fn,Je[l],Je[l+2])}else if(xt){var c=function u(){r.enable(),xt.removeEventListener("DOMContentLoaded",u)};xt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Cc=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Uo)||(Uo=i)&&setInterval(Qh,i),"ignoreMobileResize"in n&&(Ru=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Oo(fn)||Oo(hn,n.autoRefreshEvents||"none"),Em=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=On(n),a=Je.indexOf(s),o=xs(s);~a&&Je.splice(a,o?6:2),i&&(o?Gi.unshift(Ze,i,gt,i,ei,i):Gi.unshift(s,i))},r.clearMatchMedia=function(n){Qe.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(Jn(n)?On(n):n).getBoundingClientRect(),o=a[s?ms:_s]*i||0;return s?a.right-o>0&&a.left+o<Ze.innerWidth:a.bottom-o>0&&a.top+o<Ze.innerHeight},r.positionInViewport=function(n,i,s){Jn(n)&&(n=On(n));var a=n.getBoundingClientRect(),o=a[s?ms:_s],l=i==null?o/2:i in jl?jl[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/Ze.innerWidth:(a.top+l)/Ze.innerHeight},r.killAll=function(n){if(Qe.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ss.killAll||[];Ss={},i.forEach(function(s){return s()})}},r})();$e.version="3.15.1";$e.saveStyles=function(r){return r?go(r).forEach(function(e){if(e&&e.style){var t=Zn.indexOf(e);t>=0&&Zn.splice(t,5),Zn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Re.core.getCache(e),Cu())}}):Zn};$e.revert=function(r,e){return Jf(!r,e)};$e.create=function(r,e){return new $e(r,e)};$e.refresh=function(r){return r?Wa(!0):(Qs||$e.register())&&ls(!0)};$e.update=function(r){return++Je.cache&&fr(r===!0?2:0)};$e.clearScrollMemory=Fm;$e.maxScroll=function(r,e){return zi(r,e?Fn:on)};$e.getScrollFunc=function(r,e){return Hr(On(r),e?Fn:on)};$e.getById=function(r){return Lu[r]};$e.getAll=function(){return Qe.filter(function(r){return r.vars.id!=="ScrollSmoother"})};$e.isScrolling=function(){return!!vi};$e.snapDirectional=Zf;$e.addEventListener=function(r,e){var t=Ss[r]||(Ss[r]=[]);~t.indexOf(e)||t.push(e)};$e.removeEventListener=function(r,e){var t=Ss[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};$e.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var d=[],f=[],h=Re.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(g){d.length||h.restart(!0),d.push(g.trigger),f.push(g),s<=d.length&&h.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&bn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return bn(s)&&(s=s(),hn($e,"refresh",function(){return s=e.batchMax()})),go(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push($e.create(c))}),t};var nd=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Nc=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(qt.isTouch?" pinch-zoom":""):"none",e===ei&&r(gt,t)},Wo={auto:1,scroll:1},Tg=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Re.core.getCache(s),o=En(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==gt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Wo[(l=pi(s)).overflowY]||Wo[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!xs(s)&&(Wo[(l=pi(s)).overflowY]||Wo[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},km=function(e,t,n,i){return qt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Tg,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&hn(xt,qt.eventTypes[0],rd,!1,!0)},onDisable:function(){return fn(xt,qt.eventTypes[0],rd,!0)}})},bg=/(input|label|select|textarea)/i,id,rd=function(e){var t=bg.test(e.target.tagName);(t||id)&&(e._gsapAllow=!0,id=t)},wg=function(e){as(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=On(e.target)||ei,u=Re.core.globals().ScrollSmoother,d=u&&u.get(),f=wr&&(e.content&&On(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=Hr(c,on),g=Hr(c,Fn),v=1,m=(qt.isTouch&&Ze.visualViewport?Ze.visualViewport.scale*Ze.visualViewport.width:Ze.outerWidth)/Ze.innerWidth,_=0,S=bn(i)?function(){return i(o)}:function(){return i||2.8},A,x,b=km(c,e.type,!0,s),M=function(){return x=!1},p=Ui,y=Ui,P=function(){l=zi(c,on),y=ja(wr?1:0,l),n&&(p=ja(0,zi(c,Fn))),A=gs},w=function(){f._gsap.y=Ga(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},I=function(){if(x){requestAnimationFrame(M);var Y=Ga(o.deltaY/2),z=y(h.v-Y);if(f&&z!==h.v+h.offset){h.offset=z-h.v;var C=Ga((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",h.cacheID=Je.cache,fr()}return!0}h.offset&&w(),x=!0},D,N,k,B,W=function(){P(),D.isActive()&&D.vars.scrollY>l&&(h()>l?D.progress(1)&&h(l):D.resetTo("scrollY",l))};return f&&Re.set(f,{y:"+=0"}),e.ignoreCheck=function(U){return wr&&U.type==="touchmove"&&I()||v>1.05&&U.type!=="touchstart"||o.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){x=!1;var U=v;v=Ga((Ze.visualViewport&&Ze.visualViewport.scale||1)/m),D.pause(),U!==v&&Nc(c,v>1.01?!0:n?!1:"x"),N=g(),k=h(),P(),A=gs},e.onRelease=e.onGestureStart=function(U,Y){if(h.offset&&w(),!Y)B.restart(!0);else{Je.cache++;var z=S(),C,ae;n&&(C=g(),ae=C+z*.05*-U.velocityX/.227,z*=nd(g,C,ae,zi(c,Fn)),D.vars.scrollX=p(ae)),C=h(),ae=C+z*.05*-U.velocityY/.227,z*=nd(h,C,ae,zi(c,on)),D.vars.scrollY=y(ae),D.invalidate().duration(z).play(.01),(wr&&D.vars.scrollY>=l||C>=l-1)&&Re.to({},{onUpdate:W,duration:z})}a&&a(U)},e.onWheel=function(){D._ts&&D.pause(),En()-_>1e3&&(A=0,_=En())},e.onChange=function(U,Y,z,C,ae){if(gs!==A&&P(),Y&&n&&g(p(C[2]===Y?N+(U.startX-U.x):g()+Y-C[1])),z){h.offset&&w();var ve=ae[2]===z,ze=ve?k+U.startY-U.y:h()+z-ae[1],$=y(ze);ve&&ze!==$&&(k+=$-ze),h($)}(z||Y)&&fr()},e.onEnable=function(){Nc(c,n?!1:"x"),$e.addEventListener("refresh",W),hn(Ze,"resize",W),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),b.enable()},e.onDisable=function(){Nc(c,!0),fn(Ze,"resize",W),$e.removeEventListener("refresh",W),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new qt(e),o.iOS=wr,wr&&!h()&&h(1),wr&&Re.ticker.add(Ui),B=o._dc,D=Re.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Bm(h,h(),function(){return D.pause()})},onUpdate:fr,onComplete:B.vars.onComplete}),o};$e.sort=function(r){if(bn(r))return Qe.sort(r);var e=Ze.pageYOffset||0;return $e.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Ze.innerHeight}),Qe.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};$e.observe=function(r){return new qt(r)};$e.normalizeScroll=function(r){if(typeof r>"u")return Nn;if(r===!0&&Nn)return Nn.enable();if(r===!1){Nn&&Nn.kill(),Nn=r;return}var e=r instanceof qt?r:wg(r);return Nn&&Nn.target===e.target&&Nn.kill(),xs(e.target)&&(Nn=e),e};$e.core={_getVelocityProp:wu,_inputObserver:km,_scrollers:Je,_proxies:Gi,bridge:{ss:function(){vi||Ms("scrollStart"),vi=En()},ref:function(){return yn}}};Am()&&Re.registerPlugin($e);var sd="1.3.32";function zm(r,e,t){return Math.max(r,Math.min(e,t))}function Ag(r,e,t){return(1-t)*r+t*e}function Rg(r,e,t,n){return Ag(r,e,1-Math.exp(-t*n))}function ad(r,e){return(r%e+e)%e}const Cg=.05;var Pg=class{constructor(){we(this,"isRunning",!1);we(this,"value",0);we(this,"from",0);we(this,"to",0);we(this,"currentTime",0);we(this,"lerp");we(this,"duration");we(this,"easing");we(this,"onUpdate")}advance(r){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=zm(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Rg(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<Cg&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:a}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=a}};function Lg(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var Dg=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){we(this,"wrapper");we(this,"content");we(this,"width",0);we(this,"height",0);we(this,"scrollHeight",0);we(this,"scrollWidth",0);we(this,"debouncedResize");we(this,"wrapperResizeObserver");we(this,"contentResizeObserver");we(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});we(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});we(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=Lg(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Hm=class{constructor(){we(this,"events",{})}emit(r,...e){var n;const t=this.events[r]||[];for(let i=0,s=t.length;i<s;i++)(n=t[i])==null||n.call(t,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}}off(r,e){var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const od=40,Ng=.875,Ig=new Set(["button","checkbox","image","reset","submit"]);function Ug(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&Ig.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function Fg({key:r,shiftKey:e},t,n,i){if(e&&r!==" ")return;const s=t*Ng;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:od};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:od,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:e?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}const Og=100/6,Mr={passive:!1};function ld(r,e){return r===1?Og:r===2?e:1}var Bg=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){we(this,"element");we(this,"options");we(this,"touchStart",{x:0,y:0});we(this,"lastDelta",{x:0,y:0});we(this,"window",{width:0,height:0});we(this,"emitter",new Hm);we(this,"onTouchStart",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});we(this,"onTouchMove",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});we(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});we(this,"onWheel",r=>{const{deltaMode:e}=r;let{deltaX:t,deltaY:n}=r;const i=ld(e,this.window.width),s=ld(e,this.window.height);t*=i,n*=s,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:r})});we(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Mr),this.element.addEventListener("touchstart",this.onTouchStart,Mr),this.element.addEventListener("touchmove",this.onTouchMove,Mr),this.element.addEventListener("touchend",this.onTouchEnd,Mr)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Mr),this.element.removeEventListener("touchstart",this.onTouchStart,Mr),this.element.removeEventListener("touchmove",this.onTouchMove,Mr),this.element.removeEventListener("touchend",this.onTouchEnd,Mr)}};const cd=r=>Math.min(1,1.001-2**(-10*r)),La=new WeakMap;var kg=class Gm{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:h=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:v=1,autoResize:m=!0,prevent:_,virtualScroll:S,overscroll:A=!0,autoRaf:x=!1,anchors:b=!1,autoToggle:M=!1,allowNestedScroll:p=!1,__experimental__naiveDimensions:y=!1,naiveDimensions:P=y,stopInertiaOnNavigate:w=!1,respectReducedMotion:I=!0,smoothKeyboard:D=!1}={}){we(this,"_isScrolling",!1);we(this,"_isStopped",!1);we(this,"_isLocked",!1);we(this,"_isManuallyLocked",!1);we(this,"_preventNextNativeScrollEvent",!1);we(this,"_resetVelocityTimeout",null);we(this,"_rafId",null);we(this,"_isDraggingSelection",!1);we(this,"_pressedNode",null);we(this,"nestedInstances",new Set);we(this,"_nestedSweepFrame",0);we(this,"_adopter",null);we(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));we(this,"isTouching");we(this,"isIos");we(this,"time",0);we(this,"userData",{});we(this,"lastVelocity",0);we(this,"velocity",0);we(this,"direction",0);we(this,"options");we(this,"targetScroll");we(this,"animatedScroll");we(this,"animate",new Pg);we(this,"emitter",new Hm);we(this,"dimensions");we(this,"virtualScroll");we(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});we(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});we(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});we(this,"onClick",e=>{const t=e.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=i,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});we(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});we(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});we(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});we(this,"onKeyDown",e=>{var s;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(Ug(t[0],e.key))return;const n=(s=this._pressedNode)==null?void 0:s.deref();if(t[0]===document.body&&(n!=null&&n.isConnected)){t=[];for(let a=n;a;a=a.parentNode??a.host??null)t.push(a)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;const i=Fg(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?ad(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:e},t)});we(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:n,deltaY:i,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;const a=s.type.includes("touch"),o=s.type.includes("wheel"),l=s.type==="keydown";if(a&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";const c=n===0&&i===0;if(this.options.syncTouch&&a&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const u=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||u&&!d)return;const f=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;const h=t.slice(0,t.indexOf(this.rootElement)),g=this.options.prevent,v=M=>{var p,y,P,w,I,D;return typeof g=="function"&&(g==null?void 0:g(M))||((p=M.hasAttribute)==null?void 0:p.call(M,"data-lenis-prevent"))||f==="vertical"&&((y=M.hasAttribute)==null?void 0:y.call(M,"data-lenis-prevent-vertical"))||f==="horizontal"&&((P=M.hasAttribute)==null?void 0:P.call(M,"data-lenis-prevent-horizontal"))||a&&((w=M.hasAttribute)==null?void 0:w.call(M,"data-lenis-prevent-touch"))||o&&((I=M.hasAttribute)==null?void 0:I.call(M,"data-lenis-prevent-wheel"))||l&&((D=M.hasAttribute)==null?void 0:D.call(M,"data-lenis-prevent-keyboard"))},m=h.find(M=>M instanceof HTMLElement&&(v(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:n,deltaY:i})));if(m){d&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!h.slice(h.indexOf(m)).some(M=>M instanceof HTMLElement&&v(M))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(u)return;const _=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,S=!_&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!S){s.cancelable&&s.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let A=i;this.options.gestureOrientation==="both"?A=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(A=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?A:i)>0||this.animatedScroll===this.limit&&(this._adopter?A:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const x=a&&this.options.syncTouch,b=a&&s.type==="touchend";b&&(A=Math.sign(A)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+A,{programmatic:!1,...x?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});we(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});we(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=sd,window.lenis||(window.lenis={}),window.lenis.version=sd,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=cd:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:h,orientation:f,touchMultiplier:g,wheelMultiplier:v,autoResize:m,prevent:_,virtualScroll:S,overscroll:A,autoRaf:x,anchors:b,autoToggle:M,allowNestedScroll:p,naiveDimensions:P,stopInertiaOnNavigate:w,respectReducedMotion:I,smoothKeyboard:D},this.dimensions=new Dg(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Bg(n,{touchMultiplier:g,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),La.set(this.rootElement,this)}static get(e){return La.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),La.get(this.rootElement)===this&&La.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const s=i[0],a=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:a=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let h=e,g=t;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let v=null;if(typeof h=="string"?(v=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),v||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(v=h),v){if(this.options.wrapper!==window){const b=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?b.left:b.top}const m=v.getBoundingClientRect(),_=getComputedStyle(v),S=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),A=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(A.scrollPaddingLeft):Number.parseFloat(A.scrollPaddingTop);h=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(S)?0:S)-(Number.isNaN(x)?0:x)}}if(typeof h=="number"){if(h+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const v=h-this.animatedScroll;v>this.limit/2?h-=this.limit:v<-this.limit/2&&(h+=this.limit)}}else h=zm(0,h,this.limit);if(h===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=h),typeof o=="number"&&typeof l!="function"?l=cd:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,h,{duration:o,easing:l,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(v,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),s&&(this.targetScroll=v),m||this.emit(),m&&(this.internalReset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(La.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var c;const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,a=i&&!s?"horizontal":"vertical",o=(c=window.lenis)==null?void 0:c.horizontal,l=new Gm({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let a,o,l,c,u,d,f,h,g,v;if(i-(s.time??0)>2e3){s.time=Date.now();const p=window.getComputedStyle(e);if(s.computedStyle=p,a=["auto","overlay","scroll"].includes(p.overflowX),o=["auto","overlay","scroll"].includes(p.overflowY),u=["auto"].includes(p.overscrollBehaviorX),d=["auto"].includes(p.overscrollBehaviorY),s.hasOverflowX=a,s.hasOverflowY=o,!(a||o))return!1;f=e.scrollWidth,h=e.scrollHeight,g=e.clientWidth,v=e.clientHeight,l=f>g,c=h>v,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=h,s.clientWidth=g,s.clientHeight=v,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,a=s.hasOverflowX,o=s.hasOverflowY,f=s.scrollWidth,h=s.scrollHeight,g=s.clientWidth,v=s.clientHeight,u=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;const m=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let _,S,A,x,b,M;if(m==="horizontal")_=Math.round(e.scrollLeft),S=f-g,A=t,x=a,b=l,M=u;else if(m==="vertical")_=Math.round(e.scrollTop),S=h-v,A=n,x=o,b=c,M=d;else return!1;return!M&&(_>=S||_<=0)?!0:(A>0?_<S:_>0)&&x&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?ad(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jf="188",zg=0,ud=1,Hg=2,Ll=1,Gg=2,Xa=3,ys=0,Xn=1,ir=2,ua=0,so=1,fd=2,hd=3,dd=4,Vg=5,Js=100,Wg=101,Xg=102,Yg=103,qg=104,$g=200,Kg=201,Qg=202,Zg=203,Vm=204,Wm=205,Jg=206,jg=207,ev=208,tv=209,nv=210,iv=211,rv=212,sv=213,av=214,Iu=0,Uu=1,Fu=2,xo=3,Ou=4,Bu=5,ku=6,zu=7,Xm=0,ov=1,lv=2,hr=0,Ym=1,qm=2,$m=3,Km=4,Qm=5,Zm=6,Jm=7,jm=300,Gr=301,Es=302,Dl=303,Nl=304,Hu=1e3,lr=1001,Gu=1002,Gt=1003,Ic=1004,pd=1005,wn=1006,cv=1007,va=1008,mi=1009,e0=1010,t0=1011,So=1012,eh=1013,Yi=1014,wi=1015,Ci=1016,th=1017,nh=1018,xa=1020,n0=35902,i0=35899,r0=1021,s0=1022,Hi=1023,gr=1026,rr=1027,ih=1028,rh=1029,Ts=1030,sh=1031,ah=1033,Il=33776,Ul=33777,Fl=33778,Ol=33779,Vu=35840,Wu=35841,Xu=35842,Yu=35843,qu=36196,$u=37492,Ku=37496,Qu=37488,Zu=37489,ec=37490,Ju=37491,ju=37808,ef=37809,tf=37810,nf=37811,rf=37812,sf=37813,af=37814,of=37815,lf=37816,cf=37817,uf=37818,ff=37819,hf=37820,df=37821,pf=36492,mf=36494,_f=36495,gf=36283,vf=36284,tc=36285,xf=36286,uv=3200,md=0,fv=1,sr="",hi="srgb",Mo="srgb-linear",nc="linear",St="srgb",Uc=7680,hv=519,dv=512,pv=513,mv=514,a0=515,_v=516,gv=517,o0=518,l0=519,vv=35044,_d="300 es",Ai=2e3,ic=2001;function xv(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function rc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Sv(){const r=rc("canvas");return r.style.display="block",r}const gd={};function vd(...r){const e="THREE."+r.shift();console.log(e,...r)}function c0(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=c0(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function pt(...r){r=c0(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function cr(...r){const e=r.join(" ");e in gd||(gd[e]=!0,We(...r))}function Mv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const yv={[Iu]:Iu,[Fu]:ku,[Ou]:Ou,[xo]:Bu,[Uu]:Uu,[ku]:Fu,[zu]:zu,[Bu]:xo};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fc=Math.PI/180,Sf=180/Math.PI;function Eo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[r&255]+Sn[r>>8&255]+Sn[r>>16&255]+Sn[r>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function tt(r,e,t){return Math.max(e,Math.min(t,r))}function Ev(r,e){return(r%e+e)%e}function Oc(r,e,t){return(1-t)*r+t*e}function Mf(r){return Math.pow(2,Math.floor(Math.log2(r)))}function oh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tv(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function bv(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const vh=class vh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vh.prototype.isVector2=!0;let st=vh;class Ta{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[a+0],h=s[a+1],g=s[a+2],v=s[a+3];if(d!==v||l!==f||c!==h||u!==g){let m=l*f+c*h+u*g+d*v;m<0&&(f=-f,h=-h,g=-g,v=-v,m=-m);let _=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);_=Math.sin(_*S)/A,o=Math.sin(o*S)/A,l=l*_+f*o,c=c*_+h*o,u=u*_+g*o,d=d*_+v*o}else{l=l*_+f*o,c=c*_+h*o,u=u*_+g*o,d=d*_+v*o;const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],f=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*h-c*f,e[t+1]=l*g+u*f+c*d-o*h,e[t+2]=c*g+u*h+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),f=l(n/2),h=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"YZX":this._x=f*u*d+c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d-f*h*g;break;case"XZY":this._x=f*u*d-c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d+f*h*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-i)*h}else if(n>o&&n>d){const h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(s+c)/h}else if(o>d){const h=2*Math.sqrt(1+o-n-d);this._w=(s-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-n-o);this._w=(a-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xh=class xh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xh.prototype.isVector3=!0;let Q=xh;const Bc=new Q,xd=new Ta,Sh=class Sh{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],g=n[8],v=i[0],m=i[3],_=i[6],S=i[1],A=i[4],x=i[7],b=i[2],M=i[5],p=i[8];return s[0]=a*v+o*S+l*b,s[3]=a*m+o*A+l*M,s[6]=a*_+o*x+l*p,s[1]=c*v+u*S+d*b,s[4]=c*m+u*A+d*M,s[7]=c*_+u*x+d*p,s[2]=f*v+h*S+g*b,s[5]=f*m+h*A+g*M,s[8]=f*_+h*x+g*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,h=c*s-a*l,g=t*d+n*f+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(i*c-u*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(u*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;let Ye=Sh;const kc=new Ye,Sd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wv(){const r={enabled:!0,workingColorSpace:Mo,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===St&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(i.r=fa(i.r),i.g=fa(i.g),i.b=fa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===sr?nc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Mo]:{primaries:e,whitePoint:n,transfer:nc,toXYZ:Sd,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Sd,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),r}const at=wv();function dr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function fa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Os;class Av{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=rc("canvas")),Os.width=e.width,Os.height=e.height;const i=Os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=dr(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(dr(t[n]/255)*255):t[n]=dr(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rv=0;class lh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Eo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(zc(i[a].image)):s.push(zc(i[a]))}else s=zc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function zc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Av.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Cv=0;const Hc=new Q;class Rn extends Cs{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,n=lr,i=lr,s=wn,a=va,o=Hi,l=mi,c=Rn.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Eo(),this.name="",this.source=new lh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hu:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case Gu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hu:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case Gu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=jm;Rn.DEFAULT_ANISOTROPY=1;const Mh=class Mh{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=tt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],g=l[9],v=l[2],m=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,x=(h+1)/2,b=(_+1)/2,M=(u+f)/4,p=(d+v)/4,y=(g+m)/4;return A>x&&A>b?A<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(A),i=M/n,s=p/n):x>b?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=M/i,s=y/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=p/s,i=y/s),this.set(n,i,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-v)/S,this.z=(f-u)/S,this.w=Math.acos((c+h+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mh.prototype.isVector4=!0;let Pt=Mh;class Pv extends Cs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new lh(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends Pv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class u0 extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lv extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const uc=class uc{constructor(e,t,n,i,s,a,o,l,c,u,d,f,h,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,d,f,h,g,v,m)}set(e,t,n,i,s,a,o,l,c,u,d,f,h,g,v,m){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=f,_[3]=h,_[7]=g,_[11]=v,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Bs.setFromMatrixColumn(e,0).length(),s=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,h=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,g=c*u,v=c*d;t[0]=f+v*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,g=c*u,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,h=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=g*c-h,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-f*d,t[8]=g*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,h=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=a*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dv,e,Nv)}lookAt(e,t,n){const i=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),yr.crossVectors(n,Kn),yr.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),yr.crossVectors(n,Kn)),yr.normalize(),Xo.crossVectors(Kn,yr),i[0]=yr.x,i[4]=Xo.x,i[8]=Kn.x,i[1]=yr.y,i[5]=Xo.y,i[9]=Kn.y,i[2]=yr.z,i[6]=Xo.z,i[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],g=n[2],v=n[6],m=n[10],_=n[14],S=n[3],A=n[7],x=n[11],b=n[15],M=i[0],p=i[4],y=i[8],P=i[12],w=i[1],I=i[5],D=i[9],N=i[13],k=i[2],B=i[6],W=i[10],U=i[14],Y=i[3],z=i[7],C=i[11],ae=i[15];return s[0]=a*M+o*w+l*k+c*Y,s[4]=a*p+o*I+l*B+c*z,s[8]=a*y+o*D+l*W+c*C,s[12]=a*P+o*N+l*U+c*ae,s[1]=u*M+d*w+f*k+h*Y,s[5]=u*p+d*I+f*B+h*z,s[9]=u*y+d*D+f*W+h*C,s[13]=u*P+d*N+f*U+h*ae,s[2]=g*M+v*w+m*k+_*Y,s[6]=g*p+v*I+m*B+_*z,s[10]=g*y+v*D+m*W+_*C,s[14]=g*P+v*N+m*U+_*ae,s[3]=S*M+A*w+x*k+b*Y,s[7]=S*p+A*I+x*B+b*z,s[11]=S*y+A*D+x*W+b*C,s[15]=S*P+A*N+x*U+b*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],v=e[7],m=e[11],_=e[15],S=l*h-c*f,A=o*h-c*d,x=o*f-l*d,b=a*h-c*u,M=a*f-l*u,p=a*d-o*u;return t*(v*S-m*A+_*x)-n*(g*S-m*b+_*M)+i*(g*A-v*b+_*p)-s*(g*x-v*M+m*p)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],v=e[13],m=e[14],_=e[15],S=t*o-n*a,A=t*l-i*a,x=t*c-s*a,b=n*l-i*o,M=n*c-s*o,p=i*c-s*l,y=u*v-d*g,P=u*m-f*g,w=u*_-h*g,I=d*m-f*v,D=d*_-h*v,N=f*_-h*m,k=S*N-A*D+x*I+b*w-M*P+p*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/k;return e[0]=(o*N-l*D+c*I)*B,e[1]=(i*D-n*N-s*I)*B,e[2]=(v*p-m*M+_*b)*B,e[3]=(f*M-d*p-h*b)*B,e[4]=(l*w-a*N-c*P)*B,e[5]=(t*N-i*w+s*P)*B,e[6]=(m*x-g*p-_*A)*B,e[7]=(u*p-f*x+h*A)*B,e[8]=(a*D-o*w+c*y)*B,e[9]=(n*w-t*D-s*y)*B,e[10]=(g*M-v*x+_*S)*B,e[11]=(d*x-u*M-h*S)*B,e[12]=(o*P-a*I-l*y)*B,e[13]=(t*I-n*P+i*y)*B,e[14]=(v*A-g*b-m*S)*B,e[15]=(u*b-d*A+f*S)*B,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,h=s*u,g=s*d,v=a*u,m=a*d,_=o*d,S=l*c,A=l*u,x=l*d,b=n.x,M=n.y,p=n.z;return i[0]=(1-(v+_))*b,i[1]=(h+x)*b,i[2]=(g-A)*b,i[3]=0,i[4]=(h-x)*M,i[5]=(1-(f+_))*M,i[6]=(m+S)*M,i[7]=0,i[8]=(g+A)*p,i[9]=(m-S)*p,i[10]=(1-(f+v))*p,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Bs.set(i[0],i[1],i[2]).length();const o=Bs.set(i[4],i[5],i[6]).length(),l=Bs.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Si.copy(this);const c=1/a,u=1/o,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Ai,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===Ai)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ic)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Ai,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===Ai)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===ic)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};uc.prototype.isMatrix4=!0;let $t=uc;const Bs=new Q,Si=new $t,Dv=new Q(0,0,0),Nv=new Q(1,1,1),yr=new Q,Xo=new Q,Kn=new Q,yd=new $t,Ed=new Ta;class bs{constructor(e=0,t=0,n=0,i=bs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bs.DEFAULT_ORDER="XYZ";class f0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Iv=0;const Td=new Q,ks=new Ta,$i=new $t,Yo=new Q,Da=new Q,Uv=new Q,Fv=new Ta,bd=new Q(1,0,0),wd=new Q(0,1,0),Ad=new Q(0,0,1),Rd={type:"added"},Ov={type:"removed"},zs={type:"childadded",child:null},Gc={type:"childremoved",child:null};let Vc=!0,Wc=!0;class vr extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vr.DEFAULT_UP.clone();const e=new Q,t=new bs,n=new Ta,i=new Q(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ye}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Vc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new f0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yo.copy(e):Yo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Da,Yo,this.up):$i.lookAt(Yo,Da,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),ks.setFromRotationMatrix($i),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),zs.child=e,this.dispatchEvent(zs),zs.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ov),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,Uv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,Fv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=e}}vr.DEFAULT_UP=new Q(0,1,0);class qo extends vr{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bv={type:"move"};class Xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),_=this._getHandJoint(c,v);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function Yc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class mt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=Ev(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Yc(a,s,e+1/3),this.g=Yc(a,s,e),this.b=Yc(a,s,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=hi){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){const n=h0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return at.workingToColorSpace(Mn.copy(this),e),Math.round(tt(Mn.r*255,0,255))*65536+Math.round(tt(Mn.g*255,0,255))*256+Math.round(tt(Mn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Mn.copy(this),t);const n=Mn.r,i=Mn.g,s=Mn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=hi){at.workingToColorSpace(Mn.copy(this),e);const t=Mn.r,n=Mn.g,i=Mn.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Jr),Mi.s===0&&(Mi.h=Jr.h),Jr.s===0&&(Jr.h=Mi.h);const n=Oc(Mi.h,Jr.h,t),i=Oc(Mi.s,Jr.s,t),s=Oc(Mi.l,Jr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new mt;mt.NAMES=h0;class kv extends vr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yi=new Q,Ki=new Q,qc=new Q,Qi=new Q,Hs=new Q,Gs=new Q,Cd=new Q,$c=new Q,Kc=new Q,Qc=new Q,Zc=new Pt,Jc=new Pt,jc=new Pt;class Rr{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),yi.subVectors(e,t),i.cross(yi);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){yi.subVectors(i,t),Ki.subVectors(n,t),qc.subVectors(e,t);const a=yi.dot(yi),o=yi.dot(Ki),l=yi.dot(qc),c=Ki.dot(Ki),u=Ki.dot(qc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Zc.setScalar(0),Jc.setScalar(0),jc.setScalar(0),Zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Zc,s.x),a.addScaledVector(Jc,s.y),a.addScaledVector(jc,s.z),a}static isFrontFacing(e,t,n,i){return yi.subVectors(n,t),Ki.subVectors(e,t),yi.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),yi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Rr.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Rr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Hs.subVectors(i,n),Gs.subVectors(s,n),$c.subVectors(e,n);const l=Hs.dot($c),c=Gs.dot($c);if(l<=0&&c<=0)return t.copy(n);Kc.subVectors(e,i);const u=Hs.dot(Kc),d=Gs.dot(Kc);if(u>=0&&d<=u)return t.copy(i);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Hs,a);Qc.subVectors(e,s);const h=Hs.dot(Qc),g=Gs.dot(Qc);if(g>=0&&h<=g)return t.copy(s);const v=h*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Gs,o);const m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return Cd.subVectors(s,i),o=(d-u)/(d-u+(h-g)),t.copy(i).addScaledVector(Cd,o);const _=1/(m+v+f);return a=v*_,o=f*_,t.copy(n).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class To{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(s,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Na),Ko.subVectors(this.max,Na),Vs.subVectors(e.a,Na),Ws.subVectors(e.b,Na),Xs.subVectors(e.c,Na),!eu(zv,Vs,Ws,Xs,Ko)))return!1;Er.subVectors(Ws,Vs),Tr.subVectors(Xs,Ws),jr.subVectors(Vs,Xs);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-jr.z,jr.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,jr.z,0,-jr.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-jr.y,jr.x,0];return eu(t,Vs,Ws,Xs,Ko)?(Qo.crossVectors(Er,Tr),t=[Qo.x,Qo.y,Qo.z],eu(t,Vs,Ws,Xs,Ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ei=new Q,$o=new To,Vs=new Q,Ws=new Q,Xs=new Q,Er=new Q,Tr=new Q,jr=new Q,Na=new Q,Ko=new Q,Qo=new Q,es=new Q,zv=[1,0,0,0,1,0,0,0,1];function eu(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){es.fromArray(r,s);const o=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),u=n.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Zt=new Q,Zo=new st;let Hv=0;class vs extends Cs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vv,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):bv(e,this.array)}}class d0 extends vs{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class p0 extends vs{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pr extends vs{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Gv=new To,Ia=new Q,tu=new Q;class ch{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Gv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);const t=Ia.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ia,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(tu)),this.expandByPoint(Ia.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vv=0;const ci=new $t,nu=new vr,Ys=new Q,Qn=new To,Ua=new To,Li=new Q,Jo=new Q,jo=new Q;class Ps extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xv(e)?p0:d0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pr(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new To);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jo.addVectors(this.boundingBox.min,Qn.min),jo.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Jo),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ch);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Jo.addVectors(Qn.min,Ua.min),jo.addVectors(Qn.max,Ua.max),Qn.expandByPoint(Jo),Qn.expandByPoint(jo)):(Qn.expandByPoint(Ua.min),Qn.expandByPoint(Ua.max))}Qn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Li.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Li));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Li.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),Li.add(Ys)),i=Math.max(i,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vs(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new Q,l[P]=new Q;const u=new Q,d=new Q,f=new Q,h=new st,g=new st,v=new st,m=new Q,_=new Q;function S(P,w,I){c[P]=c[w]=c[I]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,I),h.fromBufferAttribute(s,P),g.fromBufferAttribute(s,w),v.fromBufferAttribute(s,I),d.sub(u),f.sub(u),g.sub(h),v.sub(h);const D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(D),_.copy(f).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(D),o[P].add(m),o[w].add(m),o[I].add(m),l[P].add(_),l[w].add(_),l[I].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,w=A.length;P<w;++P){const I=A[P],D=I.start,N=I.count;for(let k=D,B=Math.min(e.count,D+N);k<B;k+=3)S(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const x=new Q,b=new Q,M=new Q,p=new Q;function y(P){M.fromBufferAttribute(i,P),p.copy(M);const w=o[P];x.copy(w),x.sub(M.multiplyScalar(M.dot(w))).normalize(),x.lengthSq()===0&&(Math.abs(p.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(p,x).normalize()),b.crossVectors(p,w);const D=b.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,w=n.count;P<w;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vs(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const i=new Q,s=new Q,a=new Q,o=new Q,l=new Q,c=new Q,u=new Q,d=new Q;if(e)for(let f=0,h=e.count;f<h;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let h=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*u;for(let _=0;_<u;_++)f[g++]=c[h++]}return new vs(f,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ps,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const iu=new Q,Wv=new Q,Xv=new Ye;class Ar{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=iu.subVectors(n,t).cross(Wv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(iu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Xv.getNormalMatrix(e),i=this.coplanarPoint(iu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Yv=0;class mc extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=so,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vm,this.blendDst=Wm,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uc,this.stencilZFail=Uc,this.stencilZPass=Uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ar().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ji=new Q,ru=new Q,el=new Q,tl=new Q;class qv{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ru.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(ru);const s=e.distanceTo(t)*.5,a=-this.direction.dot(el),o=tl.dot(this.direction),l=-tl.dot(el),c=tl.lengthSq(),u=Math.abs(1-a*a);let d,f,h,g;if(u>0)if(d=a*l-o,f=a*o-l,g=s*u,d>=0)if(f>=-g)if(f<=g){const v=1/u;d*=v,f*=v,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ru).addScaledVector(el,f),h}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const n=Ji.dot(this.direction),i=Ji.dot(Ji)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,i,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,_=n.x-a.x,S=n.y-a.y,A=n.z-a.z,x=Math.abs(l),b=Math.abs(c),M=Math.abs(u);let p,y,P,w,I,D,N,k,B,W,U,Y;if(x>=b&&x>=M?(P=l,D=d,B=g,Y=_,l>=0?(p=c,y=u,w=f,I=h,N=v,k=m,W=S,U=A):(p=u,y=c,w=h,I=f,N=m,k=v,W=A,U=S)):b>=M?(P=c,D=f,B=v,Y=S,c>=0?(p=u,y=l,w=h,I=d,N=m,k=g,W=A,U=_):(p=l,y=u,w=d,I=h,N=g,k=m,W=_,U=A)):(P=u,D=h,B=m,Y=A,u>=0?(p=l,y=c,w=d,I=f,N=g,k=v,W=_,U=S):(p=c,y=l,w=f,I=d,N=v,k=g,W=S,U=_)),P===0)return null;const z=p/P,C=y/P,ae=1/P,ve=w-z*D,ze=I-C*D,$=N-z*B,de=k-C*B,Me=W-z*Y,Te=U-C*Y,pe=Me*de-Te*$,De=ve*Te-ze*Me,vt=$*ze-de*ve;if(i){if(pe<0||De<0||vt<0)return null}else if((pe<0||De<0||vt<0)&&(pe>0||De>0||vt>0))return null;const Ae=pe+De+vt;if(Ae===0)return null;const Xe=ae*(pe*D+De*B+vt*Y);return(Ae>0?Xe<0:Xe>0)?null:this.at(Xe/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $v extends mc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=Xm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pd=new $t,ts=new qv,nl=new ch,Ld=new Q,il=new Q,rl=new Q,sl=new Q,Dd=new Q,Nd=new Q,Id=new Q,al=new st,ol=new st,ll=new st,su=new Pt,cl=new Pt,Ud=new Q,ul=new Q;class Vr extends vr{constructor(e=new Ps,t=new $v){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const i=this.geometry,s=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(a&&l){cl.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(su.fromBufferAttribute(a[c],t),o?cl.addScaledVector(su,d):cl.addScaledVector(su.sub(n),d))}n.add(cl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(nl.containsPoint(ts.origin)===!1&&(ts.intersectSphere(nl,Ld)===null||ts.origin.distanceToSquared(Ld)>(e.far-e.near)**2))&&(Pd.copy(s).invert(),ts.copy(e.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],_=a[m.materialIndex],S=Math.max(m.start,h.start),A=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let x=S,b=A;x<b;x+=3){const M=o.getX(x),p=o.getX(x+1),y=o.getX(x+2);i=fl(this,_,e,n,c,u,d,M,p,y),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=g,_=v;m<_;m+=3){const S=o.getX(m),A=o.getX(m+1),x=o.getX(m+2);i=fl(this,a,e,n,c,u,d,S,A,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],_=a[m.materialIndex],S=Math.max(m.start,h.start),A=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let x=S,b=A;x<b;x+=3){const M=x,p=x+1,y=x+2;i=fl(this,_,e,n,c,u,d,M,p,y),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=g,_=v;m<_;m+=3){const S=m,A=m+1,x=m+2;i=fl(this,a,e,n,c,u,d,S,A,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Kv(r,e,t,n,i,s,a,o){let l;if(e.side===Xn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===ys,o),l===null)return null;ul.copy(o),ul.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(ul);return c<t.near||c>t.far?null:{distance:c,point:ul.clone(),object:r}}function fl(r,e,t,n,i,s,a,o,l,c){r.getVertexAttribute("position",o,il),r.getVertexAttribute("position",l,rl),r.getVertexAttribute("position",c,sl);const u=Kv(r,e,t,n,il,rl,sl,Ud);if(u){const d=new Q;Rr.getBarycoord(Ud,il,rl,sl,d),i&&(r.getVertexAttribute("uv",o,al),r.getVertexAttribute("uv",l,ol),r.getVertexAttribute("uv",c,ll),u.uv=new st().addScaledVector(al,d.x).addScaledVector(ol,d.y).addScaledVector(ll,d.z)),s&&(r.getVertexAttribute("uv1",o,al),r.getVertexAttribute("uv1",l,ol),r.getVertexAttribute("uv1",c,ll),u.uv1=new st().addScaledVector(al,d.x).addScaledVector(ol,d.y).addScaledVector(ll,d.z)),a&&(r.getVertexAttribute("normal",o,Dd),r.getVertexAttribute("normal",l,Nd),r.getVertexAttribute("normal",c,Id),u.normal=new Q().addScaledVector(Dd,d.x).addScaledVector(Nd,d.y).addScaledVector(Id,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new Q,materialIndex:0};Rr.getNormal(il,rl,sl,f.normal),u.face=f,u.barycoord=d}return u}class m0 extends Rn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Gt,u=Gt,d,f){super(null,a,o,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ns=new ch,Qv=new st(.5,.5),hl=new Q;class sc{constructor(e=new Ar,t=new Ar,n=new Ar,i=new Ar,s=new Ar,a=new Ar){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],g=s[8],v=s[9],m=s[10],_=s[11],S=s[12],A=s[13],x=s[14],b=s[15];if(i[0].setComponents(c-a,h-u,_-g,b-S).normalize(),i[1].setComponents(c+a,h+u,_+g,b+S).normalize(),i[2].setComponents(c+o,h+d,_+v,b+A).normalize(),i[3].setComponents(c-o,h-d,_-v,b-A).normalize(),n)i[4].setComponents(l,f,m,x).normalize(),i[5].setComponents(c-l,h-f,_-m,b-x).normalize();else if(i[4].setComponents(c-l,h-f,_-m,b-x).normalize(),t===Ai)i[5].setComponents(c+l,h+f,_+m,b+x).normalize();else if(t===ic)i[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);const t=Qv.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(hl.x=i.normal.x>0?e.max.x:e.min.x,hl.y=i.normal.y>0?e.max.y:e.min.y,hl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fd=new $t;class uh{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const s=t[i];Fd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new sc),n[i].setFromProjectionMatrix(Fd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new sc),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new uh().copy(this)}}class _0 extends Rn{constructor(e=[],t=Gr,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zv extends Rn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sa extends Rn{constructor(e,t,n=Yi,i,s,a,o=Gt,l=Gt,c,u=gr,d=1){if(u!==gr&&u!==rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class g0 extends Sa{constructor(e,t=Yi,n=Gr,i,s,a=Gt,o=Gt,l,c=gr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class v0 extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bo extends Ps{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,h=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new pr(c,3)),this.setAttribute("normal",new pr(u,3)),this.setAttribute("uv",new pr(d,2));function g(v,m,_,S,A,x,b,M,p,y,P){const w=x/p,I=b/y,D=x/2,N=b/2,k=M/2,B=p+1,W=y+1;let U=0,Y=0;const z=new Q;for(let C=0;C<W;C++){const ae=C*I-N;for(let ve=0;ve<B;ve++){const ze=ve*w-D;z[v]=ze*S,z[m]=ae*A,z[_]=k,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[_]=M>0?1:-1,u.push(z.x,z.y,z.z),d.push(ve/p),d.push(1-C/y),U+=1}}for(let C=0;C<y;C++)for(let ae=0;ae<p;ae++){const ve=f+ae+B*C,ze=f+ae+B*(C+1),$=f+(ae+1)+B*(C+1),de=f+(ae+1)+B*C;l.push(ve,ze,de),l.push(ze,$,de),Y+=6}o.addGroup(h,Y,P),h+=Y,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wo extends Ps{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,f=t/l,h=[],g=[],v=[],m=[];for(let _=0;_<u;_++){const S=_*f-a;for(let A=0;A<c;A++){const x=A*d-s;g.push(x,-S,0),v.push(0,0,1),m.push(A/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<o;S++){const A=S+c*_,x=S+c*(_+1),b=S+1+c*(_+1),M=S+1+c*_;h.push(A,x,M),h.push(x,b,M)}this.setIndex(h),this.setAttribute("position",new pr(g,3)),this.setAttribute("normal",new pr(v,3)),this.setAttribute("uv",new pr(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ma(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(Od(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Od(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(r){const e={};for(let t=0;t<r.length;t++){const n=Ma(r[t]);for(const i in n)e[i]=n[i]}return e}function Od(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Jv(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function x0(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const jv={clone:Ma,merge:Dn};var ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wr extends mc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ex,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ma(e.uniforms),this.uniformsGroups=Jv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(i.value);break;case"v2":this.uniforms[n].value=new st().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class nx extends Wr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ix extends mc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rx extends mc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const dl=new Q,pl=new Ta,Di=new Q;class fh extends vr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,pl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dl,pl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Di.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const br=new Q,Bd=new st,kd=new st;class Fi extends fh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sf*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,kd),t.subVectors(kd,Bd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sx extends fh{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qs=-90,$s=1;class hh extends vr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Fi(qs,$s,e,t);i.layers=this.layers,this.add(i);const s=new Fi(qs,$s,e,t);s.layers=this.layers,this.add(s);const a=new Fi(qs,$s,e,t);a.layers=this.layers,this.add(a);const o=new Fi(qs,$s,e,t);o.layers=this.layers,this.add(o);const l=new Fi(qs,$s,e,t);l.layers=this.layers,this.add(l);const c=new Fi(qs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ic)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ax extends Fi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ar=ox();function ox(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function lx(r){Math.abs(r)>65504&&We("DataUtils.toHalfFloat(): Value out of range."),r=tt(r,-65504,65504),ar.floatView[0]=r;const e=ar.uint32View[0],t=e>>23&511;return ar.baseTable[t]+((e&8388607)>>ar.shiftTable[t])}function cx(r){const e=r>>10;return ar.uint32View[0]=ar.mantissaTable[ar.offsetTable[e]+(r&1023)]+ar.exponentTable[e],ar.floatView[0]}class ux{static toHalfFloat(e){return lx(e)}static fromHalfFloat(e){return cx(e)}}function zd(r,e,t,n){const i=fx(n);switch(t){case r0:return r*e;case ih:return r*e/i.components*i.byteLength;case rh:return r*e/i.components*i.byteLength;case Ts:return r*e*2/i.components*i.byteLength;case sh:return r*e*2/i.components*i.byteLength;case s0:return r*e*3/i.components*i.byteLength;case Hi:return r*e*4/i.components*i.byteLength;case ah:return r*e*4/i.components*i.byteLength;case Il:case Ul:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Fl:case Ol:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wu:case Yu:return Math.max(r,16)*Math.max(e,8)/4;case Vu:case Xu:return Math.max(r,8)*Math.max(e,8)/2;case qu:case $u:case Qu:case Zu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ku:case ec:case Ju:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ju:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ef:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case tf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case nf:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case rf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case sf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case af:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case of:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case lf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case cf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case uf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ff:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case hf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case df:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case pf:case mf:case _f:return Math.ceil(r/4)*Math.ceil(e/4)*16;case gf:case vf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case tc:case xf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fx(r){switch(r){case mi:case e0:return{byteLength:1,components:1};case So:case t0:case Ci:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case Yi:case eh:case wi:return{byteLength:4,components:1};case n0:case i0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jf}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function S0(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function hx(r){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,f=u.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=r.HALF_FLOAT;else if(u instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=r.SHORT;else if(u instanceof Uint32Array)g=r.UNSIGNED_INT;else if(u instanceof Int32Array)g=r.INT;else if(u instanceof Int8Array)g=r.BYTE;else if(u instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){const d=c.array,f=c.updateRanges;if(r.bindBuffer(u,l),f.length===0)r.bufferSubData(u,0,d);else{f.sort(i);let h=0;for(let g=1;g<f.length;g++){const v=f[h],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++h,f[h]=m)}f.length=h+1;for(let g=0,v=f.length;g<v;g++){const m=f[g];r.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r1=`#ifdef USE_ANISOTROPY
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,u1=`uniform sampler2D dfgLUT;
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
}`,f1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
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
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,eS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tS=`#ifdef USE_SKINNING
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
#endif`,nS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aS=`#ifdef USE_TRANSMISSION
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
#endif`,oS=`#ifdef USE_TRANSMISSION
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
#endif`,lS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dS=`uniform sampler2D t2D;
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
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mS=`uniform float backgroundBlurriness;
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
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`#include <common>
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
}`,xS=`#if DEPTH_PACKING == 3200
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
}`,SS=`#define DISTANCE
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
}`,MS=`#define DISTANCE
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
}`,yS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ES=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TS=`uniform float scale;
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
}`,bS=`uniform vec3 diffuse;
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
}`,wS=`#include <common>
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
}`,AS=`uniform vec3 diffuse;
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
}`,RS=`#define LAMBERT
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
}`,CS=`#define LAMBERT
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
}`,PS=`#define MATCAP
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
}`,LS=`#define MATCAP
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
}`,DS=`#define NORMAL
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
}`,NS=`#define NORMAL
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
}`,IS=`#define PHONG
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
}`,US=`#define PHONG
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
}`,FS=`#define STANDARD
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
}`,OS=`#define STANDARD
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
}`,BS=`#define TOON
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
}`,kS=`#define TOON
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
}`,zS=`uniform float size;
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
}`,HS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,VS=`uniform vec3 color;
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
}`,WS=`uniform float rotation;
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
}`,XS=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:dx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:_x,alphatest_fragment:gx,alphatest_pars_fragment:vx,aomap_fragment:xx,aomap_pars_fragment:Sx,batching_pars_vertex:Mx,batching_vertex:yx,begin_vertex:Ex,beginnormal_vertex:Tx,bsdfs:bx,iridescence_fragment:wx,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Nx,color_pars_vertex:Ix,color_vertex:Ux,common:Fx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:kx,emissivemap_fragment:zx,emissivemap_pars_fragment:Hx,colorspace_fragment:Gx,colorspace_pars_fragment:Vx,envmap_fragment:Wx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:Yx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:r1,envmap_vertex:$x,fog_vertex:Kx,fog_pars_vertex:Qx,fog_fragment:Zx,fog_pars_fragment:Jx,gradientmap_pars_fragment:jx,lightmap_pars_fragment:e1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:s1,lights_toon_pars_fragment:a1,lights_phong_fragment:o1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:u1,lights_fragment_begin:f1,lights_fragment_maps:h1,lights_fragment_end:d1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:v1,map_fragment:x1,map_pars_fragment:S1,map_particle_fragment:M1,map_particle_pars_fragment:y1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:T1,morphinstance_vertex:b1,morphcolor_vertex:w1,morphnormal_vertex:A1,morphtarget_pars_vertex:R1,morphtarget_vertex:C1,normal_fragment_begin:P1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:N1,normal_vertex:I1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:k1,opaque_fragment:z1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:V1,dithering_fragment:W1,dithering_pars_fragment:X1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:Z1,skinbase_vertex:J1,skinning_pars_vertex:j1,skinning_vertex:eS,skinnormal_vertex:tS,specularmap_fragment:nS,specularmap_pars_fragment:iS,tonemapping_fragment:rS,tonemapping_pars_fragment:sS,transmission_fragment:aS,transmission_pars_fragment:oS,uv_pars_fragment:lS,uv_pars_vertex:cS,uv_vertex:uS,worldpos_vertex:fS,background_vert:hS,background_frag:dS,backgroundCube_vert:pS,backgroundCube_frag:mS,cube_vert:_S,cube_frag:gS,depth_vert:vS,depth_frag:xS,distance_vert:SS,distance_frag:MS,equirect_vert:yS,equirect_frag:ES,linedashed_vert:TS,linedashed_frag:bS,meshbasic_vert:wS,meshbasic_frag:AS,meshlambert_vert:RS,meshlambert_frag:CS,meshmatcap_vert:PS,meshmatcap_frag:LS,meshnormal_vert:DS,meshnormal_frag:NS,meshphong_vert:IS,meshphong_frag:US,meshphysical_vert:FS,meshphysical_frag:OS,meshtoon_vert:BS,meshtoon_frag:kS,points_vert:zS,points_frag:HS,shadow_vert:GS,shadow_frag:VS,sprite_vert:WS,sprite_frag:XS};class dh extends Vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _0(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bo(5,5,5),s=new Wr({name:"CubemapFromEquirect",uniforms:Ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:ua});s.uniforms.tEquirect.value=t;const a=new Vr(i,s),o=t.minFilter;return t.minFilter===va&&(t.minFilter=wn),new hh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class M0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hh(1,10,null),this._boxMesh=new Vr(new bo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gr||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ac(r,e,t){return new dh(r,{minFilter:va,generateMipmaps:e,type:Ci,colorSpace:Mo,depthBuffer:t})}function ba(r,e,t){return new Wr({name:r,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Xn,blending:ua,depthTest:!1,depthWrite:!1})}function Hd(r){return ba(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gd(r){return ba(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const YS=256,Vd=256,qS=512;class $S{constructor(e){this._cubeMapGenerator=new M0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Mf(6/s),16),YS),o=Math.min(2*a,Vd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ac(a,!1,!1),n.texture.minFilter=wn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=KS());const f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,i=e.mapping===Gr||e.mapping===Es?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Mf(i),Vd),qS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function KS(){return ba("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ee={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Oi={basic:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Dn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Dn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new mt(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Dn([Ee.points,Ee.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Dn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Dn([Ee.common,Ee.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Dn([Ee.sprite,Ee.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Dn([Ee.common,Ee.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Dn([Ee.lights,Ee.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Oi.physical={uniforms:Dn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const ml={r:0,b:0,g:0},QS=new $t,y0=new Ye;y0.set(-1,0,0,0,1,0,0,0,1);function ZS(r,e,t,n,i,s){const a=new mt(0);let o=i===!0?0:1,l,c,u=null,d=0,f=null,h=new WeakMap,g=null;function v(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){const p=M.mapping;(p===Gr||p===Es||p===Dl||p===Nl)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(b):M=e.get(M)}return M}function m(b){const M=b.background;let p=h.get(b);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},h.set(b,p));const y=b.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==y){const P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new $S(r)),p.renderTarget=g.fromTexture(M,y,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function _(b){let M=!1;const p=v(b);p===null?A(a,o):p&&p.isColor&&(A(p,1),M=!0);const y=r.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(b,M){const p=v(M);p&&p.isCubeTexture?(c===void 0&&(c=new Vr(new bo(1,1,1),new Wr({name:"BackgroundCubeMaterial",uniforms:Ma(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(QS.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(y0),c.material.toneMapped=at.getTransfer(p.colorSpace)!==St,(u!==p||d!==p.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,f=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Vr(new wo(2,2),new Wr({name:"BackgroundMaterial",uniforms:Ma(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=at.getTransfer(p.colorSpace)!==St,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,f=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function A(b,M){b.getRGB(ml,x0(r)),t.buffers.color.setClear(ml.r,ml.g,ml.b,M,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,A(a,o)},render:_,addToRenderList:S,dispose:x}}function JS(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(I,D,N,k,B){let W=!1;const U=d(I,k,N,D);s!==U&&(s=U,c(s.object)),W=h(I,k,N,B),W&&g(I,k,N,B),B!==null&&e.update(B,r.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(I,D,N,k),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return r.createVertexArray()}function c(I){return r.bindVertexArray(I)}function u(I){return r.deleteVertexArray(I)}function d(I,D,N,k){const B=k.wireframe===!0;let W=n[D.id];W===void 0&&(W={},n[D.id]=W);const U=I.isInstancedMesh===!0?I.id:0;let Y=W[U];Y===void 0&&(Y={},W[U]=Y);let z=Y[N.id];z===void 0&&(z={},Y[N.id]=z);let C=z[B];return C===void 0&&(C=f(l()),z[B]=C),C}function f(I){const D=[],N=[],k=[];for(let B=0;B<t;B++)D[B]=0,N[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:k,object:I,attributes:{},index:null}}function h(I,D,N,k){const B=s.attributes,W=D.attributes;let U=0;const Y=N.getAttributes();for(const z in Y)if(Y[z].location>=0){const ae=B[z];let ve=W[z];if(ve===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(ve=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(ve=I.instanceColor)),ae===void 0||ae.attribute!==ve||ve&&ae.data!==ve.data)return!0;U++}return s.attributesNum!==U||s.index!==k}function g(I,D,N,k){const B={},W=D.attributes;let U=0;const Y=N.getAttributes();for(const z in Y)if(Y[z].location>=0){let ae=W[z];ae===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));const ve={};ve.attribute=ae,ae&&ae.data&&(ve.data=ae.data),B[z]=ve,U++}s.attributes=B,s.attributesNum=U,s.index=k}function v(){const I=s.newAttributes;for(let D=0,N=I.length;D<N;D++)I[D]=0}function m(I){_(I,0)}function _(I,D){const N=s.newAttributes,k=s.enabledAttributes,B=s.attributeDivisors;N[I]=1,k[I]===0&&(r.enableVertexAttribArray(I),k[I]=1),B[I]!==D&&(r.vertexAttribDivisor(I,D),B[I]=D)}function S(){const I=s.newAttributes,D=s.enabledAttributes;for(let N=0,k=D.length;N<k;N++)D[N]!==I[N]&&(r.disableVertexAttribArray(N),D[N]=0)}function A(I,D,N,k,B,W,U){U===!0?r.vertexAttribIPointer(I,D,N,B,W):r.vertexAttribPointer(I,D,N,k,B,W)}function x(I,D,N,k){v();const B=k.attributes,W=N.getAttributes(),U=D.defaultAttributeValues;for(const Y in W){const z=W[Y];if(z.location>=0){let C=B[Y];if(C===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(C=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(C=I.instanceColor)),C!==void 0){const ae=C.normalized,ve=C.itemSize,ze=e.get(C);if(ze===void 0)continue;const $=ze.buffer,de=ze.type,Me=ze.bytesPerElement,Te=de===r.INT||de===r.UNSIGNED_INT||C.gpuType===eh;if(C.isInterleavedBufferAttribute){const pe=C.data,De=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,vt=C.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ae=0;Ae<z.locationSize;Ae++)_(z.location+Ae,pe.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)m(z.location+Ae);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Ae=0;Ae<z.locationSize;Ae++)A(z.location+Ae,ve/z.locationSize,de,ae,De*Me,(vt+ve/z.locationSize*Ae)*Me,Te)}else{if(C.isInstancedBufferAttribute){for(let pe=0;pe<z.locationSize;pe++)_(z.location+pe,C.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let pe=0;pe<z.locationSize;pe++)m(z.location+pe);r.bindBuffer(r.ARRAY_BUFFER,$);for(let pe=0;pe<z.locationSize;pe++)A(z.location+pe,ve/z.locationSize,de,ae,ve*Me,ve/z.locationSize*pe*Me,Te)}}else if(U!==void 0){const ae=U[Y];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(z.location,ae);break;case 3:r.vertexAttrib3fv(z.location,ae);break;case 4:r.vertexAttrib4fv(z.location,ae);break;default:r.vertexAttrib1fv(z.location,ae)}}}}S()}function b(){P();for(const I in n){const D=n[I];for(const N in D){const k=D[N];for(const B in k){const W=k[B];for(const U in W)u(W[U].object),delete W[U];delete k[B]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;const D=n[I.id];for(const N in D){const k=D[N];for(const B in k){const W=k[B];for(const U in W)u(W[U].object),delete W[U];delete k[B]}}delete n[I.id]}function p(I){for(const D in n){const N=n[D];for(const k in N){const B=N[k];if(B[I.id]===void 0)continue;const W=B[I.id];for(const U in W)u(W[U].object),delete W[U];delete B[I.id]}}}function y(I){for(const D in n){const N=n[D],k=I.isInstancedMesh===!0?I.id:0,B=N[k];if(B!==void 0){for(const W in B){const U=B[W];for(const Y in U)u(U[Y].object),delete U[Y];delete B[W]}delete N[k],Object.keys(N).length===0&&delete n[D]}}}function P(){w(),a=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function jS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function eM(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(p){return!(p!==Hi&&n.convert(p)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const y=p===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==mi&&p!==wi&&!y&&n.convert(p)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),A=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:x,maxSamples:b,samples:M}}function tM(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Ar,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,_=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?u(null):c();else{const S=s?0:n,A=S*4;let x=_.clippingState||null;l.value=x,x=u(g,f,A,h);for(let b=0;b!==A;++b)x[b]=t[b];_.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const _=h+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<_)&&(m=new Float32Array(_));for(let A=0,x=h;A!==v;++A,x+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Wd=256,nM=3,iM=20,E0=256,T0=16,rM=3,sM=new Q,aM=new mt;class oc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new M0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=sM}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(aM));const m=new hh(n,i,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wd,Mf(e))}_fromTexture(e,t){e.mapping===Gr||e.mapping===Es?this._setSize(e.image.length===0?Wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=ac(e,!1,!1),n=Math.log2(e)-nM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oM(),this._integrationMaterial=lM());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/T0);for(let a=0;a<=n;a++){const o=oc.lodToRoughness(a,n);if(a>n-rM)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(E0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cM());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function oM(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${E0}u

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
	`)}function lM(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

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
	`)}function cM(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iM}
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
	`)}function uM(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Dl||h===Nl)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const v=new dh(g.height);return v.fromEquirectangularTexture(r,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,g=h===Dl||h===Nl,v=h===Gr||h===Es;if(g||v){let m=t.get(f);const _=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new oc(r)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const S=f.image;return g&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new oc(r)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===Dl?f.mapping=Gr:h===Nl&&(f.mapping=Es),f}function l(f){let h=0;const g=6;for(let v=0;v<g;v++)f[v]!==void 0&&h++;return h===g}function c(f){const h=f.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function fM(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&cr("WebGLRenderer: "+n+" extension not supported."),i}}}function hM(r,e,t,n){const i={},s=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);const v=s.get(g);v&&(e.remove(v),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){const v=g.attributes;for(const m in v)e.update(v[m],r.ARRAY_BUFFER)}function d(g){const v=g.index,m=g.attributes.position;let _=0;if(m===void 0)return;const S=v!==null?v.count:m.count-1,A=m.count>=65535?p0:d0,x=new A(Math.ceil(S/3)*6,1),b=x.array;if(v!==null){const p=v.array;_=v.version;for(let y=0,P=0;y<S;y+=3){const w=p[y+0],I=p[y+1],D=p[y+2];b[P++]=w,b[P++]=I,b[P++]=I,b[P++]=D,b[P++]=D,b[P++]=w}}else{_=m.version;for(let p=0,y=0;p<S;p+=3){const P=p+0,w=p+1,I=p+2;b[y++]=P,b[y++]=w,b[y++]=w,b[y++]=I,b[y++]=I,b[y++]=P}}x.version=_;const M=s.get(g);M&&e.remove(M),s.set(g,x)}function f(g){const v=s.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return s.get(g)}function h(){for(const g in i){const v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function dM(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,h){h!==0&&(r.drawElementsInstanced(n,f,s,d*a,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,h);let v=0;for(let m=0;m<h;m++)v+=f[m];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function pM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mM(r,e,t){const n=new WeakMap,i=new Pt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let w=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var h=w;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let b=o.attributes.position.count*x,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const p=new Float32Array(b*M*4*d),y=new u0(p,b,M,d);y.type=wi,y.needsUpdate=!0;const P=x*4;for(let I=0;I<d;I++){const D=_[I],N=S[I],k=A[I],B=b*M*4*I;for(let W=0;W<D.count;W++){const U=W*P;g===!0&&(i.fromBufferAttribute(D,W),p[B+U+0]=i.x,p[B+U+1]=i.y,p[B+U+2]=i.z,p[B+U+3]=0),v===!0&&(i.fromBufferAttribute(N,W),p[B+U+4]=i.x,p[B+U+5]=i.y,p[B+U+6]=i.z,p[B+U+7]=0),m===!0&&(i.fromBufferAttribute(k,W),p[B+U+8]=i.x,p[B+U+9]=i.y,p[B+U+10]=i.z,p[B+U+11]=k.itemSize===4?i.w:1)}}f={count:d,texture:y,size:new st(b,M)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function _M(r,e,t,n,i){let s=new WeakMap;function a(c){const u=i.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const gM={[Ym]:"LINEAR_TONE_MAPPING",[qm]:"REINHARD_TONE_MAPPING",[$m]:"CINEON_TONE_MAPPING",[Km]:"ACES_FILMIC_TONE_MAPPING",[Zm]:"AGX_TONE_MAPPING",[Jm]:"NEUTRAL_TONE_MAPPING",[Qm]:"CUSTOM_TONE_MAPPING"};function vM(r,e,t,n,i,s){const a=new Vi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ps;u.setAttribute("position",new pr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pr([0,2,0,0,2,0],2));const d=new nx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vr(u,d),h=new sx(-1,1,1,-1,0,1);let g=null,v=null,m=!1,_,S=null,A=[],x=!1,b=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),l!==null&&l.setSize(M,p);for(let y=0;y<A.length;y++){const P=A[y];P.setSize&&P.setSize(M,p)}},this.setEffects=function(M){A=M,x=A.length>0&&A[0].isRenderPass===!0;const p=a.width,y=a.height;A.length>0&&o===null&&(o=new Vi(p,y,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Vi(p,y,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const P=i===!0&&A.some(w=>w.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Sa(p,y),s===!0&&(c.format=rr,c.type=xa)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let w=0;w<A.length;w++){const I=A[w];I.setSize&&I.setSize(p,y),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,p){if(m||M.toneMapping===hr&&A.length===0)return!1;if(S=p,p!==null){const y=p.width,P=p.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return x===!1&&M.setRenderTarget(a),_=M.toneMapping,M.toneMapping=hr,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=_,m=!0;const p=performance.now(),y=(p-b)/1e3;b=p;let P=a,w=o;for(let I=0;I<A.length;I++){const D=A[I];D.enabled!==!1&&(D.render(M,w,P,y),D.needsSwap!==!1&&(P=w,w=w===o?l:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,d.defines={},at.getTransfer(g)===St&&(d.defines.SRGB_TRANSFER="");const I=gM[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(S),M.render(f,h),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const b0=new Rn,w0=new Sa(1,1),A0=new g0(1),R0=new u0,C0=new Lv,P0=new _0,Xd=[],Yd=[],qd=new Float32Array(16),$d=new Float32Array(9),Kd=new Float32Array(4);function wa(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Xd[i];if(s===void 0&&(s=new Float32Array(i),Xd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ln(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function cn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function _c(r,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function xM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function SM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2fv(this.addr,e),cn(t,e)}}function MM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;r.uniform3fv(this.addr,e),cn(t,e)}}function yM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4fv(this.addr,e),cn(t,e)}}function EM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Kd.set(n),r.uniformMatrix2fv(this.addr,!1,Kd),cn(t,n)}}function TM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;$d.set(n),r.uniformMatrix3fv(this.addr,!1,$d),cn(t,n)}}function bM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;qd.set(n),r.uniformMatrix4fv(this.addr,!1,qd),cn(t,n)}}function wM(r,e){const t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function AM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2iv(this.addr,e),cn(t,e)}}function RM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;r.uniform3iv(this.addr,e),cn(t,e)}}function CM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4iv(this.addr,e),cn(t,e)}}function PM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function LM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2uiv(this.addr,e),cn(t,e)}}function DM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;r.uniform3uiv(this.addr,e),cn(t,e)}}function NM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4uiv(this.addr,e),cn(t,e)}}function gc(r){return r.version===0&&(r.compareFunction=l0,r.needsUpdate=!0),r}function IM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=gc(w0):s=b0,t.setTexture2D(e||s,i)}function UM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||C0,i)}function FM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=gc(A0):s=P0,t.setTextureCube(e||s,i)}function OM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||R0,i)}function BM(r){switch(r){case 5126:return xM;case 35664:return SM;case 35665:return MM;case 35666:return yM;case 35674:return EM;case 35675:return TM;case 35676:return bM;case 5124:case 35670:return wM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return LM;case 36295:return DM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}function kM(r,e){r.uniform1fv(this.addr,e)}function zM(r,e){const t=wa(e,this.size,2);r.uniform2fv(this.addr,t)}function HM(r,e){const t=wa(e,this.size,3);r.uniform3fv(this.addr,t)}function GM(r,e){const t=wa(e,this.size,4);r.uniform4fv(this.addr,t)}function VM(r,e){const t=wa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function WM(r,e){const t=wa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function XM(r,e){const t=wa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function YM(r,e){r.uniform1iv(this.addr,e)}function qM(r,e){r.uniform2iv(this.addr,e)}function $M(r,e){r.uniform3iv(this.addr,e)}function KM(r,e){r.uniform4iv(this.addr,e)}function QM(r,e){r.uniform1uiv(this.addr,e)}function ZM(r,e){r.uniform2uiv(this.addr,e)}function JM(r,e){r.uniform3uiv(this.addr,e)}function jM(r,e){r.uniform4uiv(this.addr,e)}function e3(r,e,t){const n=this.cache,i=e.length,s=_c(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=gc(w0):a=b0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function t3(r,e,t){const n=this.cache,i=e.length,s=_c(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||C0,s[a])}function n3(r,e,t){const n=this.cache,i=e.length,s=_c(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=gc(A0):a=P0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function i3(r,e,t){const n=this.cache,i=e.length,s=_c(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||R0,s[a])}function r3(r){switch(r){case 5126:return kM;case 35664:return zM;case 35665:return HM;case 35666:return GM;case 35674:return VM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return YM;case 35667:case 35671:return qM;case 35668:case 35672:return $M;case 35669:case 35673:return KM;case 5125:return QM;case 36294:return ZM;case 36295:return JM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return t3;case 35680:case 36300:case 36308:case 36293:return n3;case 36289:case 36303:case 36311:case 36292:return i3}}class s3{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=BM(t.type)}}class a3{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r3(t.type)}}class o3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const au=/(\w+)(\])?(\[|\.)?/g;function Qd(r,e){r.seq.push(e),r.map[e.id]=e}function l3(r,e,t){const n=r.name,i=n.length;for(au.lastIndex=0;;){const s=au.exec(n),a=au.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Qd(t,c===void 0?new s3(o,r,e):new a3(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new o3(o),Qd(t,d)),t=d}}}class Bl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);l3(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Zd(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const c3=37297;let u3=0;function f3(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Jd=new Ye;function h3(r){at._getMatrix(Jd,at.workingColorSpace,r);const e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(r)){case nc:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function jd(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+f3(r.getShaderSource(e),o)}else return s}function d3(r,e){const t=h3(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const p3={[Ym]:"Linear",[qm]:"Reinhard",[$m]:"Cineon",[Km]:"ACESFilmic",[Zm]:"AgX",[Jm]:"Neutral",[Qm]:"Custom"};function m3(r,e){const t=p3[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _l=new Q;function _3(){at.getLuminanceCoefficients(_l);const r=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g3(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function v3(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x3(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Ya(r){return r!==""}function ep(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S3=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(r){return r.replace(S3,M3)}function M3(r,e){const t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yf(t)}const y3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(r){return r.replace(y3,E3)}function E3(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ip(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const T3={[Ll]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function b3(r){return T3[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const w3={[Es]:"ENVMAP_MODE_REFRACTION"};function A3(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":w3[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const R3={[Xm]:"ENVMAP_BLENDING_MULTIPLY",[ov]:"ENVMAP_BLENDING_MIX",[lv]:"ENVMAP_BLENDING_ADD"};function C3(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":R3[r.combine]||"ENVMAP_BLENDING_NONE"}function P3(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=b3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=A3(t),d=C3(t),f=g3(t),h=v3(s),g=i.createProgram();let v,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ya).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(v=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?qe.tonemapping_pars_fragment:"",t.toneMapping!==hr?m3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,d3("linearToOutputTexel",t.outputColorSpace),_3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),a=yf(a),a=ep(a,t),a=tp(a,t),o=yf(o),o=ep(o,t),o=tp(o,t),a=np(a),o=np(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=_+v+a,A=_+m+o,x=Zd(i,i.VERTEX_SHADER,S),b=Zd(i,i.FRAGMENT_SHADER,A);i.attachShader(g,x),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function M(w){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(x)||"",N=i.getShaderInfoLog(b)||"",k=I.trim(),B=D.trim(),W=N.trim();let U=!0,Y=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,x,b);else{const z=jd(i,x,"vertex"),C=jd(i,b,"fragment");pt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+z+`
`+C)}else k!==""?We("WebGLProgram: Program Info Log:",k):(B===""||W==="")&&(Y=!1);Y&&(w.diagnostics={runnable:U,programLog:k,vertexShader:{log:B,prefix:v},fragmentShader:{log:W,prefix:m}})}i.deleteShader(x),i.deleteShader(b),p=new Bl(i,g),y=x3(i,g)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(g,c3)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=b,this}let L3=0;class D3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new N3(e),t.set(e,n)),n}}class N3{constructor(e){this.id=L3++,this.code=e,this.usedTimes=0}}function I3(r){return r===Ts||r===ec||r===tc}function U3(r,e,t,n,i,s){const a=new f0,o=new D3,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,y,P,w,I,D){const N=w.fog,k=I.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,U=e.get(p.envMap||B,W),Y=f[p.type];let z=n.precision;p.precision!==null&&(z=n.getMaxPrecision(p.precision),z!==p.precision&&We("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));const C=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=C!==void 0?C.length:0;let ve=0;k.morphAttributes.position!==void 0&&(ve=1),k.morphAttributes.normal!==void 0&&(ve=2),k.morphAttributes.color!==void 0&&(ve=3);let ze,$,de,Me;if(Y){const ee=Oi[Y];ze=ee.vertexShader,$=ee.fragmentShader}else{ze=p.vertexShader,$=p.fragmentShader;const ee=o.getVertexShaderStage(p),ge=o.getFragmentShaderStage(p);o.update(p,ee,ge),de=ee.id,Me=ge.id}const Te=r.getRenderTarget(),pe=r.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,vt=I.isBatchedMesh===!0,Ae=!!p.map,Xe=!!p.matcap,Ue=!!U,Fe=Ue&&U.isPMREMTexture===!0,ut=!!p.aoMap,nt=!!p.lightMap,K=!!p.bumpMap&&p.wireframe===!1,je=!!p.normalMap,Wt=!!p.displacementMap,At=!!p.emissiveMap,it=!!p.metalnessMap,Bt=!!p.roughnessMap,Xt=p.anisotropy>0,O=p.clearcoat>0,ht=p.diffuseRoughness>0,lt=p.dispersion>0,Ve=p.retroreflectivity>0,fe=p.iridescence>0,ft=p.sheen>0,Ie=p.transmission>0,ke=Xt&&!!p.anisotropyMap,R=O&&!!p.clearcoatMap,E=O&&!!p.clearcoatNormalMap,H=O&&!!p.clearcoatRoughnessMap,re=ht&&!!p.diffuseRoughnessMap,te=fe&&!!p.iridescenceMap,he=fe&&!!p.iridescenceThicknessMap,me=ft&&!!p.sheenColorMap,V=ft&&!!p.sheenRoughnessMap,J=!!p.specularMap,ue=!!p.specularColorMap,ye=!!p.specularIntensityMap,L=Ie&&!!p.transmissionMap,Z=Ie&&!!p.thicknessMap,se=!!p.gradientMap,le=!!p.alphaMap,_e=p.alphaTest>0,ne=!!p.alphaHash,ce=!!p.extensions;let j=hr;p.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(j=r.toneMapping);const ie=Fe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,oe={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:ze,fragmentShader:$,defines:p.defines,customVertexShaderID:de,customFragmentShaderID:Me,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:vt,batchingColor:vt&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,outputColorSpace:Te===null?r.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ae,matcap:Xe,envMap:Ue,envMapMode:Ue&&U.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?ie.length-1:null,envMapSize:Fe?ie[0].width:null,aoMap:ut,lightMap:nt,bumpMap:K,normalMap:je,displacementMap:Wt,emissiveMap:At,normalMapObjectSpace:je&&p.normalMapType===fv,normalMapTangentSpace:je&&p.normalMapType===md,packedNormalMap:je&&p.normalMapType===md&&I3(p.normalMap.format),metalnessMap:it,roughnessMap:Bt,anisotropy:Xt,anisotropyMap:ke,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:ht,diffuseRoughnessMap:re,dispersion:lt,retroreflection:Ve,iridescence:fe,iridescenceMap:te,iridescenceThicknessMap:he,sheen:ft,sheenColorMap:me,sheenRoughnessMap:V,specularMap:J,specularColorMap:ue,specularIntensityMap:ye,transmission:Ie,transmissionMap:L,thicknessMap:Z,gradientMap:se,opaque:p.transparent===!1&&p.blending===so&&p.alphaToCoverage===!1,alphaMap:le,alphaTest:_e,alphaHash:ne,combine:p.combine,mapUv:Ae&&h(p.map.channel),aoMapUv:ut&&h(p.aoMap.channel),lightMapUv:nt&&h(p.lightMap.channel),bumpMapUv:K&&h(p.bumpMap.channel),normalMapUv:je&&h(p.normalMap.channel),displacementMapUv:Wt&&h(p.displacementMap.channel),emissiveMapUv:At&&h(p.emissiveMap.channel),metalnessMapUv:it&&h(p.metalnessMap.channel),roughnessMapUv:Bt&&h(p.roughnessMap.channel),anisotropyMapUv:ke&&h(p.anisotropyMap.channel),clearcoatMapUv:R&&h(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(p.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(p.iridescenceMap.channel),iridescenceThicknessMapUv:he&&h(p.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(p.sheenColorMap.channel),sheenRoughnessMapUv:V&&h(p.sheenRoughnessMap.channel),specularMapUv:J&&h(p.specularMap.channel),specularColorMapUv:ue&&h(p.specularColorMap.channel),specularIntensityMapUv:ye&&h(p.specularIntensityMap.channel),transmissionMapUv:L&&h(p.transmissionMap.channel),thicknessMapUv:Z&&h(p.thicknessMap.channel),alphaMapUv:le&&h(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(je||Xt),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Ae||le),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&je===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ve,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ee=>ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:j,decodeVideoTexture:Ae&&p.map.isVideoTexture===!0&&at.getTransfer(p.map.colorSpace)===St,decodeVideoTextureEmissive:At&&p.emissiveMap.isVideoTexture===!0&&at.getTransfer(p.emissiveMap.colorSpace)===St,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ir,flipSided:p.side===Xn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ce&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&p.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function v(p){const y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(const P in p.defines)y.push(P),y.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(m(y,p),_(y,p)),y.push(p.customProgramCacheKey),y.join()}function m(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function _(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){const y=f[p.type];let P;if(y){const w=Oi[y];P=jv.clone(w.uniforms)}else P=p.uniforms;return P}function A(p,y){let P=u.get(y);return P!==void 0?++P.usedTimes:(P=new P3(r,y,p,i),c.push(P),u.set(y,P)),P}function x(p){if(--p.usedTimes===0){const y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function b(p){o.remove(p)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:A,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:M}}function F3(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function O3(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function rp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function sp(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,g,v,m,_){let S=r[e];return S===void 0?(S={id:f.id,object:f,geometry:h,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:_},r[e]=S):(S.id=f.id,S.object=f,S.geometry=h,S.material=g,S.materialVariant=a(f),S.groupOrder=v,S.renderOrder=f.renderOrder,S.z=m,S.group=_),e++,S}function l(f,h,g,v,m,_,S){S.reversedDepth===!0&&(m=-m);const A=o(f,h,g,v,m,_);g.transmission>0?n.push(A):g.transparent===!0?i.push(A):t.push(A)}function c(f,h,g,v,m,_){const S=o(f,h,g,v,m,_);g.transmission>0?n.unshift(S):g.transparent===!0?i.unshift(S):t.unshift(S)}function u(f,h){t.length>1&&t.sort(f||O3),n.length>1&&n.sort(h||rp),i.length>1&&i.sort(h||rp)}function d(){for(let f=e,h=r.length;f<h;f++){const g=r[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function B3(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new sp,r.set(n,[a])):i>=s.length?(a=new sp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function k3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new mt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[e.id]=t,t}}}function z3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let H3=0;function G3(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function V3(r){const e=new k3,t=z3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Q,s=new $t,a=new $t;function o(c){let u=0,d=0,f=0,h=0,g=0,v=0,m=0,_=0,S=0,A=0,x=0,b=0,M=0,p=0,y=0,P=0;c.sort(G3);for(let I=0,D=c.length;I<D;I++){const N=c[I],k=N.color,B=N.intensity,W=N.distance;let U=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ts?U=N.shadow.map.texture:U=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=k.r*B,d+=k.g*B,f+=k.b*B;else if(N.isSunLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const z=N.shadow,C=t.get(N);C.shadowIntensity=z.intensity,C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=C,n.sunShadowMap[g]=U;const ae=z.getViewportCount();for(let ve=0;ve<ae;ve++)n.sunShadowMatrix[v+ve]=z.getMatrix(ve),n.sunShadowCascade[v+ve]=z._cascadeData[ve];v+=ae,g++}n.sun[h]=Y,h++}else if(N.isDirectionalLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const z=N.shadow,C=t.get(N);C.shadowIntensity=z.intensity,C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,n.directionalShadow[m]=C,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=N.shadow.matrix,b++}n.directional[m]=Y,m++}else if(N.isSpotLight){const Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(k).multiplyScalar(B),Y.distance=W,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[S]=Y;const z=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,z.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[S]=z.matrix,N.castShadow){const C=t.get(N);C.shadowIntensity=z.intensity,C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,n.spotShadow[S]=C,n.spotShadowMap[S]=U,p++}S++}else if(N.isRectAreaLight){const Y=e.get(N);Y.color.copy(k).multiplyScalar(B),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=Y,A++}else if(N.isPointLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const z=N.shadow,C=t.get(N);C.shadowIntensity=z.intensity,C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,C.shadowCameraNear=z.camera.near,C.shadowCameraFar=z.camera.far,n.pointShadow[_]=C,n.pointShadowMap[_]=U,n.pointShadowMatrix[_]=N.shadow.matrix,M++}n.point[_]=Y,_++}else if(N.isHemisphereLight){const Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(B),Y.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[x]=Y,x++}}A>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const w=n.hash;(w.sunLength!==h||w.directionalLength!==m||w.pointLength!==_||w.spotLength!==S||w.rectAreaLength!==A||w.hemiLength!==x||w.numSunShadows!==g||w.numDirectionalShadows!==b||w.numPointShadows!==M||w.numSpotShadows!==p||w.numSpotMaps!==y)&&(n.sun.length=h,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=_,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,w.sunLength=h,w.directionalLength=m,w.pointLength=_,w.spotLength=S,w.rectAreaLength=A,w.hemiLength=x,w.numSunShadows=g,w.numDirectionalShadows=b,w.numPointShadows=M,w.numSpotShadows=p,w.numSpotMaps=y,n.version=H3++)}function l(c,u){let d=0,f=0,h=0,g=0,v=0,m=0;const _=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const x=c[S];if(x.isSunLight){const b=n.sun[d];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(_),d++}else if(x.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(_),f++}else if(x.isSpotLight){const b=n.spot[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(_),g++}else if(x.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),a.identity(),s.copy(x.matrixWorld),s.premultiply(_),a.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),h++}else if(x.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function ap(r){const e=new V3(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function W3(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new ap(r),e.set(i,[o])):s>=a.length?(o=new ap(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const X3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y3=`uniform sampler2D shadow_pass;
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
}`,q3=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],$3=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],op=new $t,Fa=new Q,ou=new Q;function K3(r,e,t){let n=new sc;const i=new st,s=new st,a=new Pt,o=new ix,l=new rx,c={},u=t.maxTextureSize,d={[ys]:Xn,[Xn]:ys,[ir]:ir},f=new Wr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:X3,fragmentShader:Y3}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new Ps;g.setAttribute("position",new vs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Vr(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let _=this.type;this.render=function(M,p,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Gg&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ll);const P=r.getRenderTarget(),w=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),D=r.state;D.setBlending(ua),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=_!==this.type;N&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(B=>B.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,B=M.length;k<B;k++){const W=M[k],U=W.shadow;if(U===void 0){We("WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const Y=U.getFrameExtents();i.multiply(Y),s.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/Y.x),i.x=s.x*Y.x,U.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/Y.y),i.y=s.y*Y.y,U.mapSize.y=s.y));const z=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Xa){if(W.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Vi(i.x,i.y,{format:Ts,type:Ci,minFilter:wn,magFilter:wn,generateMipmaps:!1}),U.map.texture.name=W.name+".shadowMap",U.map.depthTexture=new Sa(i.x,i.y,wi),U.map.depthTexture.name=W.name+".shadowMapDepth",U.map.depthTexture.format=gr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Gt,U.map.depthTexture.magFilter=Gt}else W.isPointLight?(U.map=new dh(i.x),U.map.depthTexture=new g0(i.x,Yi)):(U.map=new Vi(i.x,i.y),U.map.depthTexture=new Sa(i.x,i.y,Yi)),U.map.depthTexture.name=W.name+".shadowMap",U.map.depthTexture.format=gr,this.type===Ll?(U.map.depthTexture.compareFunction=z?o0:a0,U.map.depthTexture.minFilter=wn,U.map.depthTexture.magFilter=wn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Gt,U.map.depthTexture.magFilter=Gt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);const C=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();W.isPointLight!==!0&&U.updateMatrices(W,y);const ae=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let ve=0;ve<C;ve++){const ze=U.getCamera(ve);if(W.isPointLight){const $=U.camera,de=U.matrix,Me=W.distance||$.far;Me!==$.far&&($.far=Me,$.updateProjectionMatrix()),Fa.setFromMatrixPosition(W.matrixWorld),$.position.copy(Fa),ou.copy($.position),ou.add(q3[ve]),$.up.copy($3[ve]),$.lookAt(ou),$.updateMatrixWorld(),de.makeTranslation(-Fa.x,-Fa.y,-Fa.z),op.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(op,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,ve),r.clear();else{ve===0&&(r.setRenderTarget(U.map),r.clear());const $=U.getViewport(ve);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),D.viewport(a)}n=U.getFrustum(ve),x(p,y,ze,W,ae,this.type)}U.isPointLightShadow!==!0&&this.type===Xa&&S(U,y),U.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(P,w,I)};function S(M,p){const y=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Vi(i.x,i.y,{format:Ts,type:Ci}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(p,null,y,f,v,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(p,null,y,h,v,null)}function A(M,p,y,P){let w=null;const I=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=y.isPointLight===!0?l:o,r.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const D=w.uuid,N=p.uuid;let k=c[D];k===void 0&&(k={},c[D]=k);let B=k[N];B===void 0&&(B=w.clone(),k[N]=B,p.addEventListener("dispose",b)),w=B}if(w.visible=p.visible,w.wireframe=p.wireframe,P===Xa?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:d[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=r.properties.get(w);D.light=y}return w}function x(M,p,y,P,w,I){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Xa)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);const k=e.update(M),B=M.material;if(Array.isArray(B)){const W=k.groups;for(let U=0,Y=W.length;U<Y;U++){const z=W[U],C=B[z.materialIndex];if(C&&C.visible){const ae=A(M,C,P,I);M.onBeforeShadow(r,M,p,y,k,ae,z),r.renderBufferDirect(y,null,k,ae,M,z),M.onAfterShadow(r,M,p,y,k,ae,z)}}}else if(B.visible){const W=A(M,B,P,I);M.onBeforeShadow(r,M,p,y,k,W,null),r.renderBufferDirect(y,null,k,W,M,null),M.onAfterShadow(r,M,p,y,k,W,null)}}const N=M.children;for(let k=0,B=N.length;k<B;k++)x(N[k],p,y,P,w,I)}function b(M){M.target.removeEventListener("dispose",b);for(const y in c){const P=c[y],w=M.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function Q3(r,e){function t(){let L=!1;const Z=new Pt;let se=null;const le=new Pt(0,0,0,0);return{setMask:function(_e){se!==_e&&!L&&(r.colorMask(_e,_e,_e,_e),se=_e)},setLocked:function(_e){L=_e},setClear:function(_e,ne,ce,j,ie){ie===!0&&(_e*=j,ne*=j,ce*=j),Z.set(_e,ne,ce,j),le.equals(Z)===!1&&(r.clearColor(_e,ne,ce,j),le.copy(Z))},reset:function(){L=!1,se=null,le.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,se=null,le=null,_e=null;return{setReversed:function(ne){if(Z!==ne){const ce=e.get("EXT_clip_control");ne?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),Z=ne;const j=_e;_e=null,this.setClear(j)}},getReversed:function(){return Z},setTest:function(ne){ne?pe(r.DEPTH_TEST):De(r.DEPTH_TEST)},setMask:function(ne){se!==ne&&!L&&(r.depthMask(ne),se=ne)},setFunc:function(ne){if(Z&&(ne=yv[ne]),le!==ne){switch(ne){case Iu:r.depthFunc(r.NEVER);break;case Uu:r.depthFunc(r.ALWAYS);break;case Fu:r.depthFunc(r.LESS);break;case xo:r.depthFunc(r.LEQUAL);break;case Ou:r.depthFunc(r.EQUAL);break;case Bu:r.depthFunc(r.GEQUAL);break;case ku:r.depthFunc(r.GREATER);break;case zu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}le=ne}},setLocked:function(ne){L=ne},setClear:function(ne){_e!==ne&&(_e=ne,Z&&(ne=1-ne),r.clearDepth(ne))},reset:function(){L=!1,se=null,le=null,_e=null,Z=!1}}}function i(){let L=!1,Z=null,se=null,le=null,_e=null,ne=null,ce=null,j=null,ie=null;return{setTest:function(oe){L||(oe?pe(r.STENCIL_TEST):De(r.STENCIL_TEST))},setMask:function(oe){Z!==oe&&!L&&(r.stencilMask(oe),Z=oe)},setFunc:function(oe,ee,ge){(se!==oe||le!==ee||_e!==ge)&&(r.stencilFunc(oe,ee,ge),se=oe,le=ee,_e=ge)},setOp:function(oe,ee,ge){(ne!==oe||ce!==ee||j!==ge)&&(r.stencilOp(oe,ee,ge),ne=oe,ce=ee,j=ge)},setLocked:function(oe){L=oe},setClear:function(oe){ie!==oe&&(r.clearStencil(oe),ie=oe)},reset:function(){L=!1,Z=null,se=null,le=null,_e=null,ne=null,ce=null,j=null,ie=null}}}const s=new t,a=new n,o=new i;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,g=[],v=null,m=!1,_=null,S=null,A=null,x=null,b=null,M=null,p=null,y=new mt(0,0,0),P=0,w=!1,I=null,D=null,N=null,k=null,B=null;const W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=Y>=2);let C=null,ae={};const ve=r.getParameter(r.SCISSOR_BOX),ze=r.getParameter(r.VIEWPORT),$=new Pt().fromArray(ve),de=new Pt().fromArray(ze);function Me(L,Z,se,le){const _e=new Uint8Array(4),ne=r.createTexture();r.bindTexture(L,ne),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ce=0;ce<se;ce++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(Z,0,r.RGBA,1,1,le,0,r.RGBA,r.UNSIGNED_BYTE,_e):r.texImage2D(Z+ce,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_e);return ne}const Te={};Te[r.TEXTURE_2D]=Me(r.TEXTURE_2D,r.TEXTURE_2D,1),Te[r.TEXTURE_CUBE_MAP]=Me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[r.TEXTURE_2D_ARRAY]=Me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Te[r.TEXTURE_3D]=Me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(r.DEPTH_TEST),a.setFunc(xo),je(!1),Wt(ud),pe(r.CULL_FACE),nt(ua);function pe(L){u[L]!==!0&&(r.enable(L),u[L]=!0)}function De(L){u[L]!==!1&&(r.disable(L),u[L]=!1)}function vt(L,Z){return L===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===Z&&f[r.READ_FRAMEBUFFER]===Z?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Z),f[r.DRAW_FRAMEBUFFER]=Z,f[r.READ_FRAMEBUFFER]=Z,!0):f[L]===Z?!1:(r.bindFramebuffer(L,Z),f[L]=Z,!0)}function Ae(L){return L===r.FRAMEBUFFER&&(L=r.DRAW_FRAMEBUFFER),f[L]||null}function Xe(L,Z){let se=g,le=!1;if(L){se=h.get(Z),se===void 0&&(se=[],h.set(Z,se));const _e=L.textures;if(se.length!==_e.length||se[0]!==r.COLOR_ATTACHMENT0){for(let ne=0,ce=_e.length;ne<ce;ne++)se[ne]=r.COLOR_ATTACHMENT0+ne;se.length=_e.length,le=!0}}else se[0]!==r.BACK&&(se[0]=r.BACK,le=!0);le&&r.drawBuffers(se)}function Ue(L){return v!==L?(r.useProgram(L),v=L,!0):!1}const Fe={[Js]:r.FUNC_ADD,[Wg]:r.FUNC_SUBTRACT,[Xg]:r.FUNC_REVERSE_SUBTRACT};Fe[Yg]=r.MIN,Fe[qg]=r.MAX;const ut={[$g]:r.ZERO,[Kg]:r.ONE,[Qg]:r.SRC_COLOR,[Vm]:r.SRC_ALPHA,[nv]:r.SRC_ALPHA_SATURATE,[ev]:r.DST_COLOR,[Jg]:r.DST_ALPHA,[Zg]:r.ONE_MINUS_SRC_COLOR,[Wm]:r.ONE_MINUS_SRC_ALPHA,[tv]:r.ONE_MINUS_DST_COLOR,[jg]:r.ONE_MINUS_DST_ALPHA,[iv]:r.CONSTANT_COLOR,[rv]:r.ONE_MINUS_CONSTANT_COLOR,[sv]:r.CONSTANT_ALPHA,[av]:r.ONE_MINUS_CONSTANT_ALPHA};function nt(L,Z,se,le,_e,ne,ce,j,ie,oe){if(L===ua){m===!0&&(De(r.BLEND),m=!1);return}if(m===!1&&(pe(r.BLEND),m=!0),L!==Vg){if(L!==_||oe!==w){if((S!==Js||b!==Js)&&(r.blendEquation(r.FUNC_ADD),S=Js,b=Js),oe)switch(L){case so:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fd:r.blendFunc(r.ONE,r.ONE);break;case hd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case dd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:pt("WebGLState: Invalid blending: ",L);break}else switch(L){case so:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fd:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case hd:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",L);break}A=null,x=null,M=null,p=null,y.set(0,0,0),P=0,_=L,w=oe}return}_e=_e||Z,ne=ne||se,ce=ce||le,(Z!==S||_e!==b)&&(r.blendEquationSeparate(Fe[Z],Fe[_e]),S=Z,b=_e),(se!==A||le!==x||ne!==M||ce!==p)&&(r.blendFuncSeparate(ut[se],ut[le],ut[ne],ut[ce]),A=se,x=le,M=ne,p=ce),(j.equals(y)===!1||ie!==P)&&(r.blendColor(j.r,j.g,j.b,ie),y.copy(j),P=ie),_=L,w=!1}function K(L,Z){L.side===ir?De(r.CULL_FACE):pe(r.CULL_FACE);let se=L.side===Xn;Z&&(se=!se),je(se),L.blending===so&&L.transparent===!1?nt(ua):nt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const le=L.stencilWrite;o.setTest(le),le&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pe(r.SAMPLE_ALPHA_TO_COVERAGE):De(r.SAMPLE_ALPHA_TO_COVERAGE)}function je(L){I!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),I=L)}function Wt(L){L!==zg?(pe(r.CULL_FACE),L!==D&&(L===ud?r.cullFace(r.BACK):L===Hg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):De(r.CULL_FACE),D=L}function At(L){L!==N&&(U&&r.lineWidth(L),N=L)}function it(L,Z,se){L?(pe(r.POLYGON_OFFSET_FILL),(k!==Z||B!==se)&&(k=Z,B=se,a.getReversed()&&(Z=-Z,se=-se),r.polygonOffset(Z,se))):De(r.POLYGON_OFFSET_FILL)}function Bt(L){L?pe(r.SCISSOR_TEST):De(r.SCISSOR_TEST)}function Xt(L){L===void 0&&(L=r.TEXTURE0+W-1),C!==L&&(r.activeTexture(L),C=L)}function O(L,Z,se){se===void 0&&(C===null?se=r.TEXTURE0+W-1:se=C);let le=ae[se];le===void 0&&(le={type:void 0,texture:void 0},ae[se]=le),(le.type!==L||le.texture!==Z)&&(C!==se&&(r.activeTexture(se),C=se),r.bindTexture(L,Z||Te[L]),le.type=L,le.texture=Z)}function ht(){const L=ae[C];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function lt(){try{r.compressedTexImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function Ve(){try{r.compressedTexImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function fe(){try{r.texSubImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function ft(){try{r.texSubImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function Ie(){try{r.compressedTexSubImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function ke(){try{r.compressedTexSubImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function R(){try{r.texStorage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function E(){try{r.texStorage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function H(){try{r.texImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function re(){try{r.texImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function te(L){return d[L]!==void 0?d[L]:r.getParameter(L)}function he(L,Z){d[L]!==Z&&(r.pixelStorei(L,Z),d[L]=Z)}function me(L){$.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function V(L){de.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),de.copy(L))}function J(L,Z){let se=c.get(Z);se===void 0&&(se=new WeakMap,c.set(Z,se));let le=se.get(L);le===void 0&&(le=r.getUniformBlockIndex(Z,L.name),r.uniformBlockBinding(Z,le,le),se.set(L,le))}function ue(L,Z,se){const _e=c.get(Z).get(L);l[_e]!==se&&(r.bindBufferBase(r.UNIFORM_BUFFER,_e,se),l[_e]=se)}function ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},C=null,ae={},f={},l={},h=new WeakMap,g=[],v=null,m=!1,_=null,S=null,A=null,x=null,b=null,M=null,p=null,y=new mt(0,0,0),P=0,w=!1,I=null,D=null,N=null,k=null,B=null,$.set(0,0,r.canvas.width,r.canvas.height),de.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:De,bindFramebuffer:vt,getBoundFramebuffer:Ae,drawBuffers:Xe,useProgram:Ue,setBlending:nt,setMaterial:K,setFlipSided:je,setCullFace:Wt,setLineWidth:At,setPolygonOffset:it,setScissorTest:Bt,activeTexture:Xt,bindTexture:O,unbindTexture:ht,compressedTexImage2D:lt,compressedTexImage3D:Ve,texImage2D:H,texImage3D:re,pixelStorei:he,getParameter:te,updateUBOMapping:J,uniformBlockBinding:ue,texStorage2D:R,texStorage3D:E,texSubImage2D:fe,texSubImage3D:ft,compressedTexSubImage2D:Ie,compressedTexSubImage3D:ke,scissor:me,viewport:V,reset:ye}}function Z3(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap,d=new Set;let f;const h=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,E){return m?new OffscreenCanvas(R,E):rc("canvas")}function S(R,E,H){let re=1;const te=ke(R);if((te.width>H||te.height>H)&&(re=H/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const he=Math.floor(re*te.width),me=Math.floor(re*te.height);f===void 0&&(f=_(he,me));const V=E?_(he,me):f;return V.width=he,V.height=me,V.getContext("2d").drawImage(R,0,0,he,me),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+me+")."),V}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function A(R){return R.type===wi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){r.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(R,E,H,re,te,he=!1){if(R!==null){if(r[R]!==void 0)return r[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=E;if(E===r.RED&&(H===r.FLOAT&&(V=r.R32F),H===r.HALF_FLOAT&&(V=r.R16F),H===r.UNSIGNED_BYTE&&(V=r.R8),H===r.UNSIGNED_SHORT&&me&&(V=me.R16_EXT),H===r.SHORT&&me&&(V=me.R16_SNORM_EXT)),E===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(V=r.R8UI),H===r.UNSIGNED_SHORT&&(V=r.R16UI),H===r.UNSIGNED_INT&&(V=r.R32UI),H===r.BYTE&&(V=r.R8I),H===r.SHORT&&(V=r.R16I),H===r.INT&&(V=r.R32I)),E===r.RG&&(H===r.FLOAT&&(V=r.RG32F),H===r.HALF_FLOAT&&(V=r.RG16F),H===r.UNSIGNED_BYTE&&(V=r.RG8),H===r.UNSIGNED_SHORT&&me&&(V=me.RG16_EXT),H===r.SHORT&&me&&(V=me.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(V=r.RG8UI),H===r.UNSIGNED_SHORT&&(V=r.RG16UI),H===r.UNSIGNED_INT&&(V=r.RG32UI),H===r.BYTE&&(V=r.RG8I),H===r.SHORT&&(V=r.RG16I),H===r.INT&&(V=r.RG32I)),E===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(V=r.RGB8UI),H===r.UNSIGNED_SHORT&&(V=r.RGB16UI),H===r.UNSIGNED_INT&&(V=r.RGB32UI),H===r.BYTE&&(V=r.RGB8I),H===r.SHORT&&(V=r.RGB16I),H===r.INT&&(V=r.RGB32I)),E===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(V=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(V=r.RGBA16UI),H===r.UNSIGNED_INT&&(V=r.RGBA32UI),H===r.BYTE&&(V=r.RGBA8I),H===r.SHORT&&(V=r.RGBA16I),H===r.INT&&(V=r.RGBA32I)),E===r.RGB&&(H===r.UNSIGNED_SHORT&&me&&(V=me.RGB16_EXT),H===r.SHORT&&me&&(V=me.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(V=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(V=r.R11F_G11F_B10F)),E===r.RGBA){const J=he?nc:at.getTransfer(te);H===r.FLOAT&&(V=r.RGBA32F),H===r.HALF_FLOAT&&(V=r.RGBA16F),H===r.UNSIGNED_BYTE&&(V=J===St?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&me&&(V=me.RGBA16_EXT),H===r.SHORT&&me&&(V=me.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(V=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(V=r.RGB5_A1)}return(V===r.R16F||V===r.R32F||V===r.RG16F||V===r.RG32F||V===r.RGBA16F||V===r.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function p(R,E){let H;return R?E===null||E===Yi||E===xa?H=r.DEPTH24_STENCIL8:E===wi?H=r.DEPTH32F_STENCIL8:E===So&&(H=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Yi||E===xa?H=r.DEPTH_COMPONENT24:E===wi?H=r.DEPTH_COMPONENT32F:E===So&&(H=r.DEPTH_COMPONENT16),H}function y(R,E){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gt&&R.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){const E=new WeakRef(R);n.get(R).__ref=E,g.add(E),v.register(R,E,E)}function w(R){const E=n.get(R).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function I(R){N(R.target)}function D(R){k(R.target)}function N(R){R.removeEventListener("dispose",I),w(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function k(R){R.removeEventListener("dispose",D),w(R),Y(R)}function B(){for(const R of g){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):N(E))}g.clear(),d.clear()}function W(R){const E=n.get(R);if(E.__webglInit===void 0)return;const H=R.source,re=h.get(H);if(re){const te=re[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&U(R),Object.keys(re).length===0&&h.delete(H)}n.remove(R)}function U(R){const E=n.get(R);r.deleteTexture(E.__webglTexture);const H=R.source,re=h.get(H);delete re[E.__cacheKey],a.memory.textures--}function Y(R){const E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&N(H),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let he=0;he<E.__webglFramebuffer[te].length;he++)r.deleteFramebuffer(E.__webglFramebuffer[te][he]);else r.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)r.deleteFramebuffer(E.__webglFramebuffer[te]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const re=R.textures;for(let te=0,he=re.length;te<he;te++){const me=n.get(re[te]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(re[te])}n.remove(R)}let z=0;function C(){z=0}function ae(){return z}function ve(R){z=R}function ze(){const R=z;return R>=i.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,R}function $(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function de(R,E){const H=n.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const re=R.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(H,R,E);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+E)}function Me(R,E){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){nt(H,R,E);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+E)}function Te(R,E){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){nt(H,R,E);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+E)}function pe(R,E){const H=n.get(R);if(R.version>0&&H.__version!==R.version){K(H,R,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+E)}const De={[Hu]:r.REPEAT,[lr]:r.CLAMP_TO_EDGE,[Gu]:r.MIRRORED_REPEAT},vt={[Gt]:r.NEAREST,[Ic]:r.NEAREST_MIPMAP_NEAREST,[pd]:r.NEAREST_MIPMAP_LINEAR,[wn]:r.LINEAR,[cv]:r.LINEAR_MIPMAP_NEAREST,[va]:r.LINEAR_MIPMAP_LINEAR},Ae={[dv]:r.NEVER,[l0]:r.ALWAYS,[pv]:r.LESS,[a0]:r.LEQUAL,[mv]:r.EQUAL,[o0]:r.GEQUAL,[_v]:r.GREATER,[gv]:r.NOTEQUAL};function Xe(R,E){let H=E.magFilter,re=E.minFilter;if(E.type===wi&&E.format!==gr&&E.format!==rr&&e.has("OES_texture_float_linear")===!1&&((H!==Gt||re!==Gt&&re!==Ic)&&cr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Gt,re=re!==Gt&&re!==wn&&E.mipmaps.length>0?Ic:Gt),r.texParameteri(R,r.TEXTURE_WRAP_S,De[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,De[E.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,De[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,vt[H]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,vt[re]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==pd&&E.minFilter!==va||E.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ue(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",I),P(E));const re=E.source;let te=h.get(re);te===void 0&&(te={},h.set(re,te));const he=$(E);if(he!==R.__cacheKey){te[he]===void 0&&(te[he]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[he].usedTimes++;const me=te[R.__cacheKey];me!==void 0&&(te[R.__cacheKey].usedTimes--,me.usedTimes===0&&U(E)),R.__cacheKey=he,R.__webglTexture=te[he].texture}return H}function Fe(R,E,H){return Math.floor(Math.floor(R/H)/E)}function ut(R,E,H,re){const he=R.updateRanges;if(he.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,H,re,E.data);else{he.sort((ye,L)=>ye.start-L.start);let me=0;for(let ye=1;ye<he.length;ye++){const L=he[me],Z=he[ye],se=L.start+L.count,le=Fe(Z.start,E.width,4),_e=Fe(L.start,E.width,4);Z.start<=se+1&&le===_e&&Fe(Z.start+Z.count-1,E.width,4)===le?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++me,he[me]=Z)}he.length=me+1;const V=t.getParameter(r.UNPACK_ROW_LENGTH),J=t.getParameter(r.UNPACK_SKIP_PIXELS),ue=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let ye=0,L=he.length;ye<L;ye++){const Z=he[ye],se=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),_e=se%E.width,ne=Math.floor(se/E.width),ce=le,j=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(r.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(r.TEXTURE_2D,0,_e,ne,ce,j,H,re,E.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,V),t.pixelStorei(r.UNPACK_SKIP_PIXELS,J),t.pixelStorei(r.UNPACK_SKIP_ROWS,ue)}}function nt(R,E,H){let re=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=r.TEXTURE_3D);const te=Ue(R,E),he=E.source;t.bindTexture(re,R.__webglTexture,r.TEXTURE0+H);const me=n.get(he);if(he.version!==me.__version||te===!0){if(t.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const j=at.getPrimaries(at.workingColorSpace),ie=E.colorSpace===sr?null:at.getPrimaries(E.colorSpace),oe=E.colorSpace===sr||j===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let J=S(E.image,!1,i.maxTextureSize);J=Ie(E,J);const ue=s.convert(E.format,E.colorSpace),ye=s.convert(E.type);let L=M(E.internalFormat,ue,ye,E.normalized,E.colorSpace,E.isVideoTexture);Xe(re,E);let Z;const se=E.mipmaps,le=E.isVideoTexture!==!0,_e=me.__version===void 0||te===!0,ne=he.dataReady,ce=y(E,J);if(E.isDepthTexture)L=p(E.format===rr,E.type),_e&&(le?t.texStorage2D(r.TEXTURE_2D,1,L,J.width,J.height):t.texImage2D(r.TEXTURE_2D,0,L,J.width,J.height,0,ue,ye,null));else if(E.isDataTexture)if(se.length>0){le&&_e&&t.texStorage2D(r.TEXTURE_2D,ce,L,se[0].width,se[0].height);for(let j=0,ie=se.length;j<ie;j++)Z=se[j],le?ne&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,Z.width,Z.height,ue,ye,Z.data):t.texImage2D(r.TEXTURE_2D,j,L,Z.width,Z.height,0,ue,ye,Z.data);E.generateMipmaps=!1}else le?(_e&&t.texStorage2D(r.TEXTURE_2D,ce,L,J.width,J.height),ne&&ut(E,J,ue,ye)):t.texImage2D(r.TEXTURE_2D,0,L,J.width,J.height,0,ue,ye,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&_e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ce,L,se[0].width,se[0].height,J.depth);for(let j=0,ie=se.length;j<ie;j++)if(Z=se[j],E.format!==Hi)if(ue!==null)if(le){if(ne)if(E.layerUpdates.size>0){const oe=zd(Z.width,Z.height,E.format,E.type);for(const ee of E.layerUpdates){const ge=Z.data.subarray(ee*oe/Z.data.BYTES_PER_ELEMENT,(ee+1)*oe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,ee,Z.width,Z.height,1,ue,ge)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,Z.width,Z.height,J.depth,ue,Z.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,j,L,Z.width,Z.height,J.depth,0,Z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ne&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,Z.width,Z.height,J.depth,ue,ye,Z.data):t.texImage3D(r.TEXTURE_2D_ARRAY,j,L,Z.width,Z.height,J.depth,0,ue,ye,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{le&&_e&&t.texStorage2D(r.TEXTURE_2D,ce,L,se[0].width,se[0].height);for(let j=0,ie=se.length;j<ie;j++)Z=se[j],E.format!==Hi?ue!==null?le?ne&&t.compressedTexSubImage2D(r.TEXTURE_2D,j,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(r.TEXTURE_2D,j,L,Z.width,Z.height,0,Z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ne&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,Z.width,Z.height,ue,ye,Z.data):t.texImage2D(r.TEXTURE_2D,j,L,Z.width,Z.height,0,ue,ye,Z.data)}else if(E.isDataArrayTexture)if(le){if(_e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ce,L,J.width,J.height,J.depth),ne)if(E.layerUpdates.size>0){const j=zd(J.width,J.height,E.format,E.type);for(const ie of E.layerUpdates){const oe=J.data.subarray(ie*j/J.data.BYTES_PER_ELEMENT,(ie+1)*j/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,J.width,J.height,1,ue,ye,oe)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,ye,J.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,ue,ye,J.data);else if(E.isData3DTexture)le?(_e&&t.texStorage3D(r.TEXTURE_3D,ce,L,J.width,J.height,J.depth),ne&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,ye,J.data)):t.texImage3D(r.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,ue,ye,J.data);else if(E.isFramebufferTexture){if(_e)if(le)t.texStorage2D(r.TEXTURE_2D,ce,L,J.width,J.height);else{let j=J.width,ie=J.height;for(let oe=0;oe<ce;oe++)t.texImage2D(r.TEXTURE_2D,oe,L,j,ie,0,ue,ye,null),j>>=1,ie>>=1}}else if(E.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const j=r.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==j){j.appendChild(J),d.add(E),j.onpaint=ge=>{const Ke=ge.changedElements;for(const Ge of d)Ke.includes(Ge.image)&&(Ge.needsUpdate=!0)},j.requestPaint();return}let ie;try{ie=j.getElementImageDefaultSize(J)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;j.requestPaint();return}const oe=Math.ceil(ie.width),ee=Math.ceil(ie.height);if(oe===0||ee===0)return;(_e||R.__width!==oe||R.__height!==ee)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,oe,ee,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=oe,R.__height=ee),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,J,{width:oe,height:ee}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&_e){const j=ke(se[0]);t.texStorage2D(r.TEXTURE_2D,ce,L,j.width,j.height)}for(let j=0,ie=se.length;j<ie;j++)Z=se[j],le?ne&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,ue,ye,Z):t.texImage2D(r.TEXTURE_2D,j,L,ue,ye,Z);E.generateMipmaps=!1}else if(le){if(_e){const j=ke(J);t.texStorage2D(r.TEXTURE_2D,ce,L,j.width,j.height)}ne&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ue,ye,J)}else t.texImage2D(r.TEXTURE_2D,0,L,ue,ye,J);A(E)&&E.mipmapsAutoUpdate===!0&&x(re),me.__version=he.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function K(R,E,H){if(E.image.length!==6)return;const re=Ue(R,E),te=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+H);const he=n.get(te);if(te.version!==he.__version||re===!0){t.activeTexture(r.TEXTURE0+H);const me=at.getPrimaries(at.workingColorSpace),V=E.colorSpace===sr?null:at.getPrimaries(E.colorSpace),J=E.colorSpace===sr||me===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ue=E.isCompressedTexture||E.image[0].isCompressedTexture,ye=E.image[0]&&E.image[0].isDataTexture,L=[];for(let ee=0;ee<6;ee++)!ue&&!ye?L[ee]=S(E.image[ee],!0,i.maxCubemapSize):L[ee]=ye?E.image[ee].image:E.image[ee],L[ee]=Ie(E,L[ee]);const Z=L[0],se=s.convert(E.format,E.colorSpace),le=s.convert(E.type);let _e=M(E.internalFormat,se,le,E.normalized,E.colorSpace);const ne=E.isVideoTexture!==!0,ce=he.__version===void 0||re===!0,j=te.dataReady;let ie=y(E,Z);Xe(r.TEXTURE_CUBE_MAP,E);let oe;if(E.isDepthTexture){if(_e=p(E.format===rr,E.type),ce)if(ne)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,_e,Z.width,Z.height);else for(let ee=0;ee<6;ee++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,_e,Z.width,Z.height,0,se,le,null)}else if(ue){ne&&ce&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ie,_e,Z.width,Z.height);for(let ee=0;ee<6;ee++){oe=L[ee].mipmaps;for(let ge=0;ge<oe.length;ge++){const Ke=oe[ge];E.format!==Hi?se!==null?ne?j&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,Ke.width,Ke.height,se,Ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,_e,Ke.width,Ke.height,0,Ke.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,Ke.width,Ke.height,se,le,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,_e,Ke.width,Ke.height,0,se,le,Ke.data)}}}else{if(oe=E.mipmaps,ne&&ce){oe.length>0&&ie++;const ee=ke(L[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ie,_e,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ye){ne?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,L[ee].width,L[ee].height,se,le,L[ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,_e,L[ee].width,L[ee].height,0,se,le,L[ee].data);for(let ge=0;ge<oe.length;ge++){const Ge=oe[ge].image[ee].image;ne?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,Ge.width,Ge.height,se,le,Ge.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,_e,Ge.width,Ge.height,0,se,le,Ge.data)}}else{ne?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,se,le,L[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,_e,se,le,L[ee]);for(let ge=0;ge<oe.length;ge++){const Ke=oe[ge];ne?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,se,le,Ke.image[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,_e,se,le,Ke.image[ee])}}}A(E)&&E.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),he.__version=te.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function je(R,E,H,re,te,he){const me=s.convert(H.format,H.colorSpace),V=s.convert(H.type),J=M(H.internalFormat,me,V,H.normalized,H.colorSpace),ue=n.get(E),ye=n.get(H);if(ye.__renderTarget=E,!ue.__hasExternalTextures){const L=Math.max(1,E.width>>he),Z=Math.max(1,E.height>>he);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,he,J,L,Z,E.depth,0,me,V,null):t.texImage2D(te,he,J,L,Z,0,me,V,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),fe(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,te,ye.__webglTexture,0,Ve(E)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,te,ye.__webglTexture,he),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Wt(R,E,H){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){const re=E.depthTexture,te=re&&re.isDepthTexture?re.type:null,he=p(E.stencilBuffer,te),me=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;fe(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ve(E),he,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve(E),he,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,he,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,R)}else{const re=E.textures;for(let te=0;te<re.length;te++){const he=re[te],me=s.convert(he.format,he.colorSpace),V=s.convert(he.type),J=M(he.internalFormat,me,V,he.normalized,he.colorSpace);fe(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ve(E),J,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve(E),J,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,J,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function At(R,E,H){const re=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(E.depthTexture);te.__renderTarget=E;const he=re?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||he.width!==E.width||he.height!==E.height)&&(he.width=E.width,he.height=E.height,E.depthTexture.needsUpdate=!0),re?pe(E.depthTexture,0):de(E.depthTexture,0);const me=te.__webglTexture,V=Ve(E),J=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,ue=E.depthTexture.format===rr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===gr)fe(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,J,me,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,ue,J,me,0);else if(E.depthTexture.format===rr)fe(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,J,me,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,ue,J,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(R){const E=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){const te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=re}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)At(E.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?At(E.__webglFramebuffer[0],R,0):At(E.__webglFramebuffer,R,0);else if(H){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=r.createRenderbuffer(),Wt(E.__webglDepthbuffer[re],R,!1);else{const te=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Wt(E.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,he)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Bt(R,E,H){const re=n.get(R);E!==void 0&&je(re.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&it(R)}function Xt(R){const E=R.texture,H=n.get(R),re=n.get(E);R.addEventListener("dispose",D),P(R);const te=R.textures,he=R.isWebGLCubeRenderTarget===!0,me=te.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=E.version,a.memory.textures++),he){H.__webglFramebuffer=[];for(let V=0;V<6;V++)if(E.mipmaps.length>0){H.__webglFramebuffer[V]=[];for(let J=0;J<E.mipmaps.length;J++)H.__webglFramebuffer[V][J]=r.createFramebuffer()}else H.__webglFramebuffer[V]=r.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let V=0;V<E.mipmaps.length;V++)H.__webglFramebuffer[V]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(me)for(let V=0,J=te.length;V<J;V++){const ue=n.get(te[V]);ue.__webglTexture===void 0&&(ue.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&fe(R)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let V=0;V<te.length;V++){const J=te[V];H.__webglColorRenderbuffer[V]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[V]);const ue=s.convert(J.format,J.colorSpace),ye=s.convert(J.type),L=M(J.internalFormat,ue,ye,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Z=Ve(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,L,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,H.__webglColorRenderbuffer[V])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Wt(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(he){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),Xe(r.TEXTURE_CUBE_MAP,E);for(let V=0;V<6;V++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)je(H.__webglFramebuffer[V][J],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+V,J);else je(H.__webglFramebuffer[V],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);A(E)?x(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(me){for(let V=0,J=te.length;V<J;V++){const ue=te[V],ye=n.get(ue);let L=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,ye.__webglTexture),Xe(L,ue),je(H.__webglFramebuffer,R,ue,r.COLOR_ATTACHMENT0+V,L,0),A(ue)&&x(L)}t.unbindTexture()}else{let V=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(V=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(V,re.__webglTexture),Xe(V,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)je(H.__webglFramebuffer[J],R,E,r.COLOR_ATTACHMENT0,V,J);else je(H.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,V,0);A(E)?x(V):E.mipmaps.length>0&&r.texParameteri(V,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&it(R)}function O(R){const E=R.textures;for(let H=0,re=E.length;H<re;H++){const te=E[H];if(A(te)&&te.mipmapsAutoUpdate===!0){const he=b(R),me=n.get(te).__webglTexture;t.bindTexture(he,me),x(he),t.unbindTexture()}}}const ht=[];function lt(R){if(R.samples>0){if(fe(R)===!1){const E=R.textures,H=R.width,re=R.height;let te=r.COLOR_BUFFER_BIT;const he=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=n.get(R),V=E.length>1;if(V)for(let ue=0;ue<E.length;ue++)t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),V){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const ye=n.get(E[ue]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ye,0)}r.blitFramebuffer(0,0,H,re,0,0,H,re,te,r.NEAREST),l===!0&&(ht.length=0,ht.push(r.COLOR_ATTACHMENT0+ue),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ht.push(he),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),V)for(let ue=0;ue<E.length;ue++){t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const ye=n.get(E[ue]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,ye,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Ve(R){return Math.min(i.maxSamples,R.samples)}function fe(R){const E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ft(R){const E=a.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function Ie(R,E){const H=R.colorSpace,re=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Mo&&H!==sr&&(at.getTransfer(H)===St?(re!==Hi||te!==mi)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",H)),E}function ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=C,this.getTextureUnits=ae,this.setTextureUnits=ve,this.setTexture2D=de,this.setTexture2DArray=Me,this.setTexture3D=Te,this.setTextureCube=pe,this.rebindTextures=Bt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=je,this.useMultisampledRTT=fe,this.dispose=B}function J3(r,e){function t(n,i=sr){let s;const a=at.getTransfer(i);if(n===mi)return r.UNSIGNED_BYTE;if(n===th)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===n0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===i0)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===e0)return r.BYTE;if(n===t0)return r.SHORT;if(n===So)return r.UNSIGNED_SHORT;if(n===eh)return r.INT;if(n===Yi)return r.UNSIGNED_INT;if(n===wi)return r.FLOAT;if(n===Ci)return r.HALF_FLOAT;if(n===r0)return r.ALPHA;if(n===s0)return r.RGB;if(n===Hi)return r.RGBA;if(n===gr)return r.DEPTH_COMPONENT;if(n===rr)return r.DEPTH_STENCIL;if(n===ih)return r.RED;if(n===rh)return r.RED_INTEGER;if(n===Ts)return r.RG;if(n===sh)return r.RG_INTEGER;if(n===ah)return r.RGBA_INTEGER;if(n===Il||n===Ul||n===Fl||n===Ol)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Il)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Il)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ul)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ol)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vu||n===Wu||n===Xu||n===Yu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qu||n===$u||n===Ku||n===Qu||n===Zu||n===ec||n===Ju)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qu||n===$u)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ku)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qu)return s.COMPRESSED_R11_EAC;if(n===Zu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ec)return s.COMPRESSED_RG11_EAC;if(n===Ju)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ju||n===ef||n===tf||n===nf||n===rf||n===sf||n===af||n===of||n===lf||n===cf||n===uf||n===ff||n===hf||n===df)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ju)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ef)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tf)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nf)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rf)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sf)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===af)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===of)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lf)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cf)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uf)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ff)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hf)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===df)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pf||n===mf||n===_f)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pf)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_f)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gf||n===vf||n===tc||n===xf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gf)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xa?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const j3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`;class t2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new v0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wr({vertexShader:j3,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vr(new wo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n2 extends Cs{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",m=new t2,_={},S=t.getContextAttributes();let A=null,x=null;const b=[],M=[],p=new st;let y=null,P=null;const w=new Fi;w.viewport=new Pt;const I=new Fi;I.viewport=new Pt;const D=[w,I],N=new ax;let k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let de=b[$];return de===void 0&&(de=new Xc,b[$]=de),de.getTargetRaySpace()},this.getControllerGrip=function($){let de=b[$];return de===void 0&&(de=new Xc,b[$]=de),de.getGripSpace()},this.getHand=function($){let de=b[$];return de===void 0&&(de=new Xc,b[$]=de),de.getHandSpace()};function W($){const de=M.indexOf($.inputSource);if(de===-1)return;const Me=b[de];Me!==void 0&&(Me.update($.inputSource,$.frame,c||a),Me.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){const de=M[$];de!==null&&(M[$]=null,b[$].disconnect(de))}k=null,B=null,m.reset();for(const $ in _)delete _[$];if(e.setRenderTarget(A),h=null,f=null,d=null,i=null,x=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",U),i.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Te=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=S.stencil?rr:gr,Te=S.stencil?xa:Yi);const De={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(De),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Vi(f.textureWidth,f.textureHeight,{format:Hi,type:mi,depthTexture:new Sa(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Vi(h.framebufferWidth,h.framebufferHeight,{format:Hi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let de=0;de<$.removed.length;de++){const Me=$.removed[de],Te=M.indexOf(Me);Te>=0&&(M[Te]=null,b[Te].disconnect(Me))}for(let de=0;de<$.added.length;de++){const Me=$.added[de];let Te=M.indexOf(Me);if(Te===-1){for(let De=0;De<b.length;De++)if(De>=M.length){M.push(Me),Te=De;break}else if(M[De]===null){M[De]=Me,Te=De;break}if(Te===-1)break}const pe=b[Te];pe&&pe.connect(Me)}}function z($,de){de===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(de.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let de=$.near,Me=$.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),N.near=I.near=w.near=de,N.far=I.far=w.far=Me,(k!==N.near||B!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,B=N.far),N.layers.mask=$.layers.mask|6,w.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;const Te=$.parent,pe=N.cameras;z(N,Te);for(let De=0;De<pe.length;De++)z(pe[De],Te);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),C($,N,Te)};function C($,de,Me){Me===null?$.matrix.copy(de.matrixWorld):($.matrix.copy(Me.matrixWorld),$.matrix.invert(),$.matrix.multiply(de.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Sf*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return _[$]};let ae=null;function ve($,de){if(u=de.getViewerPose(c||a),g=de,u!==null){const Me=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let Te=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,Te=!0);for(let Ae=0;Ae<Me.length;Ae++){const Xe=Me[Ae];let Ue=null;if(h!==null)Ue=h.getViewport(Xe);else{const ut=d.getViewSubImage(f,Xe);Ue=ut.viewport,Ae===0&&(e.setRenderTargetTextures(x,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(x))}let Fe=D[Ae];Fe===void 0&&(Fe=new Fi,Fe.layers.enable(Ae),Fe.viewport=new Pt,D[Ae]=Fe),Fe.matrix.fromArray(Xe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Xe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Ae===0&&(N.matrix.copy(Fe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Te===!0&&N.cameras.push(Fe)}const pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Ae=d.getDepthInformation(Me[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,i.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Ae=0;Ae<Me.length;Ae++){const Xe=Me[Ae].camera;if(Xe){let Ue=_[Xe];Ue||(Ue=new v0,_[Xe]=Ue);const Fe=d.getCameraImage(Xe);Ue.sourceTexture=Fe}}}}for(let Me=0;Me<b.length;Me++){const Te=M[Me],pe=b[Me];Te!==null&&pe!==void 0&&pe.update(Te,de,c||a)}ae&&ae($,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}const ze=new S0;ze.setAnimationLoop(ve),this.setAnimationLoop=function($){ae=$},this.dispose=function(){}}}const i2=new $t,L0=new Ye;L0.set(-1,0,0,0,1,0,0,0,1);function r2(r,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,x0(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,S,A,x){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),f(m,_),_.isMeshPhysicalMaterial&&h(m,_,x)):_.isMeshMatcapMaterial?(s(m,_),g(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),v(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,S,A):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Xn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Xn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const S=e.get(_),A=S.envMap,x=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(i2.makeRotationFromEuler(x)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(L0),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,S,A){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*S,m.scale.value=A*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function h(m,_,S){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Xn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function v(m,_){const S=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function s2(r,e,t,n){let i={},s={};function a(S,A){const x=A.program;n.uniformBlockBinding(S,x,i[S.id])}function o(S,A){let x=i[S.id];x===void 0&&(g(S),x=l(S),i[S.id]=x,S.addEventListener("dispose",m));const b=A.program;n.updateUBOMapping(S,b);const M=e.render.frame;s[S.id]!==M&&(c(S),s[S.id]=M)}function l(S){const A=r.createBuffer(),x=S.__size,b=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,A),r.bufferData(r.UNIFORM_BUFFER,x,b),r.bindBuffer(r.UNIFORM_BUFFER,null),A}function c(S){const A=i[S.id],x=S.uniforms,b=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,A);for(let M=0,p=x.length;M<p;M++){const y=x[M];if(Array.isArray(y))for(let P=0,w=y.length;P<w;P++)u(y[P],M,P,b);else u(y,M,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(S,A,x,b){if(f(S,A,x,b)===!0){const M=S.__offset,p=S.value;if(Array.isArray(p)){let y=0;for(let P=0;P<p.length;P++){const w=p[P],I=v(w,!0);d(w,S.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,S.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,S.__data)}}function d(S,A,x){typeof S=="number"||typeof S=="boolean"?A[x]=S:S.isMatrix3?(A[x]=S.elements[0],A[x+1]=S.elements[1],A[x+2]=S.elements[2],A[x+3]=0,A[x+4]=S.elements[3],A[x+5]=S.elements[4],A[x+6]=S.elements[5],A[x+7]=0,A[x+8]=S.elements[6],A[x+9]=S.elements[7],A[x+10]=S.elements[8],A[x+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-x),x):S.toArray(A,x)}function f(S,A,x,b){const M=S.value,p=A+"_"+x;if(Array.isArray(M)){b[p]===void 0&&(b[p]=[]);const y=b[p];let P=!1;for(let w=0;w<M.length;w++)h(M[w],y,w)===!0&&(P=!0);return P}return h(M,b,p)}function h(S,A,x){if(A[x]===void 0)return typeof S=="number"||typeof S=="boolean"?A[x]=S:ArrayBuffer.isView(S)?A[x]=S.slice():A[x]=S.clone(),!0;{const b=A[x];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return A[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function g(S){const A=S.uniforms;let x=0;const b=16;for(let p=0,y=A.length;p<y;p++){const P=Array.isArray(A[p])?A[p]:[A[p]];for(let w=0,I=P.length;w<I;w++){const D=P[w],N=Array.isArray(D.value)?D.value:[D.value],k=Array.isArray(A[p])||Array.isArray(D.value);let B=x;for(let U=0,Y=N.length;U<Y;U++){const z=N[U],C=v(z,k),ae=x%b,ve=ae%C.boundary,ze=ae+ve;x+=ve,ze!==0&&b-ze<C.storage&&(x+=b-ze),U===0&&(B=x),x+=C.storage}const W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((x-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}const M=x%b;return M>0&&(x+=b-M),S.__size=x,S.__cache={},this}function v(S,A){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):We("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(S){const A=S.target;A.removeEventListener("dispose",m),r.deleteBuffer(i[A.id]),delete i[A.id],delete s[A.id]}function _(){for(const S in i)r.deleteBuffer(i[S]);i={},s={}}return{bind:a,update:o,dispose:_}}const a2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function o2(){return Ni===null&&(Ni=new m0(a2,16,16,Ts,Ci),Ni.name="DFG_LUT",Ni.minFilter=wn,Ni.magFilter=wn,Ni.wrapS=lr,Ni.wrapT=lr,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class l2{constructor(e={}){const{canvas:t=Sv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=mi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=h,m=new Set([ah,sh,rh]),_=new Set([mi,Yi,So,xa,th,nh]),S=new Uint32Array(4),A=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,M=null;const p=[],y=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let I=!1,D=null,N=null,k=null,B=null;this._outputColorSpace=hi;let W=0,U=0,Y=null,z=-1,C=null;const ae=new Pt,ve=new Pt;let ze=null;const $=new mt(0);let de=0,Me=t.width,Te=t.height,pe=1,De=null,vt=null;const Ae=new Pt(0,0,Me,Te),Xe=new Pt(0,0,Me,Te);let Ue=!1;const Fe=new sc,ut=new uh;let nt=!1,K=!1;const je=new $t,Wt=new Q,At=new Pt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function Xt(){return Y===null?pe:1}let O=n;function ht(T,F){return t.getContext(T,F)}let lt,Ve,fe,ft,Ie,ke,R,E,H,re,te,he,me,V,J,ue,ye,L,Z,se,le,_e,ne;try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jf}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),O===null){const F="webgl2";if(O=ht(F,T),O===null)throw ht(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),pt("WebGLRenderer: "+T.message),T}function ce(){lt=new fM(O),lt.init(),le=new J3(O,lt),Ve=new eM(O,lt,e,le),fe=new Q3(O,lt),Ve.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),N=O.createFramebuffer(),k=O.createFramebuffer(),B=O.createFramebuffer(),ft=new pM(O),Ie=new F3,ke=new Z3(O,lt,fe,Ie,Ve,le,ft),R=new uM(w),E=new hx(O),_e=new JS(O,E),H=new hM(O,E,ft,_e),re=new _M(O,H,E,_e,ft),L=new mM(O,Ve,ke),J=new tM(Ie),te=new U3(w,R,lt,Ve,_e,J),he=new r2(w,Ie),me=new B3,V=new W3(lt),ye=new ZS(w,R,fe,re,g,l),ue=new K3(w,re,Ve),ne=new s2(O,ft,Ve,fe),Z=new jS(O,lt,ft),se=new dM(O,lt,ft),ft.programs=te.programs,w.capabilities=Ve,w.extensions=lt,w.properties=Ie,w.renderLists=me,w.shadowMap=ue,w.state=fe,w.info=ft}v!==mi&&(P=new vM(v,t.width,t.height,o,i,s));const j=new n2(w,O);this.xr=j,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(T){T===void 0||T===pe||(pe=T,this.setSize(Me,Te,!1))},this.getSize=function(T){return T.set(Me,Te)},this.setSize=function(T,F,q=!0){if(j.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,Te=F,t.width=Math.floor(T*pe),t.height=Math.floor(F*pe),q===!0&&(t.style.width=T+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Me*pe,Te*pe).floor()},this.setDrawingBufferSize=function(T,F,q){Me=T,Te=F,pe=q,t.width=Math.floor(T*q),t.height=Math.floor(F*q),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(v===mi){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ae)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,F,q,G){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,F,q,G),fe.viewport(ae.copy(Ae).multiplyScalar(Xt()).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,F,q,G){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,F,q,G),fe.scissor(ve.copy(Xe).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){fe.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){De=T},this.setTransparentSort=function(T){vt=T},this.getClearColor=function(T){return T.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,q=!0){let G=0;if(T){let X=!1;if(Y!==null){const xe=Y.texture.format;X=m.has(xe)}if(X){const xe=Y.texture.type,Pe=_.has(xe),Se=ye.getClearColor(),be=ye.getClearAlpha(),Oe=Se.r,He=Se.g,rt=Se.b;Pe?(S[0]=Oe,S[1]=He,S[2]=rt,S[3]=be,O.clearBufferuiv(O.COLOR,0,S)):(A[0]=Oe,A[1]=He,A[2]=rt,A[3]=be,O.clearBufferiv(O.COLOR,0,A))}else G|=O.COLOR_BUFFER_BIT}F&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),P!==null&&P.dispose(),ye.dispose(),me.dispose(),V.dispose(),ke.dispose(),Ie.dispose(),R.dispose(),re.dispose(),H.dispose(),_e.dispose(),ne.dispose(),te.dispose(),j.dispose(),j.removeEventListener("sessionstart",Et),j.removeEventListener("sessionend",_t),tn.stop()};function ie(T){T.preventDefault(),vd("WebGLRenderer: Context Lost."),I=!0}function oe(){vd("WebGLRenderer: Context Restored."),I=!1;const T=ft.autoReset,F=ue.enabled,q=ue.autoUpdate,G=ue.needsUpdate,X=ue.type;ce(),ft.autoReset=T,ue.enabled=F,ue.autoUpdate=q,ue.needsUpdate=G,ue.type=X}function ee(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){const F=T.target;F.removeEventListener("dispose",ge),Ke(F)}function Ke(T){Ge(T),Ie.remove(T)}function Ge(T){const F=Ie.get(T).programs;F!==void 0&&(F.forEach(function(q){te.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,G,X,xe){F===null&&(F=it);const Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=li(T,F,q,G,X);fe.setMaterial(G,Pe);let be=q.index,Oe=1;if(G.wireframe===!0){if(be=H.getWireframeAttribute(q),be===void 0)return;Oe=2}const He=q.drawRange,rt=q.attributes.position;let Ne=He.start*Oe,et=(He.start+He.count)*Oe;xe!==null&&(Ne=Math.max(Ne,xe.start*Oe),et=Math.min(et,(xe.start+xe.count)*Oe)),be!==null?(Ne=Math.max(Ne,0),et=Math.min(et,be.count)):rt!=null&&(Ne=Math.max(Ne,0),et=Math.min(et,rt.count));const Ht=et-Ne;if(Ht<0||Ht===1/0)return;_e.setup(X,G,Se,q,be);let Rt,bt=Z;if(be!==null&&(Rt=E.get(be),bt=se,bt.setIndex(Rt)),X.isMesh)G.wireframe===!0?(fe.setLineWidth(G.wireframeLinewidth*Xt()),bt.setMode(O.LINES)):bt.setMode(O.TRIANGLES);else if(X.isLine){let vn=G.linewidth;vn===void 0&&(vn=1),fe.setLineWidth(vn*Xt()),X.isLineSegments?bt.setMode(O.LINES):X.isLineLoop?bt.setMode(O.LINE_LOOP):bt.setMode(O.LINE_STRIP)}else X.isPoints?bt.setMode(O.POINTS):X.isSprite&&bt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const vn=X._multiDrawStarts,Le=X._multiDrawCounts,Cn=X._multiDrawCount,dt=be?E.get(be).bytesPerElement:1,$r=Ie.get(G).currentProgram.getUniforms();for(let xn=0;xn<Cn;xn++)$r.setValue(O,"_gl_DrawID",xn),bt.render(vn[xn]/dt,Le[xn])}else if(X.isInstancedMesh)bt.renderInstances(Ne,Ht,X.count);else if(q.isInstancedBufferGeometry){const vn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Le=Math.min(q.instanceCount,vn);bt.renderInstances(Ne,Ht,Le)}else bt.render(Ne,Ht)};function Lt(T,F,q,G){D!==null&&T.isNodeMaterial&&D.setObject(G,T),nt===!0&&J.setState(T,q,!1),T.transparent===!0&&T.side===ir&&T.forceSinglePass===!1?(T.side=Xn,T.needsUpdate=!0,$n(T,F,G),T.side=ys,T.needsUpdate=!0,$n(T,F,G),T.side=ir):$n(T,F,G)}this.compile=function(T,F,q=null){q===null&&(q=T),D!==null&&D.renderStart(T,F,q),M=V.get(q),M.init(F),y.push(M),q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),K=this.localClippingEnabled,nt=J.init(this.clippingPlanes,K),nt===!0&&J.setGlobalState(this.clippingPlanes,F),D!==null&&ue.render(M.state.shadowsArray,q,F);const G=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const xe=X.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){const Se=xe[Pe];Lt(Se,q,F,X),G.add(Se)}else Lt(xe,q,F,X),G.add(xe)}),M=y.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(T,F,q=null){const G=this.compile(T,F,q);return new Promise(X=>{function xe(){if(G.forEach(function(Pe){const be=Ie.get(Pe).currentProgram;(be===void 0||be.isReady())&&G.delete(Pe)}),G.size===0){X(T);return}setTimeout(xe,10)}lt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Kt=null;function Dt(T){Kt&&Kt(T)}function Et(){tn.stop()}function _t(){tn.start()}const tn=new S0;tn.setAnimationLoop(Dt),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(T){Kt=T,j.setAnimationLoop(T),T===null?tn.stop():tn.start()},j.addEventListener("sessionstart",Et),j.addEventListener("sessionend",_t),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(T,F);const q=j.enabled===!0&&j.isPresenting===!0,G=P!==null&&(Y===null||q)&&P.begin(w,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,F,Y),M=V.get(T,y.length),M.init(F),M.state.textureUnits=ke.getTextureUnits(),y.push(M),je.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ut.setFromArrayCamera(F):Fe.setFromProjectionMatrix(je,Ai,F.reversedDepth),K=this.localClippingEnabled,nt=J.init(this.clippingPlanes,K),b=me.get(T,p.length),b.init(),p.push(b),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){const Pe=w.xr.getDepthSensingMesh();Pe!==null&&Tt(Pe,F,-1/0,w.sortObjects)}Tt(T,F,0,w.sortObjects),b.finish(),D!==null&&D.updateLights(M.state.lightsArray),w.sortObjects===!0&&b.sort(De,vt),Bt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Bt&&ye.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),nt===!0&&J.beginShadows();const X=M.state.shadowsArray;if(ue.render(X,T,F),nt===!0&&J.endShadows(),(G&&P.hasRenderPass())===!1){const Pe=b.opaque,Se=b.transmissive;if(M.setupLights(),F.isArrayCamera){const be=F.cameras;if(Se.length>0)for(let Oe=0,He=be.length;Oe<He;Oe++){const rt=be[Oe];qn(Pe,Se,T,rt)}Bt&&ye.render(T);for(let Oe=0,He=be.length;Oe<He;Oe++){const rt=be[Oe];gn(b,T,rt,rt.viewport)}}else Se.length>0&&qn(Pe,Se,T,F),Bt&&ye.render(T),gn(b,T,F)}Y!==null&&U===0&&(ke.updateMultisampleRenderTarget(Y),ke.updateRenderTargetMipmap(Y)),G&&P.end(w),T.isScene===!0&&T.onAfterRender(w,T,F),_e.resetDefaultState(),z=-1,C=null,y.pop(),y.length>0?(M=y[y.length-1],ke.setTextureUnits(M.state.textureUnits),nt===!0&&J.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,D!==null&&D.renderEnd()};function Tt(T,F,q,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){const Pe=F.isArrayCamera?ut:Fe;if(!T.frustumCulled||T.intersectsFrustum(Pe)){G&&At.setFromMatrixPosition(T.matrixWorld).applyMatrix4(je);const Se=re.update(T),be=T.material;be.visible&&b.push(T,Se,be,q,At.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){const Pe=F.isArrayCamera?ut:Fe;if(!T.frustumCulled||T.intersectsFrustum(Pe)){const Se=re.update(T),be=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),At.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),At.copy(Se.boundingSphere.center)),At.applyMatrix4(T.matrixWorld).applyMatrix4(je)),Array.isArray(be)){const Oe=Se.groups;for(let He=0,rt=Oe.length;He<rt;He++){const Ne=Oe[He],et=be[Ne.materialIndex];et&&et.visible&&b.push(T,Se,et,q,At.z,Ne,F)}}else be.visible&&b.push(T,Se,be,q,At.z,null,F)}}}const xe=T.children;for(let Pe=0,Se=xe.length;Pe<Se;Pe++)Tt(xe[Pe],F,q,G)}function gn(T,F,q,G){const{opaque:X,transmissive:xe,transparent:Pe}=T;M.setupLightsView(q),nt===!0&&J.setGlobalState(w.clippingPlanes,q),G&&fe.viewport(ae.copy(G)),X.length>0&&kt(X,F,q),xe.length>0&&kt(xe,F,q),Pe.length>0&&kt(Pe,F,q),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function qn(T,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){const Ne=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Vi(1,1,{generateMipmaps:!0,type:Ne?Ci:mi,minFilter:va,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const xe=M.state.transmissionRenderTarget[G.id],Pe=G.viewport||ae;xe.setSize(Pe.z*w.transmissionResolutionScale,Pe.w*w.transmissionResolutionScale);const Se=w.getRenderTarget(),be=w.getActiveCubeFace(),Oe=w.getActiveMipmapLevel();w.setRenderTarget(xe),w.getClearColor($),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),Bt&&ye.render(q);const He=w.toneMapping;w.toneMapping=hr;const rt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),nt===!0&&J.setGlobalState(w.clippingPlanes,G),kt(T,q,G),ke.updateMultisampleRenderTarget(xe),ke.updateRenderTargetMipmap(xe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let et=0,Ht=F.length;et<Ht;et++){const Rt=F[et],{object:bt,geometry:vn,material:Le,group:Cn}=Rt;if(Le.side===ir&&bt.layers.test(G.layers)){const dt=Le.side;Le.side=Xn,Le.needsUpdate=!0,Qt(bt,q,G,vn,Le,Cn),Le.side=dt,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(ke.updateMultisampleRenderTarget(xe),ke.updateRenderTargetMipmap(xe))}w.setRenderTarget(Se,be,Oe),w.setClearColor($,de),rt!==void 0&&(G.viewport=rt),w.toneMapping=He}function kt(T,F,q){const G=F.isScene===!0?F.overrideMaterial:null;for(let X=0,xe=T.length;X<xe;X++){const Pe=T[X],{object:Se,geometry:be,group:Oe}=Pe;let He=Pe.material;He.allowOverride===!0&&G!==null&&(He=G),Se.layers.test(q.layers)&&Qt(Se,F,q,be,He,Oe)}}function Qt(T,F,q,G,X,xe){D!==null&&X.isNodeMaterial&&D.setObject(T,X),T.onBeforeRender(w,F,q,G,X,xe),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(w,F,q,G,T,xe),X.transparent===!0&&X.side===ir&&X.forceSinglePass===!1?(X.side=Xn,X.needsUpdate=!0,w.renderBufferDirect(q,F,G,X,T,xe),X.side=ys,X.needsUpdate=!0,w.renderBufferDirect(q,F,G,X,T,xe),X.side=ir):w.renderBufferDirect(q,F,G,X,T,xe),T.onAfterRender(w,F,q,G,X,xe)}function nn(T){let F=0;for(const q of T)q.texture!==null&&F++;return F}function $n(T,F,q){F.isScene!==!0&&(F=it);const G=Ie.get(T),X=M.state.lights,xe=M.state.shadowsArray,Pe=X.state.version,Se=te.getParameters(T,X.state,xe,F,q,M.state.lightProbeGridArray),be=te.getProgramCacheKey(Se);let Oe=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;const He=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=R.get(T.envMap||G.environment,He),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",ge),Oe=new Map,G.programs=Oe,G.programVariants=new Map);let rt=Oe.get(be);if(rt!==void 0){if(G.currentProgram===rt&&G.lightsStateVersion===Pe)return zt(T,Se),rt}else Se.uniforms=te.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,q,Se),T.onBeforeCompile(Se,w),rt=te.acquireProgram(Se,be),Oe.set(be,rt),G.uniforms=Se.uniforms;const Ne=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=J.uniform),zt(T,Se),G.needsLights=Po(T),G.lightsStateVersion=Pe,G.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=nn(M.state.lightProbeGridArray),G.currentProgram=rt,G.uniformsList=null,rt}function Ds(T,F,q,G,X){const xe=Ie.get(T),Pe=xe.currentProgram.id+","+G+","+X;let Se=xe.programVariants.get(Pe);return Se===void 0?(Se=$n(T,F,q),xe.programVariants.set(Pe,Se)):(xe.currentProgram=Se,xe.uniformsList=null,xe.outputColorSpace=G,xe.toneMapping=X),Se}function rn(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Bl.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function zt(T,F){const q=Ie.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function li(T,F,q,G,X){F.isScene!==!0&&(F=it),ke.resetTextureUnits();const xe=F.fog,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,Se=Y===null?w.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:at.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Oe=R.get(G.envMap||Pe,be),He=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,rt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ne=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,Ht=!!q.morphAttributes.color;let Rt=hr;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Rt=w.toneMapping);const bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vn=bt!==void 0?bt.length:0,Le=Ie.get(G),Cn=M.state.lights;if(nt===!0&&(K===!0||T!==C)){const Ct=T===C&&G.id===z;J.setState(G,T,Ct)}let dt=!1,$r=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Cn.state.version||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==Oe||G.fog===!0&&Le.fog!==xe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==rt||Le.morphTargets!==Ne||Le.morphNormals!==et||Le.morphColors!==Ht||Le.morphTargetsCount!==vn||Le.numLightProbeGrids!==nn(M.state.lightProbeGridArray)?dt=!0:(Le.outputColorSpace!==Se||Le.toneMapping!==Rt)&&($r=!0):(dt=!0,Le.__version=G.version);let xn=Le.currentProgram;(dt===!0||$r===!0)&&(xn=$r===!0?Ds(G,F,X,Se,Rt):$n(G,F,X),D&&G.isNodeMaterial&&D.onUpdateProgram(G,xn,Le));let Lo=!1,Sr=!1,Kr=!1;const ct=xn.getUniforms(),un=Le.uniforms;if(fe.useProgram(xn.program)&&(Lo=!0,Sr=!0,Kr=!0),G.id!==z&&(z=G.id,Sr=!0),Lo||C!==T){fe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ct.setValue(O,"projectionMatrix",T.projectionMatrix),ct.setValue(O,"viewMatrix",T.matrixWorldInverse);const sn=ct.map.cameraPosition;sn!==void 0&&sn.setValue(O,Wt.setFromMatrixPosition(T.matrixWorld)),Ve.logarithmicDepthBuffer&&ct.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ct.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),C!==T&&(C=T,Sr=!0,Kr=!0)}if(Le.needsLights&&(Cn.state.sunShadowMap.length>0&&ct.setValue(O,"sunShadowMap",Cn.state.sunShadowMap,ke),Cn.state.directionalShadowMap.length>0&&ct.setValue(O,"directionalShadowMap",Cn.state.directionalShadowMap,ke),Cn.state.spotShadowMap.length>0&&ct.setValue(O,"spotShadowMap",Cn.state.spotShadowMap,ke),Cn.state.pointShadowMap.length>0&&ct.setValue(O,"pointShadowMap",Cn.state.pointShadowMap,ke)),X.isSkinnedMesh){ct.setOptional(O,X,"bindMatrix"),ct.setOptional(O,X,"bindMatrixInverse");const Ct=X.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),ct.setValue(O,"boneTexture",Ct.boneTexture,ke))}X.isBatchedMesh&&(ct.setOptional(O,X,"batchingTexture"),ct.setValue(O,"batchingTexture",X._matricesTexture,ke),ct.setOptional(O,X,"batchingIdTexture"),ct.setValue(O,"batchingIdTexture",X._indirectTexture,ke),ct.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ct.setValue(O,"batchingColorTexture",X._colorsTexture,ke));const xi=q.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&L.update(X,q,xn),(Sr||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,ct.setValue(O,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=o2()),Sr){if(ct.setValue(O,"toneMappingExposure",w.toneMappingExposure),Le.needsLights&&Aa(un,Kr),xe&&G.fog===!0&&he.refreshFogUniforms(un,xe),he.refreshMaterialUniforms(un,G,pe,Te,M.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.numLightProbeGrids>0){const Ct=x;let sn=0;for(const Pi of M.state.lightProbeGridArray)Pi.texture!==null&&(Ct.textures[sn]=Pi.texture,Ct.min[sn]=Pi.boundingBox.min,Ct.max[sn]=Pi.boundingBox.max,Ct.resolution[sn]=Pi.resolution,Ct.intensity[sn]=Pi.intensity,sn++);for(const Pi in Ct)Ct[Pi].length=sn;un.probesSH.value=Ct.textures,un.probesMin.value=Ct.min,un.probesMax.value=Ct.max,un.probesResolution.value=Ct.resolution,un.probesIntensity.value=Ct.intensity}Bl.upload(O,rn(Le),un,ke)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Bl.upload(O,rn(Le),un,ke),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ct.setValue(O,"center",X.center),ct.setValue(O,"modelViewMatrix",X.modelViewMatrix),ct.setValue(O,"normalMatrix",X.normalMatrix),ct.setValue(O,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){const Ct=G.uniformsGroups;for(let sn=0,Pi=Ct.length;sn<Pi;sn++){const yh=Ct[sn];ne.update(yh,xn),ne.bind(yh,xn)}}return xn}function Aa(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Po(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,F,q){const G=Ie.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ie.get(T.texture).__webglTexture=F,Ie.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const q=Ie.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){Y=T,W=F,U=q;let G=null,X=!1,xe=!1;if(T){const Se=Ie.get(T);if(Se.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),ae.copy(T.viewport),ve.copy(T.scissor),ze=T.scissorTest,fe.viewport(ae),fe.scissor(ve),fe.setScissorTest(ze),z=-1;return}else if(Se.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(Se.__hasExternalTextures)ke.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const He=T.depthTexture;if(Se.__boundDepthTexture!==He){if(He!==null&&Ie.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}const be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(xe=!0);const Oe=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?G=Oe[F][q]:G=Oe[F],X=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?G=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?G=Oe[q]:G=Oe,ae.copy(T.viewport),ve.copy(T.scissor),ze=T.scissorTest}else ae.copy(Ae).multiplyScalar(pe).round(),ve.copy(Xe).multiplyScalar(pe).round(),ze=Ue;if(q!==0&&(G=N),fe.bindFramebuffer(O.FRAMEBUFFER,G)&&fe.drawBuffers(T,G),fe.viewport(ae),fe.scissor(ve),fe.setScissorTest(ze),X){const Se=Ie.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,q)}else if(xe){const Se=F;for(let be=0;be<T.textures.length;be++){const Oe=Ie.get(T.textures[be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+be,Oe.__webglTexture,q,Se)}}else if(T!==null&&q!==0){const Se=Ie.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,q)}z=-1};function xr(T){const F=Ie.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Ve.textureFormatReadable(T.format),F.__typeReadable=Ve.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,q,G,X,xe,Pe,Se=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe]),Array.isArray(be)&&(be=be[0]),be){const Oe=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,be);try{const He=T.textures[Se],rt=He.format,Ne=He.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);const et=xr(He);if(et.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&q>=0&&q<=T.height-X&&O.readPixels(F,q,G,X,le.convert(rt),le.convert(Ne),xe)}finally{fe.bindFramebuffer(O.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,G,X,xe,Pe,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe]),Array.isArray(be)&&(be=be[0]),be)if(F>=0&&F<=T.width-G&&q>=0&&q<=T.height-X){const Oe=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,be);const He=T.textures[Se],rt=He.format,Ne=He.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);const et=xr(He);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ht),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(F,q,G,X,le.convert(rt),le.convert(Ne),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);const Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Mv(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ht),O.deleteSync(Rt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,q=0){const G=Math.pow(2,-q),X=Math.floor(T.image.width*G),xe=Math.floor(T.image.height*G),Pe=F!==null?F.x:0,Se=F!==null?F.y:0;ke.setTexture2D(T,0),fe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Pe,Se,X,xe),fe.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,G=null,X=0,xe=0){let Pe,Se,be,Oe,He,rt,Ne,et,Ht;const Rt=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(q!==null)Pe=q.max.x-q.min.x,Se=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,He=q.min.y,rt=q.isBox3?q.min.z:0;else{const ct=Math.pow(2,-X);Pe=Math.floor(T.width*ct),Se=Math.floor(T.height*ct),T.isDataArrayTexture?be=Rt.depth:T.isData3DTexture?be=Math.floor(Rt.depth*ct):be=1,Oe=0,He=0,rt=0}G!==null?(Ne=G.x,et=G.y,Ht=G.z):(Ne=0,et=0,Ht=0);const bt=le.convert(F.format),vn=le.convert(F.type);let Le;F.isData3DTexture?(ke.setTexture3D(F,0),Le=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ke.setTexture2DArray(F,0),Le=O.TEXTURE_2D_ARRAY):(ke.setTexture2D(F,0),Le=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const Cn=fe.getParameter(O.UNPACK_ROW_LENGTH),dt=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),$r=fe.getParameter(O.UNPACK_SKIP_PIXELS),xn=fe.getParameter(O.UNPACK_SKIP_ROWS),Lo=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),fe.pixelStorei(O.UNPACK_SKIP_ROWS,He),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,rt);const Sr=T.isDataArrayTexture||T.isData3DTexture,Kr=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const ct=Ie.get(T),un=Ie.get(F),xi=Ie.get(ct.__renderTarget),Ct=Ie.get(un.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,xi.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let sn=0;sn<be;sn++)Sr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,X,rt+sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,xe,Ht+sn)),O.blitFramebuffer(Oe,He,Oe+Pe,He+Se,Ne,et,Ne+Pe,et+Se,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ie.has(T)){const ct=Ie.get(T),un=Ie.get(F);fe.bindFramebuffer(O.READ_FRAMEBUFFER,k),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let xi=0;xi<be;xi++)Sr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.__webglTexture,X,rt+xi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,X),Kr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,xe,Ht+xi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,xe),X!==0?O.blitFramebuffer(Oe,He,Oe+Pe,He+Se,Ne,et,Ne+Pe,et+Se,O.COLOR_BUFFER_BIT,O.NEAREST):Kr?O.copyTexSubImage3D(Le,xe,Ne,et,Ht+xi,Oe,He,Pe,Se):O.copyTexSubImage2D(Le,xe,Ne,et,Oe,He,Pe,Se);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Kr?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Le,xe,Ne,et,Ht,Pe,Se,be,bt,vn,Rt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,xe,Ne,et,Ht,Rt.width,Rt.height,be,bt,Rt.data):O.texSubImage3D(Le,xe,Ne,et,Ht,Pe,Se,be,bt,vn,Rt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,Ne,et,Pe,Se,bt,vn,Rt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Ne,et,Rt.width,Rt.height,bt,Rt.data):O.texSubImage2D(O.TEXTURE_2D,xe,Ne,et,Pe,Se,bt,vn,Rt);fe.pixelStorei(O.UNPACK_ROW_LENGTH,Cn),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,$r),fe.pixelStorei(O.UNPACK_SKIP_ROWS,xn),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,Lo),xe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Le),fe.unbindTexture()},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),fe.unbindTexture()},this.resetState=function(){W=0,U=0,Y=null,fe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const c2=750,u2=JSON.parse('{"Н":{"o":"M L Q4 Q3 L Q3 Q3 L Q3 Q3 L Q6 Q3 L Q4 Q3 L Q3 Q3 Z","p":[[575,750,990,750,990,687,990,561,990,435,990,371,990,279,990,93,990,0,575,0,575,61,575,183,575,244,575,245,574,246,573,246,436,246,435,246,435,245,435,244,435,183,435,61,435,0,20,0,20,60,20,180,20,300,20,420,20,540,20,600,20,638,20,713,20,750,435,750,435,702,435,604,435,507,435,458,435,457,435,456,436,456,573,456,574,456,575,457,575,458,575,531,575,677,575,750],[588,729,953,729,955,671,955,551,954,428,954,366,954,280,958,107,963,23,596,23,598,77,600,186,600,241,600,252,587,267,575,267,427,267,418,267,410,252,410,241,410,186,412,76,416,23,41,23,41,76,46,189,55,306,65,423,70,540,70,597,70,630,69,697,68,729,428,729,424,686,414,593,410,500,410,455,410,447,418,435,427,435,575,435,588,435,600,451,600,463,600,531,594,666,588,729],[587,731,956,731,958,673,958,552,957,429,957,367,957,280,961,106,965,21,594,21,596,76,598,186,598,241,598,252,586,265,575,265,428,265,420,265,412,252,412,241,412,186,414,75,418,21,39,21,39,75,44,188,53,305,61,423,66,540,66,597,66,631,65,698,64,731,429,731,424,687,416,594,412,501,412,455,412,448,420,437,428,437,575,437,587,437,598,451,598,462,598,531,592,667,587,731],[639,645,807,645,816,607,816,510,810,401,810,346,810,283,827,163,855,115,677,115,691,144,704,199,704,224,704,280,640,351,581,351,395,351,351,351,308,279,308,231,308,202,324,141,338,115,126,115,126,143,155,227,198,330,242,438,271,543,271,587,271,603,266,632,261,645,403,645,376,620,333,550,309,476,309,443,309,404,349,351,395,351,581,351,642,351,702,425,702,483,702,534,671,623,639,645]],"w":[1010,1007,1007,989]},"И":{"o":"M L Q6 L L Q6 L Q3 Q6 L L Q3 Q6 Z","p":[[405,750,405,336,405,336,405,335,406,335,407,335,407,335,407,335,548,750,996,750,996,675,996,525,996,375,996,225,996,75,996,0,611,0,611,88,611,272,611,360,611,360,611,361,610,361,609,361,609,360,609,360,483,0,20,0,20,94,20,281,20,375,20,413,20,488,20,563,20,638,20,713,20,750],[380,729,380,328,380,321,387,311,396,308,407,309,415,313,416,317,558,729,940,729,939,653,946,506,954,364,964,224,971,89,971,23,621,23,627,105,632,277,632,354,632,365,624,377,613,383,601,383,592,379,591,376,467,23,49,23,62,114,71,288,71,372,71,411,66,485,57,556,48,626,44,695,45,729],[382,731,382,329,382,322,388,313,397,310,406,311,414,315,415,319,557,731,945,731,944,655,950,508,958,364,967,224,973,88,973,21,620,21,625,104,630,276,630,355,630,365,623,376,613,381,602,381,594,378,593,375,468,21,47,21,58,112,67,287,67,372,67,411,62,485,54,557,46,627,42,696,43,731],[281,645,281,296,281,259,311,216,357,200,406,205,444,228,450,245,595,645,716,645,713,568,742,433,788,317,835,221,868,144,868,115,658,115,690,174,717,295,717,332,717,383,681,444,626,472,569,474,526,456,521,441,403,115,165,115,227,193,275,314,275,362,275,406,246,475,204,531,164,579,140,623,144,645]],"w":[1016,1011,1012,992]},"Ч":{"o":"M Q3 Q3 Q3 Q5 L Q4 Q3 Z M Q5 Q6 L Q3 Q3 Q3 L Q3 Z","p":[[597,0,597,47,597,154,597,216,597,272,597,353,597,357,597,362,597,397,597,422,597,455,597,546,597,643,597,726,597,750,1051,750,1051,658,1051,473,1051,288,1051,196,1051,147,1051,49,1051,0,329,189,272,189,161,217,70,278,16,378,16,451,16,502,16,568,16,615,16,657,16,710,16,750,467,750,467,642,467,505,467,470,467,418,516,382,543,382,563,382,595,396,597,401,507,222,470,207,378,189,329,189],[586,23,588,66,590,166,590,225,590,280,586,360,580,364,583,371,586,408,586,433,586,463,585,545,583,632,580,706,578,729,975,729,975,645,973,471,970,296,970,208,970,161,972,69,973,23,316,213,264,213,165,238,84,294,36,385,36,451,36,497,36,559,35,604,34,646,32,694,31,729,426,729,421,634,414,506,414,463,414,415,458,373,485,371,504,370,533,380,537,384,465,240,434,228,357,213,316,213],[587,21,589,64,591,166,591,224,591,279,586,359,581,363,584,370,587,407,587,432,587,462,586,545,584,632,582,708,580,731,982,731,982,646,980,472,977,295,977,207,977,160,979,67,980,21,317,211,265,211,165,236,83,292,34,384,34,451,34,498,34,560,33,605,32,647,31,696,30,731,430,731,425,635,418,505,418,464,418,415,463,374,490,372,509,371,538,381,542,385,469,238,438,226,358,211,317,211],[541,115,552,141,564,219,564,259,564,309,541,386,513,391,527,402,540,447,540,476,540,496,534,541,524,586,510,627,501,645,671,645,671,594,661,465,650,327,650,259,650,220,655,148,661,115,265,309,235,309,181,324,138,357,114,413,114,453,114,481,113,526,110,564,106,597,99,629,94,645,263,645,234,606,203,509,203,435,203,399,226,337,254,323,263,319,285,314,298,314,297,312,290,311,273,309,265,309]],"w":[1071,1019,1024,773]},"Е":{"o":"M L Q3 L Q5 L L L Q4 L Q5 L L L Q6 Q3 L Z","p":[[861,498,426,498,425,498,425,498,425,498,425,443,425,442,425,441,425,441,426,441,426,441,846,441,846,300,426,300,426,300,425,300,425,299,425,298,425,242,425,242,425,242,425,242,426,242,426,242,867,242,867,0,20,0,20,59,20,178,20,296,20,415,20,534,20,593,20,632,20,711,20,750,861,750],[828,527,439,527,422,527,403,514,403,495,403,451,403,443,409,434,416,431,423,430,424,430,808,430,808,316,424,316,419,316,409,313,403,306,403,298,403,253,403,249,406,236,414,225,433,217,447,217,856,217,856,23,45,23,44,75,48,186,56,300,65,415,70,531,70,588,70,623,69,695,67,729,828,729],[831,525,439,525,422,525,405,512,405,495,405,450,405,443,410,435,417,432,423,431,424,431,811,431,811,315,424,315,420,315,411,312,405,305,405,298,405,252,405,248,408,237,415,226,432,219,445,219,857,219,857,21,43,21,42,74,46,185,53,300,61,416,66,532,66,589,66,624,65,696,63,731,831,731],[693,645,492,645,411,645,315,575,315,485,315,482,315,445,342,404,378,386,410,382,416,382,659,382,659,382,416,382,392,382,345,366,315,328,315,296,315,294,315,275,329,217,372,159,458,120,529,120,811,120,811,115,144,115,138,141,161,218,201,313,243,416,273,520,273,568,273,589,266,627,258,645,693,645]],"w":[885,882,882,871]},"Г":{"o":"M Q5 Q3 L L L Q5 Q4 Z","p":[[20,0,20,71,20,213,20,354,20,496,20,567,20,613,20,704,20,750,787,750,787,446,436,446,436,446,436,446,436,446,436,445,436,445,436,371,436,222,436,74,436,0],[44,23,43,89,47,223,56,360,63,498,63,567,63,608,63,689,61,729,762,729,762,485,453,485,437,485,417,475,406,460,402,440,402,431,402,356,409,215,418,84,421,23],[42,21,41,87,45,222,53,359,59,497,59,567,59,608,59,690,57,731,764,731,764,482,452,482,437,482,419,473,409,459,405,441,405,432,405,357,411,216,419,83,422,21],[137,115,131,160,158,265,200,381,233,505,233,569,233,588,230,626,225,645,663,645,663,640,519,640,440,640,340,593,285,515,264,421,264,374,264,296,299,187,343,124,358,115]],"w":[800,782,784,708]},"О":{"o":"M Q8 Q7 Q4 Q6 Z M Q6 Q5 Q5 Q4 Z","p":[[560,-30,475,-30,334,-7,220,34,133,92,70,163,29,243,10,331,10,376,10,435,41,541,102,631,193,702,315,753,468,780,560,780,744,780,988,676,1110,494,1110,376,1110,312,1072,193,990,90,860,13,679,-30,560,-30,561,288,588,288,629,298,658,315,677,338,685,363,685,376,685,391,672,421,644,446,596,462,561,462,526,462,477,447,448,422,435,391,435,375,435,354,459,314,515,288,561,288],[557,-3,465,-3,323,18,218,57,144,111,96,179,70,259,59,348,59,396,59,452,81,549,128,628,204,690,314,733,461,755,554,755,727,755,960,652,1077,471,1077,355,1077,299,1044,193,970,102,849,35,675,-3,557,-3,564,253,597,253,645,270,679,297,701,332,710,369,710,386,710,411,691,453,652,483,593,499,554,499,512,499,456,483,425,455,412,417,412,394,412,356,446,292,513,253,564,253],[557,-5,466,-5,324,16,218,54,143,109,94,178,66,257,55,346,55,394,55,450,77,548,126,628,204,691,314,735,462,757,555,757,729,757,962,654,1080,473,1080,357,1080,300,1046,193,972,102,850,33,675,-5,557,-5,564,256,596,256,644,272,677,299,698,333,708,369,708,385,708,409,689,450,651,480,593,496,555,496,513,496,458,481,427,452,414,415,414,392,414,356,447,294,513,256,564,256],[548,108,429,108,283,120,209,146,188,188,202,246,230,322,255,417,255,475,255,519,241,579,232,618,249,640,308,650,429,652,530,652,661,652,846,552,944,381,944,272,944,242,932,192,890,151,804,123,659,108,548,108,577,113,630,113,708,155,763,225,797,308,812,389,812,422,812,490,764,578,683,627,582,647,530,647,457,647,372,630,332,590,321,522,321,471,321,366,390,205,507,113,577,113]],"w":[1120,1120,1120,1118]},"В":{"o":"M L Q4 Q4 Q4 Q4 Q5 L Q5 Q3 Z M Q3 Q4 Q2 L Q3 Q5 L Q3 Z M Q3 Q4 Q3 Q2 L Q4 Q3 Z","p":[[20,750,801,750,868,750,956,699,1001,619,1001,575,1001,531,955,448,865,396,798,396,798,396,797,396,798,395,798,395,879,395,985,337,1037,247,1037,197,1037,160,1008,90,950,33,864,0,807,0,20,0,20,68,20,203,20,339,20,474,20,542,20,594,20,698,20,750,414,356,414,345,414,323,414,312,414,304,414,289,414,275,414,268,414,267,415,267,557,267,584,267,611,295,611,313,611,322,605,337,594,350,577,357,566,357,415,357,415,357,414,356,414,356,415,497,414,497,414,496,414,496,414,490,414,475,414,460,414,452,414,441,414,418,414,408,414,407,415,407,552,407,570,407,594,420,606,441,606,453,606,470,583,497,561,497],[62,729,790,729,848,729,923,687,961,619,961,582,961,543,922,472,842,425,783,421,774,417,767,403,775,387,788,380,863,375,961,320,1010,239,1010,195,1010,163,984,101,932,52,850,23,793,23,44,23,44,88,50,216,60,343,66,472,66,537,66,584,65,681,62,729,413,361,404,352,396,320,396,302,396,289,401,263,408,243,413,238,413,237,414,237,559,237,595,237,629,271,629,293,629,306,620,330,603,350,580,362,567,362,414,362,414,362,413,361,413,361,414,526,413,526,413,525,413,525,408,520,401,499,396,473,396,460,396,442,404,410,413,402,413,401,414,401,551,401,573,401,603,421,619,452,619,469,619,492,590,526,561,526],[58,731,791,731,849,731,926,688,965,619,965,581,965,542,924,470,844,422,784,419,776,415,769,402,777,388,789,381,864,377,963,322,1012,240,1012,195,1012,163,987,101,933,51,851,21,794,21,42,21,42,87,48,215,56,343,62,472,62,538,62,585,61,682,58,731,413,360,405,351,398,320,398,303,398,290,402,265,409,246,413,240,413,239,414,239,559,239,594,239,627,273,627,295,627,307,618,330,602,350,580,361,567,361,414,361,414,361,413,360,413,360,414,524,413,524,413,523,413,523,409,518,402,497,398,472,398,459,398,442,405,411,413,403,413,402,414,402,551,402,573,402,602,421,618,452,618,468,618,490,590,524,561,524],[230,645,751,645,768,645,791,636,802,620,802,609,802,594,787,568,752,540,722,523,677,498,646,429,688,355,753,319,800,294,866,251,901,211,901,187,901,174,892,148,859,127,793,115,736,115,136,115,136,169,171,265,218,359,253,460,253,520,253,549,242,611,230,645,410,380,365,380,326,310,326,264,326,229,347,160,385,115,410,115,410,115,412,115,568,115,641,115,700,175,700,215,700,243,677,301,639,350,593,380,570,380,412,380,412,380,410,380,410,380,412,645,411,645,410,645,410,645,387,645,348,597,325,525,325,488,325,445,364,380,410,380,410,380,412,380,548,380,585,380,639,426,670,496,670,532,670,576,618,645,560,645]],"w":[1046,1045,1045,1043]},"С":{"o":"M Q8 Q6 Q4 L Q5 Q4 Q6 Q3 L Q5 Z","p":[[560,-30,481,-30,347,-10,234,28,145,82,77,150,32,231,10,323,10,374,10,457,64,589,163,685,300,749,466,780,560,780,726,780,958,700,1093,550,1110,443,685,374,685,397,665,430,631,450,586,460,560,460,524,460,468,441,435,404,435,376,435,359,447,331,469,310,500,297,538,290,560,290,613,290,685,333,685,374,1110,331,1099,257,1024,127,891,27,694,-30,560,-30],[561,-4,474,-4,338,17,235,55,159,110,109,178,78,258,63,347,61,395,58,472,101,591,186,675,308,730,467,755,561,755,709,755,923,688,1050,559,1067,468,691,406,691,429,674,464,641,487,591,499,559,499,515,499,446,478,408,431,408,392,408,367,426,324,458,290,499,267,547,254,571,254,621,254,691,298,696,347,1067,305,1057,241,986,129,860,44,679,-4,561,-4],[561,-6,475,-6,339,15,235,53,158,108,106,176,74,256,59,345,57,393,55,471,98,591,184,676,308,731,467,757,561,757,710,757,926,688,1054,558,1071,466,691,403,691,426,673,461,640,484,591,496,559,496,515,496,448,475,410,429,410,391,410,366,428,325,459,292,500,269,546,257,570,257,620,257,691,301,695,349,1071,307,1061,242,989,129,863,43,680,-6,561,-6],[566,102,447,102,305,126,236,168,218,225,232,292,257,365,272,440,264,476,252,530,246,598,272,636,342,653,467,657,564,657,643,657,781,636,878,598,896,571,715,535,717,557,710,599,679,632,613,652,556,652,475,652,358,620,296,537,296,458,296,402,339,299,409,211,494,145,578,109,613,109,651,109,714,161,736,236,898,199,892,175,830,139,736,115,623,102,566,102]],"w":[1122,1119,1119,1107]},"Ё":{"o":"M L Q3 L Q5 L L L Q4 L Q5 L L L Q6 Q3 L Z M Q2 L Q3 L Q3 L Q3 Z M Q2 L Q3 L Q2 L Q3 Z","p":[[861,498,426,498,425,498,425,498,425,498,425,443,425,442,425,441,425,441,426,441,426,441,846,441,846,300,426,300,426,300,425,300,425,299,425,298,425,242,425,242,425,242,425,242,426,242,426,242,867,242,867,0,20,0,20,59,20,178,20,296,20,415,20,534,20,593,20,632,20,711,20,750,861,750,464,822,463,822,463,823,463,983,463,984,463,984,464,984,783,984,784,984,784,984,784,983,784,823,784,822,784,822,783,822,103,822,102,822,102,823,102,983,102,984,102,984,103,984,422,984,423,984,423,983,423,823,423,822,423,822,422,822],[828,527,439,527,422,527,403,514,403,495,403,451,403,443,409,434,416,431,423,430,424,430,808,430,808,316,424,316,419,316,409,313,403,306,403,298,403,253,403,249,406,236,414,225,433,217,447,217,856,217,856,23,45,23,44,75,48,186,56,300,65,415,70,531,70,588,70,623,69,695,67,729,828,729,497,830,487,830,487,838,487,966,487,970,491,973,495,973,752,973,757,973,761,969,761,965,761,836,761,833,759,830,753,830,138,832,131,832,131,836,131,964,131,967,133,971,137,971,393,971,400,971,400,966,400,837,400,835,398,832,395,832],[831,525,439,525,422,525,405,512,405,495,405,450,405,443,410,435,417,432,423,431,424,431,811,431,811,315,424,315,420,315,411,312,405,305,405,298,405,252,405,248,408,237,415,226,432,219,445,219,857,219,857,21,43,21,42,74,46,185,53,300,61,416,66,532,66,589,66,624,65,696,63,731,831,731,493,829,485,829,485,837,485,967,485,971,489,974,492,974,755,974,760,974,763,970,763,967,763,835,763,832,761,829,755,829,135,831,129,831,129,835,129,966,129,968,130,972,134,972,395,972,402,972,402,967,402,836,402,834,400,831,397,831],[693,645,492,645,411,645,315,575,315,485,315,482,315,445,342,404,378,386,410,382,416,382,659,382,659,382,416,382,392,382,345,366,315,328,315,296,315,294,315,275,329,217,372,159,458,120,529,120,811,120,811,115,144,115,138,141,161,218,201,313,243,416,273,520,273,568,273,589,266,627,258,645,693,645,627,858,584,858,584,898,584,900,584,913,599,927,618,927,627,927,650,927,670,906,670,892,670,889,670,876,655,858,634,858,278,867,248,867,248,888,248,890,248,901,260,918,274,918,278,918,308,918,308,898,308,895,308,885,298,867,284,867]],"w":[885,882,882,871]},"N":{"o":"M L Q6 Q3 L L Q6 Q3 L Q6 L L Q6 Z","p":[[611,750,996,750,996,713,996,638,996,563,996,488,996,413,996,375,996,281,996,94,996,0,533,0,407,360,407,360,407,361,406,361,405,361,405,360,405,360,405,272,405,88,405,0,20,0,20,75,20,225,20,375,20,525,20,675,20,750,468,750,609,335,609,335,609,335,610,335,611,335,611,336,611,336],[635,729,970,729,971,695,966,626,957,556,949,485,943,411,943,372,943,288,953,114,966,23,547,23,423,376,422,379,413,383,401,383,390,377,382,365,382,354,382,277,387,105,394,23,44,23,44,89,50,224,60,364,69,506,75,653,74,729,457,729,598,317,600,313,608,309,619,308,628,311,635,321,635,328],[633,731,972,731,973,696,968,627,960,557,952,485,947,411,947,372,947,287,957,112,968,21,546,21,422,375,421,378,412,381,401,381,391,376,384,365,384,355,384,276,389,104,395,21,42,21,42,88,48,224,57,364,65,508,70,655,69,731,458,731,599,319,601,315,608,311,618,310,627,313,633,322,633,329],[727,645,864,645,868,623,844,579,804,531,762,475,733,406,733,362,733,314,782,193,843,115,605,115,487,441,482,456,439,474,382,472,327,444,291,383,291,332,291,295,318,174,350,115,140,115,140,144,173,221,220,317,266,433,295,568,292,645,413,645,558,245,564,228,602,205,651,200,697,216,727,259,727,296]],"w":[1016,1016,1016,1015]},"O":{"o":"M Q8 Q7 Q4 Q6 Z M Q6 Q5 Q5 Q4 Z","p":[[560,-30,475,-30,334,-7,220,34,133,92,70,163,29,243,10,331,10,376,10,435,41,541,102,631,193,702,315,753,468,780,560,780,744,780,988,676,1110,494,1110,376,1110,312,1072,193,990,90,860,13,679,-30,560,-30,561,288,588,288,629,298,658,315,677,338,685,363,685,376,685,391,672,421,644,446,596,462,561,462,526,462,477,447,448,422,435,391,435,375,435,354,459,314,515,288,561,288],[557,-3,465,-3,323,18,218,57,144,111,96,179,70,259,59,348,59,396,59,452,81,549,128,628,204,690,314,733,461,755,554,755,727,755,960,652,1077,471,1077,355,1077,299,1044,193,970,102,849,35,675,-3,557,-3,564,253,597,253,645,270,679,297,701,332,710,369,710,386,710,411,691,453,652,483,593,499,554,499,512,499,456,483,425,455,412,417,412,394,412,356,446,292,513,253,564,253],[557,-5,466,-5,324,16,218,54,143,109,94,178,66,257,55,346,55,394,55,450,77,548,126,628,204,691,314,735,462,757,555,757,729,757,962,654,1080,473,1080,357,1080,300,1046,193,972,102,850,33,675,-5,557,-5,564,256,596,256,644,272,677,299,698,333,708,369,708,385,708,409,689,450,651,480,593,496,555,496,513,496,458,481,427,452,414,415,414,392,414,356,447,294,513,256,564,256],[548,108,429,108,283,120,209,146,188,188,202,246,230,322,255,417,255,475,255,519,241,579,232,618,249,640,308,650,429,652,530,652,661,652,846,552,944,381,944,272,944,242,932,192,890,151,804,123,659,108,548,108,577,113,630,113,708,155,763,225,797,308,812,389,812,422,812,490,764,578,683,627,582,647,530,647,457,647,372,630,332,590,321,522,321,471,321,366,390,205,507,113,577,113]],"w":[1120,1120,1120,1118]},"T":{"o":"M L L Q4 Q6 L Q4 Q5 L L Z","p":[[914,750,914,446,673,446,673,446,672,445,671,445,671,444,671,400,671,311,671,222,671,133,671,44,671,0,256,0,256,74,256,222,256,370,256,444,256,444,256,445,255,446,254,446,254,446,13,446,13,750],[889,729,889,485,670,485,654,485,638,477,632,461,632,453,632,410,635,322,638,232,641,144,642,61,641,23,267,23,275,87,284,223,290,361,290,430,290,440,288,459,283,475,270,485,260,485,38,485,38,729],[891,731,891,482,670,482,656,482,640,474,635,460,635,452,635,409,637,321,641,231,643,144,644,60,643,21,266,21,273,86,282,223,287,362,287,431,287,440,285,458,280,473,269,482,259,482,36,482,36,731],[788,645,788,640,653,640,577,640,503,597,479,528,479,488,479,452,490,363,506,272,520,190,525,129,520,115,315,115,350,141,400,227,426,327,426,375,426,422,419,516,392,593,333,640,282,640,142,640,142,645]],"w":[927,924,924,909]},"H":{"o":"M L Q4 Q3 L Q3 Q3 L Q3 Q3 L Q6 Q3 L Q4 Q3 L Q3 Q3 Z","p":[[575,750,990,750,990,687,990,561,990,435,990,371,990,279,990,93,990,0,575,0,575,61,575,183,575,244,575,245,574,246,573,246,436,246,435,246,435,245,435,244,435,183,435,61,435,0,20,0,20,60,20,180,20,300,20,420,20,540,20,600,20,638,20,713,20,750,435,750,435,702,435,604,435,507,435,458,435,457,435,456,436,456,573,456,574,456,575,457,575,458,575,531,575,677,575,750],[588,729,953,729,955,671,955,551,954,428,954,366,954,280,958,107,963,23,596,23,598,77,600,186,600,241,600,252,587,267,575,267,427,267,418,267,410,252,410,241,410,186,412,76,416,23,41,23,41,76,46,189,55,306,65,423,70,540,70,597,70,630,69,697,68,729,428,729,424,686,414,593,410,500,410,455,410,447,418,435,427,435,575,435,588,435,600,451,600,463,600,531,594,666,588,729],[587,731,956,731,958,673,958,552,957,429,957,367,957,280,961,106,965,21,594,21,596,76,598,186,598,241,598,252,586,265,575,265,428,265,420,265,412,252,412,241,412,186,414,75,418,21,39,21,39,75,44,188,53,305,61,423,66,540,66,597,66,631,65,698,64,731,429,731,424,687,416,594,412,501,412,455,412,448,420,437,428,437,575,437,587,437,598,451,598,462,598,531,592,667,587,731],[639,645,807,645,816,607,816,510,810,401,810,346,810,283,827,163,855,115,677,115,691,144,704,199,704,224,704,280,640,351,581,351,395,351,351,351,308,279,308,231,308,202,324,141,338,115,126,115,126,143,155,227,198,330,242,438,271,543,271,587,271,603,266,632,261,645,403,645,376,620,333,550,309,476,309,443,309,404,349,351,395,351,581,351,642,351,702,425,702,483,702,534,671,623,639,645]],"w":[1010,1007,1007,989]},"I":{"o":"M Q5 Q3 L Q3 Q4 Z","p":[[20,0,20,72,20,216,20,360,20,504,20,576,20,620,20,707,20,750,435,750,435,653,435,460,435,363,435,303,435,182,435,61,435,0],[42,23,41,88,42,223,46,361,49,501,49,570,49,610,49,690,48,729,408,729,404,633,402,449,402,361,402,298,408,182,415,74,418,23],[40,21,39,86,40,222,44,360,47,501,47,571,47,611,47,691,46,731,410,731,407,635,405,450,405,361,405,298,410,182,416,73,419,21],[129,115,122,150,132,247,152,362,169,486,169,549,169,573,165,622,161,645,299,645,282,553,268,406,268,352,268,277,294,183,332,130,349,115]],"w":[455,452,452,442]},"G":{"o":"M Q4 L Q4 Q4 Q5 Q3 Q4 Q3 Q7 Q8 Z M Q4 Q4 L Z","p":[[561,780,739,780,971,692,1095,541,1111,446,679,344,690,382,670,438,610,470,560,470,513,470,458,444,435,405,435,383,435,367,449,338,479,314,527,300,560,300,611,300,667,323,679,344,663,285,631,165,598,44,582,-15,555,-20,504,-25,469,-25,393,-25,266,3,164,54,87,126,36,215,10,318,10,374,10,420,29,507,70,588,134,659,221,716,335,758,476,780,561,780,679,0,679,58,679,172,679,287,679,344,750,344,891,344,1033,344,1103,344,1103,0],[550,756,713,756,933,681,1059,548,1078,461,696,373,706,417,678,476,606,507,549,507,493,507,427,478,399,427,399,394,399,369,419,330,457,303,511,288,544,288,588,288,642,308,654,326,640,277,606,168,571,59,555,6,532,2,492,-2,462,-2,390,-2,276,27,188,80,124,152,82,239,57,335,53,385,50,426,57,504,83,577,132,642,209,696,315,735,458,756,550,756,685,23,685,78,685,185,685,287,685,333,744,327,872,317,1005,310,1071,309,1071,23],[551,758,715,758,936,681,1062,547,1081,460,695,371,705,414,677,473,607,504,550,504,495,504,430,475,402,425,402,393,402,369,422,331,459,303,512,289,545,289,590,289,644,309,656,328,642,277,608,168,573,58,557,4,535,0,493,-4,463,-4,390,-4,275,25,186,78,121,150,78,236,54,333,49,384,46,425,55,504,82,578,132,643,210,697,317,737,460,758,551,758,684,21,684,76,684,184,684,287,684,334,744,328,873,319,1007,313,1074,312,1074,21],[503,661,605,661,781,632,911,571,943,521,764,491,769,556,709,628,589,656,504,656,415,656,304,611,254,516,254,441,254,378,298,299,368,255,445,239,478,239,498,239,539,246,558,255,549,240,507,183,462,117,446,88,443,88,437,88,434,88,375,90,311,126,282,185,273,258,267,334,248,404,223,431,207,449,167,490,135,534,127,577,156,615,238,644,387,661,503,661,707,115,707,158,707,236,707,286,707,287,722,258,797,208,894,174,941,169,941,115]],"w":[1129,1122,1123,1097]},"D":{"o":"M Q6 Q5 L Q5 Q3 Z M L Q5 L Q5 L Q5 Q4 Z","p":[[616,750,710,750,855,709,959,637,1025,542,1057,434,1057,378,1057,307,1006,172,899,64,732,0,616,0,20,0,20,64,20,191,20,318,20,445,20,509,20,569,20,690,20,750,536,462,417,462,417,462,416,462,416,462,416,461,416,460,416,290,416,289,416,288,416,288,417,288,417,288,538,288,560,288,595,302,619,326,632,358,632,375,632,399,609,439,567,462,536,462],[607,729,696,729,838,692,943,626,1009,537,1033,435,1025,381,1017,316,958,189,851,85,692,23,584,23,52,23,49,78,51,194,55,316,59,440,59,503,59,559,56,674,52,729,543,499,406,499,397,499,386,491,379,480,377,467,377,460,377,323,377,303,387,277,402,262,419,255,427,255,525,255,558,255,608,279,641,319,657,369,657,395,657,424,633,472,583,499,543,499],[608,731,697,731,840,693,944,626,1010,538,1036,435,1028,381,1021,315,962,187,854,83,695,21,587,21,49,21,47,77,48,194,52,316,56,441,56,504,56,560,53,675,49,731,542,496,407,496,398,496,388,489,382,479,380,466,380,460,380,320,380,302,389,278,403,264,419,258,426,258,526,258,559,258,607,281,639,320,655,368,655,393,655,422,631,469,581,496,542,496],[573,645,641,645,773,623,880,580,943,517,940,438,895,390,857,350,765,255,656,170,531,115,460,115,177,115,167,135,175,209,195,308,213,421,213,479,213,523,198,607,178,645,571,645,365,645,319,645,262,610,231,554,220,489,220,459,220,455,220,359,270,230,347,155,430,123,463,123,470,123,550,123,661,187,729,291,760,415,760,474,760,525,729,602,648,645,571,645]],"w":[1067,1061,1062,1039]},"E":{"o":"M L Q3 L Q5 L L L Q4 L Q5 L L L Q6 Q3 L Z","p":[[861,498,426,498,425,498,425,498,425,498,425,443,425,442,425,441,425,441,426,441,426,441,846,441,846,300,426,300,426,300,425,300,425,299,425,298,425,242,425,242,425,242,425,242,426,242,426,242,867,242,867,0,20,0,20,59,20,178,20,296,20,415,20,534,20,593,20,632,20,711,20,750,861,750],[828,527,439,527,422,527,403,514,403,495,403,451,403,443,409,434,416,431,423,430,424,430,808,430,808,316,424,316,419,316,409,313,403,306,403,298,403,253,403,249,406,236,414,225,433,217,447,217,856,217,856,23,45,23,44,75,48,186,56,300,65,415,70,531,70,588,70,623,69,695,67,729,828,729],[831,525,439,525,422,525,405,512,405,495,405,450,405,443,410,435,417,432,423,431,424,431,811,431,811,315,424,315,420,315,411,312,405,305,405,298,405,252,405,248,408,237,415,226,432,219,445,219,857,219,857,21,43,21,42,74,46,185,53,300,61,416,66,532,66,589,66,624,65,696,63,731,831,731],[693,645,492,645,411,645,315,575,315,485,315,482,315,445,342,404,378,386,410,382,416,382,659,382,659,382,416,382,392,382,345,366,315,328,315,296,315,294,315,275,329,217,372,159,458,120,529,120,811,120,811,115,144,115,138,141,161,218,201,313,243,416,273,520,273,568,273,589,266,627,258,645,693,645]],"w":[885,882,882,871]}}'),Ef={cap:c2,g:u2},gl=[0,.2113,.2958,1],lp=ux.toHalfFloat;function f2(r,e){const t=Ef.g[r];let n=0;for(;n<2&&e>gl[n+1];)n++;const i=(e-gl[n])/(gl[n+1]-gl[n]),s=t.p[n],a=t.p[n+1],o=u=>s[u]+(a[u]-s[u])*i,l=new Path2D;let c=0;for(const u of t.o.split(" "))if(u==="M")l.moveTo(o(c),o(c+1)),c+=2;else if(u==="L")l.lineTo(o(c),o(c+1)),c+=2;else if(u==="Z")l.closePath();else{const d=+u.slice(1);for(let f=0;f<d-1;f++){const h=o(c),g=o(c+1),v=f===d-2,m=o(c+2),_=o(c+3);l.quadraticCurveTo(h,g,v?m:(h+m)/2,v?_:(g+_)/2),c+=2}c+=2}return{p:l,w:t.w[n]+(t.w[n+1]-t.w[n])*i}}const ji=new Uint8Array(512);{let r=11;const e=[...Array(256).keys()];for(let t=255;t>0;t--){r=r*16807%2147483647;const n=r%(t+1);[e[t],e[n]]=[e[n],e[t]]}for(let t=0;t<512;t++)ji[t]=e[t&255]}const vl=(r,e,t)=>(r&1?-e:e)+(r&2?-t:t),cp=r=>r*r*r*(r*(r*6-15)+10),lu=(r,e,t)=>r+(e-r)*t;function Oa(r,e){const t=Math.floor(r),n=Math.floor(e);r-=t,e-=n;const i=t&255,s=n&255,a=cp(r),o=cp(e);return lu(lu(vl(ji[ji[i]+s],r,e),vl(ji[ji[i+1]+s],r-1,e),a),lu(vl(ji[ji[i]+s+1],r,e-1),vl(ji[ji[i+1]+s+1],r-1,e-1),a),o)}const h2=`precision highp float;varying vec2 v;uniform sampler2D ht,ct,mt;uniform vec2 px,mp;uniform float asp,cell,air,melt,push,time,hs;uniform vec3 col0;uniform vec4 box;
float inflate(float x){float k=clamp((x-box.x)/(box.y-box.x),0.,1.);float t=clamp(air*1.7-k*.7,0.,1.);return 1.-pow(1.-t,3.)*cos(t*7.);}
float M(vec2 p){return texture2D(mt,p).r;}
float pil(vec2 p){float h=max(texture2D(ht,p).r*hs,0.);vec2 q=(p-mp)*vec2(asp,1.);float d=dot(q,q);return pow(h,.42)*.62*inflate(p.x)*(1.-.30*melt)*(1.-push*.80*exp(-d*24.));}
float clo(vec2 p){vec2 q=(p-mp)*vec2(asp,1.);float d=dot(q,q),r=sqrt(d);return texture2D(ct,p).r+push*(.05*sin(r*34.-time*7.)*exp(-d*13.)-.05*exp(-d*30.));}
float S(vec2 p){return clo(p)+pil(p);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}float band(float x,float a,float b){float f=fract(x),w=fwidth(x)*1.2;return smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f));}
float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec3 tart(float q){vec3 c=lin(vec3(.79,.875,.56));c=mix(c,lin(vec3(.70,.815,.47)),band(q,.04,.46));c=mix(c,lin(vec3(.45,.62,.38)),band(q,.235,.265));c=mix(c,lin(vec3(1.,.87,.47)),band(q,.60,.86));c=mix(c,lin(vec3(.985,.97,.87)),band(q,.715,.745));c=mix(c,lin(vec3(.80,.735,.96)),max(band(q,.50,.545),band(q,.915,.96)));return c;}
void main(){vec2 d=px*1.2;float m=smoothstep(.3,.7,M(v));
 float cx=clo(v+vec2(d.x,0.))-clo(v-vec2(d.x,0.)),cy=clo(v+vec2(0.,d.y))-clo(v-vec2(0.,d.y));
 float lx=pil(v+vec2(d.x,0.))-pil(v-vec2(d.x,0.)),ly=pil(v+vec2(0.,d.y))-pil(v-vec2(0.,d.y));float K=.0016/d.y;
 vec3 n=normalize(vec3(-mix(cx*42.,lx*13.,m)*K,-mix(cy*42.,ly*13.,m)*K,1.));
 vec2 dq=(v-mp)*vec2(asp,1.);float dg=push*exp(-dot(dq,dq)*34.);float nz=n.z;n=normalize(n+vec3(-dq*dg*8.*m,0.)); // вмятина под рукой: ворс наклоняется к центру нажатия
 vec2 uvp=vec2(v.x*asp,v.y),p=uvp*cell+vec2(-cx,-cy)*5.*K;
 float tws=step(.5,fract((uvp.x+uvp.y)*215.));vec3 c1=tart(p.x),c2=tart(p.y),col=mix(mix(c1,c2,.5),mix(c1,c2,tws),.3);
 vec2 tt=uvp*430.;col*=.95+.05*sin((tt.x+tt.y)*3.14159)+.04*sin(tt.x*6.283)*sin(tt.y*6.283);
 float g0=hash(gl_FragCoord.xy),rib=sin((uvp.x+lx*.9*K)*430.)*.5+.5;
 vec3 vel=col0*(.80+.34*rib)*(.92+.16*g0),al=mix(col*(.97+.06*g0),vel,m);
 vec3 L=normalize(vec3(-.55,.66,.62));float H=S(v),sh=0.;
 for(int i=1;i<=16;i++){float s=(float(i)-g0)/16.;vec2 q=v+vec2(L.x/asp,L.y)*s*.16;sh=max(sh,(S(q)-H-s*.95)*(1.-s*.5));}
 float shade=1.-smoothstep(.0,.17,sh)*.74,ao=0.;
 for(int i=0;i<7;i++){float a=(float(i)+g0)*.8976;ao+=max(0.,S(v+vec2(cos(a)/asp,sin(a))*.014)-H)+max(0.,S(v+vec2(sin(a)/asp,cos(a))*.032)-H);}ao=1.-clamp(ao/14.*3.,0.,.70);
 float dif=max(0.,dot(n,L)),sky=.5+.5*n.y;
 vec3 lit=al*(vec3(1.03,.99,.92)*dif*1.24*shade+vec3(.66,.72,.74)*(.40+.32*sky)*ao);
 float fr=pow(1.-nz,1.6);vec3 hi=mix(col0*1.3+vec3(.09,.15,.10),col0*.5+vec3(.55,.70,.46),clamp(dot(n,L)*.8+.25,0.,1.));lit+=m*fr*hi*.62*ao;
 vec2 w=v-.5;lit*=1.-dot(w,w)*.16;gl_FragColor=vec4(pow(lit,vec3(1./2.2)),1.);}`;class d2{constructor(e,{move:t}){this.el=e,this.move=t,this.melt=0,this.drawn=-1,this.air=t?0:1,this.mp=new st(-9,-9),this.push=0,this.want=0,this.on=!1,this.dirty=!0,this.t=0,this.r=new l2({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.r.outputColorSpace=Mo,this.mc=document.createElement("canvas"),this.mx=this.mc.getContext("2d",{willReadFrequently:!0}),this.sm=document.createElement("canvas"),this.sx=this.sm.getContext("2d",{willReadFrequently:!0});const n=new mt(e.dataset.color);this.u={ht:{value:null},ct:{value:null},mt:{value:null},px:{value:new st},mp:{value:this.mp},asp:{value:1},cell:{value:3.4},air:{value:this.air},melt:{value:0},push:{value:0},time:{value:0},hs:{value:1},col0:{value:n},box:{value:new Pt(0,1,0,0)}},this.scene=new kv,this.cam=new fh,this.scene.add(new Vr(new wo(2,2),new Wr({uniforms:this.u,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:h2}))),this.scale=1,this.cost=0,this.size()}size(){const e=this.el.clientWidth,t=this.el.clientHeight;if(!e||!t||e===this.w&&t===this.h)return;this.w=e,this.h=t,this.fit();const n=e/t,i=n>1?560:300,s=Math.round(i/n);this.N=i,this.M=s,this.sm.width=i,this.sm.height=s;const a=Math.min(1200,Math.round(e*(n>1?1:1.6)));this.mc.width=a,this.mc.height=Math.round(a/n),["ht","ct","mt"].forEach(u=>{var d;return(d=this.u[u].value)==null?void 0:d.dispose()});const o=new Uint16Array(i*s);for(let u=0;u<s;u++)for(let d=0;d<i;d++){const f=d/i*n,h=u/s,g=Oa(f*1.1+3,h*1.1)*.7,v=Oa(f*1.1+9,h*1.1+4)*.7,m=Oa((f+g)*1.7+(h+v)*.8,(h+v)*.8+20),_=Oa((f-v)*1.1+5,(h+g)*2.3-f*.7);o[(s-1-u)*i+d]=lp(Math.exp(-m*m*46)*.2+Math.exp(-_*_*70)*.13+Oa(f*.9,h*.9+7)*.14)}const l=u=>{const d=new m0(u,i,s,ih,Ci);return d.minFilter=d.magFilter=wn,d.needsUpdate=!0,d};this.H=new Float32Array(i*s),this.hd=new Uint16Array(i*s),this.u.ct.value=l(o),this.u.ht.value=l(this.hd);const c=new Zv(this.mc);c.colorSpace=sr,c.generateMipmaps=!1,c.minFilter=wn,this.u.mt.value=c,this.u.asp.value=n,this.u.px.value.set(1/i,1/s),this.u.cell.value=n>1?3.4:2.6,this.mask(this.melt,130),this.dirty=!0}fit(){const e=Math.min(devicePixelRatio,1.5)*this.scale;this.r.setPixelRatio(e),this.r.setSize(this.w,this.h,!1),this.dirty=!0}mask(e,t){const{mc:n,mx:i,sm:s,sx:a,N:o,M:l}=this,c=n.width,u=n.height,d=getComputedStyle(this.el),f=parseFloat(d.getPropertyValue("--top"))||.15,h=parseFloat(d.getPropertyValue("--bot"))||.65,g=(this.w/this.h<.9?this.el.dataset.narrow:this.el.dataset.word).split("|"),v=g.map(B=>[...B].reduce((W,U)=>W+Ef.g[U].w[0],0)),m=Math.max(...v),_=this.w/this.h<.9?.92:.945,S=c*_/m,A=Ef.cap,x=g[0].includes("Ё")?1.28:1,b=(h-f)*u/g.length,M=Math.min(2.4,Math.max(.7,b*(g.length>1?.93:1)/(A*S*x)));i.setTransform(1,0,0,1,0,0),i.fillStyle="#000",i.fillRect(0,0,c,u),i.fillStyle="#fff";let p=1,y=0;g.forEach((B,W)=>{const U=[...B].map(ae=>f2(ae,e)),Y=U.reduce((ae,ve)=>ae+ve.w,0);let z=(c-Y*S)/2;const C=f*u+b*(W+.5)+A*S*M*(x>1?.64:.5);p=Math.min(p,z/c),y=Math.max(y,1-z/c),U.forEach(ae=>{i.setTransform(S,0,0,-S*M,z,C),i.fill(ae.p),z+=ae.w*S})}),this.u.box.value.set(p,y,0,0),a.imageSmoothingQuality="high",a.drawImage(n,0,0,o,l);const P=a.getImageData(0,0,o,l).data,w=this.H,I=this.onM||(this.onM=new Float32Array(0)),D=I.length===o*l?I:this.onM=new Float32Array(o*l);for(let B=0;B<l;B++)for(let W=0;W<o;W++)D[(l-1-B)*o+W]=P[(B*o+W)*4]/255;const N=1.88;for(let B=0;B<t;B++)for(let W=1;W<l-1;W++){const U=W*o;for(let Y=1;Y<o-1;Y++){const z=U+Y,C=D[z];C>.98?w[z]+=N*((w[z-1]+w[z+1]+w[z-o]+w[z+o]+4)*.25-w[z]):w[z]=C>.04?C*.25*(w[z-1]+w[z+1]+w[z-o]+w[z+o]+4):0}}if(!this.top0||t>50){let B=0;for(const W of w)W>B&&(B=W);this.top0=B||1}const k=1/this.top0;for(let B=0;B<w.length;B++)this.hd[B]=w[B]>0?lp(w[B]*k):0;this.u.ht.value.needsUpdate=this.u.mt.value.needsUpdate=!0,this.drawn=e,this.dirty=!0}pointer(e,t,n){const i=this.el.getBoundingClientRect();this.mp.set((e-i.left)/i.width,1-(t-i.top)/i.height),this.want=Math.min(1,this.want+n)}tick(e){this.on&&(this.t+=e,this.air<1&&(this.air=Math.min(1,this.air+e/1.7),this.dirty=!0),this.want=Math.max(0,this.want-e*.6),this.push+=(this.want-this.push)*Math.min(1,e*7),this.push>.004?this.dirty=!0:this.push=0,(Math.abs(this.melt-this.drawn)>.004||this.melt!==this.drawn&&(this.melt===0||this.melt===1))&&(this.mask(this.melt,8),this.skip=2),this.dirty&&(this.dirty=!1,this.u.air.value=this.air,this.u.melt.value=this.melt,this.u.push.value=this.push,this.u.time.value=this.t,this.r.render(this.scene,this.cam),this.skip?this.skip--:e<.2&&(this.cost+=e>.028?1:-.5,this.cost<0&&(this.cost=0),this.cost>14&&this.scale>.5&&(this.scale-=.17,this.cost=0,this.fit()))))}}const ph=document.documentElement.lang==="en",Ce=(r,e)=>ph?e:r,mh=ph?"../":"./",p2=r=>new Promise((e,t)=>{const n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=r});async function m2({kind:r,name:e,time:t,line:n}){const[i]=await Promise.all([p2(`${mh}img/pillow-s.webp`),document.fonts.load("90px Climate",Ce("Лежачий","Lying")),document.fonts.load("600 40px Commissioner","Имя")]),s=document.createElement("canvas"),a=s.width=1200,o=s.height=760,l=s.getContext("2d"),c="#143D2F";l.fillStyle="#C5DE8C",l.fillRect(0,0,a,o),l.globalAlpha=.55,l.fillStyle="#FFD966";for(let u=60;u<a;u+=260)l.fillRect(u,0,90,o);for(let u=40;u<o;u+=260)l.fillRect(0,u,a,90);l.globalAlpha=.8,l.fillStyle="#C9B8F5";for(let u=30;u<a;u+=260)l.fillRect(u,0,12,o);for(let u=10;u<o;u+=260)l.fillRect(0,u,a,12);l.globalAlpha=1,l.save(),l.shadowColor="#143d2f80",l.shadowBlur=50,l.shadowOffsetY=18,l.fillStyle="#F4F7EA",l.beginPath(),l.roundRect(70,80,1060,600,28),l.fill(),l.restore(),l.save(),l.beginPath(),l.roundRect(850,120,240,320,18),l.clip(),l.drawImage(i,850,120,240,320),l.restore(),l.fillStyle=c,l.strokeStyle="#143d2f66",l.lineWidth=2,l.setLineDash([8,6]),l.beginPath(),l.moveTo(812,112),l.lineTo(812,648),l.stroke(),l.textBaseline="alphabetic",l.font="92px Climate",l.fillText(r,112,212,670),l.font="600 36px Commissioner",l.fillText(n,116,282,670),[[Ce("Когда","When"),Ce("29, 30 и 31 июня","June 29, 30 and 31"),116,370],[Ce("Где","Where"),Ce("Где лежали","Where you lay"),480,370],[Ce("Имя","Name"),e||Ce("Не важно","Never mind"),116,470],[Ce("Неподвижность","Stillness"),t,480,470]].forEach(([u,d,f,h])=>{l.fillStyle="#4c5a52",l.font="500 22px Commissioner",l.fillText(u,f,h),l.fillStyle=c,l.font="600 34px Commissioner",l.fillText(d,f,h+42,320)});for(let u=0;u<60;u++)l.fillRect(116+u*11,566,6,66);return l.textAlign="center",l.font="600 28px Commissioner",l.fillText(Ce("Предъявлять","No one to"),970,500),l.fillText(Ce("некому","show it to"),970,536),l.font="500 20px Commissioner",l.fillText(Ce("Фестиваль","Festival of"),970,600),l.fillText(Ce("ничегонеделания","Doing Nothing"),970,626),new Promise((u,d)=>s.toBlob(f=>f?u(f):d(new Error("blob")),"image/png"))}const xl=16,_2=.79;function g2({narrow:r}){const e=document.createElement("div");e.className="pal",e.setAttribute("aria-hidden","true"),e.innerHTML=`<i style="background-image:url(${mh}img/pal.webp)"></i>`,document.body.append(e);const t=e.firstChild,n=document.querySelector(".sp.pillow"),i=n.querySelector(".turn"),s=x=>document.querySelector(x),a={x:0,y:0,k:.6,r:0,f:7,sx:1,sy:1};let o=-1,l=null,c=0,u=0,d=!1,f=-1;const h=x=>{const b=(typeof x=="string"?s(x):x).getBoundingClientRect();return{l:b.left,r:b.right,t:b.top+scrollY,b:b.bottom+scrollY,w:b.width,h:b.height}};function g(){const x=innerWidth,b=h("#man p"),M=h(".program ol"),p=h(i),P=r()?[{x:x*.8,foot:b.b+6,k:.62,r:-6},{x:x*.83,foot:h(".silence table").t-4,k:.42,r:7}]:[{x:x*.83,foot:b.b-b.h*.02,k:.72,r:-8},{x:x*.24,foot:M.t+3,k:.4,r:5},{x:x*.45,foot:h(".silence tbody").t-h(".silence thead").h+3,k:.44,r:-5}];return c=p.w,u=p.h,e.style.width=`${c}px`,e.style.height=`${u}px`,[...P.map(w=>({x:w.x-c/2,y:w.foot-u*(.5+(_2-.5)*w.k),k:w.k,r:w.r,see:w.foot})),{x:p.l,y:p.t,k:1,r:0,see:p.t+p.h*.5,home:!0}]}function v(x){d=!!x.home,i.style.opacity=d?1:0,e.style.visibility=d?"hidden":"visible"}function m(x){l==null||l.kill(),Object.assign(a,{x:x.x,y:x.y,k:x.k,r:x.r,f:7,sx:1,sy:1}),v(x)}function _(x,b){l==null||l.kill(),d&&(i.style.opacity=0,d=!1),e.style.visibility="visible";const M=scrollY-u*1.1,p=scrollY+innerHeight+u*.2;a.y<M?a.y=M:a.y>p&&(a.y=p);const y=b?360:-360,P=b?.85:.75;a.r%=360,l=Nt.timeline({onUpdate:S}).to(a,{y:x.y,duration:P,ease:b?"power2.in":"power2.out"},0).to(a,{x:x.x,k:x.k,duration:P,ease:"none"},0).to(a,{r:x.r+y,duration:P,ease:"power1.inOut"},0).to(a,{f:7+xl,duration:P,ease:"none"},0).to(a,{sx:.9,sy:1.12,duration:P*.8},0).to(a,{sx:1.26,sy:.6,duration:.09,ease:"power2.out"},P).to(a,{sx:1,sy:1,duration:1.1,ease:"elastic.out(1,.32)"},P+.09).add(()=>{x.home&&(v(x),Nt.fromTo(i,{scaleX:1.14,scaleY:.78},{scaleX:1,scaleY:1,duration:1.1,ease:"elastic.out(1,.32)",clearProps:"transform"}))},P+.09)}function S(){e.style.transform=`translate3d(${a.x}px,${a.y}px,0) scale(${a.k}) rotate(${a.r}deg)`,t.style.transform=`scale(${a.sx},${a.sy})`;const x=(Math.round(a.f)%xl+xl)%xl;x!==f&&(f=x,t.style.backgroundPosition=`${x%4*33.3333}% ${(x>>2)*33.3333}%`)}let A=g();return i.style.opacity=0,e.style.visibility="hidden",{resize(){A=g(),o>=0&&(m(A[Math.min(o,A.length-1)]),S())},tick(x){const b=scrollY+innerHeight*.88;let M=-1;if(A.forEach((p,y)=>{p.see<b&&(M=y)}),M!==o){const p=o;if(o=M,M<0){l==null||l.kill(),Nt.to(a,{y:scrollY-u*1.2,duration:.6,ease:"power2.in",onUpdate:S,onComplete:()=>{e.style.visibility="hidden"}});return}const y=A[M];y.see<scrollY-40?(m(y),S()):(p<0&&(a.x=y.x,a.y=scrollY-u*1.1,a.k=y.k),_(y,M>p))}else o>=0&&!d&&!(l&&l.isActive())&&(a.sy=1-Math.min(.22,Math.abs(x)*.5),a.sx=1+Math.min(.12,Math.abs(x)*.25),S())}}}Nt.registerPlugin($e);const Be=(r,e=document)=>e.querySelector(r),qi=(r,e=document)=>[...e.querySelectorAll(r)],Ao=document.documentElement,ri=Ao.classList.contains("move"),Ri=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),cs=+new URLSearchParams(location.search).get("wait")||60;let en=null;ri&&(en=new kg({lerp:.1}),en.on("scroll",$e.update),Nt.ticker.add(r=>en.raf(r*1e3)),Nt.ticker.lagSmoothing(0));const D0=(r,e=1.4)=>{en?en.scrollTo(r,{duration:e}):r.scrollIntoView()},ws=Be("#menu"),qr=Be("#ticket");Be(".burger").addEventListener("click",()=>{ws.showModal(),en==null||en.stop()});Be(".close").addEventListener("click",()=>ws.close());[ws,qr].forEach(r=>r.addEventListener("close",()=>en==null?void 0:en.start()));document.addEventListener("click",r=>{const e=r.target.closest('a[href^="#"]'),t=e&&Be(e.getAttribute("href"));t&&(r.preventDefault(),ws.open&&(ws.close(),en==null||en.start()),history.replaceState(null,"",e.getAttribute("href")),D0(t),t.tabIndex=-1,t.focus({preventScroll:!0}))});let ur=performance.now(),Ti=0,up=-1,ya=!1,Ro=!1,lc=Ce("Лежачий","Lying"),Tf=0,fp=0,hp=0,ao=0;const v2=qi("[data-clock]").map(r=>qi("i:not(.c)",r)),N0=Be("[data-mini]"),x2=Be("#left"),S2=Be("#ticks"),bf=Be("#lyingMsg"),M2=Be("#lyTime"),y2=Be("#lyTicks"),E2=document.title,wf=(r,e,t,n)=>{const i=r%100,s=r%10;return i>10&&i<15?n:s===1?e:s>1&&s<5?t:n};function Ea(r=performance.now()){if(qr.open){Co();return}r<Tf||(Ro&&r-ur>1500&&(ao=Math.max(ao,Math.floor((r-ur)/1e3)),bf.textContent=`${Ce("Было","That was")} ${pn(Math.floor((r-ur)/1e3))}. ${Ce("Начинаем сначала","Starting over")}`,clearTimeout(Ea.t),Ea.t=setTimeout(()=>{bf.textContent=Ce("Лежим. Ничего не трогайте","Lying down. Don’t touch anything")},3200)),ur=r,ya=!1)}addEventListener("pointermove",r=>{const e=Math.hypot(r.clientX-fp,r.clientY-hp);fp=r.clientX,hp=r.clientY,!(e<3)&&(ri&&r.pointerType!=="touch"&&Ls.forEach(t=>t.on&&t.pointer(r.clientX,r.clientY,Math.min(.34,e/90))),Ea())},{passive:!0});addEventListener("pointerdown",r=>{ri&&Ls.forEach(e=>e.on&&e.pointer(r.clientX,r.clientY,.8)),Ea()},{passive:!0});["wheel","keydown","touchmove"].forEach(r=>addEventListener(r,()=>Ea(),{passive:!0}));let dp=scrollY;addEventListener("scroll",()=>{Math.abs(scrollY-dp)>2&&(dp=scrollY,Ea())},{passive:!0});document.addEventListener("visibilitychange",()=>{qr.open?Co():(ur=performance.now(),ya=!1),Ro&&!document.hidden&&cc(!0)});const pn=r=>`${String(Math.floor(r/60)).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`;function T2(r){const e=(r-ur)/1e3,t=Math.max(0,Math.floor(e));if(qr.open){Xr&&t!==Mt&&(Mt=t,gh());return}if(t!==up){up=t;const n=Math.floor(t/60),i=String(Math.min(99,n)).padStart(2,"0")+String(t%60).padStart(2,"0");v2.forEach(a=>a.forEach((o,l)=>{o.textContent=i[l]}));const s=Math.max(0,cs-t);N0.textContent=pn(s),x2.textContent=t<1?Ce("Осталась минута. Дышать можно.","One minute to go. Breathing is allowed."):s?Ce(`Осталось ${s} ${wf(s,"секунда","секунды","секунд")}. Дышать можно.`.replace("Осталось 1 ","Осталась 1 "),`${s} second${s===1?"":"s"} to go. Breathing is allowed.`):Ce("Готово.","Done."),S2.style.setProperty("--p",Ri(t/cs)),y2.style.setProperty("--p",Ri(t/cs)),M2.textContent=pn(s),document.title=t>4?`${i.slice(0,2)}:${i.slice(2)} ${Ce("ничего","of nothing")}`:E2,t>=cs&&!ya&&!document.hidden&&(Ro||!As.get())&&(ya=!0,I0(!0))}return e}const qa=600,pp="nichego-best",As={get:()=>{try{return+localStorage.getItem(pp)||0}catch{return 0}},set:r=>{try{localStorage.setItem(pp,r)}catch{}}},Bn=(()=>{const r=location.hash.match(/^#b=(\d{1,5})-(.*)$/);if(!r)return null;try{return{s:Math.min(35999,+r[1]),n:decodeURIComponent(r[2]).trim().slice(0,22)}}catch{return null}})(),na=r=>{const e=Math.floor(r/60),t=r%60;return ph?[e&&`${e} minute${e===1?"":"s"}`,(t||!e)&&`${t} second${t===1?"":"s"}`].filter(Boolean).join(" "):[e&&`${e} ${wf(e,"минуту","минуты","минут")}`,(t||!e)&&`${t} ${wf(t,"секунду","секунды","секунд")}`].filter(Boolean).join(" ")};function _h(){const r=As.get();if(Bn){const e=Bn.n||Ce("Ваш друг","Your friend");Be("#hDate").textContent=Bn.s?`${e}, ${pn(Bn.s)}`:e,Be("#hText").textContent=Bn.s?Ce("Столько времени человек ничего не делал и прислал вам свой билет. Перележите?","That is how long they did nothing before sending you this ticket. Can you outlie them?"):Ce("Собирается ничего не делать и зовёт вас с собой. Ложитесь первым номером.","Plans to do nothing and wants you along. Lie down first."),Be("#hBtn").textContent=Bn.s?Ce("Перележать","Outlie them"):Ce("Лечь первым номером","Lie down first")}Be("#hNote").textContent=r?`${Ce("Ваш рекорд","Your record")} ${pn(r)}`:ao?Ce(`Почти: ${pn(ao)} из ${pn(cs)}`,`Close: ${pn(ao)} of ${pn(cs)}`):Ce("Стоит минуту неподвижности","Costs one minute of stillness"),r&&!Bn&&(Be("#hBtn").textContent=Ce("Побить рекорд","Beat your record")),Be("#miniL").textContent=r?Ce("Мой билет","My ticket"):Ce("Билет через","Ticket in"),N0.hidden=!!r,Be("#endBtn").textContent=r?Ce("Вызвать друга","Challenge a friend"):Ce("Получить билет","Get a ticket")}let Xr=!1,Mt=0,is=null;async function cc(r){try{r&&navigator.wakeLock&&!is?(is=await navigator.wakeLock.request("screen"),is.addEventListener("release",()=>{is=null})):!r&&is&&await is.release()}catch{is=null}}function b2(){if(!Mt)return Ce("Минута засчитана авансом. Полежите потом, когда сможете.","Your minute is on credit. Lie down later, when you can.");if(Bn!=null&&Bn.s){const r=Bn.n||Ce("Ваш друг","Your friend"),e=Mt-Bn.s;return e>0?Ce(`Вы перележали. ${r} отстаёт на ${na(e)}.`,`You win. ${r} is ${na(e)} behind.`):e?Ce(`Билет ваш. ${r} держит ${pn(Bn.s)}, ${Xr?"осталось":"не хватило"} ${pn(-e)}.`,`The ticket is yours. ${r} holds ${pn(Bn.s)}, ${pn(-e)} ${Xr?"to go":"short"}.`):Ce(`Ничья. ${r} тоже держит ${pn(Mt)}.`,`A draw. ${r} also holds ${pn(Mt)}.`)}return Mt>=qa?Ce("Десять минут без движения. Место седьмого спикера ваше.","Ten minutes without moving. The seventh seat is yours."):Ce(`Вы справились. ${Mt<120?"Целую минуту":`Уже ${na(Mt-Mt%60)}`} ничего не происходило.`,`You did it. Nothing happened for ${Mt<120?"a whole minute":na(Mt-Mt%60)}.`)}function gh(){Be("#tkName").textContent=Mt>=qa?Ce("Спикер","Speaker"):lc,Be("#tkOk").textContent=b2(),Be("#tkTime").textContent=Mt?pn(Mt):Ce("В планах","Planned"),Be("#tkNext").textContent=Mt>=qa?Ce("Седьмой спикер, место ваше","Seventh speaker, the seat is yours"):`${Ce("До места седьмого спикера","Until the seventh speaker’s seat")} ${pn(qa-Mt)}`,Be("#tkTicks").style.setProperty("--p",Ri(Mt/qa))}function Co(){Xr&&(Xr=!1,Mt>As.get()&&As.set(Mt),gh(),cc(!1))}function I0(r){Xr=r,Mt=r?Math.floor((performance.now()-ur)/1e3):0,F0()}function U0(){Xr=!1,Mt=As.get(),F0()}function F0(){gh(),Be("#said").textContent="",ws.open&&ws.close(),vc(!1),Ao.classList.add("got"),qr.showModal(),en==null||en.stop(),Be("#share").focus({preventScroll:!0})}_h();const cu=Be(".hero .plush"),O0=()=>{cu.style.removeProperty("--bot"),innerWidth<=900&&cu.style.setProperty("--bot",Math.min(.7,(Be(".when").offsetTop-14)/cu.clientHeight).toFixed(3))};O0();const Ls=qi(".plush").flatMap(r=>{try{return[new d2(r,{move:ri})]}catch{return r.dataset.off="",r.parentElement.classList.add("flat"),[]}}),w2=new IntersectionObserver(r=>r.forEach(e=>{const t=Ls.find(n=>n.el===e.target);t&&(t.on=e.isIntersecting,t.dirty=!0)}));Ls.forEach(r=>w2.observe(r.el));function vc(r){Ro=r,Ao.classList.toggle("lie",r),r?cc(!0):Xr||cc(!1)}qi("[data-lie]").forEach(r=>r.addEventListener("click",()=>{lc=r.dataset.lie,bf.textContent=lc===Ce("Сидячий","Sitting")?Ce("Сидим. Ничего не трогайте","Sitting. Don’t touch anything"):Ce("Лежим. Ничего не трогайте","Lying down. Don’t touch anything");const e=scrollY>innerHeight*.5;D0(Be("#top"),e?1.8:.6),vc(!0),Tf=performance.now()+(e?2600:1200),ur=Tf,ya=!1,Be("#getUp").focus({preventScroll:!0})}));Be("#getUp").addEventListener("click",()=>{vc(!1),_h(),Be(".act .btn").focus({preventScroll:!0})});Be("#endBtn").addEventListener("click",()=>As.get()?U0():Be("#hBtn").click());Be("#mini").addEventListener("click",r=>{As.get()&&(r.preventDefault(),r.stopImmediatePropagation(),U0())});Be("#now").addEventListener("click",()=>{lc=Ce("Лежачий","Lying"),I0(!1)});Be("#more").addEventListener("click",()=>{qr.close(),Be("#hBtn").click()});qr.addEventListener("close",()=>{Co(),_h(),Ao.classList.remove("got"),ur=performance.now(),ya=!1});addEventListener("keydown",r=>{r.key==="Escape"&&Ro&&vc(!1)});const us=Be("#said"),A2=()=>`${location.origin}${location.pathname}#b=${Mt}-${encodeURIComponent(Be("#who").value.trim())}`,B0=()=>m2({kind:Be("#tkName").textContent,name:Be("#who").value.trim(),time:Be("#tkTime").textContent,line:Mt?Ce("Ничего не происходило.","Nothing happened."):Ce("Минута засчитана авансом.","One minute, on credit.")}),R2=async()=>{const r=document.createElement("a");r.href=URL.createObjectURL(await B0()),r.download=Ce("bilet.png","ticket.png"),r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),4e3)};Be("#share").addEventListener("click",async()=>{var t;Co();const r=Mt?Ce(`Я ничего не делаю ${na(Mt)}. Перележишь?`,`I did nothing for ${na(Mt)}. Can you outlie me?`):Ce("Пойдём ничего не делать вместе","Let’s do nothing together"),e=A2();try{if(matchMedia("(hover:none)").matches&&navigator.share){us.textContent=Ce("Рисуем, не торопимся","Drawing, no rush");const n=new File([await B0()],Ce("bilet.png","ticket.png"),{type:"image/png"}),i={files:[n],text:`${r} ${e}`};await navigator.share((t=navigator.canShare)!=null&&t.call(navigator,i)?i:{text:r,url:e}),us.textContent=Ce("Вызов ушёл. Можно ложиться","Challenge sent. You may lie down")}else await navigator.clipboard.writeText(`${r} ${e}`),us.textContent=Ce("Вызов скопирован. Вставьте его в любой чат","Challenge copied. Paste it into any chat")}catch(n){us.textContent=n.name==="AbortError"?Ce("Передумали. Тоже хорошо","Changed your mind. Also fine"):`${Ce("Скопируйте ссылку сами","Copy the link yourself")}: ${e}`}});Be("#save").addEventListener("click",async()=>{Co(),us.textContent=Ce("Рисуем, не торопимся","Drawing, no rush");try{await R2(),us.textContent=Ce("Билет сохранён картинкой","Ticket saved as an image")}catch{us.textContent=Ce("Не получилось нарисовать билет. Попробуйте ещё раз","Could not draw the ticket. Please try again")}});Be("#hush").addEventListener("click",r=>{const e=r.currentTarget,t=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",t),e.textContent=t?Ce("Тишина включена. Сделать громче нельзя","Silence is on. It can’t go any louder"):Ce("Включить тишину","Turn on the silence")});const uu=new Set,C2=Be("#mini"),P2=new IntersectionObserver(r=>{r.forEach(e=>e.isIntersecting?uu.add(e.target):uu.delete(e.target)),C2.classList.toggle("on",!uu.size)},{rootMargin:"-10% 0px"});["#top","#count","#tickets","#end","#empty"].forEach(r=>P2.observe(Be(r)));const ui=Be("#peek");if(matchMedia("(hover:hover)").matches){const r=Nt.quickTo(ui,"x",{duration:ri?.7:.01,ease:"power3"}),e=Nt.quickTo(ui,"y",{duration:ri?.7:.01,ease:"power3"}),t=Nt.quickTo(ui,"rotation",{duration:.6,ease:"power3"}),n=Be(".program ol");let i=0;qi(".program li").forEach(s=>s.addEventListener("pointerenter",()=>{ui.src=`${mh}img/${s.dataset.peek}-s.webp`,ri&&Nt.fromTo(ui,{scaleY:.72,scaleX:1.12},{scaleY:1,scaleX:1,duration:.8,ease:"elastic.out(1,.45)"})})),n.addEventListener("pointerenter",s=>{Nt.set(ui,{x:Ri(s.clientX+30,innerWidth*.58,innerWidth*.8-ui.offsetWidth/2),y:s.clientY-150}),Nt.to(ui,{autoAlpha:1,duration:.3})}),n.addEventListener("pointermove",s=>{r(Ri(s.clientX+30,innerWidth*.58,innerWidth*.8-ui.offsetWidth/2)),e(s.clientY-ui.offsetHeight*.62),ri&&t(Ri((s.clientX-i)*.9,-14,14)),i=s.clientX}),n.addEventListener("pointerleave",()=>{Nt.to(ui,{autoAlpha:0,duration:.25})}),addEventListener("scroll",()=>Nt.to(ui,{autoAlpha:0,duration:.2}),{passive:!0})}const xc=qi("[data-sp]").map((r,e)=>({el:r,t:Be(".turn",r),f:7.5,to:7.5,last:-1,i:e,on:!1})),L2=new IntersectionObserver(r=>r.forEach(e=>{xc.find(t=>t.el===e.target).on=e.isIntersecting}));xc.forEach(r=>L2.observe(r.el));const k0=matchMedia("(hover:hover)").matches;k0&&Be(".speakers ul").addEventListener("pointermove",r=>xc.forEach(e=>{if(!e.on)return;const t=e.el.getBoundingClientRect();e.to=7.5-Ri((r.clientX-t.left-t.width/2)/(t.width*1.1),-1,1)*7.5}));function D2(r){xc.forEach(e=>{if(!e.on)return;if(!k0){const n=e.el.getBoundingClientRect();e.to=Ri((n.top+n.height)/(innerHeight+n.height))*15,e.i%2&&(e.to=15-e.to)}e.f+=(e.to-e.f)*Math.min(1,r*4.5);const t=Math.round(e.f);t!==e.last&&(e.last=t,e.t.style.backgroundPosition=`${t%4*33.3333}% ${(t>>2)*33.3333}%`)})}const N2=Be("#empty p"),mp=Ce(["Этот экран специально пустой","Всё ещё пустой","Здесь ничего не появится","Спасибо, что проверили"],["This screen is empty on purpose","Still empty","Nothing will appear here","Thanks for checking"]);let z0=!1,_p=0;new IntersectionObserver(([r])=>{z0=r.isIntersecting},{threshold:.6}).observe(Be("#empty"));if(ri){const r=qi("#man span");r.forEach(e=>e.style.setProperty("--f",0)),Nt.to(r,{"--f":1,stagger:.5,duration:1,ease:"none",scrollTrigger:{trigger:"#man",start:"top 72%",end:"bottom 78%",scrub:.4}}),qi(".head h2,.rules h2").forEach(e=>Nt.from(e,{yPercent:60,scaleY:.2,transformOrigin:"0 100%",duration:1.3,ease:"elastic.out(1,.6)",scrollTrigger:{trigger:e,start:"top 94%"}})),Nt.from(".program li>*",{y:46,opacity:0,duration:.9,ease:"power3.out",stagger:.035,clearProps:"transform,opacity",scrollTrigger:{trigger:".program ol",start:"top 84%"}}),$e.matchMedia({"(min-width:901px)":()=>{[2,3,4].forEach((e,t)=>Nt.from(`.silence tr>:nth-child(${e})`,{clipPath:"inset(0 0 100% 0)",duration:.7,ease:"power2.inOut",stagger:.11,delay:t*.12,clearProps:"clipPath",scrollTrigger:{trigger:".silence table",start:"top 76%"}}))}}),Nt.from(".sp .turn",{yPercent:14,scaleY:.86,duration:1.2,ease:"elastic.out(1,.55)",stagger:.07,clearProps:"transform",scrollTrigger:{trigger:".speakers ul",start:"top 74%"}}),Nt.from(".tk",{y:e=>90+e*50,rotation:e=>[-3,4,-5][e],opacity:0,duration:1.1,ease:"power3.out",stagger:.09,clearProps:"transform,opacity",scrollTrigger:{trigger:".grid",start:"top 82%"}}),Nt.from(".rules dl>div",{y:40,opacity:0,duration:.8,ease:"power3.out",stagger:.06,clearProps:"transform,opacity",scrollTrigger:{trigger:".rules dl",start:"top 86%"}}),Nt.from(".hero .ui>*,.hero .when.ui",{y:26,opacity:0,duration:.9,ease:"power3.out",stagger:.06,delay:.9,clearProps:"transform,opacity"})}document.fonts.ready.then(()=>{$e.refresh(),setTimeout(()=>Wi==null?void 0:Wi.resize(),400)});const kl=[],zl=[];let Ks=0,Sl=0,Wi=null;const Ml=new Float32Array(48);if(ri){qi(".head h2").forEach(e=>{const t=e.textContent;e.setAttribute("aria-label",t),e.textContent="",t.split(" ").forEach((n,i)=>{i&&e.append(" ");const s=document.createElement("span");s.className="wd",s.setAttribute("aria-hidden","true"),[...n].forEach(a=>{const o=document.createElement("i");o.textContent=a,s.append(o)}),e.append(s)}),kl.push({el:e,ch:qi("i",e),on:!1})}),["#count","#program","#silence",".speakers","#tickets","#rules"].forEach(e=>{const t=document.createElement("i"),n=Be(e);t.className="edge",t.setAttribute("aria-hidden","true"),n.prepend(t),zl.push({el:n,e:t,on:!1})});const r=new IntersectionObserver(e=>e.forEach(t=>{[...kl,...zl].filter(n=>n.el===t.target).forEach(n=>{n.on=t.isIntersecting})}),{rootMargin:"10% 0px"});[...kl,...zl].forEach(e=>r.observe(e.el)),document.fonts.ready.then(()=>{Wi=g2({narrow:()=>innerWidth<=900})})}let gp=!0;function I2(r){const e=Ri(((en==null?void 0:en.velocity)||0)/70,-1,1);Sl+=(e-Ks)*190*r,Sl*=Math.exp(-9*r),Ks+=Sl*r,Ml.copyWithin(1,0),Ml[0]=Ks,Wi==null||Wi.tick(Ks);const t=Math.abs(Ks)<.002&&Math.abs(Sl)<.01&&Math.abs(Ml[30])<.002;if(t&&gp)return;gp=t,kl.forEach(i=>i.on&&i.ch.forEach((s,a)=>{const o=t?0:Ml[Math.min(47,a*2)];s.style.transform=o?`translateY(${(o*.75).toFixed(3)}em) scaleY(${(1+Math.abs(o)*.55).toFixed(3)}) rotate(${(o*(a%2?10:-10)).toFixed(2)}deg)`:""}));const n=t?0:Ri(Math.abs(Ks)*1.5);zl.forEach(i=>{i.on&&(i.e.style.transform=`scaleY(${n.toFixed(3)})`)})}let vp=0;addEventListener("resize",()=>{clearTimeout(vp),vp=setTimeout(()=>{O0(),Ls.forEach(r=>r.size()),Wi==null||Wi.resize()},120)});let fu=-1,xp=performance.now();Nt.ticker.add(()=>{const r=performance.now(),e=Math.min(.25,(r-xp)/1e3);if(xp=r,document.hidden)return;const t=T2(r),n=qr.open?1:Ri(((t||0)-1.2)/(cs-1.2));if(Ti=n>=Ti?n:Ti+(n-Ti)*Math.min(1,e*5),Ti<.002&&(Ti=0),Ls.forEach(i=>{i.melt=ri?Ti:0,i.tick(e)}),(Math.abs(Ti-fu)>.006||Ti===0&&fu!==0)&&(fu=Ti,ri&&Ao.style.setProperty("--melt",Ti.toFixed(3))),z0&&t){const i=Math.min(mp.length-1,Math.floor(t/6));i!==_p&&t>6&&(_p=i,N2.textContent=mp[i])}D2(e),ri&&I2(Math.min(e,.033))});new URLSearchParams(location.search).has("wait")&&(window.__plush=Ls);
