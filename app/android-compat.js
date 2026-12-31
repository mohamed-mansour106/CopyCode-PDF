'use strict';
// Web API fallbacks used by the packaged PDF renderer (for older Android WebViews).
if(!Promise.withResolvers) Promise.withResolvers=function(){let resolve,reject;const promise=new Promise((ok,no)=>{resolve=ok;reject=no});return {promise,resolve,reject};};
if(!URL.parse) URL.parse=(url,base)=>{try{return base===undefined?new URL(url):new URL(url,base)}catch{return null}};
if(!Uint8Array.fromBase64) Uint8Array.fromBase64=(value)=>{const binary=atob(value),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes;};
if(!Uint8Array.prototype.toHex) Uint8Array.prototype.toHex=function(){return Array.from(this,b=>b.toString(16).padStart(2,'0')).join('');};
if(!Uint8Array.prototype.toBase64) Uint8Array.prototype.toBase64=function(){let s='';for(let i=0;i<this.length;i+=16384)s+=String.fromCharCode(...this.subarray(i,i+16384));return btoa(s);};
if(!Math.sumPrecise) Math.sumPrecise=(numbers)=>{let s=0,c=0;for(const n of numbers){const t=s+n;c+=Math.abs(s)>=Math.abs(n)?s-t+n:n-t+s;s=t;}return s+c;};
