(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();const Db=Object.freeze({LOBBY:"LOBBY",INTRO:"INTRO",QUESTION:"QUESTION",ANSWER_RESULT:"ANSWER_RESULT",TRADING:"TRADING",NEXT_QUESTION:"NEXT_QUESTION",MARKET_CONTROL:"MARKET_CONTROL",MARKET_RESULT:"MARKET_RESULT",BANKRUPTCY_CHECK:"BANKRUPTCY_CHECK",GAME_OVER:"GAME_OVER"}),Fb=Object.freeze(["gemini","chatgpt","claude"]),Bb=Object.freeze({gemini:{id:"gemini",name:"GEMINI CORPORATION",shortName:"GEMINI",color:"#2563eb",glowColor:"#22d3ee",architecture:"Twin Glass Towers",balance:1e3,status:"NORMAL"},chatgpt:{id:"chatgpt",name:"CHATGPT CORPORATION",shortName:"CHATGPT",color:"#10b981",glowColor:"#5eead4",architecture:"Twisted Modern Tower",balance:1e3,status:"NORMAL"},claude:{id:"claude",name:"CLAUDE CORPORATION",shortName:"CLAUDE",color:"#ea580c",glowColor:"#fbbf24",architecture:"Stepped Monolith Blocks",balance:1e3,status:"NORMAL"}}),dt=Object.freeze({NORMAL:"NORMAL",WARNING_1:"WARNING_1",DANGER:"DANGER",CRISIS:"CRISIS",BANKRUPT:"BANKRUPT"}),Me=Object.freeze(["A","B","C","D"]),rs=Object.freeze({MCQ:"MCQ",TF:"TF"}),ku=Object.freeze([1,2,5,10]),Oo=Object.freeze({BUY:1,SELL:-1}),ft=Object.freeze({INITIAL_CAPITAL:1e3,INITIAL_MARKET_INDEX:1e3,MAX_MARKET_CHANGE_PCT:null,MIN_MARKET_INDEX:1,WRONG_ANSWER_PENALTY_PCT:.25,MAX_QUESTION_ATTEMPTS:3,QUESTIONS_PER_ROUND:3,DEFAULT_ADMIN_PRICE_TIMEOUT_SEC:20});function Ub(s){return s<=0?dt.BANKRUPT:s<100?dt.CRISIS:s<400?dt.DANGER:s<=700?dt.WARNING_1:dt.NORMAL}function Vb({capital:s,leverage:t,marketChangeRate:e,direction:i}){const n=Number.isFinite(Number(e))?Number(e):0,r=Math.round(s*t*n*i),o=Math.max(0,Math.round(s+r));return{profit:r,newBalance:o}}function Wb(s){const t=Math.round(s*ft.WRONG_ANSWER_PENALTY_PCT),e=Math.max(0,s-t);return{penalty:t,newBalance:e}}function xu(s){return(s==null?void 0:s.type)===rs.TF?rs.TF:rs.MCQ}function Ou(s){return Me}function zb(s){if(!s||typeof s!="object")return"";let t=0,e=0;for(const i of Me)s[i]===!0?t+=1:e+=1;return`${t}Đ ${e}S`}function Hb(s){const t={};for(const e of Me)t[e]=(s==null?void 0:s[e])===!0||(s==null?void 0:s[e])==="true"||(s==null?void 0:s[e])==="Đúng"||(s==null?void 0:s[e])==="D";return t}function Lu(s,t=null){return(t?Ou():Me).includes(String(s).toUpperCase())}function $b(s){return ku.includes(Number(s))}function Kb(s){return s===Oo.BUY||s===Oo.SELL}function Gb(s){const t=Number(s);return Number.isFinite(t)?Math.max(-.999,t):0}function qb(s){return!s||typeof s!="object"||!s.question||typeof s.question!="string"||!s.answers||typeof s.answers!="object"||!Me.every(e=>typeof s.answers[e]=="string"&&s.answers[e].trim().length>0)?!1:xu(s)===rs.TF?!s.correctAnswers||typeof s.correctAnswers!="object"?!1:Me.every(e=>typeof s.correctAnswers[e]=="boolean"):Lu(s.correctAnswer,s)}const Du=new Intl.NumberFormat("vi-VN"),Fu=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});function Qb(s){return`${Du.format(Math.round(s))} đ`}function jb(s){return Fu.format(Number(s)||0)}function Yb(s){const t=(Number(s)||0)*100;return`${t>0?"+":""}${t.toFixed(2)}%`}function Xb(s){return`ROUND ${String(Math.max(1,Number(s)||1)).padStart(2,"0")}`}function Jb(s){switch(s){case dt.NORMAL:return"Hoạt động bình thường";case dt.WARNING_1:return"Cảnh báo cấp 1";case dt.DANGER:return"Cảnh báo nguy hiểm";case dt.CRISIS:return"Khủng hoảng";case dt.BANKRUPT:return"Phá sản";default:return"Không xác định"}}const Bu=()=>{};var Lo={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ja={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const v=function(s,t){if(!s)throw Ve(t)},Ve=function(s){return new Error("Firebase Database ("+ja.SDK_VERSION+") INTERNAL ASSERT FAILED: "+s)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ya=function(s){const t=[];let e=0;for(let i=0;i<s.length;i++){let n=s.charCodeAt(i);n<128?t[e++]=n:n<2048?(t[e++]=n>>6|192,t[e++]=n&63|128):(n&64512)===55296&&i+1<s.length&&(s.charCodeAt(i+1)&64512)===56320?(n=65536+((n&1023)<<10)+(s.charCodeAt(++i)&1023),t[e++]=n>>18|240,t[e++]=n>>12&63|128,t[e++]=n>>6&63|128,t[e++]=n&63|128):(t[e++]=n>>12|224,t[e++]=n>>6&63|128,t[e++]=n&63|128)}return t},Uu=function(s){const t=[];let e=0,i=0;for(;e<s.length;){const n=s[e++];if(n<128)t[i++]=String.fromCharCode(n);else if(n>191&&n<224){const r=s[e++];t[i++]=String.fromCharCode((n&31)<<6|r&63)}else if(n>239&&n<365){const r=s[e++],o=s[e++],h=s[e++],a=((n&7)<<18|(r&63)<<12|(o&63)<<6|h&63)-65536;t[i++]=String.fromCharCode(55296+(a>>10)),t[i++]=String.fromCharCode(56320+(a&1023))}else{const r=s[e++],o=s[e++];t[i++]=String.fromCharCode((n&15)<<12|(r&63)<<6|o&63)}}return t.join("")},Tr={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(s,t){if(!Array.isArray(s))throw Error("encodeByteArray takes an array as a parameter");this.init_();const e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let n=0;n<s.length;n+=3){const r=s[n],o=n+1<s.length,h=o?s[n+1]:0,a=n+2<s.length,l=a?s[n+2]:0,c=r>>2,u=(r&3)<<4|h>>4;let d=(h&15)<<2|l>>6,f=l&63;a||(f=64,o||(d=64)),i.push(e[c],e[u],e[d],e[f])}return i.join("")},encodeString(s,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(s):this.encodeByteArray(Ya(s),t)},decodeString(s,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(s):Uu(this.decodeStringToByteArray(s,t))},decodeStringToByteArray(s,t){this.init_();const e=t?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let n=0;n<s.length;){const r=e[s.charAt(n++)],h=n<s.length?e[s.charAt(n)]:0;++n;const l=n<s.length?e[s.charAt(n)]:64;++n;const u=n<s.length?e[s.charAt(n)]:64;if(++n,r==null||h==null||l==null||u==null)throw new Vu;const d=r<<2|h>>4;if(i.push(d),l!==64){const f=h<<4&240|l>>2;if(i.push(f),u!==64){const p=l<<6&192|u;i.push(p)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let s=0;s<this.ENCODED_VALS.length;s++)this.byteToCharMap_[s]=this.ENCODED_VALS.charAt(s),this.charToByteMap_[this.byteToCharMap_[s]]=s,this.byteToCharMapWebSafe_[s]=this.ENCODED_VALS_WEBSAFE.charAt(s),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[s]]=s,s>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(s)]=s,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(s)]=s)}}};class Vu extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Xa=function(s){const t=Ya(s);return Tr.encodeByteArray(t,!0)},ps=function(s){return Xa(s).replace(/\./g,"")},ms=function(s){try{return Tr.decodeString(s,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wu(s){return Ja(void 0,s)}function Ja(s,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:const e=t;return new Date(e.getTime());case Object:s===void 0&&(s={});break;case Array:s=[];break;default:return t}for(const e in t)!t.hasOwnProperty(e)||!zu(e)||(s[e]=Ja(s[e],t[e]));return s}function zu(s){return s!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hu(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $u=()=>Hu().__FIREBASE_DEFAULTS__,Ku=()=>{if(typeof process>"u"||typeof Lo>"u")return;const s=Lo.__FIREBASE_DEFAULTS__;if(s)return JSON.parse(s)},Gu=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,qu=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Do=new Set;function gn(s){Do.has(s)||(Do.add(s),console.warn(`[@firebase/util] ${s}`))}function Qu(s){if(typeof s!="string")return!1;const t=qu.exec(s);if(!t)return!1;const e=Number(t[1]);return e>=1&&e<=65535}function ju(s){var e;if(!s||typeof s!="object"||Array.isArray(s))return;const t=s;if("forceEnvironment"in t&&(gn("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete t.forceEnvironment),"emulatorHosts"in t){const i=typeof location<"u"&&location?location.hostname:(e=document.location)==null?void 0:e.hostname;if(!i||!Gu.test(i))gn(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${i||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts;else if(!t.emulatorHosts||typeof t.emulatorHosts!="object"||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(const n of Object.keys(t.emulatorHosts)){const r=t.emulatorHosts[n];Qu(r)||(gn(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[n])}Object.keys(t.emulatorHosts).length===0&&delete t.emulatorHosts}}return Object.keys(t).length>0?t:void 0}const Yu=()=>{if(typeof document>"u")return;let s;try{s=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=s&&ms(s[1]);return t?ju(JSON.parse(t)):void 0},Ir=()=>{try{return Bu()||$u()||Ku()||Yu()}catch(s){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${s}`);return}},Za=s=>{var t,e;return(e=(t=Ir())==null?void 0:t.emulatorHosts)==null?void 0:e[s]},Xu=s=>{const t=Za(s);if(!t)return;const e=t.lastIndexOf(":");if(e<=0||e+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const i=parseInt(t.substring(e+1),10);return t[0]==="["?[t.substring(1,e-1),i]:[t.substring(0,e),i]},tl=()=>{var s;return(s=Ir())==null?void 0:s.config},el=s=>{var t;return(t=Ir())==null?void 0:t[`_${s}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class We{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}wrapCallback(t){return(e,i)=>{e?this.reject(e):this.resolve(i),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(e):t(e,i))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ju(s,t){if(s.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const e={alg:"none",type:"JWT"},i=t||"demo-project",n=s.iat||0,r=s.sub||s.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${i}`,aud:i,iat:n,exp:n+3600,auth_time:n,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...s};return[ps(JSON.stringify(e)),ps(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Mr(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(j())}function Zu(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function td(){const s=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof s=="object"&&s.id!==void 0}function il(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ed(){const s=j();return s.indexOf("MSIE ")>=0||s.indexOf("Trident/")>=0}function id(){return ja.NODE_ADMIN===!0}function sd(){try{return typeof indexedDB=="object"}catch{return!1}}function nd(){return new Promise((s,t)=>{try{let e=!0;const i="validate-browser-context-for-indexeddb-analytics-module",n=self.indexedDB.open(i);n.onsuccess=()=>{n.result.close(),e||self.indexedDB.deleteDatabase(i),s(!0)},n.onupgradeneeded=()=>{e=!1},n.onerror=()=>{var r;t(((r=n.error)==null?void 0:r.message)||"")}}catch(e){t(e)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rd="FirebaseError";class It extends Error{constructor(t,e,i){super(e),this.code=t,this.customData=i,this.name=rd,Object.setPrototypeOf(this,It.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ki.prototype.create)}}class ki{constructor(t,e,i){this.service=t,this.serviceName=e,this.errors=i}create(t,...e){const i=e[0]||{},n=`${this.service}/${t}`,r=this.errors[t],o=r?od(r,i):"Error",h=`${this.serviceName}: ${o} (${n}).`;return new It(n,h,i)}}function od(s,t){try{let e=0,i="";for(;e<s.length;){const n=s.indexOf("{$",e);if(n===-1){i+=s.substring(e);break}const r=s.indexOf("}",n+2);if(r===-1){i+=s.substring(e);break}const o=s.substring(n+2,r),h=t[o];i+=s.substring(e,n)+(h!=null?String(h):`<${o}?>`),e=r+1}return i}catch{return s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wi(s){return JSON.parse(s)}function z(s){return JSON.stringify(s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sl=function(s){let t={},e={},i={},n="";try{const r=s.split(".");t=wi(ms(r[0])||""),e=wi(ms(r[1])||""),n=r[2],i=e.d||{},delete e.d}catch{}return{header:t,claims:e,data:i,signature:n}},hd=function(s){const t=sl(s),e=t.claims;return!!e&&typeof e=="object"&&e.hasOwnProperty("iat")},ad=function(s){const t=sl(s).claims;return typeof t=="object"&&t.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _t(s,t){return Object.prototype.hasOwnProperty.call(s,t)}function Re(s,t){if(Object.prototype.hasOwnProperty.call(s,t))return s[t]}function jn(s){for(const t in s)if(Object.prototype.hasOwnProperty.call(s,t))return!1;return!0}function gs(s,t,e){const i={};for(const n in s)Object.prototype.hasOwnProperty.call(s,n)&&(i[n]=t.call(e,s[n],n,s));return i}function Jt(s,t){if(s===t)return!0;const e=Object.keys(s),i=Object.keys(t);for(const n of e){if(!i.includes(n))return!1;const r=s[n],o=t[n];if(Fo(r)&&Fo(o)){if(!Jt(r,o))return!1}else if(r!==o)return!1}for(const n of i)if(!e.includes(n))return!1;return!0}function Fo(s){return s!==null&&typeof s=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze(s){const t=[];for(const[e,i]of Object.entries(s))Array.isArray(i)?i.forEach(n=>{t.push(encodeURIComponent(e)+"="+encodeURIComponent(n))}):t.push(encodeURIComponent(e)+"="+encodeURIComponent(i));return t.length?"&"+t.join("&"):""}function ri(s){const t={};return s.replace(/^\?/,"").split("&").forEach(i=>{if(i){const[n,r]=i.split("=");t[decodeURIComponent(n)]=decodeURIComponent(r)}}),t}function oi(s){const t=s.indexOf("?");if(!t)return"";const e=s.indexOf("#",t);return s.substring(t,e>0?e:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ld{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let t=1;t<this.blockSize;++t)this.pad_[t]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(t,e){e||(e=0);const i=this.W_;if(typeof t=="string")for(let u=0;u<16;u++)i[u]=t.charCodeAt(e)<<24|t.charCodeAt(e+1)<<16|t.charCodeAt(e+2)<<8|t.charCodeAt(e+3),e+=4;else for(let u=0;u<16;u++)i[u]=t[e]<<24|t[e+1]<<16|t[e+2]<<8|t[e+3],e+=4;for(let u=16;u<80;u++){const d=i[u-3]^i[u-8]^i[u-14]^i[u-16];i[u]=(d<<1|d>>>31)&4294967295}let n=this.chain_[0],r=this.chain_[1],o=this.chain_[2],h=this.chain_[3],a=this.chain_[4],l,c;for(let u=0;u<80;u++){u<40?u<20?(l=h^r&(o^h),c=1518500249):(l=r^o^h,c=1859775393):u<60?(l=r&o|h&(r|o),c=2400959708):(l=r^o^h,c=3395469782);const d=(n<<5|n>>>27)+l+a+c+i[u]&4294967295;a=h,h=o,o=(r<<30|r>>>2)&4294967295,r=n,n=d}this.chain_[0]=this.chain_[0]+n&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+h&4294967295,this.chain_[4]=this.chain_[4]+a&4294967295}update(t,e){if(t==null)return;e===void 0&&(e=t.length);const i=e-this.blockSize;let n=0;const r=this.buf_;let o=this.inbuf_;for(;n<e;){if(o===0)for(;n<=i;)this.compress_(t,n),n+=this.blockSize;if(typeof t=="string"){for(;n<e;)if(r[o]=t.charCodeAt(n),++o,++n,o===this.blockSize){this.compress_(r),o=0;break}}else for(;n<e;)if(r[o]=t[n],++o,++n,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=e}digest(){const t=[];let e=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let n=this.blockSize-1;n>=56;n--)this.buf_[n]=e&255,e/=256;this.compress_(this.buf_);let i=0;for(let n=0;n<5;n++)for(let r=24;r>=0;r-=8)t[i]=this.chain_[n]>>r&255,++i;return t}}function cd(s,t){const e=new ud(s,t);return e.subscribe.bind(e)}class ud{constructor(t,e){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=e,this.task.then(()=>{t(this)}).catch(i=>{this.error(i)})}next(t){this.forEachObserver(e=>{e.next(t)})}error(t){this.forEachObserver(e=>{e.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,e,i){let n;if(t===void 0&&e===void 0&&i===void 0)throw new Error("Missing Observer.");dd(t,["next","error","complete"])?n=t:n={next:t,error:e,complete:i},n.next===void 0&&(n.next=_n),n.error===void 0&&(n.error=_n),n.complete===void 0&&(n.complete=_n);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?n.error(this.finalError):n.complete()}catch{}}),this.observers.push(n),r}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let e=0;e<this.observers.length;e++)this.sendOne(e,t)}sendOne(t,e){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{e(this.observers[t])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function dd(s,t){if(typeof s!="object"||s===null)return!1;for(const e of t)if(e in s&&typeof s[e]=="function")return!0;return!1}function _n(){}function zs(s,t){return`${s} failed: ${t} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fd=function(s){const t=[];let e=0;for(let i=0;i<s.length;i++){let n=s.charCodeAt(i);if(n>=55296&&n<=56319){const r=n-55296;i++,v(i<s.length,"Surrogate pair missing trail surrogate.");const o=s.charCodeAt(i)-56320;n=65536+(r<<10)+o}n<128?t[e++]=n:n<2048?(t[e++]=n>>6|192,t[e++]=n&63|128):n<65536?(t[e++]=n>>12|224,t[e++]=n>>6&63|128,t[e++]=n&63|128):(t[e++]=n>>18|240,t[e++]=n>>12&63|128,t[e++]=n>>6&63|128,t[e++]=n&63|128)}return t},Hs=function(s){let t=0;for(let e=0;e<s.length;e++){const i=s.charCodeAt(e);i<128?t++:i<2048?t+=2:i>=55296&&i<=56319?(t+=4,e++):t+=3}return t};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tt(s){return s&&s._delegate?s._delegate:s}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xi(s){try{return(s.startsWith("http://")||s.startsWith("https://")?new URL(s).hostname:s).endsWith(".cloudworkstations.dev")}catch{return!1}}async function nl(s){return(await fetch(s,{credentials:"include"})).ok}class Zt{constructor(t,e,i){this.name=t,this.instanceFactory=e,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gt="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pd{constructor(t,e){this.name=t,this.container=e,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const e=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(e)){const i=new We;if(this.instancesDeferred.set(e,i),this.isInitialized(e)||this.shouldAutoInitialize())try{const n=this.getOrInitializeService({instanceIdentifier:e});n&&i.resolve(n)}catch{}}return this.instancesDeferred.get(e).promise}getImmediate(t){const e=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),i=(t==null?void 0:t.optional)??!1;if(this.isInitialized(e)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:e})}catch(n){if(i)return null;throw n}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(gd(t))try{this.getOrInitializeService({instanceIdentifier:Gt})}catch{}for(const[e,i]of this.instancesDeferred.entries()){const n=this.normalizeInstanceIdentifier(e);try{const r=this.getOrInitializeService({instanceIdentifier:n});i.resolve(r)}catch{}}}}clearInstance(t=Gt){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...t.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=Gt){return this.instances.has(t)}getOptions(t=Gt){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:e={}}=t,i=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const n=this.getOrInitializeService({instanceIdentifier:i,options:e});for(const[r,o]of this.instancesDeferred.entries()){const h=this.normalizeInstanceIdentifier(r);i===h&&o.resolve(n)}return n}onInit(t,e){const i=this.normalizeInstanceIdentifier(e),n=this.onInitCallbacks.get(i)??new Set;n.add(t),this.onInitCallbacks.set(i,n);const r=this.instances.get(i);return r&&t(r,i),()=>{n.delete(t)}}invokeOnInitCallbacks(t,e){const i=this.onInitCallbacks.get(e);if(i)for(const n of i)try{n(t,e)}catch{}}getOrInitializeService({instanceIdentifier:t,options:e={}}){let i=this.instances.get(t);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:md(t),options:e}),this.instances.set(t,i),this.instancesOptions.set(t,e),this.invokeOnInitCallbacks(i,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,i)}catch{}return i||null}normalizeInstanceIdentifier(t=Gt){return this.component?this.component.multipleInstances?t:Gt:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function md(s){return s===Gt?void 0:s}function gd(s){return s.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _d{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const e=this.getProvider(t.name);if(e.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);e.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const e=new pd(t,this);return this.providers.set(t,e),e}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bo;(function(s){s.LAZY="LAZY",s.EAGER="EAGER",s.EXPLICIT="EXPLICIT"})(Bo||(Bo={}));var Uo;(function(s){s.PUBLIC="PUBLIC",s.PRIVATE="PRIVATE",s.VERSION="VERSION"})(Uo||(Uo={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var N;(function(s){s[s.DEBUG=0]="DEBUG",s[s.VERBOSE=1]="VERBOSE",s[s.INFO=2]="INFO",s[s.WARN=3]="WARN",s[s.ERROR=4]="ERROR",s[s.SILENT=5]="SILENT"})(N||(N={}));const vd={debug:N.DEBUG,verbose:N.VERBOSE,info:N.INFO,warn:N.WARN,error:N.ERROR,silent:N.SILENT},yd=N.INFO,wd={[N.DEBUG]:"log",[N.VERBOSE]:"log",[N.INFO]:"info",[N.WARN]:"warn",[N.ERROR]:"error"},bd=(s,t,...e)=>{if(t<s.logLevel)return;const i=new Date().toISOString(),n=wd[t];if(n)console[n](`[${i}]  ${s.name}:`,...e);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Rr{constructor(t){this.name=t,this._logLevel=yd,this._logHandler=bd,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in N))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?vd[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,N.DEBUG,...t),this._logHandler(this,N.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,N.VERBOSE,...t),this._logHandler(this,N.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,N.INFO,...t),this._logHandler(this,N.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,N.WARN,...t),this._logHandler(this,N.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,N.ERROR,...t),this._logHandler(this,N.ERROR,...t)}}const Cd=(s,t)=>t.some(e=>s instanceof e);let Vo,Wo;function Ed(){return Vo||(Vo=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Sd(){return Wo||(Wo=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const rl=new WeakMap,Yn=new WeakMap,ol=new WeakMap,vn=new WeakMap,Ar=new WeakMap;function Td(s){const t=new Promise((e,i)=>{const n=()=>{s.removeEventListener("success",r),s.removeEventListener("error",o)},r=()=>{e(Dt(s.result)),n()},o=()=>{i(s.error),n()};s.addEventListener("success",r),s.addEventListener("error",o)});return t.then(e=>{e instanceof IDBCursor&&rl.set(e,s)}).catch(()=>{}),Ar.set(t,s),t}function Id(s){if(Yn.has(s))return;const t=new Promise((e,i)=>{const n=()=>{s.removeEventListener("complete",r),s.removeEventListener("error",o),s.removeEventListener("abort",o)},r=()=>{e(),n()},o=()=>{i(s.error||new DOMException("AbortError","AbortError")),n()};s.addEventListener("complete",r),s.addEventListener("error",o),s.addEventListener("abort",o)});Yn.set(s,t)}let Xn={get(s,t,e){if(s instanceof IDBTransaction){if(t==="done")return Yn.get(s);if(t==="objectStoreNames")return s.objectStoreNames||ol.get(s);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return Dt(s[t])},set(s,t,e){return s[t]=e,!0},has(s,t){return s instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in s}};function Md(s){Xn=s(Xn)}function Rd(s){return s===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){const i=s.call(yn(this),t,...e);return ol.set(i,t.sort?t.sort():[t]),Dt(i)}:Sd().includes(s)?function(...t){return s.apply(yn(this),t),Dt(rl.get(this))}:function(...t){return Dt(s.apply(yn(this),t))}}function Ad(s){return typeof s=="function"?Rd(s):(s instanceof IDBTransaction&&Id(s),Cd(s,Ed())?new Proxy(s,Xn):s)}function Dt(s){if(s instanceof IDBRequest)return Td(s);if(vn.has(s))return vn.get(s);const t=Ad(s);return t!==s&&(vn.set(s,t),Ar.set(t,s)),t}const yn=s=>Ar.get(s);function Nd(s,t,{blocked:e,upgrade:i,blocking:n,terminated:r}={}){const o=indexedDB.open(s,t),h=Dt(o);return i&&o.addEventListener("upgradeneeded",a=>{i(Dt(o.result),a.oldVersion,a.newVersion,Dt(o.transaction),a)}),e&&o.addEventListener("blocked",a=>e(a.oldVersion,a.newVersion,a)),h.then(a=>{r&&a.addEventListener("close",()=>r()),n&&a.addEventListener("versionchange",l=>n(l.oldVersion,l.newVersion,l))}).catch(()=>{}),h}const Pd=["get","getKey","getAll","getAllKeys","count"],kd=["put","add","delete","clear"],wn=new Map;function zo(s,t){if(!(s instanceof IDBDatabase&&!(t in s)&&typeof t=="string"))return;if(wn.get(t))return wn.get(t);const e=t.replace(/FromIndex$/,""),i=t!==e,n=kd.includes(e);if(!(e in(i?IDBIndex:IDBObjectStore).prototype)||!(n||Pd.includes(e)))return;const r=async function(o,...h){const a=this.transaction(o,n?"readwrite":"readonly");let l=a.store;return i&&(l=l.index(h.shift())),(await Promise.all([l[e](...h),n&&a.done]))[0]};return wn.set(t,r),r}Md(s=>({...s,get:(t,e,i)=>zo(t,e)||s.get(t,e,i),has:(t,e)=>!!zo(t,e)||s.has(t,e)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xd{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(Od(e)){const i=e.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(e=>e).join(" ")}}function Od(s){const t=s.getComponent();return(t==null?void 0:t.type)==="VERSION"}const Jn="@firebase/app",Ho="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mt=new Rr("@firebase/app"),Ld="@firebase/app-compat",Dd="@firebase/analytics-compat",Fd="@firebase/analytics",Bd="@firebase/app-check-compat",Ud="@firebase/app-check",Vd="@firebase/auth",Wd="@firebase/auth-compat",zd="@firebase/crashlytics",Hd="@firebase/database",$d="@firebase/data-connect",Kd="@firebase/database-compat",Gd="@firebase/functions",qd="@firebase/functions-compat",Qd="@firebase/installations",jd="@firebase/installations-compat",Yd="@firebase/messaging",Xd="@firebase/messaging-compat",Jd="@firebase/performance",Zd="@firebase/performance-compat",tf="@firebase/remote-config",ef="@firebase/remote-config-compat",sf="@firebase/storage",nf="@firebase/storage-compat",rf="@firebase/firestore",of="@firebase/ai",hf="@firebase/firestore-compat",af="firebase",lf="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zn="[DEFAULT]",cf={[Jn]:"fire-core",[Ld]:"fire-core-compat",[Fd]:"fire-analytics",[Dd]:"fire-analytics-compat",[Ud]:"fire-app-check",[Bd]:"fire-app-check-compat",[Vd]:"fire-auth",[Wd]:"fire-auth-compat",[zd]:"fire-cls",[Hd]:"fire-rtdb",[$d]:"fire-data-connect",[Kd]:"fire-rtdb-compat",[Gd]:"fire-fn",[qd]:"fire-fn-compat",[Qd]:"fire-iid",[jd]:"fire-iid-compat",[Yd]:"fire-fcm",[Xd]:"fire-fcm-compat",[Jd]:"fire-perf",[Zd]:"fire-perf-compat",[tf]:"fire-rc",[ef]:"fire-rc-compat",[sf]:"fire-gcs",[nf]:"fire-gcs-compat",[rf]:"fire-fst",[hf]:"fire-fst-compat",[of]:"fire-vertex","fire-js":"fire-js",[af]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bi=new Map,uf=new Map,tr=new Map;function $o(s,t){try{s.container.addComponent(t)}catch(e){mt.debug(`Component ${t.name} failed to register with FirebaseApp ${s.name}`,e)}}function Ae(s){const t=s.name;if(tr.has(t))return mt.debug(`There were multiple attempts to register component ${t}.`),!1;tr.set(t,s);for(const e of bi.values())$o(e,s);for(const e of uf.values())$o(e,s);return!0}function Nr(s,t){const e=s.container.getProvider("heartbeat").getImmediate({optional:!0});return e&&e.triggerHeartbeat(),s.container.getProvider(t)}function rt(s){return s==null?!1:s.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const df={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},vt=new ki("app","Firebase",df);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ff{constructor(t,e,i){this._isDeleted=!1,this._options={...t},this._config={...e},this._name=e.name,this._automaticDataCollectionEnabled=e.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new Zt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw vt.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const He=lf;function hl(s,t={}){let e=s;typeof t!="object"&&(t={name:t});const i={name:Zn,automaticDataCollectionEnabled:!0,...t},n=i.name;if(typeof n!="string"||!n)throw vt.create("bad-app-name",{appName:String(n)});if(e||(e=tl()),!e)throw vt.create("no-options");const r=bi.get(n);if(r)if(Jt(e,r.options)){if(Jt(i,r.config))return r;throw vt.create("duplicate-app",{appName:n,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(i)})}else throw vt.create("duplicate-app",{appName:n,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(e)});const o=new _d(n);for(const a of tr.values())o.addComponent(a);const h=new ff(e,i,o);return bi.set(n,h),h}function al(s=Zn){const t=bi.get(s);if(!t&&s===Zn&&tl())return hl();if(!t)throw vt.create("no-app",{appName:s});return t}function Ko(){return Array.from(bi.values())}function Ft(s,t,e){let i=cf[s]??s;e&&(i+=`-${e}`);const n=i.match(/\s|\//),r=t.match(/\s|\//);if(n||r){const o=[`Unable to register library "${i}" with version "${t}":`];n&&o.push(`library name "${i}" contains illegal characters (whitespace or "/")`),n&&r&&o.push("and"),r&&o.push(`version name "${t}" contains illegal characters (whitespace or "/")`),mt.warn(o.join(" "));return}Ae(new Zt(`${i}-version`,()=>({library:i,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pf="firebase-heartbeat-database",mf=1,Ci="firebase-heartbeat-store";let bn=null;function ll(){return bn||(bn=Nd(pf,mf,{upgrade:(s,t)=>{switch(t){case 0:try{s.createObjectStore(Ci)}catch(e){console.warn(e)}}}}).catch(s=>{throw vt.create("idb-open",{originalErrorMessage:s.message})})),bn}async function gf(s){try{const e=(await ll()).transaction(Ci),i=await e.objectStore(Ci).get(cl(s));return await e.done,i}catch(t){if(t instanceof It)mt.warn(t.message);else{const e=vt.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});mt.warn(e.message)}}}async function Go(s,t){try{const i=(await ll()).transaction(Ci,"readwrite");await i.objectStore(Ci).put(t,cl(s)),await i.done}catch(e){if(e instanceof It)mt.warn(e.message);else{const i=vt.create("idb-set",{originalErrorMessage:e==null?void 0:e.message});mt.warn(i.message)}}}function cl(s){return`${s.name}!${s.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _f=1024,vf=30;class yf{constructor(t){this.container=t,this._heartbeatsCache=null;const e=this.container.getProvider("app").getImmediate();this._storage=new bf(e),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){var t,e;try{const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=qo();if(((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:n}),this._heartbeatsCache.heartbeats.length>vf){const o=Cf(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(i){mt.warn(i)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=qo(),{heartbeatsToSend:i,unsentEntries:n}=wf(this._heartbeatsCache.heartbeats),r=ps(JSON.stringify({version:2,heartbeats:i}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return mt.warn(e),""}}}function qo(){return new Date().toISOString().substring(0,10)}function wf(s,t=_f){const e=[];let i=s.slice();for(const n of s){const r=e.find(o=>o.agent===n.agent);if(r){if(r.dates.push(n.date),Qo(e)>t){r.dates.pop();break}}else if(e.push({agent:n.agent,dates:[n.date]}),Qo(e)>t){e.pop();break}i=i.slice(1)}return{heartbeatsToSend:e,unsentEntries:i}}class bf{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return sd()?nd().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const e=await gf(this.app);return e!=null&&e.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){const i=await this.read();return Go(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){const i=await this.read();return Go(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}}function Qo(s){return ps(JSON.stringify({version:2,heartbeats:s})).length}function Cf(s){if(s.length===0)return-1;let t=0,e=s[0].date;for(let i=1;i<s.length;i++)s[i].date<e&&(e=s[i].date,t=i);return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ef(s){Ae(new Zt("platform-logger",t=>new xd(t),"PRIVATE")),Ae(new Zt("heartbeat",t=>new yf(t),"PRIVATE")),Ft(Jn,Ho,s),Ft(Jn,Ho,"esm2020"),Ft("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const er="firebase-js-sdk-policy",Sf=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Ki,ul=!1;function dl(s){if(!Sf.some(e=>s.startsWith(e)&&(s.length===e.length||s.charAt(e.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${s}`);return s}function Tf(){if(Ki===void 0){Ki=null;const s=typeof window<"u"?window.trustedTypes:void 0;if(s!=null&&s.createPolicy)try{Ki=s.createPolicy(er,{createScriptURL:dl})}catch{ul=!0}}return Ki}function If(s,t){dl(t);const e=Tf();if(e){s.src=e.createScriptURL(t);return}try{s.src=t}catch(i){throw ul&&mt.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${er}" Trusted Types policy. To fix this, add "${er}" to the trusted-types directive of the page's Content-Security-Policy.`),i}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ef("");var Mf="firebase",Rf="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ft(Mf,Rf,"app");function fl(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Af=fl,pl=new ki("auth","Firebase",fl());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _s=new Rr("@firebase/auth");function ai(s,...t){_s.logLevel<=N.WARN&&_s.warn(`Auth (${He}): ${s}`,...t)}function os(s,...t){_s.logLevel<=N.ERROR&&_s.error(`Auth (${He}): ${s}`,...t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gt(s,...t){throw Pr(s,...t)}function at(s,...t){return Pr(s,...t)}function vs(s,t,e){const i={...Af(),[t]:e};return new ki("auth","Firebase",i).create(t,{appName:s.name})}function Bt(s){return vs(s,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Pr(s,...t){if(typeof s!="string"){const e=t[0],i=[...t.slice(1)];return i[0]&&(i[0].appName=s.name),s._errorFactory.create(e,...i)}return pl.create(s,...t)}function b(s,t,...e){if(!s)throw Pr(t,...e)}function yt(s){const t="INTERNAL ASSERTION FAILED: "+s;throw os(t),new Error(t)}function te(s,t){s||yt(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ir(){var s;return typeof self<"u"&&((s=self.location)==null?void 0:s.href)||""}function Nf(){return jo()==="http:"||jo()==="https:"}function jo(){var s;return typeof self<"u"&&((s=self.location)==null?void 0:s.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pf(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Nf()||td()||"connection"in navigator)?navigator.onLine:!0}function kf(){if(typeof navigator>"u")return null;const s=navigator;return s.languages&&s.languages[0]||s.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oi{constructor(t,e){this.shortDelay=t,this.longDelay=e,te(e>t,"Short delay should be less than long delay!"),this.isMobile=Mr()||il()}get(){return Pf()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kr(s,t){te(s.emulator,"Emulator should always be set here");const{url:e}=s.emulator;return t?`${e}${t.startsWith("/")?t.slice(1):t}`:e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ml{static initialize(t,e,i){this.fetchImpl=t,e&&(this.headersImpl=e),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;yt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;yt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;yt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xf={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Of=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Lf=new Oi(3e4,6e4),gl=new WeakMap;function Df(s){return s instanceof It?gl.get(s):void 0}function ce(s,t){return s.tenantId&&!t.tenantId?{...t,tenantId:s.tenantId}:t}async function zt(s,t,e,i,n={}){return _l(s,n,async()=>{let r={},o={};i&&(t==="GET"?o=i:r={body:JSON.stringify(i)});const h=ze({...o,key:s.config.apiKey}).slice(1),a=await s._getAdditionalHeaders();a["Content-Type"]="application/json",s.languageCode&&(a["X-Firebase-Locale"]=s.languageCode);const l={method:t,headers:a,...r};return Zu()||(l.referrerPolicy="strict-origin-when-cross-origin"),s.emulatorConfig&&xi(s.emulatorConfig.host)&&(l.credentials="include"),ml.fetch()(await vl(s,s.config.apiHost,e,h),l)})}async function _l(s,t,e){s._canInitEmulator=!1;const i={...xf,...t};try{const n=new Bf(s),r=await Promise.race([e(),n.promise]);n.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Gi(s,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const h=r.ok?o.errorMessage:o.error.message,[a,l]=h.split(" : ");let c;if(a==="FEDERATED_USER_ID_ALREADY_LINKED")c=Gi(s,"credential-already-in-use",o);else if(a==="EMAIL_EXISTS")c=Gi(s,"email-already-in-use",o);else if(a==="USER_DISABLED")c=Gi(s,"user-disabled",o);else{const u=i[a]||a.toLowerCase().replace(/[_\s]+/g,"-");c=l?vs(s,u,l):at(s,u)}throw r.ok||gl.set(c,r.status),c}}catch(n){if(n instanceof It)throw n;gt(s,"network-request-failed",{message:String(n)})}}async function $s(s,t,e,i,n={}){const r=await zt(s,t,e,i,n);return"mfaPendingCredential"in r&&gt(s,"multi-factor-auth-required",{_serverResponse:r}),r}async function vl(s,t,e,i){const n=`${t}${e}?${i}`,r=s,o=r.config.emulator?kr(s.config,n):`${s.config.apiScheme}://${n}`;return Of.includes(e)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}function Ff(s){switch(s){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Bf{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(t){this.auth=t,this.timer=null,this.promise=new Promise((e,i)=>{this.timer=setTimeout(()=>i(at(this.auth,"network-request-failed")),Lf.get())})}}function Gi(s,t,e){const i={appName:s.name};e.email&&(i.email=e.email),e.phoneNumber&&(i.phoneNumber=e.phoneNumber);const n=at(s,t,i);return n.customData._tokenResponse=e,n}function Yo(s){return s!==void 0&&s.enterprise!==void 0}class Uf{constructor(t){if(this.siteKey="",this.recaptchaEnforcementState=[],t.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=t.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=t.recaptchaEnforcementState}getProviderEnforcementState(t){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const e of this.recaptchaEnforcementState)if(e.provider&&e.provider===t)return Ff(e.enforcementState);return null}isProviderEnabled(t){return this.getProviderEnforcementState(t)==="ENFORCE"||this.getProviderEnforcementState(t)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Vf(s,t){return zt(s,"GET","/v2/recaptchaConfig",ce(s,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wf(s,t){return zt(s,"POST","/v1/accounts:delete",t)}async function ys(s,t){return zt(s,"POST","/v1/accounts:lookup",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function li(s){if(s)try{const t=new Date(Number(s));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}async function zf(s,t=!1){const e=tt(s),i=await e.getIdToken(t),n=xr(i);b(n&&n.exp&&n.auth_time&&n.iat,e.auth,"internal-error");const r=typeof n.firebase=="object"?n.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:n,token:i,authTime:li(Cn(n.auth_time)),issuedAtTime:li(Cn(n.iat)),expirationTime:li(Cn(n.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function Cn(s){return Number(s)*1e3}function xr(s){const[t,e,i]=s.split(".");if(t===void 0||e===void 0||i===void 0)return os("JWT malformed, contained fewer than 3 sections"),null;try{const n=ms(e);return n?JSON.parse(n):(os("Failed to decode base64 JWT payload"),null)}catch(n){return os("Caught error parsing JWT payload as JSON",n==null?void 0:n.toString()),null}}function Xo(s){const t=xr(s);return b(t,"internal-error"),b(typeof t.exp<"u","internal-error"),b(typeof t.iat<"u","internal-error"),Number(t.exp)-Number(t.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ei(s,t,e=!1){if(e)return t;try{return await t}catch(i){throw Or(i)&&s.auth.currentUser===s&&await s.auth.signOut(),i}}function Or(s){return s instanceof It?s.code==="auth/user-disabled"||s.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hf{constructor(t){this.user=t,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(t){if(t){const e=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),e}else{this.errorBackoff=3e4;const i=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,i)}}schedule(t,e=!1){if(!this.isRunning||t!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const i=this.getInterval(e);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(t)},i)}isRetryableError(t){if(Or(t))return!1;const e=t==null?void 0:t.code;if(e==="auth/network-request-failed"||e==="auth/too-many-requests"||e==="auth/quota-exceeded"||e==="auth/try-again-later")return!0;const i=Df(t);return i!==void 0&&(i===429||i>=500&&i<600)}async iteration(t){if(!(!this.isRunning||t!==this.runId)){try{await this.user.getIdToken(!0)}catch(e){if(!this.isRunning||t!==this.runId)return;this.isRetryableError(e)?this.schedule(t,!0):this._stop();return}this.schedule(t)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sr{constructor(t,e){this.createdAt=t,this.lastLoginAt=e,this._initializeTime()}_initializeTime(){this.lastSignInTime=li(this.lastLoginAt),this.creationTime=li(this.createdAt)}_copy(t){this.createdAt=t.createdAt,this.lastLoginAt=t.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ws(s){var u;const t=s.auth,e=await s.getIdToken(),i=await Ei(s,ys(t,{idToken:e}));b(i==null?void 0:i.users.length,t,"internal-error");const n=i.users[0];s._notifyReloadListener(n);const r=(u=n.providerUserInfo)!=null&&u.length?yl(n.providerUserInfo):[],o=Kf(s.providerData,r),h=s.isAnonymous,a=!(s.email&&n.passwordHash)&&!(o!=null&&o.length),l=h?a:!1,c={uid:n.localId,displayName:n.displayName||null,photoURL:n.photoUrl||null,email:n.email||null,emailVerified:n.emailVerified||!1,phoneNumber:n.phoneNumber||null,tenantId:n.tenantId||null,providerData:o,metadata:new sr(n.createdAt,n.lastLoginAt),isAnonymous:l};Object.assign(s,c)}async function $f(s){const t=tt(s);await ws(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function Kf(s,t){return[...s.filter(i=>!t.some(n=>n.providerId===i.providerId)),...t]}function yl(s){return s.map(({providerId:t,...e})=>({providerId:t,uid:e.rawId||"",displayName:e.displayName||null,email:e.email||null,phoneNumber:e.phoneNumber||null,photoURL:e.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Gf(s,t){const e=await _l(s,{},async()=>{const i=ze({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:n,apiKey:r}=s.config,o=await vl(s,n,"/v1/token",`key=${r}`),h=await s._getAdditionalHeaders();h["Content-Type"]="application/x-www-form-urlencoded";const a={method:"POST",headers:h,body:i};return s.emulatorConfig&&xi(s.emulatorConfig.host)&&(a.credentials="include"),ml.fetch()(o,a)});return{accessToken:e.access_token,expiresIn:e.expires_in,refreshToken:e.refresh_token}}async function qf(s,t){return zt(s,"POST","/v2/accounts:revokeToken",ce(s,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ye{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(t){b(t.idToken,"internal-error"),b(typeof t.idToken<"u","internal-error"),b(typeof t.refreshToken<"u","internal-error");const e="expiresIn"in t&&typeof t.expiresIn<"u"?Number(t.expiresIn):Xo(t.idToken);this.updateTokensAndExpiration(t.idToken,t.refreshToken,e)}updateFromIdToken(t){b(t.length!==0,"internal-error");const e=Xo(t);this.updateTokensAndExpiration(t,null,e)}async getToken(t,e=!1){return!e&&this.accessToken&&!this.isExpired?this.accessToken:(b(this.refreshToken,t,"user-token-expired"),this.refreshToken?(await this.refresh(t,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(t,e){const{accessToken:i,refreshToken:n,expiresIn:r}=await Gf(t,e);this.updateTokensAndExpiration(i,n,Number(r))}updateTokensAndExpiration(t,e,i){this.refreshToken=e||null,this.accessToken=t||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(t,e){const{refreshToken:i,accessToken:n,expirationTime:r}=e,o=new ye;return i&&(b(typeof i=="string","internal-error",{appName:t}),o.refreshToken=i),n&&(b(typeof n=="string","internal-error",{appName:t}),o.accessToken=n),r&&(b(typeof r=="number","internal-error",{appName:t}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(t){this.accessToken=t.accessToken,this.refreshToken=t.refreshToken,this.expirationTime=t.expirationTime}_clone(){return Object.assign(new ye,this.toJSON())}_performRefresh(){return yt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mt(s,t){b(typeof s=="string"||typeof s>"u","internal-error",{appName:t})}class it{constructor({uid:t,auth:e,stsTokenManager:i,...n}){this.providerId="firebase",this.proactiveRefresh=new Hf(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=e,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=n.displayName||null,this.email=n.email||null,this.emailVerified=n.emailVerified||!1,this.phoneNumber=n.phoneNumber||null,this.photoURL=n.photoURL||null,this.isAnonymous=n.isAnonymous||!1,this.tenantId=n.tenantId||null,this.providerData=n.providerData?[...n.providerData]:[],this.metadata=new sr(n.createdAt||void 0,n.lastLoginAt||void 0)}async getIdToken(t){const e=await Ei(this,this.stsTokenManager.getToken(this.auth,t));if(b(e,this.auth,"internal-error"),this.accessToken!==e){this.accessToken=e;try{await this.auth._persistUserIfCurrent(this)}catch(i){ai(`Failed to persist refreshed token: ${i}`)}this.auth._notifyListenersIfCurrent(this)}return e}getIdTokenResult(t){return zf(this,t)}reload(){return $f(this)}_assign(t){this!==t&&(b(this.uid===t.uid,this.auth,"internal-error"),this.displayName=t.displayName,this.photoURL=t.photoURL,this.email=t.email,this.emailVerified=t.emailVerified,this.phoneNumber=t.phoneNumber,this.isAnonymous=t.isAnonymous,this.tenantId=t.tenantId,this.providerData=t.providerData.map(e=>({...e})),this.metadata._copy(t.metadata),this.stsTokenManager._assign(t.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(t){const e=new it({...this,auth:t,stsTokenManager:this.stsTokenManager._clone()});return e.metadata._copy(this.metadata),e}_onReload(t){b(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=t,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(t){this.reloadListener?this.reloadListener(t):this.reloadUserInfo=t}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(t,e=!1){let i=!1;t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),i=!0),e&&await ws(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(rt(this.auth.app))return Promise.reject(Bt(this.auth));const t=await this.getIdToken();return await Ei(this,Wf(this.auth,{idToken:t})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(t=>({...t})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(t,e){const i=e.displayName??void 0,n=e.email??void 0,r=e.phoneNumber??void 0,o=e.photoURL??void 0,h=e.tenantId??void 0,a=e._redirectEventId??void 0,l=e.createdAt??void 0,c=e.lastLoginAt??void 0,{uid:u,emailVerified:d,isAnonymous:f,providerData:p,stsTokenManager:m}=e;b(u&&m,t,"internal-error");const y=ye.fromJSON(this.name,m);b(typeof u=="string",t,"internal-error"),Mt(i,t.name),Mt(n,t.name),b(typeof d=="boolean",t,"internal-error"),b(typeof f=="boolean",t,"internal-error"),Mt(r,t.name),Mt(o,t.name),Mt(h,t.name),Mt(a,t.name),Mt(l,t.name),Mt(c,t.name);const g=new it({uid:u,auth:t,email:n,emailVerified:d,displayName:i,isAnonymous:f,photoURL:o,phoneNumber:r,tenantId:h,stsTokenManager:y,createdAt:l,lastLoginAt:c});return p&&Array.isArray(p)&&(g.providerData=p.map(w=>({...w}))),a&&(g._redirectEventId=a),g}static async _fromIdTokenResponse(t,e,i=!1){const n=new ye;n.updateFromServerResponse(e);const r=new it({uid:e.localId,auth:t,stsTokenManager:n,isAnonymous:i});return await ws(r),r}static async _fromGetAccountInfoResponse(t,e,i){const n=e.users[0];b(n.localId!==void 0,"internal-error");const r=n.providerUserInfo!==void 0?yl(n.providerUserInfo):[],o=!(n.email&&n.passwordHash)&&!(r!=null&&r.length),h=new ye;h.updateFromIdToken(i);const a=new it({uid:n.localId,auth:t,stsTokenManager:h,isAnonymous:o}),l={uid:n.localId,displayName:n.displayName||null,photoURL:n.photoUrl||null,email:n.email||null,emailVerified:n.emailVerified||!1,phoneNumber:n.phoneNumber||null,tenantId:n.tenantId||null,providerData:r,metadata:new sr(n.createdAt,n.lastLoginAt),isAnonymous:!(n.email&&n.passwordHash)&&!(r!=null&&r.length)};return Object.assign(a,l),a}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jo=new Map;function wt(s){te(s instanceof Function,"Expected a class definition");let t=Jo.get(s);return t?(te(t instanceof s,"Instance stored in cache mismatched with class"),t):(t=new s,Jo.set(s,t),t)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wl{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(t,e){this.storage[t]=e}async _get(t){const e=this.storage[t];return e===void 0?null:e}async _remove(t){delete this.storage[t]}_addListener(t,e){}_removeListener(t,e){}}wl.type="NONE";const Zo=wl;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hs(s,t,e){return`firebase:${s}:${t}:${e}`}class Yt{constructor(t,e,i,n=null){this.persistence=t,this.auth=e,this.userKey=i;const{config:r,name:o}=this.auth;this.fullUserKey=hs(this.userKey,r.apiKey,o),this.fullPersistenceKey=hs("persistence",r.apiKey,o),this.initialUser=n,this.boundEventHandler=()=>{Promise.resolve(e._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const t=this.initialUser;return this.clearInitialUser(),t}setCurrentUser(t){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,t.toJSON())}async setCurrentUserIfSameUid(t){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,t.toJSON()),{persisted:!0};const e=await this.persistence._setIf(this.fullUserKey,t.toJSON(),n=>typeof n=="object"&&n!==null&&n.uid===t.uid);if(e.persisted)return{persisted:!0};const i=e.existingValue??null;if(!i||typeof i!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:it._fromJSON(this.auth,i)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const t=await this.persistence._get(this.fullUserKey);if(!t)return null;if(typeof t=="string"){const e=await ys(this.auth,{idToken:t}).catch(()=>{});return e?it._fromGetAccountInfoResponse(this.auth,e,t):null}return it._fromJSON(this.auth,t)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(t){if(this.persistence===t)return;this.clearInitialUser();const e=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=t,e)return this.setCurrentUser(e)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(t,e,i="authUser"){if(!e.length)return new Yt(wt(Zo),t,i);const n=hs(i,t.config.apiKey,t.name);let r=null,o=null;const h=new Set;for(const p of e){let m=null;try{m=await p._get(n)}catch{h.add(p);continue}if(m)try{let y;if(typeof m=="string"){const g=await ys(t,{idToken:m}).catch(()=>{});if(!g)break;y=await it._fromGetAccountInfoResponse(t,g,m)}else y=it._fromJSON(t,m);r=y,o=p;break}catch{}}const a=new Set,l=(await Promise.all(e.map(async p=>{try{if(p._probeAvailability){const{available:m,timedOut:y}=await p._probeAvailability();if(m)return p;y&&(h.add(p),a.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p);let c=l[0]||wt(Zo),u=null;o&&r&&(o!==c&&(u=r),c=o);const d=a.has(c)?r:null,f=l.filter(p=>p._shouldAllowMigration);return!c._shouldAllowMigration||!f.length&&!a.has(c)?new Yt(c,t,i,d):(a.has(c)||(c=f[0],u&&await c._set(n,u.toJSON())),await Promise.all(e.map(async p=>{if(p!==c&&!h.has(p))try{await p._remove(n)}catch{}})),new Yt(c,t,i,d))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function th(s){const t=s.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(Sl(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(bl(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(Il(t))return"Blackberry";if(Ml(t))return"Webos";if(Cl(t))return"Safari";if((t.includes("chrome/")||El(t))&&!t.includes("edge/"))return"Chrome";if(Tl(t))return"Android";{const e=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=s.match(e);if((i==null?void 0:i.length)===2)return i[1]}return"Other"}function bl(s=j()){return/firefox\//i.test(s)}function Cl(s=j()){const t=s.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function El(s=j()){return/crios\//i.test(s)}function Sl(s=j()){return/iemobile/i.test(s)}function Tl(s=j()){return/android/i.test(s)}function Il(s=j()){return/blackberry/i.test(s)}function Ml(s=j()){return/webos/i.test(s)}function Lr(s=j()){return/iphone|ipad|ipod/i.test(s)||/macintosh/i.test(s)&&/mobile/i.test(s)}function Qf(s=j()){var t;return Lr(s)&&!!((t=window.navigator)!=null&&t.standalone)}function jf(){return ed()&&document.documentMode===10}function Rl(s=j()){return Lr(s)||Tl(s)||Ml(s)||Il(s)||/windows phone/i.test(s)||Sl(s)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Al(s,t=[]){let e;switch(s){case"Browser":e=th(j());break;case"Worker":e=`${th(j())}-${s}`;break;default:e=s}const i=t.length?t.join(","):"FirebaseCore-web";return`${e}/JsCore/${He}/${i}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yf{constructor(t){this.auth=t,this.queue=[]}pushCallback(t,e){const i=r=>new Promise((o,h)=>{try{const a=t(r);o(a)}catch(a){h(a)}});i.onAbort=e,this.queue.push(i);const n=this.queue.length-1;return()=>{this.queue[n]=()=>Promise.resolve()}}async runMiddleware(t){if(this.auth.currentUser===t)return;const e=[];try{for(const i of this.queue)await i(t),i.onAbort&&e.push(i.onAbort)}catch(i){e.reverse();for(const n of e)try{n()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i==null?void 0:i.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xf(s,t={}){return zt(s,"GET","/v2/passwordPolicy",ce(s,t))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jf=6;class Zf{constructor(t){var i;const e=t.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=e.minPasswordLength??Jf,e.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=e.maxPasswordLength),e.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=e.containsLowercaseCharacter),e.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=e.containsUppercaseCharacter),e.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=e.containsNumericCharacter),e.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=e.containsNonAlphanumericCharacter),this.enforcementState=t.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((i=t.allowedNonAlphanumericCharacters)==null?void 0:i.join(""))??"",this.forceUpgradeOnSignin=t.forceUpgradeOnSignin??!1,this.schemaVersion=t.schemaVersion}validatePassword(t){const e={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(t,e),this.validatePasswordCharacterOptions(t,e),e.isValid&&(e.isValid=e.meetsMinPasswordLength??!0),e.isValid&&(e.isValid=e.meetsMaxPasswordLength??!0),e.isValid&&(e.isValid=e.containsLowercaseLetter??!0),e.isValid&&(e.isValid=e.containsUppercaseLetter??!0),e.isValid&&(e.isValid=e.containsNumericCharacter??!0),e.isValid&&(e.isValid=e.containsNonAlphanumericCharacter??!0),e}validatePasswordLengthOptions(t,e){const i=this.customStrengthOptions.minPasswordLength,n=this.customStrengthOptions.maxPasswordLength;i&&(e.meetsMinPasswordLength=t.length>=i),n&&(e.meetsMaxPasswordLength=t.length<=n)}validatePasswordCharacterOptions(t,e){this.updatePasswordCharacterOptionsStatuses(e,!1,!1,!1,!1);let i;for(let n=0;n<t.length;n++)i=t.charAt(n),this.updatePasswordCharacterOptionsStatuses(e,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(t,e,i,n,r){this.customStrengthOptions.containsLowercaseLetter&&(t.containsLowercaseLetter||(t.containsLowercaseLetter=e)),this.customStrengthOptions.containsUppercaseLetter&&(t.containsUppercaseLetter||(t.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(t.containsNumericCharacter||(t.containsNumericCharacter=n)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(t.containsNonAlphanumericCharacter||(t.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tp{constructor(t,e,i,n){this.app=t,this.heartbeatServiceProvider=e,this.appCheckServiceProvider=i,this.config=n,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new eh(this),this.idTokenSubscription=new eh(this),this.beforeStateQueue=new Yf(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=pl,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=t.name,this.clientVersion=n.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(t,e){return e&&(this._popupRedirectResolver=wt(e)),this._initializationPromise=this.queue(async()=>{var i,n,r;if(!this._deleted){try{this.persistenceManager=await Yt.create(this,t)}catch(o){ai(`Failed to initialize persistence: ${o}`),this.persistenceManager=await Yt.create(this,[])}finally{(i=this._resolvePersistenceManagerAvailable)==null||i.call(this)}if(!this._deleted){if((n=this._popupRedirectResolver)!=null&&n._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(e)}catch(o){ai(`Failed to initialize current user: ${o}`)}this.lastNotifiedUid=((r=this.currentUser)==null?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let t=null;await this.queue(async()=>{if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){const i=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(e),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){i!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}t=this._currentUser;return}e&&b(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(e,!1,!0),this.notifyAuthListeners()}}),t&&!this._deleted&&await t.getIdToken()}async initializeCurrentUserFromIdToken(t){try{const e=await ys(this,{idToken:t}),i=await it._fromGetAccountInfoResponse(this,e,t);await this.directlySetCurrentUser(i)}catch(e){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",e),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(t){var o;if(rt(this.app)){const h=this.app.settings.authIdToken;return h?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(h).then(a,a))}):this.directlySetCurrentUser(null)}const e=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),i=e?JSON.stringify(e.toJSON()):null;let n=e,r=!1;if(t&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const h=(o=this.redirectUser)==null?void 0:o._redirectEventId,a=n==null?void 0:n._redirectEventId,l=await this.tryRedirectSignIn(t);(!h||h===a)&&(l!=null&&l.user)&&(n=l.user,r=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(n)}catch(h){n=e,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(h))}return n?this.reloadAndSetCurrentUserOrClear(n,n===e?i:null):this.directlySetCurrentUser(null)}return b(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n,!1,n===e):this.reloadAndSetCurrentUserOrClear(n,n===e?i:null)}async tryRedirectSignIn(t){let e=null;try{e=await this._popupRedirectResolver._completeRedirectFn(this,t,!0)}catch{await this._setRedirectUser(null)}return e}async reloadAndSetCurrentUserOrClear(t,e=null){try{await ws(t)}catch(r){if(Or(r))return this.directlySetCurrentUser(null)}const i=e!==null,n=i&&JSON.stringify(t.toJSON())===e;return!i||n?this.directlySetCurrentUser(t,!1,n):(await this.directlySetCurrentUser(t,!1,!0),this.directlyPersistUserIfSameUid(t))}useDeviceLanguage(){this.languageCode=kf()}async _delete(){this._deleted=!0}async updateCurrentUser(t){if(rt(this.app))return Promise.reject(Bt(this));const e=t?tt(t):null;return e&&b(e.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(e&&e._clone(this))}async _updateCurrentUser(t,e=!1){if(!this._deleted)return t&&b(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),e||await this.beforeStateQueue.runMiddleware(t),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(t,!0),this.notifyAuthListeners())})}async signOut(){return rt(this.app)?Promise.reject(Bt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(t){return rt(this.app)?Promise.reject(Bt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(wt(t))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(t){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const e=this._getPasswordPolicyInternal();return e.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):e.validatePassword(t)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const t=await Xf(this),e=new Zf(t);this.tenantId===null?this._projectPasswordPolicy=e:this._tenantPasswordPolicies[this.tenantId]=e}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(t){this._errorFactory=new ki("auth","Firebase",t())}onAuthStateChanged(t,e,i){return this.registerStateListener(this.authStateSubscription,t,e,i)}beforeAuthStateChanged(t,e){return this.beforeStateQueue.pushCallback(t,e)}onIdTokenChanged(t,e,i){return this.registerStateListener(this.idTokenSubscription,t,e,i)}authStateReady(){return new Promise((t,e)=>{if(this.currentUser)t();else{const i=this.onAuthStateChanged(()=>{i(),t()},e)}})}async revokeAccessToken(t){if(this.currentUser){const e=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:t,idToken:e};this.tenantId!=null&&(i.tenantId=this.tenantId),await qf(this,i)}}toJSON(){var t;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(t=this._currentUser)==null?void 0:t.toJSON()}}async _setRedirectUser(t,e){const i=await this.getOrInitRedirectPersistenceManager(e);return t===null?i.removeCurrentUser():i.setCurrentUser(t)}async getOrInitRedirectPersistenceManager(t){if(!this.redirectPersistenceManager){const e=t&&wt(t)||this._popupRedirectResolver;b(e,this,"argument-error"),this.redirectPersistenceManager=await Yt.create(this,[wt(e._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(t){var e,i;return this._isInitialized&&await this.queue(async()=>{}),((e=this._currentUser)==null?void 0:e._redirectEventId)===t?this._currentUser:((i=this.redirectUser)==null?void 0:i._redirectEventId)===t?this.redirectUser:null}async directlyPersistUserIfSameUid(t){if(t!==this.currentUser||this._deleted||!this.persistenceManager)return;let e;try{e=await this.persistenceManager.setCurrentUserIfSameUid(t)}catch(i){const n=(i==null?void 0:i.message)||String(i),r=vs(this,"internal-error",`An internal AuthError has occurred: ${n}`);throw r.customData={originalError:i},r}if(!(this._deleted||t!==this.currentUser)&&!e.persisted){const i=e.storedUser??null;i&&b(this.tenantId===i.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(i,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(t){if(t===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(t))}_notifyListenersIfCurrent(t){t===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const t=((e=this.currentUser)==null?void 0:e.uid)??null;this.lastNotifiedUid!==t&&(this.lastNotifiedUid=t,this.authStateSubscription.next(this.currentUser))}registerStateListener(t,e,i,n){if(this._deleted)return()=>{};const r=typeof e=="function"?e:e.next.bind(e);let o=!1;const h=this._isInitialized?Promise.resolve():this._initializationPromise;if(b(h,this,"internal-error"),h.then(()=>{o||r(this.currentUser)}).catch(a=>{if(!o)if(typeof e!="function"&&e.error)e.error(a);else if(i)i(a);else throw a}),typeof e=="function"){const a=t.addObserver(e,i,n);return()=>{o=!0,a()}}else{const a=t.addObserver(e);return()=>{o=!0,a()}}}async directlySetCurrentUser(t,e=!1,i=!1){const n=()=>{this.currentUser&&this.currentUser!==t&&this._currentUser._stopProactiveRefresh(),t&&this.isProactiveRefreshEnabled&&!this._deleted&&t._startProactiveRefresh(),this.currentUser=t};if((!e||i)&&n(),this.persistenceManager&&!i)try{t?await this.persistenceManager.setCurrentUser(t):await this.persistenceManager.removeCurrentUser()}catch(r){const o=(r==null?void 0:r.message)||String(r),h=vs(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw h.customData={originalError:r},h}if(e&&!i){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}n()}}queue(t){return this.operations=this.operations.then(t,t),this.operations}get assertedPersistence(){return b(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(t){!t||this.frameworks.includes(t)||(this.frameworks.push(t),this.frameworks.sort(),this.clientVersion=Al(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var n;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const e=await((n=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getHeartbeatsHeader());e&&(t["X-Firebase-Client"]=e);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(rt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:e.getToken());return t!=null&&t.error&&ai(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function $e(s){return tt(s)}class eh{constructor(t){this.auth=t,this.observer=null,this.addObserver=cd(e=>this.observer=e)}get next(){return b(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ks={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function ep(s){Ks=s}function Nl(s){return Ks.loadJS(s)}function ip(){return Ks.recaptchaEnterpriseScript}function sp(){return Ks.gapiScript}function np(s){return`__${s}${Math.floor(Math.random()*1e6)}`}class rp{constructor(){this.enterprise=new op}ready(t){t()}execute(t,e){return Promise.resolve("token")}render(t,e){return""}}class op{ready(t){t()}execute(t,e){return Promise.resolve("token")}render(t,e){return""}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hp="recaptcha-enterprise",Pl="NO_RECAPTCHA",ih="onFirebaseAuthREInstanceReady";class At{constructor(t){this.type=hp,this.auth=$e(t)}async verify(t="verify",e=!1){async function i(r){if(!e){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(o,h)=>{Vf(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(a=>{if(a.recaptchaKey===void 0)h(new Error("recaptcha Enterprise site key undefined"));else{const l=new Uf(a);return r.tenantId==null?r._agentRecaptchaConfig=l:r._tenantRecaptchaConfigs[r.tenantId]=l,o(l.siteKey)}}).catch(a=>{h(a)})})}function n(r,o,h){const a=window.grecaptcha;Yo(a)?a.enterprise.ready(()=>{a.enterprise.execute(r,{action:t}).then(l=>{o(l)}).catch(()=>{o(Pl)})}):h(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new rp().execute("siteKey",{action:"verify"}):new Promise((r,o)=>{i(this.auth).then(async h=>{if(!e&&Yo(window.grecaptcha)&&At.scriptInjectionDeferred)await At.scriptInjectionDeferred.promise,n(h,r,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let a=ip();a.length!==0&&(a+=h+`&onload=${ih}`),At.scriptInjectionDeferred=new We,window[ih]=()=>{var l;(l=At.scriptInjectionDeferred)==null||l.resolve()},Nl(a).then(()=>{var l;return(l=At.scriptInjectionDeferred)==null?void 0:l.promise}).then(()=>{n(h,r,o)}).catch(l=>{o(l)})}}).catch(h=>{o(h)})})}}At.scriptInjectionDeferred=null;async function sh(s,t,e,i=!1,n=!1){const r=new At(s);let o;if(n)o=Pl;else try{o=await r.verify(e)}catch{o=await r.verify(e,!0)}const h={...t};if(e==="mfaSmsEnrollment"||e==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in h){const a=h.phoneEnrollmentInfo.phoneNumber,l=h.phoneEnrollmentInfo.recaptchaToken;Object.assign(h,{phoneEnrollmentInfo:{phoneNumber:a,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in h){const a=h.phoneSignInInfo.recaptchaToken;Object.assign(h,{phoneSignInInfo:{recaptchaToken:a,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return h}return i?Object.assign(h,{captchaResp:o}):Object.assign(h,{captchaResponse:o}),Object.assign(h,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(h,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),h}async function nh(s,t,e,i,n){var r;if((r=s._getRecaptchaConfig())!=null&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await sh(s,t,e,e==="getOobCode");return i(s,o)}else return i(s,t).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${e} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const h=await sh(s,t,e,e==="getOobCode");return i(s,h)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ap(s,t){const e=Nr(s,"auth");if(e.isInitialized()){const n=e.getImmediate(),r=e.getOptions();if(Jt(r,t??{}))return n;gt(n,"already-initialized")}return e.initialize({options:t})}function lp(s,t){const e=(t==null?void 0:t.persistence)||[],i=(Array.isArray(e)?e:[e]).map(wt);t!=null&&t.errorMap&&s._updateErrorMap(t.errorMap),s._initializeWithPersistence(i,t==null?void 0:t.popupRedirectResolver)}function cp(s,t,e){const i=$e(s);b(/^https?:\/\//.test(t),i,"invalid-emulator-scheme");const n=!1,r=kl(t),{host:o,port:h}=up(t),a=h===null?"":`:${h}`,l={url:`${r}//${o}${a}/`},c=Object.freeze({host:o,port:h,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:n})});if(!i._canInitEmulator){b(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),b(Jt(l,i.config.emulator)&&Jt(c,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=l,i.emulatorConfig=c,i.settings.appVerificationDisabledForTesting=!0,xi(o)?nl(`${r}//${o}${a}`):dp()}function kl(s){const t=s.indexOf(":");return t<0?"":s.substr(0,t+1)}function up(s){const t=kl(s),e=/(\/\/)?([^?#/]+)/.exec(s.substr(t.length));if(!e)return{host:"",port:null};const i=e[2].split("@").pop()||"",n=/^(\[[^\]]+\])(:|$)/.exec(i);if(n){const r=n[1];return{host:r,port:rh(i.substr(r.length+1))}}else{const[r,o]=i.split(":");return{host:r,port:rh(o)}}}function rh(s){if(!s)return null;const t=Number(s);return isNaN(t)?null:t}function dp(){function s(){const t=document.createElement("p"),e=t.style;t.innerText="Running in emulator mode. Do not use with production credentials.",e.position="fixed",e.width="100%",e.backgroundColor="#ffffff",e.border=".1em solid #000000",e.color="#b50000",e.bottom="0px",e.left="0px",e.margin="0px",e.zIndex="10000",e.textAlign="center",t.classList.add("firebase-emulator-warning"),document.body.appendChild(t)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",s):s())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dr{constructor(t,e){this.providerId=t,this.signInMethod=e}toJSON(){return yt("not implemented")}_getIdTokenResponse(t){return yt("not implemented")}_linkToIdToken(t,e){return yt("not implemented")}_getReauthenticationResolver(t){return yt("not implemented")}}async function fp(s,t){return zt(s,"POST","/v1/accounts:signUp",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pp(s,t){return $s(s,"POST","/v1/accounts:signInWithPassword",ce(s,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function mp(s,t){return $s(s,"POST","/v1/accounts:signInWithEmailLink",ce(s,t))}async function gp(s,t){return $s(s,"POST","/v1/accounts:signInWithEmailLink",ce(s,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Si extends Dr{constructor(t,e,i,n=null){super("password",i),this._email=t,this._password=e,this._tenantId=n}static _fromEmailAndPassword(t,e){return new Si(t,e,"password")}static _fromEmailAndCode(t,e,i=null){return new Si(t,e,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(t){const e=typeof t=="string"?JSON.parse(t):t;if(e!=null&&e.email&&(e!=null&&e.password)){if(e.signInMethod==="password")return this._fromEmailAndPassword(e.email,e.password);if(e.signInMethod==="emailLink")return this._fromEmailAndCode(e.email,e.password,e.tenantId)}return null}async _getIdTokenResponse(t){switch(this.signInMethod){case"password":const e={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return nh(t,e,"signInWithPassword",pp);case"emailLink":return mp(t,{email:this._email,oobCode:this._password});default:gt(t,"internal-error")}}async _linkToIdToken(t,e){switch(this.signInMethod){case"password":const i={idToken:e,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return nh(t,i,"signUpPassword",fp);case"emailLink":return gp(t,{idToken:e,email:this._email,oobCode:this._password});default:gt(t,"internal-error")}}_getReauthenticationResolver(t){return this._getIdTokenResponse(t)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function we(s,t){return $s(s,"POST","/v1/accounts:signInWithIdp",ce(s,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _p="http://localhost";class ee extends Dr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(t){const e=new ee(t.providerId,t.signInMethod);return t.idToken||t.accessToken?(t.idToken&&(e.idToken=t.idToken),t.accessToken&&(e.accessToken=t.accessToken),t.nonce&&!t.pendingToken&&(e.nonce=t.nonce),t.pendingToken&&(e.pendingToken=t.pendingToken)):t.oauthToken&&t.oauthTokenSecret?(e.accessToken=t.oauthToken,e.secret=t.oauthTokenSecret):gt("argument-error"),e}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(t){const e=typeof t=="string"?JSON.parse(t):t,{providerId:i,signInMethod:n,...r}=e;if(!i||!n)return null;const o=new ee(i,n);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(t){const e=this.buildRequest();return we(t,e)}_linkToIdToken(t,e){const i=this.buildRequest();return i.idToken=e,we(t,i)}_getReauthenticationResolver(t){const e=this.buildRequest();return e.autoCreate=!1,we(t,e)}buildRequest(){const t={requestUri:_p,returnSecureToken:!0};if(this.pendingToken)t.pendingToken=this.pendingToken;else{const e={};this.idToken&&(e.id_token=this.idToken),this.accessToken&&(e.access_token=this.accessToken),this.secret&&(e.oauth_token_secret=this.secret),e.providerId=this.providerId,this.nonce&&!this.pendingToken&&(e.nonce=this.nonce),t.postBody=ze(e)}return t}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vp(s){switch(s){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function yp(s){const t=ri(oi(s)).link,e=t?ri(oi(t)).deep_link_id:null,i=ri(oi(s)).deep_link_id;return(i?ri(oi(i)).link:null)||i||e||t||s}class Fr{constructor(t){const e=ri(oi(t)),i=e.apiKey??null,n=e.oobCode??null,r=vp(e.mode??null);b(i&&n&&r,"argument-error"),this.apiKey=i,this.operation=r,this.code=n,this.continueUrl=e.continueUrl??null,this.languageCode=e.lang??null,this.tenantId=e.tenantId??null}static parseLink(t){const e=yp(t);try{return new Fr(e)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke{constructor(){this.providerId=Ke.PROVIDER_ID}static credential(t,e){return Si._fromEmailAndPassword(t,e)}static credentialWithLink(t,e){const i=Fr.parseLink(e);return b(i,"argument-error"),Si._fromEmailAndCode(t,i.code,i.tenantId)}}Ke.PROVIDER_ID="password";Ke.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ke.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xl{constructor(t){this.providerId=t,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(t){this.defaultLanguageCode=t}setCustomParameters(t){return this.customParameters=t,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Li extends xl{constructor(){super(...arguments),this.scopes=[]}addScope(t){return this.scopes.includes(t)||this.scopes.push(t),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt extends Li{constructor(){super("facebook.com")}static credential(t){return ee._fromParams({providerId:Nt.PROVIDER_ID,signInMethod:Nt.FACEBOOK_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return Nt.credentialFromTaggedObject(t)}static credentialFromError(t){return Nt.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return Nt.credential(t.oauthAccessToken)}catch{return null}}}Nt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Nt.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pt extends Li{constructor(){super("google.com"),this.addScope("profile")}static credential(t,e){return ee._fromParams({providerId:Pt.PROVIDER_ID,signInMethod:Pt.GOOGLE_SIGN_IN_METHOD,idToken:t,accessToken:e})}static credentialFromResult(t){return Pt.credentialFromTaggedObject(t)}static credentialFromError(t){return Pt.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;const{oauthIdToken:e,oauthAccessToken:i}=t;if(!e&&!i)return null;try{return Pt.credential(e,i)}catch{return null}}}Pt.GOOGLE_SIGN_IN_METHOD="google.com";Pt.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kt extends Li{constructor(){super("github.com")}static credential(t){return ee._fromParams({providerId:kt.PROVIDER_ID,signInMethod:kt.GITHUB_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return kt.credentialFromTaggedObject(t)}static credentialFromError(t){return kt.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return kt.credential(t.oauthAccessToken)}catch{return null}}}kt.GITHUB_SIGN_IN_METHOD="github.com";kt.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xt extends Li{constructor(){super("twitter.com")}static credential(t,e){return ee._fromParams({providerId:xt.PROVIDER_ID,signInMethod:xt.TWITTER_SIGN_IN_METHOD,oauthToken:t,oauthTokenSecret:e})}static credentialFromResult(t){return xt.credentialFromTaggedObject(t)}static credentialFromError(t){return xt.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;const{oauthAccessToken:e,oauthTokenSecret:i}=t;if(!e||!i)return null;try{return xt.credential(e,i)}catch{return null}}}xt.TWITTER_SIGN_IN_METHOD="twitter.com";xt.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ne{constructor(t){this.user=t.user,this.providerId=t.providerId,this._tokenResponse=t._tokenResponse,this.operationType=t.operationType}static async _fromIdTokenResponse(t,e,i,n=!1){const r=await it._fromIdTokenResponse(t,i,n),o=oh(i);return new Ne({user:r,providerId:o,_tokenResponse:i,operationType:e})}static async _forOperation(t,e,i){await t._updateTokensIfNecessary(i,!0);const n=oh(i);return new Ne({user:t,providerId:n,_tokenResponse:i,operationType:e})}}function oh(s){return s.providerId?s.providerId:"phoneNumber"in s?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bs extends It{constructor(t,e,i,n){super(e.code,e.message),this.operationType=i,this.user=n,Object.setPrototypeOf(this,bs.prototype),this.customData={appName:t.name,tenantId:t.tenantId??void 0,_serverResponse:e.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(t,e,i,n){return new bs(t,e,i,n)}}function Ol(s,t,e,i){return(t==="reauthenticate"?e._getReauthenticationResolver(s):e._getIdTokenResponse(s)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?bs._fromErrorAndOperation(s,r,t,i):r})}async function wp(s,t,e=!1){const i=await Ei(s,t._linkToIdToken(s.auth,await s.getIdToken()),e);return Ne._forOperation(s,"link",i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bp(s,t,e=!1){const{auth:i}=s;if(rt(i.app))return Promise.reject(Bt(i));const n="reauthenticate";try{const r=await Ei(s,Ol(i,n,t,s),e);b(r.idToken,i,"internal-error");const o=xr(r.idToken);b(o,i,"internal-error");const{sub:h}=o;return b(s.uid===h,i,"user-mismatch"),Ne._forOperation(s,n,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&gt(i,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ll(s,t,e=!1){if(rt(s.app))return Promise.reject(Bt(s));const i="signIn",n=await Ol(s,i,t),r=await Ne._fromIdTokenResponse(s,i,n);return e||await s._updateCurrentUser(r.user),r}async function Cp(s,t){return Ll($e(s),t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ep(s){const t=$e(s);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}function Sp(s,t,e){return rt(s.app)?Promise.reject(Bt(s)):Cp(tt(s),Ke.credential(t,e)).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&Ep(s),i})}function Tp(s,t,e,i){return tt(s).onIdTokenChanged(t,e,i)}function Ip(s,t,e){return tt(s).beforeAuthStateChanged(t,e)}function Mp(s,t,e,i){return tt(s).onAuthStateChanged(t,e,i)}function Rp(s){return tt(s).signOut()}const Cs="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dl{constructor(t,e){this.storageRetriever=t,this.type=e}_isAvailable(){try{return this.storage?(this.storage.setItem(Cs,"1"),this.storage.removeItem(Cs),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(t,e){return this.storage.setItem(t,JSON.stringify(e)),Promise.resolve()}_get(t){const e=this.storage.getItem(t);return Promise.resolve(e?JSON.parse(e):null)}_remove(t){return this.storage.removeItem(t),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ap=1e3,Np=10;class Fl extends Dl{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(t,e)=>this.onStorageEvent(t,e),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Rl(),this._shouldAllowMigration=!0}forAllChangedKeys(t){for(const e of Object.keys(this.listeners)){const i=this.storage.getItem(e),n=this.localCache[e];i!==n&&t(e,n,i)}}onStorageEvent(t,e=!1){if(!t.key){this.forAllChangedKeys((o,h,a)=>{this.notifyListeners(o,a)});return}const i=t.key;e?this.detachListener():this.stopPolling();const n=()=>{const o=this.storage.getItem(i);!e&&this.localCache[i]===o||this.notifyListeners(i,o)},r=this.storage.getItem(i);jf()&&r!==t.newValue&&t.newValue!==t.oldValue?setTimeout(n,Np):n()}notifyListeners(t,e){this.localCache[t]=e;const i=this.listeners[t];if(i)for(const n of Array.from(i))n(e&&JSON.parse(e))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((t,e,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:t,oldValue:e,newValue:i}),!0)})},Ap)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(t,e){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[t]||(this.listeners[t]=new Set,this.localCache[t]=this.storage.getItem(t)),this.listeners[t].add(e)}_removeListener(t,e){this.listeners[t]&&(this.listeners[t].delete(e),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(t,e){await super._set(t,e),this.localCache[t]=JSON.stringify(e)}async _get(t){const e=await super._get(t);return this.localCache[t]=JSON.stringify(e),e}async _remove(t){await super._remove(t),delete this.localCache[t]}}Fl.type="LOCAL";const Pp=Fl;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bl extends Dl{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(t,e){}_removeListener(t,e){}}Bl.type="SESSION";const Ul=Bl;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kp(s){return Promise.all(s.map(async t=>{try{return{fulfilled:!0,value:await t}}catch(e){return{fulfilled:!1,reason:e}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gs{constructor(t){this.eventTarget=t,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(t){const e=this.receivers.find(n=>n.isListeningto(t));if(e)return e;const i=new Gs(t);return this.receivers.push(i),i}isListeningto(t){return this.eventTarget===t}async handleEvent(t){const e=t,{eventId:i,eventType:n,data:r}=e.data,o=this.handlersMap[n];if(!(o!=null&&o.size))return;e.ports[0].postMessage({status:"ack",eventId:i,eventType:n});const h=Array.from(o).map(async l=>l(e.origin,r)),a=await kp(h);e.ports[0].postMessage({status:"done",eventId:i,eventType:n,response:a})}_subscribe(t,e){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[t]||(this.handlersMap[t]=new Set),this.handlersMap[t].add(e)}_unsubscribe(t,e){this.handlersMap[t]&&e&&this.handlersMap[t].delete(e),(!e||this.handlersMap[t].size===0)&&delete this.handlersMap[t],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Gs.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Br(s="",t=10){let e="";for(let i=0;i<t;i++)e+=Math.floor(Math.random()*10);return s+e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xp{constructor(t){this.target=t,this.handlers=new Set}removeMessageHandler(t){t.messageChannel&&(t.messageChannel.port1.removeEventListener("message",t.onMessage),t.messageChannel.port1.close()),this.handlers.delete(t)}async _send(t,e,i=50){const n=typeof MessageChannel<"u"?new MessageChannel:null;if(!n)throw new Error("connection_unavailable");let r,o;return new Promise((h,a)=>{const l=Br("",20);n.port1.start();const c=setTimeout(()=>{a(new Error("unsupported_event"))},i);o={messageChannel:n,onMessage(u){const d=u;if(d.data.eventId===l)switch(d.data.status){case"ack":clearTimeout(c),r=setTimeout(()=>{a(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),h(d.data.response);break;default:clearTimeout(c),clearTimeout(r),a(new Error("invalid_response"));break}}},this.handlers.add(o),n.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:t,eventId:l,data:e},[n.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pt(){return window}function Op(s){pt().location.href=s}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vl(){return typeof pt().WorkerGlobalScope<"u"&&typeof pt().importScripts=="function"}async function Lp(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Dp(){var s;return((s=navigator==null?void 0:navigator.serviceWorker)==null?void 0:s.controller)||null}function Fp(){return Vl()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wl="firebaseLocalStorageDb",Bp=1,Pe="firebaseLocalStorage",Es="fbase_key",hh="firebase:auth:idb",Up=800,Vp=3,ah=800,Di=2500,be="DB_TIMEOUT";class Fi{constructor(t){this.request=t}toPromise(t=Di){return new Promise((e,i)=>{let n=!1;const r=setTimeout(()=>{var o;if(!n){n=!0;try{(o=this.request.transaction)==null||o.abort()}catch{}i(new Error(be))}},t);this.request.addEventListener("success",()=>{n||(n=!0,clearTimeout(r),e(this.request.result))}),this.request.addEventListener("error",()=>{n||(n=!0,clearTimeout(r),i(this.request.error))})})}}function qs(s,t){return s.transaction([Pe],t?"readwrite":"readonly").objectStore(Pe)}function Wp(){const s=indexedDB.deleteDatabase(Wl);return new Fi(s).toPromise()}function zl(){const s=indexedDB.open(Wl,Bp);return new Promise((t,e)=>{let i=!1;const n=setTimeout(()=>{i||(i=!0,e(new Error(be)))},Di);s.addEventListener("error",()=>{i||(i=!0,clearTimeout(n),e(s.error))}),s.addEventListener("upgradeneeded",()=>{const r=s.result;try{r.createObjectStore(Pe,{keyPath:Es})}catch(o){i||(i=!0,clearTimeout(n),e(o))}}),s.addEventListener("success",async()=>{const r=s.result;if(i){r.close();return}if(clearTimeout(n),r.objectStoreNames.contains(Pe))i=!0,t(r);else{r.close();try{await Wp();const o=await zl();i=!0,t(o)}catch(o){i||(i=!0,e(o))}}})})}async function zp(s,t,e,i=Di){const n=qs(s,!0).put({[Es]:t,value:e});return new Fi(n).toPromise(i)}async function Hp(s,t){const e=qs(s,!1).get(t),i=await new Fi(e).toPromise();return i===void 0?null:i.value}function $p(s,t,e=Di){const i=qs(s,!0).delete(t);return new Fi(i).toPromise(e)}function Kp(s){return s.error?s.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function lh(s,t){if(s===void 0)return!0;try{return JSON.stringify(s.value)!==JSON.stringify(t)}catch{return!0}}function En(s,t,e,i=Di){const n=s.transaction([Pe],"readwrite"),r=n.objectStore(Pe);return new Promise((o,h)=>{let a=!1,l=!1,c={changed:!0,skipped:!1,existingValue:null};const u=setTimeout(()=>{if(!a){a=!0;try{n.abort()}catch{}h(new Error(be))}},i),d=p=>{a||(a=!0,clearTimeout(u),o(p))},f=p=>{a||(a=!0,clearTimeout(u),h(p))};try{n.addEventListener("complete",()=>{l&&d(c)}),n.addEventListener("error",()=>f(n.error??new Error("IndexedDB transaction error"))),n.addEventListener("abort",()=>f(Kp(n)));const p=r.get(t);p.addEventListener("error",()=>f(p.error)),p.addEventListener("success",()=>{if(!a)try{const m=p.result,y=(m==null?void 0:m.value)??null,{request:g,changed:w}=e(r,m);if(!g){c={changed:!1,skipped:!0,existingValue:y},l=!0;return}c={changed:w,skipped:!1,existingValue:y},g.addEventListener("error",()=>f(g.error)),g.addEventListener("success",()=>{l=!0})}catch(m){try{n.abort()}catch{}f(m)}})}catch(p){f(p)}})}class Hl{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(t=>t.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const t=zl();return this.dbPromise=t,t.catch(()=>{this.dbPromise===t&&(this.dbPromise=null)}),t}async _withRetries(t,e=()=>!0){let i=0;for(;;){if(!e())return;let n,r=null;try{const o=this._openDb();return r=this.dbPromise,n=await o,e()?await t(n):void 0}catch(o){if(n)n.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){const a=this.dbPromise;this.dbPromise=null;try{(await a).close()}catch{}}if(o instanceof Error&&o.message===be||!e()||i++>Vp)throw o}}}async initializeServiceWorkerMessaging(){return Vl()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Gs._getInstance(Fp()),this.receiver._subscribe("keyChanged",async(t,e)=>({keyProcessed:(await this._poll()).includes(e.key)})),this.receiver._subscribe("ping",async(t,e)=>["keyChanged"])}async initializeSender(){var e,i;if(this.activeServiceWorker=await Lp(),!this.activeServiceWorker)return;this.sender=new xp(this.activeServiceWorker);const t=await this.sender._send("ping",{},800);t&&(e=t[0])!=null&&e.fulfilled&&(i=t[0])!=null&&i.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(t){if(!(!this.sender||!this.activeServiceWorker||Dp()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:t},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async t=>{await zp(t,Cs,"1",ah),await $p(t,Cs,ah)}),{available:!0,timedOut:!1})}catch(t){return{available:!1,timedOut:t instanceof Error&&t.message===be}}}async _isAvailable(){const{available:t}=await this._probeAvailability();return t}async _withPendingWrite(t){this.pendingWrites++;try{return await t()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(t,e){return(await this._withPendingWrite(async()=>{const n=await this._withRetries(r=>En(r,t,(o,h)=>({changed:lh(h,e),request:o.put({[Es]:t,value:e})})));return this.localCache[t]=e,n})).changed&&this.notifyBroadcastChannel(t),this.notifyServiceWorker(t)}async _setIf(t,e,i){const n=await this._withPendingWrite(async()=>{const r=await this._withRetries(o=>En(o,t,(h,a)=>{const l=(a==null?void 0:a.value)??null;return i(l)?{changed:lh(a,e),request:h.put({[Es]:t,value:e})}:{request:null,changed:!1}}));return this.localCache[t]=r.skipped?r.existingValue:e,r});return n.skipped?{persisted:!1,existingValue:n.existingValue}:(n.changed&&this.notifyBroadcastChannel(t),await this.notifyServiceWorker(t),{persisted:!0})}async _get(t){try{const e=await this._withRetries(i=>Hp(i,t));return this.localCache[t]=e,e}catch(e){if(e instanceof Error&&e.message===be&&Object.prototype.hasOwnProperty.call(this.localCache,t))return this.localCache[t];throw e}}async _remove(t){return(await this._withPendingWrite(async()=>{const i=await this._withRetries(n=>En(n,t,(r,o)=>({changed:o!==void 0,request:r.delete(t)})));return delete this.localCache[t],i})).changed&&this.notifyBroadcastChannel(t),this.notifyServiceWorker(t)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const t=this.pollGeneration;try{const e=await this._withRetries(r=>{const o=qs(r,!1).getAll();return new Fi(o).toPromise()},()=>!this.isClosing&&t===this.pollGeneration);if(this.isClosing||t!==this.pollGeneration)return[];if(!e)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const i=[],n=new Set;if(e.length!==0)for(const{fbase_key:r,value:o}of e)n.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(o)&&(this.notifyListeners(r,o),i.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!n.has(r)&&(this.notifyListeners(r,null),i.push(r));return i}catch(e){return!this.isClosing&&t===this.pollGeneration&&ai(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(t,e){this.localCache[t]=e;const i=this.listeners[t];if(i)for(const n of Array.from(i))n(e)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const t=new BroadcastChannel(hh);return t.onmessage=e=>{var n;const i=(n=e.data)==null?void 0:n.key;typeof i=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,i)||this.schedulePoll()},this.broadcastChannel=t,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(t){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:t});else{const e=new BroadcastChannel(hh);try{e.postMessage({key:t})}finally{e.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},Up)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(t,e){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[t]||(this.listeners[t]=new Set,t in this.localCache||this._get(t).catch(()=>{})),this.listeners[t].add(e)}_removeListener(t,e){this.listeners[t]&&(this.listeners[t].delete(e),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}Hl.type="LOCAL";const Gp=Hl;new Oi(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qp(s,t){return t?wt(t):(b(s._popupRedirectResolver,s,"argument-error"),s._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur extends Dr{constructor(t){super("custom","custom"),this.params=t}_getIdTokenResponse(t){return we(t,this._buildIdpRequest())}_linkToIdToken(t,e){return we(t,this._buildIdpRequest(e))}_getReauthenticationResolver(t){return we(t,this._buildIdpRequest())}_buildIdpRequest(t){const e={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return t&&(e.idToken=t),e}}function Qp(s){return Ll(s.auth,new Ur(s),s.bypassAuthState)}function jp(s){const{auth:t,user:e}=s;return b(e,t,"internal-error"),bp(e,new Ur(s),s.bypassAuthState)}async function Yp(s){const{auth:t,user:e}=s;return b(e,t,"internal-error"),wp(e,new Ur(s),s.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $l{constructor(t,e,i,n,r=!1){this.auth=t,this.resolver=i,this.user=n,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(e)?e:[e]}execute(){return new Promise(async(t,e)=>{this.pendingPromise={resolve:t,reject:e};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(t){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:e,sessionId:i,postBody:n,tenantId:r,error:o,type:h}=t;if(o){this.reject(o);return}const a={auth:this.auth,requestUri:e,sessionId:i,tenantId:r||void 0,postBody:n||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let l;try{l=await this.getIdpTask(h)(a)}catch(c){this.reject(c);return}this.resolve(l)}onError(t){this.isProcessingEvent||this.reject(t)}getIdpTask(t){switch(t){case"signInViaPopup":case"signInViaRedirect":return Qp;case"linkViaPopup":case"linkViaRedirect":return Yp;case"reauthViaPopup":case"reauthViaRedirect":return jp;default:gt(this.auth,"internal-error")}}resolve(t){if(!this.pendingPromise)return;const{resolve:e}=this.pendingPromise;this.pendingPromise=null,e(t),this.unregisterAndCleanUp()}reject(t){if(!this.pendingPromise)return;const{reject:e}=this.pendingPromise;this.pendingPromise=null,e(t),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xp=new Oi(2e3,1e4);class Qt extends $l{constructor(t,e,i,n,r){super(t,e,n,r),this.provider=i,this.authWindow=null,this.pollId=null,this.pollStopped=!1,Qt.currentPopupAction&&Qt.currentPopupAction.cancel(),Qt.currentPopupAction=this}async executeNotNull(){const t=await this.execute();return b(t,this.auth,"internal-error"),t}async onExecution(){te(this.filter.length===1,"Popup operations only handle one event");const t=Br();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],t),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=t,this.resolver._originValidation(this.auth).catch(e=>{this.reject(e)}),this.resolver._isIframeWebStorageSupported(this.auth,e=>{e||this.reject(at(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(t){return this.stopPolling(),super.onAuthEvent(t)}get eventId(){var t;return((t=this.authWindow)==null?void 0:t.associatedEvent)||null}cancel(){this.reject(at(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,Qt.currentPopupAction===this&&(Qt.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const t=()=>{var e,i;if(!this.pollStopped){if((i=(e=this.authWindow)==null?void 0:e.window)!=null&&i.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(at(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(t,Xp.get())}};t()}}Qt.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jp="pendingRedirect",as=new Map;class Zp extends $l{constructor(t,e,i=!1){super(t,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],e,void 0,i),this.eventId=null}async execute(){let t=as.get(this.auth._key());if(!t){try{const i=await tm(this.resolver,this.auth)?await super.execute():null;t=()=>Promise.resolve(i)}catch(e){t=()=>Promise.reject(e)}as.set(this.auth._key(),t)}return this.bypassAuthState||as.set(this.auth._key(),()=>Promise.resolve(null)),t()}async onAuthEvent(t){if(t.type==="signInViaRedirect")return super.onAuthEvent(t);if(t.type==="unknown"){this.resolve(null);return}if(t.eventId){const e=await this.auth._redirectUserForId(t.eventId);if(e)return this.user=e,super.onAuthEvent(t);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function tm(s,t){const e=sm(t),i=im(s);if(!await i._isAvailable())return!1;const n=await i._get(e)==="true";return await i._remove(e),n}function em(s,t){as.set(s._key(),t)}function im(s){return wt(s._redirectPersistence)}function sm(s){return hs(Jp,s.config.apiKey,s.name)}async function nm(s,t,e=!1){if(rt(s.app))return Promise.reject(Bt(s));const i=$e(s),n=qp(i,t),o=await new Zp(i,n,e).execute();return o&&!e&&(delete o.user._redirectEventId,await i._persistUserIfCurrent(o.user),await i._setRedirectUser(null,t)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rm=600*1e3;class om{constructor(t){this.auth=t,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(t){this.consumers.add(t),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,t)&&(this.sendToConsumer(this.queuedRedirectEvent,t),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(t){this.consumers.delete(t)}onEvent(t){if(this.hasEventBeenHandled(t))return!1;let e=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(t,i)&&(e=!0,this.sendToConsumer(t,i),this.saveEventToCache(t))}),this.hasHandledPotentialRedirect||!hm(t)||(this.hasHandledPotentialRedirect=!0,e||(this.queuedRedirectEvent=t,e=!0)),e}sendToConsumer(t,e){var i;if(t.error&&!Kl(t)){const n=((i=t.error.code)==null?void 0:i.split("auth/")[1])||"internal-error";e.onError(at(this.auth,n))}else e.onAuthEvent(t)}isEventForConsumer(t,e){const i=e.eventId===null||!!t.eventId&&t.eventId===e.eventId;return e.filter.includes(t.type)&&i}hasEventBeenHandled(t){return Date.now()-this.lastProcessedEventTime>=rm&&this.cachedEventUids.clear(),this.cachedEventUids.has(ch(t))}saveEventToCache(t){this.cachedEventUids.add(ch(t)),this.lastProcessedEventTime=Date.now()}}function ch(s){return[s.type,s.eventId,s.sessionId,s.tenantId].filter(t=>t).join("-")}function Kl({type:s,error:t}){return s==="unknown"&&(t==null?void 0:t.code)==="auth/no-auth-event"}function hm(s){switch(s.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Kl(s);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function am(s,t={}){return zt(s,"GET","/v1/projects",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lm=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,cm=/^https?/;async function um(s){if(s.config.emulator)return;const{authorizedDomains:t}=await am(s);for(const e of t)try{if(dm(e))return}catch{}gt(s,"unauthorized-domain")}function dm(s){const t=ir(),{protocol:e,hostname:i}=new URL(t);if(s.startsWith("chrome-extension://")){const o=new URL(s);return o.hostname===""&&i===""?e==="chrome-extension:"&&s.replace("chrome-extension://","")===t.replace("chrome-extension://",""):e==="chrome-extension:"&&o.hostname===i}if(!cm.test(e))return!1;if(lm.test(s))return i===s;const n=s.replace(/\./g,"\\.");return new RegExp("^(.+\\."+n+"|"+n+")$","i").test(i)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fm=new Oi(3e4,6e4);function uh(){const s=pt().___jsl;if(s!=null&&s.H){for(const t of Object.keys(s.H))if(s.H[t].r=s.H[t].r||[],s.H[t].L=s.H[t].L||[],s.H[t].r=[...s.H[t].L],s.CP)for(let e=0;e<s.CP.length;e++)s.CP[e]=null}}function pm(s){return new Promise((t,e)=>{var n,r,o;function i(){uh(),gapi.load("gapi.iframes",{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{uh(),e(at(s,"network-request-failed"))},timeout:fm.get()})}if((r=(n=pt().gapi)==null?void 0:n.iframes)!=null&&r.Iframe)t(gapi.iframes.getContext());else if((o=pt().gapi)!=null&&o.load)i();else{const h=np("iframefcb");return pt()[h]=()=>{gapi.load?i():e(at(s,"network-request-failed"))},Nl(`${sp()}?onload=${h}`).catch(a=>e(a))}}).catch(t=>{throw ls=null,t})}let ls=null;function mm(s){return ls=ls||pm(s),ls}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gm=new Oi(5e3,15e3),_m="__/auth/iframe",vm="emulator/auth/iframe",ym={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},wm=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function bm(s){const t=s.config;b(t.authDomain,s,"auth-domain-config-required");const e=t.emulator?kr(t,vm):`https://${s.config.authDomain}/${_m}`,i={apiKey:t.apiKey,appName:s.name,v:He},n=wm.get(s.config.apiHost);n&&(i.eid=n);const r=s._getFrameworks();return r.length&&(i.fw=r.join(",")),`${e}?${ze(i).slice(1)}`}async function Cm(s){const t=await mm(s),e=pt().gapi;return b(e,s,"internal-error"),t.open({where:document.body,url:bm(s),messageHandlersFilter:e.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:ym,dontclear:!0},i=>new Promise(async(n,r)=>{await i.restyle({setHideOnLeave:!1});const o=at(s,"network-request-failed"),h=pt().setTimeout(()=>{r(o)},gm.get());function a(){pt().clearTimeout(h),n(i)}i.ping(a).then(a,()=>{r(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Em={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Sm=500,Tm=600,Im="_blank",Mm="http://localhost";class dh{constructor(t){this.window=t,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Rm(s,t,e,i=Sm,n=Tm){const r=Math.max((window.screen.availHeight-n)/2,0).toString(),o=Math.max((window.screen.availWidth-i)/2,0).toString();let h="";const a={...Em,width:i.toString(),height:n.toString(),top:r,left:o},l=j().toLowerCase();e&&(h=El(l)?Im:e),bl(l)&&(t=t||Mm,a.scrollbars="yes");const c=Object.entries(a).reduce((d,[f,p])=>`${d}${f}=${p},`,"");if(Qf(l)&&h!=="_self")return Am(t||"",h),new dh(null);const u=window.open(t||"",h,c);b(u,s,"popup-blocked");try{u.focus()}catch{}return new dh(u)}function Am(s,t){const e=document.createElement("a");e.href=s,e.target=t;const i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),e.dispatchEvent(i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nm="__/auth/handler",Pm="emulator/auth/handler",km=encodeURIComponent("fac");async function fh(s,t,e,i,n,r){b(s.config.authDomain,s,"auth-domain-config-required"),b(s.config.apiKey,s,"invalid-api-key");const o={apiKey:s.config.apiKey,appName:s.name,authType:e,redirectUrl:i,v:He,eventId:n};if(t instanceof xl){t.setDefaultLanguage(s.languageCode),o.providerId=t.providerId||"",jn(t.getCustomParameters())||(o.customParameters=JSON.stringify(t.getCustomParameters()));for(const[c,u]of Object.entries({}))o[c]=u}if(t instanceof Li){const c=t.getScopes().filter(u=>u!=="");c.length>0&&(o.scopes=c.join(","))}s.tenantId&&(o.tid=s.tenantId);const h=o;for(const c of Object.keys(h))h[c]===void 0&&delete h[c];const a=await s._getAppCheckToken(),l=a?`#${km}=${encodeURIComponent(a)}`:"";return`${xm(s)}?${ze(h).slice(1)}${l}`}function xm({config:s}){return s.emulator?kr(s,Pm):`https://${s.authDomain}/${Nm}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sn="webStorageSupport";class Om{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ul,this._completeRedirectFn=nm,this._overrideRedirectResult=em}async _openPopup(t,e,i,n){var o;te((o=this.eventManagers[t._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const r=await fh(t,e,i,ir(),n);return Rm(t,r,Br())}async _openRedirect(t,e,i,n){await this._originValidation(t);const r=await fh(t,e,i,ir(),n);return Op(r),new Promise(()=>{})}_initialize(t){const e=t._key();if(this.eventManagers[e]){const{manager:n,promise:r}=this.eventManagers[e];return n?Promise.resolve(n):(te(r,"If manager is not set, promise should be"),r)}const i=this.initAndGetManager(t);return this.eventManagers[e]={promise:i},i.catch(()=>{delete this.eventManagers[e]}),i}async initAndGetManager(t){const e=await Cm(t),i=new om(t);return e.register("authEvent",n=>(b(n==null?void 0:n.authEvent,t,"invalid-auth-event"),{status:i.onEvent(n.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[t._key()]={manager:i},this.iframes[t._key()]=e,i}_isIframeWebStorageSupported(t,e){this.iframes[t._key()].send(Sn,{type:Sn},n=>{var o;const r=(o=n==null?void 0:n[0])==null?void 0:o[Sn];r!==void 0&&e(!!r),gt(t,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(t){const e=t._key();return this.originValidationPromises[e]||(this.originValidationPromises[e]=um(t)),this.originValidationPromises[e]}get _shouldInitProactively(){return Rl()||Cl()||Lr()}}const Lm=Om;var ph="@firebase/auth",mh="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dm{constructor(t){this.auth=t,this.internalListeners=new Map}getUid(){var t;return this.assertAuthConfigured(),((t=this.auth.currentUser)==null?void 0:t.uid)||null}async getToken(t){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(t)}:null}addAuthTokenListener(t){if(this.assertAuthConfigured(),this.internalListeners.has(t))return;const e=this.auth.onIdTokenChanged(i=>{t((i==null?void 0:i.stsTokenManager.accessToken)||null)});this.internalListeners.set(t,e),this.updateProactiveRefresh()}removeAuthTokenListener(t){this.assertAuthConfigured();const e=this.internalListeners.get(t);e&&(this.internalListeners.delete(t),e(),this.updateProactiveRefresh())}assertAuthConfigured(){b(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fm(s){switch(s){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Bm(s){Ae(new Zt("auth",(t,{options:e})=>{const i=t.getProvider("app").getImmediate(),n=t.getProvider("heartbeat"),r=t.getProvider("app-check-internal"),{apiKey:o,authDomain:h}=i.options;b(o&&!o.includes(":"),"invalid-api-key",{appName:i.name});const a={apiKey:o,authDomain:h,clientPlatform:s,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Al(s)},l=new tp(i,n,r,a);return lp(l,e),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,e,i)=>{t.getProvider("auth-internal").initialize()})),Ae(new Zt("auth-internal",t=>{const e=$e(t.getProvider("auth").getImmediate());return(i=>new Dm(i))(e)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ft(ph,mh,Fm(s)),Ft(ph,mh,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Um(){var s;return((s=document.getElementsByTagName("head"))==null?void 0:s[0])??document}function Vm(s){return new Promise((t,e)=>{const i=document.createElement("script");try{If(i,s)}catch(n){e(n);return}i.onload=t,i.onerror=n=>{const r=at("internal-error");r.customData=n,e(r)},i.type="text/javascript",i.charset="UTF-8",Um().appendChild(i)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wm=300,zm=el("authIdTokenMaxAge")||Wm;let gh=null;const Hm=s=>async t=>{const e=t&&await t.getIdTokenResult(),i=e&&(new Date().getTime()-Date.parse(e.issuedAtTime))/1e3;if(i&&i>zm)return;const n=e==null?void 0:e.token;gh!==n&&(gh=n,await fetch(s,{method:n?"POST":"DELETE",headers:n?{Authorization:`Bearer ${n}`}:{}}))};function $m(s=al()){const t=Nr(s,"auth");if(t.isInitialized())return t.getImmediate();const e=ap(s,{popupRedirectResolver:Lm,persistence:[Gp,Pp,Ul]}),i=el("authTokenSyncURL");if(i&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(i,location.origin);if(location.origin===r.origin){const o=Hm(r.toString());Ip(e,o,()=>o(e.currentUser)),Tp(e,h=>o(h))}}const n=Za("auth");return n&&cp(e,`http://${n}`),e}ep({loadJS:Vm,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Bm("Browser");var _h={};const vh="@firebase/database",yh="1.1.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Gl="";function Km(s){Gl=s}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gm{constructor(t){this.domStorage_=t,this.prefix_="firebase:"}set(t,e){e==null?this.domStorage_.removeItem(this.prefixedName_(t)):this.domStorage_.setItem(this.prefixedName_(t),z(e))}get(t){const e=this.domStorage_.getItem(this.prefixedName_(t));return e==null?null:wi(e)}remove(t){this.domStorage_.removeItem(this.prefixedName_(t))}prefixedName_(t){return this.prefix_+t}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qm{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(t,e){e==null?delete this.cache_[t]:this.cache_[t]=e}get(t){return _t(this.cache_,t)?this.cache_[t]:null}remove(t){delete this.cache_[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ql=function(s){try{if(typeof window<"u"&&typeof window[s]<"u"){const t=window[s];return t.setItem("firebase:sentinel","cache"),t.removeItem("firebase:sentinel"),new Gm(t)}}catch{}return new qm},jt=ql("localStorage"),Qm=ql("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ce=new Rr("@firebase/database"),jm=(function(){let s=1;return function(){return s++}})(),Ql=function(s){const t=fd(s),e=new ld;e.update(t);const i=e.digest();return Tr.encodeByteArray(i)},Bi=function(...s){let t="";for(let e=0;e<s.length;e++){const i=s[e];Array.isArray(i)||i&&typeof i=="object"&&typeof i.length=="number"?t+=Bi.apply(null,i):typeof i=="object"?t+=z(i):t+=i,t+=" "}return t};let ci=null,wh=!0;const Ym=function(s,t){v(!0,"Can't turn on custom loggers persistently."),Ce.logLevel=N.VERBOSE,ci=Ce.log.bind(Ce)},K=function(...s){if(wh===!0&&(wh=!1,ci===null&&Qm.get("logging_enabled")===!0&&Ym()),ci){const t=Bi.apply(null,s);ci(t)}},Ui=function(s){return function(...t){K(s,...t)}},nr=function(...s){const t="FIREBASE INTERNAL ERROR: "+Bi(...s);Ce.error(t)},Tt=function(...s){const t=`FIREBASE FATAL ERROR: ${Bi(...s)}`;throw Ce.error(t),new Error(t)},q=function(...s){const t="FIREBASE WARNING: "+Bi(...s);Ce.warn(t)},Xm=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&q("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},Vr=function(s){return typeof s=="number"&&(s!==s||s===Number.POSITIVE_INFINITY||s===Number.NEGATIVE_INFINITY)},Jm=function(s){if(document.readyState==="complete")s();else{let t=!1;const e=function(){if(!document.body){setTimeout(e,Math.floor(10));return}t||(t=!0,s())};document.addEventListener?(document.addEventListener("DOMContentLoaded",e,!1),window.addEventListener("load",e,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&e()}),window.attachEvent("onload",e))}},ke="[MIN_NAME]",ie="[MAX_NAME]",ue=function(s,t){if(s===t)return 0;if(s===ke||t===ie)return-1;if(t===ke||s===ie)return 1;{const e=bh(s),i=bh(t);return e!==null?i!==null?e-i===0?s.length-t.length:e-i:-1:i!==null?1:s<t?-1:1}},Zm=function(s,t){return s===t?0:s<t?-1:1},Ze=function(s,t){if(t&&s in t)return t[s];throw new Error("Missing required key ("+s+") in object: "+z(t))},Wr=function(s){if(typeof s!="object"||s===null)return z(s);const t=[];for(const i in s)t.push(i);t.sort();let e="{";for(let i=0;i<t.length;i++)i!==0&&(e+=","),e+=z(t[i]),e+=":",e+=Wr(s[t[i]]);return e+="}",e},jl=function(s,t){const e=s.length;if(e<=t)return[s];const i=[];for(let n=0;n<e;n+=t)n+t>e?i.push(s.substring(n,e)):i.push(s.substring(n,n+t));return i};function G(s,t){for(const e in s)s.hasOwnProperty(e)&&t(e,s[e])}const Yl=function(s){v(!Vr(s),"Invalid JSON number");const t=11,e=52,i=(1<<t-1)-1;let n,r,o,h,a;s===0?(r=0,o=0,n=1/s===-1/0?1:0):(n=s<0,s=Math.abs(s),s>=Math.pow(2,1-i)?(h=Math.min(Math.floor(Math.log(s)/Math.LN2),i),r=h+i,o=Math.round(s*Math.pow(2,e-h)-Math.pow(2,e))):(r=0,o=Math.round(s/Math.pow(2,1-i-e))));const l=[];for(a=e;a;a-=1)l.push(o%2?1:0),o=Math.floor(o/2);for(a=t;a;a-=1)l.push(r%2?1:0),r=Math.floor(r/2);l.push(n?1:0),l.reverse();const c=l.join("");let u="";for(a=0;a<64;a+=8){let d=parseInt(c.substr(a,8),2).toString(16);d.length===1&&(d="0"+d),u=u+d}return u.toLowerCase()},tg=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},eg=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},ig=new RegExp("^-?(0*)\\d{1,10}$"),sg=-2147483648,ng=2147483647,bh=function(s){if(ig.test(s)){const t=Number(s);if(t>=sg&&t<=ng)return t}return null},Ge=function(s){try{s()}catch(t){setTimeout(()=>{const e=t.stack||"";throw q("Exception was thrown by user callback.",e),t},Math.floor(0))}},rg=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},ui=function(s,t){const e=setTimeout(s,t);return typeof e=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(e):typeof e=="object"&&e.unref&&e.unref(),e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class og{constructor(t,e){this.appCheckProvider=e,this.appName=t.name,rt(t)&&t.settings.appCheckToken&&(this.serverAppAppCheckToken=t.settings.appCheckToken),this.appCheck=e==null?void 0:e.getImmediate({optional:!0}),this.appCheck||e==null||e.get().then(i=>this.appCheck=i)}getToken(t){if(this.serverAppAppCheckToken){if(t)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(t):new Promise((e,i)=>{setTimeout(()=>{this.appCheck?this.getToken(t).then(e,i):e(null)},0)})}addTokenChangeListener(t){var e;(e=this.appCheckProvider)==null||e.get().then(i=>i.addTokenListener(t))}notifyForInvalidToken(){q(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hg{constructor(t,e,i){this.appName_=t,this.firebaseOptions_=e,this.authProvider_=i,this.auth_=null,this.auth_=i.getImmediate({optional:!0}),this.auth_||i.onInit(n=>this.auth_=n)}getToken(t){return this.auth_?this.auth_.getToken(t).catch(e=>e&&e.code==="auth/token-not-initialized"?(K("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(e)):new Promise((e,i)=>{setTimeout(()=>{this.auth_?this.getToken(t).then(e,i):e(null)},0)})}addTokenChangeListener(t){this.auth_?this.auth_.addAuthTokenListener(t):this.authProvider_.get().then(e=>e.addAuthTokenListener(t))}removeTokenChangeListener(t){this.authProvider_.get().then(e=>e.removeAuthTokenListener(t))}notifyForInvalidToken(){let t='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?t+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?t+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':t+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',q(t)}}class cs{constructor(t){this.accessToken=t}getToken(t){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(t){t(this.accessToken)}removeTokenChangeListener(t){}notifyForInvalidToken(){}}cs.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zr="5",Xl="v",Jl="s",Zl="r",tc="f",ec=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,ic="ls",sc="p",rr="ac",nc="websocket",rc="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oc{constructor(t,e,i,n,r=!1,o="",h=!1,a=!1,l=null){this.secure=e,this.namespace=i,this.webSocketOnly=n,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=h,this.isUsingEmulator=a,this.emulatorOptions=l,this._host=t.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=jt.get("host:"+t)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(t){t!==this.internalHost&&(this.internalHost=t,this.isCacheableHost()&&jt.set("host:"+this._host,this.internalHost))}toString(){let t=this.toURLString();return this.persistenceKey&&(t+="<"+this.persistenceKey+">"),t}toURLString(){const t=this.secure?"https://":"http://",e=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${t}${this.host}/${e}`}}function ag(s){return s.host!==s.internalHost||s.isCustomHost()||s.includeNamespaceInQueryParams}function hc(s,t,e){v(typeof t=="string","typeof type must == string"),v(typeof e=="object","typeof params must == object");let i;if(t===nc)i=(s.secure?"wss://":"ws://")+s.internalHost+"/.ws?";else if(t===rc)i=(s.secure?"https://":"http://")+s.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+t);ag(s)&&(e.ns=s.namespace);const n=[];return G(e,(r,o)=>{n.push(r+"="+o)}),i+n.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lg{constructor(){this.counters_={}}incrementCounter(t,e=1){_t(this.counters_,t)||(this.counters_[t]=0),this.counters_[t]+=e}get(){return Wu(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tn={},In={};function Hr(s){const t=s.toString();return Tn[t]||(Tn[t]=new lg),Tn[t]}function cg(s,t){const e=s.toString();return In[e]||(In[e]=t()),In[e]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ug{constructor(t){this.onMessage_=t,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(t,e){this.closeAfterResponse=t,this.onClose=e,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(t,e){for(this.pendingResponses[t]=e;this.pendingResponses[this.currentResponseNum];){const i=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let n=0;n<i.length;++n)i[n]&&Ge(()=>{this.onMessage_(i[n])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ch="start",dg="close",fg="pLPCommand",pg="pRTLPCB",ac="id",lc="pw",cc="ser",mg="cb",gg="seg",_g="ts",vg="d",yg="dframe",uc=1870,dc=30,wg=uc-dc,bg=25e3,Cg=3e4;class ge{constructor(t,e,i,n,r,o,h){this.connId=t,this.repoInfo=e,this.applicationId=i,this.appCheckToken=n,this.authToken=r,this.transportSessionId=o,this.lastSessionId=h,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=Ui(t),this.stats_=Hr(e),this.urlFn=a=>(this.appCheckToken&&(a[rr]=this.appCheckToken),hc(e,rc,a))}open(t,e){this.curSegmentNum=0,this.onDisconnect_=e,this.myPacketOrderer=new ug(t),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(Cg)),Jm(()=>{if(this.isClosed_)return;this.scriptTagHolder=new $r((...r)=>{const[o,h,a,l,c]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===Ch)this.id=h,this.password=a;else if(o===dg)h?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(h,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,h]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,h)},()=>{this.onClosed_()},this.urlFn);const i={};i[Ch]="t",i[cc]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(i[mg]=this.scriptTagHolder.uniqueCallbackIdentifier),i[Xl]=zr,this.transportSessionId&&(i[Jl]=this.transportSessionId),this.lastSessionId&&(i[ic]=this.lastSessionId),this.applicationId&&(i[sc]=this.applicationId),this.appCheckToken&&(i[rr]=this.appCheckToken),typeof location<"u"&&location.hostname&&ec.test(location.hostname)&&(i[Zl]=tc);const n=this.urlFn(i);this.log_("Connecting via long-poll to "+n),this.scriptTagHolder.addTag(n,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){ge.forceAllow_=!0}static forceDisallow(){ge.forceDisallow_=!0}static isAvailable(){return ge.forceAllow_?!0:!ge.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!tg()&&!eg()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(t){const e=z(t);this.bytesSent+=e.length,this.stats_.incrementCounter("bytes_sent",e.length);const i=Xa(e),n=jl(i,wg);for(let r=0;r<n.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,n.length,n[r]),this.curSegmentNum++}addDisconnectPingFrame(t,e){this.myDisconnFrame=document.createElement("iframe");const i={};i[yg]="t",i[ac]=t,i[lc]=e,this.myDisconnFrame.src=this.urlFn(i),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(t){const e=z(t).length;this.bytesReceived+=e,this.stats_.incrementCounter("bytes_received",e)}}class $r{constructor(t,e,i,n){this.onDisconnect=i,this.urlFn=n,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=jm(),window[fg+this.uniqueCallbackIdentifier]=t,window[pg+this.uniqueCallbackIdentifier]=e,this.myIFrame=$r.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(h){K("frame writing exception"),h.stack&&K(h.stack),K(h)}}}static createIFrame_(){const t=document.createElement("iframe");if(t.style.display="none",document.body){document.body.appendChild(t);try{t.contentWindow.document||K("No IE domain setting required")}catch{const i=document.domain;t.src="javascript:void((function(){document.open();document.domain='"+i+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return t.contentDocument?t.doc=t.contentDocument:t.contentWindow?t.doc=t.contentWindow.document:t.document&&(t.doc=t.document),t}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const t=this.onDisconnect;t&&(this.onDisconnect=null,t())}startLongPoll(t,e){for(this.myID=t,this.myPW=e,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const t={};t[ac]=this.myID,t[lc]=this.myPW,t[cc]=this.currentSerial;let e=this.urlFn(t),i="",n=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+dc+i.length<=uc;){const o=this.pendingSegs.shift();i=i+"&"+gg+n+"="+o.seg+"&"+_g+n+"="+o.ts+"&"+vg+n+"="+o.d,n++}return e=e+i,this.addLongPollTag_(e,this.currentSerial),!0}else return!1}enqueueSegment(t,e,i){this.pendingSegs.push({seg:t,ts:e,d:i}),this.alive&&this.newRequest_()}addLongPollTag_(t,e){this.outstandingRequests.add(e);const i=()=>{this.outstandingRequests.delete(e),this.newRequest_()},n=setTimeout(i,Math.floor(bg)),r=()=>{clearTimeout(n),i()};this.addTag(t,r)}addTag(t,e){setTimeout(()=>{try{if(!this.sendNewPolls)return;const i=this.myIFrame.doc.createElement("script");i.type="text/javascript",i.async=!0,i.src=t,i.onload=i.onreadystatechange=function(){const n=i.readyState;(!n||n==="loaded"||n==="complete")&&(i.onload=i.onreadystatechange=null,i.parentNode&&i.parentNode.removeChild(i),e())},i.onerror=()=>{K("Long-poll script failed to load: "+t),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(i)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Eg=16384,Sg=45e3;let Ss=null;typeof MozWebSocket<"u"?Ss=MozWebSocket:typeof WebSocket<"u"&&(Ss=WebSocket);class ot{constructor(t,e,i,n,r,o,h){this.connId=t,this.applicationId=i,this.appCheckToken=n,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=Ui(this.connId),this.stats_=Hr(e),this.connURL=ot.connectionURL_(e,o,h,n,i),this.nodeAdmin=e.nodeAdmin}static connectionURL_(t,e,i,n,r){const o={};return o[Xl]=zr,typeof location<"u"&&location.hostname&&ec.test(location.hostname)&&(o[Zl]=tc),e&&(o[Jl]=e),i&&(o[ic]=i),n&&(o[rr]=n),r&&(o[sc]=r),hc(t,nc,o)}open(t,e){this.onDisconnect=e,this.onMessage=t,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,jt.set("previous_websocket_failure",!0);try{let i;id(),this.mySock=new Ss(this.connURL,[],i)}catch(i){this.log_("Error instantiating WebSocket.");const n=i.message||i.data;n&&this.log_(n),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=i=>{this.handleIncomingFrame(i)},this.mySock.onerror=i=>{this.log_("WebSocket error.  Closing connection.");const n=i.message||i.data;n&&this.log_(n),this.onClosed_()}}start(){}static forceDisallow(){ot.forceDisallow_=!0}static isAvailable(){let t=!1;if(typeof navigator<"u"&&navigator.userAgent){const e=/Android ([0-9]{0,}\.[0-9]{0,})/,i=navigator.userAgent.match(e);i&&i.length>1&&parseFloat(i[1])<4.4&&(t=!0)}return!t&&Ss!==null&&!ot.forceDisallow_}static previouslyFailed(){return jt.isInMemoryStorage||jt.get("previous_websocket_failure")===!0}markConnectionHealthy(){jt.remove("previous_websocket_failure")}appendFrame_(t){if(this.frames.push(t),this.frames.length===this.totalFrames){const e=this.frames.join("");this.frames=null;const i=wi(e);this.onMessage(i)}}handleNewFrameCount_(t){this.totalFrames=t,this.frames=[]}extractFrameCount_(t){if(v(this.frames===null,"We already have a frame buffer"),t.length<=6){const e=Number(t);if(!isNaN(e))return this.handleNewFrameCount_(e),null}return this.handleNewFrameCount_(1),t}handleIncomingFrame(t){if(this.mySock===null)return;const e=t.data;if(this.bytesReceived+=e.length,this.stats_.incrementCounter("bytes_received",e.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(e);else{const i=this.extractFrameCount_(e);i!==null&&this.appendFrame_(i)}}send(t){this.resetKeepAlive();const e=z(t);this.bytesSent+=e.length,this.stats_.incrementCounter("bytes_sent",e.length);const i=jl(e,Eg);i.length>1&&this.sendString_(String(i.length));for(let n=0;n<i.length;n++)this.sendString_(i[n])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(Sg))}sendString_(t){try{this.mySock.send(t)}catch(e){this.log_("Exception thrown from WebSocket.send():",e.message||e.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}ot.responsesRequiredToBeHealthy=2;ot.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ti{static get ALL_TRANSPORTS(){return[ge,ot]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(t){this.initTransports_(t)}initTransports_(t){const e=ot&&ot.isAvailable();let i=e&&!ot.previouslyFailed();if(t.webSocketOnly&&(e||q("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),i=!0),i)this.transports_=[ot];else{const n=this.transports_=[];for(const r of Ti.ALL_TRANSPORTS)r&&r.isAvailable()&&n.push(r);Ti.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Ti.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tg=6e4,Ig=5e3,Mg=10*1024,Rg=100*1024,Mn="t",Eh="d",Ag="s",Sh="r",Ng="e",Th="o",Ih="a",Mh="n",Rh="p",Pg="h";class kg{constructor(t,e,i,n,r,o,h,a,l,c){this.id=t,this.repoInfo_=e,this.applicationId_=i,this.appCheckToken_=n,this.authToken_=r,this.onMessage_=o,this.onReady_=h,this.onDisconnect_=a,this.onKill_=l,this.lastSessionId=c,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=Ui("c:"+this.id+":"),this.transportManager_=new Ti(e),this.log_("Connection created"),this.start_()}start_(){const t=this.transportManager_.initialTransport();this.conn_=new t(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=t.responsesRequiredToBeHealthy||0;const e=this.connReceiver_(this.conn_),i=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(e,i)},Math.floor(0));const n=t.healthyTimeout||0;n>0&&(this.healthyTimeout_=ui(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>Rg?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>Mg?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(n)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(t){return e=>{t===this.conn_?this.onConnectionLost_(e):t===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(t){return e=>{this.state_!==2&&(t===this.rx_?this.onPrimaryMessageReceived_(e):t===this.secondaryConn_?this.onSecondaryMessageReceived_(e):this.log_("message on old connection"))}}sendRequest(t){const e={t:"d",d:t};this.sendData_(e)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(t){if(Mn in t){const e=t[Mn];e===Ih?this.upgradeIfSecondaryHealthy_():e===Sh?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):e===Th&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(t){const e=Ze("t",t),i=Ze("d",t);if(e==="c")this.onSecondaryControl_(i);else if(e==="d")this.pendingDataMessages.push(i);else throw new Error("Unknown protocol layer: "+e)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Rh,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Ih,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Mh,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(t){const e=Ze("t",t),i=Ze("d",t);e==="c"?this.onControl_(i):e==="d"&&this.onDataMessage_(i)}onDataMessage_(t){this.onPrimaryResponse_(),this.onMessage_(t)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(t){const e=Ze(Mn,t);if(Eh in t){const i=t[Eh];if(e===Pg){const n={...i};this.repoInfo_.isUsingEmulator&&(n.h=this.repoInfo_.host),this.onHandshake_(n)}else if(e===Mh){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let n=0;n<this.pendingDataMessages.length;++n)this.onDataMessage_(this.pendingDataMessages[n]);this.pendingDataMessages=[],this.tryCleanupConnection()}else e===Ag?this.onConnectionShutdown_(i):e===Sh?this.onReset_(i):e===Ng?nr("Server Error: "+i):e===Th?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):nr("Unknown control packet command: "+e)}}onHandshake_(t){const e=t.ts,i=t.v,n=t.h;this.sessionId=t.s,this.repoInfo_.host=n,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,e),zr!==i&&q("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const t=this.transportManager_.upgradeTransport();t&&this.startUpgrade_(t)}startUpgrade_(t){this.secondaryConn_=new t(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=t.responsesRequiredToBeHealthy||0;const e=this.connReceiver_(this.secondaryConn_),i=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(e,i),ui(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(Tg))}onReset_(t){this.log_("Reset packet received.  New host: "+t),this.repoInfo_.host=t,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(t,e){this.log_("Realtime connection established."),this.conn_=t,this.state_=1,this.onReady_&&(this.onReady_(e,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):ui(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(Ig))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Rh,d:{}}}))}onSecondaryConnectionLost_(){const t=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===t||this.rx_===t)&&this.close()}onConnectionLost_(t){this.conn_=null,!t&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(jt.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(t){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(t),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(t){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(t)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fc{put(t,e,i,n){}merge(t,e,i,n){}refreshAuthToken(t){}refreshAppCheckToken(t){}onDisconnectPut(t,e,i){}onDisconnectMerge(t,e,i){}onDisconnectCancel(t,e){}reportStats(t){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pc{constructor(t){this.allowedEvents_=t,this.listeners_={},v(Array.isArray(t)&&t.length>0,"Requires a non-empty array")}trigger(t,...e){if(Array.isArray(this.listeners_[t])){const i=[...this.listeners_[t]];for(let n=0;n<i.length;n++)i[n].callback.apply(i[n].context,e)}}on(t,e,i){this.validateEventType_(t),this.listeners_[t]=this.listeners_[t]||[],this.listeners_[t].push({callback:e,context:i});const n=this.getInitialEvent(t);n&&e.apply(i,n)}off(t,e,i){this.validateEventType_(t);const n=this.listeners_[t]||[];for(let r=0;r<n.length;r++)if(n[r].callback===e&&(!i||i===n[r].context)){n.splice(r,1);return}}validateEventType_(t){v(this.allowedEvents_.find(e=>e===t),"Unknown event: "+t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ts extends pc{static getInstance(){return new Ts}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!Mr()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(t){return v(t==="online","Unknown event type: "+t),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ah=32,Nh=768;class P{constructor(t,e){if(e===void 0){this.pieces_=t.split("/");let i=0;for(let n=0;n<this.pieces_.length;n++)this.pieces_[n].length>0&&(this.pieces_[i]=this.pieces_[n],i++);this.pieces_.length=i,this.pieceNum_=0}else this.pieces_=t,this.pieceNum_=e}toString(){let t="";for(let e=this.pieceNum_;e<this.pieces_.length;e++)this.pieces_[e]!==""&&(t+="/"+this.pieces_[e]);return t||"/"}}function R(){return new P("")}function T(s){return s.pieceNum_>=s.pieces_.length?null:s.pieces_[s.pieceNum_]}function Vt(s){return s.pieces_.length-s.pieceNum_}function x(s){let t=s.pieceNum_;return t<s.pieces_.length&&t++,new P(s.pieces_,t)}function Kr(s){return s.pieceNum_<s.pieces_.length?s.pieces_[s.pieces_.length-1]:null}function xg(s){let t="";for(let e=s.pieceNum_;e<s.pieces_.length;e++)s.pieces_[e]!==""&&(t+="/"+encodeURIComponent(String(s.pieces_[e])));return t||"/"}function Ii(s,t=0){return s.pieces_.slice(s.pieceNum_+t)}function mc(s){if(s.pieceNum_>=s.pieces_.length)return null;const t=[];for(let e=s.pieceNum_;e<s.pieces_.length-1;e++)t.push(s.pieces_[e]);return new P(t,0)}function O(s,t){const e=[];for(let i=s.pieceNum_;i<s.pieces_.length;i++)e.push(s.pieces_[i]);if(t instanceof P)for(let i=t.pieceNum_;i<t.pieces_.length;i++)e.push(t.pieces_[i]);else{const i=t.split("/");for(let n=0;n<i.length;n++)i[n].length>0&&e.push(i[n])}return new P(e,0)}function M(s){return s.pieceNum_>=s.pieces_.length}function X(s,t){const e=T(s),i=T(t);if(e===null)return t;if(e===i)return X(x(s),x(t));throw new Error("INTERNAL ERROR: innerPath ("+t+") is not within outerPath ("+s+")")}function Og(s,t){const e=Ii(s,0),i=Ii(t,0);for(let n=0;n<e.length&&n<i.length;n++){const r=ue(e[n],i[n]);if(r!==0)return r}return e.length===i.length?0:e.length<i.length?-1:1}function Gr(s,t){if(Vt(s)!==Vt(t))return!1;for(let e=s.pieceNum_,i=t.pieceNum_;e<=s.pieces_.length;e++,i++)if(s.pieces_[e]!==t.pieces_[i])return!1;return!0}function st(s,t){let e=s.pieceNum_,i=t.pieceNum_;if(Vt(s)>Vt(t))return!1;for(;e<s.pieces_.length;){if(s.pieces_[e]!==t.pieces_[i])return!1;++e,++i}return!0}class Lg{constructor(t,e){this.errorPrefix_=e,this.parts_=Ii(t,0),this.byteLength_=Math.max(1,this.parts_.length);for(let i=0;i<this.parts_.length;i++)this.byteLength_+=Hs(this.parts_[i]);gc(this)}}function Dg(s,t){s.parts_.length>0&&(s.byteLength_+=1),s.parts_.push(t),s.byteLength_+=Hs(t),gc(s)}function Fg(s){const t=s.parts_.pop();s.byteLength_-=Hs(t),s.parts_.length>0&&(s.byteLength_-=1)}function gc(s){if(s.byteLength_>Nh)throw new Error(s.errorPrefix_+"has a key path longer than "+Nh+" bytes ("+s.byteLength_+").");if(s.parts_.length>Ah)throw new Error(s.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Ah+") or object contains a cycle "+qt(s))}function qt(s){return s.parts_.length===0?"":"in property '"+s.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qr extends pc{static getInstance(){return new qr}constructor(){super(["visible"]);let t,e;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(e="visibilitychange",t="hidden"):typeof document.mozHidden<"u"?(e="mozvisibilitychange",t="mozHidden"):typeof document.msHidden<"u"?(e="msvisibilitychange",t="msHidden"):typeof document.webkitHidden<"u"&&(e="webkitvisibilitychange",t="webkitHidden")),this.visible_=!0,e&&document.addEventListener(e,()=>{const i=!document[t];i!==this.visible_&&(this.visible_=i,this.trigger("visible",i))},!1)}getInitialEvent(t){return v(t==="visible","Unknown event type: "+t),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ti=1e3,Bg=300*1e3,Ph=30*1e3,Ug=1.3,Vg=3e4,Wg="server_kill",kh=3;class St extends fc{constructor(t,e,i,n,r,o,h,a){if(super(),this.repoInfo_=t,this.applicationId_=e,this.onDataUpdate_=i,this.onConnectStatus_=n,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=h,this.authOverride_=a,this.id=St.nextPersistentConnectionId_++,this.log_=Ui("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=ti,this.maxReconnectDelay_=Bg,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,a)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");qr.getInstance().on("visible",this.onVisible_,this),t.host.indexOf("fblocal")===-1&&Ts.getInstance().on("online",this.onOnline_,this)}sendRequest(t,e,i){const n=++this.requestNumber_,r={r:n,a:t,b:e};this.log_(z(r)),v(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),i&&(this.requestCBHash_[n]=i)}get(t){this.initConnection_();const e=new We,n={action:"g",request:{p:t._path.toString(),q:t._queryObject},onComplete:o=>{const h=o.d;o.s==="ok"?e.resolve(h):e.reject(h)}};this.outstandingGets_.push(n),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),e.promise}listen(t,e,i,n){this.initConnection_();const r=t._queryIdentifier,o=t._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),v(t._queryParams.isDefault()||!t._queryParams.loadsAllData(),"listen() called for non-default but complete query"),v(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const h={onComplete:n,hashFn:e,query:t,tag:i};this.listens.get(o).set(r,h),this.connected_&&this.sendListen_(h)}sendGet_(t){const e=this.outstandingGets_[t];this.sendRequest("g",e.request,i=>{delete this.outstandingGets_[t],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),e.onComplete&&e.onComplete(i)})}sendListen_(t){const e=t.query,i=e._path.toString(),n=e._queryIdentifier;this.log_("Listen on "+i+" for "+n);const r={p:i},o="q";t.tag&&(r.q=e._queryObject,r.t=t.tag),r.h=t.hashFn(),this.sendRequest(o,r,h=>{const a=h.d,l=h.s;St.warnOnListenWarnings_(a,e),(this.listens.get(i)&&this.listens.get(i).get(n))===t&&(this.log_("listen response",h),l!=="ok"&&this.removeListen_(i,n),t.onComplete&&t.onComplete(l,a))})}static warnOnListenWarnings_(t,e){if(t&&typeof t=="object"&&_t(t,"w")){const i=Re(t,"w");if(Array.isArray(i)&&~i.indexOf("no_index")){const n='".indexOn": "'+e._queryParams.getIndex().toString()+'"',r=e._path.toString();q(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${n} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(t){this.authToken_=t,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(t)}reduceReconnectDelayIfAdminCredential_(t){(t&&t.length===40||ad(t))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Ph)}refreshAppCheckToken(t){this.appCheckToken_=t,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const t=this.authToken_,e=hd(t)?"auth":"gauth",i={cred:t};this.authOverride_===null?i.noauth=!0:typeof this.authOverride_=="object"&&(i.authvar=this.authOverride_),this.sendRequest(e,i,n=>{const r=n.s,o=n.d||"error";this.authToken_===t&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},t=>{const e=t.s,i=t.d||"error";e==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(e,i)})}unlisten(t,e){const i=t._path.toString(),n=t._queryIdentifier;this.log_("Unlisten called for "+i+" "+n),v(t._queryParams.isDefault()||!t._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(i,n)&&this.connected_&&this.sendUnlisten_(i,n,t._queryObject,e)}sendUnlisten_(t,e,i,n){this.log_("Unlisten on "+t+" for "+e);const r={p:t},o="n";n&&(r.q=i,r.t=n),this.sendRequest(o,r)}onDisconnectPut(t,e,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",t,e,i):this.onDisconnectRequestQueue_.push({pathString:t,action:"o",data:e,onComplete:i})}onDisconnectMerge(t,e,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",t,e,i):this.onDisconnectRequestQueue_.push({pathString:t,action:"om",data:e,onComplete:i})}onDisconnectCancel(t,e){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",t,null,e):this.onDisconnectRequestQueue_.push({pathString:t,action:"oc",data:null,onComplete:e})}sendOnDisconnect_(t,e,i,n){const r={p:e,d:i};this.log_("onDisconnect "+t,r),this.sendRequest(t,r,o=>{n&&setTimeout(()=>{n(o.s,o.d)},Math.floor(0))})}put(t,e,i,n){this.putInternal("p",t,e,i,n)}merge(t,e,i,n){this.putInternal("m",t,e,i,n)}putInternal(t,e,i,n,r){this.initConnection_();const o={p:e,d:i};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:t,request:o,onComplete:n}),this.outstandingPutCount_++;const h=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(h):this.log_("Buffering put: "+e)}sendPut_(t){const e=this.outstandingPuts_[t].action,i=this.outstandingPuts_[t].request,n=this.outstandingPuts_[t].onComplete;this.outstandingPuts_[t].queued=this.connected_,this.sendRequest(e,i,r=>{this.log_(e+" response",r),delete this.outstandingPuts_[t],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),n&&n(r.s,r.d)})}reportStats(t){if(this.connected_){const e={c:t};this.log_("reportStats",e),this.sendRequest("s",e,i=>{if(i.s!=="ok"){const r=i.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(t){if("r"in t){this.log_("from server: "+z(t));const e=t.r,i=this.requestCBHash_[e];i&&(delete this.requestCBHash_[e],i(t.b))}else{if("error"in t)throw"A server-side error has occurred: "+t.error;"a"in t&&this.onDataPush_(t.a,t.b)}}onDataPush_(t,e){this.log_("handleServerMessage",t,e),t==="d"?this.onDataUpdate_(e.p,e.d,!1,e.t):t==="m"?this.onDataUpdate_(e.p,e.d,!0,e.t):t==="c"?this.onListenRevoked_(e.p,e.q):t==="ac"?this.onAuthRevoked_(e.s,e.d):t==="apc"?this.onAppCheckRevoked_(e.s,e.d):t==="sd"?this.onSecurityDebugPacket_(e):nr("Unrecognized action received from server: "+z(t)+`
Are you using the latest client?`)}onReady_(t,e){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(t),this.lastSessionId=e,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(t){v(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(t))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(t){t&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=ti,this.realtime_||this.scheduleConnect_(0)),this.visible_=t}onOnline_(t){t?(this.log_("Browser went online."),this.reconnectDelay_=ti,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>Vg&&(this.reconnectDelay_=ti),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const t=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let e=Math.max(0,this.reconnectDelay_-t);e=Math.random()*e,this.log_("Trying to reconnect in "+e+"ms"),this.scheduleConnect_(e),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*Ug)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const t=this.onDataMessage_.bind(this),e=this.onReady_.bind(this),i=this.onRealtimeDisconnect_.bind(this),n=this.id+":"+St.nextConnectionId_++,r=this.lastSessionId;let o=!1,h=null;const a=function(){h?h.close():(o=!0,i())},l=function(u){v(h,"sendRequest call when we're not connected not allowed."),h.sendRequest(u)};this.realtime_={close:a,sendRequest:l};const c=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[u,d]=await Promise.all([this.authTokenProvider_.getToken(c),this.appCheckTokenProvider_.getToken(c)]);o?K("getToken() completed but was canceled"):(K("getToken() completed. Creating connection."),this.authToken_=u&&u.accessToken,this.appCheckToken_=d&&d.token,h=new kg(n,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,t,e,i,f=>{q(f+" ("+this.repoInfo_.toString()+")"),this.interrupt(Wg)},r))}catch(u){this.log_("Failed to get token: "+u),o||(this.repoInfo_.nodeAdmin&&q(u),a())}}}interrupt(t){K("Interrupting connection for reason: "+t),this.interruptReasons_[t]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(t){K("Resuming connection for reason: "+t),delete this.interruptReasons_[t],jn(this.interruptReasons_)&&(this.reconnectDelay_=ti,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(t){const e=t-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:e})}cancelSentTransactions_(){for(let t=0;t<this.outstandingPuts_.length;t++){const e=this.outstandingPuts_[t];e&&"h"in e.request&&e.queued&&(e.onComplete&&e.onComplete("disconnect"),delete this.outstandingPuts_[t],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(t,e){let i;e?i=e.map(r=>Wr(r)).join("$"):i="default";const n=this.removeListen_(t,i);n&&n.onComplete&&n.onComplete("permission_denied")}removeListen_(t,e){const i=new P(t).toString();let n;if(this.listens.has(i)){const r=this.listens.get(i);n=r.get(e),r.delete(e),r.size===0&&this.listens.delete(i)}else n=void 0;return n}onAuthRevoked_(t,e){K("Auth token revoked: "+t+"/"+e),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(t==="invalid_token"||t==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=kh&&(this.reconnectDelay_=Ph,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(t,e){K("App check token revoked: "+t+"/"+e),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(t==="invalid_token"||t==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=kh&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(t){this.securityDebugCallback_?this.securityDebugCallback_(t):"msg"in t&&console.log("FIREBASE: "+t.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const t of this.listens.values())for(const e of t.values())this.sendListen_(e);for(let t=0;t<this.outstandingPuts_.length;t++)this.outstandingPuts_[t]&&this.sendPut_(t);for(;this.onDisconnectRequestQueue_.length;){const t=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(t.action,t.pathString,t.data,t.onComplete)}for(let t=0;t<this.outstandingGets_.length;t++)this.outstandingGets_[t]&&this.sendGet_(t)}sendConnectStats_(){const t={};let e="js";t["sdk."+e+"."+Gl.replace(/\./g,"-")]=1,Mr()?t["framework.cordova"]=1:il()&&(t["framework.reactnative"]=1),this.reportStats(t)}shouldReconnect_(){const t=Ts.getInstance().currentlyOnline();return jn(this.interruptReasons_)&&t}}St.nextPersistentConnectionId_=0;St.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class I{constructor(t,e){this.name=t,this.node=e}static Wrap(t,e){return new I(t,e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qs{getCompare(){return this.compare.bind(this)}indexedValueChanged(t,e){const i=new I(ke,t),n=new I(ke,e);return this.compare(i,n)!==0}minPost(){return I.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let qi;class _c extends Qs{static get __EMPTY_NODE(){return qi}static set __EMPTY_NODE(t){qi=t}compare(t,e){return ue(t.name,e.name)}isDefinedOn(t){throw Ve("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(t,e){return!1}minPost(){return I.MIN}maxPost(){return new I(ie,qi)}makePost(t,e){return v(typeof t=="string","KeyIndex indexValue must always be a string."),new I(t,qi)}toString(){return".key"}}const Ee=new _c;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qi{constructor(t,e,i,n,r=null){this.isReverse_=n,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!t.isEmpty();)if(t=t,o=e?i(t.key,e):1,n&&(o*=-1),o<0)this.isReverse_?t=t.left:t=t.right;else if(o===0){this.nodeStack_.push(t);break}else this.nodeStack_.push(t),this.isReverse_?t=t.right:t=t.left}getNext(){if(this.nodeStack_.length===0)return null;let t=this.nodeStack_.pop(),e;if(this.resultGenerator_?e=this.resultGenerator_(t.key,t.value):e={key:t.key,value:t.value},this.isReverse_)for(t=t.left;!t.isEmpty();)this.nodeStack_.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack_.push(t),t=t.left;return e}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const t=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(t.key,t.value):{key:t.key,value:t.value}}}class V{constructor(t,e,i,n,r){this.key=t,this.value=e,this.color=i??V.RED,this.left=n??J.EMPTY_NODE,this.right=r??J.EMPTY_NODE}copy(t,e,i,n,r){return new V(t??this.key,e??this.value,i??this.color,n??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||!!t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,i){let n=this;const r=i(t,n.key);return r<0?n=n.copy(null,null,null,n.left.insert(t,e,i),null):r===0?n=n.copy(null,e,null,null,null):n=n.copy(null,null,null,null,n.right.insert(t,e,i)),n.fixUp_()}removeMin_(){if(this.left.isEmpty())return J.EMPTY_NODE;let t=this;return!t.left.isRed_()&&!t.left.left.isRed_()&&(t=t.moveRedLeft_()),t=t.copy(null,null,null,t.left.removeMin_(),null),t.fixUp_()}remove(t,e){let i,n;if(i=this,e(t,i.key)<0)!i.left.isEmpty()&&!i.left.isRed_()&&!i.left.left.isRed_()&&(i=i.moveRedLeft_()),i=i.copy(null,null,null,i.left.remove(t,e),null);else{if(i.left.isRed_()&&(i=i.rotateRight_()),!i.right.isEmpty()&&!i.right.isRed_()&&!i.right.left.isRed_()&&(i=i.moveRedRight_()),e(t,i.key)===0){if(i.right.isEmpty())return J.EMPTY_NODE;n=i.right.min_(),i=i.copy(n.key,n.value,null,null,i.right.removeMin_())}i=i.copy(null,null,null,null,i.right.remove(t,e))}return i.fixUp_()}isRed_(){return this.color}fixUp_(){let t=this;return t.right.isRed_()&&!t.left.isRed_()&&(t=t.rotateLeft_()),t.left.isRed_()&&t.left.left.isRed_()&&(t=t.rotateRight_()),t.left.isRed_()&&t.right.isRed_()&&(t=t.colorFlip_()),t}moveRedLeft_(){let t=this.colorFlip_();return t.right.left.isRed_()&&(t=t.copy(null,null,null,null,t.right.rotateRight_()),t=t.rotateLeft_(),t=t.colorFlip_()),t}moveRedRight_(){let t=this.colorFlip_();return t.left.left.isRed_()&&(t=t.rotateRight_(),t=t.colorFlip_()),t}rotateLeft_(){const t=this.copy(null,null,V.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight_(){const t=this.copy(null,null,V.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip_(){const t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth_(){const t=this.check_();return Math.pow(2,t)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const t=this.left.check_();if(t!==this.right.check_())throw new Error("Black depths differ");return t+(this.isRed_()?0:1)}}V.RED=!0;V.BLACK=!1;class zg{copy(t,e,i,n,r){return this}insert(t,e,i){return new V(t,e,null)}remove(t,e){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class J{constructor(t,e=J.EMPTY_NODE){this.comparator_=t,this.root_=e}insert(t,e){return new J(this.comparator_,this.root_.insert(t,e,this.comparator_).copy(null,null,V.BLACK,null,null))}remove(t){return new J(this.comparator_,this.root_.remove(t,this.comparator_).copy(null,null,V.BLACK,null,null))}get(t){let e,i=this.root_;for(;!i.isEmpty();){if(e=this.comparator_(t,i.key),e===0)return i.value;e<0?i=i.left:e>0&&(i=i.right)}return null}getPredecessorKey(t){let e,i=this.root_,n=null;for(;!i.isEmpty();)if(e=this.comparator_(t,i.key),e===0){if(i.left.isEmpty())return n?n.key:null;for(i=i.left;!i.right.isEmpty();)i=i.right;return i.key}else e<0?i=i.left:e>0&&(n=i,i=i.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(t){return this.root_.inorderTraversal(t)}reverseTraversal(t){return this.root_.reverseTraversal(t)}getIterator(t){return new Qi(this.root_,null,this.comparator_,!1,t)}getIteratorFrom(t,e){return new Qi(this.root_,t,this.comparator_,!1,e)}getReverseIteratorFrom(t,e){return new Qi(this.root_,t,this.comparator_,!0,e)}getReverseIterator(t){return new Qi(this.root_,null,this.comparator_,!0,t)}}J.EMPTY_NODE=new zg;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hg(s,t){return ue(s.name,t.name)}function Qr(s,t){return ue(s,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let or;function $g(s){or=s}const vc=function(s){return typeof s=="number"?"number:"+Yl(s):"string:"+s},yc=function(s){if(s.isLeafNode()){const t=s.val();v(typeof t=="string"||typeof t=="number"||typeof t=="object"&&_t(t,".sv"),"Priority must be a string or number.")}else v(s===or||s.isEmpty(),"priority of unexpected type.");v(s===or||s.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let xh;class U{static set __childrenNodeConstructor(t){xh=t}static get __childrenNodeConstructor(){return xh}constructor(t,e=U.__childrenNodeConstructor.EMPTY_NODE){this.value_=t,this.priorityNode_=e,this.lazyHash_=null,v(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),yc(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(t){return new U(this.value_,t)}getImmediateChild(t){return t===".priority"?this.priorityNode_:U.__childrenNodeConstructor.EMPTY_NODE}getChild(t){return M(t)?this:T(t)===".priority"?this.priorityNode_:U.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(t,e){return null}updateImmediateChild(t,e){return t===".priority"?this.updatePriority(e):e.isEmpty()&&t!==".priority"?this:U.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(t,e).updatePriority(this.priorityNode_)}updateChild(t,e){const i=T(t);return i===null?e:e.isEmpty()&&i!==".priority"?this:(v(i!==".priority"||Vt(t)===1,".priority must be the last token in a path"),this.updateImmediateChild(i,U.__childrenNodeConstructor.EMPTY_NODE.updateChild(x(t),e)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(t,e){return!1}val(t){return t&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let t="";this.priorityNode_.isEmpty()||(t+="priority:"+vc(this.priorityNode_.val())+":");const e=typeof this.value_;t+=e+":",e==="number"?t+=Yl(this.value_):t+=this.value_,this.lazyHash_=Ql(t)}return this.lazyHash_}getValue(){return this.value_}compareTo(t){return t===U.__childrenNodeConstructor.EMPTY_NODE?1:t instanceof U.__childrenNodeConstructor?-1:(v(t.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(t))}compareToLeafNode_(t){const e=typeof t.value_,i=typeof this.value_,n=U.VALUE_TYPE_ORDER.indexOf(e),r=U.VALUE_TYPE_ORDER.indexOf(i);return v(n>=0,"Unknown leaf type: "+e),v(r>=0,"Unknown leaf type: "+i),n===r?i==="object"?0:this.value_<t.value_?-1:this.value_===t.value_?0:1:r-n}withIndex(){return this}isIndexed(){return!0}equals(t){if(t===this)return!0;if(t.isLeafNode()){const e=t;return this.value_===e.value_&&this.priorityNode_.equals(e.priorityNode_)}else return!1}}U.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let wc,bc;function Kg(s){wc=s}function Gg(s){bc=s}class qg extends Qs{compare(t,e){const i=t.node.getPriority(),n=e.node.getPriority(),r=i.compareTo(n);return r===0?ue(t.name,e.name):r}isDefinedOn(t){return!t.getPriority().isEmpty()}indexedValueChanged(t,e){return!t.getPriority().equals(e.getPriority())}minPost(){return I.MIN}maxPost(){return new I(ie,new U("[PRIORITY-POST]",bc))}makePost(t,e){const i=wc(t);return new I(e,new U("[PRIORITY-POST]",i))}toString(){return".priority"}}const L=new qg;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qg=Math.log(2);class jg{constructor(t){const e=r=>parseInt(Math.log(r)/Qg,10),i=r=>parseInt(Array(r+1).join("1"),2);this.count=e(t+1),this.current_=this.count-1;const n=i(this.count);this.bits_=t+1&n}nextBitIsOne(){const t=!(this.bits_&1<<this.current_);return this.current_--,t}}const Is=function(s,t,e,i){s.sort(t);const n=function(a,l){const c=l-a;let u,d;if(c===0)return null;if(c===1)return u=s[a],d=e?e(u):u,new V(d,u.node,V.BLACK,null,null);{const f=parseInt(c/2,10)+a,p=n(a,f),m=n(f+1,l);return u=s[f],d=e?e(u):u,new V(d,u.node,V.BLACK,p,m)}},r=function(a){let l=null,c=null,u=s.length;const d=function(p,m){const y=u-p,g=u;u-=p;const w=n(y+1,g),E=s[y],S=e?e(E):E;f(new V(S,E.node,m,null,w))},f=function(p){l?(l.left=p,l=p):(c=p,l=p)};for(let p=0;p<a.count;++p){const m=a.nextBitIsOne(),y=Math.pow(2,a.count-(p+1));m?d(y,V.BLACK):(d(y,V.BLACK),d(y,V.RED))}return c},o=new jg(s.length),h=r(o);return new J(i||t,h)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Rn;const fe={};class bt{static get Default(){return v(fe&&L,"ChildrenNode.ts has not been loaded"),Rn=Rn||new bt({".priority":fe},{".priority":L}),Rn}constructor(t,e){this.indexes_=t,this.indexSet_=e}get(t){const e=Re(this.indexes_,t);if(!e)throw new Error("No index defined for "+t);return e instanceof J?e:null}hasIndex(t){return _t(this.indexSet_,t.toString())}addIndex(t,e){v(t!==Ee,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const i=[];let n=!1;const r=e.getIterator(I.Wrap);let o=r.getNext();for(;o;)n=n||t.isDefinedOn(o.node),i.push(o),o=r.getNext();let h;n?h=Is(i,t.getCompare()):h=fe;const a=t.toString(),l={...this.indexSet_};l[a]=t;const c={...this.indexes_};return c[a]=h,new bt(c,l)}addToIndexes(t,e){const i=gs(this.indexes_,(n,r)=>{const o=Re(this.indexSet_,r);if(v(o,"Missing index implementation for "+r),n===fe)if(o.isDefinedOn(t.node)){const h=[],a=e.getIterator(I.Wrap);let l=a.getNext();for(;l;)l.name!==t.name&&h.push(l),l=a.getNext();return h.push(t),Is(h,o.getCompare())}else return fe;else{const h=e.get(t.name);let a=n;return h&&(a=a.remove(new I(t.name,h))),a.insert(t,t.node)}});return new bt(i,this.indexSet_)}removeFromIndexes(t,e){const i=gs(this.indexes_,n=>{if(n===fe)return n;{const r=e.get(t.name);return r?n.remove(new I(t.name,r)):n}});return new bt(i,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ei;class C{static get EMPTY_NODE(){return ei||(ei=new C(new J(Qr),null,bt.Default))}constructor(t,e,i){this.children_=t,this.priorityNode_=e,this.indexMap_=i,this.lazyHash_=null,this.priorityNode_&&yc(this.priorityNode_),this.children_.isEmpty()&&v(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||ei}updatePriority(t){return this.children_.isEmpty()?this:new C(this.children_,t,this.indexMap_)}getImmediateChild(t){if(t===".priority")return this.getPriority();{const e=this.children_.get(t);return e===null?ei:e}}getChild(t){const e=T(t);return e===null?this:this.getImmediateChild(e).getChild(x(t))}hasChild(t){return this.children_.get(t)!==null}updateImmediateChild(t,e){if(v(e,"We should always be passing snapshot nodes"),t===".priority")return this.updatePriority(e);{const i=new I(t,e);let n,r;e.isEmpty()?(n=this.children_.remove(t),r=this.indexMap_.removeFromIndexes(i,this.children_)):(n=this.children_.insert(t,e),r=this.indexMap_.addToIndexes(i,this.children_));const o=n.isEmpty()?ei:this.priorityNode_;return new C(n,o,r)}}updateChild(t,e){const i=T(t);if(i===null)return e;{v(T(t)!==".priority"||Vt(t)===1,".priority must be the last token in a path");const n=this.getImmediateChild(i).updateChild(x(t),e);return this.updateImmediateChild(i,n)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(t){if(this.isEmpty())return null;const e={};let i=0,n=0,r=!0;if(this.forEachChild(L,(o,h)=>{e[o]=h.val(t),i++,r&&C.INTEGER_REGEXP_.test(o)?n=Math.max(n,Number(o)):r=!1}),!t&&r&&n<2*i){const o=[];for(const h in e)o[h]=e[h];return o}else return t&&!this.getPriority().isEmpty()&&(e[".priority"]=this.getPriority().val()),e}hash(){if(this.lazyHash_===null){let t="";this.getPriority().isEmpty()||(t+="priority:"+vc(this.getPriority().val())+":"),this.forEachChild(L,(e,i)=>{const n=i.hash();n!==""&&(t+=":"+e+":"+n)}),this.lazyHash_=t===""?"":Ql(t)}return this.lazyHash_}getPredecessorChildName(t,e,i){const n=this.resolveIndex_(i);if(n){const r=n.getPredecessorKey(new I(t,e));return r?r.name:null}else return this.children_.getPredecessorKey(t)}getFirstChildName(t){const e=this.resolveIndex_(t);if(e){const i=e.minKey();return i&&i.name}else return this.children_.minKey()}getFirstChild(t){const e=this.getFirstChildName(t);return e?new I(e,this.children_.get(e)):null}getLastChildName(t){const e=this.resolveIndex_(t);if(e){const i=e.maxKey();return i&&i.name}else return this.children_.maxKey()}getLastChild(t){const e=this.getLastChildName(t);return e?new I(e,this.children_.get(e)):null}forEachChild(t,e){const i=this.resolveIndex_(t);return i?i.inorderTraversal(n=>e(n.name,n.node)):this.children_.inorderTraversal(e)}getIterator(t){return this.getIteratorFrom(t.minPost(),t)}getIteratorFrom(t,e){const i=this.resolveIndex_(e);if(i)return i.getIteratorFrom(t,n=>n);{const n=this.children_.getIteratorFrom(t.name,I.Wrap);let r=n.peek();for(;r!=null&&e.compare(r,t)<0;)n.getNext(),r=n.peek();return n}}getReverseIterator(t){return this.getReverseIteratorFrom(t.maxPost(),t)}getReverseIteratorFrom(t,e){const i=this.resolveIndex_(e);if(i)return i.getReverseIteratorFrom(t,n=>n);{const n=this.children_.getReverseIteratorFrom(t.name,I.Wrap);let r=n.peek();for(;r!=null&&e.compare(r,t)>0;)n.getNext(),r=n.peek();return n}}compareTo(t){return this.isEmpty()?t.isEmpty()?0:-1:t.isLeafNode()||t.isEmpty()?1:t===Vi?-1:0}withIndex(t){if(t===Ee||this.indexMap_.hasIndex(t))return this;{const e=this.indexMap_.addIndex(t,this.children_);return new C(this.children_,this.priorityNode_,e)}}isIndexed(t){return t===Ee||this.indexMap_.hasIndex(t)}equals(t){if(t===this)return!0;if(t.isLeafNode())return!1;{const e=t;if(this.getPriority().equals(e.getPriority()))if(this.children_.count()===e.children_.count()){const i=this.getIterator(L),n=e.getIterator(L);let r=i.getNext(),o=n.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=i.getNext(),o=n.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(t){return t===Ee?null:this.indexMap_.get(t.toString())}}C.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class Yg extends C{constructor(){super(new J(Qr),C.EMPTY_NODE,bt.Default)}compareTo(t){return t===this?0:1}equals(t){return t===this}getPriority(){return this}getImmediateChild(t){return C.EMPTY_NODE}isEmpty(){return!1}}const Vi=new Yg;Object.defineProperties(I,{MIN:{value:new I(ke,C.EMPTY_NODE)},MAX:{value:new I(ie,Vi)}});_c.__EMPTY_NODE=C.EMPTY_NODE;U.__childrenNodeConstructor=C;$g(Vi);Gg(Vi);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xg=!0;function W(s,t=null){if(s===null)return C.EMPTY_NODE;if(typeof s=="object"&&".priority"in s&&(t=s[".priority"]),v(t===null||typeof t=="string"||typeof t=="number"||typeof t=="object"&&".sv"in t,"Invalid priority type found: "+typeof t),typeof s=="object"&&".value"in s&&s[".value"]!==null&&(s=s[".value"]),typeof s!="object"||".sv"in s){const e=s;return new U(e,W(t))}if(!(s instanceof Array)&&Xg){const e=[];let i=!1;if(G(s,(o,h)=>{if(o.substring(0,1)!=="."){const a=W(h);a.isEmpty()||(i=i||!a.getPriority().isEmpty(),e.push(new I(o,a)))}}),e.length===0)return C.EMPTY_NODE;const r=Is(e,Hg,o=>o.name,Qr);if(i){const o=Is(e,L.getCompare());return new C(r,W(t),new bt({".priority":o},{".priority":L}))}else return new C(r,W(t),bt.Default)}else{let e=C.EMPTY_NODE;return G(s,(i,n)=>{if(_t(s,i)&&i.substring(0,1)!=="."){const r=W(n);(r.isLeafNode()||!r.isEmpty())&&(e=e.updateImmediateChild(i,r))}}),e.updatePriority(W(t))}}Kg(W);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jg extends Qs{constructor(t){super(),this.indexPath_=t,v(!M(t)&&T(t)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(t){return t.getChild(this.indexPath_)}isDefinedOn(t){return!t.getChild(this.indexPath_).isEmpty()}compare(t,e){const i=this.extractChild(t.node),n=this.extractChild(e.node),r=i.compareTo(n);return r===0?ue(t.name,e.name):r}makePost(t,e){const i=W(t),n=C.EMPTY_NODE.updateChild(this.indexPath_,i);return new I(e,n)}maxPost(){const t=C.EMPTY_NODE.updateChild(this.indexPath_,Vi);return new I(ie,t)}toString(){return Ii(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zg extends Qs{compare(t,e){const i=t.node.compareTo(e.node);return i===0?ue(t.name,e.name):i}isDefinedOn(t){return!0}indexedValueChanged(t,e){return!t.equals(e)}minPost(){return I.MIN}maxPost(){return I.MAX}makePost(t,e){const i=W(t);return new I(e,i)}toString(){return".value"}}const t_=new Zg;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cc(s){return{type:"value",snapshotNode:s}}function xe(s,t){return{type:"child_added",snapshotNode:t,childName:s}}function Mi(s,t){return{type:"child_removed",snapshotNode:t,childName:s}}function Ri(s,t,e){return{type:"child_changed",snapshotNode:t,childName:s,oldSnap:e}}function e_(s,t){return{type:"child_moved",snapshotNode:t,childName:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jr{constructor(t){this.index_=t}updateChild(t,e,i,n,r,o){v(t.isIndexed(this.index_),"A node must be indexed if only a child is updated");const h=t.getImmediateChild(e);return h.getChild(n).equals(i.getChild(n))&&h.isEmpty()===i.isEmpty()||(o!=null&&(i.isEmpty()?t.hasChild(e)?o.trackChildChange(Mi(e,h)):v(t.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):h.isEmpty()?o.trackChildChange(xe(e,i)):o.trackChildChange(Ri(e,i,h))),t.isLeafNode()&&i.isEmpty())?t:t.updateImmediateChild(e,i).withIndex(this.index_)}updateFullNode(t,e,i){return i!=null&&(t.isLeafNode()||t.forEachChild(L,(n,r)=>{e.hasChild(n)||i.trackChildChange(Mi(n,r))}),e.isLeafNode()||e.forEachChild(L,(n,r)=>{if(t.hasChild(n)){const o=t.getImmediateChild(n);o.equals(r)||i.trackChildChange(Ri(n,r,o))}else i.trackChildChange(xe(n,r))})),e.withIndex(this.index_)}updatePriority(t,e){return t.isEmpty()?C.EMPTY_NODE:t.updatePriority(e)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ai{constructor(t){this.indexedFilter_=new jr(t.getIndex()),this.index_=t.getIndex(),this.startPost_=Ai.getStartPost_(t),this.endPost_=Ai.getEndPost_(t),this.startIsInclusive_=!t.startAfterSet_,this.endIsInclusive_=!t.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(t){const e=this.startIsInclusive_?this.index_.compare(this.getStartPost(),t)<=0:this.index_.compare(this.getStartPost(),t)<0,i=this.endIsInclusive_?this.index_.compare(t,this.getEndPost())<=0:this.index_.compare(t,this.getEndPost())<0;return e&&i}updateChild(t,e,i,n,r,o){return this.matches(new I(e,i))||(i=C.EMPTY_NODE),this.indexedFilter_.updateChild(t,e,i,n,r,o)}updateFullNode(t,e,i){e.isLeafNode()&&(e=C.EMPTY_NODE);let n=e.withIndex(this.index_);n=n.updatePriority(C.EMPTY_NODE);const r=this;return e.forEachChild(L,(o,h)=>{r.matches(new I(o,h))||(n=n.updateImmediateChild(o,C.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(t,n,i)}updatePriority(t,e){return t}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(t){if(t.hasStart()){const e=t.getIndexStartName();return t.getIndex().makePost(t.getIndexStartValue(),e)}else return t.getIndex().minPost()}static getEndPost_(t){if(t.hasEnd()){const e=t.getIndexEndName();return t.getIndex().makePost(t.getIndexEndValue(),e)}else return t.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i_{constructor(t){this.withinDirectionalStart=e=>this.reverse_?this.withinEndPost(e):this.withinStartPost(e),this.withinDirectionalEnd=e=>this.reverse_?this.withinStartPost(e):this.withinEndPost(e),this.withinStartPost=e=>{const i=this.index_.compare(this.rangedFilter_.getStartPost(),e);return this.startIsInclusive_?i<=0:i<0},this.withinEndPost=e=>{const i=this.index_.compare(e,this.rangedFilter_.getEndPost());return this.endIsInclusive_?i<=0:i<0},this.rangedFilter_=new Ai(t),this.index_=t.getIndex(),this.limit_=t.getLimit(),this.reverse_=!t.isViewFromLeft(),this.startIsInclusive_=!t.startAfterSet_,this.endIsInclusive_=!t.endBeforeSet_}updateChild(t,e,i,n,r,o){return this.rangedFilter_.matches(new I(e,i))||(i=C.EMPTY_NODE),t.getImmediateChild(e).equals(i)?t:t.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(t,e,i,n,r,o):this.fullLimitUpdateChild_(t,e,i,r,o)}updateFullNode(t,e,i){let n;if(e.isLeafNode()||e.isEmpty())n=C.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<e.numChildren()&&e.isIndexed(this.index_)){n=C.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=e.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=e.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const h=r.getNext();if(this.withinDirectionalStart(h))if(this.withinDirectionalEnd(h))n=n.updateImmediateChild(h.name,h.node),o++;else break;else continue}}else{n=e.withIndex(this.index_),n=n.updatePriority(C.EMPTY_NODE);let r;this.reverse_?r=n.getReverseIterator(this.index_):r=n.getIterator(this.index_);let o=0;for(;r.hasNext();){const h=r.getNext();o<this.limit_&&this.withinDirectionalStart(h)&&this.withinDirectionalEnd(h)?o++:n=n.updateImmediateChild(h.name,C.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(t,n,i)}updatePriority(t,e){return t}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(t,e,i,n,r){let o;if(this.reverse_){const u=this.index_.getCompare();o=(d,f)=>u(f,d)}else o=this.index_.getCompare();const h=t;v(h.numChildren()===this.limit_,"");const a=new I(e,i),l=this.reverse_?h.getFirstChild(this.index_):h.getLastChild(this.index_),c=this.rangedFilter_.matches(a);if(h.hasChild(e)){const u=h.getImmediateChild(e);let d=n.getChildAfterChild(this.index_,l,this.reverse_);for(;d!=null&&(d.name===e||h.hasChild(d.name));)d=n.getChildAfterChild(this.index_,d,this.reverse_);const f=d==null?1:o(d,a);if(c&&!i.isEmpty()&&f>=0)return r!=null&&r.trackChildChange(Ri(e,i,u)),h.updateImmediateChild(e,i);{r!=null&&r.trackChildChange(Mi(e,u));const m=h.updateImmediateChild(e,C.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r!=null&&r.trackChildChange(xe(d.name,d.node)),m.updateImmediateChild(d.name,d.node)):m}}else return i.isEmpty()?t:c&&o(l,a)>=0?(r!=null&&(r.trackChildChange(Mi(l.name,l.node)),r.trackChildChange(xe(e,i))),h.updateImmediateChild(e,i).updateImmediateChild(l.name,C.EMPTY_NODE)):t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yr{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=L}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return v(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return v(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:ke}hasEnd(){return this.endSet_}getIndexEndValue(){return v(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return v(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:ie}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return v(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===L}copy(){const t=new Yr;return t.limitSet_=this.limitSet_,t.limit_=this.limit_,t.startSet_=this.startSet_,t.startAfterSet_=this.startAfterSet_,t.indexStartValue_=this.indexStartValue_,t.startNameSet_=this.startNameSet_,t.indexStartName_=this.indexStartName_,t.endSet_=this.endSet_,t.endBeforeSet_=this.endBeforeSet_,t.indexEndValue_=this.indexEndValue_,t.endNameSet_=this.endNameSet_,t.indexEndName_=this.indexEndName_,t.index_=this.index_,t.viewFrom_=this.viewFrom_,t}}function s_(s){return s.loadsAllData()?new jr(s.getIndex()):s.hasLimit()?new i_(s):new Ai(s)}function Oh(s){const t={};if(s.isDefault())return t;let e;if(s.index_===L?e="$priority":s.index_===t_?e="$value":s.index_===Ee?e="$key":(v(s.index_ instanceof Jg,"Unrecognized index type!"),e=s.index_.toString()),t.orderBy=z(e),s.startSet_){const i=s.startAfterSet_?"startAfter":"startAt";t[i]=z(s.indexStartValue_),s.startNameSet_&&(t[i]+=","+z(s.indexStartName_))}if(s.endSet_){const i=s.endBeforeSet_?"endBefore":"endAt";t[i]=z(s.indexEndValue_),s.endNameSet_&&(t[i]+=","+z(s.indexEndName_))}return s.limitSet_&&(s.isViewFromLeft()?t.limitToFirst=s.limit_:t.limitToLast=s.limit_),t}function Lh(s){const t={};if(s.startSet_&&(t.sp=s.indexStartValue_,s.startNameSet_&&(t.sn=s.indexStartName_),t.sin=!s.startAfterSet_),s.endSet_&&(t.ep=s.indexEndValue_,s.endNameSet_&&(t.en=s.indexEndName_),t.ein=!s.endBeforeSet_),s.limitSet_){t.l=s.limit_;let e=s.viewFrom_;e===""&&(s.isViewFromLeft()?e="l":e="r"),t.vf=e}return s.index_!==L&&(t.i=s.index_.toString()),t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ms extends fc{reportStats(t){throw new Error("Method not implemented.")}static getListenId_(t,e){return e!==void 0?"tag$"+e:(v(t._queryParams.isDefault(),"should have a tag if it's not a default query."),t._path.toString())}constructor(t,e,i,n){super(),this.repoInfo_=t,this.onDataUpdate_=e,this.authTokenProvider_=i,this.appCheckTokenProvider_=n,this.log_=Ui("p:rest:"),this.listens_={}}listen(t,e,i,n){const r=t._path.toString();this.log_("Listen called for "+r+" "+t._queryIdentifier);const o=Ms.getListenId_(t,i),h={};this.listens_[o]=h;const a=Oh(t._queryParams);this.restRequest_(r+".json",a,(l,c)=>{let u=c;if(l===404&&(u=null,l=null),l===null&&this.onDataUpdate_(r,u,!1,i),Re(this.listens_,o)===h){let d;l?l===401?d="permission_denied":d="rest_error:"+l:d="ok",n(d,null)}})}unlisten(t,e){const i=Ms.getListenId_(t,e);delete this.listens_[i]}get(t){const e=Oh(t._queryParams),i=t._path.toString(),n=new We;return this.restRequest_(i+".json",e,(r,o)=>{let h=o;r===404&&(h=null,r=null),r===null?(this.onDataUpdate_(i,h,!1,null),n.resolve(h)):n.reject(new Error(h))}),n.promise}refreshAuthToken(t){}restRequest_(t,e={},i){return e.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([n,r])=>{n&&n.accessToken&&(e.auth=n.accessToken),r&&r.token&&(e.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+t+"?ns="+this.repoInfo_.namespace+ze(e);this.log_("Sending REST request for "+o);const h=new XMLHttpRequest;h.onreadystatechange=()=>{if(i&&h.readyState===4){this.log_("REST Response for "+o+" received. status:",h.status,"response:",h.responseText);let a=null;if(h.status>=200&&h.status<300){try{a=wi(h.responseText)}catch{q("Failed to parse JSON response for "+o+": "+h.responseText)}i(null,a)}else h.status!==401&&h.status!==404&&q("Got unsuccessful REST response for "+o+" Status: "+h.status),i(h.status);i=null}},h.open("GET",o,!0),h.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n_{constructor(){this.rootNode_=C.EMPTY_NODE}getNode(t){return this.rootNode_.getChild(t)}updateSnapshot(t,e){this.rootNode_=this.rootNode_.updateChild(t,e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rs(){return{value:null,children:new Map}}function Ec(s,t,e){if(M(t))s.value=e,s.children.clear();else if(s.value!==null)s.value=s.value.updateChild(t,e);else{const i=T(t);s.children.has(i)||s.children.set(i,Rs());const n=s.children.get(i);t=x(t),Ec(n,t,e)}}function hr(s,t,e){s.value!==null?e(t,s.value):r_(s,(i,n)=>{const r=new P(t.toString()+"/"+i);hr(n,r,e)})}function r_(s,t){s.children.forEach((e,i)=>{t(i,e)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o_{constructor(t){this.collection_=t,this.last_=null}get(){const t=this.collection_.get(),e={...t};return this.last_&&G(this.last_,(i,n)=>{e[i]=e[i]-n}),this.last_=t,e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dh=10*1e3,h_=30*1e3,a_=300*1e3;class l_{constructor(t,e){this.server_=e,this.statsToReport_={},this.statsListener_=new o_(t);const i=Dh+(h_-Dh)*Math.random();ui(this.reportStats_.bind(this),Math.floor(i))}reportStats_(){const t=this.statsListener_.get(),e={};let i=!1;G(t,(n,r)=>{r>0&&_t(this.statsToReport_,n)&&(e[n]=r,i=!0)}),i&&this.server_.reportStats(e),ui(this.reportStats_.bind(this),Math.floor(Math.random()*2*a_))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ht;(function(s){s[s.OVERWRITE=0]="OVERWRITE",s[s.MERGE=1]="MERGE",s[s.ACK_USER_WRITE=2]="ACK_USER_WRITE",s[s.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(ht||(ht={}));function Xr(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Jr(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Zr(s){return{fromUser:!1,fromServer:!0,queryId:s,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class As{constructor(t,e,i){this.path=t,this.affectedTree=e,this.revert=i,this.type=ht.ACK_USER_WRITE,this.source=Xr()}operationForChild(t){if(M(this.path)){if(this.affectedTree.value!=null)return v(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const e=this.affectedTree.subtree(new P(t));return new As(R(),e,this.revert)}}else return v(T(this.path)===t,"operationForChild called for unrelated child."),new As(x(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ni{constructor(t,e){this.source=t,this.path=e,this.type=ht.LISTEN_COMPLETE}operationForChild(t){return M(this.path)?new Ni(this.source,R()):new Ni(this.source,x(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class se{constructor(t,e,i){this.source=t,this.path=e,this.snap=i,this.type=ht.OVERWRITE}operationForChild(t){return M(this.path)?new se(this.source,R(),this.snap.getImmediateChild(t)):new se(this.source,x(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oe{constructor(t,e,i){this.source=t,this.path=e,this.children=i,this.type=ht.MERGE}operationForChild(t){if(M(this.path)){const e=this.children.subtree(new P(t));return e.isEmpty()?null:e.value?new se(this.source,R(),e.value):new Oe(this.source,R(),e)}else return v(T(this.path)===t,"Can't get a merge for a child not on the path of the operation"),new Oe(this.source,x(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ne{constructor(t,e,i){this.node_=t,this.fullyInitialized_=e,this.filtered_=i}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(t){if(M(t))return this.isFullyInitialized()&&!this.filtered_;const e=T(t);return this.isCompleteForChild(e)}isCompleteForChild(t){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(t)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c_{constructor(t){this.query_=t,this.index_=this.query_._queryParams.getIndex()}}function u_(s,t,e,i){const n=[],r=[];return t.forEach(o=>{o.type==="child_changed"&&s.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(e_(o.childName,o.snapshotNode))}),ii(s,n,"child_removed",t,i,e),ii(s,n,"child_added",t,i,e),ii(s,n,"child_moved",r,i,e),ii(s,n,"child_changed",t,i,e),ii(s,n,"value",t,i,e),n}function ii(s,t,e,i,n,r){const o=i.filter(h=>h.type===e);o.sort((h,a)=>f_(s,h,a)),o.forEach(h=>{const a=d_(s,h,r);n.forEach(l=>{l.respondsTo(h.type)&&t.push(l.createEvent(a,s.query_))})})}function d_(s,t,e){return t.type==="value"||t.type==="child_removed"||(t.prevName=e.getPredecessorChildName(t.childName,t.snapshotNode,s.index_)),t}function f_(s,t,e){if(t.childName==null||e.childName==null)throw Ve("Should only compare child_ events.");const i=new I(t.childName,t.snapshotNode),n=new I(e.childName,e.snapshotNode);return s.index_.compare(i,n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function js(s,t){return{eventCache:s,serverCache:t}}function di(s,t,e,i){return js(new ne(t,e,i),s.serverCache)}function Sc(s,t,e,i){return js(s.eventCache,new ne(t,e,i))}function ar(s){return s.eventCache.isFullyInitialized()?s.eventCache.getNode():null}function re(s){return s.serverCache.isFullyInitialized()?s.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let An;const p_=()=>(An||(An=new J(Zm)),An);class k{static fromObject(t){let e=new k(null);return G(t,(i,n)=>{e=e.set(new P(i),n)}),e}constructor(t,e=p_()){this.value=t,this.children=e}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(t,e){if(this.value!=null&&e(this.value))return{path:R(),value:this.value};if(M(t))return null;{const i=T(t),n=this.children.get(i);if(n!==null){const r=n.findRootMostMatchingPathAndValue(x(t),e);return r!=null?{path:O(new P(i),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(t){return this.findRootMostMatchingPathAndValue(t,()=>!0)}subtree(t){if(M(t))return this;{const e=T(t),i=this.children.get(e);return i!==null?i.subtree(x(t)):new k(null)}}set(t,e){if(M(t))return new k(e,this.children);{const i=T(t),r=(this.children.get(i)||new k(null)).set(x(t),e),o=this.children.insert(i,r);return new k(this.value,o)}}remove(t){if(M(t))return this.children.isEmpty()?new k(null):new k(null,this.children);{const e=T(t),i=this.children.get(e);if(i){const n=i.remove(x(t));let r;return n.isEmpty()?r=this.children.remove(e):r=this.children.insert(e,n),this.value===null&&r.isEmpty()?new k(null):new k(this.value,r)}else return this}}get(t){if(M(t))return this.value;{const e=T(t),i=this.children.get(e);return i?i.get(x(t)):null}}setTree(t,e){if(M(t))return e;{const i=T(t),r=(this.children.get(i)||new k(null)).setTree(x(t),e);let o;return r.isEmpty()?o=this.children.remove(i):o=this.children.insert(i,r),new k(this.value,o)}}fold(t){return this.fold_(R(),t)}fold_(t,e){const i={};return this.children.inorderTraversal((n,r)=>{i[n]=r.fold_(O(t,n),e)}),e(t,this.value,i)}findOnPath(t,e){return this.findOnPath_(t,R(),e)}findOnPath_(t,e,i){const n=this.value?i(e,this.value):!1;if(n)return n;if(M(t))return null;{const r=T(t),o=this.children.get(r);return o?o.findOnPath_(x(t),O(e,r),i):null}}foreachOnPath(t,e){return this.foreachOnPath_(t,R(),e)}foreachOnPath_(t,e,i){if(M(t))return this;{this.value&&i(e,this.value);const n=T(t),r=this.children.get(n);return r?r.foreachOnPath_(x(t),O(e,n),i):new k(null)}}foreach(t){this.foreach_(R(),t)}foreach_(t,e){this.children.inorderTraversal((i,n)=>{n.foreach_(O(t,i),e)}),this.value&&e(t,this.value)}foreachChild(t){this.children.inorderTraversal((e,i)=>{i.value&&t(e,i.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lt{constructor(t){this.writeTree_=t}static empty(){return new lt(new k(null))}}function fi(s,t,e){if(M(t))return new lt(new k(e));{const i=s.writeTree_.findRootMostValueAndPath(t);if(i!=null){const n=i.path;let r=i.value;const o=X(n,t);return r=r.updateChild(o,e),new lt(s.writeTree_.set(n,r))}else{const n=new k(e),r=s.writeTree_.setTree(t,n);return new lt(r)}}}function lr(s,t,e){let i=s;return G(e,(n,r)=>{i=fi(i,O(t,n),r)}),i}function Fh(s,t){if(M(t))return lt.empty();{const e=s.writeTree_.setTree(t,new k(null));return new lt(e)}}function cr(s,t){return de(s,t)!=null}function de(s,t){const e=s.writeTree_.findRootMostValueAndPath(t);return e!=null?s.writeTree_.get(e.path).getChild(X(e.path,t)):null}function Bh(s){const t=[],e=s.writeTree_.value;return e!=null?e.isLeafNode()||e.forEachChild(L,(i,n)=>{t.push(new I(i,n))}):s.writeTree_.children.inorderTraversal((i,n)=>{n.value!=null&&t.push(new I(i,n.value))}),t}function Ut(s,t){if(M(t))return s;{const e=de(s,t);return e!=null?new lt(new k(e)):new lt(s.writeTree_.subtree(t))}}function ur(s){return s.writeTree_.isEmpty()}function Le(s,t){return Tc(R(),s.writeTree_,t)}function Tc(s,t,e){if(t.value!=null)return e.updateChild(s,t.value);{let i=null;return t.children.inorderTraversal((n,r)=>{n===".priority"?(v(r.value!==null,"Priority writes must always be leaf nodes"),i=r.value):e=Tc(O(s,n),r,e)}),!e.getChild(s).isEmpty()&&i!==null&&(e=e.updateChild(O(s,".priority"),i)),e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function to(s,t){return Ac(t,s)}function m_(s,t,e,i,n){v(i>s.lastWriteId,"Stacking an older write on top of newer ones"),n===void 0&&(n=!0),s.allWrites.push({path:t,snap:e,writeId:i,visible:n}),n&&(s.visibleWrites=fi(s.visibleWrites,t,e)),s.lastWriteId=i}function g_(s,t,e,i){v(i>s.lastWriteId,"Stacking an older merge on top of newer ones"),s.allWrites.push({path:t,children:e,writeId:i,visible:!0}),s.visibleWrites=lr(s.visibleWrites,t,e),s.lastWriteId=i}function __(s,t){for(let e=0;e<s.allWrites.length;e++){const i=s.allWrites[e];if(i.writeId===t)return i}return null}function v_(s,t){const e=s.allWrites.findIndex(h=>h.writeId===t);v(e>=0,"removeWrite called with nonexistent writeId.");const i=s.allWrites[e];s.allWrites.splice(e,1);let n=i.visible,r=!1,o=s.allWrites.length-1;for(;n&&o>=0;){const h=s.allWrites[o];h.visible&&(o>=e&&y_(h,i.path)?n=!1:st(i.path,h.path)&&(r=!0)),o--}if(n){if(r)return w_(s),!0;if(i.snap)s.visibleWrites=Fh(s.visibleWrites,i.path);else{const h=i.children;G(h,a=>{s.visibleWrites=Fh(s.visibleWrites,O(i.path,a))})}return!0}else return!1}function y_(s,t){if(s.snap)return st(s.path,t);for(const e in s.children)if(s.children.hasOwnProperty(e)&&st(O(s.path,e),t))return!0;return!1}function w_(s){s.visibleWrites=Ic(s.allWrites,b_,R()),s.allWrites.length>0?s.lastWriteId=s.allWrites[s.allWrites.length-1].writeId:s.lastWriteId=-1}function b_(s){return s.visible}function Ic(s,t,e){let i=lt.empty();for(let n=0;n<s.length;++n){const r=s[n];if(t(r)){const o=r.path;let h;if(r.snap)st(e,o)?(h=X(e,o),i=fi(i,h,r.snap)):st(o,e)&&(h=X(o,e),i=fi(i,R(),r.snap.getChild(h)));else if(r.children){if(st(e,o))h=X(e,o),i=lr(i,h,r.children);else if(st(o,e))if(h=X(o,e),M(h))i=lr(i,R(),r.children);else{const a=Re(r.children,T(h));if(a){const l=a.getChild(x(h));i=fi(i,R(),l)}}}else throw Ve("WriteRecord should have .snap or .children")}}return i}function Mc(s,t,e,i,n){if(!i&&!n){const r=de(s.visibleWrites,t);if(r!=null)return r;{const o=Ut(s.visibleWrites,t);if(ur(o))return e;if(e==null&&!cr(o,R()))return null;{const h=e||C.EMPTY_NODE;return Le(o,h)}}}else{const r=Ut(s.visibleWrites,t);if(!n&&ur(r))return e;if(!n&&e==null&&!cr(r,R()))return null;{const o=function(l){return(l.visible||n)&&(!i||!~i.indexOf(l.writeId))&&(st(l.path,t)||st(t,l.path))},h=Ic(s.allWrites,o,t),a=e||C.EMPTY_NODE;return Le(h,a)}}}function C_(s,t,e){let i=C.EMPTY_NODE;const n=de(s.visibleWrites,t);if(n)return n.isLeafNode()||n.forEachChild(L,(r,o)=>{i=i.updateImmediateChild(r,o)}),i;if(e){const r=Ut(s.visibleWrites,t);return e.forEachChild(L,(o,h)=>{const a=Le(Ut(r,new P(o)),h);i=i.updateImmediateChild(o,a)}),Bh(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}else{const r=Ut(s.visibleWrites,t);return Bh(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}}function E_(s,t,e,i,n){v(i||n,"Either existingEventSnap or existingServerSnap must exist");const r=O(t,e);if(cr(s.visibleWrites,r))return null;{const o=Ut(s.visibleWrites,r);return ur(o)?n.getChild(e):Le(o,n.getChild(e))}}function S_(s,t,e,i){const n=O(t,e),r=de(s.visibleWrites,n);if(r!=null)return r;if(i.isCompleteForChild(e)){const o=Ut(s.visibleWrites,n);return Le(o,i.getNode().getImmediateChild(e))}else return null}function T_(s,t){return de(s.visibleWrites,t)}function I_(s,t,e,i,n,r,o){let h;const a=Ut(s.visibleWrites,t),l=de(a,R());if(l!=null)h=l;else if(e!=null)h=Le(a,e);else return[];if(h=h.withIndex(o),!h.isEmpty()&&!h.isLeafNode()){const c=[],u=o.getCompare(),d=r?h.getReverseIteratorFrom(i,o):h.getIteratorFrom(i,o);let f=d.getNext();for(;f&&c.length<n;)u(f,i)!==0&&c.push(f),f=d.getNext();return c}else return[]}function M_(){return{visibleWrites:lt.empty(),allWrites:[],lastWriteId:-1}}function Ns(s,t,e,i){return Mc(s.writeTree,s.treePath,t,e,i)}function eo(s,t){return C_(s.writeTree,s.treePath,t)}function Uh(s,t,e,i){return E_(s.writeTree,s.treePath,t,e,i)}function Ps(s,t){return T_(s.writeTree,O(s.treePath,t))}function R_(s,t,e,i,n,r){return I_(s.writeTree,s.treePath,t,e,i,n,r)}function io(s,t,e){return S_(s.writeTree,s.treePath,t,e)}function Rc(s,t){return Ac(O(s.treePath,t),s.writeTree)}function Ac(s,t){return{treePath:s,writeTree:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A_{constructor(){this.changeMap=new Map}trackChildChange(t){const e=t.type,i=t.childName;v(e==="child_added"||e==="child_changed"||e==="child_removed","Only child changes supported for tracking"),v(i!==".priority","Only non-priority child changes can be tracked.");const n=this.changeMap.get(i);if(n){const r=n.type;if(e==="child_added"&&r==="child_removed")this.changeMap.set(i,Ri(i,t.snapshotNode,n.snapshotNode));else if(e==="child_removed"&&r==="child_added")this.changeMap.delete(i);else if(e==="child_removed"&&r==="child_changed")this.changeMap.set(i,Mi(i,n.oldSnap));else if(e==="child_changed"&&r==="child_added")this.changeMap.set(i,xe(i,t.snapshotNode));else if(e==="child_changed"&&r==="child_changed")this.changeMap.set(i,Ri(i,t.snapshotNode,n.oldSnap));else throw Ve("Illegal combination of changes: "+t+" occurred after "+n)}else this.changeMap.set(i,t)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N_{getCompleteChild(t){return null}getChildAfterChild(t,e,i){return null}}const Nc=new N_;class so{constructor(t,e,i=null){this.writes_=t,this.viewCache_=e,this.optCompleteServerCache_=i}getCompleteChild(t){const e=this.viewCache_.eventCache;if(e.isCompleteForChild(t))return e.getNode().getImmediateChild(t);{const i=this.optCompleteServerCache_!=null?new ne(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return io(this.writes_,t,i)}}getChildAfterChild(t,e,i){const n=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:re(this.viewCache_),r=R_(this.writes_,n,e,1,i,t);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P_(s){return{filter:s}}function k_(s,t){v(t.eventCache.getNode().isIndexed(s.filter.getIndex()),"Event snap not indexed"),v(t.serverCache.getNode().isIndexed(s.filter.getIndex()),"Server snap not indexed")}function x_(s,t,e,i,n){const r=new A_;let o,h;if(e.type===ht.OVERWRITE){const l=e;l.source.fromUser?o=dr(s,t,l.path,l.snap,i,n,r):(v(l.source.fromServer,"Unknown source."),h=l.source.tagged||t.serverCache.isFiltered()&&!M(l.path),o=ks(s,t,l.path,l.snap,i,n,h,r))}else if(e.type===ht.MERGE){const l=e;l.source.fromUser?o=L_(s,t,l.path,l.children,i,n,r):(v(l.source.fromServer,"Unknown source."),h=l.source.tagged||t.serverCache.isFiltered(),o=fr(s,t,l.path,l.children,i,n,h,r))}else if(e.type===ht.ACK_USER_WRITE){const l=e;l.revert?o=B_(s,t,l.path,i,n,r):o=D_(s,t,l.path,l.affectedTree,i,n,r)}else if(e.type===ht.LISTEN_COMPLETE)o=F_(s,t,e.path,i,r);else throw Ve("Unknown operation type: "+e.type);const a=r.getChanges();return O_(t,o,a),{viewCache:o,changes:a}}function O_(s,t,e){const i=t.eventCache;if(i.isFullyInitialized()){const n=i.getNode().isLeafNode()||i.getNode().isEmpty(),r=ar(s);(e.length>0||!s.eventCache.isFullyInitialized()||n&&!i.getNode().equals(r)||!i.getNode().getPriority().equals(r.getPriority()))&&e.push(Cc(ar(t)))}}function Pc(s,t,e,i,n,r){const o=t.eventCache;if(Ps(i,e)!=null)return t;{let h,a;if(M(e))if(v(t.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),t.serverCache.isFiltered()){const l=re(t),c=l instanceof C?l:C.EMPTY_NODE,u=eo(i,c);h=s.filter.updateFullNode(t.eventCache.getNode(),u,r)}else{const l=Ns(i,re(t));h=s.filter.updateFullNode(t.eventCache.getNode(),l,r)}else{const l=T(e);if(l===".priority"){v(Vt(e)===1,"Can't have a priority with additional path components");const c=o.getNode();a=t.serverCache.getNode();const u=Uh(i,e,c,a);u!=null?h=s.filter.updatePriority(c,u):h=o.getNode()}else{const c=x(e);let u;if(o.isCompleteForChild(l)){a=t.serverCache.getNode();const d=Uh(i,e,o.getNode(),a);d!=null?u=o.getNode().getImmediateChild(l).updateChild(c,d):u=o.getNode().getImmediateChild(l)}else u=io(i,l,t.serverCache);u!=null?h=s.filter.updateChild(o.getNode(),l,u,c,n,r):h=o.getNode()}}return di(t,h,o.isFullyInitialized()||M(e),s.filter.filtersNodes())}}function ks(s,t,e,i,n,r,o,h){const a=t.serverCache;let l;const c=o?s.filter:s.filter.getIndexedFilter();if(M(e))l=c.updateFullNode(a.getNode(),i,null);else if(c.filtersNodes()&&!a.isFiltered()){const f=a.getNode().updateChild(e,i);l=c.updateFullNode(a.getNode(),f,null)}else{const f=T(e);if(!a.isCompleteForPath(e)&&Vt(e)>1)return t;const p=x(e),y=a.getNode().getImmediateChild(f).updateChild(p,i);f===".priority"?l=c.updatePriority(a.getNode(),y):l=c.updateChild(a.getNode(),f,y,p,Nc,null)}const u=Sc(t,l,a.isFullyInitialized()||M(e),c.filtersNodes()),d=new so(n,u,r);return Pc(s,u,e,n,d,h)}function dr(s,t,e,i,n,r,o){const h=t.eventCache;let a,l;const c=new so(n,t,r);if(M(e))l=s.filter.updateFullNode(t.eventCache.getNode(),i,o),a=di(t,l,!0,s.filter.filtersNodes());else{const u=T(e);if(u===".priority")l=s.filter.updatePriority(t.eventCache.getNode(),i),a=di(t,l,h.isFullyInitialized(),h.isFiltered());else{const d=x(e),f=h.getNode().getImmediateChild(u);let p;if(M(d))p=i;else{const m=c.getCompleteChild(u);m!=null?Kr(d)===".priority"&&m.getChild(mc(d)).isEmpty()?p=m:p=m.updateChild(d,i):p=C.EMPTY_NODE}if(f.equals(p))a=t;else{const m=s.filter.updateChild(h.getNode(),u,p,d,c,o);a=di(t,m,h.isFullyInitialized(),s.filter.filtersNodes())}}}return a}function Vh(s,t){return s.eventCache.isCompleteForChild(t)}function L_(s,t,e,i,n,r,o){let h=t;return i.foreach((a,l)=>{const c=O(e,a);Vh(t,T(c))&&(h=dr(s,h,c,l,n,r,o))}),i.foreach((a,l)=>{const c=O(e,a);Vh(t,T(c))||(h=dr(s,h,c,l,n,r,o))}),h}function Wh(s,t,e){return e.foreach((i,n)=>{t=t.updateChild(i,n)}),t}function fr(s,t,e,i,n,r,o,h){if(t.serverCache.getNode().isEmpty()&&!t.serverCache.isFullyInitialized())return t;let a=t,l;M(e)?l=i:l=new k(null).setTree(e,i);const c=t.serverCache.getNode();return l.children.inorderTraversal((u,d)=>{if(c.hasChild(u)){const f=t.serverCache.getNode().getImmediateChild(u),p=Wh(s,f,d);a=ks(s,a,new P(u),p,n,r,o,h)}}),l.children.inorderTraversal((u,d)=>{const f=!t.serverCache.isCompleteForChild(u)&&d.value===null;if(!c.hasChild(u)&&!f){const p=t.serverCache.getNode().getImmediateChild(u),m=Wh(s,p,d);a=ks(s,a,new P(u),m,n,r,o,h)}}),a}function D_(s,t,e,i,n,r,o){if(Ps(n,e)!=null)return t;const h=t.serverCache.isFiltered(),a=t.serverCache;if(i.value!=null){if(M(e)&&a.isFullyInitialized()||a.isCompleteForPath(e))return ks(s,t,e,a.getNode().getChild(e),n,r,h,o);if(M(e)){let l=new k(null);return a.getNode().forEachChild(Ee,(c,u)=>{l=l.set(new P(c),u)}),fr(s,t,e,l,n,r,h,o)}else return t}else{let l=new k(null);return i.foreach((c,u)=>{const d=O(e,c);a.isCompleteForPath(d)&&(l=l.set(c,a.getNode().getChild(d)))}),fr(s,t,e,l,n,r,h,o)}}function F_(s,t,e,i,n){const r=t.serverCache,o=Sc(t,r.getNode(),r.isFullyInitialized()||M(e),r.isFiltered());return Pc(s,o,e,i,Nc,n)}function B_(s,t,e,i,n,r){let o;if(Ps(i,e)!=null)return t;{const h=new so(i,t,n),a=t.eventCache.getNode();let l;if(M(e)||T(e)===".priority"){let c;if(t.serverCache.isFullyInitialized())c=Ns(i,re(t));else{const u=t.serverCache.getNode();v(u instanceof C,"serverChildren would be complete if leaf node"),c=eo(i,u)}c=c,l=s.filter.updateFullNode(a,c,r)}else{const c=T(e);let u=io(i,c,t.serverCache);u==null&&t.serverCache.isCompleteForChild(c)&&(u=a.getImmediateChild(c)),u!=null?l=s.filter.updateChild(a,c,u,x(e),h,r):t.eventCache.getNode().hasChild(c)?l=s.filter.updateChild(a,c,C.EMPTY_NODE,x(e),h,r):l=a,l.isEmpty()&&t.serverCache.isFullyInitialized()&&(o=Ns(i,re(t)),o.isLeafNode()&&(l=s.filter.updateFullNode(l,o,r)))}return o=t.serverCache.isFullyInitialized()||Ps(i,R())!=null,di(t,l,o,s.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U_{constructor(t,e){this.query_=t,this.eventRegistrations_=[];const i=this.query_._queryParams,n=new jr(i.getIndex()),r=s_(i);this.processor_=P_(r);const o=e.serverCache,h=e.eventCache,a=n.updateFullNode(C.EMPTY_NODE,o.getNode(),null),l=r.updateFullNode(C.EMPTY_NODE,h.getNode(),null),c=new ne(a,o.isFullyInitialized(),n.filtersNodes()),u=new ne(l,h.isFullyInitialized(),r.filtersNodes());this.viewCache_=js(u,c),this.eventGenerator_=new c_(this.query_)}get query(){return this.query_}}function V_(s){return s.viewCache_.serverCache.getNode()}function W_(s,t){const e=re(s.viewCache_);return e&&(s.query._queryParams.loadsAllData()||!M(t)&&!e.getImmediateChild(T(t)).isEmpty())?e.getChild(t):null}function zh(s){return s.eventRegistrations_.length===0}function z_(s,t){s.eventRegistrations_.push(t)}function Hh(s,t,e){const i=[];if(e){v(t==null,"A cancel should cancel all event registrations.");const n=s.query._path;s.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(e,n);o&&i.push(o)})}if(t){let n=[];for(let r=0;r<s.eventRegistrations_.length;++r){const o=s.eventRegistrations_[r];if(!o.matches(t))n.push(o);else if(t.hasAnyCallback()){n=n.concat(s.eventRegistrations_.slice(r+1));break}}s.eventRegistrations_=n}else s.eventRegistrations_=[];return i}function $h(s,t,e,i){t.type===ht.MERGE&&t.source.queryId!==null&&(v(re(s.viewCache_),"We should always have a full cache before handling merges"),v(ar(s.viewCache_),"Missing event cache, even though we have a server cache"));const n=s.viewCache_,r=x_(s.processor_,n,t,e,i);return k_(s.processor_,r.viewCache),v(r.viewCache.serverCache.isFullyInitialized()||!n.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),s.viewCache_=r.viewCache,kc(s,r.changes,r.viewCache.eventCache.getNode(),null)}function H_(s,t){const e=s.viewCache_.eventCache,i=[];return e.getNode().isLeafNode()||e.getNode().forEachChild(L,(r,o)=>{i.push(xe(r,o))}),e.isFullyInitialized()&&i.push(Cc(e.getNode())),kc(s,i,e.getNode(),t)}function kc(s,t,e,i){const n=i?[i]:s.eventRegistrations_;return u_(s.eventGenerator_,t,e,n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let xs;class $_{constructor(){this.views=new Map}}function K_(s){v(!xs,"__referenceConstructor has already been defined"),xs=s}function G_(){return v(xs,"Reference.ts has not been loaded"),xs}function q_(s){return s.views.size===0}function no(s,t,e,i){const n=t.source.queryId;if(n!==null){const r=s.views.get(n);return v(r!=null,"SyncTree gave us an op for an invalid query."),$h(r,t,e,i)}else{let r=[];for(const o of s.views.values())r=r.concat($h(o,t,e,i));return r}}function Q_(s,t,e,i,n){const r=t._queryIdentifier,o=s.views.get(r);if(!o){let h=Ns(e,n?i:null),a=!1;h?a=!0:i instanceof C?(h=eo(e,i),a=!1):(h=C.EMPTY_NODE,a=!1);const l=js(new ne(h,a,!1),new ne(i,n,!1));return new U_(t,l)}return o}function j_(s,t,e,i,n,r){const o=Q_(s,t,i,n,r);return s.views.has(t._queryIdentifier)||s.views.set(t._queryIdentifier,o),z_(o,e),H_(o,e)}function Y_(s,t,e,i){const n=t._queryIdentifier,r=[];let o=[];const h=Wt(s);if(n==="default")for(const[a,l]of s.views.entries())o=o.concat(Hh(l,e,i)),zh(l)&&(s.views.delete(a),l.query._queryParams.loadsAllData()||r.push(l.query));else{const a=s.views.get(n);a&&(o=o.concat(Hh(a,e,i)),zh(a)&&(s.views.delete(n),a.query._queryParams.loadsAllData()||r.push(a.query)))}return h&&!Wt(s)&&r.push(new(G_())(t._repo,t._path)),{removed:r,events:o}}function xc(s){const t=[];for(const e of s.views.values())e.query._queryParams.loadsAllData()||t.push(e);return t}function Se(s,t){let e=null;for(const i of s.views.values())e=e||W_(i,t);return e}function Oc(s,t){if(t._queryParams.loadsAllData())return Ys(s);{const i=t._queryIdentifier;return s.views.get(i)}}function Lc(s,t){return Oc(s,t)!=null}function Wt(s){return Ys(s)!=null}function Ys(s){for(const t of s.views.values())if(t.query._queryParams.loadsAllData())return t;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Os;function X_(s){v(!Os,"__referenceConstructor has already been defined"),Os=s}function J_(){return v(Os,"Reference.ts has not been loaded"),Os}let Z_=1;class Kh{constructor(t){this.listenProvider_=t,this.syncPointTree_=new k(null),this.pendingWriteTree_=M_(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Dc(s,t,e,i,n){return m_(s.pendingWriteTree_,t,e,i,n),n?qe(s,new se(Xr(),t,e)):[]}function tv(s,t,e,i){g_(s.pendingWriteTree_,t,e,i);const n=k.fromObject(e);return qe(s,new Oe(Xr(),t,n))}function Ot(s,t,e=!1){const i=__(s.pendingWriteTree_,t);if(v_(s.pendingWriteTree_,t)){let r=new k(null);return i.snap!=null?r=r.set(R(),!0):G(i.children,o=>{r=r.set(new P(o),!0)}),qe(s,new As(i.path,r,e))}else return[]}function Xs(s,t,e){return qe(s,new se(Jr(),t,e))}function ev(s,t,e){const i=k.fromObject(e);return qe(s,new Oe(Jr(),t,i))}function iv(s,t){return qe(s,new Ni(Jr(),t))}function sv(s,t,e){const i=oo(s,e);if(i){const n=ho(i),r=n.path,o=n.queryId,h=X(r,t),a=new Ni(Zr(o),h);return ao(s,r,a)}else return[]}function pr(s,t,e,i,n=!1){const r=t._path,o=s.syncPointTree_.get(r);let h=[];if(o&&(t._queryIdentifier==="default"||Lc(o,t))){const a=Y_(o,t,e,i);q_(o)&&(s.syncPointTree_=s.syncPointTree_.remove(r));const l=a.removed;if(h=a.events,!n){const c=l.findIndex(d=>d._queryParams.loadsAllData())!==-1,u=s.syncPointTree_.findOnPath(r,(d,f)=>Wt(f));if(c&&!u){const d=s.syncPointTree_.subtree(r);if(!d.isEmpty()){const f=ov(d);for(let p=0;p<f.length;++p){const m=f[p],y=m.query,g=Uc(s,m);s.listenProvider_.startListening(pi(y),Ls(s,y),g.hashFn,g.onComplete)}}}!u&&l.length>0&&!i&&(c?s.listenProvider_.stopListening(pi(t),null):l.forEach(d=>{const f=s.queryToTagMap.get(Js(d));s.listenProvider_.stopListening(pi(d),f)}))}hv(s,l)}return h}function nv(s,t,e,i){const n=oo(s,i);if(n!=null){const r=ho(n),o=r.path,h=r.queryId,a=X(o,t),l=new se(Zr(h),a,e);return ao(s,o,l)}else return[]}function rv(s,t,e,i){const n=oo(s,i);if(n){const r=ho(n),o=r.path,h=r.queryId,a=X(o,t),l=k.fromObject(e),c=new Oe(Zr(h),a,l);return ao(s,o,c)}else return[]}function Gh(s,t,e,i=!1){const n=t._path;let r=null,o=!1;s.syncPointTree_.foreachOnPath(n,(d,f)=>{const p=X(d,n);r=r||Se(f,p),o=o||Wt(f)});let h=s.syncPointTree_.get(n);h?(o=o||Wt(h),r=r||Se(h,R())):(h=new $_,s.syncPointTree_=s.syncPointTree_.set(n,h));let a;r!=null?a=!0:(a=!1,r=C.EMPTY_NODE,s.syncPointTree_.subtree(n).foreachChild((f,p)=>{const m=Se(p,R());m&&(r=r.updateImmediateChild(f,m))}));const l=Lc(h,t);if(!l&&!t._queryParams.loadsAllData()){const d=Js(t);v(!s.queryToTagMap.has(d),"View does not exist, but we have a tag");const f=av();s.queryToTagMap.set(d,f),s.tagToQueryMap.set(f,d)}const c=to(s.pendingWriteTree_,n);let u=j_(h,t,e,c,r,a);if(!l&&!o&&!i){const d=Oc(h,t);u=u.concat(lv(s,t,d))}return u}function ro(s,t,e){const n=s.pendingWriteTree_,r=s.syncPointTree_.findOnPath(t,(o,h)=>{const a=X(o,t),l=Se(h,a);if(l)return l});return Mc(n,t,r,e,!0)}function qe(s,t){return Fc(t,s.syncPointTree_,null,to(s.pendingWriteTree_,R()))}function Fc(s,t,e,i){if(M(s.path))return Bc(s,t,e,i);{const n=t.get(R());e==null&&n!=null&&(e=Se(n,R()));let r=[];const o=T(s.path),h=s.operationForChild(o),a=t.children.get(o);if(a&&h){const l=e?e.getImmediateChild(o):null,c=Rc(i,o);r=r.concat(Fc(h,a,l,c))}return n&&(r=r.concat(no(n,s,i,e))),r}}function Bc(s,t,e,i){const n=t.get(R());e==null&&n!=null&&(e=Se(n,R()));let r=[];return t.children.inorderTraversal((o,h)=>{const a=e?e.getImmediateChild(o):null,l=Rc(i,o),c=s.operationForChild(o);c&&(r=r.concat(Bc(c,h,a,l)))}),n&&(r=r.concat(no(n,s,i,e))),r}function Uc(s,t){const e=t.query,i=Ls(s,e);return{hashFn:()=>(V_(t)||C.EMPTY_NODE).hash(),onComplete:n=>{if(n==="ok")return i?sv(s,e._path,i):iv(s,e._path);{const r=cv(n,e);return pr(s,e,null,r)}}}}function Ls(s,t){const e=Js(t);return s.queryToTagMap.get(e)}function Js(s){return s._path.toString()+"$"+s._queryIdentifier}function oo(s,t){return s.tagToQueryMap.get(t)}function ho(s){const t=s.indexOf("$");return v(t!==-1&&t<s.length-1,"Bad queryKey."),{queryId:s.substr(t+1),path:new P(s.substr(0,t))}}function ao(s,t,e){const i=s.syncPointTree_.get(t);v(i,"Missing sync point for query tag that we're tracking");const n=to(s.pendingWriteTree_,t);return no(i,e,n,null)}function ov(s){return s.fold((t,e,i)=>{if(e&&Wt(e))return[Ys(e)];{let n=[];return e&&(n=xc(e)),G(i,(r,o)=>{n=n.concat(o)}),n}})}function pi(s){return s._queryParams.loadsAllData()&&!s._queryParams.isDefault()?new(J_())(s._repo,s._path):s}function hv(s,t){for(let e=0;e<t.length;++e){const i=t[e];if(!i._queryParams.loadsAllData()){const n=Js(i),r=s.queryToTagMap.get(n);s.queryToTagMap.delete(n),s.tagToQueryMap.delete(r)}}}function av(){return Z_++}function lv(s,t,e){const i=t._path,n=Ls(s,t),r=Uc(s,e),o=s.listenProvider_.startListening(pi(t),n,r.hashFn,r.onComplete),h=s.syncPointTree_.subtree(i);if(n)v(!Wt(h.value),"If we're adding a query, it shouldn't be shadowed");else{const a=h.fold((l,c,u)=>{if(!M(l)&&c&&Wt(c))return[Ys(c).query];{let d=[];return c&&(d=d.concat(xc(c).map(f=>f.query))),G(u,(f,p)=>{d=d.concat(p)}),d}});for(let l=0;l<a.length;++l){const c=a[l];s.listenProvider_.stopListening(pi(c),Ls(s,c))}}return o}function cv(s,t){let e="Unknown Error";s==="too_big"?e="The data requested exceeds the maximum size that can be accessed with a single request.":s==="permission_denied"?e="Client doesn't have permission to access the desired data.":s==="unavailable"&&(e="The service is unavailable");const i=new Error(s+" at "+t._path.toString()+": "+e);return i.code=s.toUpperCase(),i}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lo{constructor(t){this.node_=t}getImmediateChild(t){const e=this.node_.getImmediateChild(t);return new lo(e)}node(){return this.node_}}class co{constructor(t,e){this.syncTree_=t,this.path_=e}getImmediateChild(t){const e=O(this.path_,t);return new co(this.syncTree_,e)}node(){return ro(this.syncTree_,this.path_)}}const uv=function(s){return s=s||{},s.timestamp=s.timestamp||new Date().getTime(),s},qh=function(s,t,e){if(!s||typeof s!="object")return s;if(v(".sv"in s,"Unexpected leaf node or priority contents"),typeof s[".sv"]=="string")return dv(s[".sv"],t,e);if(typeof s[".sv"]=="object")return fv(s[".sv"],t);v(!1,"Unexpected server value: "+JSON.stringify(s,null,2))},dv=function(s,t,e){switch(s){case"timestamp":return e.timestamp;default:v(!1,"Unexpected server value: "+s)}},fv=function(s,t,e){s.hasOwnProperty("increment")||v(!1,"Unexpected server value: "+JSON.stringify(s,null,2));const i=s.increment;typeof i!="number"&&v(!1,"Unexpected increment value: "+i);const n=t.node();if(v(n!==null&&typeof n<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!n.isLeafNode())return i;const o=n.getValue();return typeof o!="number"?i:o+i},Vc=function(s,t,e,i){return uo(t,new co(e,s),i)},Wc=function(s,t,e){return uo(s,new lo(t),e)};function uo(s,t,e){const i=s.getPriority().val(),n=qh(i,t.getImmediateChild(".priority"),e);let r;if(s.isLeafNode()){const o=s,h=qh(o.getValue(),t,e);return h!==o.getValue()||n!==o.getPriority().val()?new U(h,W(n)):s}else{const o=s;return r=o,n!==o.getPriority().val()&&(r=r.updatePriority(new U(n))),o.forEachChild(L,(h,a)=>{const l=uo(a,t.getImmediateChild(h),e);l!==a&&(r=r.updateImmediateChild(h,l))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fo{constructor(t="",e=null,i={children:{},childCount:0}){this.name=t,this.parent=e,this.node=i}}function po(s,t){let e=t instanceof P?t:new P(t),i=s,n=T(e);for(;n!==null;){const r=Re(i.node.children,n)||{children:{},childCount:0};i=new fo(n,i,r),e=x(e),n=T(e)}return i}function Qe(s){return s.node.value}function zc(s,t){s.node.value=t,mr(s)}function Hc(s){return s.node.childCount>0}function pv(s){return Qe(s)===void 0&&!Hc(s)}function Zs(s,t){G(s.node.children,(e,i)=>{t(new fo(e,s,i))})}function $c(s,t,e,i){e&&t(s),Zs(s,n=>{$c(n,t,!0)})}function mv(s,t,e){let i=s.parent;for(;i!==null;){if(t(i))return!0;i=i.parent}return!1}function Wi(s){return new P(s.parent===null?s.name:Wi(s.parent)+"/"+s.name)}function mr(s){s.parent!==null&&gv(s.parent,s.name,s)}function gv(s,t,e){const i=pv(e),n=_t(s.node.children,t);i&&n?(delete s.node.children[t],s.node.childCount--,mr(s)):!i&&!n&&(s.node.children[t]=e.node,s.node.childCount++,mr(s))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _v=/[\[\].#$\/\u0000-\u001F\u007F]/,vv=/[\[\].#$\u0000-\u001F\u007F]/,Nn=10*1024*1024,mo=function(s){return typeof s=="string"&&s.length!==0&&!_v.test(s)},Kc=function(s){return typeof s=="string"&&s.length!==0&&!vv.test(s)},yv=function(s){return s&&(s=s.replace(/^\/*\.info(\/|$)/,"/")),Kc(s)},wv=function(s){return s===null||typeof s=="string"||typeof s=="number"&&!Vr(s)||s&&typeof s=="object"&&_t(s,".sv")},bv=function(s,t,e,i){tn(zs(s,"value"),t,e)},tn=function(s,t,e){const i=e instanceof P?new Lg(e,s):e;if(t===void 0)throw new Error(s+"contains undefined "+qt(i));if(typeof t=="function")throw new Error(s+"contains a function "+qt(i)+" with contents = "+t.toString());if(Vr(t))throw new Error(s+"contains "+t.toString()+" "+qt(i));if(typeof t=="string"&&t.length>Nn/3&&Hs(t)>Nn)throw new Error(s+"contains a string greater than "+Nn+" utf8 bytes "+qt(i)+" ('"+t.substring(0,50)+"...')");if(t&&typeof t=="object"){let n=!1,r=!1;if(G(t,(o,h)=>{if(o===".value")n=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!mo(o)))throw new Error(s+" contains an invalid key ("+o+") "+qt(i)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);Dg(i,o),tn(s,h,i),Fg(i)}),n&&r)throw new Error(s+' contains ".value" child '+qt(i)+" in addition to actual children.")}},Cv=function(s,t){let e,i;for(e=0;e<t.length;e++){i=t[e];const r=Ii(i);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!mo(r[o]))throw new Error(s+"contains an invalid key ("+r[o]+") in path "+i.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}t.sort(Og);let n=null;for(e=0;e<t.length;e++){if(i=t[e],n!==null&&st(n,i))throw new Error(s+"contains a path "+n.toString()+" that is ancestor of another path "+i.toString());n=i}},Ev=function(s,t,e,i){const n=zs(s,"values");if(!(t&&typeof t=="object")||Array.isArray(t))throw new Error(n+" must be an object containing the children to replace.");const r=[];G(t,(o,h)=>{const a=new P(o);if(tn(n,h,O(e,a)),Kr(a)===".priority"&&!wv(h))throw new Error(n+"contains an invalid value for '"+a.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(a)}),Cv(n,r)},Gc=function(s,t,e,i){if(!Kc(e))throw new Error(zs(s,t)+'was an invalid path = "'+e+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},Sv=function(s,t,e,i){e&&(e=e.replace(/^\/*\.info(\/|$)/,"/")),Gc(s,t,e)},qc=function(s,t){if(T(t)===".info")throw new Error(s+" failed = Can't modify data under /.info/")},Tv=function(s,t){const e=t.path.toString();if(typeof t.repoInfo.host!="string"||t.repoInfo.host.length===0||!mo(t.repoInfo.namespace)&&t.repoInfo.host.split(":")[0]!=="localhost"||e.length!==0&&!yv(e))throw new Error(zs(s,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iv{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function en(s,t){let e=null;for(let i=0;i<t.length;i++){const n=t[i],r=n.getPath();e!==null&&!Gr(r,e.path)&&(s.eventLists_.push(e),e=null),e===null&&(e={events:[],path:r}),e.events.push(n)}e&&s.eventLists_.push(e)}function Qc(s,t,e){en(s,e),jc(s,i=>Gr(i,t))}function ct(s,t,e){en(s,e),jc(s,i=>st(i,t)||st(t,i))}function jc(s,t){s.recursionDepth_++;let e=!0;for(let i=0;i<s.eventLists_.length;i++){const n=s.eventLists_[i];if(n){const r=n.path;t(r)?(Mv(s.eventLists_[i]),s.eventLists_[i]=null):e=!1}}e&&(s.eventLists_=[]),s.recursionDepth_--}function Mv(s){for(let t=0;t<s.events.length;t++){const e=s.events[t];if(e!==null){s.events[t]=null;const i=e.getEventRunner();ci&&K("event: "+e.toString()),Ge(i)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rv="repo_interrupt",Av=25;class Nv{constructor(t,e,i,n){this.repoInfo_=t,this.forceRestClient_=e,this.authTokenProvider_=i,this.appCheckProvider_=n,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new Iv,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Rs(),this.transactionQueueTree_=new fo,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function Pv(s,t,e){if(s.stats_=Hr(s.repoInfo_),s.forceRestClient_||rg())s.server_=new Ms(s.repoInfo_,(i,n,r,o)=>{Qh(s,i,n,r,o)},s.authTokenProvider_,s.appCheckProvider_),setTimeout(()=>jh(s,!0),0);else{if(typeof e<"u"&&e!==null){if(typeof e!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{z(e)}catch(i){throw new Error("Invalid authOverride provided: "+i)}}s.persistentConnection_=new St(s.repoInfo_,t,(i,n,r,o)=>{Qh(s,i,n,r,o)},i=>{jh(s,i)},i=>{xv(s,i)},s.authTokenProvider_,s.appCheckProvider_,e),s.server_=s.persistentConnection_}s.authTokenProvider_.addTokenChangeListener(i=>{s.server_.refreshAuthToken(i)}),s.appCheckProvider_.addTokenChangeListener(i=>{s.server_.refreshAppCheckToken(i.token)}),s.statsReporter_=cg(s.repoInfo_,()=>new l_(s.stats_,s.server_)),s.infoData_=new n_,s.infoSyncTree_=new Kh({startListening:(i,n,r,o)=>{let h=[];const a=s.infoData_.getNode(i._path);return a.isEmpty()||(h=Xs(s.infoSyncTree_,i._path,a),setTimeout(()=>{o("ok")},0)),h},stopListening:()=>{}}),go(s,"connected",!1),s.serverSyncTree_=new Kh({startListening:(i,n,r,o)=>(s.server_.listen(i,r,n,(h,a)=>{const l=o(h,a);ct(s.eventQueue_,i._path,l)}),[]),stopListening:(i,n)=>{s.server_.unlisten(i,n)}})}function kv(s){const e=s.infoData_.getNode(new P(".info/serverTimeOffset")).val()||0;return new Date().getTime()+e}function sn(s){return uv({timestamp:kv(s)})}function Qh(s,t,e,i,n){s.dataUpdateCount++;const r=new P(t);e=s.interceptServerDataCallback_?s.interceptServerDataCallback_(t,e):e;let o=[];if(n)if(i){const a=gs(e,l=>W(l));o=rv(s.serverSyncTree_,r,a,n)}else{const a=W(e);o=nv(s.serverSyncTree_,r,a,n)}else if(i){const a=gs(e,l=>W(l));o=ev(s.serverSyncTree_,r,a)}else{const a=W(e);o=Xs(s.serverSyncTree_,r,a)}let h=r;o.length>0&&(h=De(s,r)),ct(s.eventQueue_,h,o)}function jh(s,t){go(s,"connected",t),t===!1&&Dv(s)}function xv(s,t){G(t,(e,i)=>{go(s,e,i)})}function go(s,t,e){const i=new P("/.info/"+t),n=W(e);s.infoData_.updateSnapshot(i,n);const r=Xs(s.infoSyncTree_,i,n);ct(s.eventQueue_,i,r)}function _o(s){return s.nextWriteId_++}function Ov(s,t,e,i,n){nn(s,"set",{path:t.toString(),value:e,priority:i});const r=sn(s),o=W(e,i),h=ro(s.serverSyncTree_,t),a=Wc(o,h,r),l=_o(s),c=Dc(s.serverSyncTree_,t,a,l,!0);en(s.eventQueue_,c),s.server_.put(t.toString(),o.val(!0),(d,f)=>{const p=d==="ok";p||q("set at "+t+" failed: "+d);const m=Ot(s.serverSyncTree_,l,!p);ct(s.eventQueue_,t,m),gr(s,n,d,f)});const u=yo(s,t);De(s,u),ct(s.eventQueue_,u,[])}function Lv(s,t,e,i){nn(s,"update",{path:t.toString(),value:e});let n=!0;const r=sn(s),o={};if(G(e,(h,a)=>{n=!1,o[h]=Vc(O(t,h),W(a),s.serverSyncTree_,r)}),n)K("update() called with empty data.  Don't do anything."),gr(s,i,"ok",void 0);else{const h=_o(s),a=tv(s.serverSyncTree_,t,o,h);en(s.eventQueue_,a),s.server_.merge(t.toString(),e,(l,c)=>{const u=l==="ok";u||q("update at "+t+" failed: "+l);const d=Ot(s.serverSyncTree_,h,!u),f=d.length>0?De(s,t):t;ct(s.eventQueue_,f,d),gr(s,i,l,c)}),G(e,l=>{const c=yo(s,O(t,l));De(s,c)}),ct(s.eventQueue_,t,[])}}function Dv(s){nn(s,"onDisconnectEvents");const t=sn(s),e=Rs();hr(s.onDisconnect_,R(),(n,r)=>{const o=Vc(n,r,s.serverSyncTree_,t);Ec(e,n,o)});let i=[];hr(e,R(),(n,r)=>{i=i.concat(Xs(s.serverSyncTree_,n,r));const o=yo(s,n);De(s,o)}),s.onDisconnect_=Rs(),ct(s.eventQueue_,R(),i)}function Fv(s,t,e){let i;T(t._path)===".info"?i=Gh(s.infoSyncTree_,t,e):i=Gh(s.serverSyncTree_,t,e),Qc(s.eventQueue_,t._path,i)}function Bv(s,t,e){let i;T(t._path)===".info"?i=pr(s.infoSyncTree_,t,e):i=pr(s.serverSyncTree_,t,e),Qc(s.eventQueue_,t._path,i)}function Uv(s){s.persistentConnection_&&s.persistentConnection_.interrupt(Rv)}function nn(s,...t){let e="";s.persistentConnection_&&(e=s.persistentConnection_.id+":"),K(e,...t)}function gr(s,t,e,i){t&&Ge(()=>{if(e==="ok")t(null);else{const n=(e||"error").toUpperCase();let r=n;i&&(r+=": "+i);const o=new Error(r);o.code=n,t(o)}})}function Yc(s,t,e){return ro(s.serverSyncTree_,t,e)||C.EMPTY_NODE}function vo(s,t=s.transactionQueueTree_){if(t||rn(s,t),Qe(t)){const e=Jc(s,t);v(e.length>0,"Sending zero length transaction queue"),e.every(n=>n.status===0)&&Vv(s,Wi(t),e)}else Hc(t)&&Zs(t,e=>{vo(s,e)})}function Vv(s,t,e){const i=e.map(l=>l.currentWriteId),n=Yc(s,t,i);let r=n;const o=n.hash();for(let l=0;l<e.length;l++){const c=e[l];v(c.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),c.status=1,c.retryCount++;const u=X(t,c.path);r=r.updateChild(u,c.currentOutputSnapshotRaw)}const h=r.val(!0),a=t;s.server_.put(a.toString(),h,l=>{nn(s,"transaction put response",{path:a.toString(),status:l});let c=[];if(l==="ok"){const u=[];for(let d=0;d<e.length;d++)e[d].status=2,c=c.concat(Ot(s.serverSyncTree_,e[d].currentWriteId)),e[d].onComplete&&u.push(()=>e[d].onComplete(null,!0,e[d].currentOutputSnapshotResolved)),e[d].unwatcher();rn(s,po(s.transactionQueueTree_,t)),vo(s,s.transactionQueueTree_),ct(s.eventQueue_,t,c);for(let d=0;d<u.length;d++)Ge(u[d])}else{if(l==="datastale")for(let u=0;u<e.length;u++)e[u].status===3?e[u].status=4:e[u].status=0;else{q("transaction at "+a.toString()+" failed: "+l);for(let u=0;u<e.length;u++)e[u].status=4,e[u].abortReason=l}De(s,t)}},o)}function De(s,t){const e=Xc(s,t),i=Wi(e),n=Jc(s,e);return Wv(s,n,i),i}function Wv(s,t,e){if(t.length===0)return;const i=[];let n=[];const o=t.filter(h=>h.status===0).map(h=>h.currentWriteId);for(let h=0;h<t.length;h++){const a=t[h],l=X(e,a.path);let c=!1,u;if(v(l!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),a.status===4)c=!0,u=a.abortReason,n=n.concat(Ot(s.serverSyncTree_,a.currentWriteId,!0));else if(a.status===0)if(a.retryCount>=Av)c=!0,u="maxretry",n=n.concat(Ot(s.serverSyncTree_,a.currentWriteId,!0));else{const d=Yc(s,a.path,o);a.currentInputSnapshot=d;const f=t[h].update(d.val());if(f!==void 0){tn("transaction failed: Data returned ",f,a.path);let p=W(f);typeof f=="object"&&f!=null&&_t(f,".priority")||(p=p.updatePriority(d.getPriority()));const y=a.currentWriteId,g=sn(s),w=Wc(p,d,g);a.currentOutputSnapshotRaw=p,a.currentOutputSnapshotResolved=w,a.currentWriteId=_o(s),o.splice(o.indexOf(y),1),n=n.concat(Dc(s.serverSyncTree_,a.path,w,a.currentWriteId,a.applyLocally)),n=n.concat(Ot(s.serverSyncTree_,y,!0))}else c=!0,u="nodata",n=n.concat(Ot(s.serverSyncTree_,a.currentWriteId,!0))}ct(s.eventQueue_,e,n),n=[],c&&(t[h].status=2,(function(d){setTimeout(d,Math.floor(0))})(t[h].unwatcher),t[h].onComplete&&(u==="nodata"?i.push(()=>t[h].onComplete(null,!1,t[h].currentInputSnapshot)):i.push(()=>t[h].onComplete(new Error(u),!1,null))))}rn(s,s.transactionQueueTree_);for(let h=0;h<i.length;h++)Ge(i[h]);vo(s,s.transactionQueueTree_)}function Xc(s,t){let e,i=s.transactionQueueTree_;for(e=T(t);e!==null&&Qe(i)===void 0;)i=po(i,e),t=x(t),e=T(t);return i}function Jc(s,t){const e=[];return Zc(s,t,e),e.sort((i,n)=>i.order-n.order),e}function Zc(s,t,e){const i=Qe(t);if(i)for(let n=0;n<i.length;n++)e.push(i[n]);Zs(t,n=>{Zc(s,n,e)})}function rn(s,t){const e=Qe(t);if(e){let i=0;for(let n=0;n<e.length;n++)e[n].status!==2&&(e[i]=e[n],i++);e.length=i,zc(t,e.length>0?e:void 0)}Zs(t,i=>{rn(s,i)})}function yo(s,t){const e=Wi(Xc(s,t)),i=po(s.transactionQueueTree_,t);return mv(i,n=>{Pn(s,n)}),Pn(s,i),$c(i,n=>{Pn(s,n)}),e}function Pn(s,t){const e=Qe(t);if(e){const i=[];let n=[],r=-1;for(let o=0;o<e.length;o++)e[o].status===3?(v(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):e[o].status===1?(v(r===o-1,"All SENT items should be at beginning of queue."),r=o,e[o].status=3,e[o].abortReason="set"):(v(e[o].status===0,"Unexpected transaction status in abort"),e[o].unwatcher(),n=n.concat(Ot(s.serverSyncTree_,e[o].currentWriteId,!0)),e[o].onComplete&&i.push(e[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?zc(t,void 0):e.length=r+1,ct(s.eventQueue_,Wi(t),n);for(let o=0;o<i.length;o++)Ge(i[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zv(s){let t="";const e=s.split("/");for(let i=0;i<e.length;i++)if(e[i].length>0){let n=e[i];try{n=decodeURIComponent(n.replace(/\+/g," "))}catch{}t+="/"+n}return t}function Hv(s){const t={};s.charAt(0)==="?"&&(s=s.substring(1));for(const e of s.split("&")){if(e.length===0)continue;const i=e.split("=");i.length===2?t[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):q(`Invalid query segment '${e}' in query '${s}'`)}return t}const Yh=function(s,t){const e=$v(s),i=e.namespace;e.domain==="firebase.com"&&Tt(e.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!i||i==="undefined")&&e.domain!=="localhost"&&Tt("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),e.secure||Xm();const n=e.scheme==="ws"||e.scheme==="wss";return{repoInfo:new oc(e.host,e.secure,i,n,t,"",i!==e.subdomain),path:new P(e.pathString)}},$v=function(s){let t="",e="",i="",n="",r="",o=!0,h="https",a=443;if(typeof s=="string"){let l=s.indexOf("//");l>=0&&(h=s.substring(0,l-1),s=s.substring(l+2));let c=s.indexOf("/");c===-1&&(c=s.length);let u=s.indexOf("?");u===-1&&(u=s.length),t=s.substring(0,Math.min(c,u)),c<u&&(n=zv(s.substring(c,u)));const d=Hv(s.substring(Math.min(s.length,u)));l=t.indexOf(":"),l>=0?(o=h==="https"||h==="wss",a=parseInt(t.substring(l+1),10)):l=t.length;const f=t.slice(0,l);if(f.toLowerCase()==="localhost")e="localhost";else if(f.split(".").length<=2)e=f;else{const p=t.indexOf(".");i=t.substring(0,p).toLowerCase(),e=t.substring(p+1),r=i}"ns"in d&&(r=d.ns)}return{host:t,port:a,domain:e,subdomain:i,secure:o,scheme:h,pathString:n,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kv{constructor(t,e,i,n){this.eventType=t,this.eventRegistration=e,this.snapshot=i,this.prevName=n}getPath(){const t=this.snapshot.ref;return this.eventType==="value"?t._path:t.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+z(this.snapshot.exportVal())}}class Gv{constructor(t,e,i){this.eventRegistration=t,this.error=e,this.path=i}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qv{constructor(t,e){this.snapshotCallback=t,this.cancelCallback=e}onValue(t,e){this.snapshotCallback.call(null,t,e)}onCancel(t){return v(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,t)}get hasCancelCallback(){return!!this.cancelCallback}matches(t){return this.snapshotCallback===t.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===t.snapshotCallback.userCallback&&this.snapshotCallback.context===t.snapshotCallback.context}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wo{constructor(t,e,i,n){this._repo=t,this._path=e,this._queryParams=i,this._orderByCalled=n}get key(){return M(this._path)?null:Kr(this._path)}get ref(){return new Ht(this._repo,this._path)}get _queryIdentifier(){const t=Lh(this._queryParams),e=Wr(t);return e==="{}"?"default":e}get _queryObject(){return Lh(this._queryParams)}isEqual(t){if(t=tt(t),!(t instanceof wo))return!1;const e=this._repo===t._repo,i=Gr(this._path,t._path),n=this._queryIdentifier===t._queryIdentifier;return e&&i&&n}toJSON(){return this.toString()}toString(){return this._repo.toString()+xg(this._path)}}class Ht extends wo{constructor(t,e){super(t,e,new Yr,!1)}get parent(){const t=mc(this._path);return t===null?null:new Ht(this._repo,t)}get root(){let t=this;for(;t.parent!==null;)t=t.parent;return t}}class Ds{constructor(t,e,i){this._node=t,this.ref=e,this._index=i}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(t){const e=new P(t),i=_r(this.ref,t);return new Ds(this._node.getChild(e),i,L)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(t){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(i,n)=>t(new Ds(n,_r(this.ref,i),L)))}hasChild(t){const e=new P(t);return!this._node.getChild(e).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function zi(s,t){return s=tt(s),s._checkNotDeleted("ref"),t!==void 0?_r(s._root,t):s._root}function _r(s,t){return s=tt(s),T(s._path)===null?Sv("child","path",t):Gc("child","path",t),new Ht(s._repo,O(s._path,t))}function Qv(s){return qc("remove",s._path),tu(s,null)}function tu(s,t){s=tt(s),qc("set",s._path),bv("set",t,s._path);const e=new We;return Ov(s._repo,s._path,t,null,e.wrapCallback(()=>{})),e.promise}function jv(s,t){Ev("update",t,s._path);const e=new We;return Lv(s._repo,s._path,t,e.wrapCallback(()=>{})),e.promise}class bo{constructor(t){this.callbackContext=t}respondsTo(t){return t==="value"}createEvent(t,e){const i=e._queryParams.getIndex();return new Kv("value",this,new Ds(t.snapshotNode,new Ht(e._repo,e._path),i))}getEventRunner(t){return t.getEventType()==="cancel"?()=>this.callbackContext.onCancel(t.error):()=>this.callbackContext.onValue(t.snapshot,null)}createCancelEvent(t,e){return this.callbackContext.hasCancelCallback?new Gv(this,t,e):null}matches(t){return t instanceof bo?!t.callbackContext||!this.callbackContext?!0:t.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function Yv(s,t,e,i,n){const r=new qv(e,void 0),o=new bo(r);return Fv(s._repo,s,o),()=>Bv(s._repo,s,o)}function eu(s,t,e,i){return Yv(s,"value",t)}K_(Ht);X_(Ht);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xv="FIREBASE_DATABASE_EMULATOR_HOST",vr={};let Jv=!1;function Zv(s,t,e,i){const n=t.lastIndexOf(":"),r=t.substring(0,n),o=xi(r);s.repoInfo_=new oc(t,o,s.repoInfo_.namespace,s.repoInfo_.webSocketOnly,s.repoInfo_.nodeAdmin,s.repoInfo_.persistenceKey,s.repoInfo_.includeNamespaceInQueryParams,!0,e),i&&(s.authTokenProvider_=i)}function ty(s,t,e,i,n){let r=i||s.options.databaseURL;r===void 0&&(s.options.projectId||Tt("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),K("Using default host for project ",s.options.projectId),r=`${s.options.projectId}-default-rtdb.firebaseio.com`);let o=Yh(r,n),h=o.repoInfo,a;typeof process<"u"&&_h&&(a=_h[Xv]),a?(r=`http://${a}?ns=${h.namespace}`,o=Yh(r,n),h=o.repoInfo):o.repoInfo.secure;const l=new hg(s.name,s.options,t);Tv("Invalid Firebase Database URL",o),M(o.path)||Tt("Database URL must point to the root of a Firebase Database (not including a child path).");const c=iy(h,s,l,new og(s,e));return new sy(c,s)}function ey(s,t){const e=vr[t];(!e||e[s.key]!==s)&&Tt(`Database ${t}(${s.repoInfo_}) has already been deleted.`),Uv(s),delete e[s.key]}function iy(s,t,e,i){let n=vr[t.name];n||(n={},vr[t.name]=n);let r=n[s.toURLString()];return r&&Tt("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new Nv(s,Jv,e,i),n[s.toURLString()]=r,r}class sy{constructor(t,e){this._repoInternal=t,this.app=e,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(Pv(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Ht(this._repo,R())),this._rootInternal}_delete(){return this._rootInternal!==null&&(ey(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(t){this._rootInternal===null&&Tt("Cannot call "+t+" on a deleted database.")}}function ny(s=al(),t){const e=Nr(s,"database").getImmediate({identifier:t});if(!e._instanceStarted){const i=Xu("database");i&&ry(e,...i)}return e}function ry(s,t,e,i={}){s=tt(s),s._checkNotDeleted("useEmulator");const n=`${t}:${e}`,r=s._repoInternal;if(s._instanceStarted){if(n===s._repoInternal.repoInfo_.host&&Jt(i,r.repoInfo_.emulatorOptions))return;Tt("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)i.mockUserToken&&Tt('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new cs(cs.OWNER);else if(i.mockUserToken){const h=typeof i.mockUserToken=="string"?i.mockUserToken:Ju(i.mockUserToken,s.app.options.projectId);o=new cs(h)}xi(t)&&nl(t),Zv(r,n,i,o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oy(s){Km(He),Ae(new Zt("database",(t,{instanceIdentifier:e})=>{const i=t.getProvider("app").getImmediate(),n=t.getProvider("auth-internal"),r=t.getProvider("app-check-internal");return ty(i,n,r,e)},"PUBLIC").setMultipleInstances(!0)),Ft(vh,yh,s),Ft(vh,yh,"esm2020")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */St.prototype.simpleListen=function(s,t){this.sendRequest("q",{p:s},t)};St.prototype.echo=function(s,t){this.sendRequest("echo",{d:s},t)};oy();const D={},us={apiKey:(D==null?void 0:D.VITE_FIREBASE_API_KEY)||"",authDomain:(D==null?void 0:D.VITE_FIREBASE_AUTH_DOMAIN)||"",databaseURL:(D==null?void 0:D.VITE_FIREBASE_DATABASE_URL)||"",projectId:(D==null?void 0:D.VITE_FIREBASE_PROJECT_ID)||"",storageBucket:(D==null?void 0:D.VITE_FIREBASE_STORAGE_BUCKET)||"",messagingSenderId:(D==null?void 0:D.VITE_FIREBASE_MESSAGING_SENDER_ID)||"",appId:(D==null?void 0:D.VITE_FIREBASE_APP_ID)||""};function iu(){return!!(us.apiKey&&us.databaseURL&&us.projectId)}const Co="sgse_rooms_v1",hy="sgse_realtime_sync_v1";let si=null,Xh=null,Jh=null,kn=null;function Zb(){return iu()?"firebase":"local"}function Zh(s="SG"){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let i=0;i<4;i+=1)e+=t[Math.floor(Math.random()*t.length)];return`${s}-${e}`}function tC(){try{const s=window.sessionStorage.getItem("sgse_room_code");if(s)return s;const t=Zh();return window.sessionStorage.setItem("sgse_room_code",t),t}catch{return Zh()}}function ay(s="CMD"){return`${s}-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function $t(){return iu()?(si||(si=Ko().length>0?Ko()[0]:hl(us),Xh=$m(si),Jh=ny(si)),{app:si,auth:Xh,db:Jh}):null}function su(){return typeof BroadcastChannel>"u"?null:(kn||(kn=new BroadcastChannel(hy)),kn)}function Te(){try{const s=window.localStorage.getItem(Co);return s?JSON.parse(s):{}}catch{return{}}}function Eo(s){var t;try{window.localStorage.setItem(Co,JSON.stringify(s))}catch{}(t=su())==null||t.postMessage({type:"ROOMS_UPDATED",at:Date.now()})}function nu(s){const t=su(),e=n=>{var r;((r=n==null?void 0:n.data)==null?void 0:r.type)==="ROOMS_UPDATED"&&s(Te())},i=n=>{n.key===Co&&s(Te())};return t==null||t.addEventListener("message",e),window.addEventListener("storage",i),s(Te()),()=>{t==null||t.removeEventListener("message",e),window.removeEventListener("storage",i)}}function eC(s,t,e={}){var n,r,o;const i=t.paused?"PAUSED":t.phase==="LOBBY"?"LOBBY":t.phase==="GAME_OVER"?"FINISHED":"ACTIVE";return{metadata:{roomCode:s,status:i,createdAt:e.createdAt||Date.now(),lastActiveAt:Date.now(),adminId:e.adminId||null},companies:t.companies,gameState:{phase:t.phase,round:t.round,activeCompany:t.activeCompany,primaryCompany:t.primaryCompany,paused:!!t.paused,questionId:t.questionId,questionAttempts:t.questionAttempts,scheduledMarketRate:t.scheduledMarketRate??null,winnerId:t.winnerId},market:{currentIndex:t.market.currentIndex,previousIndex:t.market.previousIndex,candles:t.market.candles},pendingTrades:t.pendingTrades||[],history:{answers:(((n=t.history)==null?void 0:n.answers)||[]).slice(0,20),transactions:(((r=t.history)==null?void 0:r.transactions)||[]).slice(0,20),bankruptcies:(((o=t.history)==null?void 0:o.bankruptcies)||[]).slice(0,10)}}}async function iC(s,t){const e=$t();if(e){const r=zi(e.db,`rooms/${s}`);await jv(r,t);return}const i=Te(),n=i[s]||{};i[s]={...n,...t,metadata:{...n.metadata||{},...t.metadata||{},roomCode:s,lastActiveAt:Date.now()}},Eo(i)}function sC(s,t){const e=$t();if(e){const n=zi(e.db,`rooms/${s}/commands/lastCommand`);return eu(n,r=>{const o=r.val();o&&o.eventId&&t(o)})}let i=null;return nu(n=>{var o,h;const r=(h=(o=n[s])==null?void 0:o.commands)==null?void 0:h.lastCommand;r&&r.eventId&&r.eventId!==i&&(i=r.eventId,t(r))})}function nC(s){const t=$t();if(t){const e=zi(t.db,"rooms");return eu(e,i=>{const n=i.val()||{},r=Object.entries(n).map(([o,h])=>{var a;return{roomCode:((a=h==null?void 0:h.metadata)==null?void 0:a.roomCode)||o,...h}}).sort((o,h)=>{var a,l;return(((a=h.metadata)==null?void 0:a.lastActiveAt)||0)-(((l=o.metadata)==null?void 0:l.lastActiveAt)||0)});s(r)})}return nu(e=>{const i=Object.entries(e).map(([n,r])=>{var o;return{roomCode:((o=r==null?void 0:r.metadata)==null?void 0:o.roomCode)||n,...r}}).sort((n,r)=>{var o,h;return(((o=r.metadata)==null?void 0:o.lastActiveAt)||0)-(((h=n.metadata)==null?void 0:h.lastActiveAt)||0)});s(i)})}async function rC(s,t,e=null,i=null){const n={eventId:ay(t),type:t,payload:e,sentAt:Date.now(),adminId:i},r=$t();if(r){const h=zi(r.db,`rooms/${s}/commands/lastCommand`);return await tu(h,n),n}const o=Te();return o[s]||(o[s]={metadata:{roomCode:s,status:"LOBBY",createdAt:Date.now(),lastActiveAt:Date.now()}}),o[s].commands={lastCommand:n},o[s].metadata={...o[s].metadata||{},lastActiveAt:Date.now(),adminId:i||"local-admin"},Eo(o),n}async function oC(s){const t=$t();if(t){await Qv(zi(t.db,`rooms/${s}`));return}const e=Te();delete e[s],Eo(e)}function hC(s){const t=$t();return t?Mp(t.auth,s):(s(null),()=>{})}async function aC(s,t){const e=$t();if(!e)throw new Error("Chưa cấu hình Firebase (.env.local).");return(await Sp(e.auth,s,t)).user}async function lC(){const s=$t();s&&await Rp(s.auth)}const cC=[{id:"Q001",category:"Tài chính",question:'Trong thị trường chứng khoán, "Bull Market" (thị trường con bò) chỉ xu hướng nào?',answers:{A:"Thị trường đi ngang trong biên độ hẹp",B:"Thị trường có xu hướng tăng giá kéo dài",C:"Thị trường sụt giảm mạnh liên tiếp",D:"Thị trường ngừng giao dịch khẩn cấp"},correctAnswer:"B",explanation:"Bull Market (bò húc lên) dùng để mô tả giai đoạn giá cổ phiếu tăng trưởng lạc quan.",used:!1},{id:"Q002",category:"Kinh tế",question:"Lạm phát tăng cao thường làm ảnh hưởng thế nào đến sức mua của đồng tiền?",answers:{A:"Sức mua tăng mạnh",B:"Sức mua không thay đổi",C:"Sức mua giảm đi",D:"Đồng tiền tự động chuyển thành vàng"},correctAnswer:"C",explanation:"Khi lạm phát tăng, cùng một số tiền sẽ mua được ít hàng hóa và dịch vụ hơn.",used:!1},{id:"Q003",category:"Chứng khoán",question:"Chỉ số VN-Index đại diện cho biến động giá cổ phiếu trên sàn giao dịch nào?",answers:{A:"Sở Giao dịch Chứng khoán TP.HCM (HOSE)",B:"Sở Giao dịch Chứng khoán Hà Nội (HNX)",C:"Thị trường UPCoM",D:"Sàn giao dịch hàng hóa Việt Nam"},correctAnswer:"A",explanation:"VN-Index đo lường xu hướng biến động giá của tất cả cổ phiếu niêm yết trên sàn HOSE.",used:!1},{id:"Q004",category:"Công nghệ AI",question:"Trong giao dịch tài chính hiện đại, đòn bẩy (leverage) ×10 mang ý nghĩa gì?",answers:{A:"Khóa tài khoản trong 10 lượt",B:"Giảm rủi ro xuống còn 1/10",C:"Khuếch đại cả lãi lẫn lỗ gấp 10 lần biến động thị trường",D:"Đảm bảo chắc chắn lãi 10% mỗi lượt"},correctAnswer:"C",explanation:"Đòn bẩy là con dao hai lưỡi: nhân 10 lần lợi nhuận nhưng cũng nhân 10 lần thua lỗ.",used:!1},{id:"Q005",category:"Toán học",question:"Một công ty có 1.000 đ, trả lời sai bị trừ 25% tài sản hiện tại thì còn lại bao nhiêu?",answers:{A:"700 đ",B:"750 đ",C:"800 đ",D:"650 đ"},correctAnswer:"B",explanation:"25% của 1.000 đ là 250 đ, nên số dư còn lại là 1.000 - 250 = 750 đ.",used:!1},{id:"Q006",category:"Chứng khoán",question:"Trong quy tắc của Sài Gòn Stock Exchange, lệnh BÁN (Short) mang lại lợi nhuận khi nào?",answers:{A:"Khi thị trường giảm giá",B:"Khi thị trường tăng giá",C:"Khi thị trường đứng yên tuyệt đối",D:"Không bao giờ có lợi nhuận"},correctAnswer:"A",explanation:"Với D = -1, khi tỷ lệ biến động R âm (giá giảm), tích R × D dương nên công ty có lãi.",used:!1},{id:"Q007",category:"Kinh tế",question:"Đa dạng hóa danh mục đầu tư giúp nhà đầu tư đạt mục tiêu chính nào?",answers:{A:"Loại bỏ hoàn toàn mọi khoản thuế",B:"Tăng phí giao dịch tối đa",C:"Phân tán rủi ro giữa nhiều tài sản khác nhau",D:"Chắc chắn giàu lên sau 1 ngày"},correctAnswer:"C",explanation:'"Không bỏ tất cả trứng vào một giỏ" giúp giảm tác động khi một tài sản giảm giá.',used:!1},{id:"Q008",category:"Tài chính",question:"Cổ tức (Dividend) là gì?",answers:{A:"Khoản nợ công ty vay ngân hàng",B:"Phần lợi nhuận sau thuế được chia cho cổ đông",C:"Tiền phạt khi cổ phiếu giảm sàn",D:"Lệ phí mở tài khoản chứng khoán"},correctAnswer:"B",explanation:"Cổ tức là phần lợi nhuận công ty phân phối lại cho cổ đông bằng tiền mặt hoặc cổ phiếu.",used:!1},{id:"Q009",type:"MCQ",category:"Công nghệ AI",question:"Biểu đồ nến Nhật (Candlestick) thể hiện 4 mức giá nào của một phiên giao dịch?",answers:{A:"Mở cửa, Đóng cửa, Cao nhất, Thấp nhất",B:"Mua vào, Bán ra, Trung bình, Lợi nhuận",C:"Hôm qua, Hôm nay, Ngày mai, Tuần sau",D:"Thuế, Phí, Vốn điều lệ, Dư nợ"},correctAnswer:"A",explanation:"Mỗi cây nến biểu diễn bộ giá OHLC: Open, High, Low và Close.",used:!1},{id:"Q010",type:"TF",category:"Chứng khoán",question:"Xét các phát biểu sau về thị trường chứng khoán Việt Nam (chọn Đúng hoặc Sai cho từng ý):",answers:{A:"VN-Index đại diện cho các cổ phiếu niêm yết trên sàn HOSE.",B:"Khi thị trường tăng giá, lệnh MUA (Long) mang lại lợi nhuận dương.",C:"Cổ tức là phần lợi nhuận sau thuế được chia cho cổ đông.",D:"Thị trường con bò (Bull Market) chỉ xu hướng giá giảm mạnh liên tiếp."},correctAnswers:{A:!0,B:!0,C:!0,D:!1},explanation:"3 ý đầu Đúng; ý D Sai vì Bull Market là thị trường tăng giá (Bear Market mới là giảm giá).",used:!1},{id:"Q011",type:"TF",category:"Tài chính",question:"Xét các phát biểu sau về đòn bẩy tài chính và quản trị rủi ro:",answers:{A:"Đòn bẩy ×10 khuếch đại cả lợi nhuận lẫn thua lỗ gấp 10 lần.",B:"Bỏ toàn bộ vốn vào 1 cổ phiếu duy nhất là cách tốt nhất để giảm rủi ro.",C:"Đa dạng hóa danh mục giúp phân tán rủi ro giữa nhiều tài sản.",D:"Dùng đòn bẩy cao luôn đảm bảo chắc chắn có lãi."},correctAnswers:{A:!0,B:!1,C:!0,D:!1},explanation:"A và C Đúng; B và D Sai (2 Đúng – 2 Sai).",used:!1},{id:"Q012",type:"TF",category:"Kinh tế",question:"Xét các phát biểu sau về lạm phát và sức mua đồng tiền:",answers:{A:"Lạm phát tăng cao làm sức mua của đồng tiền tăng mạnh.",B:"Cùng một số tiền khi có lạm phát sẽ mua được ít hàng hóa hơn.",C:"Lạm phát không bao giờ ảnh hưởng đến giá cả hàng hóa.",D:"Khi lạm phát tăng, tiền mặt luôn sinh lời gấp đôi."},correctAnswers:{A:!1,B:!0,C:!1,D:!1},explanation:"Chỉ ý B Đúng (1 Đúng – 3 Sai): lạm phát làm giảm sức mua của tiền.",used:!1},{id:"Q013",type:"TF",category:"Phân tích kỹ thuật",question:"Xét các phát biểu sau về biểu đồ nến Nhật (Candlestick):",answers:{A:"Mỗi cây nến thể hiện 4 mức giá: Mở cửa, Đóng cửa, Cao nhất, Thấp nhất.",B:"Nến xanh (tăng) có giá đóng cửa cao hơn giá mở cửa.",C:"Nến đỏ (giảm) có giá đóng cửa thấp hơn giá mở cửa.",D:"Bóng nến (râu nến) thể hiện vùng giá cao nhất và thấp nhất trong phiên."},correctAnswers:{A:!0,B:!0,C:!0,D:!0},explanation:"Cả 4 phát biểu đều chính xác (4 Đúng – 0 Sai).",used:!1}];function A(s){var t=s.width,e=s.height;if(t<0)throw new Error("Negative width is not allowed for Size");if(e<0)throw new Error("Negative height is not allowed for Size");return{width:t,height:e}}function Xt(s,t){return s.width===t.width&&s.height===t.height}var ly=(function(){function s(t){var e=this;this._resolutionListener=function(){return e._onResolutionChanged()},this._resolutionMediaQueryList=null,this._observers=[],this._window=t,this._installResolutionListener()}return s.prototype.dispose=function(){this._uninstallResolutionListener(),this._window=null},Object.defineProperty(s.prototype,"value",{get:function(){return this._window.devicePixelRatio},enumerable:!1,configurable:!0}),s.prototype.subscribe=function(t){var e=this,i={next:t};return this._observers.push(i),{unsubscribe:function(){e._observers=e._observers.filter(function(n){return n!==i})}}},s.prototype._installResolutionListener=function(){if(this._resolutionMediaQueryList!==null)throw new Error("Resolution listener is already installed");var t=this._window.devicePixelRatio;this._resolutionMediaQueryList=this._window.matchMedia("all and (resolution: ".concat(t,"dppx)")),this._resolutionMediaQueryList.addListener(this._resolutionListener)},s.prototype._uninstallResolutionListener=function(){this._resolutionMediaQueryList!==null&&(this._resolutionMediaQueryList.removeListener(this._resolutionListener),this._resolutionMediaQueryList=null)},s.prototype._reinstallResolutionListener=function(){this._uninstallResolutionListener(),this._installResolutionListener()},s.prototype._onResolutionChanged=function(){var t=this;this._observers.forEach(function(e){return e.next(t._window.devicePixelRatio)}),this._reinstallResolutionListener()},s})();function cy(s){return new ly(s)}var uy=(function(){function s(t,e,i){var n;this._canvasElement=null,this._bitmapSizeChangedListeners=[],this._suggestedBitmapSize=null,this._suggestedBitmapSizeChangedListeners=[],this._devicePixelRatioObservable=null,this._canvasElementResizeObserver=null,this._canvasElement=t,this._canvasElementClientSize=A({width:this._canvasElement.clientWidth,height:this._canvasElement.clientHeight}),this._transformBitmapSize=e??(function(r){return r}),this._allowResizeObserver=(n=i==null?void 0:i.allowResizeObserver)!==null&&n!==void 0?n:!0,this._chooseAndInitObserver()}return s.prototype.dispose=function(){var t,e;if(this._canvasElement===null)throw new Error("Object is disposed");(t=this._canvasElementResizeObserver)===null||t===void 0||t.disconnect(),this._canvasElementResizeObserver=null,(e=this._devicePixelRatioObservable)===null||e===void 0||e.dispose(),this._devicePixelRatioObservable=null,this._suggestedBitmapSizeChangedListeners.length=0,this._bitmapSizeChangedListeners.length=0,this._canvasElement=null},Object.defineProperty(s.prototype,"canvasElement",{get:function(){if(this._canvasElement===null)throw new Error("Object is disposed");return this._canvasElement},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"canvasElementClientSize",{get:function(){return this._canvasElementClientSize},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"bitmapSize",{get:function(){return A({width:this.canvasElement.width,height:this.canvasElement.height})},enumerable:!1,configurable:!0}),s.prototype.resizeCanvasElement=function(t){this._canvasElementClientSize=A(t),this.canvasElement.style.width="".concat(this._canvasElementClientSize.width,"px"),this.canvasElement.style.height="".concat(this._canvasElementClientSize.height,"px"),this._invalidateBitmapSize()},s.prototype.subscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners.push(t)},s.prototype.unsubscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners=this._bitmapSizeChangedListeners.filter(function(e){return e!==t})},Object.defineProperty(s.prototype,"suggestedBitmapSize",{get:function(){return this._suggestedBitmapSize},enumerable:!1,configurable:!0}),s.prototype.subscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners.push(t)},s.prototype.unsubscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners=this._suggestedBitmapSizeChangedListeners.filter(function(e){return e!==t})},s.prototype.applySuggestedBitmapSize=function(){if(this._suggestedBitmapSize!==null){var t=this._suggestedBitmapSize;this._suggestedBitmapSize=null,this._resizeBitmap(t),this._emitSuggestedBitmapSizeChanged(t,this._suggestedBitmapSize)}},s.prototype._resizeBitmap=function(t){var e=this.bitmapSize;Xt(e,t)||(this.canvasElement.width=t.width,this.canvasElement.height=t.height,this._emitBitmapSizeChanged(e,t))},s.prototype._emitBitmapSizeChanged=function(t,e){var i=this;this._bitmapSizeChangedListeners.forEach(function(n){return n.call(i,t,e)})},s.prototype._suggestNewBitmapSize=function(t){var e=this._suggestedBitmapSize,i=A(this._transformBitmapSize(t,this._canvasElementClientSize)),n=Xt(this.bitmapSize,i)?null:i;e===null&&n===null||e!==null&&n!==null&&Xt(e,n)||(this._suggestedBitmapSize=n,this._emitSuggestedBitmapSizeChanged(e,n))},s.prototype._emitSuggestedBitmapSizeChanged=function(t,e){var i=this;this._suggestedBitmapSizeChangedListeners.forEach(function(n){return n.call(i,t,e)})},s.prototype._chooseAndInitObserver=function(){var t=this;if(!this._allowResizeObserver){this._initDevicePixelRatioObservable();return}fy().then(function(e){return e?t._initResizeObserver():t._initDevicePixelRatioObservable()})},s.prototype._initDevicePixelRatioObservable=function(){var t=this;if(this._canvasElement!==null){var e=ta(this._canvasElement);if(e===null)throw new Error("No window is associated with the canvas");this._devicePixelRatioObservable=cy(e),this._devicePixelRatioObservable.subscribe(function(){return t._invalidateBitmapSize()}),this._invalidateBitmapSize()}},s.prototype._invalidateBitmapSize=function(){var t,e;if(this._canvasElement!==null){var i=ta(this._canvasElement);if(i!==null){var n=(e=(t=this._devicePixelRatioObservable)===null||t===void 0?void 0:t.value)!==null&&e!==void 0?e:i.devicePixelRatio,r=this._canvasElement.getClientRects(),o=r[0]!==void 0?py(r[0],n):A({width:this._canvasElementClientSize.width*n,height:this._canvasElementClientSize.height*n});this._suggestNewBitmapSize(o)}}},s.prototype._initResizeObserver=function(){var t=this;this._canvasElement!==null&&(this._canvasElementResizeObserver=new ResizeObserver(function(e){var i=e.find(function(o){return o.target===t._canvasElement});if(!(!i||!i.devicePixelContentBoxSize||!i.devicePixelContentBoxSize[0])){var n=i.devicePixelContentBoxSize[0],r=A({width:n.inlineSize,height:n.blockSize});t._suggestNewBitmapSize(r)}}),this._canvasElementResizeObserver.observe(this._canvasElement,{box:"device-pixel-content-box"}))},s})();function dy(s,t){return new uy(s,t.transform,t.options)}function ta(s){return s.ownerDocument.defaultView}function fy(){return new Promise(function(s){var t=new ResizeObserver(function(e){s(e.every(function(i){return"devicePixelContentBoxSize"in i})),t.disconnect()});t.observe(document.body,{box:"device-pixel-content-box"})}).catch(function(){return!1})}function py(s,t){return A({width:Math.round(s.left*t+s.width*t)-Math.round(s.left*t),height:Math.round(s.top*t+s.height*t)-Math.round(s.top*t)})}var my=(function(){function s(t,e,i){if(e.width===0||e.height===0)throw new TypeError("Rendering target could only be created on a media with positive width and height");if(this._mediaSize=e,i.width===0||i.height===0)throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");this._bitmapSize=i,this._context=t}return s.prototype.useMediaCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),this._context.scale(this._horizontalPixelRatio,this._verticalPixelRatio),t({context:this._context,mediaSize:this._mediaSize})}finally{this._context.restore()}},s.prototype.useBitmapCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),t({context:this._context,mediaSize:this._mediaSize,bitmapSize:this._bitmapSize,horizontalPixelRatio:this._horizontalPixelRatio,verticalPixelRatio:this._verticalPixelRatio})}finally{this._context.restore()}},Object.defineProperty(s.prototype,"_horizontalPixelRatio",{get:function(){return this._bitmapSize.width/this._mediaSize.width},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"_verticalPixelRatio",{get:function(){return this._bitmapSize.height/this._mediaSize.height},enumerable:!1,configurable:!0}),s})();function oe(s,t){var e=s.canvasElementClientSize;if(e.width===0||e.height===0)return null;var i=s.bitmapSize;if(i.width===0||i.height===0)return null;var n=s.canvasElement.getContext("2d",t);return n===null?null:new my(n,e,i)}/*!
 * @license
 * TradingView Lightweight Charts™ v5.4.0
 * Copyright (c) 2026 TradingView, Inc.
 * Licensed under Apache License 2.0 https://www.apache.org/licenses/LICENSE-2.0
 */const ru={title:"",visible:!0,hitTestTolerance:3,lastValueVisible:!0,priceLineVisible:!0,priceLineSource:0,priceLineWidth:1,priceLineColor:"",priceLineStyle:2,baseLineVisible:!0,baseLineWidth:1,baseLineColor:"#B2B5BE",baseLineStyle:0,priceFormat:{type:"price",precision:2,minMove:.01}};var ea,mi;function Fe(s,t){const e=(function(i,n){switch(i){case 0:default:return[];case 1:return[n,n];case 2:return[2*n,2*n];case 3:return[6*n,6*n];case 4:return[n,4*n]}})(t,s.lineWidth);return s.setLineDash(e),e}function ou(s,t,e,i){s.beginPath();const n=s.lineWidth%2?.5:0;s.moveTo(e,t+n),s.lineTo(i,t+n),s.stroke()}function $(s,t){if(!s)throw new Error("Assertion failed"+(t?": "+t:""))}function Z(s){if(s===void 0)throw new Error("Value is undefined");return s}function _(s){if(s===null)throw new Error("Value is null");return s}function Lt(s){return _(Z(s))}(function(s){s[s.Simple=0]="Simple",s[s.WithSteps=1]="WithSteps",s[s.Curved=2]="Curved"})(ea||(ea={})),(function(s){s[s.Solid=0]="Solid",s[s.Dotted=1]="Dotted",s[s.Dashed=2]="Dashed",s[s.LargeDashed=3]="LargeDashed",s[s.SparseDotted=4]="SparseDotted"})(mi||(mi={}));class F{constructor(){this.t=[]}i(t,e,i){const n={h:t,l:e,o:i===!0};this.t.push(n)}_(t){const e=this.t.findIndex(i=>t===i.h);e>-1&&this.t.splice(e,1)}u(t){this.t=this.t.filter(e=>e.l!==t)}p(t,e,i){const n=[...this.t];this.t=this.t.filter(r=>!r.o),n.forEach(r=>r.h(t,e,i))}v(){return this.t.length>0}m(){this.t=[]}}function ia(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function et(s,...t){for(const e of t)for(const i in e){if(e[i]===void 0||!Object.prototype.hasOwnProperty.call(e,i)||["__proto__","constructor","prototype"].includes(i))continue;const n=e[i],r=Object.prototype.hasOwnProperty.call(s,i)?s[i]:void 0;ia(n)&&ia(r)?et(r,n):s[i]=n}return s}function Be(s){return typeof s=="number"&&isFinite(s)}function Pi(s){return typeof s=="number"&&s%1==0}function Hi(s){return typeof s=="string"}function ji(s){return typeof s=="boolean"}function Ct(s){const t=s;if(!t||typeof t!="object")return t;let e,i,n;for(i in e=Array.isArray(t)?[]:{},t)Object.prototype.hasOwnProperty.call(t,i)&&(n=t[i],e[i]=n&&typeof n=="object"?Ct(n):n);return e}function sa(s){return s!==null}function yr(s){return s===null?void 0:s}const hu="-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif";function Fs(s,t,e){return t===void 0&&(t=hu),`${e=e!==void 0?`${e} `:""}${s}px ${t}`}class gy{constructor(t){this.M={S:1,C:5,P:NaN,k:"",T:"",R:"",D:"",V:0,I:0,B:0,A:0,L:0},this.O=t}N(){const t=this.M,e=this.F(),i=this.W();return t.P===e&&t.T===i||(t.P=e,t.T=i,t.k=Fs(e,i),t.A=2.5/12*e,t.V=t.A,t.I=e/12*t.C,t.B=e/12*t.C,t.L=0),t.R=this.H(),t.D=this.U(),this.M}H(){return this.O.N().layout.textColor}U(){return this.O.$()}F(){return this.O.N().layout.fontSize}W(){return this.O.N().layout.fontFamily}}function xn(s){return s<0?0:s>255?255:Math.round(s)||0}function na(s){return .199*s[0]+.687*s[1]+.114*s[2]}class _y{constructor(t,e){this.j=new Map,this.q=t,e&&(this.j=e)}Y(t,e){if(t==="transparent")return t;const i=this.K(t),n=i[3];return`rgba(${i[0]}, ${i[1]}, ${i[2]}, ${e*n})`}Z(t){const e=this.K(t);return{G:`rgb(${e[0]}, ${e[1]}, ${e[2]})`,X:na(e)>160?"black":"white"}}J(t){return na(this.K(t))}tt(t,e,i){const[n,r,o,h]=this.K(t),[a,l,c,u]=this.K(e),d=[xn(n+i*(a-n)),xn(r+i*(l-r)),xn(o+i*(c-o)),(f=h+i*(u-h),f<=0||f>1?Math.min(Math.max(f,0),1):Math.round(1e4*f)/1e4)];var f;return`rgba(${d[0]}, ${d[1]}, ${d[2]}, ${d[3]})`}K(t){const e=this.j.get(t);if(e)return e;const i=(function(o){const h=document.createElement("div");h.style.display="none",document.body.appendChild(h),h.style.color=o;const a=window.getComputedStyle(h).color;return document.body.removeChild(h),a})(t),n=i.match(/^rgba?\s*\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d*\.?\d+))?\)$/);if(!n){if(this.q.length)for(const o of this.q){const h=o(t);if(h)return this.j.set(t,h),h}throw new Error(`Failed to parse color: ${t}`)}const r=[parseInt(n[1],10),parseInt(n[2],10),parseInt(n[3],10),n[4]?parseFloat(n[4]):1];return this.j.set(t,r),r}}class vy{constructor(){this.it=[]}nt(t){this.it=t}st(t,e,i){this.it.forEach(n=>{n.st(t,e,i)})}}class je{st(t,e,i){t.useBitmapCoordinateSpace(n=>this.et(n,e,i))}}class yy extends je{constructor(){super(...arguments),this.rt=null}ht(t){this.rt=t}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){if(this.rt===null||this.rt.lt===null)return;const n=this.rt.lt,r=this.rt,o=Math.max(1,Math.floor(e))%2/2,h=a=>{t.beginPath();for(let l=n.to-1;l>=n.from;--l){const c=r.ot[l],u=Math.round(c._t*e)+o,d=c.ut*i,f=a*i+o;t.moveTo(u,d),t.arc(u,d,f,0,2*Math.PI)}t.fill()};r.ct>0&&(t.fillStyle=r.dt,h(r.ft+r.ct)),t.fillStyle=r.vt,h(r.ft)}}function wy(){return{ot:[{_t:0,ut:0,wt:0,Mt:0}],vt:"",dt:"",ft:0,ct:0,lt:null}}const by={from:0,to:1};class Cy{constructor(t,e,i){this.gt=new vy,this.bt=[],this.St=[],this.xt=!0,this.O=t,this.Ct=e,this.yt=i,this.gt.nt(this.bt)}Pt(t){this.kt(),this.xt=!0}Tt(){return this.xt&&(this.Rt(),this.xt=!1),this.gt}kt(){const t=this.yt.Dt();t.length!==this.bt.length&&(this.St=t.map(wy),this.bt=this.St.map(e=>{const i=new yy;return i.ht(e),i}),this.gt.nt(this.bt))}Rt(){const t=this.Ct.N().mode===2||!this.Ct.Vt(),e=this.yt.It(),i=this.Ct.Bt(),n=this.O.At();this.kt(),e.forEach((r,o)=>{const h=this.St[o],a=r.Et(i),l=r.Lt();!t&&a!==null&&r.Vt()&&l!==null?(h.vt=a.Ot,h.ft=a.ft,h.ct=a.zt,h.ot[0].Mt=a.Mt,h.ot[0].ut=r.Ft().Nt(a.Mt,l.Wt),h.dt=a.Ht??this.O.Ut(h.ot[0].ut/r.Ft().$t()),h.ot[0].wt=i,h.ot[0]._t=n.jt(i),h.lt=by):h.lt=null})}}class Ey extends je{constructor(t){super(),this.qt=t}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null)return;const r=this.qt.Yt.Vt,o=this.qt.Kt.Vt;if(!r&&!o)return;const h=Math.round(this.qt._t*i),a=Math.round(this.qt.ut*n);t.lineCap="butt",r&&h>=0&&(t.lineWidth=Math.floor(this.qt.Yt.ct*i),t.strokeStyle=this.qt.Yt.R,t.fillStyle=this.qt.Yt.R,Fe(t,this.qt.Yt.Zt),(function(l,c,u,d){l.beginPath();const f=l.lineWidth%2?.5:0;l.moveTo(c+f,u),l.lineTo(c+f,d),l.stroke()})(t,h,0,e.height)),o&&a>=0&&(t.lineWidth=Math.floor(this.qt.Kt.ct*n),t.strokeStyle=this.qt.Kt.R,t.fillStyle=this.qt.Kt.R,Fe(t,this.qt.Kt.Zt),ou(t,a,0,e.width))}}class Sy{constructor(t,e){this.xt=!0,this.Gt={Yt:{ct:1,Zt:0,R:"",Vt:!1},Kt:{ct:1,Zt:0,R:"",Vt:!1},_t:0,ut:0},this.Xt=new Ey(this.Gt),this.Jt=t,this.yt=e}Pt(){this.xt=!0}Tt(t){return this.xt&&(this.Rt(),this.xt=!1),this.Xt}Rt(){const t=this.Jt.Vt(),e=this.yt.Qt().N().crosshair,i=this.Gt;if(e.mode===2)return i.Kt.Vt=!1,void(i.Yt.Vt=!1);i.Kt.Vt=t&&this.Jt.ti(this.yt),i.Yt.Vt=t&&this.Jt.ii(),i.Kt.ct=e.horzLine.width,i.Kt.Zt=e.horzLine.style,i.Kt.R=e.horzLine.color,i.Yt.ct=e.vertLine.width,i.Yt.Zt=e.vertLine.style,i.Yt.R=e.vertLine.color,i._t=this.Jt.ni(),i.ut=this.Jt.si()}}function Ty(s,t,e,i,n,r){s.fillRect(t+r,e,i-2*r,r),s.fillRect(t+r,e+n-r,i-2*r,r),s.fillRect(t,e,r,n),s.fillRect(t+i-r,e,r,n)}function on(s,t,e,i,n,r){s.save(),s.globalCompositeOperation="copy",s.fillStyle=r,s.fillRect(t,e,i,n),s.restore()}function ra(s,t,e,i,n,r){s.beginPath(),s.roundRect?s.roundRect(t,e,i,n,r):(s.lineTo(t+i-r[1],e),r[1]!==0&&s.arcTo(t+i,e,t+i,e+r[1],r[1]),s.lineTo(t+i,e+n-r[2]),r[2]!==0&&s.arcTo(t+i,e+n,t+i-r[2],e+n,r[2]),s.lineTo(t+r[3],e+n),r[3]!==0&&s.arcTo(t,e+n,t,e+n-r[3],r[3]),s.lineTo(t,e+r[0]),r[0]!==0&&s.arcTo(t,e,t+r[0],e,r[0]))}function oa(s,t,e,i,n,r,o=0,h=[0,0,0,0],a=""){if(s.save(),!o||!a||a===r)return ra(s,t,e,i,n,h),s.fillStyle=r,s.fill(),void s.restore();const l=o/2;var c;ra(s,t+l,e+l,i-o,n-o,(c=-l,h.map(u=>u===0?u:u+c))),r!=="transparent"&&(s.fillStyle=r,s.fill()),a!=="transparent"&&(s.lineWidth=o,s.strokeStyle=a,s.closePath(),s.stroke()),s.restore()}function au(s,t,e,i,n,r,o){s.save(),s.globalCompositeOperation="copy";const h=s.createLinearGradient(0,0,0,n);h.addColorStop(0,r),h.addColorStop(1,o),s.fillStyle=h,s.fillRect(t,e,i,n),s.restore()}class ha{constructor(t,e){this.ht(t,e)}ht(t,e){this.qt=t,this.ei=e}$t(t,e){return this.qt.Vt?t.P+t.A+t.V:0}st(t,e,i,n){if(!this.qt.Vt||this.qt.ri.length===0)return;const r=this.qt.R,o=this.ei.G,h=t.useBitmapCoordinateSpace(a=>{const l=a.context;l.font=e.k;const c=this.hi(a,e,i,n),u=c.ai;return c.li?oa(l,u.oi,u._i,u.ui,u.ci,o,u.di,[u.ft,0,0,u.ft],o):oa(l,u.fi,u._i,u.ui,u.ci,o,u.di,[0,u.ft,u.ft,0],o),this.qt.pi&&(l.fillStyle=r,l.fillRect(u.fi,u.mi,u.wi-u.fi,u.Mi)),this.qt.gi&&(l.fillStyle=e.D,l.fillRect(c.li?u.bi-u.di:0,u._i,u.di,u.Si-u._i)),c});t.useMediaCoordinateSpace(({context:a})=>{const l=h.xi;a.font=e.k,a.textAlign=h.li?"right":"left",a.textBaseline="middle",a.fillStyle=r,a.fillText(this.qt.ri,l.Ci,(l._i+l.Si)/2+l.yi)})}hi(t,e,i,n){const{context:r,bitmapSize:o,mediaSize:h,horizontalPixelRatio:a,verticalPixelRatio:l}=t,c=this.qt.pi||!this.qt.Pi?e.C:0,u=this.qt.ki?e.S:0,d=e.A+this.ei.Ti,f=e.V+this.ei.Ri,p=e.I,m=e.B,y=this.qt.ri,g=e.P,w=i.Di(r,y),E=Math.ceil(i.Vi(r,y)),S=g+d+f,B=e.S+p+m+E+c,Y=Math.max(1,Math.floor(l));let nt=Math.round(S*l);nt%2!=Y%2&&(nt+=1);const Ye=u>0?Math.max(1,Math.floor(u*a)):0,Xe=Math.round(B*a),No=Math.round(c*a),Pu=this.ei.Ii??this.ei.Bi??this.ei.Ai,Po=Math.round(Pu*l)-Math.floor(.5*l),dn=Math.floor(Po+Y/2-nt/2),ko=dn+nt,$i=n==="right",xo=$i?h.width-u:u,Je=$i?o.width-Ye:Ye;let fn,pn,mn;return $i?(fn=Je-Xe,pn=Je-No,mn=xo-c-p-u):(fn=Je+Xe,pn=Je+No,mn=xo+c+p),{li:$i,ai:{_i:dn,mi:Po,Si:ko,ui:Xe,ci:nt,ft:2*a,di:Ye,oi:fn,fi:Je,wi:pn,Mi:Y,bi:o.width},xi:{_i:dn/l,Si:ko/l,Ci:mn,yi:w}}}}class hn{constructor(t){this.Ei={Ai:0,G:"#000",Ri:0,Ti:0},this.Li={ri:"",Vt:!1,pi:!0,Pi:!1,Ht:"",R:"#FFF",gi:!1,ki:!1},this.Oi={ri:"",Vt:!1,pi:!1,Pi:!0,Ht:"",R:"#FFF",gi:!0,ki:!0},this.xt=!0,this.zi=new(t||ha)(this.Li,this.Ei),this.Ni=new(t||ha)(this.Oi,this.Ei)}ri(){return this.Fi(),this.Li.ri}Ai(){return this.Fi(),this.Ei.Ai}Pt(){this.xt=!0}$t(t,e=!1){return Math.max(this.zi.$t(t,e),this.Ni.$t(t,e))}Wi(){return this.Ei.Ii??null}Hi(){return this.Ei.Ii??this.Ei.Bi??this.Ai()}Ui(t){this.Ei.Bi=t??void 0}$i(){return this.Fi(),this.Li.Vt||this.Oi.Vt}ji(){return this.Fi(),this.Li.Vt}Tt(t){return this.Fi(),this.Li.pi=this.Li.pi&&t.N().ticksVisible,this.Oi.pi=this.Oi.pi&&t.N().ticksVisible,this.zi.ht(this.Li,this.Ei),this.Ni.ht(this.Oi,this.Ei),this.zi}qi(){return this.Fi(),this.zi.ht(this.Li,this.Ei),this.Ni.ht(this.Oi,this.Ei),this.Ni}Fi(){this.xt&&(this.Li.pi=!0,this.Oi.pi=!1,this.Yi(this.Li,this.Oi,this.Ei))}}class Iy extends hn{constructor(t,e,i){super(),this.Jt=t,this.Ki=e,this.Zi=i}Yi(t,e,i){if(t.Vt=!1,this.Jt.N().mode===2)return;const n=this.Jt.N().horzLine;if(!n.labelVisible)return;const r=this.Ki.Lt();if(!this.Jt.Vt()||this.Ki.Gi()||r===null)return;const o=this.Ki.Xi().Z(n.labelBackgroundColor);i.G=o.G,t.R=o.X;const h=2/12*this.Ki.P();i.Ti=h,i.Ri=h;const a=this.Zi(this.Ki);i.Ai=a.Ai,t.ri=this.Ki.Ji(a.Mt,r),t.Vt=!0}}const My=/[1-9]/g;class lu{constructor(){this.qt=null}ht(t){this.qt=t}st(t,e){if(this.qt===null||this.qt.Vt===!1||this.qt.ri.length===0)return;const i=t.useMediaCoordinateSpace(({context:d})=>(d.font=e.k,Math.round(e.Qi.Vi(d,_(this.qt).ri,My))));if(i<=0)return;const n=e.tn,r=i+2*n,o=r/2,h=this.qt.nn;let a=this.qt.Ai,l=Math.floor(a-o)+.5;l<0?(a+=Math.abs(0-l),l=Math.floor(a-o)+.5):l+r>h&&(a-=Math.abs(h-(l+r)),l=Math.floor(a-o)+.5);const c=l+r,u=Math.ceil(0+e.S+e.C+e.A+e.P+e.V);t.useBitmapCoordinateSpace(({context:d,horizontalPixelRatio:f,verticalPixelRatio:p})=>{const m=_(this.qt);d.fillStyle=m.G;const y=Math.round(l*f),g=Math.round(0*p),w=Math.round(c*f),E=Math.round(u*p),S=Math.round(2*f);if(d.beginPath(),d.moveTo(y,g),d.lineTo(y,E-S),d.arcTo(y,E,y+S,E,S),d.lineTo(w-S,E),d.arcTo(w,E,w,E-S,S),d.lineTo(w,g),d.fill(),m.pi){const B=Math.round(m.Ai*f),Y=g,nt=Math.round((Y+e.C)*p);d.fillStyle=m.R;const Ye=Math.max(1,Math.floor(f)),Xe=Math.floor(.5*f);d.fillRect(B-Xe,Y,Ye,nt-Y)}}),t.useMediaCoordinateSpace(({context:d})=>{const f=_(this.qt),p=0+e.S+e.C+e.A+e.P/2;d.font=e.k,d.textAlign="left",d.textBaseline="middle",d.fillStyle=f.R;const m=e.Qi.Di(d,"Apr0");d.translate(l+n,p+m),d.fillText(f.ri,0,0)})}}class Ry{constructor(t,e,i){this.xt=!0,this.Xt=new lu,this.Gt={Vt:!1,G:"#4c525e",R:"white",ri:"",nn:0,Ai:NaN,pi:!0},this.Ct=t,this.sn=e,this.Zi=i}Pt(){this.xt=!0}Tt(){return this.xt&&(this.Rt(),this.xt=!1),this.Xt.ht(this.Gt),this.Xt}Rt(){const t=this.Gt;if(t.Vt=!1,this.Ct.N().mode===2)return;const e=this.Ct.N().vertLine;if(!e.labelVisible)return;const i=this.sn.At();if(i.Gi())return;t.nn=i.nn();const n=this.Zi();if(n===null)return;t.Ai=n.Ai;const r=i.en(this.Ct.Bt());t.ri=i.rn(_(r)),t.Vt=!0;const o=this.sn.Xi().Z(e.labelBackgroundColor);t.G=o.G,t.R=o.X,t.pi=i.N().ticksVisible}}class cu{constructor(){this.hn=null,this.an=0}ln(){return this.an}_n(t){this.an=t}Ft(){return this.hn}un(t){this.hn=t}cn(t){return[]}dn(){return[]}Vt(){return!0}}var aa;(function(s){s[s.Normal=0]="Normal",s[s.Magnet=1]="Magnet",s[s.Hidden=2]="Hidden",s[s.MagnetOHLC=3]="MagnetOHLC"})(aa||(aa={}));class Ay extends cu{constructor(t,e){super(),this.yt=null,this.fn=NaN,this.pn=0,this.vn=!1,this.mn=new Map,this.wn=!1,this.Mn=new WeakMap,this.gn=new WeakMap,this.bn=NaN,this.Sn=NaN,this.xn=NaN,this.Cn=NaN,this.sn=t,this.yn=e,this.Pn=((n,r)=>o=>{const h=r(),a=n();if(o===_(this.yt).kn())return{Mt:a,Ai:h};{const l=_(o.Lt());return{Mt:o.Tn(h,l),Ai:h}}})(()=>this.fn,()=>this.Sn);const i=((n,r)=>()=>{const o=this.sn.At().Rn(n()),h=r();return o&&Number.isFinite(h)?{wt:o,Ai:h}:null})(()=>this.pn,()=>this.ni());this.Dn=new Ry(this,t,i)}N(){return this.yn}Vn(t,e){this.xn=t,this.Cn=e}In(){this.xn=NaN,this.Cn=NaN}Bn(){return this.xn}An(){return this.Cn}En(t,e,i){this.wn||(this.wn=!0),this.vn=!0,this.Ln(t,e,i)}Bt(){return this.pn}ni(){return this.bn}si(){return this.Sn}Vt(){return this.vn}On(){this.vn=!1,this.zn(),this.fn=NaN,this.bn=NaN,this.Sn=NaN,this.yt=null,this.In(),this.Nn()}Fn(t){if(!this.yn.doNotSnapToHiddenSeriesIndices)return t;const e=this.sn,i=e.At();let n=null,r=null;for(const l of e.Wn()){const c=l.Un().Hn(t,-1);if(c){if(c.$n===t)return t;(n===null||c.$n>n)&&(n=c.$n)}const u=l.Un().Hn(t,1);if(u){if(u.$n===t)return t;(r===null||u.$n<r)&&(r=u.$n)}}const o=[n,r].filter(sa);if(o.length===0)return t;const h=i.jt(t),a=o.map(l=>Math.abs(h-i.jt(l)));return o[a.indexOf(Math.min(...a))]}jn(t){let e=this.Mn.get(t);e||(e=new Sy(this,t),this.Mn.set(t,e));let i=this.gn.get(t);return i||(i=new Cy(this.sn,this,t),this.gn.set(t,i)),[e,i]}ti(t){return t===this.yt&&this.yn.horzLine.visible}ii(){return this.yn.vertLine.visible}qn(t,e){this.vn&&this.yt===t||this.mn.clear();const i=[];return this.yt===t&&i.push(this.Yn(this.mn,e,this.Pn)),i}dn(){return this.vn?[this.Dn]:[]}Kn(){return this.yt}Nn(){this.sn.Zn().forEach(t=>{var e,i;(e=this.Mn.get(t))==null||e.Pt(),(i=this.gn.get(t))==null||i.Pt()}),this.mn.forEach(t=>t.Pt()),this.Dn.Pt()}Gn(t){return t&&!t.kn().Gi()?t.kn():null}Ln(t,e,i){this.Xn(t,e,i)&&this.Nn()}Xn(t,e,i){const n=this.bn,r=this.Sn,o=this.fn,h=this.pn,a=this.yt,l=this.Gn(i);this.pn=t,this.bn=isNaN(t)?NaN:this.sn.At().jt(t),this.yt=i;const c=l!==null?l.Lt():null;return l!==null&&c!==null?(this.fn=e,this.Sn=l.Nt(e,c)):(this.fn=NaN,this.Sn=NaN),n!==this.bn||r!==this.Sn||h!==this.pn||o!==this.fn||a!==this.yt}zn(){const t=this.sn.Jn().map(i=>i.Un().Qn()).filter(sa),e=t.length===0?null:Math.max(...t);this.pn=e!==null?e:NaN}Yn(t,e,i){let n=t.get(e);return n===void 0&&(n=new Iy(this,e,i),t.set(e,n)),n}}function an(s){return s==="left"||s==="right"}class H{constructor(t){this.ts=new Map,this.ns=[],this.ss=t}es(t,e){const i=(function(n,r){return n===void 0?r:{rs:Math.max(n.rs,r.rs),hs:n.hs||r.hs}})(this.ts.get(t),e);this.ts.set(t,i)}ls(){return this.ss}_s(t){const e=this.ts.get(t);return e===void 0?{rs:this.ss}:{rs:Math.max(this.ss,e.rs),hs:e.hs}}us(){this.cs(),this.ns=[{ds:0}]}fs(t){this.cs(),this.ns=[{ds:1,Wt:t}]}ps(t){this.vs(),this.ns.push({ds:5,Wt:t})}cs(){this.vs(),this.ns.push({ds:6})}ws(){this.cs(),this.ns=[{ds:4}]}Ms(t){this.cs(),this.ns.push({ds:2,Wt:t})}gs(t){this.cs(),this.ns.push({ds:3,Wt:t})}bs(){return this.ns}Ss(t){for(const e of t.ns)this.xs(e);this.ss=Math.max(this.ss,t.ss),t.ts.forEach((e,i)=>{this.es(i,e)})}static Cs(){return new H(2)}static ys(){return new H(3)}xs(t){switch(t.ds){case 0:this.us();break;case 1:this.fs(t.Wt);break;case 2:this.Ms(t.Wt);break;case 3:this.gs(t.Wt);break;case 4:this.ws();break;case 5:this.ps(t.Wt);break;case 6:this.vs()}}vs(){const t=this.ns.findIndex(e=>e.ds===5);t!==-1&&this.ns.splice(t,1)}}class uu{formatTickmarks(t){return t.map(e=>this.format(e))}}const la=".";function Et(s,t){if(!Be(s))return"n/a";if(!Pi(t))throw new TypeError("invalid length");if(t<0||t>16)throw new TypeError("invalid length");return t===0?s.toString():("0000000000000000"+s.toString()).slice(-t)}class ln extends uu{constructor(t,e){if(super(),e||(e=1),Be(t)&&Pi(t)||(t=100),t<0)throw new TypeError("invalid base");this.Ki=t,this.Ps=e,this.ks()}format(t){const e=t<0?"−":"";return t=Math.abs(t),e+this.Ts(t)}ks(){if(this.Rs=0,this.Ki>0&&this.Ps>0){let t=this.Ki;for(;t>1;)t/=10,this.Rs++}}Ts(t){const e=this.Ki/this.Ps;let i=Math.floor(t),n="";const r=this.Rs!==void 0?this.Rs:NaN;if(e>1){let o=+(Math.round(t*e)-i*e).toFixed(this.Rs);o>=e&&(o-=e,i+=1),n=la+Et(+o.toFixed(this.Rs)*this.Ps,r)}else i=Math.round(t*e)/e,r>0&&(n=la+Et(0,r));return i.toFixed(0)+n}}class du extends ln{constructor(t=100){super(t)}format(t){return`${super.format(t)}%`}}class Ny extends uu{constructor(t){super(),this.Ds=t}format(t){let e="";return t<0&&(e="-",t=-t),t<995?e+this.Vs(t):t<999995?e+this.Vs(t/1e3)+"K":t<999999995?(t=1e3*Math.round(t/1e3),e+this.Vs(t/1e6)+"M"):(t=1e6*Math.round(t/1e6),e+this.Vs(t/1e9)+"B")}Vs(t){let e;const i=Math.pow(10,this.Ds);return e=(t=Math.round(t*i)/i)>=1e-15&&t<1?t.toFixed(this.Ds).replace(/\.?0+$/,""):String(t),e.replace(/(\.[1-9]*)0+$/,(n,r)=>r)}}const Py=/[2-9]/g;class Bs{constructor(t=50){this.Is=0,this.Bs=1,this.As=1,this.Es={},this.Ls=new Map,this.Os=t}zs(){this.Is=0,this.Ls.clear(),this.Bs=1,this.As=1,this.Es={}}Vi(t,e,i){return this.Ns(t,e,i).width}Di(t,e,i){const n=this.Ns(t,e,i);return((n.actualBoundingBoxAscent||0)-(n.actualBoundingBoxDescent||0))/2}Ns(t,e,i){const n=i||Py,r=String(e).replace(n,"0");if(this.Ls.has(r))return Z(this.Ls.get(r)).Fs;if(this.Is===this.Os){const h=this.Es[this.As];delete this.Es[this.As],this.Ls.delete(h),this.As++,this.Is--}t.save(),t.textBaseline="middle";const o=t.measureText(r);return t.restore(),o.width===0&&e.length||(this.Ls.set(r,{Fs:o,Ws:this.Bs}),this.Es[this.Bs]=r,this.Is++,this.Bs++),o}}class ky{constructor(t){this.Hs=null,this.M=null,this.Us="right",this.$s=t}js(t,e,i){this.Hs=t,this.M=e,this.Us=i}st(t){this.M!==null&&this.Hs!==null&&this.Hs.st(t,this.M,this.$s,this.Us)}}class fu{constructor(t,e,i){this.qs=t,this.$s=new Bs(50),this.Ys=e,this.O=i,this.F=-1,this.Xt=new ky(this.$s)}Tt(){const t=this.O.Ks(this.Ys);if(t===null)return null;const e=t.Zs(this.Ys)?t.Gs():this.Ys.Ft();if(e===null)return null;const i=t.Xs(e);if(i==="overlay")return null;const n=this.O.Js();return n.P!==this.F&&(this.F=n.P,this.$s.zs()),this.Xt.js(this.qs.qi(),n,i),this.Xt}}const xy=7;class Oy extends je{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}Qs(t,e){var h;if(!((h=this.qt)!=null&&h.Vt))return null;const{ut:i,ct:n,te:r=xy,ie:o}=this.qt;return e>=i-n-r&&e<=i+n+r?{ne:this.qt,se:Math.abs(e-i),ee:2,re:"price-line",ie:o}:null}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null||this.qt.Vt===!1)return;const r=Math.round(this.qt.ut*n);r<0||r>e.height||(t.lineCap="butt",t.strokeStyle=this.qt.R,t.lineWidth=Math.floor(this.qt.ct*i),Fe(t,this.qt.Zt),ou(t,r,0,e.width))}}class So{constructor(t){this.he={ut:0,R:"rgba(0, 0, 0, 0)",ct:1,Zt:0,Vt:!1},this.ae=new Oy,this.xt=!0,this.le=t,this.oe=t.Qt(),this.ae.ht(this.he)}Pt(){this.xt=!0}Tt(){return this.le.Vt()?(this.xt&&(this._e(),this.xt=!1),this.ae):null}}class Ly extends So{constructor(t){super(t)}_e(){this.he.Vt=!1;const t=this.le.Ft(),e=t.ue().ue;if(e!==2&&e!==3)return;const i=this.le.N();if(!i.baseLineVisible||!this.le.Vt())return;const n=this.le.Lt();n!==null&&(this.he.Vt=!0,this.he.ut=t.Nt(n.Wt,n.Wt),this.he.R=i.baseLineColor,this.he.ct=i.baseLineWidth,this.he.Zt=i.baseLineStyle)}}class Dy extends je{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}ce(){return this.qt}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){const n=this.qt;if(n===null)return;const r=Math.max(1,Math.floor(e)),o=r%2/2,h=Math.round(n.de.x*e)+o,a=n.de.y*i;t.fillStyle=n.fe,t.beginPath();const l=Math.max(2,1.5*n.pe)*e;t.arc(h,a,l,0,2*Math.PI,!1),t.fill(),t.fillStyle=n.ve,t.beginPath(),t.arc(h,a,n.ft*e,0,2*Math.PI,!1),t.fill(),t.lineWidth=r,t.strokeStyle=n.me,t.beginPath(),t.arc(h,a,n.ft*e+r/2,0,2*Math.PI,!1),t.stroke()}}const Fy=[{we:0,Me:.25,ge:4,be:10,Se:.25,xe:0,Ce:.4,ye:.8},{we:.25,Me:.525,ge:10,be:14,Se:0,xe:0,Ce:.8,ye:0},{we:.525,Me:1,ge:14,be:14,Se:0,xe:0,Ce:0,ye:0}];class By{constructor(t){this.Xt=new Dy,this.xt=!0,this.Pe=!0,this.ke=performance.now(),this.Te=this.ke-1,this.Re=t}De(){this.Te=this.ke-1,this.Pt()}Ve(){if(this.Pt(),this.Re.N().lastPriceAnimation===2){const t=performance.now(),e=this.Te-t;if(e>0)return void(e<650&&(this.Te+=2600));this.ke=t,this.Te=t+2600}}Pt(){this.xt=!0}Ie(){this.Pe=!0}Vt(){return this.Re.N().lastPriceAnimation!==0}Be(){switch(this.Re.N().lastPriceAnimation){case 0:return!1;case 1:return!0;case 2:return performance.now()<=this.Te}}Tt(){return this.xt?(this.Rt(),this.xt=!1,this.Pe=!1):this.Pe&&(this.Ae(),this.Pe=!1),this.Xt}Rt(){this.Xt.ht(null);const t=this.Re.Qt().At(),e=t.Ee(),i=this.Re.Lt();if(e===null||i===null)return;const n=this.Re.Le(!0);if(n.Oe||!e.ze(n.$n))return;const r={x:t.jt(n.$n),y:this.Re.Ft().Nt(n.Mt,i.Wt)},o=n.R,h=this.Re.N().lineWidth,a=this.Ne(this.Fe(),o);this.Xt.ht({fe:o,pe:h,ve:a.ve,me:a.me,ft:a.ft,de:r})}Ae(){const t=this.Xt.ce();if(t!==null){const e=this.Ne(this.Fe(),t.fe);t.ve=e.ve,t.me=e.me,t.ft=e.ft}}Fe(){return this.Be()?performance.now()-this.ke:2599}We(t,e,i,n){const r=i+(n-i)*e;return this.Re.Qt().Xi().Y(t,r)}Ne(t,e){const i=t%2600/2600;let n;for(const l of Fy)if(i>=l.we&&i<=l.Me){n=l;break}$(n!==void 0,"Last price animation internal logic error");const r=(i-n.we)/(n.Me-n.we);return{ve:this.We(e,r,n.Se,n.xe),me:this.We(e,r,n.Ce,n.ye),ft:(o=r,h=n.ge,a=n.be,h+(a-h)*o)};var o,h,a}}class Uy extends So{constructor(t){super(t)}_e(){const t=this.he;t.Vt=!1;const e=this.le.N();if(!e.priceLineVisible||!this.le.Vt())return;const i=this.le.Le(e.priceLineSource===0);i.Oe||(t.Vt=!0,t.ut=i.Ai,t.R=this.le.He(i.R),t.ct=e.priceLineWidth,t.Zt=e.priceLineStyle)}}class Vy extends hn{constructor(t){super(),this.Jt=t}Yi(t,e,i){t.Vt=!1,e.Vt=!1;const n=this.Jt;if(!n.Vt())return;const r=n.N(),o=r.lastValueVisible,h=n.Ue()!=="",a=r.seriesLastValueMode===0,l=n.Le(!1);if(l.Oe)return;o&&(t.ri=this.$e(l,o,a),t.Vt=t.ri.length!==0),(h||a)&&(e.ri=this.je(l,o,h,a),e.Vt=e.ri.length>0);const c=n.He(l.R),u=this.Jt.Qt().Xi().Z(c);i.G=u.G,i.Ai=l.Ai,e.Ht=n.Qt().Ut(l.Ai/n.Ft().$t()),t.Ht=c,t.R=u.X,e.R=u.X}je(t,e,i,n){let r="";const o=this.Jt.Ue();return i&&o.length!==0&&(r+=`${o} `),e&&n&&(r+=this.Jt.Ft().qe()?t.Ye:t.Ke),r.trim()}$e(t,e,i){return e?i?this.Jt.Ft().qe()?t.Ke:t.Ye:t.ri:""}}function ca(s,t,e,i){const n=Number.isFinite(t),r=Number.isFinite(e);return n&&r?s(t,e):n||r?n?t:e:i}class Q{constructor(t,e){this.Ze=t,this.Ge=e}Xe(t){return t!==null&&this.Ze===t.Ze&&this.Ge===t.Ge}Je(){return new Q(this.Ze,this.Ge)}Qe(){return this.Ze}tr(){return this.Ge}ir(){return this.Ge-this.Ze}Gi(){return this.Ge===this.Ze||Number.isNaN(this.Ge)||Number.isNaN(this.Ze)}Ss(t){return t===null?this:new Q(ca(Math.min,this.Qe(),t.Qe(),-1/0),ca(Math.max,this.tr(),t.tr(),1/0))}nr(t){if(!Be(t)||this.Ge-this.Ze===0)return;const e=.5*(this.Ge+this.Ze);let i=this.Ge-e,n=this.Ze-e;i*=t,n*=t,this.Ge=e+i,this.Ze=e+n}sr(t){Be(t)&&(this.Ge+=t,this.Ze+=t)}er(){return{minValue:this.Ze,maxValue:this.Ge}}static rr(t){return t===null?null:new Q(t.minValue,t.maxValue)}}class Us{constructor(t,e){this.hr=t,this.ar=e||null}lr(){return this.hr}_r(){return this.ar}er(){return{priceRange:this.hr===null?null:this.hr.er(),margins:this.ar||void 0}}static rr(t){return t===null?null:new Us(Q.rr(t.priceRange),t.margins)}}const Wy=[2,4,8,16,32,64,128,256,512],zy="Custom series with conflation reducer must have a priceValueBuilder method";class Hy extends So{constructor(t,e){super(t),this.ur=e}_e(){const t=this.he;t.Vt=!1;const e=this.ur.N();if(!this.le.Vt()||!e.lineVisible)return;const i=this.ur.cr();i!==null&&(t.Vt=!0,t.ut=i,t.R=e.color,t.ct=e.lineWidth,t.Zt=e.lineStyle,t.te=e.hitTestTolerance,t.ie=this.ur.N().id)}}class $y extends hn{constructor(t,e){super(),this.Re=t,this.ur=e}Yi(t,e,i){t.Vt=!1,e.Vt=!1;const n=this.ur.N(),r=n.axisLabelVisible,o=n.title!=="",h=this.Re;if(!r||!h.Vt())return;const a=this.ur.cr();if(a===null)return;o&&(e.ri=n.title,e.Vt=!0),e.Ht=h.Qt().Ut(a/h.Ft().$t()),t.ri=this.dr(n.price),t.Vt=!0;const l=this.Re.Qt().Xi().Z(n.axisLabelColor||n.color);i.G=l.G;const c=n.axisLabelTextColor||l.X;t.R=c,e.R=c,i.Ai=a}dr(t){const e=this.Re.Lt();return e===null?"":this.Re.Ft().Ji(t,e.Wt)}}class Ky{constructor(t,e){this.Re=t,this.yn=e,this.pr=new Hy(t,this),this.qs=new $y(t,this),this.vr=new fu(this.qs,t,t.Qt())}mr(t){et(this.yn,t),this.Pt(),this.Re.Qt().wr()}N(){return this.yn}Mr(){return this.pr}gr(){return this.vr}br(){return this.qs}Pt(){this.pr.Pt(),this.qs.Pt()}cr(){const t=this.Re,e=t.Ft();if(t.Qt().At().Gi()||e.Gi())return null;const i=t.Lt();return i===null?null:e.Nt(this.yn.price,i.Wt)}}class Gy{constructor(){this.Sr=new WeakMap}Cr(t,e,i){const n=1/e*i;if(t>=n)return 1;const r=n/t,o=Math.pow(2,Math.floor(Math.log2(r)));return Math.min(o,512)}yr(t,e,i,n=!1,r){if(t.length===0||e<=1)return t;const o=this.Pr(e);if(o<=1)return t;const h=this.kr(t);let a=h.Tr.get(o);return a!==void 0||(a=this.Rr(t,o,i,n,r,h.Tr),h.Tr.set(o,a)),a}Dr(t,e,i,n,r=!1,o){if(i<1||t.length===0)return t;const h=this.kr(t),a=h.Tr.get(i);if(!a)return this.yr(t,i,n,r,o);const l=this.Vr(t,e,i,a,r,n,o);return h.Tr.set(i,l),l}Pr(t){if(t<=2)return 2;for(const e of Wy)if(t<=e)return e;return 512}Ir(t){if(t.length===0)return 0;const e=t[0],i=t[t.length-1];return 31*t.length+17*e.$n+13*i.$n}Rr(t,e,i,n=!1,r,o=new Map){if(e===2)return this.Br(t,2,i,n,r);const h=e/2;let a=o.get(h);return a||(a=this.Rr(t,h,i,n,r,o),o.set(h,a)),this.Ar(a,i,n,r)}Br(t,e,i,n=!1,r){const o=this.Er(t,e,i,n,r);return this.Lr(o,n)}Ar(t,e,i=!1,n){const r=this.Er(t,2,e,i,n);return this.Lr(r,i)}Er(t,e,i,n=!1,r){const o=[];for(let h=0;h<t.length;h+=e)if(t.length-h>=e){const a=this.Or(t[h],t[h+1],i,n,r);a.zr=!1,o.push(a)}else if(o.length===0)o.push(this.Nr(t[h],!0));else{const a=o[o.length-1];o[o.length-1]=this.Fr(a,t[h],i,n,r)}return o}Wr(t,e){return(t??1)+(e??1)}Or(t,e,i,n=!1,r){if(!n||!i||!r){const l=t.Wt[1]>e.Wt[1]?t.Wt[1]:e.Wt[1],c=t.Wt[2]<e.Wt[2]?t.Wt[2]:e.Wt[2];return{Hr:t.$n,Ur:e.$n,$r:t.wt,jr:e.wt,qr:t.Wt[0],Yr:l,Kr:c,Zr:e.Wt[3],Gr:this.Wr(t.Gr,e.Gr),Xr:void 0,zr:!1}}const o=i(this.Jr(t,r),this.Jr(e,r)),h=r(o),a=h.length?h[h.length-1]:0;return{Hr:t.$n,Ur:e.$n,$r:t.wt,jr:e.wt,qr:t.Wt[0],Yr:Math.max(t.Wt[1],a),Kr:Math.min(t.Wt[2],a),Zr:a,Gr:this.Wr(t.Gr,e.Gr),Xr:o,zr:!1}}Fr(t,e,i,n=!1,r){if(!n||!i||!r)return{Hr:t.Hr,Ur:e.$n,$r:t.$r,jr:e.wt,qr:t.qr,Yr:t.Yr>e.Wt[1]?t.Yr:e.Wt[1],Kr:t.Kr<e.Wt[2]?t.Kr:e.Wt[2],Zr:e.Wt[3],Gr:t.Gr+(e.Gr??1),Xr:t.Xr,zr:!1};const o=t.Xr,h=this.Jr(e,r),a=o?{data:o,index:t.Hr,originalTime:t.$r,time:t.$r,priceValues:r(o)}:null,l=a?i(a,h):h.data,c=a?r(l):h.priceValues,u=c.length?c[c.length-1]:0;return{Hr:t.Hr,Ur:e.$n,$r:t.$r,jr:e.wt,qr:t.qr,Yr:Math.max(t.Yr,u),Kr:Math.min(t.Kr,u),Zr:u,Gr:t.Gr+(e.Gr??1),Xr:l,zr:!1}}Qr(t,e,i,n,r,o,h=!1,a){const l=e===n?r:t[e];if(i-e===1)return this.Nr(l,!0);const c=e+1===n?r:t[e+1];let u=this.Or(l,c,o,h,a);for(let d=e+2;d<i;d++){const f=d===n?r:t[d];u=this.Fr(u,f,o,h,a)}return u}Jr(t,e){const i=t.ce??{};return{data:t.ce,index:t.$n,originalTime:t.th,time:t.wt,priceValues:e(i)}}ih(t,e=!1){const i=e===!0,n=!!t.Xr;return{$n:t.Hr,wt:t.$r,th:t.$r,Wt:[i?t.Zr:t.qr,t.Yr,t.Kr,t.Zr],Gr:t.Gr,ce:i?n?t.Xr:{wt:t.$r}:void 0}}Lr(t,e=!1){return t.map(i=>this.ih(i,e))}Vr(t,e,i,n,r=!1,o,h){if(n.length===0)return n;const a=t.length-1,l=Math.floor(a/i)*i;if(Math.min(l+i,t.length)-l<i&&t.length>i){const c=t.slice();return c[c.length-1]=e,this.yr(c,i,o,r,h)}if(Math.floor((a-1)/i)===Math.floor(a/i)||n.length===1){const c=Math.min(l+i,t.length),u=c-l;if(u<=0)return n;const d=u===1?this.Nr(l===a?e:t[l],!0):this.Qr(t,l,c,a,e,o,r,h);return n[n.length-1]=this.ih(d,r),n}{const c=t.slice();return c[c.length-1]=e,this.yr(c,i,o,r,h)}}Nr(t,e=!1){return{Hr:t.$n,Ur:t.$n,$r:t.wt,jr:t.wt,qr:t.Wt[0],Yr:t.Wt[1],Kr:t.Wt[2],Zr:t.Wt[3],Gr:t.Gr??1,Xr:t.ce,zr:e}}kr(t){const e=this.nh(t),i=this.Ir(t);return e.sh!==i&&(e.Tr.clear(),e.sh=i),e}nh(t){let e=this.Sr.get(t);return e===void 0&&(e={sh:this.Ir(t),Tr:new Map},this.Sr.set(t,e)),e}}class qy extends cu{constructor(t){super(),this.sn=t}Qt(){return this.sn}}const Qy={Bar:(s,t,e,i)=>{const n=t.upColor,r=t.downColor,o=_(s(e,i)),h=Lt(o.Wt[0])<=Lt(o.Wt[3]);return{eh:o.R??(h?n:r)}},Candlestick:(s,t,e,i)=>{const n=t.upColor,r=t.downColor,o=t.borderUpColor,h=t.borderDownColor,a=t.wickUpColor,l=t.wickDownColor,c=_(s(e,i)),u=Lt(c.Wt[0])<=Lt(c.Wt[3]);return{eh:c.R??(u?n:r),rh:c.Ht??(u?o:h),hh:c.ah??(u?a:l)}},Custom:(s,t,e,i)=>({eh:_(s(e,i)).R??t.color}),Area:(s,t,e,i)=>{const n=_(s(e,i));return{eh:n.vt??t.lineColor,vt:n.vt??t.lineColor,oh:n.oh??t.topColor,_h:n._h??t.bottomColor}},Baseline:(s,t,e,i)=>{const n=_(s(e,i));return{eh:n.Wt[3]>=t.baseValue.price?t.topLineColor:t.bottomLineColor,uh:n.uh??t.topLineColor,dh:n.dh??t.bottomLineColor,fh:n.fh??t.topFillColor1,ph:n.ph??t.topFillColor2,mh:n.mh??t.bottomFillColor1,wh:n.wh??t.bottomFillColor2}},Line:(s,t,e,i)=>{const n=_(s(e,i));return{eh:n.R??t.color,vt:n.R??t.color}},Histogram:(s,t,e,i)=>({eh:_(s(e,i)).R??t.color})};class jy{constructor(t){this.Mh=(e,i)=>i!==void 0?i.Wt:this.Re.Un().gh(e),this.Re=t,this.bh=Qy[t.Sh()]}xh(t,e){return this.bh(this.Mh,this.Re.N(),t,e)}}function pu(s,t,e,i,n=0,r=t.length){let o=r-n;for(;0<o;){const h=o>>1,a=n+h;i(t[a],e)===s?(n=a+1,o-=h+1):o=h}return n}const he=pu.bind(null,!0),To=pu.bind(null,!1);var ua;(function(s){s[s.NearestLeft=-1]="NearestLeft",s[s.None=0]="None",s[s.NearestRight=1]="NearestRight"})(ua||(ua={}));const Rt=30;class Yy{constructor(){this.Ch=[],this.yh=new Map,this.Ph=new Map,this.kh=[]}Th(){return this.Rh()>0?this.Ch[this.Ch.length-1]:null}Dh(){return this.Rh()>0?this.Vh(0):null}Qn(){return this.Rh()>0?this.Vh(this.Ch.length-1):null}Rh(){return this.Ch.length}Gi(){return this.Rh()===0}ze(t){return this.Ih(t,0)!==null}gh(t){return this.Hn(t)}Hn(t,e=0){const i=this.Ih(t,e);return i===null?null:{...this.Bh(i),$n:this.Vh(i)}}Ah(){return this.Ch}Eh(t,e,i){if(this.Gi())return null;let n=null;for(const r of i)n=Yi(n,this.Lh(t,e,r));return n}ht(t){this.Ph.clear(),this.yh.clear(),this.Ch=t,this.kh=t.map(e=>e.$n)}Oh(){return this.kh}Vh(t){return this.Ch[t].$n}Bh(t){return this.Ch[t]}Ih(t,e){const i=this.zh(t);if(i===null&&e!==0)switch(e){case-1:return this.Nh(t);case 1:return this.Fh(t);default:throw new TypeError("Unknown search mode")}return i}Nh(t){let e=this.Wh(t);return e>0&&(e-=1),e!==this.Ch.length&&this.Vh(e)<t?e:null}Fh(t){const e=this.Hh(t);return e!==this.Ch.length&&t<this.Vh(e)?e:null}zh(t){const e=this.Wh(t);return e===this.Ch.length||t<this.Ch[e].$n?null:e}Wh(t){return he(this.Ch,t,(e,i)=>e.$n<i)}Hh(t){return To(this.Ch,t,(e,i)=>e.$n>i)}Uh(t,e,i){let n=null;for(let r=t;r<e;r++){const o=this.Ch[r].Wt[i];Number.isNaN(o)||(n===null?n={$h:o,jh:o}:(o<n.$h&&(n.$h=o),o>n.jh&&(n.jh=o)))}return n}Lh(t,e,i){if(this.Gi())return null;let n=null;const r=_(this.Dh()),o=_(this.Qn()),h=Math.max(t,r),a=Math.min(e,o),l=Math.ceil(h/Rt)*Rt,c=Math.max(l,Math.floor(a/Rt)*Rt);{const d=this.Wh(h),f=this.Hh(Math.min(a,l,e));n=Yi(n,this.Uh(d,f,i))}let u=this.yh.get(i);u===void 0&&(u=new Map,this.yh.set(i,u));for(let d=Math.max(l+1,h);d<c;d+=Rt){const f=Math.floor(d/Rt);let p=u.get(f);if(p===void 0){const m=this.Wh(f*Rt),y=this.Hh((f+1)*Rt-1);p=this.Uh(m,y,i),u.set(f,p)}n=Yi(n,p)}{const d=this.Wh(c),f=this.Hh(a);n=Yi(n,this.Uh(d,f,i))}return n}}function Yi(s,t){return s===null?t:t===null?s:{$h:Math.min(s.$h,t.$h),jh:Math.max(s.jh,t.jh)}}function On(){return new Yy}const Vs={setLineStyle:Fe};class Xy{constructor(t){this.qh=t}st(t,e,i){this.qh.draw(t,Vs)}Yh(t,e,i){var n,r;(r=(n=this.qh).drawBackground)==null||r.call(n,t,Vs)}}class Jy{constructor(t){this.Ls=null,this.Kh=t}Tt(){var i;const t=this.Kh.renderer();if(t===null)return null;if(((i=this.Ls)==null?void 0:i.Zh)===t)return this.Ls.Gh;const e=new Xy(t);return this.Ls={Zh:t,Gh:e},e}Xh(){var t,e;return((e=(t=this.Kh).zOrder)==null?void 0:e.call(t))??"normal"}}class mu{constructor(t){this.Jh=null,this.Qh=t}ta(){return this.Qh}Nn(){var t,e;(e=(t=this.Qh).updateAllViews)==null||e.call(t)}ia(){var i,n,r;const t=((n=(i=this.Qh).paneViews)==null?void 0:n.call(i))??[];if(((r=this.Jh)==null?void 0:r.Zh)===t)return this.Jh.Gh;const e=t.map(o=>new Jy(o));return this.Jh={Zh:t,Gh:e},e}Qs(t,e){var i,n;return((n=(i=this.Qh).hitTest)==null?void 0:n.call(i,t,e))??null}}let Zy=class extends mu{cn(){return[]}jn(){return this.na("normal")}sa(){return this.na("top")}ea(){return this.na("bottom")}na(s){return this.ia().filter(t=>t.Xh()===s)}};class tw{constructor(t){this.qh=t}st(t,e,i){this.qh.draw(t,Vs)}Yh(t,e,i){var n,r;(r=(n=this.qh).drawBackground)==null||r.call(n,t,Vs)}}class da{constructor(t){this.Ls=null,this.Kh=t}Tt(){var i;const t=this.Kh.renderer();if(t===null)return null;if(((i=this.Ls)==null?void 0:i.Zh)===t)return this.Ls.Gh;const e=new tw(t);return this.Ls={Zh:t,Gh:e},e}Xh(){var t,e;return((e=(t=this.Kh).zOrder)==null?void 0:e.call(t))??"normal"}}function gu(s){var t,e,i;return{ri:s.text(),Ai:s.coordinate(),Ii:(t=s.fixedCoordinate)==null?void 0:t.call(s),R:s.textColor(),G:s.backColor(),Vt:((e=s.visible)==null?void 0:e.call(s))??!0,pi:((i=s.tickVisible)==null?void 0:i.call(s))??!0}}class ew{constructor(t,e){this.Xt=new lu,this.ra=t,this.ha=e}Tt(){return this.Xt.ht({nn:this.ha.nn(),...gu(this.ra)}),this.Xt}}class iw extends hn{constructor(t,e){super(),this.ra=t,this.Ki=e}Yi(t,e,i){const n=gu(this.ra);i.G=n.G,t.R=n.R;const r=2/12*this.Ki.P();i.Ti=r,i.Ri=r,i.Ai=n.Ai,i.Ii=n.Ii,t.ri=n.ri,t.Vt=n.Vt,t.pi=n.pi}}class sw extends mu{constructor(t,e){super(t),this.aa=null,this.la=null,this.oa=null,this._a=null,this.Re=e}dn(){var n,r,o;const t=((r=(n=this.Qh).timeAxisViews)==null?void 0:r.call(n))??[];if(((o=this.aa)==null?void 0:o.Zh)===t)return this.aa.Gh;const e=this.Re.Qt().At(),i=t.map(h=>new ew(h,e));return this.aa={Zh:t,Gh:i},i}qn(){var n,r,o;const t=((r=(n=this.Qh).priceAxisViews)==null?void 0:r.call(n))??[];if(((o=this.la)==null?void 0:o.Zh)===t)return this.la.Gh;const e=this.Re.Ft(),i=t.map(h=>new iw(h,e));return this.la={Zh:t,Gh:i},i}ua(){var i,n,r;const t=((n=(i=this.Qh).priceAxisPaneViews)==null?void 0:n.call(i))??[];if(((r=this.oa)==null?void 0:r.Zh)===t)return this.oa.Gh;const e=t.map(o=>new da(o));return this.oa={Zh:t,Gh:e},e}ca(){var i,n,r;const t=((n=(i=this.Qh).timeAxisPaneViews)==null?void 0:n.call(i))??[];if(((r=this._a)==null?void 0:r.Zh)===t)return this._a.Gh;const e=t.map(o=>new da(o));return this._a={Zh:t,Gh:e},e}da(t,e){var i,n;return((n=(i=this.Qh).autoscaleInfo)==null?void 0:n.call(i,t,e))??null}}function Xi(s,t,e,i){s.forEach(n=>{t(n).forEach(r=>{r.Xh()===e&&i.push(r)})})}function Ji(s){return s.ia()}function nw(s){return s.ua()}function rw(s){return s.ca()}const ow=["Area","Line","Baseline"];class cn extends qy{constructor(t,e,i,n,r){super(t),this.qt=On(),this.pr=new Uy(this),this.fa=[],this.pa=new Ly(this),this.va=null,this.ma=null,this.wa=null,this.Ma=[],this.ga=new Gy,this.ba=new Map,this.Sa=null,this.yn=i,this.xa=e;const o=new Vy(this);if(this.mn=[o],this.vr=new fu(o,this,t),ow.includes(this.xa)&&(this.va=new By(this)),this.Ca(),this.Kh=n(this,this.Qt(),r),this.xa==="Custom"){const h=this.Kh;h.ya&&this.Pa(h.ya)}}m(){this.wa!==null&&clearTimeout(this.wa)}He(t){return this.yn.priceLineColor||t}Le(t){const e={Oe:!0},i=this.Ft();if(this.Qt().At().Gi()||i.Gi()||this.qt.Gi())return e;const n=this.Qt().At().Ee(),r=this.Lt();if(n===null||r===null)return e;let o,h;if(t){const u=this.qt.Th();if(u===null)return e;o=u,h=u.$n}else{const u=this.qt.Hn(n.bi(),-1);if(u===null||(o=this.qt.gh(u.$n),o===null))return e;h=u.$n}const a=o.Wt[3],l=this.ka().xh(h,{Wt:o}),c=i.Nt(a,r.Wt);return{Oe:!1,Mt:a,ri:i.Ji(a,r.Wt),Ye:i.Ta(a),Ke:i.Ra(a,r.Wt),R:l.eh,Ai:c,$n:h}}ka(){return this.ma!==null||(this.ma=new jy(this)),this.ma}N(){return this.yn}mr(t){const e=this.Qt(),{priceScaleId:i,visible:n,priceFormat:r}=t;i!==void 0&&i!==this.yn.priceScaleId&&e.Da(this,i),n!==void 0&&n!==this.yn.visible&&e.Va();const o=t.conflationThresholdFactor!==void 0;et(this.yn,t),Object.prototype.hasOwnProperty.call(t,"autoscaleInfoProvider")&&t.autoscaleInfoProvider===void 0&&(this.yn.autoscaleInfoProvider=void 0),o&&(this.ba.clear(),this.Qt().wr()),r!==void 0&&(this.Ca(),e.Ia()),e.Ba(this),e.Aa(),this.Kh.Pt("options")}ht(t,e){this.qt.ht(t),this.ba.clear();const i=this.Qt().At().N();i.enableConflation&&i.precomputeConflationOnInit&&this.Ea(i.precomputeConflationPriority),this.La(),this.va!==null&&(e&&e.Oa?this.va.Ve():t.length===0&&this.va.De());const n=this.Qt().Ks(this);this.Qt().za(n),this.Qt().Ba(this),this.Qt().Aa(),this.Qt().wr()}La(){this.Kh.Pt("data")}Na(t){const e=new Ky(this,t);return this.fa.push(e),this.Qt().Ba(this),e}Fa(t){const e=this.fa.indexOf(t);e!==-1&&this.fa.splice(e,1),this.Qt().Ba(this)}Wa(){return this.fa}Sh(){return this.xa}Lt(){const t=this.Ha();return t===null?null:{Wt:t.Wt[3],Ua:t.wt}}Ha(){const t=this.Qt().At().Ee();if(t===null)return null;const e=t.$a();return this.qt.Hn(e,1)}Un(){return this.qt}Pa(t){this.Sa=t,this.ba.clear()}ja(){return!!this.Qt().At().N().enableConflation&&this.qa()>1}Dr(t){if(!this.ja())return;const e=this.qa();if(!this.ba.has(e))return;const i=this.xa==="Custom",n=i&&this.Sa||void 0,r=i&&this.Kh.Ya?a=>{const l=a,c=this.Kh.Ya(l);return Array.isArray(c)?c:[typeof c=="number"?c:0]}:void 0,o=this.ga.Dr(this.qt.Ah(),t,e,n,i,r),h=On();h.ht(o),this.ba.set(e,h)}Ka(){const t=this.Qt().At().N().enableConflation;if(this.xa==="Custom"&&this.Sa===null)return this.qt;if(!t)return this.qt;const e=this.qa(),i=this.ba.get(e);return i||(this.Za(e),this.ba.get(e)??this.qt)}Ga(t){const e=this.qt.gh(t);return e===null?null:this.xa==="Bar"||this.xa==="Candlestick"||this.xa==="Custom"?{qr:e.Wt[0],Yr:e.Wt[1],Kr:e.Wt[2],Zr:e.Wt[3]}:e.Wt[3]}sa(t){const e=[];Xi(this.Ma,Ji,"top",e);const i=this.va;return i!==null&&i.Vt()&&(this.wa===null&&i.Be()&&(this.wa=setTimeout(()=>{this.wa=null,this.Qt().Xa()},0)),i.Ie(),e.unshift(i)),e}jn(){const t=[];this.Ja()||t.push(this.pa),t.push(this.Kh,this.pr);const e=this.fa.map(i=>i.Mr());return t.push(...e),Xi(this.Ma,Ji,"normal",t),t}Qa(){var r,o;const t=((o=(r=this.Kh).Qa)==null?void 0:o.call(r))??null;if(t===null)return null;const e=[];this.Ja()||e.push(this.pa),e.push(...t.tl),Xi(this.Ma,Ji,"normal",e);const i=[];i.push(...t.sa,this.pr);const n=this.fa.map(h=>h.Mr());return i.push(...n),{tl:e,sa:i}}ea(){return this.il(Ji,"bottom")}nl(t){return this.il(nw,t)}sl(t){return this.il(rw,t)}el(t,e){return this.Ma.map(i=>i.Qs(t,e)).filter(i=>i!==null)}cn(){return[this.vr,...this.fa.map(t=>t.gr())]}qn(t,e){if(e!==this.hn&&!this.Ja())return[];const i=[...this.mn];for(const n of this.fa)i.push(n.br());return this.Ma.forEach(n=>{i.push(...n.qn())}),i}dn(){const t=[];return this.Ma.forEach(e=>{t.push(...e.dn())}),t}da(t,e){if(this.yn.autoscaleInfoProvider!=null){const i=this.yn.autoscaleInfoProvider(()=>{const n=this.rl(t,e);return n===null?null:n.er()});return Us.rr(i)}return this.rl(t,e)}Zh(){const t=this.yn.priceFormat;return t.base??1/t.minMove}hl(){return this.al}Nn(){var t;this.Kh.Pt();for(const e of this.mn)e.Pt();for(const e of this.fa)e.Pt();this.pr.Pt(),this.pa.Pt(),(t=this.va)==null||t.Pt(),this.Ma.forEach(e=>e.Nn())}Ft(){return _(super.Ft())}Et(t){if(!((this.xa==="Line"||this.xa==="Area"||this.xa==="Baseline")&&this.yn.crosshairMarkerVisible))return null;const e=this.qt.gh(t);return e===null?null:{Mt:e.Wt[3],ft:this.ll(),Ht:this.ol(),zt:this._l(),Ot:this.ul(t)}}Ue(){return this.yn.title}Vt(){return this.yn.visible}cl(t){this.Ma.push(new sw(t,this))}dl(t){this.Ma=this.Ma.filter(e=>e.ta()!==t)}fl(){if(this.xa==="Custom")return t=>this.Kh.Ya(t)}pl(){if(this.xa==="Custom")return t=>this.Kh.vl(t)}ml(){return this.qt.Oh()}Ja(){return!an(this.Ft().wl())}rl(t,e){if(!Pi(t)||!Pi(e)||this.qt.Gi())return null;const i=this.xa==="Line"||this.xa==="Area"||this.xa==="Baseline"||this.xa==="Histogram"?[3]:[2,1],n=this.qt.Eh(t,e,i);let r=n!==null?new Q(n.$h,n.jh):null,o=null;if(this.Sh()==="Histogram"){const h=this.yn.base,a=new Q(h,h);r=r!==null?r.Ss(a):a}return this.Ma.forEach(h=>{const a=h.da(t,e);if(a!=null&&a.priceRange){const l=new Q(a.priceRange.minValue,a.priceRange.maxValue);r=r!==null?r.Ss(l):l}a!=null&&a.margins&&(o=a.margins)}),new Us(r,o)}ll(){switch(this.xa){case"Line":case"Area":case"Baseline":return this.yn.crosshairMarkerRadius}return 0}ol(){switch(this.xa){case"Line":case"Area":case"Baseline":{const t=this.yn.crosshairMarkerBorderColor;if(t.length!==0)return t}}return null}_l(){switch(this.xa){case"Line":case"Area":case"Baseline":return this.yn.crosshairMarkerBorderWidth}return 0}ul(t){switch(this.xa){case"Line":case"Area":case"Baseline":{const e=this.yn.crosshairMarkerBackgroundColor;if(e.length!==0)return e}}return this.ka().xh(t).eh}Ca(){switch(this.yn.priceFormat.type){case"custom":{const t=this.yn.priceFormat.formatter;this.al={format:t,formatTickmarks:this.yn.priceFormat.tickmarksFormatter??(e=>e.map(t))};break}case"volume":this.al=new Ny(this.yn.priceFormat.precision);break;case"percent":this.al=new du(Math.pow(10,this.yn.priceFormat.precision));break;default:{const t=Math.pow(10,this.yn.priceFormat.precision);this.al=new ln(t,this.yn.priceFormat.minMove*t)}}this.hn!==null&&this.hn.Ml()}il(t,e){const i=[];return Xi(this.Ma,t,e,i),i}qa(){const{gl:t,bl:e,Sl:i}=this.xl();return this.ga.Cr(t,e,i)}xl(){const t=this.Qt().At(),e=t.gl(),i=window.devicePixelRatio||1,n=t.N().conflationThresholdFactor;return{gl:e,bl:i,Sl:this.yn.conflationThresholdFactor??n??1}}Cl(t){const e=this.qt.Ah();let i;if(this.xa==="Custom"&&this.Sa!==null){const r=this.fl();if(!r)throw new Error(zy);i=this.ga.yr(e,t,this.Sa,!0,o=>r(o))}else i=this.ga.yr(e,t);const n=On();return n.ht(i),n}Za(t){const e=this.Cl(t);this.ba.set(t,e)}Ea(t){var i;if(this.xa==="Custom"&&(this.Sa===null||!this.fl()))return;this.ba.clear();const e=this.Qt().At().yl();for(const n of e){const r=()=>{this.Pl(n)},o=typeof window=="object"&&window||typeof self=="object"&&self||void 0;(i=o==null?void 0:o.scheduler)!=null&&i.postTask?o.scheduler.postTask(()=>{r()},{priority:t}):Promise.resolve().then(()=>r())}}Pl(t){if(this.ba.has(t)||this.qt.Ah().length===0)return;const e=this.Cl(t);this.ba.set(t,e)}}const hw=[3],aw=[0,1,2,3];class lw{constructor(t){this.yn=t}kl(t,e,i){let n=t;if(this.yn.mode===0)return n;const r=i.kn(),o=r.Lt();if(o===null)return n;const h=r.Nt(t,o),a=i.Tl().filter(c=>c instanceof cn).reduce((c,u)=>{if(i.Zs(u)||!u.Vt())return c;const d=u.Ft(),f=u.Un();if(d.Gi()||!f.ze(e))return c;const p=f.gh(e);if(p===null)return c;const m=Lt(u.Lt()),y=this.yn.mode===3?aw:hw;return c.concat(y.map(g=>d.Nt(p.Wt[g],m.Wt)))},[]);if(a.length===0)return n;a.sort((c,u)=>Math.abs(c-h)-Math.abs(u-h));const l=a[0];return n=r.Tn(l,o),n}}function gi(s,t,e){return Math.min(Math.max(s,t),e)}function Zi(s,t,e){return t-s<=e}class cw extends je{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null)return;const r=Math.max(1,Math.floor(i));t.lineWidth=r,(function(o,h){o.save(),o.lineWidth%2&&o.translate(.5,.5),h(),o.restore()})(t,()=>{const o=_(this.qt);if(o.Rl){t.strokeStyle=o.Dl,Fe(t,o.Vl),t.beginPath();for(const h of o.Il){const a=Math.round(h.Bl*i);t.moveTo(a,-r),t.lineTo(a,e.height+r)}t.stroke()}if(o.Al){t.strokeStyle=o.El,Fe(t,o.Ll),t.beginPath();for(const h of o.Ol){const a=Math.round(h.Bl*n);t.moveTo(-r,a),t.lineTo(e.width+r,a)}t.stroke()}})}}class uw{constructor(t){this.Xt=new cw,this.xt=!0,this.yt=t}Pt(){this.xt=!0}Tt(){if(this.xt){const t=this.yt.Qt().N().grid,e={Al:t.horzLines.visible,Rl:t.vertLines.visible,El:t.horzLines.color,Dl:t.vertLines.color,Ll:t.horzLines.style,Vl:t.vertLines.style,Ol:this.yt.kn().zl(),Il:(this.yt.Qt().At().zl()||[]).map(i=>({Bl:i.coord}))};this.Xt.ht(e),this.xt=!1}return this.Xt}}class dw{constructor(t){this.Kh=new uw(t)}Mr(){return this.Kh}}const Ln={Nl:4,Fl:1e-4};function _e(s,t){const e=100*(s-t)/t;return t<0?-e:e}function fw(s,t){const e=_e(s.Qe(),t),i=_e(s.tr(),t);return new Q(e,i)}function _i(s,t){const e=100*(s-t)/t+100;return t<0?-e:e}function pw(s,t){const e=_i(s.Qe(),t),i=_i(s.tr(),t);return new Q(e,i)}function Ws(s,t){const e=Math.abs(s);if(e<1e-15)return 0;const i=Math.log10(e+t.Fl)+t.Nl;return s<0?-i:i}function vi(s,t){const e=Math.abs(s);if(e<1e-15)return 0;const i=Math.pow(10,e-t.Nl)-t.Fl;return s<0?-i:i}function ni(s,t){if(s===null)return null;const e=Ws(s.Qe(),t),i=Ws(s.tr(),t);return new Q(e,i)}function ve(s,t){if(s===null)return null;const e=vi(s.Qe(),t),i=vi(s.tr(),t);return new Q(e,i)}function Dn(s){if(s===null)return Ln;const t=Math.abs(s.tr()-s.Qe());if(t>=1||t<1e-15)return Ln;const e=Math.ceil(Math.abs(Math.log10(t))),i=Ln.Nl+e;return{Nl:i,Fl:1/Math.pow(10,i)}}class Fn{constructor(t,e){if(this.Wl=t,this.Hl=e,(function(i){if(i<0)return!1;if(i>1e18)return!0;for(let n=i;n>1;n/=10)if(n%10!=0)return!1;return!0})(this.Wl))this.Ul=[2,2.5,2];else{this.Ul=[];for(let i=this.Wl;i!==1;){if(i%2==0)this.Ul.push(2),i/=2;else{if(i%5!=0)throw new Error("unexpected base");this.Ul.push(2,2.5),i/=5}if(this.Ul.length>100)throw new Error("something wrong with base")}}}$l(t,e,i){const n=this.Wl===0?0:1/this.Wl;let r=Math.pow(10,Math.max(0,Math.ceil(Math.log10(t-e)))),o=0,h=this.Hl[0];for(;;){const u=Zi(r,n,1e-14)&&r>n+1e-14,d=Zi(r,i*h,1e-14),f=Zi(r,1,1e-14);if(!(u&&d&&f))break;r/=h,h=this.Hl[++o%this.Hl.length]}if(r<=n+1e-14&&(r=n),r=Math.max(1,r),this.Ul.length>0&&(a=r,l=1,c=1e-14,Math.abs(a-l)<c))for(o=0,h=this.Ul[0];Zi(r,i*h,1e-14)&&r>n+1e-14;)r/=h,h=this.Ul[++o%this.Ul.length];var a,l,c;return r}}class fa{constructor(t,e,i,n){this.jl=[],this.Ki=t,this.Wl=e,this.ql=i,this.Yl=n}$l(t,e){if(t<e)throw new Error("high < low");const i=this.Ki.$t(),n=(t-e)*this.Kl()/i,r=new Fn(this.Wl,[2,2.5,2]),o=new Fn(this.Wl,[2,2,2.5]),h=new Fn(this.Wl,[2.5,2,2]),a=[];return a.push(r.$l(t,e,n),o.$l(t,e,n),h.$l(t,e,n)),(function(l){if(l.length<1)throw Error("array is empty");let c=l[0];for(let u=1;u<l.length;++u)l[u]<c&&(c=l[u]);return c})(a)}Zl(){const t=this.Ki,e=t.Lt();if(e===null)return void(this.jl=[]);const i=t.$t(),n=this.ql(i-1,e),r=this.ql(0,e),o=this.Ki.N().entireTextOnly?this.Gl()/2:0,h=o,a=i-1-o,l=Math.max(n,r),c=Math.min(n,r);if(l===c)return void(this.jl=[]);const u=this.$l(l,c);if(this.Xl(e,u,l,c,h,a),t.Jl()&&this.Ql(u,c,l)){const p=this.Ki.io();this.no(e,u,h,a,p,2*p)}const d=this.jl.map(p=>p.so),f=this.Ki.eo(d);for(let p=0;p<this.jl.length;p++)this.jl[p].ro=f[p]}zl(){return this.jl}Gl(){return this.Ki.P()}Kl(){return Math.ceil(this.Gl()*this.Ki.N().tickMarkDensity)}Xl(t,e,i,n,r,o){const h=this.jl,a=this.Ki;let l=i%e;l+=l<0?e:0;const c=i>=n?1:-1;let u=null,d=0;for(let f=i-l;f>n;f-=e){const p=this.Yl(f,t,!0);u!==null&&Math.abs(p-u)<this.Kl()||p<r||p>o||(d<h.length?(h[d].Bl=p,h[d].ro=a.ho(f),h[d].so=f):h.push({Bl:p,ro:a.ho(f),so:f}),d++,u=p,a.ao()&&(e=this.$l(f*c,n)))}h.length=d}no(t,e,i,n,r,o){const h=this.jl,a=this.lo(t,i,r,o),l=this.lo(t,n,-o,-r),c=this.Yl(0,t,!0)-this.Yl(e,t,!0);h.length>0&&h[0].Bl-a.Bl<c/2&&h.shift(),h.length>0&&l.Bl-h[h.length-1].Bl<c/2&&h.pop(),h.unshift(a),h.push(l)}lo(t,e,i,n){const r=(i+n)/2,o=this.ql(e+i,t),h=this.ql(e+n,t),a=Math.min(o,h),l=Math.max(o,h),c=Math.max(.1,this.$l(l,a)),u=this.ql(e+r,t),d=u-u%c,f=this.Yl(d,t,!0);return{ro:this.Ki.ho(d),Bl:f,so:d}}Ql(t,e,i){let n=Lt(this.Ki.lr());return this.Ki.ao()&&(n=ve(n,this.Ki.oo())),n.Qe()-e<t&&i-n.tr()<t}}function _u(s){return s.slice().sort((t,e)=>_(t.ln())-_(e.ln()))}var pa;(function(s){s[s.Normal=0]="Normal",s[s.Logarithmic=1]="Logarithmic",s[s.Percentage=2]="Percentage",s[s.IndexedTo100=3]="IndexedTo100"})(pa||(pa={}));const ma=new du,ga=new ln(100,1);function vu(s){return{visible:!0,autoScale:!0,...Ct(s)}}class mw{constructor(t,e,i,n,r){this._o=0,this.uo=null,this.hr=null,this.co=null,this.do={fo:!1,po:null},this.vo=!1,this.mo=0,this.wo=0,this.Mo=new F,this.bo=new F,this.So=[],this.xo=null,this.Co=null,this.yo=null,this.Po=null,this.ko=null,this.al=ga,this.To=Dn(null),this.Ro=t,this.yn=e,this.Do=i,this.Vo=n,this.Io=r,this.Bo=new fa(this,100,this.Ao.bind(this),this.Eo.bind(this))}wl(){return this.Ro}N(){return this.yn}mr(t){if(et(this.yn,t),this.Ml(),t.mode!==void 0&&this.Lo({ue:t.mode}),t.scaleMargins!==void 0){const e=Z(t.scaleMargins.top),i=Z(t.scaleMargins.bottom);if(e<0||e>1)throw new Error(`Invalid top margin - expect value between 0 and 1, given=${e}`);if(i<0||i>1)throw new Error(`Invalid bottom margin - expect value between 0 and 1, given=${i}`);if(e+i>1)throw new Error(`Invalid margins - sum of margins must be less than 1, given=${e+i}`);this.Oo(),this.yo=null}}zo(){return this.yn.autoScale}No(){return this.vo}ao(){return this.yn.mode===1}qe(){return this.yn.mode===2}Fo(){return this.yn.mode===3}oo(){return this.To}ue(){return{hs:this.yn.autoScale,Wo:this.yn.invertScale,ue:this.yn.mode}}Lo(t){const e=this.ue();let i=null;t.hs!==void 0&&(this.yn.autoScale=t.hs),t.ue!==void 0&&(this.yn.mode=t.ue,t.ue!==2&&t.ue!==3||(this.yn.autoScale=!0),this.do.fo=!1),e.ue===1&&t.ue!==e.ue&&((function(r,o){if(r===null)return!1;const h=vi(r.Qe(),o),a=vi(r.tr(),o);return isFinite(h)&&isFinite(a)})(this.hr,this.To)?(i=ve(this.hr,this.To),i!==null&&this.Ho(i)):this.yn.autoScale=!0),t.ue===1&&t.ue!==e.ue&&(i=ni(this.hr,this.To),i!==null&&this.Ho(i));const n=e.ue!==this.yn.mode;n&&(e.ue===2||this.qe())&&this.Ml(),n&&(e.ue===3||this.Fo())&&this.Ml(),t.Wo!==void 0&&e.Wo!==t.Wo&&(this.yn.invertScale=t.Wo,this.Uo()),this.bo.p(e,this.ue())}$o(){return this.bo}P(){return this.Do.fontSize}$t(){return this._o}jo(t){this._o!==t&&(this._o=t,this.Oo(),this.yo=null)}qo(){if(this.uo)return this.uo;const t=this.$t()-this.Yo()-this.Ko();return this.uo=t,t}lr(){return this.Zo(),this.hr}Ho(t,e){const i=this.hr;(e||i===null&&t!==null||i!==null&&!i.Xe(t))&&(this.yo=null,this.hr=t)}Go(t){this.Ho(t),this.Xo(t!==null)}Gi(){return this.Zo(),this._o===0||!this.hr||this.hr.Gi()}Jo(t){return this.Wo()?t:this.$t()-1-t}Nt(t,e){return this.qe()?t=_e(t,e):this.Fo()&&(t=_i(t,e)),this.Eo(t,e)}Qo(t,e,i){this.Zo();const n=this.Ko(),r=_(this.lr()),o=r.Qe(),h=r.tr(),a=this.qo()-1,l=this.Wo(),c=a/(h-o),u=i===void 0?0:i.from,d=i===void 0?t.length:i.to,f=this.t_();for(let p=u;p<d;p++){const m=t[p],y=m.Mt;if(isNaN(y))continue;let g=y;f!==null&&(g=f(m.Mt,e));const w=n+c*(g-o),E=l?w:this._o-1-w;m.ut=E}}i_(t,e,i){this.Zo();const n=this.Ko(),r=_(this.lr()),o=r.Qe(),h=r.tr(),a=this.qo()-1,l=this.Wo(),c=a/(h-o),u=i===void 0?0:i.from,d=i===void 0?t.length:i.to,f=this.t_();for(let p=u;p<d;p++){const m=t[p];let y=m.qr,g=m.Yr,w=m.Kr,E=m.Zr;f!==null&&(y=f(m.qr,e),g=f(m.Yr,e),w=f(m.Kr,e),E=f(m.Zr,e));let S=n+c*(y-o),B=l?S:this._o-1-S;m.n_=B,S=n+c*(g-o),B=l?S:this._o-1-S,m.s_=B,S=n+c*(w-o),B=l?S:this._o-1-S,m.e_=B,S=n+c*(E-o),B=l?S:this._o-1-S,m.r_=B}}Tn(t,e){const i=this.Ao(t,e);return this.h_(i,e)}h_(t,e){let i=t;return this.qe()?i=(function(n,r){return r<0&&(n=-n),n/100*r+r})(i,e):this.Fo()&&(i=(function(n,r){return n-=100,r<0&&(n=-n),n/100*r+r})(i,e)),i}Tl(){return this.So}Dt(){return this.Co||(this.Co=_u(this.So)),this.Co}a_(t){this.So.indexOf(t)===-1&&(this.So.push(t),this.Ml(),this.l_())}o_(t){const e=this.So.indexOf(t);if(e===-1)throw new Error("source is not attached to scale");this.So.splice(e,1),this.So.length===0&&(this.Lo({hs:!0}),this.Ho(null)),this.Ml(),this.l_()}Lt(){let t=null;for(const e of this.So){const i=e.Lt();i!==null&&(t===null||i.Ua<t.Ua)&&(t=i)}return t===null?null:t.Wt}Wo(){return this.yn.invertScale}zl(){const t=this.Lt()===null;if(this.yo!==null&&(t||this.yo.__===t))return this.yo.zl;this.Bo.Zl();const e=this.Bo.zl();return this.yo={zl:e,__:t},this.Mo.p(),e}u_(){return this.Mo}c_(t){this.qe()||this.Fo()||this.Po===null&&this.co===null&&(this.Gi()||(this.Po=this._o-t,this.co=_(this.lr()).Je()))}d_(t){if(this.qe()||this.Fo()||this.Po===null)return;this.Lo({hs:!1}),(t=this._o-t)<0&&(t=0);let e=(this.Po+.2*(this._o-1))/(t+.2*(this._o-1));const i=_(this.co).Je();e=Math.max(e,.1),i.nr(e),this.Ho(i)}f_(){this.qe()||this.Fo()||(this.Po=null,this.co=null)}p_(t){this.zo()||this.ko===null&&this.co===null&&(this.Gi()||(this.ko=t,this.co=_(this.lr()).Je()))}v_(t){if(this.zo()||this.ko===null)return;const e=_(this.lr()).ir()/(this.qo()-1);let i=t-this.ko;this.Wo()&&(i*=-1);const n=i*e,r=_(this.co).Je();r.sr(n),this.Ho(r,!0),this.yo=null}m_(){this.zo()||this.ko!==null&&(this.ko=null,this.co=null)}hl(){return this.al||this.Ml(),this.al}Ji(t,e){switch(this.yn.mode){case 2:return this.w_(_e(t,e));case 3:return this.hl().format(_i(t,e));default:return this.dr(t)}}ho(t){switch(this.yn.mode){case 2:return this.w_(t);case 3:return this.hl().format(t);default:return this.dr(t)}}eo(t){switch(this.yn.mode){case 2:return this.M_(t);case 3:return this.hl().formatTickmarks(t);default:return this.g_(t)}}Ta(t){return this.dr(t,_(this.xo).hl())}Ra(t,e){return t=_e(t,e),this.w_(t,ma)}b_(){return this.So}S_(t){this.do={po:t,fo:!1}}Nn(){this.So.forEach(t=>t.Nn())}Jl(){return this.yn.ensureEdgeTickMarksVisible&&this.zo()}io(){return this.P()/2}Ml(){this.yo=null;let t=1/0;this.xo=null;for(const i of this.So)i.ln()<t&&(t=i.ln(),this.xo=i);let e=100;this.xo!==null&&(e=Math.round(this.xo.Zh())),this.al=ga,this.qe()?(this.al=ma,e=100):this.Fo()?(this.al=new ln(100,1),e=100):this.xo!==null&&(this.al=this.xo.hl()),this.Bo=new fa(this,e,this.Ao.bind(this),this.Eo.bind(this)),this.Bo.Zl()}l_(){this.Co=null}x_(){return this.xo===null||this.qe()||this.Fo()?1:1/this.xo.Zh()}Xi(){return this.Io}Xo(t){this.vo=t}Yo(){return this.Wo()?this.yn.scaleMargins.bottom*this.$t()+this.wo:this.yn.scaleMargins.top*this.$t()+this.mo}Ko(){return this.Wo()?this.yn.scaleMargins.top*this.$t()+this.mo:this.yn.scaleMargins.bottom*this.$t()+this.wo}Zo(){this.do.fo||(this.do.fo=!0,this.C_())}Oo(){this.uo=null}Eo(t,e){if(this.Zo(),this.Gi())return 0;t=this.ao()&&t?Ws(t,this.To):t;const i=_(this.lr()),n=this.Ko()+(this.qo()-1)*(t-i.Qe())/i.ir();return this.Jo(n)}Ao(t,e){if(this.Zo(),this.Gi())return 0;const i=this.Jo(t),n=_(this.lr()),r=n.Qe()+n.ir()*((i-this.Ko())/(this.qo()-1));return this.ao()?vi(r,this.To):r}Uo(){this.yo=null,this.Bo.Zl()}C_(){if(this.No()&&!this.zo())return;const t=this.do.po;if(t===null)return;let e=null;const i=this.b_();let n=0,r=0;for(const a of i){if(!a.Vt())continue;const l=a.Lt();if(l===null)continue;const c=a.da(t.$a(),t.bi());let u=c&&c.lr();if(u!==null){switch(this.yn.mode){case 1:u=ni(u,this.To);break;case 2:u=fw(u,l.Wt);break;case 3:u=pw(u,l.Wt)}if(e=e===null?u:e.Ss(_(u)),c!==null){const d=c._r();d!==null&&(n=Math.max(n,d.above),r=Math.max(r,d.below))}}}if(this.Jl()&&(n=Math.max(n,this.io()),r=Math.max(r,this.io())),n===this.mo&&r===this.wo||(this.mo=n,this.wo=r,this.yo=null,this.Oo()),e!==null){if(e.Qe()===e.tr()){this.ao()&&(e=ve(e,this.To));const a=this.ao()?1e-8:1e-14,l=Math.max(5*this.x_(),Math.abs(e.Qe())*a);e=new Q(e.Qe()-l,e.tr()+l),this.ao()&&(e=ni(e,this.To))}if(this.ao()){const a=ve(e,this.To),l=Dn(a);if(o=l,h=this.To,o.Nl!==h.Nl||o.Fl!==h.Fl){const c=this.co!==null?ve(this.co,this.To):null;this.To=l,e=ni(a,l),c!==null&&(this.co=ni(c,l))}}this.Ho(e)}else this.hr===null&&(this.Ho(new Q(-.5,.5)),this.To=Dn(null));var o,h}t_(){return this.qe()?_e:this.Fo()?_i:this.ao()?t=>Ws(t,this.To):null}y_(t,e,i){return e==null?(i===void 0&&(i=this.hl()),i.format(t)):e(t)}P_(t,e,i){return e==null?(i===void 0&&(i=this.hl()),i.formatTickmarks(t)):e(t)}dr(t,e){return this.y_(t,this.Vo.priceFormatter,e)}g_(t,e){const i=this.Vo.priceFormatter;return this.P_(t,this.Vo.tickmarksPriceFormatter??(i?n=>n.map(i):void 0),e)}w_(t,e){return this.y_(t,this.Vo.percentageFormatter,e)}M_(t,e){const i=this.Vo.percentageFormatter;return this.P_(t,this.Vo.tickmarksPercentageFormatter??(i?n=>n.map(i):void 0),e)}}function _a(s){return s instanceof cn}class wr{constructor(t,e){this.So=[],this.k_=new Map,this._o=0,this.T_=0,this.R_=1,this.Co=null,this.D_=null,this.V_=!1,this.vn=!0,this.I_=new F,this.Ma=[],this.ha=t,this.sn=e,this.B_=new dw(this);const i=e.N();this.A_=this.E_("left",i.leftPriceScale),this.L_=this.E_("right",i.rightPriceScale),this.A_.$o().i(this.O_.bind(this,this.A_),this),this.L_.$o().i(this.O_.bind(this,this.L_),this),this.z_(i)}z_(t){if(t.leftPriceScale&&this.A_.mr(t.leftPriceScale),t.rightPriceScale&&this.L_.mr(t.rightPriceScale),t.localization&&(this.A_.Ml(),this.L_.Ml()),t.overlayPriceScales){const e=Array.from(this.k_.values());for(const i of e){const n=_(i[0].Ft());n.mr(t.overlayPriceScales),t.localization&&n.Ml()}}}N_(t){switch(t){case"left":return this.A_;case"right":return this.L_}return this.k_.has(t)?Z(this.k_.get(t))[0].Ft():null}m(){this.Qt().F_().u(this),this.A_.$o().u(this),this.L_.$o().u(this),this.So.forEach(t=>{t.m&&t.m()}),this.Ma=this.Ma.filter(t=>{const e=t.ta();return e.detached&&e.detached(),!1}),this.I_.p()}W_(){return this.R_}H_(t){this.R_=t}Qt(){return this.sn}nn(){return this.T_}$t(){return this._o}U_(t){this.T_=t,this.j_()}jo(t){this._o=t,this.A_.jo(t),this.L_.jo(t),this.So.forEach(e=>{if(this.Zs(e)){const i=e.Ft();i!==null&&i.jo(t)}}),this.j_()}q_(t){this.V_=t}Y_(){return this.V_}K_(t){this.vn=t}Vt(){return this.vn}Z_(){return this.So.filter(_a)}Tl(){return this.So}Zs(t){const e=t.Ft();return e===null||this.A_!==e&&this.L_!==e}a_(t,e,i){this.G_(t,e,i?t.ln():this.So.length)}o_(t,e){const i=this.So.indexOf(t);$(i!==-1,"removeDataSource: invalid data source"),this.So.splice(i,1),e||this.So.forEach((o,h)=>o._n(h));const n=_(t.Ft()).wl();if(this.k_.has(n)){const o=Z(this.k_.get(n)),h=o.indexOf(t);h!==-1&&(o.splice(h,1),o.length===0&&this.k_.delete(n))}const r=t.Ft();r&&r.Tl().indexOf(t)>=0&&(r.o_(t),this.X_(r)),this.J_()}Xs(t){return t===this.A_?"left":t===this.L_?"right":"overlay"}Q_(){return this.A_}tu(){return this.L_}iu(t,e){t.c_(e)}nu(t,e){t.d_(e),this.j_()}su(t){t.f_()}eu(t,e){t.p_(e)}ru(t,e){t.v_(e),this.j_()}hu(t){t.m_()}j_(){this.So.forEach(t=>{t.Nn()})}kn(){const[t,e]=this.au();let i=null;return t.N().visible&&t.Tl().length!==0?i=t:e.N().visible&&e.Tl().length!==0?i=e:this.So.length!==0&&(i=this.So[0].Ft()),i===null&&(i=this.Gs()??t),i}Gs(){const[t,e]=this.au();return t.N().visible?t:e.N().visible?e:null}X_(t){t!==null&&t.zo()&&this.lu(t)}ou(t){const e=this.ha.Ee();t.Lo({hs:!0}),e!==null&&t.S_(e),this.j_()}_u(){this.lu(this.A_),this.lu(this.L_)}uu(){this.X_(this.A_),this.X_(this.L_),this.So.forEach(t=>{this.Zs(t)&&this.X_(t.Ft())}),this.j_(),this.sn.wr()}Dt(){return this.Co===null&&(this.Co=_u(this.So)),this.Co}cu(){var o;const t=this.Dt(),e=(o=this.sn.fu())==null?void 0:o.du,i=this.sn.N().hoveredSeriesOnTop,n=this.D_;if(n!==null&&n.Zh===t&&n.pu===e&&n.vu===i)return n.mu;const r=(function(h,a,l){if(!l)return h;const c=h.indexOf(a);if(c===-1||c===h.length-1)return h;const u=[];for(let d=0;d<h.length;d++)d!==c&&u.push(h[d]);return u.push(h[c]),u})(t,e,i);return this.D_={Zh:t,pu:e,vu:i,mu:r},r}wu(t,e){e=gi(e,0,this.So.length-1);const i=this.So.indexOf(t);$(i!==-1,"setSeriesOrder: invalid data source"),this.So.splice(i,1),this.So.splice(e,0,t),this.So.forEach((n,r)=>n._n(r)),this.J_();for(const n of[this.A_,this.L_])n.l_(),n.Ml();this.sn.wr()}It(){return this.Dt().filter(_a)}Mu(){return this.I_}gu(){return this.B_}cl(t){this.Ma.push(new Zy(t))}dl(t){this.Ma=this.Ma.filter(e=>e.ta()!==t),t.detached&&t.detached(),this.sn.wr()}bu(){return this.Ma}el(t,e){return this.Ma.map(i=>i.Qs(t,e)).filter(i=>i!==null)}lu(t){const e=t.b_();if(e&&e.length>0&&!this.ha.Gi()){const i=this.ha.Ee();i!==null&&t.S_(i)}t.Nn()}G_(t,e,i){let n=this.N_(e);if(n===null&&(n=this.E_(e,this.sn.N().overlayPriceScales)),this.So.splice(i,0,t),!an(e)){const r=this.k_.get(e)||[];r.push(t),this.k_.set(e,r)}t._n(i),n.a_(t),t.un(n),this.X_(n),this.J_()}J_(){this.Co=null,this.D_=null}au(){return this.sn.N().defaultVisiblePriceScaleId==="left"?[this.A_,this.L_]:[this.L_,this.A_]}O_(t,e,i){e.ue!==i.ue&&this.lu(t)}E_(t,e){const i=new mw(t,vu(e),this.sn.N().layout,this.sn.N().localization,this.sn.Xi());return i.jo(this.$t()),i}}function br(s,t){return t===null||s.ee===2&&t.ee!==2||(t.ee!==2||s.ee===2)&&s.se!==t.se&&s.se<t.se}function yu(s){return{ie:s.ie,ne:s.ne}}function gw(s,t){return!t||s==="top"&&t!=="top"||s==="normal"&&t==="bottom"}function _w(s){return{se:s.distance??0,ee:s.hitTestPriority??(s.itemType==="marker"?2:0),re:s.itemType??"primitive",Su:s.cursorStyle,ie:s.externalId}}function ts(s){return{du:s.du,xu:yu(s.Cu),Su:s.Cu.Su,re:s.Cu.re??"primitive"}}function vw(s,t,e,i){var r;let n=null;for(const o of s){let h=((r=o.Qs)==null?void 0:r.call(o,t,e,i))??null;if(h===null){const a=o.Tt(i);h=a!==null&&a.Qs?a.Qs(t,e):null}if(h!==null){const a={yu:o,Cu:h};(n===null||br(a.Cu,n.Cu))&&(n=a)}}return n}function yw(s){return s.jn!==void 0}function wu(s,t,e){const i=[s,...s.Dt()].reverse(),n=(function(h,a,l){var f;let c,u,d;for(const p of h){const m=((f=p.el)==null?void 0:f.call(p,a,l))??[];for(const y of m){const g=_w(y);(gw(y.zOrder,c==null?void 0:c.zOrder)||y.zOrder===(c==null?void 0:c.zOrder)&&u!==void 0&&br(g,u)||y.zOrder===(c==null?void 0:c.zOrder)&&u===void 0)&&(c=y,u=g,d=p)}}return c&&d&&u?{Cu:u,Pu:c,du:d}:null})(i,t,e);if((n==null?void 0:n.Pu.zOrder)==="top")return ts(n);let r=null,o=null;for(const h of i){if(n&&n.du===h&&n.Pu.zOrder!=="bottom"&&!n.Pu.isBackground)return r??ts(n);if(yw(h)){const a=vw(h.jn(s),t,e,s);if(a!==null){const l={du:h,yu:a.yu,xu:yu(a.Cu),Su:a.Cu.Su,re:a.Cu.re??"primitive"};(r===null||br(a.Cu,o))&&(r=l,o=a.Cu)}}if(n&&n.du===h&&n.Pu.zOrder!=="bottom"&&n.Pu.isBackground)return r??ts(n)}return r!==null?r:n!=null&&n.Pu?ts(n):null}class ww{constructor(t,e,i=50){this.Is=0,this.Bs=1,this.As=1,this.Ls=new Map,this.Es=new Map,this.ku=t,this.Tu=e,this.Os=i}Ru(t){const e=t.time,i=this.Tu.cacheKey(e),n=this.Ls.get(i);if(n!==void 0)return n.Du;if(this.Is===this.Os){const o=this.Es.get(this.As);this.Es.delete(this.As),this.Ls.delete(Z(o)),this.As++,this.Is--}const r=this.ku(t);return this.Ls.set(i,{Du:r,Ws:this.Bs}),this.Es.set(this.Bs,i),this.Is++,this.Bs++,r}}class yi{constructor(t,e){$(t<=e,"right should be >= left"),this.Vu=t,this.Iu=e}$a(){return this.Vu}bi(){return this.Iu}Bu(){return this.Iu-this.Vu+1}ze(t){return this.Vu<=t&&t<=this.Iu}Xe(t){return this.Vu===t.$a()&&this.Iu===t.bi()}}function va(s,t){return s===null||t===null?s===t:s.Xe(t)}class bw{constructor(){this.Au=new Map,this.Ls=null,this.Eu=!1}Lu(t){this.Eu=t,this.Ls=null}Ou(t,e){this.zu(e),this.Ls=null;for(let i=e;i<t.length;++i){const n=t[i];let r=this.Au.get(n.timeWeight);r===void 0&&(r=[],this.Au.set(n.timeWeight,r)),r.push({index:i,time:n.time,weight:n.timeWeight,originalTime:n.originalTime})}}Nu(t,e,i,n,r){const o=Math.ceil(e/t);return this.Ls!==null&&this.Ls.Fu===o&&r===this.Ls.Wu&&i===this.Ls.Hu||(this.Ls={Wu:r,Hu:i,zl:this.Uu(o,i,n),Fu:o}),this.Ls.zl}zu(t){if(t===0)return void this.Au.clear();const e=[];this.Au.forEach((i,n)=>{t<=i[0].index?e.push(n):i.splice(he(i,t,r=>r.index<t),1/0)});for(const i of e)this.Au.delete(i)}Uu(t,e,i){let n=[];const r=o=>!e||i.has(o.index);for(const o of Array.from(this.Au.keys()).sort((h,a)=>a-h)){if(!this.Au.get(o))continue;const h=n;n=[];const a=h.length;let l=0;const c=Z(this.Au.get(o)),u=c.length;let d=1/0,f=-1/0;for(let p=0;p<u;p++){const m=c[p],y=m.index;for(;l<a;){const g=h[l],w=g.index;if(!(w<y&&r(g))){d=w;break}l++,n.push(g),f=w,d=1/0}if(d-y>=t&&y-f>=t&&r(m))n.push(m),f=y;else if(this.Eu)return h}for(;l<a;l++)r(h[l])&&n.push(h[l])}return n}}class Ie{constructor(t){this.$u=t}ju(){return this.$u===null?null:new yi(Math.floor(this.$u.$a()),Math.ceil(this.$u.bi()))}qu(){return this.$u}static Yu(){return new Ie(null)}}function Cw(s,t){return s.weight>t.weight?s:t}class Ew{constructor(t,e,i,n){this.T_=0,this.Ku=null,this.Zu=[],this.ko=null,this.Po=null,this.Gu=new bw,this.Xu=new Map,this.Ju=Ie.Yu(),this.Qu=!0,this.tc=new F,this.nc=new F,this.sc=new F,this.ec=null,this.rc=0,this.hc=null,this.ac=new Map,this.lc=-1,this.oc=[],this._c=1,this.yn=e,this.Vo=i,this.uc=e.rightOffset,this.cc=e.barSpacing,this.sn=t,this.dc(e),this.Tu=n,this.fc(),this.Gu.Lu(e.uniformDistribution),this.vc(),this.mc()}N(){return this.yn}wc(t){et(this.Vo,t),this.Mc(),this.fc()}mr(t){et(this.yn,t),this.yn.fixLeftEdge&&this.gc(),this.yn.fixRightEdge&&this.bc(),t.barSpacing!==void 0&&this.sn.Ms(t.barSpacing),t.rightOffset!==void 0&&this.sn.gs(t.rightOffset),this.dc(t),t.minBarSpacing===void 0&&t.maxBarSpacing===void 0||this.sn.Ms(t.barSpacing??this.cc),t.ignoreWhitespaceIndices!==void 0&&t.ignoreWhitespaceIndices!==this.yn.ignoreWhitespaceIndices&&this.mc(),this.Mc(),this.fc(),t.enableConflation===void 0&&t.conflationThresholdFactor===void 0||this.vc(),this.sc.p()}Rn(t){var e;return((e=this.Zu[t])==null?void 0:e.time)??null}en(t){return this.Zu[t]??null}Sc(t,e){if(this.Zu.length<1)return null;if(this.Tu.key(t)>this.Tu.key(this.Zu[this.Zu.length-1].time))return e?this.Zu.length-1:null;const i=he(this.Zu,this.Tu.key(t),(n,r)=>this.Tu.key(n.time)<r);return this.Tu.key(t)<this.Tu.key(this.Zu[i].time)?e?i:null:i}Gi(){return this.T_===0||this.Zu.length===0||this.Ku===null}xc(){return this.Zu.length>0}Ee(){return this.Cc(),this.Ju.ju()}yc(){return this.Cc(),this.Ju.qu()}Pc(){const t=this.Ee();if(t===null)return null;const e={from:t.$a(),to:t.bi()};return this.kc(e)}kc(t){const e=Math.round(t.from),i=Math.round(t.to),n=_(this.Tc()),r=_(this.Rc());return{from:_(this.en(Math.max(n,e))),to:_(this.en(Math.min(r,i)))}}Dc(t){return{from:_(this.Sc(t.from,!0)),to:_(this.Sc(t.to,!0))}}nn(){return this.T_}U_(t){if(!isFinite(t)||t<=0||this.T_===t)return;const e=this.yc(),i=this.T_;if(this.T_=t,this.Qu=!0,this.yn.lockVisibleTimeRangeOnResize&&i!==0){const n=this.cc*t/i;this.cc=n}if(this.yn.fixLeftEdge&&e!==null&&e.$a()<=0){const n=i-t;this.uc-=Math.round(n/this.cc)+1,this.Qu=!0}this.Vc(),this.Ic()}jt(t){if(this.Gi()||!Pi(t))return 0;const e=this.Bc()+this.uc-t;return this.T_-(e+.5)*this.cc-1}Ac(t,e){const i=this.Bc(),n=e===void 0?0:e.from,r=e===void 0?t.length:e.to;for(let o=n;o<r;o++){const h=t[o].wt,a=i+this.uc-h,l=this.T_-(a+.5)*this.cc-1;t[o]._t=l}}Ec(t,e){const i=Math.ceil(this.Lc(t));return e&&this.yn.ignoreWhitespaceIndices&&!this.Oc(i)?this.zc(i):i}gs(t){this.Qu=!0,this.uc=t,this.Ic(),this.sn.Nc(),this.sn.wr()}Fc(t){this.ec!==null&&(this.ec.Wc-=t);const e=this.uc;this.gs(e-t),this.rc+=e-this.uc}Hc(){return this.uc+this.rc}gl(){return this.cc}Ms(t){const e=this.cc;if(this.Uc(t),this.yn.rightOffsetPixels!==void 0&&e!==0){const i=this.uc*e/this.cc;this.uc=i}this.Ic(),this.sn.Nc(),this.sn.wr()}Wc(){return this.uc}zl(){if(this.Gi())return null;if(this.hc!==null)return this.hc;const t=this.cc,e=5*(this.sn.N().layout.fontSize+4)/8*(this.yn.tickMarkMaxCharacterLength||8),i=Math.round(e/t),n=_(this.Ee()),r=Math.max(n.$a(),n.$a()-i),o=Math.max(n.bi(),n.bi()-i),h=this.Gu.Nu(t,e,this.yn.ignoreWhitespaceIndices,this.ac,this.lc),a=this.Tc()+i,l=this.Rc()-i,c=this.$c(),u=this.yn.fixLeftEdge||c,d=this.yn.fixRightEdge||c;let f=0;for(const p of h){if(!(r<=p.index&&p.index<=o))continue;let m;f<this.oc.length?(m=this.oc[f],m.coord=this.jt(p.index),m.label=this.jc(p),m.weight=p.weight):(m={needAlignCoordinate:!1,coord:this.jt(p.index),label:this.jc(p),weight:p.weight},this.oc.push(m)),this.cc>e/2&&!c?m.needAlignCoordinate=!1:m.needAlignCoordinate=u&&p.index<=a||d&&p.index>=l,f++}return this.oc.length=f,this.hc=this.oc,this.oc}qc(){let t;this.Qu=!0,this.Ms(this.yn.barSpacing),t=this.yn.rightOffsetPixels!==void 0?this.yn.rightOffsetPixels/this.gl():this.yn.rightOffset,this.gs(t)}Yc(t){this.Qu=!0,this.Ku=t,this.Ic(),this.gc()}Kc(t,e){const i=this.Lc(t),n=this.gl(),r=n+e*(n/10);this.Ms(r),this.yn.rightBarStaysOnScroll||this.gs(this.Wc()+(i-this.Lc(t)))}c_(t){this.ko&&this.m_(),this.Po===null&&this.ec===null&&(this.Gi()||(this.Po=t,this.Zc()))}d_(t){if(this.ec===null)return;const e=gi(this.T_-t,0,this.T_),i=gi(this.T_-_(this.Po),0,this.T_);e!==0&&i!==0&&this.Ms(this.ec.gl*e/i)}f_(){this.Po!==null&&(this.Po=null,this.Gc())}p_(t){this.ko===null&&this.ec===null&&(this.Gi()||(this.ko=t,this.Zc()))}v_(t){if(this.ko===null)return;const e=(this.ko-t)/this.gl();this.uc=_(this.ec).Wc+e,this.Qu=!0,this.Ic()}m_(){this.ko!==null&&(this.ko=null,this.Gc())}Xc(){this.Jc(this.yn.rightOffset)}Jc(t,e=400){if(!isFinite(t))throw new RangeError("offset is required and must be finite number");if(!isFinite(e)||e<=0)throw new RangeError("animationDuration (optional) must be finite positive number");let i=this.uc;const n=performance.now();this.sn.ps({Qc:r=>(r-n)/e>=1,td:r=>{const o=Math.max(0,(r-n)/e);return o>=1?t:i+(t-i)*o},sr:r=>{const o=(performance.now()-n)/e;o<1&&(i-=r/(1-o))}})}Pt(t,e){this.Qu=!0,this.Zu=t,this.Gu.Ou(t,e),this.Ic()}nd(){return this.tc}sd(){return this.nc}ed(){return this.sc}Bc(){return this.Ku||0}rd(t,e){const i=t.Bu(),n=e&&this.yn.rightOffsetPixels||0;this.Uc((this.T_-n)/i),this.uc=t.bi()-this.Bc(),e&&(this.uc=n?n/this.gl():this.yn.rightOffset),this.Ic(),this.Qu=!0,this.sn.Nc(),this.sn.wr()}hd(){const t=this.Tc(),e=this.Rc();if(t===null||e===null)return;const i=!this.yn.rightOffsetPixels&&this.yn.rightOffset||0;this.rd(new yi(t,e+i),!0)}ad(t){const e=new yi(t.from,t.to);this.rd(e)}rn(t){return this.Vo.timeFormatter!=null?this.Vo.timeFormatter(t.originalTime):this.Tu.formatHorzItem(t.time)}mc(){if(!this.yn.ignoreWhitespaceIndices)return;this.ac.clear();const t=this.sn.Jn();for(const e of t)for(const i of e.ml())this.ac.set(i,!0);this.lc++}ld(){return this._c}yl(){const t=1/(window.devicePixelRatio||1),e=this.yn.minBarSpacing;if(e>=t)return[1];const i=[1];let n=2;for(;n<=512;)e<t/n&&i.push(n),n*=2;return i}$c(){const t=this.sn.N().handleScroll,e=this.sn.N().handleScale;return!(t.horzTouchDrag||t.mouseWheel||t.pressedMouseMove||t.vertTouchDrag||e.axisDoubleClickReset.time||e.axisPressedMouseMove.time||e.mouseWheel||e.pinch)}Tc(){return this.Zu.length===0?null:0}Rc(){return this.Zu.length===0?null:this.Zu.length-1}od(t){return(this.T_-1-t)/this.cc}Lc(t){const e=this.od(t),i=this.Bc()+this.uc-e;return Math.round(1e6*i)/1e6}Uc(t){const e=this.cc;this.cc=t,this.Vc(),e!==this.cc&&(this.Qu=!0,this._d(),this.vc())}Cc(){if(!this.Qu)return;if(this.Qu=!1,this.Gi())return void this.ud(Ie.Yu());const t=this.Bc(),e=this.T_/this.cc,i=this.uc+t,n=new yi(i-e+1,i);this.ud(new Ie(n))}Vc(){const t=gi(this.cc,this.dd(),this.fd());this.cc!==t&&(this.cc=t,this.Qu=!0)}fd(){return this.yn.maxBarSpacing>0?this.yn.maxBarSpacing:.5*this.T_}dd(){return this.yn.fixLeftEdge&&this.yn.fixRightEdge&&this.Zu.length!==0?this.T_/this.Zu.length:this.yn.minBarSpacing}vc(){if(!this.yn.enableConflation)return void(this._c=1);const t=1/(window.devicePixelRatio||1)*(this.yn.conflationThresholdFactor??1);if(this.cc>=t)return void(this._c=1);const e=t/this.cc,i=Math.pow(2,Math.floor(Math.log2(e)));this._c=Math.min(i,512)}Ic(){const t=this.pd();t!==null&&this.uc<t&&(this.uc=t,this.Qu=!0);const e=this.vd();this.uc>e&&(this.uc=e,this.Qu=!0)}pd(){const t=this.Tc(),e=this.Ku;return t===null||e===null?null:t-e-1+(this.yn.fixLeftEdge?this.T_/this.cc:Math.min(2,this.Zu.length,this.T_/this.cc))}vd(){return this.yn.fixRightEdge?0:this.T_/this.cc-Math.min(2,this.Zu.length,this.T_/this.cc)}Zc(){this.ec={gl:this.gl(),Wc:this.Wc()}}Gc(){this.ec=null}jc(t){let e=this.Xu.get(t.weight);return e===void 0&&(e=new ww(i=>this.md(i),this.Tu),this.Xu.set(t.weight,e)),e.Ru(t)}md(t){return this.Tu.formatTickmark(t,this.Vo)}ud(t){const e=this.Ju;this.Ju=t,va(e.ju(),this.Ju.ju())||this.tc.p(),va(e.qu(),this.Ju.qu())||this.nc.p(),this._d()}_d(){this.hc=null}Mc(){this._d(),this.Xu.clear()}fc(){this.Tu.updateFormatter(this.Vo)}gc(){if(!this.yn.fixLeftEdge)return;const t=this.Tc();if(t===null)return;const e=this.Ee();if(e===null)return;const i=e.$a()-t;if(i<0){const n=this.uc-i-1;this.gs(n)}this.Vc()}bc(){this.Ic(),this.Vc()}Oc(t){return!this.yn.ignoreWhitespaceIndices||this.ac.get(t)||!1}zc(t){const e=(function*(n){const r=Math.round(n),o=r<n;let h=1;for(;;)o?(yield r+h,yield r-h):(yield r-h,yield r+h),h++})(t),i=this.Rc();for(;i;){const n=e.next().value;if(this.ac.get(n))return n;if(n<0||n>i)break}return t}dc(t){if(t.rightOffsetPixels!==void 0){const e=t.rightOffsetPixels/(t.barSpacing||this.cc);this.sn.gs(e)}}}var ya,wa,ba,Ca,Ea;(function(s){s[s.OnTouchEnd=0]="OnTouchEnd",s[s.OnNextTap=1]="OnNextTap"})(ya||(ya={}));class Sw{constructor(t,e,i){this.wd=null,this.Md=[],this.gd=[],this.bd=null,this.T_=0,this.Sd=null,this.xd=new F,this.Cd=new F,this.yd=null,this.Pd=t,this.yn=e,this.Tu=i,this.Io=new _y(this.yn.layout.colorParsers),this.kd=new gy(this),this.ha=new Ew(this,e.timeScale,this.yn.localization,i),this.Ct=new Ay(this,e.crosshair),this.Td=new lw(e.crosshair),e.addDefaultPane&&(this.Rd(0),this.Md[0].H_(2)),this.Dd=this.Vd(0),this.Id=this.Vd(1)}Ia(){this.Bd(H.ys())}wr(){this.Bd(H.Cs())}Xa(){this.Bd(new H(1))}Ba(t){const e=this.Ad(t);this.Bd(e)}fu(){return this.Sd}Ed(t){var i,n,r,o,h,a,l,c,u;if(((i=this.Sd)==null?void 0:i.du)===(t==null?void 0:t.du)&&((r=(n=this.Sd)==null?void 0:n.xu)==null?void 0:r.ie)===((o=t==null?void 0:t.xu)==null?void 0:o.ie)&&((a=(h=this.Sd)==null?void 0:h.xu)==null?void 0:a.ne)===((l=t==null?void 0:t.xu)==null?void 0:l.ne)&&((c=this.Sd)==null?void 0:c.Su)===(t==null?void 0:t.Su)&&((u=this.Sd)==null?void 0:u.re)===(t==null?void 0:t.re))return;const e=this.Sd;this.Sd=t,e!==null&&this.Ba(e.du),t!==null&&t.du!==(e==null?void 0:e.du)&&this.Ba(t.du)}N(){return this.yn}mr(t){et(this.yn,t),this.Md.forEach(e=>e.z_(t)),t.timeScale!==void 0&&this.ha.mr(t.timeScale),t.localization!==void 0&&this.ha.wc(t.localization),(t.leftPriceScale||t.rightPriceScale)&&this.xd.p(),this.Dd=this.Vd(0),this.Id=this.Vd(1),this.Ia()}Ld(t,e,i=0){const n=this.Md[i];if(n===void 0)return;if(t==="left")return et(this.yn,{leftPriceScale:e}),n.z_({leftPriceScale:e}),this.xd.p(),void this.Ia();if(t==="right")return et(this.yn,{rightPriceScale:e}),n.z_({rightPriceScale:e}),this.xd.p(),void this.Ia();const r=this.Od(t,i);r!==null&&(r.Ft.mr(e),this.xd.p())}Od(t,e){const i=this.Md[e];if(i===void 0)return null;const n=i.N_(t);return n!==null?{Kn:i,Ft:n}:null}At(){return this.ha}Zn(){return this.Md}zd(){return this.Ct}Nd(){return this.Cd}Fd(t,e){t.jo(e),this.Nc()}U_(t){this.T_=t,this.ha.U_(this.T_),this.Md.forEach(e=>e.U_(t)),this.Nc()}Wd(t){this.Md.length!==1&&($(t>=0&&t<this.Md.length,"Invalid pane index"),this.Hd(this.Md[t])||(this.Md.splice(t,1),this.Ia()))}Hd(t){return t.Vt()&&this.Md.every(e=>e===t||!e.Vt())}Ud(t,e){const i=this.Md.filter(d=>d.Vt());if(i.length<2)return;$(t>=0&&t<this.Md.length,"Invalid pane index");const n=this.Md[t];if(!n.Vt())return;const r=i.reduce((d,f)=>d+f.W_(),0),o=i.reduce((d,f)=>d+f.$t(),0),h=o-30*(i.length-1);e=Math.min(h,Math.max(30,e));const a=r/o,l=n.$t();n.H_(e*a);let c=e-l,u=i.length-1;for(const d of i)if(d!==n){const f=Math.min(h,Math.max(30,d.$t()-c/u));c-=d.$t()-f,u-=1;const p=f*a;d.H_(p)}this.Ia()}$d(t,e){$(t>=0&&t<this.Md.length&&e>=0&&e<this.Md.length,"Invalid pane index");const i=this.Md[t],n=this.Md[e];this.Md[t]=n,this.Md[e]=i,this.Ia()}jd(t,e){if($(t>=0&&t<this.Md.length&&e>=0&&e<this.Md.length,"Invalid pane index"),t===e)return;const[i]=this.Md.splice(t,1);this.Md.splice(e,0,i),this.Ia()}iu(t,e,i){t.iu(e,i)}nu(t,e,i){t.nu(e,i),this.Aa(),this.Bd(this.qd(t,2))}su(t,e){t.su(e),this.Bd(this.qd(t,2))}eu(t,e,i){e.zo()||t.eu(e,i)}ru(t,e,i){e.zo()||(t.ru(e,i),this.Aa(),this.Bd(this.qd(t,2)))}hu(t,e){e.zo()||(t.hu(e),this.Bd(this.qd(t,2)))}ou(t,e){t.ou(e),this.Bd(this.qd(t,2))}Yd(t){this.ha.c_(t)}Kd(t,e){const i=this.At();if(i.Gi()||e===0)return;const n=i.nn();t=Math.max(1,Math.min(t,n)),i.Kc(t,e),this.Nc()}Zd(t){this.Gd(0),this.Xd(t),this.Jd()}Qd(t){this.ha.d_(t),this.Nc()}tf(){this.ha.f_(),this.wr()}Gd(t){this.ha.p_(t)}Xd(t){this.ha.v_(t),this.Nc()}Jd(){this.ha.m_(),this.wr()}Jn(){return this.gd}Wn(){return this.bd===null&&(this.bd=this.gd.filter(t=>t.Vt())),this.bd}Va(){this.bd=null}if(t,e,i,n,r){this.Ct.Vn(t,e);let o=NaN,h=this.ha.Ec(t,!0);const a=this.ha.Ee();a!==null&&(h=Math.min(Math.max(a.$a(),h),a.bi())),h=this.Ct.Fn(h);const l=n.kn(),c=l.Lt();if(c!==null&&(o=l.Tn(e,c)),o=this.Td.kl(o,h,n),this.Ct.En(h,o,n),this.Xa(),!r){const u=wu(n,t,e);this.Ed(u&&{du:u.du,xu:u.xu,Su:u.Su||null,re:u.re}),this.Cd.p(this.Ct.Bt(),{x:t,y:e},i)}}nf(t,e,i){const n=i.kn(),r=n.Lt(),o=n.Nt(t,_(r)),h=this.ha.Sc(e,!0),a=this.ha.jt(_(h));this.if(a,o,null,i,!0)}sf(t){this.zd().On(),this.Xa(),t||this.Cd.p(null,null,null)}Aa(){const t=this.Ct.Kn();if(t!==null){const e=this.Ct.Bn(),i=this.Ct.An();this.if(e,i,null,t)}this.Ct.Nn()}ef(t,e,i){const n=this.ha.Rn(0);e!==void 0&&i!==void 0&&this.ha.Pt(e,i);const r=this.ha.Rn(0),o=this.ha.Bc(),h=this.ha.Ee();if(h!==null&&n!==null&&r!==null){const a=h.ze(o),l=this.Tu.key(n)>this.Tu.key(r),c=t!==null&&t>o&&!l,u=this.ha.N().allowShiftVisibleRangeOnWhitespaceReplacement,d=a&&(i!==void 0||u)&&this.ha.N().shiftVisibleRangeOnNewBar;if(c&&!d){const f=t-o;return this.ha.Yc(t),this.ha.Fc(f),void this.rf(f)}}this.ha.Yc(t)}za(t){t!==null&&t.uu()}Ks(t){if((function(i){return i instanceof wr})(t))return t;const e=this.Md.find(i=>i.Dt().includes(t));return e===void 0?null:e}Nc(){this.Md.forEach(t=>t.uu()),this.Aa()}m(){this.Md.forEach(t=>t.m()),this.Md.length=0,this.yn.localization.priceFormatter=void 0,this.yn.localization.percentageFormatter=void 0,this.yn.localization.timeFormatter=void 0}hf(){return this.kd}Js(){return this.kd.N()}F_(){return this.xd}af(t,e){const i=this.Rd(e);this.lf(t,i),this.gd.push(t),this.Va(),this.gd.length===1?this.Ia():this.wr()}_f(t){const e=this.Ks(t),i=this.gd.indexOf(t);$(i!==-1,"Series not found");const n=_(e);this.gd.splice(i,1),n.o_(t),t.m&&t.m(),this.Va(),this.ha.mc(),this.uf(n)}Da(t,e){const i=_(this.Ks(t));i.o_(t,!0),i.a_(t,e,!0)}hd(){const t=H.Cs();t.us(),this.Bd(t)}cf(t){const e=H.Cs();e.fs(t),this.Bd(e)}ws(){const t=H.Cs();t.ws(),this.Bd(t)}Ms(t){const e=H.Cs();e.Ms(t),this.Bd(e)}gs(t){const e=H.Cs();e.gs(t),this.Bd(e)}ps(t){this.wd=t;const e=H.Cs();e.ps(t),this.Bd(e)}cs(){this.wd=null;const t=H.Cs();t.cs(),this.Bd(t)}df(){const t=this.yn.defaultVisiblePriceScaleId,e=this.yn.leftPriceScale.visible;return e!==this.yn.rightPriceScale.visible?e?"left":"right":t}ff(t,e){if($(e>=0,"Index should be greater or equal to 0"),e===this.pf(t))return;const i=_(this.Ks(t));i.o_(t);const n=this.Rd(e);this.lf(t,n);let r=!1;i.Tl().length===0&&(r=this.uf(i)),r||this.Ia()}vf(){return this.Id}$(){return this.Dd}Ut(t){const e=this.Id,i=this.Dd;if(e===i)return e;if(t=Math.max(0,Math.min(100,Math.round(100*t))),this.yd===null||this.yd.oh!==i||this.yd._h!==e)this.yd={oh:i,_h:e,mf:new Map};else{const r=this.yd.mf.get(t);if(r!==void 0)return r}const n=this.Io.tt(i,e,t/100);return this.yd.mf.set(t,n),n}wf(t){return this.Md.indexOf(t)}Xi(){return this.Io}Mf(){return this.gf()}gf(t){const e=new wr(this.ha,this);this.Md.push(e);const i=t??this.Md.length-1,n=H.ys();return n.es(i,{rs:0,hs:!0}),this.Bd(n),e}Rd(t){return $(t>=0,"Index should be greater or equal to 0"),(t=Math.min(this.Md.length,t))<this.Md.length?this.Md[t]:this.gf(t)}pf(t){return this.Md.findIndex(e=>e.Z_().includes(t))}qd(t,e){const i=new H(e);if(t!==null){const n=this.Md.indexOf(t);i.es(n,{rs:e})}return i}Ad(t,e){return e===void 0&&(e=2),this.qd(this.Ks(t),e)}Bd(t){this.Pd&&this.Pd(t),this.Md.forEach(e=>e.gu().Mr().Pt())}lf(t,e){const i=t.N().priceScaleId,n=i!==void 0?i:this.df();e.a_(t,n),an(n)||t.mr(t.N())}Vd(t){const e=this.yn.layout;return e.background.type==="gradient"?t===0?e.background.topColor:e.background.bottomColor:e.background.color}uf(t){return!t.Y_()&&t.Tl().length===0&&this.Md.length>1&&!this.Hd(t)&&(this.Md.splice(this.wf(t),1),this.Ia(),!0)}rf(t){this.wd!==null&&this.wd.sr(t)}}function bu(s){if(s>=1)return 0;let t=0;for(;t<8;t++){const e=Math.round(s);if(Math.abs(e-s)<1e-8)return t;s*=10}return t}function Cr(s){return!Be(s)&&!Hi(s)}function Cu(s){return Be(s)}(function(s){s[s.Disabled=0]="Disabled",s[s.Continuous=1]="Continuous",s[s.OnDataUpdate=2]="OnDataUpdate"})(wa||(wa={})),(function(s){s[s.LastBar=0]="LastBar",s[s.LastVisible=1]="LastVisible"})(ba||(ba={})),(function(s){s.Solid="solid",s.VerticalGradient="gradient"})(Ca||(Ca={})),(function(s){s[s.Year=0]="Year",s[s.Month=1]="Month",s[s.DayOfMonth=2]="DayOfMonth",s[s.Time=3]="Time",s[s.TimeWithSeconds=4]="TimeWithSeconds"})(Ea||(Ea={}));const Sa=s=>s.getUTCFullYear();function Tw(s,t,e){return t.replace(/yyyy/g,(i=>Et(Sa(i),4))(s)).replace(/yy/g,(i=>Et(Sa(i)%100,2))(s)).replace(/MMMM/g,((i,n)=>new Date(i.getUTCFullYear(),i.getUTCMonth(),1).toLocaleString(n,{month:"long"}))(s,e)).replace(/MMM/g,((i,n)=>new Date(i.getUTCFullYear(),i.getUTCMonth(),1).toLocaleString(n,{month:"short"}))(s,e)).replace(/MM/g,(i=>Et((n=>n.getUTCMonth()+1)(i),2))(s)).replace(/dd/g,(i=>Et((n=>n.getUTCDate())(i),2))(s))}class Eu{constructor(t="yyyy-MM-dd",e="default"){this.bf=t,this.Sf=e}Ru(t){return Tw(t,this.bf,this.Sf)}}class Iw{constructor(t){this.xf=t||"%h:%m:%s"}Ru(t){return this.xf.replace("%h",Et(t.getUTCHours(),2)).replace("%m",Et(t.getUTCMinutes(),2)).replace("%s",Et(t.getUTCSeconds(),2))}}const Mw={Cf:"yyyy-MM-dd",yf:"%h:%m:%s",Pf:" ",kf:"default"};class Rw{constructor(t={}){const e={...Mw,...t};this.Tf=new Eu(e.Cf,e.kf),this.Rf=new Iw(e.yf),this.Df=e.Pf}Ru(t){return`${this.Tf.Ru(t)}${this.Df}${this.Rf.Ru(t)}`}}function es(s){return 60*s*60*1e3}function Bn(s){return 60*s*1e3}const is=[{Vf:(Ta=1,1e3*Ta),If:10},{Vf:Bn(1),If:20},{Vf:Bn(5),If:21},{Vf:Bn(30),If:22},{Vf:es(1),If:30},{Vf:es(3),If:31},{Vf:es(6),If:32},{Vf:es(12),If:33}];var Ta;function Ia(s,t){if(s.getUTCFullYear()!==t.getUTCFullYear())return 70;if(s.getUTCMonth()!==t.getUTCMonth())return 60;if(s.getUTCDate()!==t.getUTCDate())return 50;for(let e=is.length-1;e>=0;--e)if(Math.floor(t.getTime()/is[e].Vf)!==Math.floor(s.getTime()/is[e].Vf))return is[e].If;return 0}function Un(s){let t=s;if(Hi(s)&&(t=Io(s)),!Cr(t))throw new Error("time must be of type BusinessDay");const e=new Date(Date.UTC(t.year,t.month-1,t.day,0,0,0,0));return{Bf:Math.round(e.getTime()/1e3),Af:t}}function Ma(s){if(!Cu(s))throw new Error("time must be of type isUTCTimestamp");return{Bf:s}}const Aw=/^\d\d\d\d-\d\d-\d\d$/;function Io(s){if(!Aw.test(s))throw new Error(`Invalid date string=${s}, expected format=yyyy-mm-dd`);const t=new Date(s);if(isNaN(t.getTime()))throw new Error(`Invalid date string=${s}, expected format=yyyy-mm-dd`);return{day:t.getUTCDate(),month:t.getUTCMonth()+1,year:t.getUTCFullYear()}}function Ra(s){Hi(s.time)&&(s.time=Io(s.time))}class Aa{options(){return this.yn}setOptions(t){this.yn=t,this.updateFormatter(t.localization)}preprocessData(t){Array.isArray(t)?(function(e){e.forEach(Ra)})(t):Ra(t)}createConverterToInternalObj(t){return _((function(e){return e.length===0?null:Cr(e[0].time)||Hi(e[0].time)?Un:Ma})(t))}key(t){return typeof t=="object"&&"Bf"in t?t.Bf:this.key(this.convertHorzItemToInternal(t))}cacheKey(t){const e=t;return e.Af===void 0?new Date(1e3*e.Bf).getTime():new Date(Date.UTC(e.Af.year,e.Af.month-1,e.Af.day)).getTime()}convertHorzItemToInternal(t){return Cu(e=t)?Ma(e):Cr(e)?Un(e):Un(Io(e));var e}updateFormatter(t){if(!this.yn)return;const e=t.dateFormat;this.yn.timeScale.timeVisible?this.Ef=new Rw({Cf:e,yf:this.yn.timeScale.secondsVisible?"%h:%m:%s":"%h:%m",Pf:"   ",kf:t.locale}):this.Ef=new Eu(e,t.locale)}formatHorzItem(t){const e=t;return this.Ef.Ru(new Date(1e3*e.Bf))}formatTickmark(t,e){const i=(function(r,o,h){switch(r){case 0:case 10:return o?h?4:3:2;case 20:case 21:case 22:case 30:case 31:case 32:case 33:return o?3:2;case 50:return 2;case 60:return 1;case 70:return 0}})(t.weight,this.yn.timeScale.timeVisible,this.yn.timeScale.secondsVisible),n=this.yn.timeScale;if(n.tickMarkFormatter!==void 0){const r=n.tickMarkFormatter(t.originalTime,i,e.locale);if(r!==null)return r}return(function(r,o,h){const a={timeZone:"UTC"};switch(o){case 0:a.year="numeric";break;case 1:a.month="short";break;case 2:a.day="numeric";break;case 3:a.hour12=!1,a.hour="2-digit",a.minute="2-digit";break;case 4:a.hour12=!1,a.hour="2-digit",a.minute="2-digit",a.second="2-digit"}return(r.Af===void 0?new Date(1e3*r.Bf):new Date(Date.UTC(r.Af.year,r.Af.month-1,r.Af.day))).toLocaleString(h,a)})(t.time,i,e.locale)}maxTickMarkWeight(t){let e=t.reduce(Cw,t[0]).weight;return e>30&&e<50&&(e=30),e}fillWeightsForPoints(t,e){(function(i,n=0){if(i.length===0)return;let r=n===0?null:i[n-1].time.Bf,o=r!==null?new Date(1e3*r):null,h=0;for(let a=n;a<i.length;++a){const l=i[a],c=new Date(1e3*l.time.Bf);o!==null&&(l.timeWeight=Ia(c,o)),h+=l.time.Bf-(r||l.time.Bf),r=l.time.Bf,o=c}if(n===0&&i.length>1){const a=Math.ceil(h/(i.length-1)),l=new Date(1e3*(i[0].time.Bf-a));i[0].timeWeight=Ia(new Date(1e3*i[0].time.Bf),l)}})(t,e)}static Lf(t){return et({localization:{dateFormat:"dd MMM 'yy"}},t??{})}}const Ue=typeof window<"u";function Na(){return!!Ue&&window.navigator.userAgent.toLowerCase().indexOf("firefox")>-1}function Vn(){return!!Ue&&/iPhone|iPad|iPod/.test(window.navigator.platform)}function Nw(s,t){switch(s){case"custom":return t!==void 0?"custom-object":"series";case"price-line":return"custom-price-line";case"marker":return"series-marker";case"primitive":return"primitive";default:return"series"}}function Er(s){return s+s%2}function Pw(s){Ue&&window.chrome!==void 0&&s.addEventListener("mousedown",t=>{if(t.button===1)return t.preventDefault(),!1})}class un{constructor(t,e,i){this.Of=0,this.zf=null,this.Nf={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY},this.Ff=0,this.Wf=null,this.Hf={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY},this.Uf=null,this.$f=!1,this.jf=null,this.qf=null,this.Yf=!1,this.Kf=!1,this.Zf=!1,this.Gf=null,this.Xf=null,this.Jf=null,this.Qf=null,this.tp=null,this.ip=null,this.np=null,this.sp=0,this.ep=!1,this.rp=!1,this.hp=!1,this.ap=0,this.lp=null,this.op=!Vn(),this._p=n=>{this.up(n)},this.cp=n=>{if(this.dp(n)){const r=this.fp(n);if(++this.Ff,this.Wf&&this.Ff>1){const{pp:o}=this.vp(ut(n),this.Hf);o<30&&!this.Zf&&this.mp(r,this.Mp.wp),this.gp()}}else{const r=this.fp(n);if(++this.Of,this.zf&&this.Of>1){const{pp:o}=this.vp(ut(n),this.Nf);o<5&&!this.Kf&&this.bp(r,this.Mp.Sp),this.xp()}}},this.Cp=t,this.Mp=e,this.yn=i,this.yp()}m(){this.Gf!==null&&(this.Gf(),this.Gf=null),this.Xf!==null&&(this.Xf(),this.Xf=null),this.Qf!==null&&(this.Qf(),this.Qf=null),this.tp!==null&&(this.tp(),this.tp=null),this.ip!==null&&(this.ip(),this.ip=null),this.Jf!==null&&(this.Jf(),this.Jf=null),this.Pp(),this.xp()}kp(t){this.Qf&&this.Qf();const e=this.Tp.bind(this);if(this.Qf=()=>{this.Cp.removeEventListener("mousemove",e)},this.Cp.addEventListener("mousemove",e),this.dp(t))return;const i=this.fp(t);this.bp(i,this.Mp.Rp),this.op=!0}xp(){this.zf!==null&&clearTimeout(this.zf),this.Of=0,this.zf=null,this.Nf={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY}}gp(){this.Wf!==null&&clearTimeout(this.Wf),this.Ff=0,this.Wf=null,this.Hf={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY}}Tp(t){if(this.hp||this.qf!==null||this.dp(t))return;const e=this.fp(t);this.bp(e,this.Mp.Dp),this.op=!0}Vp(t){const e=Wn(t.changedTouches,_(this.lp));if(e===null||(this.ap=ss(t),this.np!==null)||this.rp)return;this.ep=!0;const i=this.vp(ut(e),_(this.qf)),{Ip:n,Bp:r,pp:o}=i;if(this.Yf||!(o<5)){if(!this.Yf){const h=.5*n,a=r>=h&&!this.yn.Ap(),l=h>r&&!this.yn.Ep();a||l||(this.rp=!0),this.Yf=!0,this.Zf=!0,this.Pp(),this.gp()}if(!this.rp){const h=this.fp(t,e);this.mp(h,this.Mp.Lp),pe(t)}}}Op(t){if(t.button!==0)return;const e=this.vp(ut(t),_(this.jf)),{pp:i}=e;if(i>=5&&(this.Kf=!0,this.xp()),this.Kf){const n=this.fp(t);this.bp(n,this.Mp.zp)}}vp(t,e){const i=Math.abs(e._t-t._t),n=Math.abs(e.ut-t.ut);return{Ip:i,Bp:n,pp:i+n}}Np(t){let e=Wn(t.changedTouches,_(this.lp));if(e===null&&t.touches.length===0&&(e=t.changedTouches[0]),e===null)return;this.lp=null,this.ap=ss(t),this.Pp(),this.qf=null,this.ip&&(this.ip(),this.ip=null);const i=this.fp(t,e);if(this.mp(i,this.Mp.Fp),++this.Ff,this.Wf&&this.Ff>1){const{pp:n}=this.vp(ut(e),this.Hf);n<30&&!this.Zf&&this.mp(i,this.Mp.wp),this.gp()}else this.Zf||(this.mp(i,this.Mp.Wp),this.Mp.Wp&&pe(t));this.Ff===0&&pe(t),t.touches.length===0&&this.$f&&(this.$f=!1,pe(t))}up(t){if(t.button!==0)return;const e=this.fp(t);if(this.jf=null,this.hp=!1,this.tp&&(this.tp(),this.tp=null),Na()&&this.Cp.ownerDocument.documentElement.removeEventListener("mouseleave",this._p),!this.dp(t))if(this.bp(e,this.Mp.Hp),++this.Of,this.zf&&this.Of>1){const{pp:i}=this.vp(ut(t),this.Nf);i<5&&!this.Kf&&this.bp(e,this.Mp.Sp),this.xp()}else this.Kf||this.bp(e,this.Mp.Up)}Pp(){this.Uf!==null&&(clearTimeout(this.Uf),this.Uf=null)}$p(t){if(this.lp!==null)return;const e=t.changedTouches[0];this.lp=e.identifier,this.ap=ss(t);const i=this.Cp.ownerDocument.documentElement;this.Zf=!1,this.Yf=!1,this.rp=!1,this.qf=ut(e),this.ip&&(this.ip(),this.ip=null);{const r=this.Vp.bind(this),o=this.Np.bind(this);this.ip=()=>{i.removeEventListener("touchmove",r),i.removeEventListener("touchend",o)},i.addEventListener("touchmove",r,{passive:!1}),i.addEventListener("touchend",o,{passive:!1}),this.Pp(),this.Uf=setTimeout(this.jp.bind(this,t),240)}const n=this.fp(t,e);this.mp(n,this.Mp.qp),this.Wf||(this.Ff=0,this.Wf=setTimeout(this.gp.bind(this),500),this.Hf=ut(e))}Yp(t){if(t.button!==0)return;const e=this.Cp.ownerDocument.documentElement;Na()&&e.addEventListener("mouseleave",this._p),this.Kf=!1,this.jf=ut(t),this.tp&&(this.tp(),this.tp=null);{const n=this.Op.bind(this),r=this.up.bind(this);this.tp=()=>{e.removeEventListener("mousemove",n),e.removeEventListener("mouseup",r)},e.addEventListener("mousemove",n),e.addEventListener("mouseup",r)}if(this.hp=!0,this.dp(t))return;const i=this.fp(t);this.bp(i,this.Mp.Kp),this.zf||(this.Of=0,this.zf=setTimeout(this.xp.bind(this),500),this.Nf=ut(t))}yp(){this.Cp.addEventListener("mouseenter",this.kp.bind(this)),this.Cp.addEventListener("touchcancel",this.Pp.bind(this));{const t=this.Cp.ownerDocument,e=i=>{this.Mp.Zp&&(i.composed&&this.Cp.contains(i.composedPath()[0])||i.target&&this.Cp.contains(i.target)||this.Mp.Zp())};this.Xf=()=>{t.removeEventListener("touchstart",e)},this.Gf=()=>{t.removeEventListener("mousedown",e)},t.addEventListener("mousedown",e),t.addEventListener("touchstart",e,{passive:!0})}Vn()&&(this.Jf=()=>{this.Cp.removeEventListener("dblclick",this.cp)},this.Cp.addEventListener("dblclick",this.cp)),this.Cp.addEventListener("mouseleave",this.Gp.bind(this)),this.Cp.addEventListener("touchstart",this.$p.bind(this),{passive:!0}),Pw(this.Cp),this.Cp.addEventListener("mousedown",this.Yp.bind(this)),this.Xp(),this.Cp.addEventListener("touchmove",()=>{},{passive:!1})}Xp(){this.Mp.Jp===void 0&&this.Mp.Qp===void 0&&this.Mp.tv===void 0||(this.Cp.addEventListener("touchstart",t=>this.iv(t.touches),{passive:!0}),this.Cp.addEventListener("touchmove",t=>{if(t.touches.length===2&&this.np!==null&&this.Mp.Qp!==void 0){const e=Pa(t.touches[0],t.touches[1])/this.sp;this.Mp.Qp(this.np,e),pe(t)}},{passive:!1}),this.Cp.addEventListener("touchend",t=>{this.iv(t.touches)}))}iv(t){t.length===1&&(this.ep=!1),t.length!==2||this.ep||this.$f?this.nv():this.sv(t)}sv(t){const e=this.Cp.getBoundingClientRect()||{left:0,top:0};this.np={_t:(t[0].clientX-e.left+(t[1].clientX-e.left))/2,ut:(t[0].clientY-e.top+(t[1].clientY-e.top))/2},this.sp=Pa(t[0],t[1]),this.Mp.Jp!==void 0&&this.Mp.Jp(),this.Pp()}nv(){this.np!==null&&(this.np=null,this.Mp.tv!==void 0&&this.Mp.tv())}Gp(t){if(this.Qf&&this.Qf(),this.dp(t)||!this.op)return;const e=this.fp(t);this.bp(e,this.Mp.ev),this.op=!Vn()}jp(t){const e=Wn(t.touches,_(this.lp));if(e===null)return;const i=this.fp(t,e);this.mp(i,this.Mp.rv),this.Zf=!0,this.$f=!0}dp(t){return t.sourceCapabilities&&t.sourceCapabilities.firesTouchEvents!==void 0?t.sourceCapabilities.firesTouchEvents:ss(t)<this.ap+500}mp(t,e){e&&e.call(this.Mp,t)}bp(t,e){e&&e.call(this.Mp,t)}fp(t,e){const i=e||t,n=this.Cp.getBoundingClientRect()||{left:0,top:0};return{clientX:i.clientX,clientY:i.clientY,pageX:i.pageX,pageY:i.pageY,screenX:i.screenX,screenY:i.screenY,localX:i.clientX-n.left,localY:i.clientY-n.top,ctrlKey:t.ctrlKey,altKey:t.altKey,shiftKey:t.shiftKey,metaKey:t.metaKey,hv:!t.type.startsWith("mouse")&&t.type!=="contextmenu"&&t.type!=="click",av:t.type,lv:i.target,yu:t.view,ov:()=>{t.type!=="touchstart"&&pe(t)}}}}function Pa(s,t){const e=s.clientX-t.clientX,i=s.clientY-t.clientY;return Math.sqrt(e*e+i*i)}function pe(s){s.cancelable&&s.preventDefault()}function ut(s){return{_t:s.pageX,ut:s.pageY}}function ss(s){return s.timeStamp||performance.now()}function Wn(s,t){for(let e=0;e<s.length;++e)if(s[e].identifier===t)return s[e];return null}class kw{constructor(t,e,i){this.vn=!0,this._v=null,this.uv=null,this.cv=!0,this.dv=null,this.fv=t,this.pv=t.vv()[e],this.mv=t.vv()[i],this.wv=document.createElement("tr"),this.wv.style.height="1px",this.Mv=document.createElement("td"),this.Mv.style.position="relative",this.Mv.style.padding="0",this.Mv.style.margin="0",this.Mv.setAttribute("colspan","3"),this.gv(),this.wv.appendChild(this.Mv),this.cv=this.fv.N().layout.panes.enableResize,this.cv?this.bv():(this._v=null,this.uv=null)}m(){this.uv!==null&&this.uv.m()}Sv(){return this.wv}K_(t){this.vn=t,this.wv.style.display=t?"":"none"}Vt(){return this.vn}xv(){return A({width:this.mv.xv().width,height:1})}Cv(){return A({width:this.mv.Cv().width,height:1*window.devicePixelRatio})}yv(t,e,i){const n=this.Cv();t.fillStyle=this.fv.N().layout.panes.separatorColor,t.fillRect(e,i,n.width,n.height)}Pt(){this.gv(),this.fv.N().layout.panes.enableResize!==this.cv&&(this.cv=this.fv.N().layout.panes.enableResize,this.cv?this.bv():(this._v!==null&&(this.Mv.removeChild(this._v.Pv),this.Mv.removeChild(this._v.kv),this._v=null),this.uv!==null&&(this.uv.m(),this.uv=null)))}bv(){const t=document.createElement("div"),e=t.style;e.position="fixed",e.display="none",e.zIndex="49",e.top="0",e.left="0",e.width="100%",e.height="100%",e.cursor="row-resize",this.Mv.appendChild(t);const i=document.createElement("div"),n=i.style;n.position="absolute",n.zIndex="50",n.top="-4px",n.height="9px",n.width="100%",n.backgroundColor="",n.cursor="row-resize",this.Mv.appendChild(i);const r={Rp:this.Tv.bind(this),ev:this.Rv.bind(this),Kp:this.Dv.bind(this),qp:this.Dv.bind(this),zp:this.Vv.bind(this),Lp:this.Vv.bind(this),Hp:this.Iv.bind(this),Fp:this.Iv.bind(this)};this.uv=new un(i,r,{Ap:()=>!1,Ep:()=>!0}),this._v={kv:i,Pv:t}}Bv(){const t=this.fv.vv();let e=t.indexOf(this.pv);for(;e>=0&&!t[e].Av().Vt();)e--;return e>=0?t[e]:null}gv(){this.Mv.style.backgroundColor=this.fv.N().layout.panes.separatorColor}Tv(t){this._v!==null&&(this._v.kv.style.backgroundColor=this.fv.N().layout.panes.separatorHoverColor)}Rv(t){this._v!==null&&this.dv===null&&(this._v.kv.style.backgroundColor="")}Dv(t){if(this._v===null)return;const e=this.Bv();if(e===null||!this.mv.Av().Vt())return;const i=e.Av().W_()+this.mv.Av().W_(),n=i/(e.xv().height+this.mv.xv().height),r=30*n;i<=2*r||(this.dv={Ev:t.pageY,Lv:e.Av().W_(),Ov:i-r,zv:i,Nv:n,Fv:r,Wv:e},this._v.Pv.style.display="block")}Vv(t){const e=this.dv;if(e===null)return;const i=(t.pageY-e.Ev)*e.Nv,n=gi(e.Lv+i,e.Fv,e.Ov);e.Wv.Av().H_(n),this.mv.Av().H_(e.zv-n),this.fv.Qt().Ia()}Iv(t){this.dv!==null&&this._v!==null&&(this.dv=null,this._v.Pv.style.display="none")}}function zn(s,t){return s.Hv-t.Hv}function Hn(s,t,e){const i=(s.Hv-t.Hv)/(s.wt-t.wt);return Math.sign(i)*Math.min(Math.abs(i),e)}class xw{constructor(t,e,i,n){this.Uv=null,this.$v=null,this.jv=null,this.qv=null,this.Yv=null,this.Kv=0,this.Zv=0,this.Gv=t,this.Xv=e,this.Jv=i,this.Ps=n}Qv(t,e){if(this.Uv!==null){if(this.Uv.wt===e)return void(this.Uv.Hv=t);if(Math.abs(this.Uv.Hv-t)<this.Ps)return}this.qv=this.jv,this.jv=this.$v,this.$v=this.Uv,this.Uv={wt:e,Hv:t}}we(t,e){if(this.Uv===null||this.$v===null||e-this.Uv.wt>50)return;let i=0;const n=Hn(this.Uv,this.$v,this.Xv),r=zn(this.Uv,this.$v),o=[n],h=[r];if(i+=r,this.jv!==null){const l=Hn(this.$v,this.jv,this.Xv);if(Math.sign(l)===Math.sign(n)){const c=zn(this.$v,this.jv);if(o.push(l),h.push(c),i+=c,this.qv!==null){const u=Hn(this.jv,this.qv,this.Xv);if(Math.sign(u)===Math.sign(n)){const d=zn(this.jv,this.qv);o.push(u),h.push(d),i+=d}}}}let a=0;for(let l=0;l<o.length;++l)a+=h[l]/i*o[l];Math.abs(a)<this.Gv||(this.Yv={Hv:t,wt:e},this.Zv=a,this.Kv=(function(l,c){const u=Math.log(c);return Math.log(1*u/-l)/u})(Math.abs(a),this.Jv))}td(t){const e=_(this.Yv),i=this.tm(t);return e.Hv+this.Zv*(Math.pow(this.Jv,i)-1)/Math.log(this.Jv)}sr(t){this.Yv!==null&&(this.Yv.Hv=this.Yv.Hv-t)}Qc(t){return this.Yv===null||this.tm(t)===this.Kv}tm(t){const e=_(this.Yv),i=Math.max(0,t-e.wt);return Math.min(i,this.Kv)}}class Ow{constructor(t,e){this.im=void 0,this.nm=void 0,this.sm=void 0,this.vn=!1,this.rm=t,this.hm=e,this.am()}Pt(){this.am()}lm(){this.im&&this.rm.removeChild(this.im),this.nm&&this.rm.removeChild(this.nm),this.im=void 0,this.nm=void 0}om(){return this.vn!==this._m()||this.sm!==this.um()}um(){return this.hm.Qt().Xi().J(this.hm.N().layout.textColor)>160?"dark":"light"}_m(){return this.hm.N().layout.attributionLogo}dm(){const t=new URL(location.href);return t.hostname?"&utm_source="+t.hostname+t.pathname:""}am(){this.om()&&(this.lm(),this.vn=this._m(),this.vn&&(this.sm=this.um(),this.nm=document.createElement("style"),this.nm.innerText="a#tv-attr-logo{--fill:#131722;--stroke:#fff;position:absolute;left:10px;bottom:10px;height:19px;width:35px;margin:0;padding:0;border:0;z-index:3;}a#tv-attr-logo[data-dark]{--fill:#D1D4DC;--stroke:#131722;}",this.im=document.createElement("a"),this.im.href=`https://www.tradingview.com/?utm_medium=lwc-link&utm_campaign=lwc-chart${this.dm()}&utm_content=lwc-5.4.0`,this.im.title="Charting by TradingView",this.im.id="tv-attr-logo",this.im.target="_blank",this.im.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="35" height="19" fill="none"><g fill-rule="evenodd" clip-path="url(#a)" clip-rule="evenodd"><path fill="var(--stroke)" d="M2 0H0v10h6v9h21.4l.5-1.3 6-15 1-2.7H23.7l-.5 1.3-.2.6a5 5 0 0 0-7-.9V0H2Zm20 17h4l5.2-13 .8-2h-7l-1 2.5-.2.5-1.5 3.8-.3.7V17Zm-.8-10a3 3 0 0 0 .7-2.7A3 3 0 1 0 16.8 7h4.4ZM14 7V2H2v6h6v9h4V7h2Z"/><path fill="var(--fill)" d="M14 2H2v6h6v9h6V2Zm12 15h-7l6-15h7l-6 15Zm-7-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></g><defs><clipPath id="a"><path fill="var(--stroke)" d="M0 0h35v19H0z"/></clipPath></defs></svg>',this.im.toggleAttribute("data-dark",this.sm==="dark"),this.rm.appendChild(this.nm),this.rm.appendChild(this.im)))}}function ae(s,t){const e=_(s.ownerDocument).createElement("canvas");s.appendChild(e);const i=dy(e,{options:{allowResizeObserver:!0},transform:(n,r)=>(function(o,h,a){const l=o.width===0&&o.height===0?A({width:Math.round(h.width*a),height:Math.round(h.height*a)}):o;return A({width:Math.max(l.width,h.width),height:Math.max(l.height,h.height)})})(n,r,window.devicePixelRatio)});return i.resizeCanvasElement(t),i}function le(s){var t;s.width=1,s.height=1,(t=s.getContext("2d"))==null||t.clearRect(0,0,1,1)}function ds(s,t,e,i){s.Yh&&s.Yh(t,e,i)}function hi(s,t,e,i){s.st(t,e,i)}function Sr(s,t,e,i){Su(s(e,i),t,i)}function Su(s,t,e){for(const i of s){const n=i.Tt(e);n!==null&&t(n)}}function $n(s,t){return e=>{var i,n;return(function(r){return r.Ft!==void 0})(e)?(((i=e.Ft())==null?void 0:i.wl())??"")!==t?[]:((n=e.nl)==null?void 0:n.call(e,s))??[]:[]}}function ka(s,t,e,i){if(!s.length)return;let n=0;const r=s[0].$t(i,!0);let o=t===1?e/2-(s[0].Hi()-r/2):s[0].Hi()-r/2-e/2;o=Math.max(0,o);for(let h=1;h<s.length;h++){const a=s[h],l=s[h-1],c=l.$t(i,!1),u=a.Hi(),d=l.Hi();if(t===1?u>d-c:u<d+c){const f=d-c*t;a.Ui(f);const p=f-t*c/2;if((t===1?p<0:p>e)&&o>0){const m=t===1?-1-p:p-e,y=Math.min(m,o);for(let g=n;g<s.length;g++)s[g].Ui(s[g].Hi()+t*y);o-=y}}else n=h,o=t===1?d-c-u:u-(d+c)}}class xa{constructor(t,e,i,n){this.Ki=null,this.fm=null,this.pm=!1,this.vm=new Bs(200),this.wm=null,this.Mm=0,this.gm=!1,this.bm=()=>{this.gm||this.yt.Sm().Qt().wr()},this.xm=()=>{this.gm||this.yt.Sm().Qt().wr()},this.yt=t,this.yn=e,this.Do=e.layout,this.kd=i,this.Cm=n==="left",this.ym=$n("normal",n),this.Pm=$n("top",n),this.km=$n("bottom",n),this.Mv=document.createElement("div"),this.Mv.style.height="100%",this.Mv.style.overflow="hidden",this.Mv.style.width="25px",this.Mv.style.left="0",this.Mv.style.position="relative",this.Tm=ae(this.Mv,A({width:16,height:16})),this.Tm.subscribeSuggestedBitmapSizeChanged(this.bm);const r=this.Tm.canvasElement;r.style.position="absolute",r.style.zIndex="1",r.style.left="0",r.style.top="0",this.Rm=ae(this.Mv,A({width:16,height:16})),this.Rm.subscribeSuggestedBitmapSizeChanged(this.xm);const o=this.Rm.canvasElement;o.style.position="absolute",o.style.zIndex="2",o.style.left="0",o.style.top="0";const h={Kp:this.Dv.bind(this),qp:this.Dv.bind(this),zp:this.Vv.bind(this),Lp:this.Vv.bind(this),Zp:this.Dm.bind(this),Hp:this.Iv.bind(this),Fp:this.Iv.bind(this),Sp:this.Vm.bind(this),wp:this.Vm.bind(this),Rp:this.Im.bind(this),ev:this.Rv.bind(this)};this.uv=new un(this.Rm.canvasElement,h,{Ap:()=>!this.yn.handleScroll.vertTouchDrag,Ep:()=>!0})}m(){this.uv.m(),this.Rm.unsubscribeSuggestedBitmapSizeChanged(this.xm),le(this.Rm.canvasElement),this.Rm.dispose(),this.Tm.unsubscribeSuggestedBitmapSizeChanged(this.bm),le(this.Tm.canvasElement),this.Tm.dispose(),this.Ki!==null&&this.Ki.u_().u(this),this.Ki=null}Sv(){return this.Mv}P(){return this.Do.fontSize}Bm(){const t=this.kd.N();return this.wm!==t.k&&(this.vm.zs(),this.wm=t.k),t}Am(){if(this.Ki===null)return 0;let t=0;const e=this.Bm(),i=_(this.Tm.canvasElement.getContext("2d",{colorSpace:this.yt.Sm().N().layout.colorSpace}));i.save();const n=this.Ki.zl();i.font=this.Em(),n.length>0&&(t=Math.max(this.vm.Vi(i,n[0].ro),this.vm.Vi(i,n[n.length-1].ro)));const r=this.Lm();for(let l=r.length;l--;){const c=this.vm.Vi(i,r[l].ri());c>t&&(t=c)}const o=this.Ki.Lt();if(o!==null&&this.fm!==null&&(h=this.yn.crosshair).mode!==2&&h.horzLine.visible&&h.horzLine.labelVisible){const l=this.Ki.Tn(1,o),c=this.Ki.Tn(this.fm.height-2,o);t=Math.max(t,this.vm.Vi(i,this.Ki.Ji(Math.floor(Math.min(l,c))+.11111111111111,o)),this.vm.Vi(i,this.Ki.Ji(Math.ceil(Math.max(l,c))-.11111111111111,o)))}var h;i.restore();const a=t||34;return Er(Math.ceil(e.S+e.C+e.I+e.B+5+a))}Om(t){this.fm!==null&&Xt(this.fm,t)||(this.fm=t,this.gm=!0,this.Tm.resizeCanvasElement(t),this.Rm.resizeCanvasElement(t),this.gm=!1,this.Mv.style.width=`${t.width}px`,this.Mv.style.height=`${t.height}px`)}zm(){return _(this.fm).width}un(t){this.Ki!==t&&(this.Ki!==null&&this.Ki.u_().u(this),this.Ki=t,t.u_().i(this.Mo.bind(this),this))}Ft(){return this.Ki}zs(){const t=this.yt.Av();this.yt.Sm().Qt().ou(t,_(this.Ft()))}Nm(t){if(this.fm===null)return;const e={colorSpace:this.yt.Sm().N().layout.colorSpace};if(t!==1){this.Fm(),this.Tm.applySuggestedBitmapSize();const n=oe(this.Tm,e);n!==null&&(n.useBitmapCoordinateSpace(r=>{this.Wm(r),this.Hm(r)}),this.yt.Um(n,this.km),this.$m(n),this.yt.Um(n,this.ym),this.jm(n))}this.Rm.applySuggestedBitmapSize();const i=oe(this.Rm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:r})=>{n.clearRect(0,0,r.width,r.height)}),this.qm(i),this.yt.Um(i,this.Pm))}Cv(){return this.Tm.bitmapSize}yv(t,e,i,n){const r=this.Cv();if(r.width>0&&r.height>0&&(t.drawImage(this.Tm.canvasElement,e,i),n)){const o=this.Rm.canvasElement;t.drawImage(o,e,i)}}Pt(){var t;(t=this.Ki)==null||t.zl()}Dv(t){if(this.Ki===null||this.Ki.Gi()||!this.yn.handleScale.axisPressedMouseMove.price)return;const e=this.yt.Sm().Qt(),i=this.yt.Av();this.pm=!0,e.iu(i,this.Ki,t.localY)}Vv(t){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;const e=this.yt.Sm().Qt(),i=this.yt.Av(),n=this.Ki;e.nu(i,n,t.localY)}Dm(){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;const t=this.yt.Sm().Qt(),e=this.yt.Av(),i=this.Ki;this.pm&&(this.pm=!1,t.su(e,i))}Iv(t){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;const e=this.yt.Sm().Qt(),i=this.yt.Av();this.pm=!1,e.su(i,this.Ki)}Vm(t){this.yn.handleScale.axisDoubleClickReset.price&&this.zs()}Im(t){this.Ki!==null&&(!this.yt.Sm().Qt().N().handleScale.axisPressedMouseMove.price||this.Ki.qe()||this.Ki.Fo()||this.Ym(1))}Rv(t){this.Ym(0)}Lm(){const t=[],e=this.Ki===null?void 0:this.Ki;return(i=>{for(let n=0;n<i.length;++n){const r=i[n].qn(this.yt.Av(),e);for(let o=0;o<r.length;o++)t.push(r[o])}})(this.yt.Av().Dt()),t}Wm({context:t,bitmapSize:e}){const{width:i,height:n}=e,r=this.yt.Av().Qt(),o=r.$(),h=r.vf();o===h?on(t,0,0,i,n,o):au(t,0,0,i,n,o,h)}Hm({context:t,bitmapSize:e,horizontalPixelRatio:i}){if(this.fm===null||this.Ki===null||!this.Ki.N().borderVisible)return;t.fillStyle=this.Ki.N().borderColor;const n=Math.max(1,Math.floor(this.Bm().S*i));let r;r=this.Cm?e.width-n:0,t.fillRect(r,0,n,e.height)}$m(t){if(this.fm===null||this.Ki===null)return;const e=this.Ki.zl(),i=this.Ki.N(),n=this.Bm(),r=this.Cm?this.fm.width-n.C:0;i.borderVisible&&i.ticksVisible&&t.useBitmapCoordinateSpace(({context:o,horizontalPixelRatio:h,verticalPixelRatio:a})=>{o.fillStyle=i.borderColor;const l=Math.max(1,Math.floor(a)),c=Math.floor(.5*a),u=Math.round(n.C*h);o.beginPath();for(const d of e)o.rect(Math.floor(r*h),Math.round(d.Bl*a)-c,u,l);o.fill()}),t.useMediaCoordinateSpace(({context:o})=>{o.font=this.Em(),o.fillStyle=i.textColor??this.Do.textColor,o.textAlign=this.Cm?"right":"left",o.textBaseline="middle";const h=this.Cm?Math.round(r-n.I):Math.round(r+n.C+n.I),a=e.map(l=>this.vm.Di(o,l.ro));for(let l=e.length;l--;){const c=e[l];o.fillText(c.ro,h,c.Bl+a[l])}})}Fm(){if(this.fm===null||this.Ki===null)return;let t=this.fm.height/2;const e=[],i=this.Ki.Dt().slice(),n=this.yt.Av(),r=this.Bm();this.Ki===n.Gs()&&this.yt.Av().Dt().forEach(a=>{n.Zs(a)&&i.push(a)});const o=this.Ki.Tl()[0],h=this.Ki;i.forEach(a=>{const l=a.qn(n,h);l.forEach(c=>{c.$i()&&c.Wi()===null&&(c.Ui(null),e.push(c))}),o===a&&l.length>0&&(t=l[0].Ai())}),this.Ki.N().alignLabels&&this.Km(e,r,t)}Km(t,e,i){if(this.fm===null)return;const n=t.filter(o=>o.Ai()<=i),r=t.filter(o=>o.Ai()>i);n.sort((o,h)=>h.Ai()-o.Ai()),n.length&&r.length&&r.push(n[0]),r.sort((o,h)=>o.Ai()-h.Ai());for(const o of t){const h=Math.floor(o.$t(e)/2),a=o.Ai();a>-h&&a<h&&o.Ui(h),a>this.fm.height-h&&a<this.fm.height+h&&o.Ui(this.fm.height-h)}ka(n,1,this.fm.height,e),ka(r,-1,this.fm.height,e)}jm(t){if(this.fm===null)return;const e=this.Lm(),i=this.Bm(),n=this.Cm?"right":"left";e.forEach(r=>{r.ji()&&r.Tt(_(this.Ki)).st(t,i,this.vm,n)})}qm(t){if(this.fm===null||this.Ki===null)return;const e=this.yt.Sm().Qt(),i=[],n=this.yt.Av(),r=e.zd().qn(n,this.Ki);r.length&&i.push(r);const o=this.Bm(),h=this.Cm?"right":"left";i.forEach(a=>{a.forEach(l=>{l.Tt(_(this.Ki)).st(t,o,this.vm,h)})})}Ym(t){this.Mv.style.cursor=t===1?"ns-resize":"default"}Mo(){const t=this.Am();this.Mm<t&&this.yt.Sm().Qt().Ia(),this.Mm=t}Em(){return Fs(this.Do.fontSize,this.Do.fontFamily)}}function Lw(s,t){var e;return((e=s.ea)==null?void 0:e.call(s,t))??[]}function Kn(s,t){var e;return((e=s.jn)==null?void 0:e.call(s,t))??[]}function Oa(s,t){var e;return((e=s.cn)==null?void 0:e.call(s,t))??[]}function Dw(s,t){var e;return((e=s.sa)==null?void 0:e.call(s,t))??[]}class Mo{constructor(t,e){this.fm=A({width:0,height:0}),this.Zm=null,this.Gm=null,this.Xm=null,this.Jm=null,this.Qm=!1,this.tw=new F,this.iw=new F,this.nw=0,this.sw=!1,this.ew=null,this.rw=!1,this.hw=null,this.aw=null,this.gm=!1,this.bm=()=>{this.gm||this.lw===null||this.sn().wr()},this.xm=()=>{this.gm||this.lw===null||this.sn().wr()},this.hm=t,this.lw=e,this.lw.Mu().i(this.ow.bind(this),this,!0),this._w=document.createElement("td"),this._w.style.padding="0",this._w.style.position="relative";const i=document.createElement("div");i.style.width="100%",i.style.height="100%",i.style.position="relative",i.style.overflow="hidden",this.uw=document.createElement("td"),this.uw.style.padding="0",this.cw=document.createElement("td"),this.cw.style.padding="0",this._w.appendChild(i),this.Tm=ae(i,A({width:16,height:16})),this.Tm.subscribeSuggestedBitmapSizeChanged(this.bm);const n=this.Tm.canvasElement;n.style.position="absolute",n.style.zIndex="1",n.style.left="0",n.style.top="0",this.Rm=ae(i,A({width:16,height:16})),this.Rm.subscribeSuggestedBitmapSizeChanged(this.xm);const r=this.Rm.canvasElement;r.style.position="absolute",r.style.zIndex="2",r.style.left="0",r.style.top="0",this.wv=document.createElement("tr"),this.wv.appendChild(this.uw),this.wv.appendChild(this._w),this.wv.appendChild(this.cw),this.dw(),this.uv=new un(this.Rm.canvasElement,this,{Ap:()=>this.ew===null&&!this.hm.N().handleScroll.vertTouchDrag,Ep:()=>this.ew===null&&!this.hm.N().handleScroll.horzTouchDrag})}m(){this.Zm!==null&&this.Zm.m(),this.Gm!==null&&this.Gm.m(),this.Xm=null,this.Rm.unsubscribeSuggestedBitmapSizeChanged(this.xm),le(this.Rm.canvasElement),this.Rm.dispose(),this.Tm.unsubscribeSuggestedBitmapSizeChanged(this.bm),le(this.Tm.canvasElement),this.Tm.dispose(),this.lw!==null&&(this.lw.Mu().u(this),this.lw.m()),this.uv.m()}Av(){return _(this.lw)}fw(t){this.lw!==null&&this.lw.Mu().u(this),this.lw=t,this.lw!==null&&this.lw.Mu().i(Mo.prototype.ow.bind(this),this,!0),this.dw()}pw(t){var e;t?(this.Xm=this.Xm??new Ow(this._w,this.hm),this.Xm.Pt()):((e=this.Xm)==null||e.lm(),this.Xm=null)}Sm(){return this.hm}Sv(){return this.wv}dw(){if(this.lw!==null&&(this.mw(),this.sn().Jn().length!==0)){if(this.Zm!==null){const t=this.lw.Q_();this.Zm.un(_(t))}if(this.Gm!==null){const t=this.lw.tu();this.Gm.un(_(t))}}}ww(){this.Zm!==null&&this.Zm.Pt(),this.Gm!==null&&this.Gm.Pt()}W_(){return this.lw!==null?this.lw.W_():0}H_(t){this.lw&&this.lw.H_(t)}Rp(t){if(!this.lw)return;this.Mw();const e=t.localX,i=t.localY;this.gw(e,i,t)}Kp(t){this.Mw(),this.bw(),this.gw(t.localX,t.localY,t)}Dp(t){if(!this.lw)return;this.Mw();const e=t.localX,i=t.localY;this.gw(e,i,t)}Up(t){this.lw!==null&&(this.Mw(),this.gw(t.localX,t.localY,t),this.Sw(t))}Sp(t){this.lw!==null&&this.xw(this.iw,t)}wp(t){this.Sp(t)}zp(t){this.Mw(),this.Cw(t),this.gw(t.localX,t.localY,t)}Hp(t){this.lw!==null&&(this.Mw(),this.sw=!1,this.yw(t))}Wp(t){this.lw!==null&&this.Sw(t)}rv(t){if(this.sw=!0,this.ew===null){const e={x:t.localX,y:t.localY};this.Pw(e,e,t)}}ev(t){this.lw!==null&&(this.Mw(),this.lw.Qt().Ed(null),this.kw())}Tw(){return this.tw}Rw(){return this.iw}Jp(){this.nw=1,this.sn().cs()}Qp(t,e){if(!this.hm.N().handleScale.pinch)return;const i=5*(e-this.nw);this.nw=e,this.sn().Kd(t._t,i)}qp(t){this.sw=!1,this.rw=this.ew!==null,this.bw();const e=this.sn().zd();this.ew!==null&&e.Vt()&&(this.hw={x:e.ni(),y:e.si()},this.ew={x:t.localX,y:t.localY})}Lp(t){if(this.lw===null)return;const e=t.localX,i=t.localY;if(this.ew!==null){this.rw=!1;const n=_(this.hw),r=n.x+(e-this.ew.x),o=n.y+(i-this.ew.y);return void this.gw(r,o,t)}this.Cw(t)}Fp(t){this.Sm().N().trackingMode.exitMode===0&&(this.rw=!0),this.Dw(),this.yw(t)}Qs(t,e){const i=this.lw;return i===null?null:wu(i,t,e)}Vw(t,e){_(e==="left"?this.Zm:this.Gm).Om(A({width:t,height:this.fm.height}))}xv(){return this.fm}Om(t){Xt(this.fm,t)||(this.fm=t,this.gm=!0,this.Tm.resizeCanvasElement(t),this.Rm.resizeCanvasElement(t),this.gm=!1,this._w.style.width=t.width+"px",this._w.style.height=t.height+"px")}Iw(){const t=_(this.lw);t.X_(t.Q_()),t.X_(t.tu());for(const e of t.Tl())if(t.Zs(e)){const i=e.Ft();i!==null&&t.X_(i),e.Nn()}for(const e of t.bu())e.Nn()}Cv(){return this.Tm.bitmapSize}yv(t,e,i,n){const r=this.Cv();if(r.width>0&&r.height>0&&(t.drawImage(this.Tm.canvasElement,e,i),n)){const o=this.Rm.canvasElement;t!==null&&t.drawImage(o,e,i)}}Nm(t){if(t===0||this.lw===null||(t>1&&this.Iw(),!this.lw.Vt()))return;this.Zm!==null&&this.Zm.Nm(t),this.Gm!==null&&this.Gm.Nm(t);const e={colorSpace:this.hm.N().layout.colorSpace};if(t!==1){this.Tm.applySuggestedBitmapSize();const n=oe(this.Tm,e);n!==null&&(n.useBitmapCoordinateSpace(r=>{this.Wm(r)}),this.lw&&(this.Bw(n,Lw),this.Aw(n),this.Bw(n,Kn),this.Bw(n,Oa)))}this.Rm.applySuggestedBitmapSize();const i=oe(this.Rm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:r})=>{n.clearRect(0,0,r.width,r.height)}),this.Ew(i),this.Bw(i,Dw),this.Bw(i,Oa))}Lw(){return this.Zm}Ow(){return this.Gm}Um(t,e){this.Bw(t,e)}ow(){this.lw!==null&&this.lw.Mu().u(this),this.lw=null}Sw(t){this.xw(this.tw,t)}xw(t,e){const i=e.localX,n=e.localY;t.v()&&t.p(this.sn().At().Ec(i),{x:i,y:n},e)}Wm({context:t,bitmapSize:e}){const{width:i,height:n}=e,r=this.sn(),o=r.$(),h=r.vf();o===h?on(t,0,0,i,n,h):au(t,0,0,i,n,o,h)}Aw(t){const e=_(this.lw),i=e.gu().Mr().Tt(e);i!==null&&i.st(t,!1)}Ew(t){this.zw(t,Kn,hi,this.sn().zd())}Bw(t,e){const i=_(this.lw),n=e===Kn?this.Nw():null,r=n===null?null:this.Fw(n,i),o=i.bu();if(r===null||n===null){const l=i.cu();return this.Ww(t,e,ds,o,l),void this.Ww(t,e,hi,o,l)}const h=i.Dt(),a=l=>l===n?r.tl:void 0;this.Ww(t,e,ds,o,h,a),this.Ww(t,e,hi,o,h,a),this.zw(t,e,ds,n,r.sa),this.zw(t,e,hi,n,r.sa)}Ww(t,e,i,n,r,o){for(const h of n)this.zw(t,e,i,h);if(o!==void 0)for(const h of r)this.zw(t,e,i,h,o(h));else for(const h of r)this.zw(t,e,i,h)}Nw(){var i;const t=_(this.lw),e=(i=t.Qt().fu())==null?void 0:i.du;if(!t.Qt().N().hoveredSeriesOnTop||e===void 0)return null;for(const n of t.Dt())if(n===e)return n;return null}Fw(t,e){var n;const i=((n=t.Qa)==null?void 0:n.call(t,e))??null;return i===null||i.sa.length===0?null:i}zw(t,e,i,n,r){const o=_(this.lw),h=o.Qt().fu(),a=h!==null&&h.du===n,l=h!==null&&a&&h.xu!==void 0?h.xu.ne:void 0,c=u=>i(u,t,a,l);r===void 0?Sr(e,c,n,o):Su(r,c,o)}mw(){if(this.lw===null)return;const t=this.hm,e=this.lw.Q_().N().visible,i=this.lw.tu().N().visible;e||this.Zm===null||(this.uw.removeChild(this.Zm.Sv()),this.Zm.m(),this.Zm=null),i||this.Gm===null||(this.cw.removeChild(this.Gm.Sv()),this.Gm.m(),this.Gm=null);const n=t.Qt().hf();e&&this.Zm===null&&(this.Zm=new xa(this,t.N(),n,"left"),this.uw.appendChild(this.Zm.Sv())),i&&this.Gm===null&&(this.Gm=new xa(this,t.N(),n,"right"),this.cw.appendChild(this.Gm.Sv()))}Hw(t){return t.hv&&this.sw||this.ew!==null}gw(t,e,i){t=Math.max(0,Math.min(t,this.fm.width-1)),e=Math.max(0,Math.min(e,this.fm.height-1)),this.sn().if(t,e,i,_(this.lw))}kw(){this.sn().sf()}Dw(){this.rw&&(this.ew=null,this.kw())}Pw(t,e,i){this.ew=t,this.rw=!1,this.gw(e.x,e.y,i);const n=this.sn().zd();this.hw={x:n.ni(),y:n.si()}}sn(){return this.hm.Qt()}yw(t){if(!this.Qm)return;const e=this.sn(),i=this.Av();if(e.hu(i,i.kn()),this.Jm=null,this.Qm=!1,e.Jd(),this.aw!==null){const n=performance.now(),r=e.At();this.aw.we(r.Wc(),n),this.aw.Qc(n)||e.ps(this.aw)}}Mw(){this.ew=null}bw(){if(this.lw){if(this.sn().cs(),document.activeElement!==document.body&&document.activeElement!==document.documentElement)_(document.activeElement).blur();else{const t=document.getSelection();t!==null&&t.removeAllRanges()}!this.lw.kn().Gi()&&this.sn().At().Gi()}}Cw(t){if(this.lw===null)return;const e=this.sn(),i=e.At();if(i.Gi())return;const n=this.hm.N(),r=n.handleScroll,o=n.kineticScroll;if((!r.pressedMouseMove||t.hv)&&(!r.horzTouchDrag&&!r.vertTouchDrag||!t.hv))return;const h=this.lw.kn(),a=performance.now();if(this.Jm!==null||this.Hw(t)||(this.Jm={x:t.clientX,y:t.clientY,Bf:a,Uw:t.localX,$w:t.localY}),this.Jm!==null&&!this.Qm&&(this.Jm.x!==t.clientX||this.Jm.y!==t.clientY)){if(t.hv&&o.touch||!t.hv&&o.mouse){const l=i.gl();this.aw=new xw(.2/l,7/l,.997,15/l),this.aw.Qv(i.Hc(),this.Jm.Bf)}else this.aw=null;h.Gi()||e.eu(this.lw,h,t.localY),e.Gd(t.localX),this.Qm=!0}this.Qm&&(h.Gi()||e.ru(this.lw,h,t.localY),e.Xd(t.localX),this.aw!==null&&this.aw.Qv(i.Hc(),a))}}class La{constructor(t,e,i,n,r){this.xt=!0,this.fm=A({width:0,height:0}),this.bm=()=>this.Nm(3),this.Cm=t==="left",this.kd=i.hf,this.yn=e,this.jw=n,this.qw=r,this.Mv=document.createElement("div"),this.Mv.style.width="25px",this.Mv.style.height="100%",this.Mv.style.overflow="hidden",this.Tm=ae(this.Mv,A({width:16,height:16})),this.Tm.subscribeSuggestedBitmapSizeChanged(this.bm)}m(){this.Tm.unsubscribeSuggestedBitmapSizeChanged(this.bm),le(this.Tm.canvasElement),this.Tm.dispose()}Sv(){return this.Mv}xv(){return this.fm}Om(t){Xt(this.fm,t)||(this.fm=t,this.Tm.resizeCanvasElement(t),this.Mv.style.width=`${t.width}px`,this.Mv.style.height=`${t.height}px`,this.xt=!0)}Nm(t){if(t<3&&!this.xt||this.fm.width===0||this.fm.height===0)return;this.xt=!1,this.Tm.applySuggestedBitmapSize();const e=oe(this.Tm,{colorSpace:this.yn.layout.colorSpace});e!==null&&e.useBitmapCoordinateSpace(i=>{this.Wm(i),this.Hm(i)})}Cv(){return this.Tm.bitmapSize}yv(t,e,i){const n=this.Cv();n.width>0&&n.height>0&&t.drawImage(this.Tm.canvasElement,e,i)}Hm({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(!this.jw())return;t.fillStyle=this.yn.timeScale.borderColor;const r=Math.floor(this.kd.N().S*i),o=Math.floor(this.kd.N().S*n),h=this.Cm?e.width-r:0;t.fillRect(h,0,r,o)}Wm({context:t,bitmapSize:e}){on(t,0,0,e.width,e.height,this.qw())}}function Ro(s){return t=>{var e;return((e=t.sl)==null?void 0:e.call(t,s))??[]}}const Fw=Ro("normal"),Bw=Ro("top"),Uw=Ro("bottom");class Vw{constructor(t,e){this.Yw=null,this.Kw=null,this.M=null,this.Zw=!1,this.fm=A({width:0,height:0}),this.Gw=new F,this.vm=new Bs(5),this.gm=!1,this.bm=()=>{this.gm||this.hm.Qt().wr()},this.xm=()=>{this.gm||this.hm.Qt().wr()},this.hm=t,this.Tu=e,this.yn=t.N().layout,this.im=document.createElement("tr"),this.Xw=document.createElement("td"),this.Xw.style.padding="0",this.Jw=document.createElement("td"),this.Jw.style.padding="0",this.Mv=document.createElement("td"),this.Mv.style.height="25px",this.Mv.style.padding="0",this.Qw=document.createElement("div"),this.Qw.style.width="100%",this.Qw.style.height="100%",this.Qw.style.position="relative",this.Qw.style.overflow="hidden",this.Mv.appendChild(this.Qw),this.Tm=ae(this.Qw,A({width:16,height:16})),this.Tm.subscribeSuggestedBitmapSizeChanged(this.bm);const i=this.Tm.canvasElement;i.style.position="absolute",i.style.zIndex="1",i.style.left="0",i.style.top="0",this.Rm=ae(this.Qw,A({width:16,height:16})),this.Rm.subscribeSuggestedBitmapSizeChanged(this.xm);const n=this.Rm.canvasElement;n.style.position="absolute",n.style.zIndex="2",n.style.left="0",n.style.top="0",this.im.appendChild(this.Xw),this.im.appendChild(this.Mv),this.im.appendChild(this.Jw),this.tM(),this.hm.Qt().F_().i(this.tM.bind(this),this),this.uv=new un(this.Rm.canvasElement,this,{Ap:()=>!0,Ep:()=>!this.hm.N().handleScroll.horzTouchDrag})}m(){this.uv.m(),this.Yw!==null&&this.Yw.m(),this.Kw!==null&&this.Kw.m(),this.Rm.unsubscribeSuggestedBitmapSizeChanged(this.xm),le(this.Rm.canvasElement),this.Rm.dispose(),this.Tm.unsubscribeSuggestedBitmapSizeChanged(this.bm),le(this.Tm.canvasElement),this.Tm.dispose()}Sv(){return this.im}iM(){return this.Yw}nM(){return this.Kw}Kp(t){if(this.Zw)return;this.Zw=!0;const e=this.hm.Qt();!e.At().Gi()&&this.hm.N().handleScale.axisPressedMouseMove.time&&e.Yd(t.localX)}qp(t){this.Kp(t)}Zp(){const t=this.hm.Qt();!t.At().Gi()&&this.Zw&&(this.Zw=!1,this.hm.N().handleScale.axisPressedMouseMove.time&&t.tf())}zp(t){const e=this.hm.Qt();!e.At().Gi()&&this.hm.N().handleScale.axisPressedMouseMove.time&&e.Qd(t.localX)}Lp(t){this.zp(t)}Hp(){this.Zw=!1;const t=this.hm.Qt();t.At().Gi()&&!this.hm.N().handleScale.axisPressedMouseMove.time||t.tf()}Fp(){this.Hp()}Sp(){this.hm.N().handleScale.axisDoubleClickReset.time&&this.hm.Qt().ws()}wp(){this.Sp()}Rp(){this.hm.Qt().N().handleScale.axisPressedMouseMove.time&&this.Ym(1)}ev(){this.Ym(0)}xv(){return this.fm}sM(){return this.Gw}eM(t,e,i){Xt(this.fm,t)||(this.fm=t,this.gm=!0,this.Tm.resizeCanvasElement(t),this.Rm.resizeCanvasElement(t),this.gm=!1,this.Mv.style.width=`${t.width}px`,this.Mv.style.height=`${t.height}px`,this.Gw.p(t)),this.Yw!==null&&this.Yw.Om(A({width:e,height:t.height})),this.Kw!==null&&this.Kw.Om(A({width:i,height:t.height}))}rM(){const t=this.hM();return Math.ceil(t.S+t.C+t.P+t.A+t.V+t.aM)}Pt(){this.hm.Qt().At().zl()}Cv(){return this.Tm.bitmapSize}yv(t,e,i,n){const r=this.Cv();if(r.width>0&&r.height>0&&(t.drawImage(this.Tm.canvasElement,e,i),n)){const o=this.Rm.canvasElement;t.drawImage(o,e,i)}}Nm(t){if(t===0)return;const e={colorSpace:this.yn.colorSpace};if(t!==1){this.Tm.applySuggestedBitmapSize();const n=oe(this.Tm,e);n!==null&&(n.useBitmapCoordinateSpace(r=>{this.Wm(r),this.Hm(r),this.lM(n,Uw)}),this.$m(n),this.lM(n,Fw)),this.Yw!==null&&this.Yw.Nm(t),this.Kw!==null&&this.Kw.Nm(t)}this.Rm.applySuggestedBitmapSize();const i=oe(this.Rm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:r})=>{n.clearRect(0,0,r.width,r.height)}),this.oM([...this.hm.Qt().Jn(),this.hm.Qt().zd()],i),this.lM(i,Bw))}lM(t,e){const i=this.hm.Qt().Jn();for(const n of i)Sr(e,r=>ds(r,t,!1,void 0),n,void 0);for(const n of i)Sr(e,r=>hi(r,t,!1,void 0),n,void 0)}Wm({context:t,bitmapSize:e}){on(t,0,0,e.width,e.height,this.hm.Qt().vf())}Hm({context:t,bitmapSize:e,verticalPixelRatio:i}){if(this.hm.N().timeScale.borderVisible){t.fillStyle=this._M();const n=Math.max(1,Math.floor(this.hM().S*i));t.fillRect(0,0,e.width,n)}}$m(t){const e=this.hm.Qt().At(),i=e.zl();if(!i||i.length===0)return;const n=this.Tu.maxTickMarkWeight(i),r=this.hM(),o=e.N();o.borderVisible&&o.ticksVisible&&t.useBitmapCoordinateSpace(({context:h,horizontalPixelRatio:a,verticalPixelRatio:l})=>{h.strokeStyle=this._M(),h.fillStyle=this._M();const c=Math.max(1,Math.floor(a)),u=Math.floor(.5*a);h.beginPath();const d=Math.round(r.C*l);for(let f=i.length;f--;){const p=Math.round(i[f].coord*a);h.rect(p-u,0,c,d)}h.fill()}),t.useMediaCoordinateSpace(({context:h})=>{const a=r.S+r.C+r.A+r.P/2;h.textAlign="center",h.textBaseline="middle",h.fillStyle=this.H(),h.font=this.Em();for(const l of i)if(l.weight<n){const c=l.needAlignCoordinate?this.uM(h,l.coord,l.label):l.coord;h.fillText(l.label,c,a)}this.hm.N().timeScale.allowBoldLabels&&(h.font=this.cM());for(const l of i)if(l.weight>=n){const c=l.needAlignCoordinate?this.uM(h,l.coord,l.label):l.coord;h.fillText(l.label,c,a)}})}uM(t,e,i){const n=this.vm.Vi(t,i),r=n/2,o=Math.floor(e-r)+.5;return o<0?e+=Math.abs(0-o):o+n>this.fm.width&&(e-=Math.abs(this.fm.width-(o+n))),e}oM(t,e){const i=this.hM();for(const n of t)for(const r of n.dn())r.Tt().st(e,i)}_M(){return this.hm.N().timeScale.borderColor}H(){return this.yn.textColor}F(){return this.yn.fontSize}Em(){return Fs(this.F(),this.yn.fontFamily)}cM(){return Fs(this.F(),this.yn.fontFamily,"bold")}hM(){this.M===null&&(this.M={S:1,L:NaN,A:NaN,V:NaN,tn:NaN,C:5,P:NaN,k:"",Qi:new Bs,aM:0});const t=this.M,e=this.Em();if(t.k!==e){const i=this.F();t.P=i,t.k=e,t.A=3*i/12,t.V=3*i/12,t.tn=9*i/12,t.L=0,t.aM=4*i/12,t.Qi.zs()}return this.M}Ym(t){this.Mv.style.cursor=t===1?"ew-resize":"default"}tM(){const t=this.hm.Qt(),e=t.N();e.leftPriceScale.visible||this.Yw===null||(this.Xw.removeChild(this.Yw.Sv()),this.Yw.m(),this.Yw=null),e.rightPriceScale.visible||this.Kw===null||(this.Jw.removeChild(this.Kw.Sv()),this.Kw.m(),this.Kw=null);const i={hf:this.hm.Qt().hf()},n=()=>e.leftPriceScale.borderVisible&&t.At().N().borderVisible,r=()=>t.vf();e.leftPriceScale.visible&&this.Yw===null&&(this.Yw=new La("left",e,i,n,r),this.Xw.appendChild(this.Yw.Sv())),e.rightPriceScale.visible&&this.Kw===null&&(this.Kw=new La("right",e,i,n,r),this.Jw.appendChild(this.Kw.Sv()))}}var Qa;const Ww=!!Ue&&!(!navigator.userAgentData||!Array.isArray(navigator.userAgentData.brands))&&navigator.userAgentData.brands.some(s=>s.brand.includes("Chromium"))&&!!Ue&&((Qa=navigator==null?void 0:navigator.userAgentData)!=null&&Qa.platform?navigator.userAgentData.platform==="Windows":navigator.userAgent.toLowerCase().indexOf("win")>=0);class zw{constructor(t,e,i){var n;this.dM=[],this.fM=[],this.pM=0,this._o=0,this.T_=0,this.vM=0,this.mM=0,this.wM=null,this.MM=!1,this.tw=new F,this.iw=new F,this.Cd=new F,this.gM=null,this.bM=null,this.rm=t,this.yn=e,this.Tu=i,this.im=document.createElement("div"),this.im.classList.add("tv-lightweight-charts"),this.im.style.overflow="hidden",this.im.style.direction="ltr",this.im.style.width="100%",this.im.style.height="100%",(n=this.im).style.userSelect="none",n.style.webkitUserSelect="none",n.style.msUserSelect="none",n.style.MozUserSelect="none",n.style.webkitTapHighlightColor="transparent",this.SM=document.createElement("table"),this.SM.setAttribute("cellspacing","0"),this.im.appendChild(this.SM),this.xM=this.CM.bind(this),Gn(this.yn)&&this.yM(!0),this.sn=new Sw(this.Pd.bind(this),this.yn,i),this.Qt().Nd().i(this.PM.bind(this),this),this.kM=new Vw(this,this.Tu),this.SM.appendChild(this.kM.Sv());const r=e.autoSize&&this.TM();let o=this.yn.width,h=this.yn.height;if(r||o===0||h===0){const a=t.getBoundingClientRect();o=o||a.width,h=h||a.height}this.RM(o,h),this.DM(),t.appendChild(this.im),this.VM(),this.sn.At().ed().i(this.sn.Ia.bind(this.sn),this),this.sn.F_().i(this.sn.Ia.bind(this.sn),this)}Qt(){return this.sn}N(){return this.yn}vv(){return this.dM}IM(){return this.kM}m(){this.yM(!1),this.pM!==0&&window.cancelAnimationFrame(this.pM),this.sn.Nd().u(this),this.sn.At().ed().u(this),this.sn.F_().u(this),this.sn.m();for(const t of this.dM)this.SM.removeChild(t.Sv()),t.Tw().u(this),t.Rw().u(this),t.m();this.dM=[];for(const t of this.fM)this.BM(t);this.fM=[],_(this.kM).m(),this.im.parentElement!==null&&this.im.parentElement.removeChild(this.im),this.Cd.m(),this.tw.m(),this.iw.m(),this.AM()}RM(t,e,i=!1){if(this._o===e&&this.T_===t)return;const n=(function(h){const a=Math.floor(h.width),l=Math.floor(h.height);return A({width:a-a%2,height:l-l%2})})(A({width:t,height:e}));this._o=n.height,this.T_=n.width;const r=this._o+"px",o=this.T_+"px";if(this.EM()||(_(this.im).style.height=r,_(this.im).style.width=o),this.SM.style.height=r,this.SM.style.width=o,i){this.pM!==0&&(window.cancelAnimationFrame(this.pM),this.pM=0),this.MM=!1;const h=H.ys();this.wM!==null&&(h.Ss(this.wM),this.wM=null),this.LM(h,performance.now())}else this.sn.Ia()}Nm(t){t===void 0&&(t=H.ys());for(let e=0;e<this.dM.length;e++)this.dM[e].Nm(t._s(e).rs);this.yn.timeScale.visible&&this.kM.Nm(t.ls())}mr(t){var n;const e=Gn(this.yn);this.sn.mr(t);const i=Gn(this.yn);i!==e&&this.yM(i),(n=t.layout)!=null&&n.panes&&this.OM(),this.VM(),this.zM(t)}Tw(){return this.tw}Rw(){return this.iw}Nd(){return this.Cd}NM(t=!1){this.wM!==null&&(this.LM(this.wM,performance.now()),this.wM=null);const e=this.FM(null),i=document.createElement("canvas");i.width=e.width,i.height=e.height;const n=_(i.getContext("2d"));return this.FM(n,t),i}WM(t){return(t!=="left"||this.HM())&&(t!=="right"||this.UM())?t==="left"?this.vM:this.mM:0}EM(){return this.yn.autoSize&&this.gM!==null}kv(){return this.im}$M(t){this.bM=t,this.bM?this.kv().style.setProperty("cursor",t):this.kv().style.removeProperty("cursor")}jM(){return this.bM}qM(t){const e=Z(this.dM[t]);return e.Av().Vt()?e.xv():A({width:this.YM().xv().width,height:0})}OM(){this.fM.forEach(t=>{t.Pt()})}zM(t){(t.autoSize!==void 0||!this.gM||t.width===void 0&&t.height===void 0)&&(t.autoSize&&!this.gM&&this.TM(),t.autoSize===!1&&this.gM!==null&&this.AM(),t.autoSize||t.width===void 0&&t.height===void 0||this.RM(t.width||this.T_,t.height||this._o))}FM(t,e){let i=0,n=0;const r=this.YM(),o=(a,l)=>{let c=0;for(let u=0;u<this.dM.length;u++){const d=this.dM[u];if(d.Av().Vt()){const f=_(a==="left"?d.Lw():d.Ow()),p=f.Cv();t!==null&&f.yv(t,l,c,e),c+=p.height}if(u<this.dM.length-1&&this.fM[u].Vt()){const f=this.fM[u],p=f.Cv();t!==null&&f.yv(t,l,c),c+=p.height}}};this.HM()&&(o("left",0),i+=_(r.Lw()).Cv().width);for(let a=0;a<this.dM.length;a++){const l=this.dM[a];if(l.Av().Vt()){const c=l.Cv();t!==null&&l.yv(t,i,n,e),n+=c.height}if(a<this.dM.length-1&&this.fM[a].Vt()){const c=this.fM[a],u=c.Cv();t!==null&&c.yv(t,i,n),n+=u.height}}i+=r.Cv().width,this.UM()&&(o("right",i),i+=_(r.Ow()).Cv().width);const h=(a,l,c)=>{_(a==="left"?this.kM.iM():this.kM.nM()).yv(_(t),l,c)};if(this.yn.timeScale.visible){const a=this.kM.Cv();if(t!==null){let l=0;this.HM()&&(h("left",l,n),l=_(r.Lw()).Cv().width),this.kM.yv(t,l,n,e),l+=a.width,this.UM()&&h("right",l,n)}n+=a.height}return A({width:i,height:n})}KM(){let t=0,e=0;for(const E of this.dM)E.Av().Vt()&&(this.HM()&&(t=Math.max(t,_(E.Lw()).Am(),this.yn.leftPriceScale.minimumWidth)),this.UM()&&(e=Math.max(e,_(E.Ow()).Am(),this.yn.rightPriceScale.minimumWidth)));t=Er(t),e=Er(e);const i=this.T_,n=this._o,r=Math.max(i-t-e,0),o=this.sn.Zn(),h=o.map(E=>E.Vt()).lastIndexOf(!0);let a=0,l=!1;this.fM.forEach((E,S)=>{l=l||o[S].Vt(),E.K_(l&&o[S+1].Vt()),a+=E.Vt()?1:0});const c=1*a,u=this.yn.timeScale.visible;let d=u?Math.max(this.kM.rM(),this.yn.timeScale.minimumHeight):0;var f;d=(f=d)+f%2;const p=c+d,m=n<p?0:n-p,y=m/o.reduce((E,S)=>E+(S.Vt()?S.W_():0),0);let g=0;const w=window.devicePixelRatio||1;for(let E=0;E<this.dM.length;++E){const S=this.dM[E];if(S.fw(this.sn.Zn()[E]),S.pw(E===h),S.Sv().style.display=o[E].Vt()?"":"none",!o[E].Vt())continue;let B=0,Y=0;Y=E===h?m-g:Math.round(S.W_()*y*w)/w,B=Math.max(Y,2),g+=B,S.Om(A({width:r,height:B})),this.HM()&&S.Vw(t,"left"),this.UM()&&S.Vw(e,"right"),S.Av()&&this.sn.Fd(S.Av(),B)}this.kM.eM(A({width:u?r:0,height:d}),u?t:0,u?e:0),this.sn.U_(r),this.vM!==t&&(this.vM=t),this.mM!==e&&(this.mM=e)}yM(t){t?this.im.addEventListener("wheel",this.xM,{passive:!1}):this.im.removeEventListener("wheel",this.xM)}ZM(t){switch(t.deltaMode){case t.DOM_DELTA_PAGE:return 120;case t.DOM_DELTA_LINE:return 32}return Ww?1/window.devicePixelRatio:1}CM(t){if(!(t.deltaX!==0&&this.yn.handleScroll.mouseWheel||t.deltaY!==0&&this.yn.handleScale.mouseWheel))return;const e=this.ZM(t),i=e*t.deltaX/100,n=-e*t.deltaY/100;if(t.cancelable&&t.preventDefault(),n!==0&&this.yn.handleScale.mouseWheel){const r=Math.sign(n)*Math.min(1,Math.abs(n)),o=t.clientX-this.im.getBoundingClientRect().left;this.Qt().Kd(o,r)}i!==0&&this.yn.handleScroll.mouseWheel&&this.Qt().Zd(-80*i)}LM(t,e){var n;const i=t.ls();i===3&&this.GM(),i!==3&&i!==2||(this.XM(t),this.JM(t,e),this.kM.Pt(),this.dM.forEach(r=>{r.ww()}),((n=this.wM)==null?void 0:n.ls())===3&&(this.wM.Ss(t),this.GM(),this.XM(this.wM),this.JM(this.wM,e),t=this.wM,this.wM=null)),this.Nm(t)}JM(t,e){for(const i of t.bs())this.xs(i,e)}XM(t){const e=this.sn.Zn();for(let i=0;i<e.length;i++)t._s(i).hs&&e[i]._u()}xs(t,e){const i=this.sn.At();switch(t.ds){case 0:i.hd();break;case 1:i.ad(t.Wt);break;case 2:i.Ms(t.Wt);break;case 3:i.gs(t.Wt);break;case 4:i.qc();break;case 5:i.gs(t.Wt.td(e))}}Pd(t){this.wM!==null?this.wM.Ss(t):this.wM=t,this.MM||(this.MM=!0,this.pM=window.requestAnimationFrame(e=>{if(this.MM=!1,this.pM=0,this.wM!==null){const i=this.wM;this.wM=null,this.LM(i,e);for(const n of i.bs())if(n.ds===5&&!n.Wt.Qc(e)){this.Qt().ps(n.Wt);break}}}))}GM(){this.DM()}BM(t){this.SM.removeChild(t.Sv()),t.m()}DM(){const t=this.sn.Zn(),e=t.length,i=this.dM.length;for(let n=e;n<i;n++){const r=Z(this.dM.pop());this.SM.removeChild(r.Sv()),r.Tw().u(this),r.Rw().u(this),r.m();const o=this.fM.pop();o!==void 0&&this.BM(o)}for(let n=i;n<e;n++){const r=new Mo(this,t[n]);if(r.Tw().i(this.QM.bind(this,r),this),r.Rw().i(this.tg.bind(this,r),this),this.dM.push(r),n>0){const o=new kw(this,n-1,n);this.fM.push(o),this.SM.insertBefore(o.Sv(),this.kM.Sv())}this.SM.insertBefore(r.Sv(),this.kM.Sv())}for(let n=0;n<e;n++){const r=t[n],o=this.dM[n];o.Av()!==r?o.fw(r):o.dw()}this.VM(),this.KM()}ig(t,e,i,n){var c;const r=new Map;t!==null&&this.sn.Jn().forEach(u=>{const d=u.Un().Hn(t);d!==null&&r.set(u,d)});let o;if(t!==null){const u=(c=this.sn.At().en(t))==null?void 0:c.originalTime;u!==void 0&&(o=u)}const h=this.Qt().fu(),a=this.ng(n),l=(function(u,d){var w;const f=u!==null&&u.du instanceof cn?u.du:void 0,p=(w=u==null?void 0:u.xu)==null?void 0:w.ie,m=d!==void 0&&d!==-1?d:void 0;return u===null||u.re===void 0?{sg:f,eg:p}:{sg:f,eg:p,rg:{ds:u.re,hg:(y=u.du,g=u.re,y instanceof wr?"pane-primitive":g==="marker"||g==="primitive"?"series-primitive":"series"),ag:Nw(u.re,p),Z_:f,lg:p,og:m}};var y,g})(h,a);return{th:o,$n:t??void 0,_g:e??void 0,og:a!==-1?a:void 0,sg:l.sg,ug:r,eg:l.eg,rg:l.rg,cg:i??void 0}}ng(t){let e=-1;if(t)e=this.dM.indexOf(t);else{const i=this.Qt().zd().Kn();i!==null&&(e=this.Qt().Zn().indexOf(i))}return e}QM(t,e,i,n){this.tw.p(()=>this.ig(e,i,n,t))}tg(t,e,i,n){this.iw.p(()=>this.ig(e,i,n,t))}PM(t,e,i){var n;this.$M(((n=this.Qt().fu())==null?void 0:n.Su)??null),this.Cd.p(()=>this.ig(t,e,i))}VM(){const t=this.yn.timeScale.visible?"":"none";this.kM.Sv().style.display=t}YM(){return this.dM.find(t=>t.Av().Vt())??this.dM[0]}HM(){return this.dM[0].Av().Q_().N().visible}UM(){return this.dM[0].Av().tu().N().visible}TM(){return"ResizeObserver"in window&&(this.gM=new ResizeObserver(t=>{const e=t[t.length-1];if(!e)return;const i=e.contentRect.width,n=e.contentRect.height;this.RM(i,n,!0)}),this.gM.observe(this.rm,{box:"border-box"}),!0)}AM(){this.gM!==null&&this.gM.disconnect(),this.gM=null}}function Gn(s){return!!(s.handleScroll.mouseWheel||s.handleScale.mouseWheel)}function Hw(s){return s.open===void 0&&s.value===void 0}function $w(s){return(function(t){return t.open!==void 0})(s)||(function(t){return t.value!==void 0})(s)}function Da(s,t,e,i){const n=e.value,r={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.color!==void 0&&(r.R=e.color),r}function Kw(s,t,e,i){const n=e.value,r={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.lineColor!==void 0&&(r.vt=e.lineColor),e.topColor!==void 0&&(r.oh=e.topColor),e.bottomColor!==void 0&&(r._h=e.bottomColor),r}function Gw(s,t,e,i){const n=e.value,r={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.topLineColor!==void 0&&(r.uh=e.topLineColor),e.bottomLineColor!==void 0&&(r.dh=e.bottomLineColor),e.topFillColor1!==void 0&&(r.fh=e.topFillColor1),e.topFillColor2!==void 0&&(r.ph=e.topFillColor2),e.bottomFillColor1!==void 0&&(r.mh=e.bottomFillColor1),e.bottomFillColor2!==void 0&&(r.wh=e.bottomFillColor2),r}function qw(s,t,e,i){const n={$n:t,wt:s,Wt:[e.open,e.high,e.low,e.close],th:i};return e.color!==void 0&&(n.R=e.color),n}function Qw(s,t,e,i){const n={$n:t,wt:s,Wt:[e.open,e.high,e.low,e.close],th:i};return e.color!==void 0&&(n.R=e.color),e.borderColor!==void 0&&(n.Ht=e.borderColor),e.wickColor!==void 0&&(n.ah=e.wickColor),n}function jw(s,t,e,i,n){const r=Z(n)(e),o=Math.max(...r),h=Math.min(...r),a=r[r.length-1],l=[a,o,h,a],{time:c,color:u,...d}=e;return{$n:t,wt:s,Wt:l,th:i,ce:d,R:u}}function me(s){return s.Wt!==void 0}function Fa(s,t){return t.customValues!==void 0&&(s.dg=t.customValues),s}function Kt(s){return(t,e,i,n,r,o)=>(function(h,a){return a?a(h):Hw(h)})(i,o)?Fa({wt:t,$n:e,th:n},i):Fa(s(t,e,i,n,r),i)}function Ba(s){return{Candlestick:Kt(Qw),Bar:Kt(qw),Area:Kt(Kw),Baseline:Kt(Gw),Histogram:Kt(Da),Line:Kt(Da),Custom:Kt(jw)}[s]}function Ua(s){return{$n:0,fg:new Map,Ua:s}}function Va(s,t){if(s!==void 0&&s.length!==0)return{pg:t.key(s[0].wt),vg:t.key(s[s.length-1].wt)}}function Wa(s){let t;return s.forEach(e=>{t===void 0&&(t=e.th)}),Z(t)}class Yw{constructor(t){this.mg=new Map,this.wg=new Map,this.Mg=new Map,this.gg=[],this.Tu=t}m(){this.mg.clear(),this.wg.clear(),this.Mg.clear(),this.gg=[]}bg(t,e){let i=this.mg.size!==0,n=!1;const r=this.wg.get(t);if(r!==void 0)if(this.wg.size===1)i=!1,n=!0,this.mg.clear();else for(const a of this.gg)a.pointData.fg.delete(t)&&(n=!0);let o=[];if(e.length!==0){const a=e.map(f=>f.time),l=this.Tu.createConverterToInternalObj(e),c=Ba(t.Sh()),u=t.fl(),d=t.pl();o=e.map((f,p)=>{const m=l(f.time),y=this.Tu.key(m);let g=this.mg.get(y);g===void 0&&(g=Ua(m),this.mg.set(y,g),n=!0);const w=c(m,g.$n,f,a[p],u,d);return g.fg.set(t,w),w})}i&&this.Sg(),this.xg(t,o);let h=-1;if(n){const a=[];this.mg.forEach(l=>{a.push({timeWeight:0,time:l.Ua,pointData:l,originalTime:Wa(l.fg)})}),a.sort((l,c)=>this.Tu.key(l.time)-this.Tu.key(c.time)),h=this.Cg(a)}return this.yg(t,h,(function(a,l,c){const u=Va(a,c),d=Va(l,c);if(u!==void 0&&d!==void 0)return{Pg:!1,Oa:u.vg>=d.vg&&u.pg>=d.pg}})(this.wg.get(t),r,this.Tu))}_f(t){return this.bg(t,[])}kg(t,e,i){if(i&&t.ja())throw new Error("Historical updates are not supported when conflation is enabled. Conflation requires data to be processed in order.");const n=e;(function(g){g.th===void 0&&(g.th=g.time)})(n),this.Tu.preprocessData(e);const r=this.Tu.createConverterToInternalObj([e])(e.time),o=this.Mg.get(t);if(!i&&o!==void 0&&this.Tu.key(r)<this.Tu.key(o))throw new Error(`Cannot update oldest data, last time=${o}, new time=${r}`);let h=this.mg.get(this.Tu.key(r));if(i&&h===void 0)throw new Error("Cannot update non-existing data point when historicalUpdate is true");const a=h===void 0;h===void 0&&(h=Ua(r),this.mg.set(this.Tu.key(r),h));const l=Ba(t.Sh()),c=t.fl(),u=t.pl(),d=l(r,h.$n,e,n.th,c,u),f=!i&&!a&&o!==void 0&&this.Tu.key(r)===this.Tu.key(o);h.fg.set(t,d),i?this.Tg(t,d,h.$n):f&&t.ja()&&me(d)?(t.Dr(d),this.Rg(t,d)):this.Rg(t,d);const p={Oa:me(d),Pg:i};if(!a)return this.yg(t,-1,p);const m={timeWeight:0,time:h.Ua,pointData:h,originalTime:Wa(h.fg)},y=he(this.gg,this.Tu.key(m.time),(g,w)=>this.Tu.key(g.time)<w);this.gg.splice(y,0,m);for(let g=y;g<this.gg.length;++g)ns(this.gg[g].pointData,g);return this.Tu.fillWeightsForPoints(this.gg,y),this.yg(t,y,p)}Dg(t,e){const i=this.wg.get(t);if(i===void 0||e<=0)return[[],this.Vg()];e=Math.min(e,i.length);const n=i.splice(-e).reverse();i.length===0?this.Mg.delete(t):this.Mg.set(t,i[i.length-1].wt);for(const r of n){const o=this.mg.get(this.Tu.key(r.wt));if(o&&(o.fg.delete(t),o.fg.size===0)){this.mg.delete(this.Tu.key(o.Ua)),this.gg.splice(o.$n,1);for(let h=o.$n;h<this.gg.length;++h)ns(this.gg[h].pointData,h)}}return[n,this.yg(t,this.gg.length-1,{Pg:!1,Oa:!1})]}Rg(t,e){let i=this.wg.get(t);i===void 0&&(i=[],this.wg.set(t,i));const n=i.length!==0?i[i.length-1]:null;n===null||this.Tu.key(e.wt)>this.Tu.key(n.wt)?me(e)&&i.push(e):me(e)?i[i.length-1]=e:i.splice(-1,1),this.Mg.set(t,e.wt)}Tg(t,e,i){let n=this.wg.get(t);n===void 0&&(n=[],this.wg.set(t,n));const r=he(n,i,(a,l)=>a.$n<l),o=r<n.length&&n[r].$n===i,h=this.Mg.get(t);(h===void 0||this.Tu.key(e.wt)>this.Tu.key(h))&&this.Mg.set(t,e.wt),me(e)?o?n[r]=e:n.splice(r,0,e):o&&n.splice(r,1)}xg(t,e){e.length!==0?(this.wg.set(t,e.filter(me)),this.Mg.set(t,e[e.length-1].wt)):(this.wg.delete(t),this.Mg.delete(t))}Sg(){for(const t of this.gg)t.pointData.fg.size===0&&this.mg.delete(this.Tu.key(t.time))}Cg(t){let e=-1;for(let i=0;i<this.gg.length&&i<t.length;++i){const n=this.gg[i],r=t[i];if(this.Tu.key(n.time)!==this.Tu.key(r.time)){e=i;break}r.timeWeight=n.timeWeight,ns(r.pointData,i)}if(e===-1&&this.gg.length!==t.length&&(e=Math.min(this.gg.length,t.length)),e===-1)return this.gg=t,-1;for(let i=e;i<t.length;++i)ns(t[i].pointData,i);return this.Tu.fillWeightsForPoints(t,e),this.gg=t,e}Ig(){if(this.wg.size===0)return null;let t=0;return this.wg.forEach(e=>{e.length!==0&&(t=Math.max(t,e[e.length-1].$n))}),t}yg(t,e,i){const n=this.Vg();if(e!==-1)this.wg.forEach((r,o)=>{n.Z_.set(o,{ce:r,Bg:o===t?i:void 0})}),this.wg.has(t)||n.Z_.set(t,{ce:[],Bg:i}),n.At.Ag=this.gg,n.At.Eg=e;else{const r=this.wg.get(t);n.Z_.set(t,{ce:r||[],Bg:i})}return n}Vg(){return{Z_:new Map,At:{Bc:this.Ig()}}}}function ns(s,t){s.$n=t,s.fg.forEach(e=>{e.$n=t})}function Xw(s,t){return s._t<t}function Jw(s,t){return t<s._t}function Zw(s,t,e,i){return he(s,t,Xw,e,i)}function tb(s,t,e,i){return To(s,t,Jw,e,i)}function eb(s,t,e){return{se:s,ee:t,re:e}}const qn=[0,0];function ib(s,t,e){return t===void 0||t.wt!==s.wt-1?s._t-e/2:(t._t+s._t)/2}function sb(s,t,e){return t===void 0||t.wt!==s.wt+1?s._t+e/2:(s._t+t._t)/2}function Tu(s,t,e,i,n,r,o){if(t===null||t.from>=t.to||s.length===0)return null;const h=n/2+r,a=Zw(s,e-h,t.from,t.to),l=tb(s,e+h,a,t.to);if(a>=l)return null;let c=Number.POSITIVE_INFINITY;for(let u=a;u<l;u++){const d=s[u],f=u>t.from?s[u-1]:void 0,p=u<t.to-1?s[u+1]:void 0,m=ib(d,f,n)-r,y=sb(d,p,n)+r;if(e<m||e>y)continue;o(d,qn);const g=qn[0],w=qn[1],E=Math.min(g,w),S=Math.max(g,w),B=E-r,Y=S+r;if(i>=E&&i<=S)c=Math.min(c,0);else if(i>=B&&i<=Y){const nt=Math.min(Math.abs(i-E),Math.abs(S-i));c=Math.min(c,nt)}}return Number.isFinite(c)?eb(c,0,"series-range"):null}function nb(s,t){return s.wt<t}function rb(s,t){return t<s.wt}function ob(s,t,e){const i=t.$a(),n=t.bi(),r=he(s,i,nb),o=To(s,n,rb);if(!e)return{from:r,to:o};let h=r,a=o;return r>0&&r<s.length&&s[r].wt>=i&&(h=r-1),o>0&&o<s.length&&s[o-1].wt<=n&&(a=o+1),{from:h,to:a}}class Iu{constructor(t,e,i){this.Lg=!0,this.Og=!0,this.zg=!0,this.Ng=[],this.Fg=null,this.Wg=-1,this.le=t,this.oe=e,this.Hg=i}Pt(t){this.Lg=!0,t==="data"&&(this.Og=!0),t==="options"&&(this.zg=!0)}Tt(){return this.le.Vt()?(this.Ug(),this.Fg===null?null:this.$g):null}Qs(t,e){return this.le.Vt()?(this.Ug(),this.Fg===null?null:this.jg(t,e)):null}jg(t,e){return null}qg(){this.Ng=this.Ng.map(t=>({...t,...this.le.ka().xh(t.wt)}))}Yg(){this.Fg=null}Ug(){const t=this.oe.At(),e=t.N().enableConflation?t.ld():0;e!==this.Wg&&(this.Og=!0,this.Wg=e),this.Og&&(this.Kg(),this.Og=!1),this.zg&&(this.qg(),this.zg=!1),this.Lg&&(this.Zg(),this.Lg=!1)}Zg(){const t=this.le.Ft(),e=this.oe.At();if(this.Yg(),e.Gi()||t.Gi())return;const i=e.Ee();if(i===null||this.le.Un().Rh()===0)return;const n=this.le.Lt();n!==null&&(this.Fg=ob(this.Ng,i,this.Hg),this.Gg(t,e,n.Wt),this.Xg())}}class hb{constructor(t,e){this.Jg=t,this.Ki=e}st(t,e,i){this.Jg.draw(t,this.Ki,e,i)}}function ab(s){switch(s){case"point":return 2;case"range":return 0;default:return 1}}class lb extends Iu{constructor(t,e,i){super(t,e,!1),this.Kh=i,this.Jg=this.Kh.renderer(),this.$g=new hb(this.Jg,n=>this.Qg(n))}get ya(){return this.Kh.conflationReducer}Ya(t){return this.Kh.priceValueBuilder(t)}vl(t){return this.Kh.isWhitespace(t)}jg(t,e){var o,h;const i=(h=(o=this.Jg).hitTest)==null?void 0:h.call(o,t,e,a=>this.Qg(a));if(i!=null)return{se:(n=i).distance,ee:ab(n.type),re:"custom",Su:n.cursorStyle,ie:n.objectId,ne:n.hitTestData};var n;const r=Tu(this.Ng,this.Fg,t,e,this.oe.At().gl(),this.le.N().hitTestTolerance,(a,l)=>{const c=a.tb;let u=NaN,d=NaN;if(c!==void 0&&!this.Kh.isWhitespace(c))for(const f of this.Kh.priceValueBuilder(c)){const p=this.Qg(f);p!==null&&(u=Number.isNaN(u)?p:Math.min(u,p),d=Number.isNaN(d)?p:Math.max(d,p))}l[0]=u,l[1]=d});return r===null?null:{...r,re:"custom"}}Kg(){const t=this.le.ka();this.Ng=this.le.Ka().Ah().map(e=>({wt:e.$n,_t:NaN,...t.xh(e.$n),tb:e.ce}))}Gg(t,e){e.Ac(this.Ng,yr(this.Fg))}Xg(){this.Kh.update({bars:this.Ng.map(cb),barSpacing:this.oe.At().gl(),visibleRange:this.Fg,conflationFactor:this.oe.At().ld()},this.le.N())}Qg(t){const e=this.le.Lt();return e===null?null:this.le.Ft().Nt(t,e.Wt)}}function cb(s){return{x:s._t,time:s.wt,originalData:s.tb,barColor:s.eh}}const ub={color:"#2196f3"},db=(s,t,e)=>{const i=Lt(e);return new lb(s,t,i)};function Ao(s){const t={value:s.Wt[3],time:s.th};return s.dg!==void 0&&(t.customValues=s.dg),t}function za(s){const t=Ao(s);return s.R!==void 0&&(t.color=s.R),t}function fb(s){const t=Ao(s);return s.vt!==void 0&&(t.lineColor=s.vt),s.oh!==void 0&&(t.topColor=s.oh),s._h!==void 0&&(t.bottomColor=s._h),t}function pb(s){const t=Ao(s);return s.uh!==void 0&&(t.topLineColor=s.uh),s.dh!==void 0&&(t.bottomLineColor=s.dh),s.fh!==void 0&&(t.topFillColor1=s.fh),s.ph!==void 0&&(t.topFillColor2=s.ph),s.mh!==void 0&&(t.bottomFillColor1=s.mh),s.wh!==void 0&&(t.bottomFillColor2=s.wh),t}function Mu(s){const t={open:s.Wt[0],high:s.Wt[1],low:s.Wt[2],close:s.Wt[3],time:s.th};return s.dg!==void 0&&(t.customValues=s.dg),t}function mb(s){const t=Mu(s);return s.R!==void 0&&(t.color=s.R),t}function gb(s){const t=Mu(s),{R:e,Ht:i,ah:n}=s;return e!==void 0&&(t.color=e),i!==void 0&&(t.borderColor=i),n!==void 0&&(t.wickColor=n),t}function fs(s){return{Area:fb,Line:za,Baseline:pb,Histogram:za,Bar:mb,Candlestick:gb,Custom:_b}[s]}function _b(s){const t=s.th;return{...s.ce,time:t}}const vb={vertLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},horzLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},mode:1,doNotSnapToHiddenSeriesIndices:!1},yb={vertLines:{color:"#D6DCDE",style:0,visible:!0},horzLines:{color:"#D6DCDE",style:0,visible:!0}},wb={background:{type:"solid",color:"#FFFFFF"},textColor:"#191919",fontSize:12,fontFamily:hu,panes:{enableResize:!0,separatorColor:"#E0E3EB",separatorHoverColor:"rgba(178, 181, 189, 0.2)"},attributionLogo:!0,colorSpace:"srgb",colorParsers:[]},Qn={autoScale:!0,mode:0,invertScale:!1,alignLabels:!0,borderVisible:!0,borderColor:"#2B2B43",entireTextOnly:!1,visible:!1,ticksVisible:!1,scaleMargins:{bottom:.1,top:.2},minimumWidth:0,ensureEdgeTickMarksVisible:!1,tickMarkDensity:2.5},bb={rightOffset:0,barSpacing:6,minBarSpacing:.5,maxBarSpacing:0,fixLeftEdge:!1,fixRightEdge:!1,lockVisibleTimeRangeOnResize:!1,rightBarStaysOnScroll:!1,borderVisible:!0,borderColor:"#2B2B43",visible:!0,timeVisible:!1,secondsVisible:!0,shiftVisibleRangeOnNewBar:!0,allowShiftVisibleRangeOnWhitespaceReplacement:!1,ticksVisible:!1,uniformDistribution:!1,minimumHeight:0,allowBoldLabels:!0,ignoreWhitespaceIndices:!1,enableConflation:!1,conflationThresholdFactor:1,precomputeConflationOnInit:!1,precomputeConflationPriority:"background"};function Ha(){return{addDefaultPane:!0,hoveredSeriesOnTop:!0,width:0,height:0,autoSize:!1,layout:wb,crosshair:vb,grid:yb,overlayPriceScales:{...Qn},leftPriceScale:{...Qn,visible:!1},rightPriceScale:{...Qn,visible:!0},defaultVisiblePriceScaleId:"right",timeScale:bb,localization:{locale:Ue?navigator.language:"",dateFormat:"dd MMM 'yy"},handleScroll:{mouseWheel:!0,pressedMouseMove:!0,horzTouchDrag:!0,vertTouchDrag:!0},handleScale:{axisPressedMouseMove:{time:!0,price:!0},axisDoubleClickReset:{time:!0,price:!0},mouseWheel:!0,pinch:!0},kineticScroll:{mouse:!1,touch:!0},trackingMode:{exitMode:1}}}class Ru{constructor(t,e,i){this.fv=t,this.ib=e,this.nb=i??0}applyOptions(t){this.fv.Qt().Ld(this.ib,t,this.nb)}options(){const t=this.fv.Qt(),e=t.Od(this.ib,this.nb);return e==null?vu(t.N().overlayPriceScales):e.Ft.N()}width(){return an(this.ib)?this.fv.WM(this.ib):0}setVisibleRange(t){this.setAutoScale(!1),this.Ki().Go(new Q(t.from,t.to))}getVisibleRange(){let t,e,i=this.Ki().lr();if(i===null)return null;if(this.Ki().ao()){const n=this.Ki().x_(),r=bu(n);i=ve(i,this.Ki().oo()),t=Number((Math.round(i.Qe()/n)*n).toFixed(r)),e=Number((Math.round(i.tr()/n)*n).toFixed(r))}else t=i.Qe(),e=i.tr();return{from:t,to:e}}setAutoScale(t){this.applyOptions({autoScale:t})}Ki(){return _(this.fv.Qt().Od(this.ib,this.nb)).Ft}}class Cb{constructor(t,e,i,n){this.fv=t,this.yt=i,this.sb=e,this.eb=n}getHeight(){return this.yt.Vt()?this.yt.$t():0}setHeight(t){const e=this.fv.Qt(),i=e.wf(this.yt);e.Ud(i,t)}getStretchFactor(){return this.yt.W_()}setStretchFactor(t){this.yt.H_(t),this.fv.Qt().Ia()}paneIndex(){return this.fv.Qt().wf(this.yt)}moveTo(t){const e=this.paneIndex();e!==t&&($(t>=0&&t<this.fv.vv().length,"Invalid pane index"),this.fv.Qt().jd(e,t))}getSeries(){return this.yt.Z_().map(t=>this.sb(t))??[]}getHTMLElement(){const t=this.fv.vv();return t&&t.length!==0&&t[this.paneIndex()]?t[this.paneIndex()].Sv():null}attachPrimitive(t){this.yt.cl(t),t.attached&&t.attached({chart:this.eb,requestUpdate:()=>this.yt.Qt().Ia()})}detachPrimitive(t){this.yt.dl(t)}priceScale(t){if(this.yt.N_(t)===null)throw new Error(`Cannot find price scale with id: ${t}`);return new Ru(this.fv,t,this.paneIndex())}setPreserveEmptyPane(t){this.yt.q_(t)}preserveEmptyPane(){return this.yt.Y_()}setVisible(t){if(t===this.yt.Vt())return;const e=this.fv.Qt();!t&&e.Hd(this.yt)||(t||e.zd().Kn()!==this.yt||(e.Ed(null),e.sf()),this.yt.K_(t),e.Ia())}visible(){return this.yt.Vt()}addCustomSeries(t,e={},i=0){return this.eb.addCustomSeries(t,e,i)}addSeries(t,e={}){return this.eb.addSeries(t,e,this.paneIndex())}}const Eb={color:"#FF0000",price:0,lineStyle:2,lineWidth:1,hitTestTolerance:7,lineVisible:!0,axisLabelVisible:!0,title:"",axisLabelColor:"",axisLabelTextColor:""};class $a{constructor(t){this.ur=t}applyOptions(t){this.ur.mr(t)}options(){return this.ur.N()}rb(){return this.ur}}class Sb{constructor(t,e,i,n,r,o){this.hb=new F,this.le=t,this.ab=e,this.lb=i,this.Tu=r,this.eb=n,this.ob=o}m(){this.hb.m()}priceFormatter(){return this.le.hl()}priceToCoordinate(t){const e=this.le.Lt();return e===null?null:this.le.Ft().Nt(t,e.Wt)}coordinateToPrice(t){const e=this.le.Lt();return e===null?null:this.le.Ft().Tn(t,e.Wt)}barsInLogicalRange(t){if(t===null)return null;const e=new Ie(new yi(t.from,t.to)).ju(),i=this.le.Un();if(i.Gi())return null;const n=i.Hn(e.$a(),1),r=i.Hn(e.bi(),-1),o=_(i.Dh()),h=_(i.Qn());if(n!==null&&r!==null&&n.$n>r.$n)return{barsBefore:t.from-o,barsAfter:h-t.to};const a={barsBefore:n===null||n.$n===o?t.from-o:n.$n-o,barsAfter:r===null||r.$n===h?h-t.to:h-r.$n};return n!==null&&r!==null&&(a.from=n.th,a.to=r.th),a}setData(t){this.Tu,this.le.Sh(),this.ab._b(this.le,t),this.ub("full")}update(t,e=!1){this.le.Sh(),this.ab.cb(this.le,t,e),this.ub("update")}pop(t=1){const e=this.ab.fb(this.le,t);e.length!==0&&this.ub("update");const i=fs(this.seriesType());return e.map(n=>i(n))}dataByIndex(t,e){const i=this.le.Un().Hn(t,e);return i===null?null:fs(this.seriesType())(i)}data(){const t=fs(this.seriesType());return this.le.Un().Ah().map(e=>t(e))}subscribeDataChanged(t){this.hb.i(t)}unsubscribeDataChanged(t){this.hb._(t)}applyOptions(t){this.le.mr(t)}options(){return Ct(this.le.N())}priceScale(){return this.lb.priceScale(this.le.Ft().wl(),this.getPane().paneIndex())}createPriceLine(t){const e=et(Ct(Eb),t),i=this.le.Na(e);return new $a(i)}removePriceLine(t){this.le.Fa(t.rb())}priceLines(){return this.le.Wa().map(t=>new $a(t))}seriesType(){return this.le.Sh()}lastValueData(t){const e=this.le.Le(t);return e.Oe?{noData:!0}:{noData:!1,price:e.Mt,color:e.R}}attachPrimitive(t){this.le.cl(t),t.attached&&t.attached({chart:this.eb,series:this,requestUpdate:()=>this.le.Qt().Ia(),horzScaleBehavior:this.Tu})}detachPrimitive(t){this.le.dl(t),t.detached&&t.detached(),this.le.Qt().Ia()}getPane(){const t=this.le,e=_(this.le.Qt().Ks(t));return this.ob(e)}moveToPane(t){this.le.Qt().ff(this.le,t)}seriesOrder(){const t=this.le.Qt().Ks(this.le);return t===null?-1:t.Z_().indexOf(this.le)}setSeriesOrder(t){const e=this.le.Qt().Ks(this.le);e!==null&&e.wu(this.le,t)}ub(t){this.hb.v()&&this.hb.p(t)}}class Tb{constructor(t,e,i){this.pb=new F,this.nc=new F,this.Gw=new F,this.sn=t,this.ha=t.At(),this.kM=e,this.ha.nd().i(this.mb.bind(this)),this.ha.sd().i(this.wb.bind(this)),this.kM.sM().i(this.Mb.bind(this)),this.Tu=i}m(){this.ha.nd().u(this),this.ha.sd().u(this),this.kM.sM().u(this),this.pb.m(),this.nc.m(),this.Gw.m()}scrollPosition(){return this.ha.Wc()}scrollToPosition(t,e){e?this.ha.Jc(t,1e3):this.sn.gs(t)}scrollToRealTime(){this.ha.Xc()}getVisibleRange(){const t=this.ha.Pc();return t===null?null:{from:t.from.originalTime,to:t.to.originalTime}}setVisibleRange(t){const e={from:this.Tu.convertHorzItemToInternal(t.from),to:this.Tu.convertHorzItemToInternal(t.to)},i=this.ha.Dc(e);this.sn.cf(i)}getVisibleLogicalRange(){const t=this.ha.yc();return t===null?null:{from:t.$a(),to:t.bi()}}setVisibleLogicalRange(t){$(t.from<=t.to,"The from index cannot be after the to index."),this.sn.cf(t)}resetTimeScale(){this.sn.ws()}fitContent(){this.sn.hd()}logicalToCoordinate(t){const e=this.sn.At();return e.Gi()?null:e.jt(t)}coordinateToLogical(t){return this.ha.Gi()?null:this.ha.Ec(t)}timeToIndex(t,e){const i=this.Tu.convertHorzItemToInternal(t);return this.ha.Sc(i,e)}timeToCoordinate(t){const e=this.timeToIndex(t,!1);return e===null?null:this.ha.jt(e)}coordinateToTime(t){const e=this.sn.At(),i=e.Ec(t),n=e.en(i);return n===null?null:n.originalTime}width(){return this.kM.xv().width}height(){return this.kM.xv().height}subscribeVisibleTimeRangeChange(t){this.pb.i(t)}unsubscribeVisibleTimeRangeChange(t){this.pb._(t)}subscribeVisibleLogicalRangeChange(t){this.nc.i(t)}unsubscribeVisibleLogicalRangeChange(t){this.nc._(t)}subscribeSizeChange(t){this.Gw.i(t)}unsubscribeSizeChange(t){this.Gw._(t)}applyOptions(t){this.ha.mr(t)}options(){return{...Ct(this.ha.N()),barSpacing:this.ha.gl()}}mb(){this.pb.v()&&this.pb.p(this.getVisibleRange())}wb(){this.nc.v()&&this.nc.p(this.getVisibleLogicalRange())}Mb(t){this.Gw.p(t.width,t.height)}}function Ka(s){return(function(t){if(ji(t.handleScale)){const i=t.handleScale;t.handleScale={axisDoubleClickReset:{time:i,price:i},axisPressedMouseMove:{time:i,price:i},mouseWheel:i,pinch:i}}else if(t.handleScale!==void 0){const{axisPressedMouseMove:i,axisDoubleClickReset:n}=t.handleScale;ji(i)&&(t.handleScale.axisPressedMouseMove={time:i,price:i}),ji(n)&&(t.handleScale.axisDoubleClickReset={time:n,price:n})}const e=t.handleScroll;ji(e)&&(t.handleScroll={horzTouchDrag:e,vertTouchDrag:e,mouseWheel:e,pressedMouseMove:e})})(s),s}class Ib{constructor(t,e,i){this.gb=new Map,this.bb=new Map,this.Sb=new F,this.xb=new F,this.Cb=new F,this.Md=new WeakMap,this.yb=new Yw(e);const n=i===void 0?Ct(Ha()):et(Ct(Ha()),Ka(i));this.Pb=e,this.fv=new zw(t,n,e),this.fv.Tw().i(o=>{this.Sb.v()&&this.Sb.p(this.kb(o()))},this),this.fv.Rw().i(o=>{this.xb.v()&&this.xb.p(this.kb(o()))},this),this.fv.Nd().i(o=>{this.Cb.v()&&this.Cb.p(this.kb(o()))},this);const r=this.fv.Qt();this.Tb=new Tb(r,this.fv.IM(),this.Pb)}remove(){this.fv.Tw().u(this),this.fv.Rw().u(this),this.fv.Nd().u(this),this.Tb.m(),this.fv.m(),this.gb.clear(),this.bb.clear(),this.Sb.m(),this.xb.m(),this.Cb.m(),this.yb.m()}resize(t,e,i){this.autoSizeActive()||this.fv.RM(t,e,i)}addCustomSeries(t,e={},i=0){const n=(r=>({type:"Custom",isBuiltIn:!1,defaultOptions:{...ub,...r.defaultOptions()},Rb:db,Db:r}))(Lt(t));return this.Vb(n,e,i)}addSeries(t,e={},i=0){return this.Vb(t,e,i)}removeSeries(t){const e=Z(this.gb.get(t)),i=this.yb._f(e);this.fv.Qt()._f(e),this.Ib(i),this.gb.delete(t),this.bb.delete(e)}_b(t,e){this.Ib(this.yb.bg(t,e))}cb(t,e,i){this.Ib(this.yb.kg(t,e,i))}fb(t,e){const[i,n]=this.yb.Dg(t,e);return i.length!==0&&this.Ib(n),i}subscribeClick(t){this.Sb.i(t)}unsubscribeClick(t){this.Sb._(t)}subscribeCrosshairMove(t){this.Cb.i(t)}unsubscribeCrosshairMove(t){this.Cb._(t)}subscribeDblClick(t){this.xb.i(t)}unsubscribeDblClick(t){this.xb._(t)}priceScale(t,e=0){return new Ru(this.fv,t,e)}timeScale(){return this.Tb}applyOptions(t){this.fv.mr(Ka(t))}options(){return this.fv.N()}takeScreenshot(t=!1,e=!1){let i,n;try{e||(i=this.fv.Qt().N().crosshair.mode,this.fv.mr({crosshair:{mode:2}})),n=this.fv.NM(t)}finally{e||i===void 0||this.fv.Qt().mr({crosshair:{mode:i}})}return n}addPane(t=!1){const e=this.fv.Qt().Mf();return e.q_(t),this.Bb(e)}removePane(t){this.fv.Qt().Wd(t)}swapPanes(t,e){this.fv.Qt().$d(t,e)}autoSizeActive(){return this.fv.EM()}chartElement(){return this.fv.kv()}panes(){return this.fv.Qt().Zn().map(t=>this.Bb(t))}paneSize(t=0){const e=this.fv.qM(t);return{height:e.height,width:e.width}}setCrosshairPosition(t,e,i){const n=this.gb.get(i);if(n===void 0)return;const r=this.fv.Qt().Ks(n);r!==null&&this.fv.Qt().nf(t,e,r)}clearCrosshairPosition(){this.fv.Qt().sf(!0)}horzBehaviour(){return this.Pb}Vb(t,e={},i=0){$(t.Rb!==void 0),(function(a){if(a===void 0||a.type==="custom")return;const l=a;l.minMove!==void 0&&l.precision===void 0&&(l.precision=bu(l.minMove))})(e.priceFormat),t.type==="Candlestick"&&(function(a){a.borderColor!==void 0&&(a.borderUpColor=a.borderColor,a.borderDownColor=a.borderColor),a.wickColor!==void 0&&(a.wickUpColor=a.wickColor,a.wickDownColor=a.wickColor)})(e);const n=et(Ct(ru),Ct(t.defaultOptions),e),r=t.Rb,o=new cn(this.fv.Qt(),t.type,n,r,t.Db);this.fv.Qt().af(o,i);const h=new Sb(o,this,this,this,this.Pb,a=>this.Bb(a));return this.gb.set(h,o),this.bb.set(o,h),h}Ib(t){const e=this.fv.Qt();for(const i of t.Z_.keys())i.La();e.ef(t.At.Bc,t.At.Ag,t.At.Eg),t.Z_.forEach((i,n)=>n.ht(i.ce,i.Bg)),e.At().mc(),e.Nc()}Ab(t){return Z(this.bb.get(t))}Eb(t){return t!==void 0&&this.bb.has(t)?this.Ab(t):void 0}kb(t){const e=new Map;t.ug.forEach((r,o)=>{const h=o.Sh(),a=fs(h)(r);if(h!=="Custom")$($w(a));else{const l=o.pl();$(!l||l(a)===!1)}e.set(this.Ab(o),a)});const i=this.Eb(t.sg),n=t.rg===void 0?void 0:{type:t.rg.ds,sourceKind:t.rg.hg,objectKind:t.rg.ag,series:this.Eb(t.rg.Z_),objectId:t.rg.lg,paneIndex:t.rg.og};return{time:t.th,logical:t.$n,point:t._g,paneIndex:t.og,hoveredInfo:n,hoveredSeries:i,hoveredObjectId:t.eg,seriesData:e,sourceEvent:t.cg}}Bb(t){let e=this.Md.get(t);return e||(e=new Cb(this.fv,i=>this.Ab(i),t,this),this.Md.set(t,e)),e}}function Mb(s){if(Hi(s)){const t=document.getElementById(s);return $(t!==null,`Cannot find element in DOM with id=${s}`),t}return s}function Rb(s,t,e){const i=Mb(s),n=new Ib(i,t,e);return t.setOptions(n.options()),n}function Ab(s,t){return Rb(s,new Aa,Aa.Lf(t))}class Nb extends Iu{constructor(t,e){super(t,e,!1)}jg(t,e){return Tu(this.Ng,this.Fg,t,e,this.oe.At().gl(),this.le.N().hitTestTolerance,(i,n)=>{n[0]=i.s_,n[1]=i.e_})}Gg(t,e,i){e.Ac(this.Ng,yr(this.Fg)),t.i_(this.Ng,i,yr(this.Fg))}kS(t,e,i){return{wt:t,qr:e.Wt[0],Yr:e.Wt[1],Kr:e.Wt[2],Zr:e.Wt[3],_t:NaN,n_:NaN,s_:NaN,e_:NaN,r_:NaN}}Kg(){const t=this.le.ka();this.Ng=this.le.Ka().Ah().map(e=>this.Hb(e.$n,e,t))}}class Pb extends je{constructor(){super(...arguments),this.qt=null,this.SS=0}ht(t){this.qt=t}et(t){if(this.qt===null||this.qt.Un.length===0||this.qt.lt===null)return;const{horizontalPixelRatio:e}=t;this.SS=(function(r,o){if(r>=2.5&&r<=4)return Math.floor(3*o);const h=1-.2*Math.atan(Math.max(4,r)-4)/(.5*Math.PI),a=Math.floor(r*h*o),l=Math.floor(r*o),c=Math.min(a,l);return Math.max(Math.floor(o),c)})(this.qt.gl,e),this.SS>=2&&Math.floor(e)%2!=this.SS%2&&this.SS--;const i=this.qt.Un;this.qt.TS&&this.RS(t,i,this.qt.lt),this.qt.gi&&this.Hm(t,i,this.qt.lt);const n=this.DS(e);(!this.qt.gi||this.SS>2*n)&&this.VS(t,i,this.qt.lt)}RS(t,e,i){if(this.qt===null)return;const{context:n,horizontalPixelRatio:r,verticalPixelRatio:o}=t;let h="",a=Math.min(Math.floor(r),Math.floor(this.qt.gl*r));a=Math.max(Math.floor(r),Math.min(a,this.SS));const l=Math.floor(.5*a);let c=null;for(let u=i.from;u<i.to;u++){const d=e[u];d.hh!==h&&(n.fillStyle=d.hh,h=d.hh);const f=Math.round(Math.min(d.n_,d.r_)*o),p=Math.round(Math.max(d.n_,d.r_)*o),m=Math.round(d.s_*o),y=Math.round(d.e_*o);let g=Math.round(r*d._t)-l;const w=g+a-1;c!==null&&(g=Math.max(c+1,g),g=Math.min(g,w));const E=w-g+1;n.fillRect(g,m,E,f-m),n.fillRect(g,p+1,E,y-p),c=w}}DS(t){let e=Math.floor(1*t);this.SS<=2*e&&(e=Math.floor(.5*(this.SS-1)));const i=Math.max(Math.floor(t),e);return this.SS<=2*i?Math.max(Math.floor(t),Math.floor(1*t)):i}Hm(t,e,i){if(this.qt===null)return;const{context:n,horizontalPixelRatio:r,verticalPixelRatio:o}=t;let h="";const a=this.DS(r);let l=null;for(let c=i.from;c<i.to;c++){const u=e[c];u.rh!==h&&(n.fillStyle=u.rh,h=u.rh);let d=Math.round(u._t*r)-Math.floor(.5*this.SS);const f=d+this.SS-1,p=Math.round(Math.min(u.n_,u.r_)*o),m=Math.round(Math.max(u.n_,u.r_)*o);if(l!==null&&(d=Math.max(l+1,d),d=Math.min(d,f)),this.qt.gl*r>2*a)Ty(n,d,p,f-d+1,m-p+1,a);else{const y=f-d+1;n.fillRect(d,p,y,m-p+1)}l=f}}VS(t,e,i){if(this.qt===null)return;const{context:n,horizontalPixelRatio:r,verticalPixelRatio:o}=t;let h="";const a=this.DS(r);for(let l=i.from;l<i.to;l++){const c=e[l];let u=Math.round(Math.min(c.n_,c.r_)*o),d=Math.round(Math.max(c.n_,c.r_)*o),f=Math.round(c._t*r)-Math.floor(.5*this.SS),p=f+this.SS-1;if(c.eh!==h){const m=c.eh;n.fillStyle=m,h=m}this.qt.gi&&(f+=a,u+=a,p-=a,d-=a),u>d||n.fillRect(f,u,p-f+1,d-u+1)}}}class kb extends Nb{constructor(){super(...arguments),this.$g=new Pb}Hb(t,e,i){return{...this.kS(t,e,i),...i.xh(t)}}Xg(){const t=this.le.N();this.$g.ht({Un:this.Ng,gl:this.oe.At().gl(),TS:t.wickVisible,gi:t.borderVisible,lt:this.Fg})}}const xb={type:"Candlestick",isBuiltIn:!0,defaultOptions:{upColor:"#26a69a",downColor:"#ef5350",wickVisible:!0,borderVisible:!0,borderColor:"#378658",borderUpColor:"#26a69a",borderDownColor:"#ef5350",wickColor:"#737375",wickUpColor:"#26a69a",wickDownColor:"#ef5350"},Rb:(s,t)=>new kb(s,t)};({...ru});const Au=1767225600,Nu=86400;function Ga(s){return Au+s*Nu}function uC(s=ft.INITIAL_MARKET_INDEX,t=8){const e=[.012,-.008,.018,-.014,.009,-.011,.015,-.006],i=[s];for(let r=t-2;r>=0;r-=1){const o=e[r%e.length],h=i[0]/(1+o);i.unshift(Number(h.toFixed(2)))}const n=[];for(let r=0;r<i.length;r+=1){const o=i[r],h=r===0?Number((o*.994).toFixed(2)):i[r-1],a=Math.max(h,o)*.006,l=h>0?(o-h)/h:0;n.push({round:r-(t-1),open:h,high:Number((Math.max(h,o)+a).toFixed(2)),low:Number((Math.min(h,o)-a).toFixed(2)),close:o,changeRate:l})}return n}const qa=["FAKEOUT","OVERSHOOT","MULTI_PEAK"];function Ob(s,t){const e=Math.max(0,Math.min(1,t))*(s.length-1),i=Math.min(s.length-2,Math.floor(e)),n=e-i,r=n*n*(3-2*n);return s[i]+(s[i+1]-s[i])*r}function dC(s,t,e,i=15){const n=Math.max(ft.MIN_MARKET_INDEX,Number(s.toFixed(2))),r=Number.isFinite(Number(t))?Math.max(-.999,Number(t)):0,o=Math.max(ft.MIN_MARKET_INDEX,Number((n*(1+r)).toFixed(2))),h=o-n,a=h>=0?1:-1,l=Math.max(Math.abs(h),n*.045),c=qa[Math.floor(Math.random()*qa.length)];let u;c==="FAKEOUT"?u=[n,n-a*l*.55,n-a*l*.25,n-a*l*.65,n+a*l*.5,o+a*l*.18,o]:c==="OVERSHOOT"?u=[n,n+a*l*.45,n+a*l*.15,o+a*l*.58,o-a*l*.22,o+a*l*.35,o]:u=[n,n+a*l*.68,n-a*l*.28,n+a*l*.92,n+a*l*.08,o+a*l*.48,o-a*l*.16,o];const d=[];let f=n;for(let p=1;p<=i;p+=1){const m=p===i,y=p/i;let g;if(m)g=o;else{const Y=Ob(u,y),nt=(Math.random()-.5)*l*.16*(1-y*.6);g=Math.max(ft.MIN_MARKET_INDEX,Number((Y+nt).toFixed(2)))}const w=f,E=Math.abs(g-w),S=Math.max(E*(.3+Math.random()*.55),n*(.005+Math.random()*.01)),B=w>0?(g-w)/w:0;d.push({round:e,step:p,open:w,high:Number((Math.max(w,g)+S).toFixed(2)),low:Math.max(ft.MIN_MARKET_INDEX,Number((Math.min(w,g)-S).toFixed(2))),close:g,changeRate:Number(B.toFixed(4))}),f=g}return{pattern:c,candles:d,previousClose:n,targetClose:o,totalChangeRate:n>0?(o-n)/n:0}}function fC(){const s=Math.round((Math.random()*24-12)*2)/2;return Number((s/100).toFixed(4))}function Lb(s,t){const e=Math.max(ft.MIN_MARKET_INDEX,Number(s)||ft.INITIAL_MARKET_INDEX),i=Math.max(ft.MIN_MARKET_INDEX,Number(t)||e),n=(i-e)/e;return{price:Number(i.toFixed(2)),changeRate:Number(n.toFixed(4))}}function pC(s,{interactive:t=!1,onPriceSelect:e=null}={}){const i=Ab(s,{autoSize:!0,layout:{background:{color:"transparent"},textColor:"#94a3b8",fontSize:11,attributionLogo:!1},grid:{vertLines:{color:"rgba(56, 189, 248, 0.08)"},horzLines:{color:"rgba(56, 189, 248, 0.08)"}},crosshair:{mode:t?0:1,vertLine:{color:"rgba(34, 211, 238, 0.45)",style:mi.Dashed},horzLine:{color:"rgba(34, 211, 238, 0.65)",style:mi.Dashed}},rightPriceScale:{borderColor:"rgba(148, 163, 184, 0.2)"},timeScale:{borderColor:"rgba(148, 163, 184, 0.2)",timeVisible:!1,tickMarkFormatter:d=>`N${Math.round((d-Au)/Nu)+1}`},handleScroll:!0,handleScale:!0}),n=i.addSeries(xb,{upColor:"#10b981",downColor:"#ef4444",borderUpColor:"#10b981",borderDownColor:"#ef4444",wickUpColor:"#34d399",wickDownColor:"#f87171"});let r=[],o=null;function h(d){r=Array.isArray(d)?[...d]:[];const f=r.map((p,m)=>({time:Ga(m),open:p.open,high:p.high,low:p.low,close:p.close}));n.setData(f),i.timeScale().fitContent()}function a(d){const f=r.length;r.push(d),n.update({time:Ga(f),open:d.open,high:d.high,low:d.low,close:d.close}),i.timeScale().fitContent()}function l(){return r.length===0?ft.INITIAL_MARKET_INDEX:r[r.length-1].close}function c(){o&&(n.removePriceLine(o),o=null)}function u(d,f="Mục tiêu"){const p=l(),m=Lb(p,d);c();const y=m.changeRate>=0?"+":"";return o=n.createPriceLine({price:m.price,color:m.changeRate>=0?"#22d3ee":"#fbbf24",lineWidth:2,lineStyle:mi.Dashed,axisLabelVisible:!0,title:`${f} ${y}${(m.changeRate*100).toFixed(2)}%`}),m}return t&&i.subscribeClick(d=>{if(!(d!=null&&d.point)||r.length===0)return;const f=n.coordinateToPrice(d.point.y);if(f===null||!Number.isFinite(f))return;const p=u(f);e==null||e(p)}),{chart:i,series:n,setCandles:h,appendCandle:a,getLastClose:l,setPreviewPrice:u,clearPreviewPrice:c,destroy(){i.remove()}}}export{Me as A,dt as B,Fb as C,Bb as D,Wb as E,Ub as F,ft as G,Kb as H,$b as I,Vb as J,Gb as K,Ou as L,ku as M,rs as Q,cC as S,Oo as T,Jb as a,Xb as b,pC as c,uC as d,jb as e,Qb as f,xu as g,Yb as h,qb as i,fC as j,dC as k,nC as l,oC as m,Hb as n,hC as o,aC as p,lC as q,Zb as r,rC as s,zb as t,tC as u,eC as v,iC as w,sC as x,Db as y,Lu as z};
