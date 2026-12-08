var yh=i=>{throw TypeError(i)};var pr=(i,e,t)=>e.has(i)?yh("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);function xh(i,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Hd="snake_universe_v1",Ea=[{id:"cyber-cyan",name:"Cyber Cyan",tagline:"Electric neon plasma core",primary:"#00f5ff",secondary:"#0b4f6c",emissive:"#00d9ff",accent:"#7df9ff",head:"#a5f3fc",swatch:["#00f5ff","#0284c7","#082f49"]},{id:"solar-ember",name:"Solar Ember",tagline:"Molten flare & volcanic carbon",primary:"#ff6b00",secondary:"#7c2d12",emissive:"#ff8800",accent:"#fde047",head:"#fed7aa",swatch:["#ff6b00","#f59e0b","#451a03"]},{id:"plasma-violet",name:"Plasma Violet",tagline:"Synthwave ultraviolet pulse",primary:"#d946ef",secondary:"#4c1d95",emissive:"#c026d3",accent:"#f0abfc",head:"#f5d0fe",swatch:["#d946ef","#7c3aed","#2e1065"]},{id:"emerald-matrix",name:"Emerald Matrix",tagline:"Bio-digital phosphor alloy",primary:"#10b981",secondary:"#064e3b",emissive:"#34d399",accent:"#a7f3d0",head:"#d1fae5",swatch:["#10b981","#059669","#022c22"]},{id:"obsidian-gold",name:"Obsidian Gold",tagline:"Matte carbon & liquid gold",primary:"#fbbf24",secondary:"#18181b",emissive:"#f59e0b",accent:"#fef08a",head:"#fef3c7",swatch:["#fbbf24","#d97706","#18181b"]}],ls={easy:{id:"easy",label:"Chill",speedMs:145,points:10,desc:"Relaxed classic pace"},medium:{id:"medium",label:"Classic",speedMs:100,points:15,desc:"Authentic 3310 speed"},hard:{id:"hard",label:"Turbo",speedMs:65,points:25,desc:"Lightning reflex mode"}},bi={arcade:{id:"arcade",label:"Neon Arcade",shortDesc:"Endless survival with escalating speed and dynamic power-ups.",badge:"ENDLESS"},blitz:{id:"blitz",label:"Blitz 90s",shortDesc:"Race the 90s clock. Orbs add +2s & build combo multipliers.",badge:"TIME ATTACK"},maze:{id:"maze",label:"Cyber Maze",shortDesc:"Laser monoliths materialize across the arena as you grow.",badge:"OBSTACLES"}};function Gd(){return{settings:{masterVolume:.75,sfxEnabled:!0,ambientEnabled:!0,touchControls:"auto",cameraMode:"tilt",graphicsQuality:"high",haptics:!0,classicBacklight:"olive",callsign:"Guest Pilot",selectedSkin:"cyber-cyan",classicDifficulty:"medium",snake3dMode:"arcade",tennisMode:"tiebreak",tennisDifficulty:"pro",tennisSurface:"hard"},stats:{totalGames:0,totalPlaySeconds:0,totalFoodEaten:0,longestSnake:0,lastPlayedGameId:null,games:{},classic:{gamesPlayed:0,bestScore:0,byDifficulty:{easy:{best:0,games:0},medium:{best:0,games:0},hard:{best:0,games:0}}},snake3d:{gamesPlayed:0,bestScore:0,byMode:{arcade:{best:0,games:0},blitz:{best:0,games:0},maze:{best:0,games:0}},powerUpsCollected:{total:0,shield:0,overdrive:0,magnet:0},skinUsage:{}},history:[]}}}let Ei=null;const Sh=new Set;function Vd(i,e){if(!e||typeof e!="object")return structuredClone(i);const t=structuredClone(i);for(const n of Object.keys(t))e[n]!==void 0&&(t[n]&&typeof t[n]=="object"&&!Array.isArray(t[n])&&typeof e[n]=="object"&&!Array.isArray(e[n])?t[n]=Vd(t[n],e[n]):t[n]=e[n]);return e.stats&&e.stats.games&&typeof e.stats.games=="object"&&(t.stats.games=structuredClone(e.stats.games)),t}function bh(i){const e=i.stats;(!e.games||typeof e.games!="object")&&(e.games={}),!e.games.classic&&e.classic&&(e.games.classic={gamesPlayed:e.classic.gamesPlayed||0,bestScore:e.classic.bestScore||0,byMode:structuredClone(e.classic.byDifficulty||{})}),!e.games.snake3d&&e.snake3d&&(e.games.snake3d={gamesPlayed:e.snake3d.gamesPlayed||0,bestScore:e.snake3d.bestScore||0,byMode:structuredClone(e.snake3d.byMode||{})}),!e.lastPlayedGameId&&e.history&&e.history.length>0&&(e.lastPlayedGameId=e.history[0].game||null)}function jt(){if(Ei)return Ei;const i=Gd();try{const e=localStorage.getItem(Hd);e?Ei=Vd(i,JSON.parse(e)):Ei=i}catch{Ei=i}return bh(Ei),Ei}function $c(){try{localStorage.setItem(Hd,JSON.stringify(Ei))}catch{}Sh.forEach(i=>i(Ei))}function Jt(i){const e=jt();return e.settings={...e.settings,...i},$c(),e.settings}function Qs(i){const{stats:e}=jt();if(i==="classic")return{gamesPlayed:e.classic.gamesPlayed||0,bestScore:e.classic.bestScore||0,byMode:e.classic.byDifficulty||{}};if(i==="snake3d")return{gamesPlayed:e.snake3d.gamesPlayed||0,bestScore:e.snake3d.bestScore||0,byMode:e.snake3d.byMode||{}};const t=e.games?.[i];return{gamesPlayed:t?.gamesPlayed||0,bestScore:t?.bestScore||0,byMode:t?.byMode||{}}}function qc(i=[]){const{stats:e}=jt();let t=Math.max(e.classic?.bestScore||0,e.snake3d?.bestScore||0);for(const n of i){const s=Qs(n);s.bestScore>t&&(t=s.bestScore)}if(e.games)for(const n of Object.values(e.games))(n?.bestScore||0)>t&&(t=n.bestScore);return t}function Xc(i=[]){const e=new Set(i);let t=0;for(const n of e)Qs(n).gamesPlayed>0&&(t+=1);return t}function Oa({game:i,subMode:e="standard",score:t=0,length:n=0,foodEaten:s=0,durationSec:r=1,skin:a=null,powerUps:o=null,meta:c=null}){const l=jt().stats,u=Math.max(0,Math.round(t)),f=Math.max(0,Math.round(n)),m=Math.max(0,Math.round(s)),v=Math.max(1,Math.round(r));l.totalGames+=1,l.totalPlaySeconds+=v,l.totalFoodEaten+=m,l.lastPlayedGameId=i,f>l.longestSnake&&(l.longestSnake=f);let _=!1;(!l.games||typeof l.games!="object")&&(l.games={});const g=l.games[i]||{gamesPlayed:0,bestScore:0,byMode:{}};g.gamesPlayed+=1,u>g.bestScore&&(g.bestScore=u,_=!0),g.byMode||(g.byMode={});const h=g.byMode[e]||{best:0,games:0};if(h.games+=1,u>h.best&&(h.best=u,_=!0),g.byMode[e]=h,g.lastPlayedIso=new Date().toISOString(),l.games[i]=g,i==="classic"){l.classic.gamesPlayed+=1,u>l.classic.bestScore&&(l.classic.bestScore=u,_=!0);const y=l.classic.byDifficulty[e]||{best:0,games:0};y.games+=1,u>y.best&&(y.best=u,_=!0),l.classic.byDifficulty[e]=y}else if(i==="snake3d"){l.snake3d.gamesPlayed+=1,u>l.snake3d.bestScore&&(l.snake3d.bestScore=u,_=!0);const y=l.snake3d.byMode[e]||{best:0,games:0};if(y.games+=1,u>y.best&&(y.best=u,_=!0),l.snake3d.byMode[e]=y,o){const T=o.shield||0,b=o.overdrive||0,D=o.magnet||0;l.snake3d.powerUpsCollected.shield+=T,l.snake3d.powerUpsCollected.overdrive+=b,l.snake3d.powerUpsCollected.magnet+=D,l.snake3d.powerUpsCollected.total+=T+b+D}a&&(l.snake3d.skinUsage[a]=(l.snake3d.skinUsage[a]||0)+1)}return l.history.unshift({id:`${Date.now()}-${Math.random().toString(36).slice(2,6)}`,game:i,subMode:e,score:u,length:f,durationSec:v,skin:a,meta:c,dateIso:new Date().toISOString()}),l.history.length>25&&(l.history.length=25),$c(),{isNewBest:_,stats:l}}function Mh(){const i=jt(),e=Gd();i.stats=e.stats,$c()}function Eh(i,e=["classic","snake3d"]){const t=Xc(e),n=qc(e);return[{id:"first-match",title:"First Match",desc:"Complete your first game in the hub.",unlocked:i.totalGames>=1,tone:"cyan"},{id:"multi-gamer",title:"Hub Explorer",desc:"Play at least 2 different games in the hub.",unlocked:t>=2,tone:"gold"},{id:"nokia-purist",title:"Retro Master",desc:"Score 120+ in Classic Snake.",unlocked:(i.classic?.bestScore||0)>=120,tone:"olive"},{id:"neon-pioneer",title:"Arena Pilot",desc:"Score 250+ in Snake 3D.",unlocked:(i.snake3d?.bestScore||0)>=250,tone:"cyan"},{id:"power-collector",title:"Overcharged",desc:"Collect 5+ power-ups in Snake 3D.",unlocked:(i.snake3d?.powerUpsCollected?.total||0)>=5,tone:"violet"},{id:"arcade-veteran",title:"Arcade Veteran",desc:"Finish 10 total runs or hit 500+ points.",unlocked:i.totalGames>=10||n>=500,tone:"gold"}]}function Th(i){const e=i.snake3d?.skinUsage||{};let t=null,n=0;for(const[r,a]of Object.entries(e))a>n&&(n=a,t=r);const s=Ea.find(r=>r.id===t);return s?s.name:"Cyber Cyan"}function Ho(i){const e=Math.max(0,Math.floor(i));if(e<60)return`${e}s`;const t=Math.floor(e/60),n=e%60;if(t<60)return`${t}m ${n}s`;const s=Math.floor(t/60),r=t%60;return`${s}h ${r}m`}class Ch{constructor(){this.ctx=null,this.ambientNodes=null,this.ambientInterval=null,this.ambientRunning=!1}ensureContext(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getVolume(){const{settings:e}=jt();return e.sfxEnabled?e.masterVolume:0}playTone({freq:e=440,endFreq:t=null,duration:n=.1,type:s="square",gain:r=.14,delay:a=0,filterFreq:o=null}){const c=this.getVolume();if(c<=.001)return;const d=this.ensureContext();if(!d)return;const l=d.currentTime+a,u=d.createOscillator(),f=d.createGain();u.type=s,u.frequency.setValueAtTime(e,l),t!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+n);const m=Math.max(1e-4,r*c);if(f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(m,l+.008),f.gain.exponentialRampToValueAtTime(1e-4,l+n),o){const v=d.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(o,l),u.connect(v),v.connect(f)}else u.connect(f);f.connect(d.destination),u.start(l),u.stop(l+n+.02)}playUiClick(){this.playTone({freq:580,endFreq:760,duration:.045,type:"triangle",gain:.08})}playClassicStart(){[523.25,659.25,783.99,1046.5].forEach((t,n)=>{this.playTone({freq:t,duration:.075,type:"square",gain:.09,delay:n*.065})})}playClassicTurn(){this.playTone({freq:240,duration:.022,type:"square",gain:.03})}playClassicEat(){this.playTone({freq:880,duration:.055,type:"square",gain:.1}),this.playTone({freq:1320,duration:.075,type:"square",gain:.1,delay:.05}),this.vibrate(14)}playClassicBonus(){[784,987.77,1174.66,1567.98].forEach((e,t)=>{this.playTone({freq:e,duration:.065,type:"square",gain:.1,delay:t*.055})}),this.vibrate([20,25,25])}playClassicGameOver(){[440,392,349.23,261.63].forEach((e,t)=>{this.playTone({freq:e,duration:.13,type:"square",gain:.11,delay:t*.115})}),this.vibrate([50,40,80])}play3DStart(){[261.63,329.63,392,523.25,659.25].forEach((t,n)=>{this.playTone({freq:t,endFreq:t*1.01,duration:.24,type:"sawtooth",gain:.065,delay:n*.055,filterFreq:2200})})}play3DTurn(){this.playTone({freq:310,endFreq:390,duration:.03,type:"sine",gain:.04})}play3DEat(e=1){const t=Math.min(1.8,1+(e-1)*.08);this.playTone({freq:520*t,endFreq:780*t,duration:.12,type:"triangle",gain:.13}),this.playTone({freq:1040*t,endFreq:1320*t,duration:.14,type:"sine",gain:.08,delay:.04}),this.vibrate(18)}play3DPowerUp(e){e==="shield"?[392,523.25,783.99,1046.5].forEach((t,n)=>{this.playTone({freq:t,duration:.16,type:"sine",gain:.11,delay:n*.045})}):e==="overdrive"?[440,554.37,659.25,880].forEach((t,n)=>{this.playTone({freq:t,endFreq:t*1.15,duration:.15,type:"sawtooth",gain:.08,delay:n*.04,filterFreq:2600})}):(this.playTone({freq:280,endFreq:960,duration:.26,type:"triangle",gain:.12}),this.playTone({freq:560,endFreq:1120,duration:.22,type:"sine",gain:.09,delay:.06})),this.vibrate([25,20,35])}play3DShieldBreak(){this.playTone({freq:880,endFreq:160,duration:.28,type:"sawtooth",gain:.14,filterFreq:1800}),this.playTone({freq:1400,endFreq:320,duration:.18,type:"triangle",gain:.1}),this.vibrate([40,30,40])}play3DGameOver(){this.playTone({freq:240,endFreq:55,duration:.55,type:"sawtooth",gain:.16,filterFreq:900}),this.playTone({freq:160,endFreq:42,duration:.6,type:"triangle",gain:.14,delay:.08}),this.vibrate([70,40,110])}playTennisHit(e=!1){e?(this.playTone({freq:290,endFreq:110,duration:.11,type:"triangle",gain:.2}),this.playTone({freq:620,endFreq:240,duration:.075,type:"sawtooth",gain:.09,filterFreq:1600}),this.vibrate(24)):(this.playTone({freq:340,endFreq:150,duration:.075,type:"triangle",gain:.14}),this.playTone({freq:720,endFreq:380,duration:.04,type:"sine",gain:.06}),this.vibrate(10))}playTennisBounce(){this.playTone({freq:175,endFreq:95,duration:.05,type:"sine",gain:.09})}playTennisPoint(e=!0){e?([523.25,659.25,783.99].forEach((t,n)=>{this.playTone({freq:t,duration:.11,type:"triangle",gain:.11,delay:n*.055})}),this.vibrate([16,20,22])):(this.playTone({freq:330,endFreq:220,duration:.16,type:"triangle",gain:.11}),this.playTone({freq:220,endFreq:150,duration:.18,type:"sine",gain:.1,delay:.09}),this.vibrate(30))}playTennisMatchEnd(e=!0){e?([523.25,659.25,783.99,1046.5].forEach((t,n)=>{this.playTone({freq:t,duration:.18,type:"triangle",gain:.12,delay:n*.08})}),this.vibrate([25,30,35,30,50])):([392,349.23,311.13,246.94].forEach((t,n)=>{this.playTone({freq:t,duration:.18,type:"triangle",gain:.11,delay:n*.1})}),this.vibrate([50,40,70]))}startAmbient3D(){const{settings:e}=jt();if(!e.ambientEnabled||e.masterVolume<=.01){this.stopAmbient3D();return}if(this.ambientRunning){this.syncAmbientVolume();return}const t=this.ensureContext();if(!t)return;const n=t.createGain(),s=e.masterVolume*.045;n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.linearRampToValueAtTime(s,t.currentTime+1.2);const r=t.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(420,t.currentTime);const a=t.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(65.41,t.currentTime);const o=t.createOscillator();o.type="triangle",o.frequency.setValueAtTime(98,t.currentTime),a.connect(r),o.connect(r),r.connect(n),n.connect(t.destination),a.start(),o.start(),this.ambientNodes={osc1:a,osc2:o,filter:r,masterGain:n},this.ambientRunning=!0;const c=[261.63,311.13,392,466.16,523.25,392,311.13,349.23];let d=0;this.ambientInterval=window.setInterval(()=>{const l=jt().settings;if(!l.ambientEnabled||l.masterVolume<=.01||!this.ambientRunning)return;const u=c[d%c.length];d+=1;const f=l.masterVolume*.025;if(!this.ctx||this.ctx.state!=="running")return;const m=this.ctx.currentTime,v=this.ctx.createOscillator(),_=this.ctx.createGain();v.type="sine",v.frequency.setValueAtTime(u,m),_.gain.setValueAtTime(1e-4,m),_.gain.linearRampToValueAtTime(f,m+.05),_.gain.exponentialRampToValueAtTime(1e-4,m+.55),v.connect(_),_.connect(this.ctx.destination),v.start(m),v.stop(m+.6)},640)}syncAmbientVolume(){const{settings:e}=jt();if(!e.ambientEnabled||e.masterVolume<=.01){this.stopAmbient3D();return}this.ambientNodes&&this.ctx&&this.ambientNodes.masterGain.gain.setTargetAtTime(e.masterVolume*.045,this.ctx.currentTime,.15)}stopAmbient3D(){if(this.ambientRunning=!1,this.ambientInterval&&(clearInterval(this.ambientInterval),this.ambientInterval=null),this.ambientNodes){try{this.ambientNodes.osc1.stop(),this.ambientNodes.osc2.stop(),this.ambientNodes.masterGain.disconnect()}catch{}this.ambientNodes=null}}vibrate(e){const{settings:t}=jt();if(t.haptics&&typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(e)}catch{}}}const ke=new Ch,tt={brandLogo:'<svg viewBox="0 0 32 32" fill="none"><rect x="4" y="9" width="24" height="14" rx="7" stroke="url(#hub-grad)" stroke-width="2.5"/><path d="M11 13.5v5M8.5 16h5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/><circle cx="20.5" cy="14.5" r="1.4" fill="#00f5ff"/><circle cx="23" cy="17.5" r="1.4" fill="#a3cc14"/><defs><linearGradient id="hub-grad" x1="4" y1="9" x2="28" y2="23" gradientUnits="userSpaceOnUse"><stop stop-color="#00f5ff"/><stop offset="0.55" stop-color="#818cf8"/><stop offset="1" stop-color="#a3cc14"/></linearGradient></defs></svg>',gamepad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="6"/><path d="M8 10v4"/><path d="M6 12h4"/><circle cx="15.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="17.5" cy="13" r="1" fill="currentColor" stroke="none"/></svg>',home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>',classic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><rect x="8.5" y="5" width="7" height="6" rx="1"/><circle cx="12" cy="15.5" r="1.5"/><path d="M9.5 18.5h5"/></svg>',cube3d:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z"/><path d="M12 22V12"/><path d="M21 7l-9 5-9-5"/></svg>',tennis:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6a8.5 8.5 0 0 1 0 12.8"/><path d="M18.4 5.6a8.5 8.5 0 0 0 0 12.8"/></svg>',stats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><rect x="6" y="11" width="3" height="6" rx="1"/><rect x="11" y="7" width="3" height="10" rx="1"/><rect x="16" y="4" width="3" height="13" rx="1"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',volumeOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',volumeOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',restart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',zap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',magnet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"/><path d="m5 8 4 4"/><path d="m12 15 4 4"/></svg>',camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',sparkles:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',shuffle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',arrowUp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',arrowDown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',arrowLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>'},es=20,gl={olive:{bg:"#9bbc0f",grid:"#8bac0f",dim:"#86a70d",ink:"#0f380f"},mint:{bg:"#88d8b0",grid:"#72c49c",dim:"#6bb892",ink:"#0a2e22"},amber:{bg:"#e5b73b",grid:"#d4a428",dim:"#c99920",ink:"#362204"}};function Ah(i,e,t){const n=jt();let s=n.settings.classicDifficulty||"medium",r=n.settings.classicBacklight||"olive",a=[],o={x:1,y:0},c=[],d={x:14,y:10},l=null,u=0,f=0,m="ready",v=0,_=0,g=0,h=0,y=0,T=!1;function b(R=s){return jt().stats.classic.byDifficulty[R]?.best||0}i.innerHTML=`
    <div class="classic-workspace">
      <div class="nokia-stage">
        <div class="nokia-handset">
          <div class="nokia-speaker" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="nokia-brand-plate">SERPENT 3310</div>

          <div class="nokia-bezel">
            <div class="nokia-lcd-wrap backlight-${r}" id="nokia-lcd-wrap">
              <div class="nokia-lcd-hud">
                <span id="classic-hud-score">SC:0000</span>
                <span id="classic-hud-lvl">LV:${s==="easy"?"1":s==="medium"?"2":"3"}</span>
                <span id="classic-hud-hi">HI:${String(b()).padStart(4,"0")}</span>
              </div>

              <div class="nokia-canvas-box">
                <canvas class="nokia-canvas" id="classic-canvas" width="400" height="400"></canvas>
                <div class="nokia-scanlines" aria-hidden="true"></div>

                <div class="nokia-overlay" id="classic-overlay">
                  <div class="nokia-overlay-box">
                    <div class="nokia-overlay-title" id="classic-overlay-title">CLASSIC SNAKE</div>
                    <div class="nokia-overlay-sub" id="classic-overlay-sub">
                      ${ls[s].label.toUpperCase()} MODE &middot; +${ls[s].points} PTS
                    </div>
                    <button class="nokia-lcd-btn" id="classic-start-btn">PRESS START</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="nokia-keypad">
            <div class="nokia-softkeys">
              <button class="nokia-key" id="classic-btn-pause" type="button">PAUSE</button>
              <button class="nokia-key nokia-key-primary" id="classic-btn-action" type="button">START</button>
              <button class="nokia-key" id="classic-btn-reset" type="button">RESET</button>
            </div>

            <div class="nokia-dpad" aria-label="Directional controls">
              <span></span>
              <button class="dpad-btn" data-dir="up" aria-label="Move Up" type="button">
                <span class="icon">${tt.arrowUp}</span>
              </button>
              <span></span>

              <button class="dpad-btn" data-dir="left" aria-label="Move Left" type="button">
                <span class="icon">${tt.arrowLeft}</span>
              </button>
              <button class="dpad-center" id="classic-dpad-ok" type="button">OK</button>
              <button class="dpad-btn" data-dir="right" aria-label="Move Right" type="button">
                <span class="icon">${tt.arrowRight}</span>
              </button>

              <span></span>
              <button class="dpad-btn" data-dir="down" aria-label="Move Down" type="button">
                <span class="icon">${tt.arrowDown}</span>
              </button>
              <span></span>
            </div>
          </div>
        </div>
      </div>

      <aside class="side-panel">
        <div>
          <h1 class="panel-header-title">Classic Snake</h1>
          <p class="panel-header-sub">
            Eat apples to grow. Every 5th apple spawns a bonus fruit for +50 pts.
          </p>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Difficulty</span>
          </div>
          <div class="option-stack" id="classic-diff-list"></div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Screen Theme</span>
          </div>
          <div class="backlight-row" id="classic-backlight-row">
            <button class="backlight-chip ${r==="olive"?"active":""}" data-bl="olive" type="button">
              <span class="swatch-dot" style="background:#9bbc0f"></span>Olive
            </button>
            <button class="backlight-chip ${r==="mint"?"active":""}" data-bl="mint" type="button">
              <span class="swatch-dot" style="background:#88d8b0"></span>Mint
            </button>
            <button class="backlight-chip ${r==="amber"?"active":""}" data-bl="amber" type="button">
              <span class="swatch-dot" style="background:#e5b73b"></span>Amber
            </button>
          </div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Controls</span>
          </div>
          <div class="key-hints">
            <span><span class="kbd">Arrows</span> / <span class="kbd">WASD</span> Move</span>
            <span><span class="kbd">Space</span> Pause</span>
            <span><span class="kbd">R</span> Restart</span>
          </div>
        </div>
      </aside>
    </div>
  `;const D=i.querySelector("#classic-canvas"),w=D.getContext("2d"),p=i.querySelector("#nokia-lcd-wrap"),I=i.querySelector("#classic-hud-score"),E=i.querySelector("#classic-hud-lvl"),S=i.querySelector("#classic-hud-hi"),L=i.querySelector("#classic-overlay"),$=i.querySelector("#classic-overlay-title"),B=i.querySelector("#classic-overlay-sub"),J=i.querySelector("#classic-start-btn"),ne=i.querySelector("#classic-btn-action"),te=i.querySelector("#classic-diff-list");function ce(){const R=jt().stats.classic.byDifficulty;te.innerHTML=Object.values(ls).map(ge=>{const Te=R[ge.id]?.best||0;return`
          <button class="choice-card ${ge.id===s?"active-classic":""}" data-diff="${ge.id}" type="button">
            <div class="choice-main">
              <span class="choice-title">${ge.label}</span>
              <span class="choice-sub">${ge.desc} (+${ge.points} pts)</span>
            </div>
            <div class="choice-meta">
              HI ${Te}
            </div>
          </button>
        `}).join(""),te.querySelectorAll("[data-diff]").forEach(ge=>{ge.addEventListener("click",()=>{const Te=ge.dataset.diff;Te!==s&&(ke.playUiClick(),s=Te,Jt({classicDifficulty:Te}),Ee("ready"),ce())})})}function ee(R=!1){const ge=new Set(a.map(he=>`${he.x},${he.y}`));!R&&l&&ge.add(`${l.x},${l.y}`),d&&ge.add(`${d.x},${d.y}`);const Te=[];for(let he=0;he<es;he++)for(let Oe=0;Oe<es;Oe++)ge.has(`${Oe},${he}`)||Te.push({x:Oe,y:he});return Te.length===0?null:Te[Math.floor(Math.random()*Te.length)]}function _e(){const R=Math.max(b(),u);I.textContent=`SC:${String(u).padStart(4,"0")}`,S.textContent=`HI:${String(R).padStart(4,"0")}`,E.textContent=`LV:${s==="easy"?"1":s==="medium"?"2":"3"}`,m==="playing"?ne.textContent="PAUSE":m==="paused"?ne.textContent="RESUME":m==="gameover"?ne.textContent="RETRY":ne.textContent="START"}function we(R,ge,Te){$.textContent=R,B.textContent=ge,J.textContent=Te,L.classList.remove("hidden")}function De(){L.classList.add("hidden")}function Ee(R="ready"){if(a=[{x:10,y:10},{x:9,y:10},{x:8,y:10},{x:7,y:10}],o={x:1,y:0},c=[],l=null,u=0,f=0,T=!1,d={x:15,y:10},m=R,_=0,v=performance.now(),h=performance.now(),_e(),R==="ready"){const ge=ls[s];we("CLASSIC SNAKE",`${ge.label.toUpperCase()} MODE · +${ge.points} PTS`,"PRESS START")}else R==="playing"&&(De(),ke.playClassicStart())}function nt(){if(m==="ready"||m==="gameover"){Ee("playing");return}m==="playing"?(m="paused",g=performance.now(),we("PAUSED",`SCORE ${u} · LENGTH ${a.length}`,"RESUME"),_e(),ke.playUiClick()):m==="paused"&&(m="playing",_+=performance.now()-g,h=performance.now(),De(),_e(),ke.playUiClick())}function Y(R,ge){if(m==="ready"&&Ee("playing"),m!=="playing")return;const Te=c.length>0?c[c.length-1]:o;R===-Te.x&&ge===-Te.y||R===Te.x&&ge===Te.y||c.length<2&&(c.push({x:R,y:ge}),ke.playClassicTurn())}function le(){m="gameover",ke.playClassicGameOver();const R=Math.max(1,(performance.now()-v-_)/1e3);T=Oa({game:"classic",subMode:s,score:u,length:a.length,foodEaten:f,durationSec:R}).isNewBest&&u>0,ce(),_e(),t&&t(),we(T?"NEW HIGH SCORE!":"GAME OVER",`SCORE ${u} · BEST ${b()} · LEN ${a.length}`,"PLAY AGAIN")}function Ve(R){c.length>0&&(o=c.shift());const ge=a[0],Te={x:ge.x+o.x,y:ge.y+o.y};if(Te.x<0||Te.x>=es||Te.y<0||Te.y>=es){le();return}const he=Te.x===d.x&&Te.y===d.y,Oe=l&&Te.x===l.x&&Te.y===l.y,Tt=he?a.length:a.length-1;for(let He=0;He<Tt;He++)if(a[He].x===Te.x&&a[He].y===Te.y){le();return}if(a.unshift(Te),he){const He=ls[s].points;u+=He,f+=1,ke.playClassicEat();const A=ee();if(!A){u+=500,le();return}if(d=A,f%5===0&&!l){const x=ee(!0);x&&(l={...x,expiresAt:R+7e3})}_e()}else a.pop();Oe&&(u+=50,f+=1,l=null,ke.playClassicBonus(),_e()),l&&R>=l.expiresAt&&(l=null)}function Ce(R){const ge=gl[r]||gl.olive,Te=D.width,he=Te/es;w.fillStyle=ge.bg,w.fillRect(0,0,Te,Te),w.fillStyle=ge.grid;for(let x=0;x<es;x++)for(let z=0;z<es;z++)w.fillRect(z*he+2,x*he+2,he-4,he-4);const Oe=d.x*he,Tt=d.y*he,He=Math.floor(R/260)%2===0;w.fillStyle=ge.ink;const A=he/4;if(w.fillRect(Oe+A,Tt+1,A*2,he-2),w.fillRect(Oe+1,Tt+A,he-2,A*2),He&&(w.fillStyle=ge.bg,w.fillRect(Oe+A*1.45,Tt+A*1.45,A*1.1,A*1.1)),l&&(Math.max(0,l.expiresAt-R)<2200?Math.floor(R/90)%2===0:!0)){const K=l.x*he,ie=l.y*he;w.fillStyle=ge.ink,w.fillRect(K+1,ie+1,he-2,he-2),w.fillStyle=ge.bg,w.fillRect(K+4,ie+4,he-8,he-8),w.fillStyle=ge.ink,w.fillRect(K+7,ie+7,he-14,he-14)}for(let x=a.length-1;x>=0;x--){const z=a[x],K=z.x*he,ie=z.y*he,se=x===0,Se=x===a.length-1;if(w.fillStyle=ge.ink,Se)w.fillRect(K+4,ie+4,he-8,he-8);else if(se){w.fillRect(K+1,ie+1,he-2,he-2),w.fillStyle=ge.bg;const de=Math.max(2,Math.floor(he*.18));o.x===1?(w.fillRect(K+he-6,ie+4,de,de),w.fillRect(K+he-6,ie+he-4-de,de,de)):o.x===-1?(w.fillRect(K+4,ie+4,de,de),w.fillRect(K+4,ie+he-4-de,de,de)):o.y===-1?(w.fillRect(K+4,ie+4,de,de),w.fillRect(K+he-4-de,ie+4,de,de)):(w.fillRect(K+4,ie+he-6,de,de),w.fillRect(K+he-4-de,ie+he-6,de,de))}else w.fillRect(K+2,ie+2,he-4,he-4),x%2===0&&(w.fillStyle=ge.bg,w.fillRect(K+he*.42,ie+he*.42,he*.16,he*.16))}}function We(R){if(m==="playing"){const ge=ls[s].speedMs;R-h>=ge&&(h=R,Ve(R))}Ce(R),y=requestAnimationFrame(We)}function Xe(R){["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(R.key)&&R.preventDefault();const ge=R.key.toLowerCase();ge==="arrowup"||ge==="w"?Y(0,-1):ge==="arrowdown"||ge==="s"?Y(0,1):ge==="arrowleft"||ge==="a"?Y(-1,0):ge==="arrowright"||ge==="d"?Y(1,0):R.key===" "?nt():ge==="r"&&Ee("playing")}let et=0,Mt=0;function pt(R){R.touches.length&&(et=R.touches[0].clientX,Mt=R.touches[0].clientY)}function It(R){if(!R.changedTouches.length)return;const ge=R.changedTouches[0].clientX-et,Te=R.changedTouches[0].clientY-Mt;Math.hypot(ge,Te)<22||(Math.abs(ge)>Math.abs(Te)?Y(ge>0?1:-1,0):Y(0,Te>0?1:-1))}return D.addEventListener("touchstart",pt,{passive:!0}),D.addEventListener("touchend",It,{passive:!0}),window.addEventListener("keydown",Xe),J.addEventListener("click",nt),ne.addEventListener("click",nt),i.querySelector("#classic-dpad-ok").addEventListener("click",nt),i.querySelector("#classic-btn-pause").addEventListener("click",()=>{(m==="playing"||m==="paused")&&nt()}),i.querySelector("#classic-btn-reset").addEventListener("click",()=>{ke.playUiClick(),Ee("ready")}),i.querySelectorAll("[data-dir]").forEach(R=>{const ge=Te=>{Te.preventDefault();const he=R.dataset.dir;he==="up"?Y(0,-1):he==="down"?Y(0,1):he==="left"?Y(-1,0):he==="right"&&Y(1,0)};R.addEventListener("pointerdown",ge)}),i.querySelectorAll("[data-bl]").forEach(R=>{R.addEventListener("click",()=>{r=R.dataset.bl,Jt({classicBacklight:r}),p.className=`nokia-lcd-wrap backlight-${r}`,i.querySelectorAll("[data-bl]").forEach(ge=>ge.classList.toggle("active",ge===R)),ke.playUiClick()})}),ce(),Ee("ready"),y=requestAnimationFrame(We),()=>{cancelAnimationFrame(y),window.removeEventListener("keydown",Xe),D.removeEventListener("touchstart",pt),D.removeEventListener("touchend",It)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jc="170",wh=0,vl=1,Rh=2,Wd=1,Ph=2,Mi=3,ji=0,Nn=1,ni=2,$i=0,Ys=1,Pr=2,_l=3,yl=4,Lh=5,hs=100,Dh=101,Ih=102,Uh=103,kh=104,Nh=200,Oh=201,Fh=202,Bh=203,Go=204,Vo=205,zh=206,Hh=207,Gh=208,Vh=209,Wh=210,$h=211,qh=212,Xh=213,jh=214,Wo=0,$o=1,qo=2,er=3,Xo=4,jo=5,Yo=6,Ko=7,$d=0,Yh=1,Kh=2,qi=0,Zh=1,Jh=2,Qh=3,qd=4,ef=5,tf=6,nf=7,Xd=300,tr=301,nr=302,Zo=303,Jo=304,Ya=306,Qo=1e3,ms=1001,ec=1002,ri=1003,sf=1004,jr=1005,hi=1006,no=1007,gs=1008,Li=1009,jd=1010,Yd=1011,kr=1012,Yc=1013,vs=1014,Ai=1015,Br=1016,Kc=1017,Zc=1018,ir=1020,Kd=35902,Zd=1021,Jd=1022,si=1023,Qd=1024,eu=1025,Ks=1026,sr=1027,tu=1028,Jc=1029,nu=1030,Qc=1031,el=1033,Ta=33776,Ca=33777,Aa=33778,wa=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,cc=37808,lc=37809,dc=37810,uc=37811,hc=37812,fc=37813,pc=37814,mc=37815,gc=37816,vc=37817,_c=37818,yc=37819,xc=37820,Sc=37821,Ra=36492,bc=36494,Mc=36495,iu=36283,Ec=36284,Tc=36285,Cc=36286,rf=3200,af=3201,su=0,of=1,Vi="",Yn="srgb",or="srgb-linear",Ka="linear",Bt="srgb",Ts=7680,xl=519,cf=512,lf=513,df=514,ru=515,uf=516,hf=517,ff=518,pf=519,Ac=35044,Sl="300 es",wi=2e3,Fa=2001;class cr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bl=1234567;const Lr=Math.PI/180,Nr=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Rn(i,e,t){return Math.max(e,Math.min(t,i))}function tl(i,e){return(i%e+e)%e}function mf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gf(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function vf(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function _f(i,e=1){return e-Math.abs(tl(i,e*2)-e)}function yf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bf(i,e){return i+Math.random()*(e-i)}function Mf(i){return i*(.5-Math.random())}function Ef(i){i!==void 0&&(bl=i);let e=bl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tf(i){return i*Lr}function Cf(i){return i*Nr}function Af(i){return(i&i-1)===0&&i!==0}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pf(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),d=r((e+n)/2),l=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*l,c*u,c*f,o*d);break;case"YZY":i.set(c*f,o*l,c*u,o*d);break;case"ZXZ":i.set(c*u,c*f,o*l,o*d);break;case"XZX":i.set(o*l,c*v,c*m,o*d);break;case"YXY":i.set(c*m,o*l,c*v,o*d);break;case"ZYZ":i.set(c*v,c*m,o*l,o*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Yr={DEG2RAD:Lr,RAD2DEG:Nr,generateUUID:Ri,clamp:Rn,euclideanModulo:tl,mapLinear:mf,inverseLerp:gf,lerp:Dr,damp:vf,pingpong:_f,smoothstep:yf,smootherstep:xf,randInt:Sf,randFloat:bf,randFloatSpread:Mf,seededRandom:Ef,degToRad:Tf,radToDeg:Cf,isPowerOfTwo:Af,ceilPowerOfTwo:wf,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Pf,normalize:Nt,denormalize:ii};class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,n,s,r,a,o,c,d){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,d)}set(e,t,n,s,r,a,o,c,d){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],l=n[4],u=n[7],f=n[2],m=n[5],v=n[8],_=s[0],g=s[3],h=s[6],y=s[1],T=s[4],b=s[7],D=s[2],w=s[5],p=s[8];return r[0]=a*_+o*y+c*D,r[3]=a*g+o*T+c*w,r[6]=a*h+o*b+c*p,r[1]=d*_+l*y+u*D,r[4]=d*g+l*T+u*w,r[7]=d*h+l*b+u*p,r[2]=f*_+m*y+v*D,r[5]=f*g+m*T+v*w,r[8]=f*h+m*b+v*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],l=e[8];return t*a*l-t*o*d-n*r*l+n*o*c+s*r*d-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],l=e[8],u=l*a-o*d,f=o*c-l*r,m=d*r-a*c,v=t*u+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=u*_,e[1]=(s*d-l*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(l*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*c-d*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),d=Math.sin(r);return this.set(n*c,n*d,-n*(c*a+d*o)+a+e,-s*d,s*c,-s*(-d*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(io.makeScale(e,t)),this}rotate(e){return this.premultiply(io.makeRotation(-e)),this}translate(e,t){return this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const io=new gt;function au(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){const i=Ba("canvas");return i.style.display="block",i}const Ml={};function Ar(i){i in Ml||(Ml[i]=!0,console.warn(i))}function Df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function If(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Uf(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pt={enabled:!0,workingColorSpace:or,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Bt&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Bt&&(i.r=Zs(i.r),i.g=Zs(i.g),i.b=Zs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?Ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const El=[.64,.33,.3,.6,.15,.06],Tl=[.2126,.7152,.0722],Cl=[.3127,.329],Al=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pt.define({[or]:{primaries:El,whitePoint:Cl,transfer:Ka,toXYZ:Al,fromXYZ:wl,luminanceCoefficients:Tl,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:El,whitePoint:Cl,transfer:Bt,toXYZ:Al,fromXYZ:wl,luminanceCoefficients:Tl,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}});let Cs;class kf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cs===void 0&&(Cs=Ba("canvas")),Cs.width=e.width,Cs.height=e.height;const n=Cs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ba("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nf=0;class ou{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Of=0;class Pn extends cr{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,n=ms,s=ms,r=hi,a=gs,o=si,c=Li,d=Pn.DEFAULT_ANISOTROPY,l=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ri(),this.name="",this.source=new ou(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qo:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qo:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Xd;Pn.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,n=0,s=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,d=c[0],l=c[4],u=c[8],f=c[1],m=c[5],v=c[9],_=c[2],g=c[6],h=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+g)<.1&&Math.abs(d+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(d+1)/2,b=(m+1)/2,D=(h+1)/2,w=(l+f)/4,p=(u+_)/4,I=(v+g)/4;return T>b&&T>D?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=p/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=I/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=p/r,s=I/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-v)*(g-v)+(u-_)*(u-_)+(f-l)*(f-l));return Math.abs(y)<.001&&(y=1),this.x=(g-v)/y,this.y=(u-_)/y,this.z=(f-l)/y,this.w=Math.acos((d+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ff extends cr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ou(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends Ff{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cu extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bf extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],d=n[s+1],l=n[s+2],u=n[s+3];const f=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=d,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(u!==_||c!==f||d!==m||l!==v){let g=1-o;const h=c*f+d*m+l*v+u*_,y=h>=0?1:-1,T=1-h*h;if(T>Number.EPSILON){const D=Math.sqrt(T),w=Math.atan2(D,h*y);g=Math.sin(g*w)/D,o=Math.sin(o*w)/D}const b=o*y;if(c=c*g+f*b,d=d*g+m*b,l=l*g+v*b,u=u*g+_*b,g===1-o){const D=1/Math.sqrt(c*c+d*d+l*l+u*u);c*=D,d*=D,l*=D,u*=D}}e[t]=c,e[t+1]=d,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],d=n[s+2],l=n[s+3],u=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+l*u+c*m-d*f,e[t+1]=c*v+l*f+d*u-o*m,e[t+2]=d*v+l*m+o*f-c*u,e[t+3]=l*v-o*u-c*f-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,d=o(n/2),l=o(s/2),u=o(r/2),f=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=f*l*u+d*m*v,this._y=d*m*u-f*l*v,this._z=d*l*v+f*m*u,this._w=d*l*u-f*m*v;break;case"YXZ":this._x=f*l*u+d*m*v,this._y=d*m*u-f*l*v,this._z=d*l*v-f*m*u,this._w=d*l*u+f*m*v;break;case"ZXY":this._x=f*l*u-d*m*v,this._y=d*m*u+f*l*v,this._z=d*l*v+f*m*u,this._w=d*l*u-f*m*v;break;case"ZYX":this._x=f*l*u-d*m*v,this._y=d*m*u+f*l*v,this._z=d*l*v-f*m*u,this._w=d*l*u+f*m*v;break;case"YZX":this._x=f*l*u+d*m*v,this._y=d*m*u+f*l*v,this._z=d*l*v-f*m*u,this._w=d*l*u-f*m*v;break;case"XZY":this._x=f*l*u-d*m*v,this._y=d*m*u-f*l*v,this._z=d*l*v+f*m*u,this._w=d*l*u+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],d=t[2],l=t[6],u=t[10],f=n+o+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(l-c)*m,this._y=(r-d)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(l-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+d)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-d)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+l)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+d)/m,this._y=(c+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,d=t._z,l=t._w;return this._x=n*l+a*o+s*d-r*c,this._y=s*l+a*c+r*o-n*d,this._z=r*l+a*d+n*c-s*o,this._w=a*l-n*o-s*c-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const d=Math.sqrt(c),l=Math.atan2(d,o),u=Math.sin((1-t)*l)/d,f=Math.sin(t*l)/d;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,d=2*(a*s-o*n),l=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*d+a*u-o*l,this.y=n+c*l+o*d-r*u,this.z=s+c*u+r*l-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ro.copy(this).projectOnVector(e),this.sub(ro)}reflect(e){return this.sub(ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ro=new N,Rl=new zr;class Hr{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),Zr.subVectors(this.max,mr),As.subVectors(e.a,mr),ws.subVectors(e.b,mr),Rs.subVectors(e.c,mr),Ni.subVectors(ws,As),Oi.subVectors(Rs,ws),ts.subVectors(As,Rs);let t=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-ts.z,ts.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,ts.z,0,-ts.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-ts.y,ts.x,0];return!ao(t,As,ws,Rs,Zr)||(t=[1,0,0,0,1,0,0,0,1],!ao(t,As,ws,Rs,Zr))?!1:(Jr.crossVectors(Ni,Oi),t=[Jr.x,Jr.y,Jr.z],ao(t,As,ws,Rs,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const vi=[new N,new N,new N,new N,new N,new N,new N,new N],Jn=new N,Kr=new Hr,As=new N,ws=new N,Rs=new N,Ni=new N,Oi=new N,ts=new N,mr=new N,Zr=new N,Jr=new N,ns=new N;function ao(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);const o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=e.dot(ns),d=t.dot(ns),l=n.dot(ns);if(Math.max(-Math.max(c,d,l),Math.min(c,d,l))>o)return!1}return!0}const zf=new Hr,gr=new N,oo=new N;class Gr{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);const t=gr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(oo)),this.expandByPoint(gr.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new N,co=new N,Qr=new N,Fi=new N,lo=new N,ea=new N,uo=new N;class nl{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){co.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(co);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),o=Fi.dot(this.direction),c=-Fi.dot(Qr),d=Fi.lengthSq(),l=Math.abs(1-a*a);let u,f,m,v;if(l>0)if(u=a*c-o,f=a*o-c,v=r*l,u>=0)if(f>=-v)if(f<=v){const _=1/l;u*=_,f*=_,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+d}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+d;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+d;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+d):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+d):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+d);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(co).addScaledVector(Qr,f),m}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const d=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return d>=0?(n=(e.min.x-f.x)*d,s=(e.max.x-f.x)*d):(n=(e.max.x-f.x)*d,s=(e.min.x-f.x)*d),l>=0?(r=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){lo.subVectors(t,e),ea.subVectors(n,e),uo.crossVectors(lo,ea);let a=this.direction.dot(uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,e);const c=o*this.direction.dot(ea.crossVectors(Fi,ea));if(c<0)return null;const d=o*this.direction.dot(lo.cross(Fi));if(d<0||c+d>a)return null;const l=-o*Fi.dot(uo);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,t,n,s,r,a,o,c,d,l,u,f,m,v,_,g){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,d,l,u,f,m,v,_,g)}set(e,t,n,s,r,a,o,c,d,l,u,f,m,v,_,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=d,h[6]=l,h[10]=u,h[14]=f,h[3]=m,h[7]=v,h[11]=_,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),d=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*l,m=a*u,v=o*l,_=o*u;t[0]=c*l,t[4]=-c*u,t[8]=d,t[1]=m+v*d,t[5]=f-_*d,t[9]=-o*c,t[2]=_-f*d,t[6]=v+m*d,t[10]=a*c}else if(e.order==="YXZ"){const f=c*l,m=c*u,v=d*l,_=d*u;t[0]=f+_*o,t[4]=v*o-m,t[8]=a*d,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=m*o-v,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*l,m=c*u,v=d*l,_=d*u;t[0]=f-_*o,t[4]=-a*u,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*l,t[9]=_-f*o,t[2]=-a*d,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*l,m=a*u,v=o*l,_=o*u;t[0]=c*l,t[4]=v*d-m,t[8]=f*d+_,t[1]=c*u,t[5]=_*d+f,t[9]=m*d-v,t[2]=-d,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,m=a*d,v=o*c,_=o*d;t[0]=c*l,t[4]=_-f*u,t[8]=v*u+m,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-d*l,t[6]=m*u+v,t[10]=f-_*u}else if(e.order==="XZY"){const f=a*c,m=a*d,v=o*c,_=o*d;t[0]=c*l,t[4]=-u,t[8]=d*l,t[1]=f*u+_,t[5]=a*l,t[9]=m*u-v,t[2]=v*u-m,t[6]=o*l,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hf,e,Gf)}lookAt(e,t,n){const s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Bi.crossVectors(n,zn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Bi.crossVectors(n,zn)),Bi.normalize(),ta.crossVectors(zn,Bi),s[0]=Bi.x,s[4]=ta.x,s[8]=zn.x,s[1]=Bi.y,s[5]=ta.y,s[9]=zn.y,s[2]=Bi.z,s[6]=ta.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],l=n[1],u=n[5],f=n[9],m=n[13],v=n[2],_=n[6],g=n[10],h=n[14],y=n[3],T=n[7],b=n[11],D=n[15],w=s[0],p=s[4],I=s[8],E=s[12],S=s[1],L=s[5],$=s[9],B=s[13],J=s[2],ne=s[6],te=s[10],ce=s[14],ee=s[3],_e=s[7],we=s[11],De=s[15];return r[0]=a*w+o*S+c*J+d*ee,r[4]=a*p+o*L+c*ne+d*_e,r[8]=a*I+o*$+c*te+d*we,r[12]=a*E+o*B+c*ce+d*De,r[1]=l*w+u*S+f*J+m*ee,r[5]=l*p+u*L+f*ne+m*_e,r[9]=l*I+u*$+f*te+m*we,r[13]=l*E+u*B+f*ce+m*De,r[2]=v*w+_*S+g*J+h*ee,r[6]=v*p+_*L+g*ne+h*_e,r[10]=v*I+_*$+g*te+h*we,r[14]=v*E+_*B+g*ce+h*De,r[3]=y*w+T*S+b*J+D*ee,r[7]=y*p+T*L+b*ne+D*_e,r[11]=y*I+T*$+b*te+D*we,r[15]=y*E+T*B+b*ce+D*De,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],d=e[13],l=e[2],u=e[6],f=e[10],m=e[14],v=e[3],_=e[7],g=e[11],h=e[15];return v*(+r*c*u-s*d*u-r*o*f+n*d*f+s*o*m-n*c*m)+_*(+t*c*m-t*d*f+r*a*f-s*a*m+s*d*l-r*c*l)+g*(+t*d*u-t*o*m-r*a*u+n*a*m+r*o*l-n*d*l)+h*(-s*o*l-t*c*u+t*o*f+s*a*u-n*a*f+n*c*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],l=e[8],u=e[9],f=e[10],m=e[11],v=e[12],_=e[13],g=e[14],h=e[15],y=u*g*d-_*f*d+_*c*m-o*g*m-u*c*h+o*f*h,T=v*f*d-l*g*d-v*c*m+a*g*m+l*c*h-a*f*h,b=l*_*d-v*u*d+v*o*m-a*_*m-l*o*h+a*u*h,D=v*u*c-l*_*c-v*o*f+a*_*f+l*o*g-a*u*g,w=t*y+n*T+s*b+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const p=1/w;return e[0]=y*p,e[1]=(_*f*r-u*g*r-_*s*m+n*g*m+u*s*h-n*f*h)*p,e[2]=(o*g*r-_*c*r+_*s*d-n*g*d-o*s*h+n*c*h)*p,e[3]=(u*c*r-o*f*r-u*s*d+n*f*d+o*s*m-n*c*m)*p,e[4]=T*p,e[5]=(l*g*r-v*f*r+v*s*m-t*g*m-l*s*h+t*f*h)*p,e[6]=(v*c*r-a*g*r-v*s*d+t*g*d+a*s*h-t*c*h)*p,e[7]=(a*f*r-l*c*r+l*s*d-t*f*d-a*s*m+t*c*m)*p,e[8]=b*p,e[9]=(v*u*r-l*_*r-v*n*m+t*_*m+l*n*h-t*u*h)*p,e[10]=(a*_*r-v*o*r+v*n*d-t*_*d-a*n*h+t*o*h)*p,e[11]=(l*o*r-a*u*r-l*n*d+t*u*d+a*n*m-t*o*m)*p,e[12]=D*p,e[13]=(l*_*s-v*u*s+v*n*f-t*_*f-l*n*g+t*u*g)*p,e[14]=(v*o*s-a*_*s-v*n*c+t*_*c+a*n*g-t*o*g)*p,e[15]=(a*u*s-l*o*s+l*n*c-t*u*c-a*n*f+t*o*f)*p,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,d=r*a,l=r*o;return this.set(d*a+n,d*o-s*c,d*c+s*o,0,d*o+s*c,l*o+n,l*c-s*a,0,d*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,d=r+r,l=a+a,u=o+o,f=r*d,m=r*l,v=r*u,_=a*l,g=a*u,h=o*u,y=c*d,T=c*l,b=c*u,D=n.x,w=n.y,p=n.z;return s[0]=(1-(_+h))*D,s[1]=(m+b)*D,s[2]=(v-T)*D,s[3]=0,s[4]=(m-b)*w,s[5]=(1-(f+h))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(v+T)*p,s[9]=(g-y)*p,s[10]=(1-(f+_))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ps.set(s[0],s[1],s[2]).length();const a=Ps.set(s[4],s[5],s[6]).length(),o=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);const d=1/r,l=1/a,u=1/o;return Qn.elements[0]*=d,Qn.elements[1]*=d,Qn.elements[2]*=d,Qn.elements[4]*=l,Qn.elements[5]*=l,Qn.elements[6]*=l,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=wi){const c=this.elements,d=2*r/(t-e),l=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let m,v;if(o===wi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fa)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wi){const c=this.elements,d=1/(t-e),l=1/(n-s),u=1/(a-r),f=(t+e)*d,m=(n+s)*l;let v,_;if(o===wi)v=(a+r)*u,_=-2*u;else if(o===Fa)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ps=new N,Qn=new Vt,Hf=new N(0,0,0),Gf=new N(1,1,1),Bi=new N,ta=new N,zn=new N,Pl=new Vt,Ll=new zr;class fi{constructor(e=0,t=0,n=0,s=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],d=s[5],l=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,d),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class lu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vf=0;const Dl=new N,Ls=new zr,yi=new Vt,na=new N,vr=new N,Wf=new N,$f=new zr,Il=new N(1,0,0),Ul=new N(0,1,0),kl=new N(0,0,1),Nl={type:"added"},qf={type:"removed"},Ds={type:"childadded",child:null},ho={type:"childremoved",child:null};class rn extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new N,t=new fi,n=new zr,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new gt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(vr,na,this.up):yi.lookAt(na,vr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(yi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nl),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qf),ho.child=e,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nl),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,$f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let d=0,l=c.length;d<l;d++){const u=c[d];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),d=a(e.textures),l=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const c=[];for(const d in o){const l=o[d];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}rn.DEFAULT_UP=new N(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new N,xi=new N,fo=new N,Si=new N,Is=new N,Us=new N,Ol=new N,po=new N,mo=new N,go=new N,vo=new zt,_o=new zt,yo=new zt;class Kn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),xi.subVectors(n,t),fo.subVectors(e,t);const a=ei.dot(ei),o=ei.dot(xi),c=ei.dot(fo),d=xi.dot(xi),l=xi.dot(fo),u=a*d-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(d*c-o*l)*f,v=(a*l-o*c)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(a,Si.y),c.addScaledVector(o,Si.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return vo.setScalar(0),_o.setScalar(0),yo.setScalar(0),vo.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,n),yo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(_o,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),xi.subVectors(e,t),ei.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),ei.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Kn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Is.subVectors(s,n),Us.subVectors(r,n),po.subVectors(e,n);const c=Is.dot(po),d=Us.dot(po);if(c<=0&&d<=0)return t.copy(n);mo.subVectors(e,s);const l=Is.dot(mo),u=Us.dot(mo);if(l>=0&&u<=l)return t.copy(s);const f=c*u-l*d;if(f<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(n).addScaledVector(Is,a);go.subVectors(e,r);const m=Is.dot(go),v=Us.dot(go);if(v>=0&&m<=v)return t.copy(r);const _=m*d-c*v;if(_<=0&&d>=0&&v<=0)return o=d/(d-v),t.copy(n).addScaledVector(Us,o);const g=l*v-m*u;if(g<=0&&u-l>=0&&m-v>=0)return Ol.subVectors(r,s),o=(u-l)/(u-l+(m-v)),t.copy(s).addScaledVector(Ol,o);const h=1/(g+_+f);return a=_*h,o=f*h,t.copy(n).addScaledVector(Is,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function xo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class St{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=tl(e,1),t=Rn(t,0,1),n=Rn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xo(a,r,e+1/3),this.g=xo(a,r,e),this.b=xo(a,r,e-1/3)}return Pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){const n=du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return Pt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Rn(_n.r*255,0,255))*65536+Math.round(Rn(_n.g*255,0,255))*256+Math.round(Rn(_n.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(_n.copy(this),t);const n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,d;const l=(o+a)/2;if(o===a)c=0,d=0;else{const u=a-o;switch(d=l<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=d,e.l=l,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Yn){Pt.fromWorkingColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,s=_n.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(ia);const n=Dr(zi.h,ia.h,t),s=Dr(zi.s,ia.s,t),r=Dr(zi.l,ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new St;St.NAMES=du;let Xf=0;class Ki extends cr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ri(),this.name="",this.blending=Ys,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Vo,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ti extends Ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new N,sa=new ht;class On{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ac&&(e.usage=this.usage),e}}class uu extends On{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hu extends On{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Wt extends On{constructor(e,t,n){super(new Float32Array(e),t,n)}}let jf=0;const jn=new Vt,So=new rn,ks=new N,Hn=new Hr,_r=new Hr,un=new N;class hn extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(au(e)?hu:uu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Hn.min,_r.min),Hn.expandByPoint(un),un.addVectors(Hn.max,_r.max),Hn.expandByPoint(un)):(Hn.expandByPoint(_r.min),Hn.expandByPoint(_r.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let d=0,l=o.count;d<l;d++)un.fromBufferAttribute(o,d),c&&(ks.fromBufferAttribute(e,d),un.add(ks)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new N,c[I]=new N;const d=new N,l=new N,u=new N,f=new ht,m=new ht,v=new ht,_=new N,g=new N;function h(I,E,S){d.fromBufferAttribute(n,I),l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,S),l.sub(d),u.sub(d),m.sub(f),v.sub(f);const L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(_.copy(l).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(L),g.copy(u).multiplyScalar(m.x).addScaledVector(l,-v.x).multiplyScalar(L),o[I].add(_),o[E].add(_),o[S].add(_),c[I].add(g),c[E].add(g),c[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,E=y.length;I<E;++I){const S=y[I],L=S.start,$=S.count;for(let B=L,J=L+$;B<J;B+=3)h(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const T=new N,b=new N,D=new N,w=new N;function p(I){D.fromBufferAttribute(s,I),w.copy(D);const E=o[I];T.copy(E),T.sub(D.multiplyScalar(D.dot(E))).normalize(),b.crossVectors(w,E);const L=b.dot(c[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,L)}for(let I=0,E=y.length;I<E;++I){const S=y[I],L=S.start,$=S.count;for(let B=L,J=L+$;B<J;B+=3)p(e.getX(B+0)),p(e.getX(B+1)),p(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new On(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,a=new N,o=new N,c=new N,d=new N,l=new N,u=new N;if(e)for(let f=0,m=e.count;f<m;f+=3){const v=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),d.fromBufferAttribute(n,g),o.add(l),c.add(l),d.add(l),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,d.x,d.y,d.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){const d=o.array,l=o.itemSize,u=o.normalized,f=new d.constructor(c.length*l);let m=0,v=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*l;for(let h=0;h<l;h++)f[v++]=d[m++]}return new On(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],d=e(c,n);t.setAttribute(o,d)}const r=this.morphAttributes;for(const o in r){const c=[],d=r[o];for(let l=0,u=d.length;l<u;l++){const f=d[l],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const d=n[c];e.data.attributes[c]=d.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],l=[];for(let u=0,f=d.length;u<f;u++){const m=d[u];l.push(m.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const d in s){const l=s[d];this.setAttribute(d,l.clone(t))}const r=e.morphAttributes;for(const d in r){const l=[],u=r[d];for(let f=0,m=u.length;f<m;f++)l.push(u[f].clone(t));this.morphAttributes[d]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,l=a.length;d<l;d++){const u=a[d];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fl=new Vt,is=new nl,ra=new Gr,Bl=new N,aa=new N,oa=new N,ca=new N,bo=new N,la=new N,zl=new N,da=new N;class kt extends rn{constructor(e=new hn,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let c=0,d=r.length;c<d;c++){const l=o[c],u=r[c];l!==0&&(bo.fromBufferAttribute(u,e),a?la.addScaledVector(bo,l):la.addScaledVector(bo.sub(t),l))}t.add(la)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(ra.containsPoint(is.origin)===!1&&(is.intersectSphere(ra,Bl)===null||is.origin.distanceToSquared(Bl)>(e.far-e.near)**2))&&(Fl.copy(r).invert(),is.copy(e.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,d=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const g=f[v],h=a[g.materialIndex],y=Math.max(g.start,m.start),T=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let b=y,D=T;b<D;b+=3){const w=o.getX(b),p=o.getX(b+1),I=o.getX(b+2);s=ua(this,h,e,n,d,l,u,w,p,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=v,h=_;g<h;g+=3){const y=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);s=ua(this,a,e,n,d,l,u,y,T,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const g=f[v],h=a[g.materialIndex],y=Math.max(g.start,m.start),T=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let b=y,D=T;b<D;b+=3){const w=b,p=b+1,I=b+2;s=ua(this,h,e,n,d,l,u,w,p,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=v,h=_;g<h;g+=3){const y=g,T=g+1,b=g+2;s=ua(this,a,e,n,d,l,u,y,T,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Yf(i,e,t,n,s,r,a,o){let c;if(e.side===Nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ji,o),c===null)return null;da.copy(o),da.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(da);return d<t.near||d>t.far?null:{distance:d,point:da.clone(),object:i}}function ua(i,e,t,n,s,r,a,o,c,d){i.getVertexPosition(o,aa),i.getVertexPosition(c,oa),i.getVertexPosition(d,ca);const l=Yf(i,e,t,n,aa,oa,ca,zl);if(l){const u=new N;Kn.getBarycoord(zl,aa,oa,ca,u),s&&(l.uv=Kn.getInterpolatedAttribute(s,o,c,d,u,new ht)),r&&(l.uv1=Kn.getInterpolatedAttribute(r,o,c,d,u,new ht)),a&&(l.normal=Kn.getInterpolatedAttribute(a,o,c,d,u,new N),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:c,c:d,normal:new N,materialIndex:0};Kn.getNormal(aa,oa,ca,f.normal),l.face=f,l.barycoord=u}return l}class ti extends hn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],d=[],l=[],u=[];let f=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(u,2));function v(_,g,h,y,T,b,D,w,p,I,E){const S=b/p,L=D/I,$=b/2,B=D/2,J=w/2,ne=p+1,te=I+1;let ce=0,ee=0;const _e=new N;for(let we=0;we<te;we++){const De=we*L-B;for(let Ee=0;Ee<ne;Ee++){const nt=Ee*S-$;_e[_]=nt*y,_e[g]=De*T,_e[h]=J,d.push(_e.x,_e.y,_e.z),_e[_]=0,_e[g]=0,_e[h]=w>0?1:-1,l.push(_e.x,_e.y,_e.z),u.push(Ee/p),u.push(1-we/I),ce+=1}}for(let we=0;we<I;we++)for(let De=0;De<p;De++){const Ee=f+De+ne*we,nt=f+De+ne*(we+1),Y=f+(De+1)+ne*(we+1),le=f+(De+1)+ne*we;c.push(Ee,nt,le),c.push(nt,Y,le),ee+=6}o.addGroup(m,ee,E),m+=ee,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function rr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wn(i){const e={};for(let t=0;t<i.length;t++){const n=rr(i[t]);for(const s in n)e[s]=n[s]}return e}function Kf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const Zf={clone:rr,merge:wn};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends Ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class pu extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new N,Hl=new ht,Gl=new ht;class Vn extends pu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Hl,Gl),t.subVectors(Gl,Hl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/d,s*=a.width/c,n*=a.height/d}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ns=-90,Os=1;class ep extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(Ns,Os,e,t);s.layers=this.layers,this.add(s);const r=new Vn(Ns,Os,e,t);r.layers=this.layers,this.add(r);const a=new Vn(Ns,Os,e,t);a.layers=this.layers,this.add(a);const o=new Vn(Ns,Os,e,t);o.layers=this.layers,this.add(o);const c=new Vn(Ns,Os,e,t);c.layers=this.layers,this.add(c);const d=new Vn(Ns,Os,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const d of t)this.remove(d);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,d,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,d),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(u,f,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class mu extends Pn{constructor(e,t,n,s,r,a,o,c,d,l){e=e!==void 0?e:[],t=t!==void 0?t:tr,super(e,t,n,s,r,a,o,c,d,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tp extends _s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:$i});r.uniforms.tEquirect.value=t;const a=new kt(s,r),o=t.minFilter;return t.minFilter===gs&&(t.minFilter=hi),new ep(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Mo=new N,np=new N,ip=new gt;class ds{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Mo.subVectors(n,t).cross(np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ip.getNormalMatrix(e),s=this.coplanarPoint(Mo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new Gr,ha=new N;class il{constructor(e=new ds,t=new ds,n=new ds,s=new ds,r=new ds,a=new ds){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],d=s[4],l=s[5],u=s[6],f=s[7],m=s[8],v=s[9],_=s[10],g=s[11],h=s[12],y=s[13],T=s[14],b=s[15];if(n[0].setComponents(c-r,f-d,g-m,b-h).normalize(),n[1].setComponents(c+r,f+d,g+m,b+h).normalize(),n[2].setComponents(c+a,f+l,g+v,b+y).normalize(),n[3].setComponents(c-a,f-l,g-v,b-y).normalize(),n[4].setComponents(c-o,f-u,g-_,b-T).normalize(),t===wi)n[5].setComponents(c+o,f+u,g+_,b+T).normalize();else if(t===Fa)n[5].setComponents(o,u,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ha.x=s.normal.x>0?e.max.x:e.min.x,ha.y=s.normal.y>0?e.max.y:e.min.y,ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sp(i){const e=new WeakMap;function t(o,c){const d=o.array,l=o.usage,u=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,l),o.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,d){const l=c.array,u=c.updateRanges;if(i.bindBuffer(d,o),u.length===0)i.bufferSubData(d,0,l);else{u.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<u.length;m++){const v=u[f],_=u[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,v=u.length;m<v;m++){const _=u[m];i.bufferSubData(d,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:s,remove:r,update:a}}class Za extends hn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),d=o+1,l=c+1,u=e/o,f=t/c,m=[],v=[],_=[],g=[];for(let h=0;h<l;h++){const y=h*f-a;for(let T=0;T<d;T++){const b=T*u-r;v.push(b,-y,0),_.push(0,0,1),g.push(T/o),g.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){const T=y+d*h,b=y+d*(h+1),D=y+1+d*(h+1),w=y+1+d*h;m.push(T,b,w),m.push(b,D,w)}this.setIndex(m),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.width,e.height,e.widthSegments,e.heightSegments)}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Zp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,im=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Vm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,h0=`#define DISTANCE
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
}`,f0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,b0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,E0=`#define NORMAL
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
}`,T0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,C0=`#define PHONG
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
}`,A0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,w0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,P0=`#define TOON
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
}`,L0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,D0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,k0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,N0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:cp,alphatest_fragment:lp,alphatest_pars_fragment:dp,aomap_fragment:up,aomap_pars_fragment:hp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:vp,iridescence_fragment:_p,bumpmap_pars_fragment:yp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Mp,color_fragment:Ep,color_pars_fragment:Tp,color_pars_vertex:Cp,color_vertex:Ap,common:wp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Up,colorspace_fragment:kp,colorspace_pars_fragment:Np,envmap_fragment:Op,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Zp,envmap_vertex:Hp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:$p,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Xp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Kp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:dm,map_fragment:um,map_pars_fragment:hm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:vm,morphcolor_vertex:_m,morphnormal_vertex:ym,morphtarget_pars_vertex:xm,morphtarget_vertex:Sm,normal_fragment_begin:bm,normal_fragment_maps:Mm,normal_pars_fragment:Em,normal_pars_vertex:Tm,normal_vertex:Cm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Lm,opaque_fragment:Dm,packing:Im,premultiplied_alpha_fragment:Um,project_vertex:km,dithering_fragment:Nm,dithering_pars_fragment:Om,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:$m,skinning_vertex:qm,skinnormal_vertex:Xm,specularmap_fragment:jm,specularmap_pars_fragment:Ym,tonemapping_fragment:Km,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:Qm,uv_pars_fragment:e0,uv_pars_vertex:t0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:c0,cube_frag:l0,depth_vert:d0,depth_frag:u0,distanceRGBA_vert:h0,distanceRGBA_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:v0,meshbasic_vert:_0,meshbasic_frag:y0,meshlambert_vert:x0,meshlambert_frag:S0,meshmatcap_vert:b0,meshmatcap_frag:M0,meshnormal_vert:E0,meshnormal_frag:T0,meshphong_vert:C0,meshphong_frag:A0,meshphysical_vert:w0,meshphysical_frag:R0,meshtoon_vert:P0,meshtoon_frag:L0,points_vert:D0,points_frag:I0,shadow_vert:U0,shadow_frag:k0,sprite_vert:N0,sprite_frag:O0},Pe={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},ui={basic:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new St(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:wn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:wn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new St(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:wn([Pe.points,Pe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:wn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:wn([Pe.common,Pe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:wn([Pe.sprite,Pe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:wn([Pe.common,Pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:wn([Pe.lights,Pe.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};ui.physical={uniforms:wn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const fa={r:0,b:0,g:0},rs=new fi,F0=new Vt;function B0(i,e,t,n,s,r,a){const o=new St(0);let c=r===!0?0:1,d,l,u=null,f=0,m=null;function v(y){let T=y.isScene===!0?y.background:null;return T&&T.isTexture&&(T=(y.backgroundBlurriness>0?t:e).get(T)),T}function _(y){let T=!1;const b=v(y);b===null?h(o,c):b&&b.isColor&&(h(b,1),T=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,T){const b=v(T);b&&(b.isCubeTexture||b.mapping===Ya)?(l===void 0&&(l=new kt(new ti(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:rr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(D,w,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),rs.copy(T.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),l.material.uniforms.envMap.value=b,l.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(rs)),l.material.toneMapped=Pt.getTransfer(b.colorSpace)!==Bt,(u!==b||f!==b.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(d===void 0&&(d=new kt(new Za(2,2),new Yi({name:"BackgroundMaterial",uniforms:rr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=b,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=Pt.getTransfer(b.colorSpace)!==Bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),d.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,u=b,f=b.version,m=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function h(y,T){y.getRGB(fa,fu(i)),n.buffers.color.setClear(fa.r,fa.g,fa.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),c=T,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(o,c)},render:_,addToRenderList:g}}function z0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,L,$,B,J){let ne=!1;const te=u(B,$,L);r!==te&&(r=te,d(r.object)),ne=m(S,B,$,J),ne&&v(S,B,$,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,b(S,L,$,B),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return i.createVertexArray()}function d(S){return i.bindVertexArray(S)}function l(S){return i.deleteVertexArray(S)}function u(S,L,$){const B=$.wireframe===!0;let J=n[S.id];J===void 0&&(J={},n[S.id]=J);let ne=J[L.id];ne===void 0&&(ne={},J[L.id]=ne);let te=ne[B];return te===void 0&&(te=f(c()),ne[B]=te),te}function f(S){const L=[],$=[],B=[];for(let J=0;J<t;J++)L[J]=0,$[J]=0,B[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:$,attributeDivisors:B,object:S,attributes:{},index:null}}function m(S,L,$,B){const J=r.attributes,ne=L.attributes;let te=0;const ce=$.getAttributes();for(const ee in ce)if(ce[ee].location>=0){const we=J[ee];let De=ne[ee];if(De===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(De=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(De=S.instanceColor)),we===void 0||we.attribute!==De||De&&we.data!==De.data)return!0;te++}return r.attributesNum!==te||r.index!==B}function v(S,L,$,B){const J={},ne=L.attributes;let te=0;const ce=$.getAttributes();for(const ee in ce)if(ce[ee].location>=0){let we=ne[ee];we===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(we=S.instanceColor));const De={};De.attribute=we,we&&we.data&&(De.data=we.data),J[ee]=De,te++}r.attributes=J,r.attributesNum=te,r.index=B}function _(){const S=r.newAttributes;for(let L=0,$=S.length;L<$;L++)S[L]=0}function g(S){h(S,0)}function h(S,L){const $=r.newAttributes,B=r.enabledAttributes,J=r.attributeDivisors;$[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),J[S]!==L&&(i.vertexAttribDivisor(S,L),J[S]=L)}function y(){const S=r.newAttributes,L=r.enabledAttributes;for(let $=0,B=L.length;$<B;$++)L[$]!==S[$]&&(i.disableVertexAttribArray($),L[$]=0)}function T(S,L,$,B,J,ne,te){te===!0?i.vertexAttribIPointer(S,L,$,J,ne):i.vertexAttribPointer(S,L,$,B,J,ne)}function b(S,L,$,B){_();const J=B.attributes,ne=$.getAttributes(),te=L.defaultAttributeValues;for(const ce in ne){const ee=ne[ce];if(ee.location>=0){let _e=J[ce];if(_e===void 0&&(ce==="instanceMatrix"&&S.instanceMatrix&&(_e=S.instanceMatrix),ce==="instanceColor"&&S.instanceColor&&(_e=S.instanceColor)),_e!==void 0){const we=_e.normalized,De=_e.itemSize,Ee=e.get(_e);if(Ee===void 0)continue;const nt=Ee.buffer,Y=Ee.type,le=Ee.bytesPerElement,Ve=Y===i.INT||Y===i.UNSIGNED_INT||_e.gpuType===Yc;if(_e.isInterleavedBufferAttribute){const Ce=_e.data,We=Ce.stride,Xe=_e.offset;if(Ce.isInstancedInterleavedBuffer){for(let et=0;et<ee.locationSize;et++)h(ee.location+et,Ce.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let et=0;et<ee.locationSize;et++)g(ee.location+et);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let et=0;et<ee.locationSize;et++)T(ee.location+et,De/ee.locationSize,Y,we,We*le,(Xe+De/ee.locationSize*et)*le,Ve)}else{if(_e.isInstancedBufferAttribute){for(let Ce=0;Ce<ee.locationSize;Ce++)h(ee.location+Ce,_e.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ce=0;Ce<ee.locationSize;Ce++)g(ee.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Ce=0;Ce<ee.locationSize;Ce++)T(ee.location+Ce,De/ee.locationSize,Y,we,De*le,De/ee.locationSize*Ce*le,Ve)}}else if(te!==void 0){const we=te[ce];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(ee.location,we);break;case 3:i.vertexAttrib3fv(ee.location,we);break;case 4:i.vertexAttrib4fv(ee.location,we);break;default:i.vertexAttrib1fv(ee.location,we)}}}}y()}function D(){I();for(const S in n){const L=n[S];for(const $ in L){const B=L[$];for(const J in B)l(B[J].object),delete B[J];delete L[$]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const $ in L){const B=L[$];for(const J in B)l(B[J].object),delete B[J];delete L[$]}delete n[S.id]}function p(S){for(const L in n){const $=n[L];if($[S.id]===void 0)continue;const B=$[S.id];for(const J in B)l(B[J].object),delete B[J];delete $[S.id]}}function I(){E(),a=!0,r!==s&&(r=s,d(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function H0(i,e,t){let n;function s(d){n=d}function r(d,l){i.drawArrays(n,d,l),t.update(l,n,1)}function a(d,l,u){u!==0&&(i.drawArraysInstanced(n,d,l,u),t.update(l,n,u))}function o(d,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,l,0,u);let m=0;for(let v=0;v<u;v++)m+=l[v];t.update(m,n,1)}function c(d,l,u,f){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<d.length;v++)a(d[v],l[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(n,d,0,l,0,f,0,u);let v=0;for(let _=0;_<u;_++)v+=l[_]*f[_];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function G0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==si&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const I=p===Br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Li&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&p!==Ai&&!I)}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const l=c(d);l!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",l,"instead."),d=l);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:D,maxSamples:w}}function V0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ds,o=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,m){const v=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,h=i.get(u);if(!s||v===null||v.length===0||r&&!g)r?l(null):d();else{const y=r?0:n,T=y*4;let b=h.clippingState||null;c.value=b,b=l(v,f,T,m);for(let D=0;D!==T;++D)b[D]=t[D];h.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,f,m,v){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,v!==!0||g===null){const h=m+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<h)&&(g=new Float32Array(h));for(let T=0,b=m;T!==_;++T,b+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function W0(i){let e=new WeakMap;function t(a,o){return o===Zo?a.mapping=tr:o===Jo&&(a.mapping=nr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Zo||o===Jo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const d=new tp(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",s),t(d.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class vu extends pu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Xs=4,Vl=[.125,.215,.35,.446,.526,.582],fs=20,Eo=new vu,Wl=new St;let To=null,Co=0,Ao=0,wo=!1;const us=(1+Math.sqrt(5))/2,Fs=1/us,$l=[new N(-us,Fs,0),new N(us,Fs,0),new N(-Fs,0,us),new N(Fs,0,us),new N(0,us,-Fs),new N(0,us,Fs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class ql{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){To=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(To,Co,Ao),this._renderer.xr.enabled=wo,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),To=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Br,format:si,colorSpace:or,depthBuffer:!1},s=Xl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$0(r)),this._blurMaterial=q0(r,e,t)}return s}_compileMaterial(e){const t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,s){const o=new Vn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(Wl),l.toneMapping=qi,l.autoClear=!1;const m=new Ti({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),v=new kt(new ti,m);let _=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,_=!0):(m.color.copy(Wl),_=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(o.up.set(0,c[h],0),o.lookAt(d[h],0,0)):y===1?(o.up.set(0,0,c[h]),o.lookAt(0,d[h],0)):(o.up.set(0,c[h],0),o.lookAt(0,0,d[h]));const T=this._cubeSize;pa(s,y*T,h>2?T:0,T,T),l.setRenderTarget(s),_&&l.render(v,o),l.render(e,o)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=f,l.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===tr||e.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;pa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Eo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$l[(s-r-1)%$l.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new kt(this._lodPlanes[s],d),f=d.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*fs-1),_=r/v,g=isFinite(r)?1+Math.floor(l*_):fs;g>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);const h=[];let y=0;for(let p=0;p<fs;++p){const I=p/_,E=Math.exp(-I*I/2);h.push(E),p===0?y+=E:p<g&&(y+=2*E)}for(let p=0;p<h.length;p++)h[p]=h[p]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:T}=this;f.dTheta.value=v,f.mipInt.value=T-n;const b=this._sizeLods[s],D=3*b*(s>T-Xs?s-T+Xs:0),w=4*(this._cubeSize-b);pa(t,D,w,3*b,2*b),c.setRenderTarget(t),c.render(u,Eo)}}function $0(i){const e=[],t=[],n=[];let s=i;const r=i-Xs+1+Vl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Xs?c=Vl[a-i+Xs-1]:a===0&&(c=0),n.push(c);const d=1/(o-2),l=-d,u=1+d,f=[l,l,u,l,u,u,l,l,u,u,l,u],m=6,v=6,_=3,g=2,h=1,y=new Float32Array(_*v*m),T=new Float32Array(g*v*m),b=new Float32Array(h*v*m);for(let w=0;w<m;w++){const p=w%3*2/3-1,I=w>2?0:-1,E=[p,I,0,p+2/3,I,0,p+2/3,I+1,0,p,I,0,p+2/3,I+1,0,p,I+1,0];y.set(E,_*v*w),T.set(f,g*v*w);const S=[w,w,w,w,w,w];b.set(S,h*v*w)}const D=new hn;D.setAttribute("position",new On(y,_)),D.setAttribute("uv",new On(T,g)),D.setAttribute("faceIndex",new On(b,h)),e.push(D),s>Xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xl(i,e,t){const n=new _s(i,e,t);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function q0(i,e,t){const n=new Float32Array(fs),s=new N(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function jl(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Yl(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function X0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,d=c===Zo||c===Jo,l=c===tr||c===nr;if(d||l){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ql(i)),u=d?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return d&&m&&m.height>0||l&&m&&s(m)?(t===null&&(t=new ql(i)),u=d?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const d=6;for(let l=0;l<d;l++)o[l]!==void 0&&c++;return c===d}function r(o){const c=o.target;c.removeEventListener("dispose",r);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function j0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const _=f.morphAttributes[v];for(let g=0,h=_.length;g<h;g++)e.remove(_[g])}f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const v in f)e.update(f[v],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const v in m){const _=m[v];for(let g=0,h=_.length;g<h;g++)e.update(_[g],i.ARRAY_BUFFER)}}function d(u){const f=[],m=u.index,v=u.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let T=0,b=y.length;T<b;T+=3){const D=y[T+0],w=y[T+1],p=y[T+2];f.push(D,w,w,p,p,D)}}else if(v!==void 0){const y=v.array;_=v.version;for(let T=0,b=y.length/3-1;T<b;T+=3){const D=T+0,w=T+1,p=T+2;f.push(D,w,w,p,p,D)}}else return;const g=new(au(f)?hu:uu)(f,1);g.version=_;const h=r.get(u);h&&e.remove(h),r.set(u,g)}function l(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&d(u)}else d(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:l}}function K0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function d(f,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,f*a,v),t.update(m,n,v))}function l(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,v);let g=0;for(let h=0;h<v;h++)g+=m[h];t.update(g,n,1)}function u(f,m,v,_){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<f.length;h++)d(f[h]/a,m[h],_[h]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,v);let h=0;for(let y=0;y<v;y++)h+=m[y]*_[y];t.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Z0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,e,t){const n=new WeakMap,s=new zt;function r(a,o,c){const d=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let b=0;v===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let D=o.attributes.position.count*b,w=1;D>e.maxTextureSize&&(w=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const p=new Float32Array(D*w*4*u),I=new cu(p,D,w,u);I.type=Ai,I.needsUpdate=!0;const E=b*4;for(let L=0;L<u;L++){const $=h[L],B=y[L],J=T[L],ne=D*w*4*L;for(let te=0;te<$.count;te++){const ce=te*E;v===!0&&(s.fromBufferAttribute($,te),p[ne+ce+0]=s.x,p[ne+ce+1]=s.y,p[ne+ce+2]=s.z,p[ne+ce+3]=0),_===!0&&(s.fromBufferAttribute(B,te),p[ne+ce+4]=s.x,p[ne+ce+5]=s.y,p[ne+ce+6]=s.z,p[ne+ce+7]=0),g===!0&&(s.fromBufferAttribute(J,te),p[ne+ce+8]=s.x,p[ne+ce+9]=s.y,p[ne+ce+10]=s.z,p[ne+ce+11]=J.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new ht(D,w)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let g=0;g<d.length;g++)v+=d[g];const _=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Q0(i,e,t,n){let s=new WeakMap;function r(c){const d=n.render.frame,l=c.geometry,u=e.get(c,l);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return u}function a(){s=new WeakMap}function o(c){const d=c.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:a}}class _u extends Pn{constructor(e,t,n,s,r,a,o,c,d,l=Ks){if(l!==Ks&&l!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Ks&&(n=vs),n===void 0&&l===sr&&(n=ir),super(null,s,r,a,o,c,l,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ri,this.minFilter=c!==void 0?c:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const yu=new Pn,Kl=new _u(1,1),xu=new cu,Su=new Bf,bu=new mu,Zl=[],Jl=[],Ql=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function lr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Zl[s];if(r===void 0&&(r=new Float32Array(s),Zl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ja(i,e){let t=Jl[e];t===void 0&&(t=new Int32Array(e),Jl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function sg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),on(t,n)}}function rg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),on(t,n)}}function ag(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Ql.set(n),i.uniformMatrix4fv(this.addr,!1,Ql),on(t,n)}}function og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function ug(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function mg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=ru,r=Kl):r=yu,t.setTexture2D(e||r,s)}function gg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Su,s)}function vg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bu,s)}function _g(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xu,s)}function yg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return dg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return _g}}function xg(i,e){i.uniform1fv(this.addr,e)}function Sg(i,e){const t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function bg(i,e){const t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Mg(i,e){const t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function Eg(i,e){const t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tg(i,e){const t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cg(i,e){const t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ag(i,e){i.uniform1iv(this.addr,e)}function wg(i,e){i.uniform2iv(this.addr,e)}function Rg(i,e){i.uniform3iv(this.addr,e)}function Pg(i,e){i.uniform4iv(this.addr,e)}function Lg(i,e){i.uniform1uiv(this.addr,e)}function Dg(i,e){i.uniform2uiv(this.addr,e)}function Ig(i,e){i.uniform3uiv(this.addr,e)}function Ug(i,e){i.uniform4uiv(this.addr,e)}function kg(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||yu,r[a])}function Ng(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Su,r[a])}function Og(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||bu,r[a])}function Fg(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xu,r[a])}function Bg(i){switch(i){case 5126:return xg;case 35664:return Sg;case 35665:return bg;case 35666:return Mg;case 35674:return Eg;case 35675:return Tg;case 35676:return Cg;case 5124:case 35670:return Ag;case 35667:case 35671:return wg;case 35668:case 35672:return Rg;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ig;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Fg}}class zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}}class Hg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bg(t.type)}}class Gg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function Vg(i,e,t){const n=i.name,s=n.length;for(Ro.lastIndex=0;;){const r=Ro.exec(n),a=Ro.lastIndex;let o=r[1];const c=r[2]==="]",d=r[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===s){nd(t,d===void 0?new zg(o,i,e):new Hg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Gg(o),nd(t,u)),t=u}}}class Pa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Vg(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function id(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Wg=37297;let $g=0;function qg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const sd=new gt;function Xg(i){Pt._getMatrix(sd,Pt.workingColorSpace,i);const e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+qg(i.getShaderSource(e),a)}else return s}function jg(i,e){const t=Xg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yg(i,e){let t;switch(e){case Zh:t="Linear";break;case Jh:t="Reinhard";break;case Qh:t="Cineon";break;case qd:t="ACESFilmic";break;case tf:t="AgX";break;case nf:t="Neutral";break;case ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ma=new N;function Kg(){Pt.getLuminanceCoefficients(ma);const i=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function Jg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wr(i){return i!==""}function ad(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(ev,nv)}const tv=new Map;function nv(i,e){let t=xt[e];if(t===void 0){const n=tv.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wc(t)}const iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(iv,sv)}function sv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function av(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case nr:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ov(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:e="ENVMAP_MODE_REFRACTION";break}return e}function cv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $d:e="ENVMAP_BLENDING_MULTIPLY";break;case Yh:e="ENVMAP_BLENDING_MIX";break;case Kh:e="ENVMAP_BLENDING_ADD";break}return e}function lv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=rv(t),d=av(t),l=ov(t),u=cv(t),f=lv(t),m=Zg(t),v=Jg(r),_=s.createProgram();let g,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(wr).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(wr).join(`
`),h.length>0&&(h+=`
`)):(g=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),h=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?xt.tonemapping_pars_fragment:"",t.toneMapping!==qi?Yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),Kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=wc(a),a=ad(a,t),a=od(a,t),o=wc(o),o=ad(o,t),o=od(o,t),a=cd(a),o=cd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const T=y+g+a,b=y+h+o,D=id(s,s.VERTEX_SHADER,T),w=id(s,s.FRAGMENT_SHADER,b);s.attachShader(_,D),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function p(L){if(i.debug.checkShaderErrors){const $=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(D).trim(),J=s.getShaderInfoLog(w).trim();let ne=!0,te=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,w);else{const ce=rd(s,D,"vertex"),ee=rd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+ce+`
`+ee)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(B===""||J==="")&&(te=!1);te&&(L.diagnostics={runnable:ne,programLog:$,vertexShader:{log:B,prefix:g},fragmentShader:{log:J,prefix:h}})}s.deleteShader(D),s.deleteShader(w),I=new Pa(s,_),E=Qg(s,_)}let I;this.getUniforms=function(){return I===void 0&&p(this),I};let E;this.getAttributes=function(){return E===void 0&&p(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Wg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$g++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=w,this}let uv=0;class hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fv(e),t.set(e,n)),n}}class fv{constructor(e){this.id=uv++,this.code=e,this.usedTimes=0}}function pv(i,e,t,n,s,r,a){const o=new lu,c=new hv,d=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return d.add(E),E===0?"uv":`uv${E}`}function g(E,S,L,$,B){const J=$.fog,ne=B.geometry,te=E.isMeshStandardMaterial?$.environment:null,ce=(E.isMeshStandardMaterial?t:e).get(E.envMap||te),ee=ce&&ce.mapping===Ya?ce.image.height:null,_e=v[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const we=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,De=we!==void 0?we.length:0;let Ee=0;ne.morphAttributes.position!==void 0&&(Ee=1),ne.morphAttributes.normal!==void 0&&(Ee=2),ne.morphAttributes.color!==void 0&&(Ee=3);let nt,Y,le,Ve;if(_e){const at=ui[_e];nt=at.vertexShader,Y=at.fragmentShader}else nt=E.vertexShader,Y=E.fragmentShader,c.update(E),le=c.getVertexShaderID(E),Ve=c.getFragmentShaderID(E);const Ce=i.getRenderTarget(),We=i.state.buffers.depth.getReversed(),Xe=B.isInstancedMesh===!0,et=B.isBatchedMesh===!0,Mt=!!E.map,pt=!!E.matcap,It=!!ce,R=!!E.aoMap,ge=!!E.lightMap,Te=!!E.bumpMap,he=!!E.normalMap,Oe=!!E.displacementMap,Tt=!!E.emissiveMap,He=!!E.metalnessMap,A=!!E.roughnessMap,x=E.anisotropy>0,z=E.clearcoat>0,K=E.dispersion>0,ie=E.iridescence>0,se=E.sheen>0,Se=E.transmission>0,de=x&&!!E.anisotropyMap,Z=z&&!!E.clearcoatMap,mt=z&&!!E.clearcoatNormalMap,oe=z&&!!E.clearcoatRoughnessMap,Le=ie&&!!E.iridescenceMap,Ye=ie&&!!E.iridescenceThicknessMap,Ke=se&&!!E.sheenColorMap,Ne=se&&!!E.sheenRoughnessMap,ft=!!E.specularMap,dt=!!E.specularColorMap,Et=!!E.specularIntensityMap,O=Se&&!!E.transmissionMap,fe=Se&&!!E.thicknessMap,q=!!E.gradientMap,re=!!E.alphaMap,be=E.alphaTest>0,Me=!!E.alphaHash,$e=!!E.extensions;let wt=qi;E.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(wt=i.toneMapping);const vt={shaderID:_e,shaderType:E.type,shaderName:E.name,vertexShader:nt,fragmentShader:Y,defines:E.defines,customVertexShaderID:le,customFragmentShaderID:Ve,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:et,batchingColor:et&&B._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&B.instanceColor!==null,instancingMorph:Xe&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:or,alphaToCoverage:!!E.alphaToCoverage,map:Mt,matcap:pt,envMap:It,envMapMode:It&&ce.mapping,envMapCubeUVHeight:ee,aoMap:R,lightMap:ge,bumpMap:Te,normalMap:he,displacementMap:f&&Oe,emissiveMap:Tt,normalMapObjectSpace:he&&E.normalMapType===of,normalMapTangentSpace:he&&E.normalMapType===su,metalnessMap:He,roughnessMap:A,anisotropy:x,anisotropyMap:de,clearcoat:z,clearcoatMap:Z,clearcoatNormalMap:mt,clearcoatRoughnessMap:oe,dispersion:K,iridescence:ie,iridescenceMap:Le,iridescenceThicknessMap:Ye,sheen:se,sheenColorMap:Ke,sheenRoughnessMap:Ne,specularMap:ft,specularColorMap:dt,specularIntensityMap:Et,transmission:Se,transmissionMap:O,thicknessMap:fe,gradientMap:q,opaque:E.transparent===!1&&E.blending===Ys&&E.alphaToCoverage===!1,alphaMap:re,alphaTest:be,alphaHash:Me,combine:E.combine,mapUv:Mt&&_(E.map.channel),aoMapUv:R&&_(E.aoMap.channel),lightMapUv:ge&&_(E.lightMap.channel),bumpMapUv:Te&&_(E.bumpMap.channel),normalMapUv:he&&_(E.normalMap.channel),displacementMapUv:Oe&&_(E.displacementMap.channel),emissiveMapUv:Tt&&_(E.emissiveMap.channel),metalnessMapUv:He&&_(E.metalnessMap.channel),roughnessMapUv:A&&_(E.roughnessMap.channel),anisotropyMapUv:de&&_(E.anisotropyMap.channel),clearcoatMapUv:Z&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:mt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&_(E.sheenRoughnessMap.channel),specularMapUv:ft&&_(E.specularMap.channel),specularColorMapUv:dt&&_(E.specularColorMap.channel),specularIntensityMapUv:Et&&_(E.specularIntensityMap.channel),transmissionMapUv:O&&_(E.transmissionMap.channel),thicknessMapUv:fe&&_(E.thicknessMap.channel),alphaMapUv:re&&_(E.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(he||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!ne.attributes.uv&&(Mt||re),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:We,skinning:B.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Mt&&E.map.isVideoTexture===!0&&Pt.getTransfer(E.map.colorSpace)===Bt,decodeVideoTextureEmissive:Tt&&E.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(E.emissiveMap.colorSpace)===Bt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ni,flipSided:E.side===Nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:$e&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&E.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return vt.vertexUv1s=d.has(1),vt.vertexUv2s=d.has(2),vt.vertexUv3s=d.has(3),d.clear(),vt}function h(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)S.push(L),S.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(y(S,E),T(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function y(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function T(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function b(E){const S=v[E.type];let L;if(S){const $=ui[S];L=Zf.clone($.uniforms)}else L=E.uniforms;return L}function D(E,S){let L;for(let $=0,B=l.length;$<B;$++){const J=l[$];if(J.cacheKey===S){L=J,++L.usedTimes;break}}return L===void 0&&(L=new dv(i,S,E,r),l.push(L)),L}function w(E){if(--E.usedTimes===0){const S=l.indexOf(E);l[S]=l[l.length-1],l.pop(),E.destroy()}}function p(E){c.remove(E)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:b,acquireProgram:D,releaseProgram:w,releaseShaderCache:p,programs:l,dispose:I}}function mv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ud(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,v,_,g){let h=i[e];return h===void 0?(h={id:u.id,object:u,geometry:f,material:m,groupOrder:v,renderOrder:u.renderOrder,z:_,group:g},i[e]=h):(h.id=u.id,h.object=u,h.geometry=f,h.material=m,h.groupOrder=v,h.renderOrder=u.renderOrder,h.z=_,h.group=g),e++,h}function o(u,f,m,v,_,g){const h=a(u,f,m,v,_,g);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):t.push(h)}function c(u,f,m,v,_,g){const h=a(u,f,m,v,_,g);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function d(u,f){t.length>1&&t.sort(u||gv),n.length>1&&n.sort(f||dd),s.length>1&&s.sort(f||dd)}function l(){for(let u=e,f=i.length;u<f;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:l,sort:d}}function vv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new ud,i.set(n,[a])):s>=r.length?(a=new ud,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _v(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new St};break;case"SpotLight":t={position:new N,direction:new N,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function yv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let xv=0;function Sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bv(i){const e=new _v,t=yv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new N);const s=new N,r=new Vt,a=new Vt;function o(d){let l=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,v=0,_=0,g=0,h=0,y=0,T=0,b=0,D=0,w=0,p=0;d.sort(Sv);for(let E=0,S=d.length;E<S;E++){const L=d[E],$=L.color,B=L.intensity,J=L.distance,ne=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)l+=$.r*B,u+=$.g*B,f+=$.b*B;else if(L.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(L.sh.coefficients[te],B);p++}else if(L.isDirectionalLight){const te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ce=L.shadow,ee=t.get(L);ee.shadowIntensity=ce.intensity,ee.shadowBias=ce.bias,ee.shadowNormalBias=ce.normalBias,ee.shadowRadius=ce.radius,ee.shadowMapSize=ce.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=L.shadow.matrix,y++}n.directional[m]=te,m++}else if(L.isSpotLight){const te=e.get(L);te.position.setFromMatrixPosition(L.matrixWorld),te.color.copy($).multiplyScalar(B),te.distance=J,te.coneCos=Math.cos(L.angle),te.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),te.decay=L.decay,n.spot[_]=te;const ce=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,ce.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[_]=ce.matrix,L.castShadow){const ee=t.get(L);ee.shadowIntensity=ce.intensity,ee.shadowBias=ce.bias,ee.shadowNormalBias=ce.normalBias,ee.shadowRadius=ce.radius,ee.shadowMapSize=ce.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=ne,b++}_++}else if(L.isRectAreaLight){const te=e.get(L);te.color.copy($).multiplyScalar(B),te.halfWidth.set(L.width*.5,0,0),te.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=te,g++}else if(L.isPointLight){const te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),te.distance=L.distance,te.decay=L.decay,L.castShadow){const ce=L.shadow,ee=t.get(L);ee.shadowIntensity=ce.intensity,ee.shadowBias=ce.bias,ee.shadowNormalBias=ce.normalBias,ee.shadowRadius=ce.radius,ee.shadowMapSize=ce.mapSize,ee.shadowCameraNear=ce.camera.near,ee.shadowCameraFar=ce.camera.far,n.pointShadow[v]=ee,n.pointShadowMap[v]=ne,n.pointShadowMatrix[v]=L.shadow.matrix,T++}n.point[v]=te,v++}else if(L.isHemisphereLight){const te=e.get(L);te.skyColor.copy(L.color).multiplyScalar(B),te.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[h]=te,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==m||I.pointLength!==v||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==h||I.numDirectionalShadows!==y||I.numPointShadows!==T||I.numSpotShadows!==b||I.numSpotMaps!==D||I.numLightProbes!==p)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=v,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=b+D-w,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=p,I.directionalLength=m,I.pointLength=v,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=h,I.numDirectionalShadows=y,I.numPointShadows=T,I.numSpotShadows=b,I.numSpotMaps=D,I.numLightProbes=p,n.version=xv++)}function c(d,l){let u=0,f=0,m=0,v=0,_=0;const g=l.matrixWorldInverse;for(let h=0,y=d.length;h<y;h++){const T=d[h];if(T.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(T.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(T.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function hd(i){const e=new bv(i),t=[],n=[];function s(l){d.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function c(l){e.setupView(t,l)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Mv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new hd(i),e.set(s,[o])):r>=a.length?(o=new hd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Ev extends Ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tv extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function wv(i,e,t){let n=new il;const s=new ht,r=new ht,a=new zt,o=new Ev({depthPacking:af}),c=new Tv,d={},l=t.maxTextureSize,u={[ji]:Nn,[Nn]:ji,[ni]:ni},f=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Cv,fragmentShader:Av}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new hn;v.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wd;let h=this.type;this.render=function(w,p,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),$=i.state;$.setBlending($i),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const B=h!==Mi&&this.type===Mi,J=h===Mi&&this.type!==Mi;for(let ne=0,te=w.length;ne<te;ne++){const ce=w[ne],ee=ce.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);const _e=ee.getFrameExtents();if(s.multiply(_e),r.copy(ee.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/_e.x),s.x=r.x*_e.x,ee.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/_e.y),s.y=r.y*_e.y,ee.mapSize.y=r.y)),ee.map===null||B===!0||J===!0){const De=this.type!==Mi?{minFilter:ri,magFilter:ri}:{};ee.map!==null&&ee.map.dispose(),ee.map=new _s(s.x,s.y,De),ee.map.texture.name=ce.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();const we=ee.getViewportCount();for(let De=0;De<we;De++){const Ee=ee.getViewport(De);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),$.viewport(a),ee.updateMatrices(ce,De),n=ee.getFrustum(),b(p,I,ee.camera,ce,this.type)}ee.isPointLightShadow!==!0&&this.type===Mi&&y(ee,I),ee.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(E,S,L)};function y(w,p){const I=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _s(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,I,f,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,I,m,_,null)}function T(w,p,I,E){let S=null;const L=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0){const $=S.uuid,B=p.uuid;let J=d[$];J===void 0&&(J={},d[$]=J);let ne=J[B];ne===void 0&&(ne=S.clone(),J[B]=ne,p.addEventListener("dispose",D)),S=ne}if(S.visible=p.visible,S.wireframe=p.wireframe,E===Mi?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:u[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const $=i.properties.get(S);$.light=I}return S}function b(w,p,I,E,S){if(w.visible===!1)return;if(w.layers.test(p.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Mi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const B=e.update(w),J=w.material;if(Array.isArray(J)){const ne=B.groups;for(let te=0,ce=ne.length;te<ce;te++){const ee=ne[te],_e=J[ee.materialIndex];if(_e&&_e.visible){const we=T(w,_e,E,S);w.onBeforeShadow(i,w,p,I,B,we,ee),i.renderBufferDirect(I,null,B,we,w,ee),w.onAfterShadow(i,w,p,I,B,we,ee)}}}else if(J.visible){const ne=T(w,J,E,S);w.onBeforeShadow(i,w,p,I,B,ne,null),i.renderBufferDirect(I,null,B,ne,w,null),w.onAfterShadow(i,w,p,I,B,ne,null)}}const $=w.children;for(let B=0,J=$.length;B<J;B++)b($[B],p,I,E,S)}function D(w){w.target.removeEventListener("dispose",D);for(const I in d){const E=d[I],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Rv={[Wo]:$o,[qo]:Yo,[Xo]:Ko,[er]:jo,[$o]:Wo,[Yo]:qo,[Ko]:Xo,[jo]:er};function Pv(i,e){function t(){let O=!1;const fe=new zt;let q=null;const re=new zt(0,0,0,0);return{setMask:function(be){q!==be&&!O&&(i.colorMask(be,be,be,be),q=be)},setLocked:function(be){O=be},setClear:function(be,Me,$e,wt,vt){vt===!0&&(be*=wt,Me*=wt,$e*=wt),fe.set(be,Me,$e,wt),re.equals(fe)===!1&&(i.clearColor(be,Me,$e,wt),re.copy(fe))},reset:function(){O=!1,q=null,re.set(-1,0,0,0)}}}function n(){let O=!1,fe=!1,q=null,re=null,be=null;return{setReversed:function(Me){if(fe!==Me){const $e=e.get("EXT_clip_control");fe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const wt=be;be=null,this.setClear(wt)}fe=Me},getReversed:function(){return fe},setTest:function(Me){Me?Ce(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(Me){q!==Me&&!O&&(i.depthMask(Me),q=Me)},setFunc:function(Me){if(fe&&(Me=Rv[Me]),re!==Me){switch(Me){case Wo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=Me}},setLocked:function(Me){O=Me},setClear:function(Me){be!==Me&&(fe&&(Me=1-Me),i.clearDepth(Me),be=Me)},reset:function(){O=!1,q=null,re=null,be=null,fe=!1}}}function s(){let O=!1,fe=null,q=null,re=null,be=null,Me=null,$e=null,wt=null,vt=null;return{setTest:function(at){O||(at?Ce(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(at){fe!==at&&!O&&(i.stencilMask(at),fe=at)},setFunc:function(at,Zt,Ut){(q!==at||re!==Zt||be!==Ut)&&(i.stencilFunc(at,Zt,Ut),q=at,re=Zt,be=Ut)},setOp:function(at,Zt,Ut){(Me!==at||$e!==Zt||wt!==Ut)&&(i.stencilOp(at,Zt,Ut),Me=at,$e=Zt,wt=Ut)},setLocked:function(at){O=at},setClear:function(at){vt!==at&&(i.clearStencil(at),vt=at)},reset:function(){O=!1,fe=null,q=null,re=null,be=null,Me=null,$e=null,wt=null,vt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,d=new WeakMap;let l={},u={},f=new WeakMap,m=[],v=null,_=!1,g=null,h=null,y=null,T=null,b=null,D=null,w=null,p=new St(0,0,0),I=0,E=!1,S=null,L=null,$=null,B=null,J=null;const ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,ce=0;const ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ee)[1]),te=ce>=1):ee.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),te=ce>=2);let _e=null,we={};const De=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),nt=new zt().fromArray(De),Y=new zt().fromArray(Ee);function le(O,fe,q,re){const be=new Uint8Array(4),Me=i.createTexture();i.bindTexture(O,Me),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<q;$e++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(fe+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Me}const Ve={};Ve[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(i.DEPTH_TEST),a.setFunc(er),Te(!1),he(vl),Ce(i.CULL_FACE),R($i);function Ce(O){l[O]!==!0&&(i.enable(O),l[O]=!0)}function We(O){l[O]!==!1&&(i.disable(O),l[O]=!1)}function Xe(O,fe){return u[O]!==fe?(i.bindFramebuffer(O,fe),u[O]=fe,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function et(O,fe){let q=m,re=!1;if(O){q=f.get(fe),q===void 0&&(q=[],f.set(fe,q));const be=O.textures;if(q.length!==be.length||q[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,$e=be.length;Me<$e;Me++)q[Me]=i.COLOR_ATTACHMENT0+Me;q.length=be.length,re=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,re=!0);re&&i.drawBuffers(q)}function Mt(O){return v!==O?(i.useProgram(O),v=O,!0):!1}const pt={[hs]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};pt[Uh]=i.MIN,pt[kh]=i.MAX;const It={[Nh]:i.ZERO,[Oh]:i.ONE,[Fh]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[jh]:i.ONE_MINUS_CONSTANT_ALPHA};function R(O,fe,q,re,be,Me,$e,wt,vt,at){if(O===$i){_===!0&&(We(i.BLEND),_=!1);return}if(_===!1&&(Ce(i.BLEND),_=!0),O!==Lh){if(O!==g||at!==E){if((h!==hs||b!==hs)&&(i.blendEquation(i.FUNC_ADD),h=hs,b=hs),at)switch(O){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,T=null,D=null,w=null,p.set(0,0,0),I=0,g=O,E=at}return}be=be||fe,Me=Me||q,$e=$e||re,(fe!==h||be!==b)&&(i.blendEquationSeparate(pt[fe],pt[be]),h=fe,b=be),(q!==y||re!==T||Me!==D||$e!==w)&&(i.blendFuncSeparate(It[q],It[re],It[Me],It[$e]),y=q,T=re,D=Me,w=$e),(wt.equals(p)===!1||vt!==I)&&(i.blendColor(wt.r,wt.g,wt.b,vt),p.copy(wt),I=vt),g=O,E=!1}function ge(O,fe){O.side===ni?We(i.CULL_FACE):Ce(i.CULL_FACE);let q=O.side===Nn;fe&&(q=!q),Te(q),O.blending===Ys&&O.transparent===!1?R($i):R(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const re=O.stencilWrite;o.setTest(re),re&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function he(O){O!==wh?(Ce(i.CULL_FACE),O!==L&&(O===vl?i.cullFace(i.BACK):O===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),L=O}function Oe(O){O!==$&&(te&&i.lineWidth(O),$=O)}function Tt(O,fe,q){O?(Ce(i.POLYGON_OFFSET_FILL),(B!==fe||J!==q)&&(i.polygonOffset(fe,q),B=fe,J=q)):We(i.POLYGON_OFFSET_FILL)}function He(O){O?Ce(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function A(O){O===void 0&&(O=i.TEXTURE0+ne-1),_e!==O&&(i.activeTexture(O),_e=O)}function x(O,fe,q){q===void 0&&(_e===null?q=i.TEXTURE0+ne-1:q=_e);let re=we[q];re===void 0&&(re={type:void 0,texture:void 0},we[q]=re),(re.type!==O||re.texture!==fe)&&(_e!==q&&(i.activeTexture(q),_e=q),i.bindTexture(O,fe||Ve[O]),re.type=O,re.texture=fe)}function z(){const O=we[_e];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ke(O){nt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),nt.copy(O))}function Ne(O){Y.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function ft(O,fe){let q=d.get(fe);q===void 0&&(q=new WeakMap,d.set(fe,q));let re=q.get(O);re===void 0&&(re=i.getUniformBlockIndex(fe,O.name),q.set(O,re))}function dt(O,fe){const re=d.get(fe).get(O);c.get(fe)!==re&&(i.uniformBlockBinding(fe,re,O.__bindingPointIndex),c.set(fe,re))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},_e=null,we={},u={},f=new WeakMap,m=[],v=null,_=!1,g=null,h=null,y=null,T=null,b=null,D=null,w=null,p=new St(0,0,0),I=0,E=!1,S=null,L=null,$=null,B=null,J=null,nt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ce,disable:We,bindFramebuffer:Xe,drawBuffers:et,useProgram:Mt,setBlending:R,setMaterial:ge,setFlipSided:Te,setCullFace:he,setLineWidth:Oe,setPolygonOffset:Tt,setScissorTest:He,activeTexture:A,bindTexture:x,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:ie,texImage2D:Le,texImage3D:Ye,updateUBOMapping:ft,uniformBlockBinding:dt,texStorage2D:mt,texStorage3D:oe,texSubImage2D:se,texSubImage3D:Se,compressedTexSubImage2D:de,compressedTexSubImage3D:Z,scissor:Ke,viewport:Ne,reset:Et}}function fd(i,e,t,n){const s=Lv(n);switch(t){case Zd:return i*e;case Qd:return i*e;case eu:return i*e*2;case tu:return i*e/s.components*s.byteLength;case Jc:return i*e/s.components*s.byteLength;case nu:return i*e*2/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case Jd:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case Ta:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ra:case bc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case iu:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lv(i){switch(i){case Li:case jd:return{byteLength:1,components:1};case kr:case Yd:case Br:return{byteLength:2,components:1};case Kc:case Zc:return{byteLength:2,components:4};case vs:case Yc:case Ai:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Dv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ht,l=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,x){return m?new OffscreenCanvas(A,x):Ba("canvas")}function _(A,x,z){let K=1;const ie=He(A);if((ie.width>z||ie.height>z)&&(K=z/Math.max(ie.width,ie.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const se=Math.floor(K*ie.width),Se=Math.floor(K*ie.height);u===void 0&&(u=v(se,Se));const de=x?v(se,Se):u;return de.width=se,de.height=Se,de.getContext("2d").drawImage(A,0,0,se,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+se+"x"+Se+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function g(A){return A.generateMipmaps}function h(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,x,z,K,ie=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let se=x;if(x===i.RED&&(z===i.FLOAT&&(se=i.R32F),z===i.HALF_FLOAT&&(se=i.R16F),z===i.UNSIGNED_BYTE&&(se=i.R8)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(se=i.R8UI),z===i.UNSIGNED_SHORT&&(se=i.R16UI),z===i.UNSIGNED_INT&&(se=i.R32UI),z===i.BYTE&&(se=i.R8I),z===i.SHORT&&(se=i.R16I),z===i.INT&&(se=i.R32I)),x===i.RG&&(z===i.FLOAT&&(se=i.RG32F),z===i.HALF_FLOAT&&(se=i.RG16F),z===i.UNSIGNED_BYTE&&(se=i.RG8)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(se=i.RG8UI),z===i.UNSIGNED_SHORT&&(se=i.RG16UI),z===i.UNSIGNED_INT&&(se=i.RG32UI),z===i.BYTE&&(se=i.RG8I),z===i.SHORT&&(se=i.RG16I),z===i.INT&&(se=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(se=i.RGB8UI),z===i.UNSIGNED_SHORT&&(se=i.RGB16UI),z===i.UNSIGNED_INT&&(se=i.RGB32UI),z===i.BYTE&&(se=i.RGB8I),z===i.SHORT&&(se=i.RGB16I),z===i.INT&&(se=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),z===i.UNSIGNED_INT&&(se=i.RGBA32UI),z===i.BYTE&&(se=i.RGBA8I),z===i.SHORT&&(se=i.RGBA16I),z===i.INT&&(se=i.RGBA32I)),x===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),x===i.RGBA){const Se=ie?Ka:Pt.getTransfer(K);z===i.FLOAT&&(se=i.RGBA32F),z===i.HALF_FLOAT&&(se=i.RGBA16F),z===i.UNSIGNED_BYTE&&(se=Se===Bt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function b(A,x){let z;return A?x===null||x===vs||x===ir?z=i.DEPTH24_STENCIL8:x===Ai?z=i.DEPTH32F_STENCIL8:x===kr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===vs||x===ir?z=i.DEPTH_COMPONENT24:x===Ai?z=i.DEPTH_COMPONENT32F:x===kr&&(z=i.DEPTH_COMPONENT16),z}function D(A,x){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ri&&A.minFilter!==hi?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function w(A){const x=A.target;x.removeEventListener("dispose",w),I(x),x.isVideoTexture&&l.delete(x)}function p(A){const x=A.target;x.removeEventListener("dispose",p),S(x)}function I(A){const x=n.get(A);if(x.__webglInit===void 0)return;const z=A.source,K=f.get(z);if(K){const ie=K[x.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(A),Object.keys(K).length===0&&f.delete(z)}n.remove(A)}function E(A){const x=n.get(A);i.deleteTexture(x.__webglTexture);const z=A.source,K=f.get(z);delete K[x.__cacheKey],a.memory.textures--}function S(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ie=0;ie<x.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(x.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=A.textures;for(let K=0,ie=z.length;K<ie;K++){const se=n.get(z[K]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(A)}let L=0;function $(){L=0}function B(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function J(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function ne(A,x){const z=n.get(A);if(A.isVideoTexture&&Oe(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,A,x);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function te(A,x){const z=n.get(A);if(A.version>0&&z.__version!==A.version){Y(z,A,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function ce(A,x){const z=n.get(A);if(A.version>0&&z.__version!==A.version){Y(z,A,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function ee(A,x){const z=n.get(A);if(A.version>0&&z.__version!==A.version){le(z,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}const _e={[Qo]:i.REPEAT,[ms]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},we={[ri]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},De={[cf]:i.NEVER,[pf]:i.ALWAYS,[lf]:i.LESS,[ru]:i.LEQUAL,[df]:i.EQUAL,[ff]:i.GEQUAL,[uf]:i.GREATER,[hf]:i.NOTEQUAL};function Ee(A,x){if(x.type===Ai&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===hi||x.magFilter===no||x.magFilter===jr||x.magFilter===gs||x.minFilter===hi||x.minFilter===no||x.minFilter===jr||x.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,_e[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,_e[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,_e[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,we[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,we[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,De[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ri||x.minFilter!==jr&&x.minFilter!==gs||x.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function nt(A,x){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",w));const K=x.source;let ie=f.get(K);ie===void 0&&(ie={},f.set(K,ie));const se=J(x);if(se!==A.__cacheKey){ie[se]===void 0&&(ie[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ie[se].usedTimes++;const Se=ie[A.__cacheKey];Se!==void 0&&(ie[A.__cacheKey].usedTimes--,Se.usedTimes===0&&E(x)),A.__cacheKey=se,A.__webglTexture=ie[se].texture}return z}function Y(A,x,z){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);const ie=nt(A,x),se=x.source;t.bindTexture(K,A.__webglTexture,i.TEXTURE0+z);const Se=n.get(se);if(se.version!==Se.__version||ie===!0){t.activeTexture(i.TEXTURE0+z);const de=Pt.getPrimaries(Pt.workingColorSpace),Z=x.colorSpace===Vi?null:Pt.getPrimaries(x.colorSpace),mt=x.colorSpace===Vi||de===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let oe=_(x.image,!1,s.maxTextureSize);oe=Tt(x,oe);const Le=r.convert(x.format,x.colorSpace),Ye=r.convert(x.type);let Ke=T(x.internalFormat,Le,Ye,x.colorSpace,x.isVideoTexture);Ee(K,x);let Ne;const ft=x.mipmaps,dt=x.isVideoTexture!==!0,Et=Se.__version===void 0||ie===!0,O=se.dataReady,fe=D(x,oe);if(x.isDepthTexture)Ke=b(x.format===sr,x.type),Et&&(dt?t.texStorage2D(i.TEXTURE_2D,1,Ke,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ke,oe.width,oe.height,0,Le,Ye,null));else if(x.isDataTexture)if(ft.length>0){dt&&Et&&t.texStorage2D(i.TEXTURE_2D,fe,Ke,ft[0].width,ft[0].height);for(let q=0,re=ft.length;q<re;q++)Ne=ft[q],dt?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ne.width,Ne.height,Le,Ye,Ne.data):t.texImage2D(i.TEXTURE_2D,q,Ke,Ne.width,Ne.height,0,Le,Ye,Ne.data);x.generateMipmaps=!1}else dt?(Et&&t.texStorage2D(i.TEXTURE_2D,fe,Ke,oe.width,oe.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,Le,Ye,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ke,oe.width,oe.height,0,Le,Ye,oe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){dt&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Ke,ft[0].width,ft[0].height,oe.depth);for(let q=0,re=ft.length;q<re;q++)if(Ne=ft[q],x.format!==si)if(Le!==null)if(dt){if(O)if(x.layerUpdates.size>0){const be=fd(Ne.width,Ne.height,x.format,x.type);for(const Me of x.layerUpdates){const $e=Ne.data.subarray(Me*be/Ne.data.BYTES_PER_ELEMENT,(Me+1)*be/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Me,Ne.width,Ne.height,1,Le,$e)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ne.width,Ne.height,oe.depth,Le,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ke,Ne.width,Ne.height,oe.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ne.width,Ne.height,oe.depth,Le,Ye,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ke,Ne.width,Ne.height,oe.depth,0,Le,Ye,Ne.data)}else{dt&&Et&&t.texStorage2D(i.TEXTURE_2D,fe,Ke,ft[0].width,ft[0].height);for(let q=0,re=ft.length;q<re;q++)Ne=ft[q],x.format!==si?Le!==null?dt?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ne.width,Ne.height,Le,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ne.width,Ne.height,Le,Ye,Ne.data):t.texImage2D(i.TEXTURE_2D,q,Ke,Ne.width,Ne.height,0,Le,Ye,Ne.data)}else if(x.isDataArrayTexture)if(dt){if(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Ke,oe.width,oe.height,oe.depth),O)if(x.layerUpdates.size>0){const q=fd(oe.width,oe.height,x.format,x.type);for(const re of x.layerUpdates){const be=oe.data.subarray(re*q/oe.data.BYTES_PER_ELEMENT,(re+1)*q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,oe.width,oe.height,1,Le,Ye,be)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Le,Ye,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,oe.width,oe.height,oe.depth,0,Le,Ye,oe.data);else if(x.isData3DTexture)dt?(Et&&t.texStorage3D(i.TEXTURE_3D,fe,Ke,oe.width,oe.height,oe.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Le,Ye,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,oe.width,oe.height,oe.depth,0,Le,Ye,oe.data);else if(x.isFramebufferTexture){if(Et)if(dt)t.texStorage2D(i.TEXTURE_2D,fe,Ke,oe.width,oe.height);else{let q=oe.width,re=oe.height;for(let be=0;be<fe;be++)t.texImage2D(i.TEXTURE_2D,be,Ke,q,re,0,Le,Ye,null),q>>=1,re>>=1}}else if(ft.length>0){if(dt&&Et){const q=He(ft[0]);t.texStorage2D(i.TEXTURE_2D,fe,Ke,q.width,q.height)}for(let q=0,re=ft.length;q<re;q++)Ne=ft[q],dt?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Le,Ye,Ne):t.texImage2D(i.TEXTURE_2D,q,Ke,Le,Ye,Ne);x.generateMipmaps=!1}else if(dt){if(Et){const q=He(oe);t.texStorage2D(i.TEXTURE_2D,fe,Ke,q.width,q.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Ye,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Le,Ye,oe);g(x)&&h(K),Se.__version=se.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function le(A,x,z){if(x.image.length!==6)return;const K=nt(A,x),ie=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const se=n.get(ie);if(ie.version!==se.__version||K===!0){t.activeTexture(i.TEXTURE0+z);const Se=Pt.getPrimaries(Pt.workingColorSpace),de=x.colorSpace===Vi?null:Pt.getPrimaries(x.colorSpace),Z=x.colorSpace===Vi||Se===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const mt=x.isCompressedTexture||x.image[0].isCompressedTexture,oe=x.image[0]&&x.image[0].isDataTexture,Le=[];for(let re=0;re<6;re++)!mt&&!oe?Le[re]=_(x.image[re],!0,s.maxCubemapSize):Le[re]=oe?x.image[re].image:x.image[re],Le[re]=Tt(x,Le[re]);const Ye=Le[0],Ke=r.convert(x.format,x.colorSpace),Ne=r.convert(x.type),ft=T(x.internalFormat,Ke,Ne,x.colorSpace),dt=x.isVideoTexture!==!0,Et=se.__version===void 0||K===!0,O=ie.dataReady;let fe=D(x,Ye);Ee(i.TEXTURE_CUBE_MAP,x);let q;if(mt){dt&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,ft,Ye.width,Ye.height);for(let re=0;re<6;re++){q=Le[re].mipmaps;for(let be=0;be<q.length;be++){const Me=q[be];x.format!==si?Ke!==null?dt?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,Me.width,Me.height,Ke,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,ft,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,Me.width,Me.height,Ke,Ne,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,ft,Me.width,Me.height,0,Ke,Ne,Me.data)}}}else{if(q=x.mipmaps,dt&&Et){q.length>0&&fe++;const re=He(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,ft,re.width,re.height)}for(let re=0;re<6;re++)if(oe){dt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Le[re].width,Le[re].height,Ke,Ne,Le[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ft,Le[re].width,Le[re].height,0,Ke,Ne,Le[re].data);for(let be=0;be<q.length;be++){const $e=q[be].image[re].image;dt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,$e.width,$e.height,Ke,Ne,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,ft,$e.width,$e.height,0,Ke,Ne,$e.data)}}else{dt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ke,Ne,Le[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ft,Ke,Ne,Le[re]);for(let be=0;be<q.length;be++){const Me=q[be];dt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,Ke,Ne,Me.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,ft,Ke,Ne,Me.image[re])}}}g(x)&&h(i.TEXTURE_CUBE_MAP),se.__version=ie.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Ve(A,x,z,K,ie,se){const Se=r.convert(z.format,z.colorSpace),de=r.convert(z.type),Z=T(z.internalFormat,Se,de,z.colorSpace),mt=n.get(x),oe=n.get(z);if(oe.__renderTarget=x,!mt.__hasExternalTextures){const Le=Math.max(1,x.width>>se),Ye=Math.max(1,x.height>>se);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,se,Z,Le,Ye,x.depth,0,Se,de,null):t.texImage2D(ie,se,Z,Le,Ye,0,Se,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ie,oe.__webglTexture,0,Te(x)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ie,oe.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(A,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){const K=x.depthTexture,ie=K&&K.isDepthTexture?K.type:null,se=b(x.stencilBuffer,ie),Se=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Te(x);he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,se,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,A)}else{const K=x.textures;for(let ie=0;ie<K.length;ie++){const se=K[ie],Se=r.convert(se.format,se.colorSpace),de=r.convert(se.type),Z=T(se.internalFormat,Se,de,se.colorSpace),mt=Te(x);z&&he(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Z,x.width,x.height):he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ne(x.depthTexture,0);const ie=K.__webglTexture,se=Te(x);if(x.depthTexture.format===Ks)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(x.depthTexture.format===sr)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Xe(A){const x=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=K}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");We(x.__webglFramebuffer,A)}else if(z){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),Ce(x.__webglDepthbuffer[K],A,!1);else{const ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,se)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ce(x.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(A,x,z){const K=n.get(A);x!==void 0&&Ve(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Xe(A)}function Mt(A){const x=A.texture,z=n.get(A),K=n.get(x);A.addEventListener("dispose",p);const ie=A.textures,se=A.isWebGLCubeRenderTarget===!0,Se=ie.length>1;if(Se||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,a.memory.textures++),se){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let Z=0;Z<x.mipmaps.length;Z++)z.__webglFramebuffer[de][Z]=i.createFramebuffer()}else z.__webglFramebuffer[de]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<x.mipmaps.length;de++)z.__webglFramebuffer[de]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Se)for(let de=0,Z=ie.length;de<Z;de++){const mt=n.get(ie[de]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&he(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){const Z=ie[de];z.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const mt=r.convert(Z.format,Z.colorSpace),oe=r.convert(Z.type),Le=T(Z.internalFormat,mt,oe,Z.colorSpace,A.isXRRenderTarget===!0),Ye=Te(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Le,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,z.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,x);for(let de=0;de<6;de++)if(x.mipmaps&&x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)Ve(z.__webglFramebuffer[de][Z],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Z);else Ve(z.__webglFramebuffer[de],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(x)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let de=0,Z=ie.length;de<Z;de++){const mt=ie[de],oe=n.get(mt);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),Ee(i.TEXTURE_2D,mt),Ve(z.__webglFramebuffer,A,mt,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),g(mt)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),Ee(de,x),x.mipmaps&&x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)Ve(z.__webglFramebuffer[Z],A,x,i.COLOR_ATTACHMENT0,de,Z);else Ve(z.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,de,0);g(x)&&h(de),t.unbindTexture()}A.depthBuffer&&Xe(A)}function pt(A){const x=A.textures;for(let z=0,K=x.length;z<K;z++){const ie=x[z];if(g(ie)){const se=y(A),Se=n.get(ie).__webglTexture;t.bindTexture(se,Se),h(se),t.unbindTexture()}}}const It=[],R=[];function ge(A){if(A.samples>0){if(he(A)===!1){const x=A.textures,z=A.width,K=A.height;let ie=i.COLOR_BUFFER_BIT;const se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(A),de=x.length>1;if(de)for(let Z=0;Z<x.length;Z++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Z=0;Z<x.length;Z++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Z]);const mt=n.get(x[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,ie,i.NEAREST),c===!0&&(It.length=0,R.length=0,It.push(i.COLOR_ATTACHMENT0+Z),A.depthBuffer&&A.resolveDepthBuffer===!1&&(It.push(se),R.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Z=0;Z<x.length;Z++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Z]);const mt=n.get(x[Z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,mt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Te(A){return Math.min(s.maxSamples,A.samples)}function he(A){const x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Oe(A){const x=a.render.frame;l.get(A)!==x&&(l.set(A,x),A.update())}function Tt(A,x){const z=A.colorSpace,K=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==or&&z!==Vi&&(Pt.getTransfer(z)===Bt?(K!==si||ie!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function He(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(d.width=A.naturalWidth||A.width,d.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(d.width=A.displayWidth,d.height=A.displayHeight):(d.width=A.width,d.height=A.height),d}this.allocateTextureUnit=B,this.resetTextureUnits=$,this.setTexture2D=ne,this.setTexture2DArray=te,this.setTexture3D=ce,this.setTextureCube=ee,this.rebindTextures=et,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=he}function Iv(i,e){function t(n,s=Vi){let r;const a=Pt.getTransfer(s);if(n===Li)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jd)return i.BYTE;if(n===Yd)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Yc)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===Zd)return i.ALPHA;if(n===Jd)return i.RGB;if(n===si)return i.RGBA;if(n===Qd)return i.LUMINANCE;if(n===eu)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===tu)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===nu)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===Ta||n===Ca||n===Aa||n===wa)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cc||n===lc||n===dc||n===uc||n===hc||n===fc||n===pc||n===mc||n===gc||n===vc||n===_c||n===yc||n===xc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===bc||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===Ec||n===Tc||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Uv extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ci extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kv={type:"move"};class Po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),h=this._getHandJoint(d,_);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const l=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],f=l.position.distanceTo(u.position),m=.02,v=.005;d.inputState.pinching&&f>m+v?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=m-v&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`;class Fv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Pn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yi({vertexShader:Nv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Za(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bv extends cr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,d=null,l=null,u=null,f=null,m=null,v=null;const _=new Fv,g=t.getContextAttributes();let h=null,y=null;const T=[],b=[],D=new ht;let w=null;const p=new Vn;p.viewport=new zt;const I=new Vn;I.viewport=new zt;const E=[p,I],S=new Uv;let L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=T[Y];return le===void 0&&(le=new Po,T[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=T[Y];return le===void 0&&(le=new Po,T[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=T[Y];return le===void 0&&(le=new Po,T[Y]=le),le.getHandSpace()};function B(Y){const le=b.indexOf(Y.inputSource);if(le===-1)return;const Ve=T[le];Ve!==void 0&&(Ve.update(Y.inputSource,Y.frame,d||a),Ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function J(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<T.length;Y++){const le=b[Y];le!==null&&(b[Y]=null,T[Y].disconnect(le))}L=null,$=null,_.reset(),e.setRenderTarget(h),m=null,f=null,u=null,s=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Y){d=Y},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ne),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){const le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new _s(m.framebufferWidth,m.framebufferHeight,{format:si,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,Ve=null,Ce=null;g.depth&&(Ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?sr:Ks,Ve=g.stencil?ir:vs);const We={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new _s(f.textureWidth,f.textureHeight,{format:si,type:Li,depthTexture:new _u(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(Y){for(let le=0;le<Y.removed.length;le++){const Ve=Y.removed[le],Ce=b.indexOf(Ve);Ce>=0&&(b[Ce]=null,T[Ce].disconnect(Ve))}for(let le=0;le<Y.added.length;le++){const Ve=Y.added[le];let Ce=b.indexOf(Ve);if(Ce===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=b.length){b.push(Ve),Ce=Xe;break}else if(b[Xe]===null){b[Xe]=Ve,Ce=Xe;break}if(Ce===-1)break}const We=T[Ce];We&&We.connect(Ve)}}const te=new N,ce=new N;function ee(Y,le,Ve){te.setFromMatrixPosition(le.matrixWorld),ce.setFromMatrixPosition(Ve.matrixWorld);const Ce=te.distanceTo(ce),We=le.projectionMatrix.elements,Xe=Ve.projectionMatrix.elements,et=We[14]/(We[10]-1),Mt=We[14]/(We[10]+1),pt=(We[9]+1)/We[5],It=(We[9]-1)/We[5],R=(We[8]-1)/We[0],ge=(Xe[8]+1)/Xe[0],Te=et*R,he=et*ge,Oe=Ce/(-R+ge),Tt=Oe*-R;if(le.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Tt),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),We[10]===-1)Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const He=et+Oe,A=Mt+Oe,x=Te-Tt,z=he+(Ce-Tt),K=pt*Mt/A*He,ie=It*Mt/A*He;Y.projectionMatrix.makePerspective(x,z,K,ie,He,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function _e(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let le=Y.near,Ve=Y.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(Ve=_.depthFar)),S.near=I.near=p.near=le,S.far=I.far=p.far=Ve,(L!==S.near||$!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,$=S.far),p.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,S.layers.mask=p.layers.mask|I.layers.mask;const Ce=Y.parent,We=S.cameras;_e(S,Ce);for(let Xe=0;Xe<We.length;Xe++)_e(We[Xe],Ce);We.length===2?ee(S,p,I):S.projectionMatrix.copy(p.projectionMatrix),we(Y,S,Ce)};function we(Y,le,Ve){Ve===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(Ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Nr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let De=null;function Ee(Y,le){if(l=le.getViewerPose(d||a),v=le,l!==null){const Ve=l.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Ce=!1;Ve.length!==S.cameras.length&&(S.cameras.length=0,Ce=!0);for(let Xe=0;Xe<Ve.length;Xe++){const et=Ve[Xe];let Mt=null;if(m!==null)Mt=m.getViewport(et);else{const It=u.getViewSubImage(f,et);Mt=It.viewport,Xe===0&&(e.setRenderTargetTextures(y,It.colorTexture,f.ignoreDepthValues?void 0:It.depthStencilTexture),e.setRenderTarget(y))}let pt=E[Xe];pt===void 0&&(pt=new Vn,pt.layers.enable(Xe),pt.viewport=new zt,E[Xe]=pt),pt.matrix.fromArray(et.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(et.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Xe===0&&(S.matrix.copy(pt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ce===!0&&S.cameras.push(pt)}const We=s.enabledFeatures;if(We&&We.includes("depth-sensing")){const Xe=u.getDepthInformation(Ve[0]);Xe&&Xe.isValid&&Xe.texture&&_.init(e,Xe,s.renderState)}}for(let Ve=0;Ve<T.length;Ve++){const Ce=b[Ve],We=T[Ve];Ce!==null&&We!==void 0&&We.update(Ce,le,d||a)}De&&De(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),v=null}const nt=new gu;nt.setAnimationLoop(Ee),this.setAnimationLoop=function(Y){De=Y},this.dispose=function(){}}}const as=new fi,zv=new Vt;function Hv(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,fu(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,y,T,b){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(g,h):h.isMeshToonMaterial?(r(g,h),u(g,h)):h.isMeshPhongMaterial?(r(g,h),l(g,h)):h.isMeshStandardMaterial?(r(g,h),f(g,h),h.isMeshPhysicalMaterial&&m(g,h,b)):h.isMeshMatcapMaterial?(r(g,h),v(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),_(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?c(g,h,y,T):h.isSpriteMaterial?d(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Nn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Nn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const y=e.get(h),T=y.envMap,b=y.envMapRotation;T&&(g.envMap.value=T,as.copy(b),as.x*=-1,as.y*=-1,as.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(as)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function c(g,h,y,T){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*y,g.scale.value=T*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function l(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function u(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function m(g,h,y){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Nn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function _(g,h){const y=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,T){const b=T.program;n.uniformBlockBinding(y,b)}function d(y,T){let b=s[y.id];b===void 0&&(v(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));const D=T.program;n.updateUBOMapping(y,D);const w=e.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function l(y){const T=u();y.__bindingPointIndex=T;const b=i.createBuffer(),D=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,D,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const T=s[y.id],b=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,p=b.length;w<p;w++){const I=Array.isArray(b[w])?b[w]:[b[w]];for(let E=0,S=I.length;E<S;E++){const L=I[E];if(m(L,w,E,D)===!0){const $=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let J=0;for(let ne=0;ne<B.length;ne++){const te=B[ne],ce=_(te);typeof te=="number"||typeof te=="boolean"?(L.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,$+J,L.__data)):te.isMatrix3?(L.__data[0]=te.elements[0],L.__data[1]=te.elements[1],L.__data[2]=te.elements[2],L.__data[3]=0,L.__data[4]=te.elements[3],L.__data[5]=te.elements[4],L.__data[6]=te.elements[5],L.__data[7]=0,L.__data[8]=te.elements[6],L.__data[9]=te.elements[7],L.__data[10]=te.elements[8],L.__data[11]=0):(te.toArray(L.__data,J),J+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,T,b,D){const w=y.value,p=T+"_"+b;if(D[p]===void 0)return typeof w=="number"||typeof w=="boolean"?D[p]=w:D[p]=w.clone(),!0;{const I=D[p];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return D[p]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function v(y){const T=y.uniforms;let b=0;const D=16;for(let p=0,I=T.length;p<I;p++){const E=Array.isArray(T[p])?T[p]:[T[p]];for(let S=0,L=E.length;S<L;S++){const $=E[S],B=Array.isArray($.value)?$.value:[$.value];for(let J=0,ne=B.length;J<ne;J++){const te=B[J],ce=_(te),ee=b%D,_e=ee%ce.boundary,we=ee+_e;b+=_e,we!==0&&D-we<ce.storage&&(b+=D-we),$.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=b,b+=ce.storage}}}const w=b%D;return w>0&&(b+=D-w),y.__size=b,y.__cache={},this}function _(y){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),T}function g(y){const T=y.target;T.removeEventListener("dispose",g);const b=a.indexOf(T.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:d,dispose:h}}class Vv{constructor(e={}){const{canvas:t=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=new Uint32Array(4),_=new Int32Array(4);let g=null,h=null;const y=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=qi,this.toneMappingExposure=1;const b=this;let D=!1,w=0,p=0,I=null,E=-1,S=null;const L=new zt,$=new zt;let B=null;const J=new St(0);let ne=0,te=t.width,ce=t.height,ee=1,_e=null,we=null;const De=new zt(0,0,te,ce),Ee=new zt(0,0,te,ce);let nt=!1;const Y=new il;let le=!1,Ve=!1;const Ce=new Vt,We=new Vt,Xe=new N,et=new zt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function It(){return I===null?ee:1}let R=n;function ge(C,k){return t.getContext(C,k)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jc}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Me,!1),R===null){const k="webgl2";if(R=ge(k,C),R===null)throw ge(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Te,he,Oe,Tt,He,A,x,z,K,ie,se,Se,de,Z,mt,oe,Le,Ye,Ke,Ne,ft,dt,Et,O;function fe(){Te=new j0(R),Te.init(),dt=new Iv(R,Te),he=new G0(R,Te,e,dt),Oe=new Pv(R,Te),he.reverseDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),Tt=new Z0(R),He=new mv,A=new Dv(R,Te,Oe,He,he,dt,Tt),x=new W0(b),z=new X0(b),K=new sp(R),Et=new z0(R,K),ie=new Y0(R,K,Tt,Et),se=new Q0(R,ie,K,Tt),Ke=new J0(R,he,A),oe=new V0(He),Se=new pv(b,x,z,Te,he,Et,oe),de=new Hv(b,He),Z=new vv,mt=new Mv(Te),Ye=new B0(b,x,z,Oe,se,m,c),Le=new wv(b,se,he),O=new Gv(R,Tt,he,Oe),Ne=new H0(R,Te,Tt),ft=new K0(R,Te,Tt),Tt.programs=Se.programs,b.capabilities=he,b.extensions=Te,b.properties=He,b.renderLists=Z,b.shadowMap=Le,b.state=Oe,b.info=Tt}fe();const q=new Bv(b,R);this.xr=q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const C=Te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(C){C!==void 0&&(ee=C,this.setSize(te,ce,!1))},this.getSize=function(C){return C.set(te,ce)},this.setSize=function(C,k,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=C,ce=k,t.width=Math.floor(C*ee),t.height=Math.floor(k*ee),W===!0&&(t.style.width=C+"px",t.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(te*ee,ce*ee).floor()},this.setDrawingBufferSize=function(C,k,W){te=C,ce=k,ee=W,t.width=Math.floor(C*W),t.height=Math.floor(k*W),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(De)},this.setViewport=function(C,k,W,H){C.isVector4?De.set(C.x,C.y,C.z,C.w):De.set(C,k,W,H),Oe.viewport(L.copy(De).multiplyScalar(ee).round())},this.getScissor=function(C){return C.copy(Ee)},this.setScissor=function(C,k,W,H){C.isVector4?Ee.set(C.x,C.y,C.z,C.w):Ee.set(C,k,W,H),Oe.scissor($.copy(Ee).multiplyScalar(ee).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(C){Oe.setScissorTest(nt=C)},this.setOpaqueSort=function(C){_e=C},this.setTransparentSort=function(C){we=C},this.getClearColor=function(C){return C.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(C=!0,k=!0,W=!0){let H=0;if(C){let F=!1;if(I!==null){const pe=I.texture.format;F=pe===el||pe===Qc||pe===Jc}if(F){const pe=I.texture.type,ye=pe===Li||pe===vs||pe===kr||pe===ir||pe===Kc||pe===Zc,Ge=Ye.getClearColor(),ze=Ye.getClearAlpha(),ve=Ge.r,Ae=Ge.g,Fe=Ge.b;ye?(v[0]=ve,v[1]=Ae,v[2]=Fe,v[3]=ze,R.clearBufferuiv(R.COLOR,0,v)):(_[0]=ve,_[1]=Ae,_[2]=Fe,_[3]=ze,R.clearBufferiv(R.COLOR,0,_))}else H|=R.COLOR_BUFFER_BIT}k&&(H|=R.DEPTH_BUFFER_BIT),W&&(H|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Z.dispose(),mt.dispose(),He.dispose(),x.dispose(),z.dispose(),se.dispose(),Et.dispose(),O.dispose(),Se.dispose(),q.dispose(),q.removeEventListener("sessionstart",Sn),q.removeEventListener("sessionend",bn),cn.stop()};function re(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const C=Tt.autoReset,k=Le.enabled,W=Le.autoUpdate,H=Le.needsUpdate,F=Le.type;fe(),Tt.autoReset=C,Le.enabled=k,Le.autoUpdate=W,Le.needsUpdate=H,Le.type=F}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $e(C){const k=C.target;k.removeEventListener("dispose",$e),wt(k)}function wt(C){vt(C),He.remove(C)}function vt(C){const k=He.get(C).programs;k!==void 0&&(k.forEach(function(W){Se.releaseProgram(W)}),C.isShaderMaterial&&Se.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,W,H,F,pe){k===null&&(k=Mt);const ye=F.isMesh&&F.matrixWorld.determinant()<0,Ge=Di(C,k,W,H,F);Oe.setMaterial(H,ye);let ze=W.index,ve=1;if(H.wireframe===!0){if(ze=ie.getWireframeAttribute(W),ze===void 0)return;ve=2}const Ae=W.drawRange,Fe=W.attributes.position;let Qe=Ae.start*ve,ot=(Ae.start+Ae.count)*ve;pe!==null&&(Qe=Math.max(Qe,pe.start*ve),ot=Math.min(ot,(pe.start+pe.count)*ve)),ze!==null?(Qe=Math.max(Qe,0),ot=Math.min(ot,ze.count)):Fe!=null&&(Qe=Math.max(Qe,0),ot=Math.min(ot,Fe.count));const it=ot-Qe;if(it<0||it===1/0)return;Et.setup(F,H,Ge,W,ze);let Rt,Je=Ne;if(ze!==null&&(Rt=K.get(ze),Je=ft,Je.setIndex(Rt)),F.isMesh)H.wireframe===!0?(Oe.setLineWidth(H.wireframeLinewidth*It()),Je.setMode(R.LINES)):Je.setMode(R.TRIANGLES);else if(F.isLine){let Ie=H.linewidth;Ie===void 0&&(Ie=1),Oe.setLineWidth(Ie*It()),F.isLineSegments?Je.setMode(R.LINES):F.isLineLoop?Je.setMode(R.LINE_LOOP):Je.setMode(R.LINE_STRIP)}else F.isPoints?Je.setMode(R.POINTS):F.isSprite&&Je.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Je.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))Je.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ie=F._multiDrawStarts,Ht=F._multiDrawCounts,ct=F._multiDrawCount,Lt=ze?K.get(ze).bytesPerElement:1,mn=He.get(H).currentProgram.getUniforms();for(let Qt=0;Qt<ct;Qt++)mn.setValue(R,"_gl_DrawID",Qt),Je.render(Ie[Qt]/Lt,Ht[Qt])}else if(F.isInstancedMesh)Je.renderInstances(Qe,it,F.count);else if(W.isInstancedBufferGeometry){const Ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ht=Math.min(W.instanceCount,Ie);Je.renderInstances(Qe,it,Ht)}else Je.render(Qe,it)};function at(C,k,W){C.transparent===!0&&C.side===ni&&C.forceSinglePass===!1?(C.side=Nn,C.needsUpdate=!0,oi(C,k,W),C.side=ji,C.needsUpdate=!0,oi(C,k,W),C.side=ni):oi(C,k,W)}this.compile=function(C,k,W=null){W===null&&(W=C),h=mt.get(W),h.init(k),T.push(h),W.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),C!==W&&C.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),h.setupLights();const H=new Set;return C.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const pe=F.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){const Ge=pe[ye];at(Ge,W,F),H.add(Ge)}else at(pe,W,F),H.add(pe)}),T.pop(),h=null,H},this.compileAsync=function(C,k,W=null){const H=this.compile(C,k,W);return new Promise(F=>{function pe(){if(H.forEach(function(ye){He.get(ye).currentProgram.isReady()&&H.delete(ye)}),H.size===0){F(C);return}setTimeout(pe,10)}Te.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Zt=null;function Ut(C){Zt&&Zt(C)}function Sn(){cn.stop()}function bn(){cn.start()}const cn=new gu;cn.setAnimationLoop(Ut),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(C){Zt=C,q.setAnimationLoop(C),C===null?cn.stop():cn.start()},q.addEventListener("sessionstart",Sn),q.addEventListener("sessionend",bn),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,k,I),h=mt.get(C,T.length),h.init(k),T.push(h),We.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(We),Ve=this.localClippingEnabled,le=oe.init(this.clippingPlanes,Ve),g=Z.get(C,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){const pe=b.xr.getDepthSensingMesh();pe!==null&&ai(pe,k,-1/0,b.sortObjects)}ai(C,k,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(_e,we),pt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,pt&&Ye.addToRenderList(g,C),this.info.render.frame++,le===!0&&oe.beginShadows();const W=h.state.shadowsArray;Le.render(W,C,k),le===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,F=g.transmissive;if(h.setupLights(),k.isArrayCamera){const pe=k.cameras;if(F.length>0)for(let ye=0,Ge=pe.length;ye<Ge;ye++){const ze=pe[ye];me(H,F,C,ze)}pt&&Ye.render(C);for(let ye=0,Ge=pe.length;ye<Ge;ye++){const ze=pe[ye];ue(g,C,ze,ze.viewport)}}else F.length>0&&me(H,F,C,k),pt&&Ye.render(C),ue(g,C,k);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(b,C,k),Et.resetDefaultState(),E=-1,S=null,T.pop(),T.length>0?(h=T[T.length-1],le===!0&&oe.setGlobalState(b.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ai(C,k,W,H){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){H&&et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(We);const ye=se.update(C),Ge=C.material;Ge.visible&&g.push(C,ye,Ge,W,et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){const ye=se.update(C),Ge=C.material;if(H&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),et.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),et.copy(ye.boundingSphere.center)),et.applyMatrix4(C.matrixWorld).applyMatrix4(We)),Array.isArray(Ge)){const ze=ye.groups;for(let ve=0,Ae=ze.length;ve<Ae;ve++){const Fe=ze[ve],Qe=Ge[Fe.materialIndex];Qe&&Qe.visible&&g.push(C,ye,Qe,W,et.z,Fe)}}else Ge.visible&&g.push(C,ye,Ge,W,et.z,null)}}const pe=C.children;for(let ye=0,Ge=pe.length;ye<Ge;ye++)ai(pe[ye],k,W,H)}function ue(C,k,W,H){const F=C.opaque,pe=C.transmissive,ye=C.transparent;h.setupLightsView(W),le===!0&&oe.setGlobalState(b.clippingPlanes,W),H&&Oe.viewport(L.copy(H)),F.length>0&&P(F,k,W),pe.length>0&&P(pe,k,W),ye.length>0&&P(ye,k,W),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function me(C,k,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new _s(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Br:Li,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const pe=h.state.transmissionRenderTarget[H.id],ye=H.viewport||L;pe.setSize(ye.z,ye.w);const Ge=b.getRenderTarget();b.setRenderTarget(pe),b.getClearColor(J),ne=b.getClearAlpha(),ne<1&&b.setClearColor(16777215,.5),b.clear(),pt&&Ye.render(W);const ze=b.toneMapping;b.toneMapping=qi;const ve=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),le===!0&&oe.setGlobalState(b.clippingPlanes,H),P(C,W,H),A.updateMultisampleRenderTarget(pe),A.updateRenderTargetMipmap(pe),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Fe=0,Qe=k.length;Fe<Qe;Fe++){const ot=k[Fe],it=ot.object,Rt=ot.geometry,Je=ot.material,Ie=ot.group;if(Je.side===ni&&it.layers.test(H.layers)){const Ht=Je.side;Je.side=Nn,Je.needsUpdate=!0,fn(it,W,H,Rt,Je,Ie),Je.side=Ht,Je.needsUpdate=!0,Ae=!0}}Ae===!0&&(A.updateMultisampleRenderTarget(pe),A.updateRenderTargetMipmap(pe))}b.setRenderTarget(Ge),b.setClearColor(J,ne),ve!==void 0&&(H.viewport=ve),b.toneMapping=ze}function P(C,k,W){const H=k.isScene===!0?k.overrideMaterial:null;for(let F=0,pe=C.length;F<pe;F++){const ye=C[F],Ge=ye.object,ze=ye.geometry,ve=H===null?ye.material:H,Ae=ye.group;Ge.layers.test(W.layers)&&fn(Ge,k,W,ze,ve,Ae)}}function fn(C,k,W,H,F,pe){C.onBeforeRender(b,k,W,H,F,pe),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),F.onBeforeRender(b,k,W,H,C,pe),F.transparent===!0&&F.side===ni&&F.forceSinglePass===!1?(F.side=Nn,F.needsUpdate=!0,b.renderBufferDirect(W,k,H,F,C,pe),F.side=ji,F.needsUpdate=!0,b.renderBufferDirect(W,k,H,F,C,pe),F.side=ni):b.renderBufferDirect(W,k,H,F,C,pe),C.onAfterRender(b,k,W,H,F,pe)}function oi(C,k,W){k.isScene!==!0&&(k=Mt);const H=He.get(C),F=h.state.lights,pe=h.state.shadowsArray,ye=F.state.version,Ge=Se.getParameters(C,F.state,pe,k,W),ze=Se.getProgramCacheKey(Ge);let ve=H.programs;H.environment=C.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(C.isMeshStandardMaterial?z:x).get(C.envMap||H.environment),H.envMapRotation=H.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,ve===void 0&&(C.addEventListener("dispose",$e),ve=new Map,H.programs=ve);let Ae=ve.get(ze);if(Ae!==void 0){if(H.currentProgram===Ae&&H.lightsStateVersion===ye)return Yt(C,Ge),Ae}else Ge.uniforms=Se.getUniforms(C),C.onBeforeCompile(Ge,b),Ae=Se.acquireProgram(Ge,ze),ve.set(ze,Ae),H.uniforms=Ge.uniforms;const Fe=H.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Fe.clippingPlanes=oe.uniform),Yt(C,Ge),H.needsLights=pi(C),H.lightsStateVersion=ye,H.needsLights&&(Fe.ambientLightColor.value=F.state.ambient,Fe.lightProbe.value=F.state.probe,Fe.directionalLights.value=F.state.directional,Fe.directionalLightShadows.value=F.state.directionalShadow,Fe.spotLights.value=F.state.spot,Fe.spotLightShadows.value=F.state.spotShadow,Fe.rectAreaLights.value=F.state.rectArea,Fe.ltc_1.value=F.state.rectAreaLTC1,Fe.ltc_2.value=F.state.rectAreaLTC2,Fe.pointLights.value=F.state.point,Fe.pointLightShadows.value=F.state.pointShadow,Fe.hemisphereLights.value=F.state.hemi,Fe.directionalShadowMap.value=F.state.directionalShadowMap,Fe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Fe.spotShadowMap.value=F.state.spotShadowMap,Fe.spotLightMatrix.value=F.state.spotLightMatrix,Fe.spotLightMap.value=F.state.spotLightMap,Fe.pointShadowMap.value=F.state.pointShadowMap,Fe.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ae,H.uniformsList=null,Ae}function Wn(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=Pa.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Yt(C,k){const W=He.get(C);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Di(C,k,W,H,F){k.isScene!==!0&&(k=Mt),A.resetTextureUnits();const pe=k.fog,ye=H.isMeshStandardMaterial?k.environment:null,Ge=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:or,ze=(H.isMeshStandardMaterial?z:x).get(H.envMap||ye),ve=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ae=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Fe=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,ot=!!W.morphAttributes.color;let it=qi;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(it=b.toneMapping);const Rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Je=Rt!==void 0?Rt.length:0,Ie=He.get(H),Ht=h.state.lights;if(le===!0&&(Ve===!0||C!==S)){const Gt=C===S&&H.id===E;oe.setState(H,C,Gt)}let ct=!1;H.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Ht.state.version||Ie.outputColorSpace!==Ge||F.isBatchedMesh&&Ie.batching===!1||!F.isBatchedMesh&&Ie.batching===!0||F.isBatchedMesh&&Ie.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ie.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ie.instancing===!1||!F.isInstancedMesh&&Ie.instancing===!0||F.isSkinnedMesh&&Ie.skinning===!1||!F.isSkinnedMesh&&Ie.skinning===!0||F.isInstancedMesh&&Ie.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ie.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ie.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ie.instancingMorph===!1&&F.morphTexture!==null||Ie.envMap!==ze||H.fog===!0&&Ie.fog!==pe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==oe.numPlanes||Ie.numIntersection!==oe.numIntersection)||Ie.vertexAlphas!==ve||Ie.vertexTangents!==Ae||Ie.morphTargets!==Fe||Ie.morphNormals!==Qe||Ie.morphColors!==ot||Ie.toneMapping!==it||Ie.morphTargetsCount!==Je)&&(ct=!0):(ct=!0,Ie.__version=H.version);let Lt=Ie.currentProgram;ct===!0&&(Lt=oi(H,k,F));let mn=!1,Qt=!1,ci=!1;const Ct=Lt.getUniforms(),Ot=Ie.uniforms;if(Oe.useProgram(Lt.program)&&(mn=!0,Qt=!0,ci=!0),H.id!==E&&(E=H.id,Qt=!0),mn||S!==C){Oe.buffers.depth.getReversed()?(Ce.copy(C.projectionMatrix),If(Ce),Uf(Ce),Ct.setValue(R,"projectionMatrix",Ce)):Ct.setValue(R,"projectionMatrix",C.projectionMatrix),Ct.setValue(R,"viewMatrix",C.matrixWorldInverse);const Kt=Ct.map.cameraPosition;Kt!==void 0&&Kt.setValue(R,Xe.setFromMatrixPosition(C.matrixWorld)),he.logarithmicDepthBuffer&&Ct.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ct.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Qt=!0,ci=!0)}if(F.isSkinnedMesh){Ct.setOptional(R,F,"bindMatrix"),Ct.setOptional(R,F,"bindMatrixInverse");const Gt=F.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Ct.setValue(R,"boneTexture",Gt.boneTexture,A))}F.isBatchedMesh&&(Ct.setOptional(R,F,"batchingTexture"),Ct.setValue(R,"batchingTexture",F._matricesTexture,A),Ct.setOptional(R,F,"batchingIdTexture"),Ct.setValue(R,"batchingIdTexture",F._indirectTexture,A),Ct.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&Ct.setValue(R,"batchingColorTexture",F._colorsTexture,A));const $n=W.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&Ke.update(F,W,Lt),(Qt||Ie.receiveShadow!==F.receiveShadow)&&(Ie.receiveShadow=F.receiveShadow,Ct.setValue(R,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ot.envMap.value=ze,Ot.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(Ot.envMapIntensity.value=k.environmentIntensity),Qt&&(Ct.setValue(R,"toneMappingExposure",b.toneMappingExposure),Ie.needsLights&&Mn(Ot,ci),pe&&H.fog===!0&&de.refreshFogUniforms(Ot,pe),de.refreshMaterialUniforms(Ot,H,ee,ce,h.state.transmissionRenderTarget[C.id]),Pa.upload(R,Wn(Ie),Ot,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Pa.upload(R,Wn(Ie),Ot,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ct.setValue(R,"center",F.center),Ct.setValue(R,"modelViewMatrix",F.modelViewMatrix),Ct.setValue(R,"normalMatrix",F.normalMatrix),Ct.setValue(R,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Gt=H.uniformsGroups;for(let Kt=0,En=Gt.length;Kt<En;Kt++){const Tn=Gt[Kt];O.update(Tn,Lt),O.bind(Tn,Lt)}}return Lt}function Mn(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function pi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,k,W){He.get(C.texture).__webglTexture=k,He.get(C.depthTexture).__webglTexture=W;const H=He.get(C);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=W===void 0,H.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){const W=He.get(C);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,W=0){I=C,w=k,p=W;let H=!0,F=null,pe=!1,ye=!1;if(C){const ze=He.get(C);if(ze.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(R.FRAMEBUFFER,null),H=!1;else if(ze.__webglFramebuffer===void 0)A.setupRenderTarget(C);else if(ze.__hasExternalTextures)A.rebindTextures(C,He.get(C.texture).__webglTexture,He.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Fe=C.depthTexture;if(ze.__boundDepthTexture!==Fe){if(Fe!==null&&He.has(Fe)&&(C.width!==Fe.image.width||C.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(C)}}const ve=C.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ye=!0);const Ae=He.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ae[k])?F=Ae[k][W]:F=Ae[k],pe=!0):C.samples>0&&A.useMultisampledRTT(C)===!1?F=He.get(C).__webglMultisampledFramebuffer:Array.isArray(Ae)?F=Ae[W]:F=Ae,L.copy(C.viewport),$.copy(C.scissor),B=C.scissorTest}else L.copy(De).multiplyScalar(ee).floor(),$.copy(Ee).multiplyScalar(ee).floor(),B=nt;if(Oe.bindFramebuffer(R.FRAMEBUFFER,F)&&H&&Oe.drawBuffers(C,F),Oe.viewport(L),Oe.scissor($),Oe.setScissorTest(B),pe){const ze=He.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,ze.__webglTexture,W)}else if(ye){const ze=He.get(C.texture),ve=k||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.__webglTexture,W||0,ve)}E=-1},this.readRenderTargetPixels=function(C,k,W,H,F,pe,ye){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=He.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Ge=Ge[ye]),Ge){Oe.bindFramebuffer(R.FRAMEBUFFER,Ge);try{const ze=C.texture,ve=ze.format,Ae=ze.type;if(!he.textureFormatReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-H&&W>=0&&W<=C.height-F&&R.readPixels(k,W,H,F,dt.convert(ve),dt.convert(Ae),pe)}finally{const ze=I!==null?He.get(I).__webglFramebuffer:null;Oe.bindFramebuffer(R.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(C,k,W,H,F,pe,ye){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=He.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Ge=Ge[ye]),Ge){const ze=C.texture,ve=ze.format,Ae=ze.type;if(!he.textureFormatReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-H&&W>=0&&W<=C.height-F){Oe.bindFramebuffer(R.FRAMEBUFFER,Ge);const Fe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Fe),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),R.readPixels(k,W,H,F,dt.convert(ve),dt.convert(Ae),0);const Qe=I!==null?He.get(I).__webglFramebuffer:null;Oe.bindFramebuffer(R.FRAMEBUFFER,Qe);const ot=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Df(R,ot,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Fe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.deleteBuffer(Fe),R.deleteSync(ot),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,W=0){C.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);const H=Math.pow(2,-W),F=Math.floor(C.image.width*H),pe=Math.floor(C.image.height*H),ye=k!==null?k.x:0,Ge=k!==null?k.y:0;A.setTexture2D(C,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,ye,Ge,F,pe),Oe.unbindTexture()},this.copyTextureToTexture=function(C,k,W=null,H=null,F=0){C.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1],k=arguments[2],F=arguments[3]||0,W=null);let pe,ye,Ge,ze,ve,Ae,Fe,Qe,ot;const it=C.isCompressedTexture?C.mipmaps[F]:C.image;W!==null?(pe=W.max.x-W.min.x,ye=W.max.y-W.min.y,Ge=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,ve=W.min.y,Ae=W.isBox3?W.min.z:0):(pe=it.width,ye=it.height,Ge=it.depth||1,ze=0,ve=0,Ae=0),H!==null?(Fe=H.x,Qe=H.y,ot=H.z):(Fe=0,Qe=0,ot=0);const Rt=dt.convert(k.format),Je=dt.convert(k.type);let Ie;k.isData3DTexture?(A.setTexture3D(k,0),Ie=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),Ie=R.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),Ie=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);const Ht=R.getParameter(R.UNPACK_ROW_LENGTH),ct=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Lt=R.getParameter(R.UNPACK_SKIP_PIXELS),mn=R.getParameter(R.UNPACK_SKIP_ROWS),Qt=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,it.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,it.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ze),R.pixelStorei(R.UNPACK_SKIP_ROWS,ve),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ae);const ci=C.isDataArrayTexture||C.isData3DTexture,Ct=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Ot=He.get(C),$n=He.get(k),Gt=He.get(Ot.__renderTarget),Kt=He.get($n.__renderTarget);Oe.bindFramebuffer(R.READ_FRAMEBUFFER,Gt.__webglFramebuffer),Oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let En=0;En<Ge;En++)ci&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,He.get(C).__webglTexture,F,Ae+En),C.isDepthTexture?(Ct&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,He.get(k).__webglTexture,F,ot+En),R.blitFramebuffer(ze,ve,pe,ye,Fe,Qe,pe,ye,R.DEPTH_BUFFER_BIT,R.NEAREST)):Ct?R.copyTexSubImage3D(Ie,F,Fe,Qe,ot+En,ze,ve,pe,ye):R.copyTexSubImage2D(Ie,F,Fe,Qe,ot+En,ze,ve,pe,ye);Oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ct?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(Ie,F,Fe,Qe,ot,pe,ye,Ge,Rt,Je,it.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(Ie,F,Fe,Qe,ot,pe,ye,Ge,Rt,it.data):R.texSubImage3D(Ie,F,Fe,Qe,ot,pe,ye,Ge,Rt,Je,it):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,F,Fe,Qe,pe,ye,Rt,Je,it.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,F,Fe,Qe,it.width,it.height,Rt,it.data):R.texSubImage2D(R.TEXTURE_2D,F,Fe,Qe,pe,ye,Rt,Je,it);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ht),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ct),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Lt),R.pixelStorei(R.UNPACK_SKIP_ROWS,mn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qt),F===0&&k.generateMipmaps&&R.generateMipmap(Ie),Oe.unbindTexture()},this.copyTextureToTexture3D=function(C,k,W=null,H=null,F=0){return C.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,H=arguments[1]||null,C=arguments[2],k=arguments[3],F=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,W,H,F)},this.initRenderTarget=function(C){He.get(C).__webglFramebuffer===void 0&&A.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),Oe.unbindTexture()},this.resetState=function(){w=0,p=0,I=null,Oe.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}}class rl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(e),this.density=t}clone(){return new rl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wv extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $v{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Cn=new N;class za{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new On(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new za(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Mu extends Ki{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bs;const yr=new N,zs=new N,Hs=new N,Gs=new ht,xr=new ht,Eu=new Vt,ga=new N,Sr=new N,va=new N,pd=new ht,Lo=new ht,md=new ht;class qv extends rn{constructor(e=new Mu){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $v(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new za(n,3,0,!1)),Bs.setAttribute("uv",new za(n,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new ht(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),Eu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Hs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;_a(ga.set(-.5,-.5,0),Hs,a,zs,s,r),_a(Sr.set(.5,-.5,0),Hs,a,zs,s,r),_a(va.set(.5,.5,0),Hs,a,zs,s,r),pd.set(0,0),Lo.set(1,0),md.set(1,1);let o=e.ray.intersectTriangle(ga,Sr,va,!1,yr);if(o===null&&(_a(Sr.set(-.5,.5,0),Hs,a,zs,s,r),Lo.set(0,1),o=e.ray.intersectTriangle(ga,va,Sr,!1,yr),o===null))return;const c=e.ray.origin.distanceTo(yr);c<e.near||c>e.far||t.push({distance:c,point:yr.clone(),uv:Kn.getInterpolation(yr,ga,Sr,va,pd,Lo,md,new ht),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function _a(i,e,t,n,s,r){Gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Gs.x-s*Gs.y,xr.y=s*Gs.x+r*Gs.y):xr.copy(Gs),i.copy(e),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(Eu)}class Tu extends Ki{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ha=new N,Ga=new N,gd=new Vt,br=new nl,ya=new Gr,Do=new N,vd=new N;class Xv extends rn{constructor(e=new hn,t=new Tu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ha.fromBufferAttribute(t,s-1),Ga.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ha.distanceTo(Ga);e.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;gd.copy(s).invert(),br.copy(e.ray).applyMatrix4(gd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const m=Math.max(0,a.start),v=Math.min(l.count,a.start+a.count);for(let _=m,g=v-1;_<g;_+=d){const h=l.getX(_),y=l.getX(_+1),T=xa(this,e,br,c,h,y);T&&t.push(T)}if(this.isLineLoop){const _=l.getX(v-1),g=l.getX(m),h=xa(this,e,br,c,_,g);h&&t.push(h)}}else{const m=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=m,g=v-1;_<g;_+=d){const h=xa(this,e,br,c,_,_+1);h&&t.push(h)}if(this.isLineLoop){const _=xa(this,e,br,c,v-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xa(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Ha.fromBufferAttribute(a,s),Ga.fromBufferAttribute(a,r),t.distanceSqToSegment(Ha,Ga,Do,vd)>n)return;Do.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Do);if(!(c<e.near||c>e.far))return{distance:c,point:vd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const _d=new N,yd=new N;class jv extends Xv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_d.fromBufferAttribute(t,s),yd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_d.distanceTo(yd);e.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rc extends Ki{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xd=new Vt,Pc=new nl,Sa=new Gr,ba=new N;class Sd extends rn{constructor(e=new hn,t=new Rc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;xd.copy(s).invert(),Pc.copy(e.ray).applyMatrix4(xd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,_=m;v<_;v++){const g=d.getX(v);ba.fromBufferAttribute(u,g),bd(ba,g,c,s,e,t,this)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,_=m;v<_;v++)ba.fromBufferAttribute(u,v),bd(ba,v,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function bd(i,e,t,n,s,r,a){const o=Pc.distanceSqToPoint(i);if(o<t){const c=new N;Pc.closestPointToPoint(i,c),c.applyMatrix4(n);const d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Yv extends Pn{constructor(e,t,n,s,r,a,o,c,d){super(e,t,n,s,r,a,o,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class al extends hn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const d=this;s=Math.floor(s),r=Math.floor(r);const l=[],u=[],f=[],m=[];let v=0;const _=[],g=n/2;let h=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(l),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(m,2));function y(){const b=new N,D=new N;let w=0;const p=(t-e)/n;for(let I=0;I<=r;I++){const E=[],S=I/r,L=S*(t-e)+e;for(let $=0;$<=s;$++){const B=$/s,J=B*c+o,ne=Math.sin(J),te=Math.cos(J);D.x=L*ne,D.y=-S*n+g,D.z=L*te,u.push(D.x,D.y,D.z),b.set(ne,p,te).normalize(),f.push(b.x,b.y,b.z),m.push(B,1-S),E.push(v++)}_.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){const S=_[E][I],L=_[E+1][I],$=_[E+1][I+1],B=_[E][I+1];(e>0||E!==0)&&(l.push(S,L,B),w+=3),(t>0||E!==r-1)&&(l.push(L,$,B),w+=3)}d.addGroup(h,w,0),h+=w}function T(b){const D=v,w=new ht,p=new N;let I=0;const E=b===!0?e:t,S=b===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,g*S,0),f.push(0,S,0),m.push(.5,.5),v++;const L=v;for(let $=0;$<=s;$++){const J=$/s*c+o,ne=Math.cos(J),te=Math.sin(J);p.x=E*te,p.y=g*S,p.z=E*ne,u.push(p.x,p.y,p.z),f.push(0,S,0),w.x=ne*.5+.5,w.y=te*.5*S+.5,m.push(w.x,w.y),v++}for(let $=0;$<s;$++){const B=D+$,J=L+$;b===!0?l.push(J,J+1,B):l.push(J+1,J,B),I+=3}d.addGroup(h,I,b===!0?1:2),h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vr extends hn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),d(n),l(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const T=new N,b=new N,D=new N;for(let w=0;w<t.length;w+=3)m(t[w+0],T),m(t[w+1],b),m(t[w+2],D),c(T,b,D,y)}function c(y,T,b,D){const w=D+1,p=[];for(let I=0;I<=w;I++){p[I]=[];const E=y.clone().lerp(b,I/w),S=T.clone().lerp(b,I/w),L=w-I;for(let $=0;$<=L;$++)$===0&&I===w?p[I][$]=E:p[I][$]=E.clone().lerp(S,$/L)}for(let I=0;I<w;I++)for(let E=0;E<2*(w-I)-1;E++){const S=Math.floor(E/2);E%2===0?(f(p[I][S+1]),f(p[I+1][S]),f(p[I][S])):(f(p[I][S+1]),f(p[I+1][S+1]),f(p[I+1][S]))}}function d(y){const T=new N;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(y),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function l(){const y=new N;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];const b=g(y)/2/Math.PI+.5,D=h(y)/Math.PI+.5;a.push(b,1-D)}v(),u()}function u(){for(let y=0;y<a.length;y+=6){const T=a[y+0],b=a[y+2],D=a[y+4],w=Math.max(T,b,D),p=Math.min(T,b,D);w>.9&&p<.1&&(T<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,T){const b=y*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function v(){const y=new N,T=new N,b=new N,D=new N,w=new ht,p=new ht,I=new ht;for(let E=0,S=0;E<r.length;E+=9,S+=6){y.set(r[E+0],r[E+1],r[E+2]),T.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),w.set(a[S+0],a[S+1]),p.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),D.copy(y).add(T).add(b).divideScalar(3);const L=g(D);_(w,S+0,y,L),_(p,S+2,T,L),_(I,S+4,b,L)}}function _(y,T,b,D){D<0&&y.x===1&&(a[T]=y.x-1),b.x===0&&b.z===0&&(a[T]=D/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.vertices,e.indices,e.radius,e.details)}}class ol extends Vr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ol(e.radius,e.detail)}}class cl extends Vr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cl(e.radius,e.detail)}}class Va extends Vr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Va(e.radius,e.detail)}}class Wa extends hn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],d=[],l=[];let u=e;const f=(t-e)/s,m=new N,v=new ht;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const h=r+g/n*a;m.x=u*Math.cos(h),m.y=u*Math.sin(h),c.push(m.x,m.y,m.z),d.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,l.push(v.x,v.y)}u+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let h=0;h<n;h++){const y=h+g,T=y,b=y+n+1,D=y+n+2,w=y+1;o.push(T,b,w),o.push(b,D,w)}}this.setIndex(o),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ll extends hn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let d=0;const l=[],u=new N,f=new N,m=[],v=[],_=[],g=[];for(let h=0;h<=n;h++){const y=[],T=h/n;let b=0;h===0&&a===0?b=.5/t:h===n&&c===Math.PI&&(b=-.5/t);for(let D=0;D<=t;D++){const w=D/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+T*o),u.y=e*Math.cos(a+T*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+T*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(w+b,1-T),y.push(d++)}l.push(y)}for(let h=0;h<n;h++)for(let y=0;y<t;y++){const T=l[h][y+1],b=l[h][y],D=l[h+1][y],w=l[h+1][y+1];(h!==0||a>0)&&m.push(T,b,w),(h!==n-1||c<Math.PI)&&m.push(b,D,w)}this.setIndex(m),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class js extends hn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],d=[],l=new N,u=new N,f=new N;for(let m=0;m<=n;m++)for(let v=0;v<=s;v++){const _=v/s*r,g=m/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),l.x=e*Math.cos(_),l.y=e*Math.sin(_),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),d.push(v/s),d.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=s;v++){const _=(s+1)*m+v-1,g=(s+1)*(m-1)+v-1,h=(s+1)*(m-1)+v,y=(s+1)*m+v;a.push(_,g,y),a.push(g,h,y)}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class di extends Ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qa extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Kv extends Qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Io=new Vt,Md=new N,Ed=new N;class Cu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),Io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Td=new Vt,Mr=new N,Uo=new N;class Zv extends Cu{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),Uo.copy(n.position),Uo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uo),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td)}}class ko extends Qa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Jv extends Cu{constructor(){super(new vu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qv extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Jv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class e_ extends Qa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class t_ extends jv{constructor(e=10,t=10,n=4473924,s=8947848){n=new St(n),s=new St(s);const r=t/2,a=e/t,o=e/2,c=[],d=[];for(let f=0,m=0,v=-o;f<=t;f++,v+=a){c.push(-o,0,v,o,0,v),c.push(v,0,-o,v,0,o);const _=f===r?n:s;_.toArray(d,m),m+=3,_.toArray(d,m),m+=3,_.toArray(d,m),m+=3,_.toArray(d,m),m+=3}const l=new hn;l.setAttribute("position",new Wt(c,3)),l.setAttribute("color",new Wt(d,3));const u=new Tu({vertexColors:!0,toneMapped:!1});super(l,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);const An=18,Gn=An/2,n_=Gn-.5,Ma={shield:{id:"shield",label:"Aegis Shield",color:"#00f5ff",hex:62975,durationMs:1e4,desc:"Absorbs 1 fatal collision"},overdrive:{id:"overdrive",label:"Overdrive 2x",color:"#fbbf24",hex:16498468,durationMs:1e4,desc:"Doubles all orb points"},magnet:{id:"magnet",label:"Chrono Magnet",color:"#ec4899",hex:15485081,durationMs:8500,desc:"Slows pace & pulls orbs closer"}},No={tilt:"Cyber Tilt",chase:"Chase Cam",high:"Tactical High"};function Cd(i){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,i),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);const s=new Yv(e);return s.needsUpdate=!0,s}function i_(i,e,t){const n=jt();let s=n.settings.snake3dMode||"arcade",r=n.settings.selectedSkin||"cyber-cyan",a=n.settings.cameraMode||"tilt";const o=n.settings.graphicsQuality!=="balanced",c=typeof window<"u"&&window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,d=n.settings.touchControls==="on"||n.settings.touchControls==="auto"&&c;function l(){return Ea.find(X=>X.id===r)||Ea[0]}function u(X=s){return jt().stats.snake3d.byMode[X]?.best||0}i.innerHTML=`
    <div class="snake3d-workspace">
      <div class="arena3d-shell">
        <div class="arena3d-viewport" id="arena3d-viewport">
          <div class="hud3d-top">
            <div class="hud3d-cluster">
              <div class="hud-pill">
                <span class="hud-pill-label">Score</span>
                <span class="hud-pill-val cyan" id="hud3d-score">0</span>
              </div>
              <div class="hud-pill">
                <span class="hud-pill-label">Best</span>
                <span class="hud-pill-val" id="hud3d-best">${u()}</span>
              </div>
              <div class="hud-pill">
                <span class="hud-pill-label">Length</span>
                <span class="hud-pill-val" id="hud3d-len">4</span>
              </div>
              <div class="hud-pill" id="hud3d-mode-pill" style="display:none;">
                <span class="hud-pill-label" id="hud3d-mode-label">Time</span>
                <span class="hud-pill-val gold" id="hud3d-mode-val">90.0s</span>
              </div>
            </div>

            <div class="hud3d-cluster">
              <button class="hud-action-btn" id="btn3d-camera" type="button" title="Cycle Camera (C)">
                <span class="icon icon-sm">${tt.camera}</span>
                <span id="btn3d-camera-label">${No[a]}</span>
              </button>
              <button class="hud-action-btn" id="btn3d-pause" type="button" title="Pause / Resume (Space)">
                <span class="icon icon-sm" id="btn3d-pause-icon">${tt.pause}</span>
              </button>
            </div>
          </div>

          <div class="hud3d-toast" id="hud3d-toast"></div>
          <div class="hud3d-powerups" id="hud3d-powerups"></div>

          <div class="arena3d-overlay" id="overlay3d">
            <div class="overlay3d-card">
              <div class="pill-tag pill-neon" style="margin-bottom:12px;" id="overlay3d-badge">${bi[s].badge}</div>
              <h2 class="overlay3d-title" id="overlay3d-title">SNAKE 3D ARENA</h2>
              <p class="overlay3d-sub" id="overlay3d-sub">${bi[s].shortDesc}</p>
              <div class="overlay3d-stats" id="overlay3d-stats" style="display:none;">
                <div class="overlay3d-stat"><span>Score</span><strong id="ov3d-score">0</strong></div>
                <div class="overlay3d-stat"><span>Length</span><strong id="ov3d-len">4</strong></div>
                <div class="overlay3d-stat"><span>Power-Ups</span><strong id="ov3d-pu">0</strong></div>
              </div>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button class="btn btn-neon" id="btn3d-start" type="button">
                  <span class="icon icon-sm">${tt.play}</span>
                  <span id="btn3d-start-text">Launch Arena</span>
                </button>
              </div>
              <p style="margin-top:14px;font-size:12px;color:var(--text-muted);">
                Arrows / WASD or Swipe &middot; C for Camera &middot; Space to Pause
              </p>
            </div>
          </div>
        </div>

        <div class="touch-dpad-3d ${d?"visible":""}" id="touch-dpad-3d">
          <div class="neon-dpad-grid">
            <span></span>
            <button class="neon-dpad-btn" data-dir3d="up" aria-label="Up" type="button"><span class="icon">${tt.arrowUp}</span></button>
            <span></span>
            <button class="neon-dpad-btn" data-dir3d="left" aria-label="Left" type="button"><span class="icon">${tt.arrowLeft}</span></button>
            <button class="neon-dpad-btn" data-dir3d="down" aria-label="Down" type="button"><span class="icon">${tt.arrowDown}</span></button>
            <button class="neon-dpad-btn" data-dir3d="right" aria-label="Right" type="button"><span class="icon">${tt.arrowRight}</span></button>
          </div>
        </div>
      </div>

      <aside class="side-panel">
        <div>
          <h1 class="panel-header-title">Snake 3D</h1>
          <p class="panel-header-sub">
            Collect glowing orbs, trigger power-ups, and beat your best score.
          </p>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Mode</span>
          </div>
          <div class="option-stack" id="mode3d-list"></div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Skin</span>
            <span class="panel-section-value" id="skin3d-active-name">${l().name}</span>
          </div>
          <div class="skin-swatch-grid" id="skin3d-list"></div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Power-Ups</span>
          </div>
          <div class="powerup-legend">
            <div class="powerup-legend-item">
              <span class="powerup-badge-icon" style="background:rgba(0,245,255,0.14);color:#00f5ff;border:1px solid rgba(0,245,255,0.36);">
                <span class="icon icon-sm">${tt.shield}</span>
              </span>
              <div><strong style="color:#e2e8f0">Shield</strong> &mdash; Absorbs 1 crash</div>
            </div>
            <div class="powerup-legend-item">
              <span class="powerup-badge-icon" style="background:rgba(251,191,36,0.14);color:#fbbf24;border:1px solid rgba(251,191,36,0.36);">
                <span class="icon icon-sm">${tt.zap}</span>
              </span>
              <div><strong style="color:#e2e8f0">Overdrive 2x</strong> &mdash; Double points</div>
            </div>
            <div class="powerup-legend-item">
              <span class="powerup-badge-icon" style="background:rgba(236,72,153,0.14);color:#ec4899;border:1px solid rgba(236,72,153,0.36);">
                <span class="icon icon-sm">${tt.magnet}</span>
              </span>
              <div><strong style="color:#e2e8f0">Magnet</strong> &mdash; Slows &amp; pulls orbs</div>
            </div>
          </div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Controls</span>
          </div>
          <div class="key-hints">
            <span><span class="kbd">WASD</span> / <span class="kbd">Arrows</span></span>
            <span><span class="kbd">C</span> Camera</span>
            <span><span class="kbd">Space</span> Pause</span>
            <span><span class="kbd">R</span> Restart</span>
          </div>
        </div>
      </aside>
    </div>
  `;const f=i.querySelector("#arena3d-viewport"),m=i.querySelector("#hud3d-score"),v=i.querySelector("#hud3d-best"),_=i.querySelector("#hud3d-len"),g=i.querySelector("#hud3d-mode-pill"),h=i.querySelector("#hud3d-mode-label"),y=i.querySelector("#hud3d-mode-val"),T=i.querySelector("#hud3d-powerups"),b=i.querySelector("#hud3d-toast"),D=i.querySelector("#overlay3d"),w=i.querySelector("#overlay3d-badge"),p=i.querySelector("#overlay3d-title"),I=i.querySelector("#overlay3d-sub"),E=i.querySelector("#overlay3d-stats"),S=i.querySelector("#ov3d-score"),L=i.querySelector("#ov3d-len"),$=i.querySelector("#ov3d-pu"),B=i.querySelector("#btn3d-start"),J=i.querySelector("#btn3d-start-text"),ne=i.querySelector("#btn3d-pause"),te=i.querySelector("#btn3d-pause-icon"),ce=i.querySelector("#btn3d-camera"),ee=i.querySelector("#btn3d-camera-label"),_e=i.querySelector("#mode3d-list"),we=i.querySelector("#skin3d-list"),De=i.querySelector("#skin3d-active-name"),Ee=new Wv;Ee.background=new St(329748),Ee.fog=new rl(329748,.022);const nt=new Vn(48,1,.1,140);nt.position.set(0,18,15.5),nt.lookAt(0,0,0);let Y=null,le=!1;try{Y=new Vv({antialias:o,powerPreference:"high-performance"}),Y.setPixelRatio(Math.min(window.devicePixelRatio||1,o?2:1.25)),Y.toneMapping=qd,Y.toneMappingExposure=1.15,f.insertBefore(Y.domElement,f.firstChild)}catch{return le=!0,p.textContent="WebGL Unavailable",I.textContent="Your browser does not have WebGL enabled. Try Classic Snake or enable hardware acceleration.",()=>{}}const Ve=new e_(3886458,.9);Ee.add(Ve);const Ce=new Kv(3718648,1973067,.85);Ee.add(Ce);const We=new Qv(14742270,1.1);We.position.set(10,22,12),Ee.add(We);const Xe=new ko(62975,o?5.2:3.2,11,1.5);Xe.position.set(0,1.4,0),Ee.add(Xe);const et=new ko(16755200,o?4.4:2.6,9,1.6);et.position.set(0,1.2,0),Ee.add(et);const Mt=new ko(15485081,0,9,1.6);Mt.position.set(0,1.5,0),Ee.add(Mt);const pt=new di({color:593696,metalness:.65,roughness:.28}),It=new kt(new ti(An+.6,.4,An+.6),pt);It.position.y=-.22,Ee.add(It);const R=new t_(An,An,62975,1516866);R.position.y=.005,R.material.transparent=!0,R.material.opacity=.55,Ee.add(R);const ge=new di({color:62975,emissive:51455,emissiveIntensity:.9,transparent:!0,opacity:.35,roughness:.2}),Te=new ti(An+.3,.55,.16),he=new ti(.16,.55,An+.3),Oe=[new kt(Te,ge),new kt(Te,ge),new kt(he,ge),new kt(he,ge)];Oe[0].position.set(0,.28,-Gn-.08),Oe[1].position.set(0,.28,Gn+.08),Oe[2].position.set(-Gn-.08,.28,0),Oe[3].position.set(Gn+.08,.28,0),Oe.forEach(X=>Ee.add(X));const Tt=new al(.24,.32,2.2,6),He=new di({color:1976635,emissive:62975,emissiveIntensity:.45,metalness:.8,roughness:.2}),A=new js(.45,.05,8,20),x=new Ti({color:62975}),z=[];[[-Gn-.2,-Gn-.2],[Gn+.2,-Gn-.2],[-Gn-.2,Gn+.2],[Gn+.2,Gn+.2]].forEach(([X,V])=>{const ae=new kt(Tt,He);ae.position.set(X,1,V),Ee.add(ae);const Ze=new kt(A,x);Ze.position.set(X,1.9,V),Ze.rotation.x=Math.PI/2,Ee.add(Ze),z.push(Ze)});const ie=o?260:110,se=new Float32Array(ie*3);for(let X=0;X<ie;X++){const V=16+Math.random()*28,ae=Math.random()*Math.PI*2;se[X*3]=Math.cos(ae)*V,se[X*3+1]=-6+Math.random()*18,se[X*3+2]=Math.sin(ae)*V}const Se=new hn;Se.setAttribute("position",new On(se,3));const de=new Rc({color:6809849,size:.22,transparent:!0,opacity:.55}),Z=new Sd(Se,de);Ee.add(Z);const mt=[],oe=new Wa(.3,.48,32);function Le(X,V,ae){const Ze=new Ti({color:ae,side:ni,transparent:!0,opacity:.9,blending:Pr,depthWrite:!1}),lt=new kt(oe,Ze);lt.rotation.x=-Math.PI/2,lt.position.set(X,.04,V),Ee.add(lt),mt.push({mesh:lt,age:0,maxAge:.65})}const Ye=o?360:160,Ke=new Float32Array(Ye*3),Ne=new Float32Array(Ye*3),ft=Array.from({length:Ye},()=>({alive:!1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}));let dt=0;const Et=new hn;Et.setAttribute("position",new On(Ke,3)),Et.setAttribute("color",new On(Ne,3));const O=Cd("rgba(255,255,255,0.9)"),fe=new Rc({size:.45,map:O,vertexColors:!0,transparent:!0,opacity:.95,blending:Pr,depthWrite:!1}),q=new Sd(Et,fe);Ee.add(q);function re(X,V,ae,Ze,lt=24,Dt=4.5,Ft=.65){const Re=new St(Ze),Ue=o?lt:Math.ceil(lt*.5);for(let _t=0;_t<Ue;_t++){const yt=ft[dt];dt=(dt+1)%Ye;const en=Math.random()*Math.PI*2,dn=Math.random()*Math.PI*.65,Bn=(.35+Math.random()*.85)*Dt;yt.alive=!0,yt.x=X+(Math.random()-.5)*.2,yt.y=V+(Math.random()-.5)*.2,yt.z=ae+(Math.random()-.5)*.2,yt.vx=Math.cos(en)*Math.sin(dn)*Bn,yt.vy=Math.cos(dn)*Bn*.85+1,yt.vz=Math.sin(en)*Math.sin(dn)*Bn,yt.life=Ft*(.65+Math.random()*.5),yt.maxLife=yt.life,yt.r=Re.r,yt.g=Re.g,yt.b=Re.b}}const be=new ti(.76,.56,.76),Me=new ti(.86,.66,.86),$e=new ll(.11,10,10),wt=new Ti({color:16777215}),vt=new di({color:10875900,emissive:62975,emissiveIntensity:1.05,metalness:.35,roughness:.18}),at=new di({color:741228,emissive:55807,emissiveIntensity:.78,metalness:.5,roughness:.22}),Zt=new Ci;Ee.add(Zt);const Ut=new Ci,Sn=new kt(Me,vt);Ut.add(Sn);const bn=new kt($e,wt),cn=new kt($e,wt);bn.position.set(-.22,.14,.38),cn.position.set(.22,.14,.38),Ut.add(bn,cn);const ai=new Mu({map:Cd("rgba(255,255,255,0.75)"),color:62975,transparent:!0,opacity:.72,blending:Pr,depthWrite:!1}),ue=new qv(ai);ue.scale.set(2.3,2.3,1),Ut.add(ue);const me=new kt(new cl(.88,1),new Ti({color:62975,wireframe:!0,transparent:!0,opacity:.75}));me.visible=!1,Ut.add(me);const P=new kt(new js(1.15,.04,8,28),new Ti({color:15485081,transparent:!0,opacity:.75}));P.rotation.x=Math.PI/2,P.visible=!1,Ut.add(P),Zt.add(Ut);const fn=[];function oi(X){for(;fn.length<X;){const V=new kt(be,at);Zt.add(V),fn.push(V)}for(let V=0;V<fn.length;V++)fn[V].visible=V<X}const Wn=new Ci,Yt=new kt(new Va(.38,1),new di({color:16707722,emissive:16747520,emissiveIntensity:1.4,metalness:.2,roughness:.1})),Di=new kt(new js(.55,.04,8,24),new Ti({color:16498468,transparent:!0,opacity:.8}));Di.rotation.x=Math.PI/2,Wn.add(Yt,Di),Ee.add(Wn);const Mn=new Ci,pi=new kt(new Va(.45,0),new di({color:10875900,emissive:62975,emissiveIntensity:1.4,roughness:.15})),C=new kt(new ol(.44,0),new di({color:16707722,emissive:16498468,emissiveIntensity:1.4,roughness:.15})),k=new kt(new js(.36,.13,12,24),new di({color:16361684,emissive:15485081,emissiveIntensity:1.4,roughness:.15})),W=new kt(new Wa(.46,.62,24),new Ti({color:62975,side:ni,transparent:!0,opacity:.75}));W.rotation.x=-Math.PI/2,W.position.y=-.45,Mn.add(pi,C,k,W),Mn.visible=!1,Ee.add(Mn);const H=new Ci;Ee.add(H);const F=new ti(.86,1.35,.86),pe=new di({color:2756646,emissive:16007006,emissiveIntensity:.85,metalness:.7,roughness:.2});let ye=[];function Ge(){for(;H.children.length>0;)H.remove(H.children[0]);ye.forEach(X=>{const V=new kt(F,pe);V.position.set(ve(X.x),.68,ve(X.y)),H.add(V)})}function ze(X){r=X;const V=l();vt.color.set(V.head),vt.emissive.set(V.emissive),at.color.set(V.secondary),at.emissive.set(V.primary),Xe.color.set(V.primary),ge.color.set(V.primary),ge.emissive.set(V.emissive),He.emissive.set(V.primary),x.color.set(V.primary),ai.color.set(V.primary)}function ve(X){return X-n_}let Ae=[],Fe=[],Qe={x:1,y:0},ot=[],it={x:13,y:9},Rt=null,Je={},Ie={shield:0,overdrive:0,magnet:0},Ht=0,ct=0,Lt="ready",mn=0,Qt=0,ci=0,Ct=0,Ot=0,$n=0,Gt=90,Kt=1,En=0,Tn=0,dr=null,Zi=0,Wr=performance.now();function mi(X,V="#00f5ff"){b.textContent=X,b.style.borderColor=V,b.classList.add("show"),clearTimeout(dr),dr=setTimeout(()=>b.classList.remove("show"),1700)}function qn(){let X=s==="blitz"?.118:.138;const V=Math.min(.055,ct*.0022);let ae=Math.max(.072,X-V);return Je.magnet&&performance.now()<Je.magnet&&(ae*=1.24),ae}function Ji(X=0){const V=new Set(Ae.map(lt=>`${lt.x},${lt.y}`));ye.forEach(lt=>V.add(`${lt.x},${lt.y}`)),it&&V.add(`${it.x},${it.y}`),Rt&&V.add(`${Rt.x},${Rt.y}`);const ae=Ae[0]||{x:9,y:9},Ze=[];for(let lt=0;lt<An;lt++)for(let Dt=0;Dt<An;Dt++)V.has(`${Dt},${lt}`)||X>0&&Math.abs(Dt-ae.x)+Math.abs(lt-ae.y)<X||Ze.push({x:Dt,y:lt});return Ze.length?Ze[Math.floor(Math.random()*Ze.length)]:null}function ur(){if(ye.length>=14)return;const X=Ji(4);X&&(ye.push(X),Ge(),re(ve(X.x),.7,ve(X.y),16007006,18,3.5,.55))}function $r(X){const V=Ji(3);if(!V)return;const ae=Object.keys(Ma),Ze=ae[Math.floor(Math.random()*ae.length)];Rt={type:Ze,x:V.x,y:V.y,expiresAt:X+13e3};const lt=Ma[Ze];Mn.visible=!0,Mn.position.set(ve(V.x),.6,ve(V.y)),pi.visible=Ze==="shield",C.visible=Ze==="overdrive",k.visible=Ze==="magnet",W.material.color.setHex(lt.hex),Mt.color.setHex(lt.hex),Mt.position.set(ve(V.x),1.3,ve(V.y)),Mt.intensity=o?4.2:2.6,Le(ve(V.x),ve(V.y),lt.hex)}function bs(){Rt=null,Mn.visible=!1,Mt.intensity=0}function Zn(){const X=Math.max(u(),Ht);m.textContent=Ht.toLocaleString(),v.textContent=X.toLocaleString(),_.textContent=String(Ae.length),s==="blitz"?(g.style.display="flex",h.textContent=Kt>1?`Time · x${Kt}`:"Time",y.textContent=`${Math.max(0,Gt).toFixed(1)}s`,y.className=`hud-pill-val ${Gt<=12?"danger":"gold"}`):s==="maze"?(g.style.display="flex",h.textContent="Monoliths",y.textContent=String(ye.length),y.className="hud-pill-val gold"):g.style.display="none",te.innerHTML=Lt==="paused"?tt.play:tt.pause}function hr(X){let V="";for(const[ae,Ze]of Object.entries(Je)){const lt=Ze-X;if(lt<=0){delete Je[ae];continue}const Dt=Ma[ae],Ft=Math.max(0,Math.min(100,lt/Dt.durationMs*100));V+=`
        <div class="powerup-active-chip" style="--pu-color:${Dt.color}">
          <div class="powerup-active-row">
            <span style="color:${Dt.color}">${Dt.label}</span>
            <span style="font-family:var(--font-mono)">${(lt/1e3).toFixed(1)}s</span>
          </div>
          <div class="powerup-bar-track">
            <div class="powerup-bar-fill" style="width:${Ft}%"></div>
          </div>
        </div>
      `}T.innerHTML=V,me.visible=!!Je.shield,P.visible=!!Je.magnet}function gi(X="ready"){if(Ae=[{x:7,y:9},{x:6,y:9},{x:5,y:9},{x:4,y:9}],Fe=Ae.map(V=>({...V})),Qe={x:1,y:0},ot=[],Ht=0,ct=0,Kt=1,Gt=90,Je={},Ie={shield:0,overdrive:0,magnet:0},bs(),ye=[],s==="maze")for(let V=0;V<4;V++)ur();else Ge();it=Ji(2)||{x:13,y:9},Wn.position.set(ve(it.x),.55,ve(it.y)),et.position.set(ve(it.x),1.25,ve(it.y)),Ct=0,$n=0,Lt=X,Qt=0,mn=performance.now(),Ot=mn+7500,Zn(),hr(performance.now()),oi(Ae.length-1),X==="ready"?(w.textContent=bi[s].badge,p.textContent=bi[s].label.toUpperCase(),I.textContent=bi[s].shortDesc,E.style.display="none",J.textContent="Launch Arena",D.classList.remove("hidden"),ke.stopAmbient3D()):X==="playing"&&(D.classList.add("hidden"),ke.play3DStart(),ke.startAmbient3D())}function Ms(){if(Lt==="ready"||Lt==="gameover"){gi("playing");return}if(Lt==="playing")Lt="paused",ci=performance.now(),w.textContent="PAUSED",p.textContent="ARENA PAUSED",I.textContent="Take a breather — your glow stays warm.",E.style.display="grid",S.textContent=Ht.toLocaleString(),L.textContent=String(Ae.length),$.textContent=String(Ie.shield+Ie.overdrive+Ie.magnet),J.textContent="Resume Arena",D.classList.remove("hidden"),Zn(),ke.playUiClick();else if(Lt==="paused"){Lt="playing";const X=performance.now()-ci;Qt+=X;for(const V of Object.keys(Je))Je[V]+=X;Rt&&(Rt.expiresAt+=X),Ot+=X,D.classList.add("hidden"),Zn(),ke.playUiClick()}}function Fn(X,V){if(Lt==="ready"&&gi("playing"),Lt!=="playing")return;const ae=ot.length?ot[ot.length-1]:Qe;X===-ae.x&&V===-ae.y||X===ae.x&&V===ae.y||ot.length<2&&(ot.push({x:X,y:V}),ke.play3DTurn())}function M(X="SYSTEM CRASH"){Lt="gameover",Tn=.65,ke.play3DGameOver(),ke.stopAmbient3D();const V=Ae[0];V&&(re(ve(V.x),.6,ve(V.y),l().primary,75,7.2,.95),Le(ve(V.x),ve(V.y),16007006));const ae=Math.max(1,(performance.now()-mn-Qt)/1e3),Ze=Oa({game:"snake3d",subMode:s,score:Ht,length:Ae.length,foodEaten:ct,durationSec:ae,skin:r,powerUps:Ie});je(),Zn(),t&&t();const lt=Ie.shield+Ie.overdrive+Ie.magnet;w.textContent=Ze.isNewBest&&Ht>0?"NEW RECORD!":bi[s].badge,p.textContent=Ze.isNewBest&&Ht>0?"NEW 3D HIGH SCORE!":X,I.textContent=`Best in ${bi[s].label}: ${u().toLocaleString()} PTS`,E.style.display="grid",S.textContent=Ht.toLocaleString(),L.textContent=String(Ae.length),$.textContent=String(lt),J.textContent="Play Again",D.classList.remove("hidden")}function G(X,V){if(Je.shield&&X<Je.shield){delete Je.shield,$n=X+1300,Tn=.38,ke.play3DShieldBreak();const ae=Ae[0];if(re(ve(ae.x),.6,ve(ae.y),62975,60,6.5,.85),Le(ve(ae.x),ve(ae.y),62975),mi("AEGIS SHIELD ABSORBED IMPACT!","#00f5ff"),V){const lt=[{x:-Qe.y,y:Qe.x},{x:Qe.y,y:-Qe.x}].find(Dt=>{const Ft=ae.x+Dt.x,Re=ae.y+Dt.y;return Ft>=0&&Ft<An&&Re>=0&&Re<An});lt&&(Qe=lt,ot=[])}return!1}if(s==="blitz"&&Gt>6){if(Gt=Math.max(0,Gt-5),Kt=1,$n=X+1400,Tn=.4,ke.play3DShieldBreak(),mi("BLITZ GLITCH: -5.0s PENALTY","#fb7185"),Ae.length>4&&Ae.splice(-2),V){const ae=Math.floor(An/2),Ze=Math.floor(An/2);Ae=Ae.map((lt,Dt)=>({x:ae-Dt,y:Ze})),Fe=Ae.map(lt=>({...lt})),Qe={x:1,y:0},ot=[]}return Zn(),!1}return M("ARENA CRASH"),!0}function j(X){Fe=Ae.map(Re=>({...Re})),ot.length&&(Qe=ot.shift());const V=Ae[0];let ae=V.x+Qe.x,Ze=V.y+Qe.y;if(ae<0||ae>=An||Ze<0||Ze>=An){G(X,!0);return}const lt=X<$n;if(!lt&&ye.some(Re=>Re.x===ae&&Re.y===Ze)&&G(X,!1))return;if(Je.magnet&&X<Je.magnet){const Re=Math.abs(it.x-ae)+Math.abs(it.y-Ze);if(Re>0&&Re<=5){const Ue=it.x===ae?0:it.x>ae?-1:1,_t=it.y===Ze?0:it.y>Ze?-1:1,yt=it.x+Ue,en=it.y+_t;ye.some(Bn=>Bn.x===yt&&Bn.y===en)||(it.x=yt,it.y=en)}}const Dt=ae===it.x&&Ze===it.y;if(!lt){const Re=Dt?Ae.length:Ae.length-1;for(let Ue=0;Ue<Re;Ue++)if(Ae[Ue].x===ae&&Ae[Ue].y===Ze){if(G(X,!1))return;break}}if(Ae.unshift({x:ae,y:Ze}),Dt){ct+=1,X-En<4e3?Kt=Math.min(5,Kt+1):Kt=1,En=X;const Re=Je.overdrive&&X<Je.overdrive?2:1,Ue=s==="blitz"?Kt:1,_t=20*Re*Ue;Ht+=_t,s==="blitz"&&(Gt=Math.min(99,Gt+2));const yt=ve(ae),en=ve(Ze);re(yt,.55,en,Re>1?16498468:l().primary,36,5.2,.72),Le(yt,en,Re>1?16498468:16758531),ke.play3DEat(Kt),Re>1?mi(`+${_t} OVERDRIVE 2X!`,"#fbbf24"):Kt>=3&&mi(`COMBO x${Kt} (+${_t})`,"#00f5ff"),s==="maze"&&ct%3===0&&ur();const dn=Ji(1);if(!dn){Ht+=1e3,M("ARENA CONQUERED!");return}it=dn,oi(Ae.length-1)}else Ae.pop();if(Rt&&ae===Rt.x&&Ze===Rt.y){const Re=Ma[Rt.type];Je[Re.id]=X+Re.durationMs,Ie[Re.id]=(Ie[Re.id]||0)+1,Ht+=35;const Ue=ve(ae),_t=ve(Ze);re(Ue,.6,_t,Re.hex,52,6,.85),Le(Ue,_t,Re.hex),ke.play3DPowerUp(Re.id),mi(`${Re.label.toUpperCase()} ACTIVATED!`,Re.color),bs(),Ot=X+11e3+Math.random()*4e3}Rt&&X>=Rt.expiresAt?(bs(),Ot=X+8e3):!Rt&&X>=Ot&&$r(X);const Ft=Ae[Ae.length-1];Ft&&re(ve(Ft.x),.3,ve(Ft.y),Je.overdrive?16498468:l().primary,o?4:2,1.4,.35),Zn()}function Q(){const X=Math.max(1,f.clientWidth),V=Math.max(1,f.clientHeight);nt.aspect=X/V,nt.updateProjectionMatrix(),Y.setSize(X,V,!1)}const U=new ResizeObserver(Q);U.observe(f),Q();function Be(X){const V=Math.min(.05,Math.max(.001,(X-Wr)/1e3));Wr=X;const ae=X*.001;if(Lt==="playing"){s==="blitz"&&(Gt-=V,Gt<=0&&(Gt=0,Zn(),M("BLITZ TIME UP!")));const Re=qn();for(Ct+=V;Ct>=Re&&Lt==="playing";)Ct-=Re,j(X);hr(X),s==="blitz"&&Zn()}const Ze=Lt==="playing"?Math.min(1,Ct/qn()):1;if(Ae.length>0){const Re=Ae[0],Ue=Fe[0]||Re,_t=Yr.lerp(ve(Ue.x),ve(Re.x),Ze),yt=Yr.lerp(ve(Ue.y),ve(Re.y),Ze);Ut.position.set(_t,.36+Math.sin(ae*6)*.03,yt);const en=Math.atan2(Qe.x,Qe.y);if(Ut.rotation.y=en,Xe.position.set(_t,1.45,yt),Xe.intensity=(Je.overdrive?7.2:o?5.2:3.2)+Math.sin(ae*7)*.5,me.visible&&(me.rotation.y=ae*2.2,me.rotation.x=ae*1.4),P.visible){const Xn=.85+.35*Math.sin(ae*6);P.scale.set(Xn,Xn,1)}vt.emissiveIntensity=Je.overdrive?1.85:1.05,at.emissiveIntensity=Je.overdrive?1.25:.78;for(let Xn=1;Xn<Ae.length;Xn++){const fr=fn[Xn-1];if(!fr)continue;const gn=Ae[Xn],Dn=Fe[Xn]||gn,li=Yr.lerp(ve(Dn.x),ve(gn.x),Ze),Qi=Yr.lerp(ve(Dn.y),ve(gn.y),Ze),Es=1-Xn/Math.max(2,Ae.length)*.34;fr.position.set(li,.31+Math.sin(ae*5-Xn*.45)*.025,Qi),fr.scale.set(Es,Es,Es)}const dn=Tn>.01?(Math.random()-.5)*Tn:0,Bn=Tn>.01?(Math.random()-.5)*Tn:0;Tn=Math.max(0,Tn-V*1.8);const Ii=new N,Ui=new N;a==="chase"?(Ii.set(_t*.55+dn,11.2+Bn,yt*.55+11.5),Ui.set(_t*.45,0,yt*.45)):a==="high"?(Ii.set(dn,23.5+Bn,4.8),Ui.set(0,0,.4)):(Ii.set(_t*.22+dn,16.5+Bn,14.8+yt*.14),Ui.set(_t*.14,0,yt*.14)),nt.position.lerp(Ii,1-Math.exp(-V*4.5)),nt.lookAt(Ui)}const lt=ve(it.x),Dt=ve(it.y);if(Wn.position.lerp(new N(lt,.58+Math.sin(ae*4)*.14,Dt),.28),Yt.rotation.y=ae*2.1,Yt.rotation.x=ae*1.3,Di.rotation.z=-ae*1.8,et.position.set(Wn.position.x,1.3,Wn.position.z),et.intensity=(o?4.4:2.6)+Math.sin(ae*6)*.7,Mn.visible){Mn.position.y=.65+Math.sin(ae*4.5)*.16,pi.rotation.y=ae*2.4,C.rotation.y=ae*2.4,C.rotation.x=ae*1.6,k.rotation.y=ae*2.8,k.rotation.x=Math.sin(ae*2)*.4;const Re=.9+Math.sin(ae*5)*.15;W.scale.set(Re,Re,1)}z.forEach((Re,Ue)=>{Re.position.y=1.75+Math.sin(ae*2.5+Ue)*.16}),Z.rotation.y=ae*.025;for(let Re=mt.length-1;Re>=0;Re--){const Ue=mt[Re];Ue.age+=V;const _t=Ue.age/Ue.maxAge;if(_t>=1)Ee.remove(Ue.mesh),Ue.mesh.material.dispose(),mt.splice(Re,1);else{const yt=1+_t*9.5;Ue.mesh.scale.set(yt,yt,1),Ue.mesh.material.opacity=(1-_t)*.85}}let Ft=!1;for(let Re=0;Re<Ye;Re++){const Ue=ft[Re];if(!Ue.alive){Ke[Re*3+1]>-900&&(Ke[Re*3+1]=-999,Ft=!0);continue}if(Ue.life-=V,Ue.life<=0){Ue.alive=!1,Ke[Re*3+1]=-999,Ft=!0;continue}Ue.vy-=5.8*V,Ue.x+=Ue.vx*V,Ue.y=Math.max(.05,Ue.y+Ue.vy*V),Ue.z+=Ue.vz*V;const _t=Ue.life/Ue.maxLife;Ke[Re*3]=Ue.x,Ke[Re*3+1]=Ue.y,Ke[Re*3+2]=Ue.z,Ne[Re*3]=Ue.r*_t,Ne[Re*3+1]=Ue.g*_t,Ne[Re*3+2]=Ue.b*_t,Ft=!0}Ft&&(Et.attributes.position.needsUpdate=!0,Et.attributes.color.needsUpdate=!0),Y.render(Ee,nt),Zi=requestAnimationFrame(Be)}function je(){const X=jt().stats.snake3d.byMode;_e.innerHTML=Object.values(bi).map(V=>{const ae=X[V.id]?.best||0;return`
          <button class="choice-card ${V.id===s?"active-neon":""}" data-mode3d="${V.id}" type="button">
            <div class="choice-main">
              <span class="choice-title">${V.label}</span>
              <span class="choice-sub">${V.badge}</span>
            </div>
            <div class="choice-meta">BEST ${ae}</div>
          </button>
        `}).join(""),_e.querySelectorAll("[data-mode3d]").forEach(V=>{V.addEventListener("click",()=>{const ae=V.dataset.mode3d;ae!==s&&(ke.playUiClick(),s=ae,Jt({snake3dMode:ae}),gi("ready"),je())})})}function st(){const X=l();De&&(De.textContent=X.name),we.innerHTML=Ea.map(V=>{const ae=`linear-gradient(135deg, ${V.swatch[0]}, ${V.swatch[1]} 58%, ${V.swatch[2]})`;return`
        <button
          class="skin-swatch-btn ${V.id===r?"active":""}"
          style="--skin-color:${V.primary}"
          data-skin="${V.id}"
          type="button"
          title="${V.name} — ${V.tagline}"
          aria-label="${V.name} skin"
        >
          <span class="skin-swatch-core" style="background:${ae};box-shadow:0 0 12px ${V.primary}66;"></span>
        </button>
      `}).join(""),we.querySelectorAll("[data-skin]").forEach(V=>{V.addEventListener("click",()=>{const ae=V.dataset.skin;ke.playUiClick(),ze(ae),Jt({selectedSkin:ae}),st(),mi(`SKIN: ${l().name.toUpperCase()}`,l().primary)})})}function rt(){const X=["tilt","chase","high"];a=X[(X.indexOf(a)+1)%X.length],Jt({cameraMode:a}),ee.textContent=No[a],ke.playUiClick(),mi(`CAMERA: ${No[a].toUpperCase()}`,"#00f5ff")}function ut(X){["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(X.key)&&X.preventDefault();const V=X.key.toLowerCase();V==="arrowup"||V==="w"?Fn(0,-1):V==="arrowdown"||V==="s"?Fn(0,1):V==="arrowleft"||V==="a"?Fn(-1,0):V==="arrowright"||V==="d"?Fn(1,0):X.key===" "?Ms():V==="r"?gi("playing"):V==="c"&&rt()}let At=0,$t=0;function pn(X){X.touches.length&&(At=X.touches[0].clientX,$t=X.touches[0].clientY)}function ln(X){if(!X.changedTouches.length)return;const V=X.changedTouches[0].clientX-At,ae=X.changedTouches[0].clientY-$t;Math.hypot(V,ae)<24||(Math.abs(V)>Math.abs(ae)?Fn(V>0?1:-1,0):Fn(0,ae>0?1:-1))}return f.addEventListener("touchstart",pn,{passive:!0}),f.addEventListener("touchend",ln,{passive:!0}),window.addEventListener("keydown",ut),B.addEventListener("click",Ms),ne.addEventListener("click",()=>{(Lt==="playing"||Lt==="paused")&&Ms()}),ce.addEventListener("click",rt),i.querySelectorAll("[data-dir3d]").forEach(X=>{X.addEventListener("pointerdown",V=>{V.preventDefault();const ae=X.dataset.dir3d;ae==="up"?Fn(0,-1):ae==="down"?Fn(0,1):ae==="left"?Fn(-1,0):ae==="right"&&Fn(1,0)})}),ze(r),je(),st(),gi("ready"),Zi=requestAnimationFrame(Be),()=>{cancelAnimationFrame(Zi),clearTimeout(dr),ke.stopAmbient3D(),window.removeEventListener("keydown",ut),f.removeEventListener("touchstart",pn),f.removeEventListener("touchend",ln),U.disconnect(),Y&&!le&&(Ee.traverse(X=>{X.geometry&&X.geometry.dispose(),X.material&&(Array.isArray(X.material)?X.material.forEach(V=>V.dispose()):X.material.dispose())}),Y.dispose())}}class s_{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return r_(e).buffer}}function r_(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Au(i){return new a_(i).unpack()}function wu(i){const e=new o_,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class a_{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,s="",r,a;for(;n<e;)r=t[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(a=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*a}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class o_{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),a=2**32,o=t<<31|n+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const a=t[r];if(e.hasOwnProperty(a)){this.pack(a);const o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new s_,this._textEncoder=new TextEncoder}}let Ru=!0,Pu=!0;function Rr(i,e,t){const n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function ys(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){dl("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==e)return r.apply(this,arguments);const d=l=>{const u=t(l);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,d),r.apply(this,[o,d])};const a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(c))return a.apply(this,arguments);const d=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,d])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function c_(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Ru=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function l_(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Pu=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function dl(){if(typeof window=="object"){if(Ru)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ul(i,e){Pu&&console.warn(i+" is deprecated, please use "+e+" instead.")}function d_(i){const e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Rr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Rr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Rr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Rr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Ad(i){return Object.prototype.toString.call(i)==="[object Object]"}function Lu(i){return Ad(i)?Object.keys(i).reduce(function(e,t){const n=Ad(i[t]),s=n?Lu(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Lc(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Lc(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Lc(i,i.get(s),t)})}))}function wd(i,e,t){const n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&Lc(i,o,s)})}),s}const Rd=dl;function Du(i,e){if(e.version>=64)return;const t=i&&i.navigator;if(!t.mediaDevices)return;const n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;const c={};return Object.keys(o).forEach(d=>{if(d==="require"||d==="advanced"||d==="mediaSource")return;const l=typeof o[d]=="object"?o[d]:{ideal:o[d]};l.exact!==void 0&&typeof l.exact=="number"&&(l.min=l.max=l.exact);const u=function(f,m){return f?f+m.charAt(0).toUpperCase()+m.slice(1):m==="deviceId"?"sourceId":m};if(l.ideal!==void 0){c.optional=c.optional||[];let f={};typeof l.ideal=="number"?(f[u("min",d)]=l.ideal,c.optional.push(f),f={},f[u("max",d)]=l.ideal,c.optional.push(f)):(f[u("",d)]=l.ideal,c.optional.push(f))}l.exact!==void 0&&typeof l.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",d)]=l.exact):["min","max"].forEach(f=>{l[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,d)]=l[f])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(e.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){const d=function(l,u,f){u in l&&!(f in l)&&(l[f]=l[u],delete l[u])};o=JSON.parse(JSON.stringify(o)),d(o.audio,"autoGainControl","googAutoGainControl"),d(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let d=o.video.facingMode;d=d&&(typeof d=="object"?d:{ideal:d});const l=e.version<66;if(d&&(d.exact==="user"||d.exact==="environment"||d.ideal==="user"||d.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!l)){delete o.video.facingMode;let u;if(d.exact==="environment"||d.ideal==="environment"?u=["back","rear"]:(d.exact==="user"||d.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(v=>v.kind==="videoinput");let m=f.find(v=>u.some(_=>v.label.toLowerCase().includes(_)));return!m&&f.length&&u.includes("back")&&(m=f[f.length-1]),m&&(o.video.deviceId=d.exact?{exact:m.deviceId}:{ideal:m.deviceId}),o.video=n(o.video),Rd("chrome: "+JSON.stringify(o)),c(o)})}o.video=n(o.video)}return Rd("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,d){s(o,l=>{t.webkitGetUserMedia(l,c,u=>{d&&d(r(u))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){const o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,d=>o(d).then(l=>{if(d.audio&&!l.getAudioTracks().length||d.video&&!l.getVideoTracks().length)throw l.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return l},l=>Promise.reject(r(l))))}}}function Iu(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Uu(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};const o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};const o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ys(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function ku(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,c){let d=s.apply(this,arguments);return d||(d=e(this,o),this._senders.push(d)),d};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);const c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(e(this,a))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{const o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Nu(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){const a=this;return this._pc.getStats().then(o=>wd(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),ys(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(a=>wd(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Ou(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(d=>{if(this.getSenders().find(u=>u.track===d))throw new DOMException("Track already exists.","InvalidAccessError")});const o=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(d=>o.indexOf(d)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{const c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Fu(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Ou(i);const t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const l=t.apply(this);return this._reverseStreams=this._reverseStreams||{},l.map(u=>this._reverseStreams[u.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(l){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},l.getTracks().forEach(u=>{if(this.getSenders().find(m=>m.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[l.id]){const u=new i.MediaStream(l.getTracks());this._streams[l.id]=u,this._reverseStreams[u.id]=l,l=u}n.apply(this,[l])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(l){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[l.id]||l]),delete this._reverseStreams[this._streams[l.id]?this._streams[l.id].id:l.id],delete this._streams[l.id]},i.RTCPeerConnection.prototype.addTrack=function(l,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===l))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===l))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const v=this._streams[u.id];if(v)v.addTrack(l),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new i.MediaStream([l]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===l)};function r(d,l){let u=l.sdp;return Object.keys(d._reverseStreams||[]).forEach(f=>{const m=d._reverseStreams[f],v=d._streams[m.id];u=u.replace(new RegExp(v.id,"g"),m.id)}),new RTCSessionDescription({type:l.type,sdp:u})}function a(d,l){let u=l.sdp;return Object.keys(d._reverseStreams||[]).forEach(f=>{const m=d._reverseStreams[f],v=d._streams[m.id];u=u.replace(new RegExp(m.id,"g"),v.id)}),new RTCSessionDescription({type:l.type,sdp:u})}["createOffer","createAnswer"].forEach(function(d){const l=i.RTCPeerConnection.prototype[d],u={[d](){const f=arguments;return arguments.length&&typeof arguments[0]=="function"?l.apply(this,[v=>{const _=r(this,v);f[0].apply(null,[_])},v=>{f[1]&&f[1].apply(null,v)},arguments[2]]):l.apply(this,arguments).then(v=>r(this,v))}};i.RTCPeerConnection.prototype[d]=u[d]});const o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const d=c.get.apply(this);return d.type===""?d:r(this,d)}}),i.RTCPeerConnection.prototype.removeTrack=function(l){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!l._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(l._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(m=>{this._streams[m].getTracks().find(_=>l.track===_)&&(f=this._streams[m])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(l.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Dc(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Bu(i,e){e.version>102||ys(i,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const Pd=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Bu,shimAddTrackRemoveTrack:Fu,shimAddTrackRemoveTrackWithNative:Ou,shimGetSendersWithDtmf:ku,shimGetUserMedia:Du,shimMediaStream:Iu,shimOnTrack:Uu,shimPeerConnection:Dc,shimSenderReceiverGetStats:Nu},Symbol.toStringTag,{value:"Module"}));function zu(i,e){const t=i&&i.navigator;if(!t.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,a){ul("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){const a=n.prototype.getSettings;n.prototype.getSettings=function(){const o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){const a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function u_(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Hu(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ic(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function Gu(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!a)try{c.forEach(d=>{d.type=t[d.type]||d.type})}catch(d){if(d.name!=="TypeError")throw d;c.forEach((l,u)=>{c.set(u,Object.assign({},l,{type:t[l.type]||l.type}))})}return c}).then(a,o)}}function Vu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Wu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),ys(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function $u(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){ul("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function qu(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Xu(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const a=t.apply(this,arguments);if(r){const{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function ju(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;const t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Yu(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Ku(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Ld=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Xu,shimCreateAnswer:Ku,shimCreateOffer:Yu,shimGetDisplayMedia:u_,shimGetParameters:ju,shimGetStats:Gu,shimGetUserMedia:zu,shimOnTrack:Hu,shimPeerConnection:Ic,shimRTCDataChannel:qu,shimReceiverGetStats:Wu,shimRemoveStream:$u,shimSenderGetStats:Vu},Symbol.toStringTag,{value:"Module"}));function Zu(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Ju(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),e.apply(n,arguments)}}}function Qu(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(d,l){const u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return l?(f.then(d,l),Promise.resolve()):f},e.createAnswer=function(d,l){const u=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[u]);return l?(f.then(d,l),Promise.resolve()):f};let o=function(c,d,l){const u=s.apply(this,[c]);return l?(u.then(d,l),Promise.resolve()):u};e.setLocalDescription=o,o=function(c,d,l){const u=r.apply(this,[c]);return l?(u.then(d,l),Promise.resolve()):u},e.setRemoteDescription=o,o=function(c,d,l){const u=a.apply(this,[c]);return l?(u.then(d,l),Promise.resolve()):u},e.addIceCandidate=o}function eh(i){const e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(th(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function th(i){return i&&i.video!==void 0?Object.assign({},i,{video:Lu(i.video)}):i}function nh(i){if(!i.RTCPeerConnection)return;const e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(ul("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function ih(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function sh(i){const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function rh(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Dd=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:rh,shimCallbacksAPI:Qu,shimConstraints:th,shimCreateOfferLegacy:sh,shimGetUserMedia:eh,shimLocalStreamsAPI:Zu,shimRTCIceServerUrls:nh,shimRemoteStreamsAPI:Ju,shimTrackEventTransceiver:ih},Symbol.toStringTag,{value:"Module"}));function h_(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Oo={exports:{}},Id;function f_(){return Id||(Id=1,(function(i){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(s=>s.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const s=t.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const r=t.type;return n.push("typ"),n.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const s=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(s!==1?"/"+s:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},s=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[a,...o]=s[r].trim().split("=");n[a.trim()]=o.length?o.join("="):void 0}return n},e.writeFmtp=function(t){let n="",s=t.payloadType;if(t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(a=>{t.parameters[a]!==void 0?r.push(a+"="+t.parameters[a]):r.push(a)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",s=t.payloadType;return t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),s={ssrc:parseInt(t.substring(7,n),10)},r=t.indexOf(":",n);return r>-1?(s.attribute=t.substring(n+1,r),s.value=t.substring(r+1)):s.attribute=t.substring(n+1),s},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let s="a=setup:"+n+`\r
`;return t.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const s=e.matchPrefix(t+n,"a=ice-ufrag:")[0],r=e.matchPrefix(t+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");n.profile=r[2];for(let o=3;o<r.length;o++){const c=r[o],d=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(d){const l=e.parseRtpMap(d),u=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(l.parameters=u.length?e.parseFmtp(u[0]):{},l.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),n.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(l.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(o=>{n.headerExtensions.push(e.parseExtmap(o))});const a=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(o=>{a.forEach(c=>{o.rtcpFeedback.find(l=>l.type===c.type&&l.parameter===c.parameter)||o.rtcpFeedback.push(c)})}),n},e.writeRtpDescription=function(t,n){let s="";s+="m="+t+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(a=>a.preferredPayloadType!==void 0?a.preferredPayloadType:a.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(a=>{s+=e.writeRtpMap(a),s+=e.writeFmtp(a),s+=e.writeRtcpFb(a)});let r=0;return n.codecs.forEach(a=>{a.maxptime>r&&(r=a.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(a=>{s+=e.writeExtmap(a)}),s},e.parseRtpEncodingParameters=function(t){const n=[],s=e.parseRtpParameters(t),r=s.fecMechanisms.indexOf("RED")!==-1,a=s.fecMechanisms.indexOf("ULPFEC")!==-1,o=e.matchPrefix(t,"a=ssrc:").map(f=>e.parseSsrcMedia(f)).filter(f=>f.attribute==="cname"),c=o.length>0&&o[0].ssrc;let d;const l=e.matchPrefix(t,"a=ssrc-group:FID").map(f=>f.substring(17).split(" ").map(v=>parseInt(v,10)));l.length>0&&l[0].length>1&&l[0][0]===c&&(d=l[0][1]),s.codecs.forEach(f=>{if(f.name.toUpperCase()==="RTX"&&f.parameters.apt){let m={ssrc:c,codecPayloadType:parseInt(f.parameters.apt,10)};c&&d&&(m.rtx={ssrc:d}),n.push(m),r&&(m=JSON.parse(JSON.stringify(m)),m.fec={ssrc:c,mechanism:a?"red+ulpfec":"red"},n.push(m))}}),n.length===0&&c&&n.push({ssrc:c});let u=e.matchPrefix(t,"b=");return u.length&&(u[0].indexOf("b=TIAS:")===0?u=parseInt(u[0].substring(7),10):u[0].indexOf("b=AS:")===0?u=parseInt(u[0].substring(5),10)*1e3*.95-2e3*8:u=void 0,n.forEach(f=>{f.maxBitrate=u})),n},e.parseRtcpParameters=function(t){const n={},s=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const a=e.matchPrefix(t,"a=rtcp-mux");return n.mux=a.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const s=e.matchPrefix(t,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),s=e.matchPrefix(t,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const a=e.matchPrefix(t,"a=sctp-port:");if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const o=e.matchPrefix(t,"a=sctpmap:");if(o.length>0){const c=o[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,n){let s=[];return t.protocol!=="DTLS/SCTP"?s=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,s){let r;const a=n!==void 0?n:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=e})(Oo)),Oo.exports}var ah=f_();const Js=h_(ah),p_=xh({__proto__:null,default:Js},[ah]);function La(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new e(n),r=Js.parseCandidate(n.candidate);for(const a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,ys(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Uc(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||ys(i,"icecandidate",e=>{if(e.candidate){const t=Js.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Da(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(o){if(!o||!o.sdp)return!1;const c=Js.splitSections(o.sdp);return c.shift(),c.some(d=>{const l=Js.parseMLine(d);return l&&l.kind==="application"&&l.protocol.indexOf("SCTP")!==-1})},n=function(o){const c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const d=parseInt(c[1],10);return d!==d?-1:d},s=function(o){let c=65536;return e.browser==="firefox"&&(e.version<57?o===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(o,c){let d=65536;e.browser==="firefox"&&e.version===57&&(d=65535);const l=Js.matchPrefix(o.sdp,"a=max-message-size:");return l.length>0?d=parseInt(l[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(d=2147483637),d},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=n(arguments[0]),d=s(c),l=r(arguments[0],c);let u;d===0&&l===0?u=Number.POSITIVE_INFINITY:d===0||l===0?u=Math.max(d,l):u=Math.min(d,l);const f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return a.apply(this,arguments)}}function Ia(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const a=s.send;s.send=function(){const c=arguments[0],d=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&d>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return t(r,this),r},ys(i,"datachannel",s=>(t(s.channel,s.target),s))}function kc(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Nc(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Ua(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ka(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}const m_=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Nc,shimAddIceCandidateNullOrEmpty:Ua,shimConnectionState:kc,shimMaxMessageSize:Da,shimParameterlessSetLocalDescription:ka,shimRTCIceCandidate:La,shimRTCIceCandidateRelayProtocol:Uc,shimSendThrowTypeError:Ia},Symbol.toStringTag,{value:"Module"}));function g_({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=dl,n=d_(i),s={browserDetails:n,commonShim:m_,extractVersion:Rr,disableLog:c_,disableWarnings:l_,sdp:p_};switch(n.browser){case"chrome":if(!Pd||!Dc||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Pd,Ua(i,n),ka(i),Du(i,n),Iu(i),Dc(i,n),Uu(i,n),Fu(i,n),ku(i),Nu(i,n),Bu(i,n),La(i),Uc(i),kc(i),Da(i,n),Ia(i,n),Nc(i,n);break;case"firefox":if(!Ld||!Ic||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Ld,Ua(i,n),ka(i),zu(i,n),Ic(i,n),Gu(i,n),Hu(i),$u(i),Vu(i),Wu(i),qu(i),Xu(i,n),ju(i,n),Yu(i,n),Ku(i,n),La(i),kc(i),Da(i,n),Ia(i,n);break;case"safari":if(!Dd||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Dd,Ua(i,n),ka(i),nh(i),sh(i),Qu(i),Zu(i),Ju(i),ih(i),eh(i),rh(i),La(i),Uc(i),Da(i,n),Ia(i,n),Nc(i,n);break;default:t("Unsupported browser!");break}return s}const Ud=g_({window:typeof window>"u"?void 0:window});function xs(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}class oh{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,a=0;for(;a<n;){const o=Math.min(n,a+this.chunkedMTU),c=e.slice(a,o),d={__peerData:this._dataCount,n:r,data:c,total:s};t.push(d),a=o,r++}return this._dataCount++,t}}}function v_(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i)t.set(s,n),n+=s.byteLength;return t}const Fo=Ud.default||Ud,Er=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Fo.browserDetails.browser}getVersion(){return Fo.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),e=Fo.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},__=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),ch=()=>Math.random().toString(36).slice(2),kd={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class y_ extends oh{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=kd,this.browser=Er.getBrowser(),this.browserVersion=Er.getVersion(),this.pack=wu,this.unpack=Au,this.supports=(function(){const t={browser:Er.isBrowserSupported(),webRTC:Er.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(kd),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Er.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=__,this.randomToken=ch}}const kn=new y_,x_="PeerJS: ";class S_{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[x_,...t];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var qe=new S_,hl={},b_=Object.prototype.hasOwnProperty,Ln="~";function Or(){}Object.create&&(Or.prototype=Object.create(null),new Or().__proto__||(Ln=!1));function M_(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function lh(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new M_(t,n||i,s),a=Ln?Ln+e:e;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function Na(i,e){--i._eventsCount===0?i._events=new Or:delete i._events[e]}function xn(){this._events=new Or,this._eventsCount=0}xn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)b_.call(t,n)&&e.push(Ln?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};xn.prototype.listeners=function(e){var t=Ln?Ln+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};xn.prototype.listenerCount=function(e){var t=Ln?Ln+e:e,n=this._events[t];return n?n.fn?1:n.length:0};xn.prototype.emit=function(e,t,n,s,r,a){var o=Ln?Ln+e:e;if(!this._events[o])return!1;var c=this._events[o],d=arguments.length,l,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),d){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,a),!0}for(u=1,l=new Array(d-1);u<d;u++)l[u-1]=arguments[u];c.fn.apply(c.context,l)}else{var f=c.length,m;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),d){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,s);break;default:if(!l)for(m=1,l=new Array(d-1);m<d;m++)l[m-1]=arguments[m];c[u].fn.apply(c[u].context,l)}}return!0};xn.prototype.on=function(e,t,n){return lh(this,e,t,n,!1)};xn.prototype.once=function(e,t,n){return lh(this,e,t,n,!0)};xn.prototype.removeListener=function(e,t,n,s){var r=Ln?Ln+e:e;if(!this._events[r])return this;if(!t)return Na(this,r),this;var a=this._events[r];if(a.fn)a.fn===t&&(!s||a.once)&&(!n||a.context===n)&&Na(this,r);else{for(var o=0,c=[],d=a.length;o<d;o++)(a[o].fn!==t||s&&!a[o].once||n&&a[o].context!==n)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:Na(this,r)}return this};xn.prototype.removeAllListeners=function(e){var t;return e?(t=Ln?Ln+e:e,this._events[t]&&Na(this,t)):(this._events=new Or,this._eventsCount=0),this};xn.prototype.off=xn.prototype.removeListener;xn.prototype.addListener=xn.prototype.on;xn.prefixed=Ln;xn.EventEmitter=xn;hl=xn;var Ss={};xs(Ss,"ConnectionType",()=>Xi);xs(Ss,"PeerErrorType",()=>nn);xs(Ss,"BaseConnectionErrorType",()=>Oc);xs(Ss,"DataConnectionErrorType",()=>fl);xs(Ss,"SerializationType",()=>eo);xs(Ss,"SocketEventType",()=>Wi);xs(Ss,"ServerMessageType",()=>yn);var Xi=(function(i){return i.Data="data",i.Media="media",i})({}),nn=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Oc=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),fl=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),eo=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Wi=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),yn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const dh="1.5.5";class E_ extends hl.EventEmitter{constructor(e,t,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];const o=e?"wss://":"ws://";this._baseUrl=o+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+dh),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),qe.log("Server message received:",r)}catch{qe.log("Invalid server message",s.data);return}this.emit(Wi.Message,r)},this._socket.onclose=s=>{this._disconnected||(qe.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Wi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),qe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){qe.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:yn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Wi.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class uh{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Xi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){qe.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;qe.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(qe.log(`Received ICE candidates for ${t}:`,a.candidate),r.socket.send({type:yn.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":qe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Oc.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":qe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Oc.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":qe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},qe.log("Listening for data channel"),e.ondatachannel=a=>{qe.log("Received data channel");const o=a.channel;r.getConnection(t,n)._initializeDataChannel(o)},qe.log("Listening for remote stream"),e.ontrack=a=>{qe.log("Received remote stream");const o=a.streams[0],c=r.getConnection(t,n);if(c.type===Xi.Media){const d=c;this._addStreamToMediaConnection(o,d)}}}cleanup(){qe.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);qe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),qe.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Xi.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:yn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(nn.WebRTC,s),qe.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(nn.WebRTC,n),qe.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();qe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),qe.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:yn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(nn.WebRTC,s),qe.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(nn.WebRTC,n),qe.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,s=this.connection.provider;qe.log("Setting remote description",t);const r=this;try{await n.setRemoteDescription(t),qe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(nn.WebRTC,a),qe.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){qe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),qe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(nn.WebRTC,t),qe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(qe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return qe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){qe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class hh extends hl.EventEmitter{emitError(e,t){qe.error("Error:",t),this.emit("error",new T_(`${e}`,t))}}class T_ extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class fh extends hh{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}var Hc;const Ir=class Ir extends fh{get type(){return Xi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Ir.ID_PREFIX+kn.randomToken(),this._negotiator=new uh(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{qe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{qe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){qe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case yn.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case yn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:qe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){qe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Hc=new WeakMap,pr(Ir,Hc,Ir.ID_PREFIX="mc_");let $a=Ir;class C_{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${t}://${n}:${s}${r}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",dh),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){qe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==kn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===kn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw qe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var Gc,Vc;const ps=class ps extends fh{get type(){return Xi.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||ps.ID_PREFIX+ch(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new uh(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{qe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{qe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{qe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(fl.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case yn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case yn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:qe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Gc=new WeakMap,Vc=new WeakMap,pr(ps,Gc,ps.ID_PREFIX="dc_"),pr(ps,Vc,ps.MAX_BUFFERED_AMOUNT=8388608);let qa=ps;class pl extends qa{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>qa.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return qe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Bo extends pl{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new oh,this.serialization=eo.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Au(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const s=v_(n.data);this._handleDataMessage({data:s})}}_send(e,t){const n=wu(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);qe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class A_ extends pl{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=eo.None}}class w_ extends pl{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=kn.chunkedMTU){this.emitError(fl.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=eo.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var Wc;const Ur=class Ur extends hh{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:A_,json:w_,binary:Bo,"binary-utf8":Bo,default:Bo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:kn.CLOUD_HOST,port:kn.CLOUD_PORT,path:"/",key:Ur.DEFAULT_KEY,token:kn.randomToken(),config:kn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==kn.CLOUD_HOST?this._options.secure=kn.isSecure():this._options.host==kn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&qe.setLogFunction(this._options.logFunction),qe.logLevel=this._options.debug||0,this._api=new C_(t),this._socket=this._createServerConnection(),!kn.supports.audioVideo&&!kn.supports.data){this._delayedAbort(nn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!kn.validateId(n)){this._delayedAbort(nn.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(nn.ServerError,s))}_createServerConnection(){const e=new E_(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Wi.Message,t=>{this._handleMessage(t)}),e.on(Wi.Error,t=>{this._abort(nn.SocketError,t)}),e.on(Wi.Disconnected,()=>{this.disconnected||(this.emitError(nn.Network,"Lost connection to server."),this.disconnect())}),e.on(Wi.Close,()=>{this.disconnected||this._abort(nn.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,s=e.src;switch(t){case yn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case yn.Error:this._abort(nn.ServerError,n.msg);break;case yn.IdTaken:this._abort(nn.UnavailableID,`ID "${this.id}" is taken`);break;case yn.InvalidKey:this._abort(nn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case yn.Leave:qe.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case yn.Expire:this.emitError(nn.PeerUnavailable,`Could not connect to peer ${s}`);break;case yn.Offer:{const r=n.connectionId;let a=this.getConnection(s,r);if(a&&(a.close(),qe.warn(`Offer received for existing Connection ID:${r}`)),n.type===Xi.Media){const c=new $a(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(n.type===Xi.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{qe.warn(`Received malformed connection type:${n.type}`);return}const o=this._getMessages(r);for(const c of o)a.handleMessage(c);break}default:{if(!n){qe.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(e):r?this._storeMessage(r,e):qe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){qe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(nn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){qe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(nn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){qe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new $a(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){qe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){qe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(qe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;qe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)qe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)qe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(nn.ServerError,t))}};Wc=new WeakMap,pr(Ur,Wc,Ur.DEFAULT_KEY="peerjs");let Fc=Ur;var Nd=Fc;const R_="arcadehub-ace-tennis-",P_="arcadehub_tennis_room_",Od={debug:0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:stun2.l.google.com:19302"}]}};function L_(){const i="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<4;t++)e+=i[Math.floor(Math.random()*i.length)];return`ACE-${e}`}function Bc(i){if(!i)return"";const e=String(i).trim(),t=e.match(/[?&#]room=([A-Za-z0-9_-]{3,24})/i),s=(t?t[1]:e).toUpperCase().replace(/[^A-Z0-9-]/g,"");return s.length<3||s.length>20?"":s}function D_(){const i=window.location.hash||"",e=window.location.search||"";return Bc(i)||Bc(e)||""}function zo(i){return`${`${window.location.origin}${window.location.pathname}`}#game/tennis?room=${encodeURIComponent(i)}`}function I_(i){return`${R_}${i.toLowerCase().replace(/[^a-z0-9-]/g,"")}`}class Fd{constructor({role:e,roomCode:t,playerName:n,onStatus:s,onMessage:r}){this.role=e,this.roomCode=t,this.playerName=n||(e==="host"?"Host":"Challenger"),this.onStatus=s||(()=>{}),this.onMessage=r||(()=>{}),this.destroyed=!1,this.connected=!1,this.transport=null,this.peer=null,this.conn=null,this.bc=null,this.connectTimer=null,this.opponentName=e==="host"?"Friend":"Host",this.start()}start(){this.setupBroadcastChannel(),this.setupPeerJS(),this.role==="guest"?(this.onStatus("connecting",{roomCode:this.roomCode,message:`Joining ${this.roomCode}...`}),this.connectTimer=setTimeout(()=>{!this.connected&&!this.destroyed&&(this.onStatus("error",{roomCode:this.roomCode,message:"Room not found or host offline. Check the invite link and try again."}),this.destroy(!1))},15e3)):this.onStatus("waiting",{roomCode:this.roomCode,message:"Waiting for your friend to open the invite link..."})}setupBroadcastChannel(){if(!(typeof BroadcastChannel>"u"))try{this.bc=new BroadcastChannel(`${P_}${this.roomCode}`),this.bc.onmessage=e=>{if(this.destroyed)return;const t=e.data;if(!(!t||typeof t!="object")&&t._from!==this.role){if(this.role==="host"&&t.type==="bc_join"&&!this.connected){this.transport="local",this.connected=!0,this.opponentName=t.name||"Friend",this.bc.postMessage({_from:"host",type:"bc_accept",name:this.playerName}),this.onStatus("connected",{roomCode:this.roomCode,opponentName:this.opponentName,transport:"local"});return}if(this.role==="guest"&&t.type==="bc_accept"&&!this.connected){this.transport="local",this.connected=!0,clearTimeout(this.connectTimer),this.opponentName=t.name||"Host",this.cleanupPeerOnly(),this.onStatus("connected",{roomCode:this.roomCode,opponentName:this.opponentName,transport:"local"});return}this.transport==="local"&&(t.type==="leave"?this.handleDisconnect("Opponent left the match."):this.onMessage(t))}},this.role==="guest"&&this.bc.postMessage({_from:"guest",type:"bc_join",name:this.playerName})}catch{this.bc=null}}setupPeerJS(){const e=I_(this.roomCode);try{this.peer=this.role==="host"?new Nd(e,Od):new Nd(Od)}catch{if(this.role==="host")return;this.onStatus("error",{roomCode:this.roomCode,message:"Could not initialize multiplayer connection."});return}this.peer.on("open",()=>{if(!(this.destroyed||this.connected)&&this.role==="guest"){const t=this.peer.connect(e,{reliable:!0,serialization:"json",metadata:{name:this.playerName}});this.attachRtcConnection(t)}}),this.peer.on("connection",t=>{if(this.destroyed||this.connected){try{t.close()}catch{}return}this.opponentName=t.metadata?.name||"Friend",this.attachRtcConnection(t)}),this.peer.on("error",t=>{this.destroyed||this.connected||(this.role==="guest"&&t?.type==="peer-unavailable"?setTimeout(()=>{!this.connected&&!this.destroyed&&(this.onStatus("error",{roomCode:this.roomCode,message:`Room ${this.roomCode} not found. Make sure your friend has the link open.`}),this.destroy(!1))},1200):this.role==="host"&&t?.type==="unavailable-id"&&this.onStatus("error",{roomCode:this.roomCode,message:"Room code already in use. Creating a fresh link..."}))})}attachRtcConnection(e){this.conn=e,e.on("open",()=>{this.destroyed||this.connected||(this.transport="rtc",this.connected=!0,clearTimeout(this.connectTimer),e.send({type:"hello",name:this.playerName}),this.onStatus("connected",{roomCode:this.roomCode,opponentName:this.opponentName,transport:"rtc"}))}),e.on("data",t=>{if(!(this.destroyed||!t||typeof t!="object")){if(t.type==="hello"){t.name&&(this.opponentName=t.name,this.onStatus("opponent_name",{opponentName:this.opponentName}));return}if(t.type==="leave"){this.handleDisconnect("Opponent left the match.");return}this.onMessage(t)}}),e.on("close",()=>{!this.destroyed&&this.connected&&this.handleDisconnect("Opponent disconnected.")}),e.on("error",()=>{!this.destroyed&&this.connected&&this.handleDisconnect("Connection interrupted.")})}handleDisconnect(e){this.connected=!1,this.onStatus("disconnected",{roomCode:this.roomCode,message:e}),this.destroy(!1)}send(e){if(!(this.destroyed||!this.connected)){if(this.transport==="rtc"&&this.conn&&this.conn.open)try{this.conn.send(e)}catch{}else if(this.transport==="local"&&this.bc)try{this.bc.postMessage({...e,_from:this.role})}catch{}}}cleanupPeerOnly(){if(this.conn){try{this.conn.close()}catch{}this.conn=null}if(this.peer){try{this.peer.destroy()}catch{}this.peer=null}}destroy(e=!0){if(!this.destroyed&&(e&&this.connected&&this.send({type:"leave"}),this.destroyed=!0,this.connected=!1,clearTimeout(this.connectTimer),this.cleanupPeerOnly(),this.bc)){try{this.bc.close()}catch{}this.bc=null}}}const In={tiebreak:{id:"tiebreak",label:"Tiebreak 5",badge:"FIRST TO 5",shortDesc:"Fast stadium tiebreak. First to 5 points (win by 2) takes the match."},proset:{id:"proset",label:"Pro Set",badge:"15 · 30 · 40",shortDesc:"Official tennis scoring with Deuce & Advantage. First to 2 games wins the set."},rally:{id:"rally",label:"Rally Rush",badge:"SOLO ENDLESS",shortDesc:"Keep the rally alive across 3 balls. Longer streaks and smashes multiply your score."}},Vs={rookie:{id:"rookie",label:"Rookie",botSpeed:4.9,errorMargin:.72,shotPace:.96,powerChance:.14},pro:{id:"pro",label:"Pro",botSpeed:6.4,errorMargin:.42,shotPace:1.08,powerChance:.28},champion:{id:"champion",label:"Champion",botSpeed:7.9,errorMargin:.2,shotPace:1.2,powerChance:.44}},Ws={hard:{id:"hard",label:"Hard",swatch:"#2563eb",stadiumTop:"#0b152b",apronTop:"#162c54",apronBottom:"#1c3766",courtA:"#1d4ed8",courtB:"#1b47c4",wall:"#0f2247",wallAccent:"#38bdf8",line:"rgba(248, 250, 252, 0.95)",dust:"rgba(191, 219, 254, 0.75)",bounceRestitution:.74},clay:{id:"clay",label:"Clay",swatch:"#c2592b",stadiumTop:"#1c0f0a",apronTop:"#612814",apronBottom:"#783219",courtA:"#bf4e22",courtB:"#b3461d",wall:"#4a1d0d",wallAccent:"#fb923c",line:"rgba(255, 247, 237, 0.95)",dust:"rgba(253, 186, 116, 0.85)",bounceRestitution:.78},grass:{id:"grass",label:"Grass",swatch:"#15803d",stadiumTop:"#071a11",apronTop:"#0d3b23",apronBottom:"#11472a",courtA:"#166534",courtB:"#14582e",wall:"#092b19",wallAccent:"#4ade80",line:"rgba(240, 253, 244, 0.95)",dust:"rgba(187, 247, 208, 0.72)",bounceRestitution:.68}},xe={halfW:5.5,singlesHalfW:4.2,halfL:12,serviceL:6.4,netH:1.05,apronW:9.2,apronFar:-16.8,apronNear:16.5,gravity:16.8},Un=880,Tr=620,Gi={y:30.5,z:15.2,focal:1020,centerY:278,pitchCos:Math.cos(.46),pitchSin:Math.sin(.46)};function bt(i,e,t=0){const n=Gi.y-e,s=t-Gi.z,r=n*Gi.pitchCos-s*Gi.pitchSin,a=n*Gi.pitchSin+s*Gi.pitchCos,o=Math.max(2,r),c=Gi.focal/o;return{x:Un*.5+i*c,y:Gi.centerY-a*c,scale:c,depth:o}}function U_(i,e){let t=-16,n=16;for(let o=0;o<16;o++){const c=(t+n)*.5;bt(0,c,0).y<e?t=c:n=c}const s=(t+n)*.5,r=bt(0,s,0);return{x:(i-Un*.5)/Math.max(1,r.scale),y:s}}const k_=["0","15","30","40"];function N_(i,e,t){const n=jt();let s=n.settings.tennisMode||"tiebreak",r=n.settings.tennisDifficulty||"pro",a=n.settings.tennisSurface||"hard";In[s]||(s="tiebreak"),Vs[r]||(r="pro"),Ws[a]||(a="hard");function o(){const M=(jt().settings.callsign||"").trim();return M&&M!=="Guest Pilot"?M.slice(0,14):"YOU"}function c(M=s){return Qs("tennis").byMode?.[M]?.best||0}let d="cpu",l=null,u="idle",f="",m="FRIEND",v="",_=null,g=0;const h={x:0,y:-12,vx:0,vy:0,active:!1},y={x:0,y:-12,vx:0,vy:0,active:!1};function T(){return d==="online"&&l==="host"&&u==="connected"}function b(){return d==="online"&&l==="guest"&&u==="connected"}function D(){return T()||b()}i.innerHTML=`
    <div class="tennis-workspace">
      <div class="tennis-stage-shell">
        <div class="tennis-canvas-wrap" id="tennis-canvas-wrap">
          <canvas id="tennis-canvas" width="${Un}" height="${Tr}"></canvas>

          <!-- Broadcast TV Scorebug (Top Left) -->
          <div class="tv-scorebug" aria-label="Match scoreboard">
            <div class="tv-bug-row tv-row-player">
              <span class="tv-serve-dot" id="tn-serve-player"></span>
              <span class="tv-color-bar bar-player"></span>
              <span class="tv-player-name" id="tn-player-label">${os(o().toUpperCase())}</span>
              <span class="tv-games-col" id="tn-player-games" style="display:none;">0</span>
              <span class="tv-pts-col" id="tn-player-score">0</span>
            </div>
            <div class="tv-bug-row tv-row-bot">
              <span class="tv-serve-dot" id="tn-serve-bot"></span>
              <span class="tv-color-bar bar-bot"></span>
              <span class="tv-player-name" id="tn-bot-label">PRO CPU</span>
              <span class="tv-games-col" id="tn-bot-games" style="display:none;">0</span>
              <span class="tv-pts-col" id="tn-bot-score">0</span>
            </div>
          </div>

          <!-- Broadcast Telemetry Pill (Top Right) -->
          <div class="tv-telemetry">
            <div class="tv-tel-pill" id="tn-radar-pill">
              <span class="tv-tel-label">SPEED</span>
              <span class="tv-tel-val" id="tn-speed-val">-- MPH</span>
            </div>
            <div class="tv-tel-pill">
              <span class="tv-tel-label" id="tn-center-label">RALLY</span>
              <span class="tv-tel-val gold" id="tn-rally-val">0</span>
            </div>
            <div class="tv-tel-pill">
              <span class="tv-tel-label">SCORE</span>
              <span class="tv-tel-val emerald" id="tn-pts-total">0</span>
            </div>
          </div>

          <div class="tennis-callout" id="tn-callout"></div>

          <div class="tennis-overlay" id="tn-overlay">
            <div class="tennis-overlay-card">
              <span class="pill-tag pill-emerald" id="tn-ov-badge">${In[s].badge}</span>
              <h2 class="tennis-overlay-title" id="tn-ov-title">${In[s].label.toUpperCase()}</h2>
              <p class="tennis-overlay-sub" id="tn-ov-sub">${In[s].shortDesc}</p>

              <!-- Invite URL box inside overlay when host is waiting -->
              <div class="ov-invite-box" id="tn-ov-invite" style="display:none;">
                <div class="ov-invite-url" id="tn-ov-invite-url"></div>
                <button class="btn btn-emerald btn-sm" id="tn-ov-copy-btn" type="button" style="width:100%;">
                  <span class="icon icon-sm">${tt.copy}</span>
                  <span>Copy Invite Link</span>
                </button>
              </div>

              <div class="tennis-overlay-stats" id="tn-ov-stats" style="display:none;">
                <div class="overlay3d-stat"><span>Score</span><strong id="tn-stat-score" style="color:#6ee7b7;">0</strong></div>
                <div class="overlay3d-stat"><span>Best Rally</span><strong id="tn-stat-rally" style="color:#fde047;">0</strong></div>
                <div class="overlay3d-stat"><span>Top Speed</span><strong id="tn-stat-speed" style="color:#67e8f9;">0 MPH</strong></div>
              </div>

              <div class="ov-action-row" id="tn-ov-actions">
                <button class="btn btn-emerald" id="tn-start-btn" type="button">
                  <span class="icon icon-sm">${tt.play}</span>
                  <span id="tn-start-text">Start Match</span>
                </button>
                <button class="btn btn-ghost" id="tn-ov-invite-trigger" type="button">
                  <span class="icon icon-sm">${tt.users}</span>
                  <span>Invite Friend</span>
                </button>
              </div>

              <p class="tennis-overlay-hint">
                Move with Arrows / WASD or Mouse / Touch &middot; Space or Click to Serve &amp; Smash
              </p>
            </div>
          </div>
        </div>
      </div>

      <aside class="side-panel">
        <div>
          <h1 class="panel-header-title">Ace Tennis</h1>
          <div class="mp-seg-toggle" role="tablist" aria-label="Play mode">
            <button class="mp-seg-btn active" id="tn-tab-cpu" type="button">vs CPU</button>
            <button class="mp-seg-btn" id="tn-tab-online" type="button">
              <span class="icon icon-sm">${tt.users}</span>
              <span>Online 1v1</span>
            </button>
          </div>
        </div>

        <!-- Online 1v1 Lobby Panel -->
        <div class="mp-lobby-card" id="tn-mp-panel" style="display:none;"></div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Match Mode</span>
          </div>
          <div class="option-stack" id="tn-mode-list"></div>
        </div>

        <div id="tn-diff-section">
          <div class="panel-section-head">
            <span class="panel-section-title">Opponent</span>
          </div>
          <div class="backlight-row" id="tn-diff-row">
            ${Object.values(Vs).map(M=>`
                <button class="backlight-chip ${M.id===r?"active-emerald":""}" data-tn-diff="${M.id}" type="button">
                  ${M.label}
                </button>
              `).join("")}
          </div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Court Surface</span>
          </div>
          <div class="backlight-row" id="tn-surface-row">
            ${Object.values(Ws).map(M=>`
                <button class="backlight-chip ${M.id===a?"active-emerald":""}" data-tn-surface="${M.id}" type="button">
                  <span class="swatch-dot" style="background:${M.swatch}"></span>${M.label}
                </button>
              `).join("")}
          </div>
        </div>

        <div style="display:flex;gap:8px;">
          <button class="btn btn-ghost btn-sm" id="tn-btn-pause" type="button" style="flex:1;">
            <span class="icon icon-sm" id="tn-pause-icon">${tt.pause}</span>
            <span id="tn-pause-label">Pause</span>
          </button>
          <button class="btn btn-ghost btn-sm" id="tn-btn-restart" type="button" style="flex:1;">
            <span class="icon icon-sm">${tt.restart}</span>
            <span>Restart</span>
          </button>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Controls</span>
          </div>
          <div class="key-hints">
            <span><span class="kbd">WASD</span> / <span class="kbd">Arrows</span> Move</span>
            <span><span class="kbd">Space</span> / <span class="kbd">Click</span> Serve &amp; Smash</span>
            <span><span class="kbd">P</span> Pause</span>
          </div>
        </div>
      </aside>
    </div>
  `;const w=i.querySelector("#tennis-canvas"),p=w.getContext("2d"),I=i.querySelector("#tn-player-label"),E=i.querySelector("#tn-player-score"),S=i.querySelector("#tn-bot-score"),L=i.querySelector("#tn-player-games"),$=i.querySelector("#tn-bot-games"),B=i.querySelector("#tn-serve-player"),J=i.querySelector("#tn-serve-bot"),ne=i.querySelector("#tn-bot-label"),te=i.querySelector("#tn-center-label"),ce=i.querySelector("#tn-rally-val"),ee=i.querySelector("#tn-speed-val"),_e=i.querySelector("#tn-pts-total"),we=i.querySelector("#tn-callout"),De=i.querySelector("#tn-overlay"),Ee=i.querySelector("#tn-ov-badge"),nt=i.querySelector("#tn-ov-title"),Y=i.querySelector("#tn-ov-sub"),le=i.querySelector("#tn-ov-invite"),Ve=i.querySelector("#tn-ov-invite-url"),Ce=i.querySelector("#tn-ov-copy-btn"),We=i.querySelector("#tn-ov-stats"),Xe=i.querySelector("#tn-ov-actions"),et=i.querySelector("#tn-ov-invite-trigger"),Mt=i.querySelector("#tn-stat-score"),pt=i.querySelector("#tn-stat-rally"),It=i.querySelector("#tn-stat-speed"),R=i.querySelector("#tn-start-btn"),ge=i.querySelector("#tn-start-text"),Te=i.querySelector("#tn-btn-pause"),he=i.querySelector("#tn-pause-icon"),Oe=i.querySelector("#tn-pause-label"),Tt=i.querySelector("#tn-btn-restart"),He=i.querySelector("#tn-mode-list"),A=i.querySelector("#tn-diff-section"),x=i.querySelector("#tn-tab-cpu"),z=i.querySelector("#tn-tab-online"),K=i.querySelector("#tn-mp-panel"),ie=Math.min(window.devicePixelRatio||1,2);w.width=Un*ie,w.height=Tr*ie,p.setTransform(ie,0,0,ie,0,0);const se=[];for(let M=0;M<5;M++){const G=12+M*15,j=56;for(let Q=0;Q<j;Q++){const U=(M*97+Q*31)%100,Be=["#38bdf8","#f43f5e","#fbbf24","#e2e8f0","#a855f7","#34d399","#94a3b8"];se.push({x:(Q+.5)*(Un/j)+(U%7-3),y:G+(U%5-2),r:3+M*.4,color:Be[U%Be.length],phase:U*.13})}}const Se=new Set;let de=null,Z="ready",mt="playing",oe="player",Le=0,Ye=0,Ke=!1,Ne=0,ft=0,dt=0,Et=0,O=0,fe=0,q=0,re=0,be=0,Me=3,$e=0,wt=0,vt=0,at=0,Zt=0,Ut=0,Sn=0,bn=0,cn=0,ai=null;const ue={x:1.4,y:12.2,vx:0,vy:0,stride:0,swingTimer:0,swingDuration:.34,swingType:"forehand",powerWindow:0,hitCooldown:0,facing:1},me={x:-1.4,y:-12,vx:0,vy:0,stride:0,swingTimer:0,swingDuration:.34,swingType:"forehand",powerWindow:0,hitCooldown:0,facing:1},P={x:1.2,y:11.6,z:1,vx:0,vy:0,vz:0,spin:0,lastHitBy:"player",bouncesOnSide:0,side:"player",isPower:!1,predictedLanding:null,trail:[]},fn=[];function oi(M,G){const j=()=>{if(!G)return;const Q=G.innerHTML;G.innerHTML=`<span class="icon icon-sm">${tt.check}</span><span>Copied Link!</span>`,setTimeout(()=>{G.innerHTML=Q},1800)};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(M).then(j).catch(()=>Wn(M,j)):Wn(M,j)}function Wn(M,G){const j=document.createElement("textarea");j.value=M,j.style.position="fixed",j.style.opacity="0",document.body.appendChild(j),j.select();try{document.execCommand("copy")}catch{}document.body.removeChild(j),G()}function Yt(M,G="#10b981"){we.textContent=M,we.style.borderColor=G,we.classList.add("show"),clearTimeout(ai),ai=setTimeout(()=>we.classList.remove("show"),1250)}function Di(M,G){const j=Ws[a];fn.push({type:"ring",x:M,y:G,z:.02,r:.14,maxR:.72,color:j.dust,life:.42,maxLife:.42});const Q=a==="clay"?10:6;for(let U=0;U<Q;U++){const Be=Math.random()*Math.PI*2,je=.8+Math.random()*1.8;fn.push({type:"spark",x:M,y:G,z:.06,vx:Math.cos(Be)*je,vy:Math.sin(Be)*je,vz:1.5+Math.random()*1.8,color:j.dust,size:3.5+Math.random()*2.5,life:.38,maxLife:.38})}}function Mn(M,G,j,Q,U=12){for(let Be=0;Be<U;Be++){const je=Math.random()*Math.PI*2,st=1.8+Math.random()*4.5;fn.push({type:"spark",x:M,y:G,z:j,vx:Math.cos(je)*st,vy:Math.sin(je)*st,vz:1.2+Math.random()*3,color:Q,size:2.8+Math.random()*2.8,life:.34,maxLife:.34})}}function pi(){if(Z!=="playing"||P.bouncesOnSide>0){P.predictedLanding=null;return}const M=xe.gravity+P.spin,G=P.vz*P.vz+2*M*Math.max(0,P.z);if(G<0){P.predictedLanding=null;return}const j=(P.vz+Math.sqrt(G))/M;if(j<=.02||j>2.2){P.predictedLanding=null;return}P.predictedLanding={x:P.x+P.vx*j,y:P.y+P.vy*j}}function C(M,G){return M>=3&&G>=3?M===G?"40":M>G?"AD":"40":k_[Math.min(3,M)]}function k(){I.textContent=o().toUpperCase(),B.classList.toggle("active",oe==="player"&&s!=="rally"),J.classList.toggle("active",oe==="bot"&&s!=="rally");const M=D()?(m||"FRIEND").toUpperCase():`${Vs[r].label.toUpperCase()} CPU`;s==="proset"?(E.textContent=C(fe,q),S.textContent=C(q,fe),L.style.display="inline-flex",$.style.display="inline-flex",L.textContent=String(re),$.textContent=String(be),ne.textContent=M,te.textContent=fe>=3&&q>=3&&fe===q?"DEUCE":"RALLY",ce.textContent=String(vt)):s==="rally"?(E.textContent=String(vt),S.textContent="●".repeat(Math.max(0,Me))||"0",L.style.display="none",$.style.display="none",ne.textContent="BALLS LEFT",te.textContent="BEST",ce.textContent=String(at)):(E.textContent=String(fe),S.textContent=String(q),L.style.display="none",$.style.display="none",ne.textContent=M,te.textContent="RALLY",ce.textContent=String(vt)),ee.textContent=Sn>0?`${Sn} MPH`:"-- MPH",_e.textContent=$e.toLocaleString(),he.innerHTML=Z==="paused"?tt.play:tt.pause,Oe.textContent=Z==="paused"?"Resume":"Pause"}function W(){window.location.hash.includes("room=")&&window.history.replaceState(null,"","#game/tennis")}function H(M=!0){_&&(_.destroy(!0),_=null),h.active=!1,y.active=!1,M&&(l=null,u="idle",f="",v="",W()),Qe(),k()}function F(M){M!==d&&(d=M,x.classList.toggle("active",d==="cpu"),z.classList.toggle("active",d==="online"),K.style.display=d==="online"?"flex":"none",A.style.display=d==="cpu"?"block":"none",d==="online"?(s==="rally"&&(s="tiebreak",Jt({tennisMode:s})),qn(),Qe(),u==="idle"&&pe()):(H(!0),qn(),ct("ready")))}function pe(){Z="ready",Ee.textContent="ONLINE 1v1",nt.textContent="PLAY WITH A FRIEND",Y.textContent="Create an invite link to send to a friend, or paste their link in the panel to join.",le.style.display="none",We.style.display="none",Xe.style.display="flex",ge.textContent="Create Invite Link",et.style.display="none",De.classList.remove("hidden")}function ye(){Z="ready";const M=zo(f);Ee.textContent=`ROOM ${f}`,nt.textContent="WAITING FOR FRIEND",Y.textContent="Send this invite URL to your friend. The match starts automatically once they open it.",le.style.display="flex",Ve.textContent=M,We.style.display="none",Xe.style.display="none",De.classList.remove("hidden")}function Ge(){Z="ready",Ee.textContent=`ROOM ${f}`,nt.textContent="JOINING MATCH...",Y.textContent=`Connecting to room ${f}. Make sure your friend has their invite open.`,le.style.display="none",We.style.display="none",Xe.style.display="none",De.classList.remove("hidden")}function ze(){H(!1),d="online",x.classList.remove("active"),z.classList.add("active"),K.style.display="flex",A.style.display="none",s==="rally"&&(s="tiebreak",Jt({tennisMode:s}),qn()),l="host",f=L_(),u="waiting",v="Waiting for friend to open the link...",window.history.replaceState(null,"",`#game/tennis?room=${encodeURIComponent(f)}`),_=new Fd({role:"host",roomCode:f,playerName:o(),onStatus:Ae,onMessage:Fe}),Qe(),ye()}function ve(M){const G=Bc(M);if(!G){Yt("ENTER A VALID LINK OR ROOM CODE","#fb7185");return}H(!1),d="online",x.classList.remove("active"),z.classList.add("active"),K.style.display="flex",A.style.display="none",s==="rally"&&(s="tiebreak",Jt({tennisMode:s}),qn()),l="guest",f=G,u="connecting",v=`Connecting to ${G}...`,window.history.replaceState(null,"",`#game/tennis?room=${encodeURIComponent(G)}`),_=new Fd({role:"guest",roomCode:G,playerName:o(),onStatus:Ae,onMessage:Fe}),Qe(),Ge()}function Ae(M,G={}){M==="waiting"?(u="waiting",v=G.message||"Waiting for friend...",Qe(),ye()):M==="connecting"?(u="connecting",v=G.message||"Connecting...",Qe(),Ge()):M==="opponent_name"?(m=G.opponentName||"FRIEND",Qe(),k()):M==="connected"?(u="connected",m=G.opponentName||(l==="host"?"FRIEND":"HOST"),v=`Connected (${G.transport==="local"?"Local":"WebRTC"})`,Qe(),k(),Yt(`CONNECTED · VS ${m.toUpperCase()}`,"#10b981"),l==="host"?(_.send({type:"config",mode:s,surface:a}),ct("playing")):(Ee.textContent="CONNECTED",nt.textContent="GET READY!",Y.textContent=`Connected to ${m}. Starting match...`,le.style.display="none",Xe.style.display="none",De.classList.remove("hidden"))):(M==="disconnected"||M==="error")&&(u="error",v=G.message||"Disconnected.",_=null,h.active=!1,y.active=!1,Qe(),k(),Z="ready",Ee.textContent="ONLINE 1v1",nt.textContent=M==="disconnected"?"OPPONENT LEFT":"COULD NOT CONNECT",Y.textContent=v,le.style.display="none",We.style.display="none",Xe.style.display="flex",ge.textContent="Create New Link",et.style.display="none",De.classList.remove("hidden"))}function Fe(M){if(!(!M||typeof M!="object")){if(l==="host"){M.type==="input"?(h.x=qt(-M.x,-5.5-1.2,xe.halfW+1.2),h.y=qt(-M.y,-12-2.6,-1.7),h.vx=-M.vx,h.vy=-M.vy,h.active=!0):M.type==="action"?M.action==="serve"&&Z==="serving"&&oe==="bot"?Rt(!1,!0,-(M.aimX||0)):M.action==="serve_boost"&&Z==="serve_toss"&&oe==="bot"?Ke=!0:M.action==="swing"&&Z==="playing"&&(me.powerWindow=.28,me.swingType=P.x<=me.x?"forehand":"backhand",me.swingDuration=.3,me.swingTimer=.3):M.type==="cmd"&&(M.cmd==="start"?ct("playing"):M.cmd==="pause"&&mn());return}if(l==="guest"){if(M.type==="config")M.mode&&In[M.mode]&&(s=M.mode,qn()),M.surface&&Ws[M.surface]&&(a=M.surface,i.querySelectorAll("[data-tn-surface]").forEach(G=>G.classList.toggle("active-emerald",G.dataset.tnSurface===a))),k();else if(M.type==="state"){const G=Z;if(Z=M.st,oe=M.srv==="bot"?"player":"bot",fe=M.bPts,q=M.pPts,re=M.bG,be=M.pG,vt=M.rally,at=M.bestR,Sn=M.spd,Ut=Math.max(Ut,M.gTopSpd||0),$e=M.gScore||0,Z==="playing"||Z==="serving"||Z==="serve_toss"||Z==="point_pause"?De.classList.add("hidden"):Z==="paused"&&G!=="paused"&&(Ee.textContent="PAUSED",nt.textContent="MATCH PAUSED",Y.textContent="Paused by player.",le.style.display="none",We.style.display="none",Xe.style.display="flex",ge.textContent="Resume Match",et.style.display="none",De.classList.remove("hidden")),M.h&&(y.x=-M.h[0],y.y=-M.h[1],y.vx=-M.h[2],y.vy=-M.h[3],y.active=!0,me.swingTimer=M.h[4],me.swingDuration=M.h[5]||.32,me.swingType=M.h[6]||"forehand",me.powerWindow=M.h[7]||0),M.g&&M.g[2]==="serve"&&M.g[0]>ue.swingTimer&&(ue.swingTimer=M.g[0],ue.swingDuration=M.g[1]||.48,ue.swingType="serve"),M.ball){const j=P.vy;P.x=-M.ball[0],P.y=-M.ball[1],P.z=M.ball[2],P.vx=-M.ball[3],P.vy=-M.ball[4],P.vz=M.ball[5],P.spin=M.ball[6],P.isPower=!!M.ball[7],P.bouncesOnSide=M.ball[8],P.side=M.ball[9]==="bot"?"player":"bot",Z==="playing"&&P.vy>0&&P.bouncesOnSide===0?(j<=0||!P.predictedLanding)&&pi():P.predictedLanding=null}k()}else if(M.type==="evt"){if(M.kind==="hit")ke.playTennisHit(M.isPower),M.isPower?(bn=M.by==="guest"?5.5:3.2,Mn(-M.x,-M.y,M.z,"#fde047",16)):Mn(-M.x,-M.y,M.z,"#d9f99d",8),P.trail=[];else if(M.kind==="bounce")ke.playTennisBounce(),Di(-M.x,-M.y),P.predictedLanding=null;else if(M.kind==="callout")Yt(M.text,M.color||"#10b981");else if(M.kind==="point"){const G=M.winner==="bot";ke.playTennisPoint(G),Yt(G?M.winText||"POINT YOU!":M.loseText||`POINT ${m.toUpperCase()}`,G?"#10b981":"#fb7185")}else if(M.kind==="matchEnd"){const G=M.winner==="bot";Z="gameover",$e=M.gScore||$e,at=M.bestR||at,Ut=M.gTopSpd||Ut,ke.playTennisMatchEnd(G);const j=Oa({game:"tennis",subMode:s,score:$e,length:at,foodEaten:Zt,durationSec:M.durSec||15});qn(),k(),t&&t(),Ee.textContent=j.isNewBest&&$e>0?"NEW HIGH SCORE!":"ONLINE 1v1",nt.textContent=G?"MATCH VICTORY!":"MATCH OVER",Y.textContent=G?`You defeated ${m}!`:`${m} won this match.`,le.style.display="none",We.style.display="grid",Mt.textContent=$e.toLocaleString(),pt.textContent=String(at),It.textContent=`${Ut||Sn||0} MPH`,Xe.style.display="flex",ge.textContent="Rematch",et.style.display="none",De.classList.remove("hidden")}}}}}function Qe(){if(d!=="online")return;if(u==="waiting"){const j=zo(f);K.innerHTML=`
        <div class="mp-status-row">
          <span class="mp-dot dot-waiting"></span>
          <span class="mp-status-text">Waiting for friend…</span>
          <span class="mp-room-pill">${os(f)}</span>
        </div>
        <div class="mp-url-field" title="${O_(j)}">${os(j)}</div>
        <div style="display:flex;gap:7px;">
          <button class="btn btn-emerald btn-sm" id="mp-copy-link" type="button" style="flex:1;">
            <span class="icon icon-sm">${tt.copy}</span>
            <span>Copy Link</span>
          </button>
          <button class="btn btn-ghost btn-sm" id="mp-leave-btn" type="button">Cancel</button>
        </div>
      `;const Q=K.querySelector("#mp-copy-link");Q.addEventListener("click",()=>{ke.playUiClick(),oi(j,Q)}),K.querySelector("#mp-leave-btn").addEventListener("click",()=>{ke.playUiClick(),H(!0),pe()});return}if(u==="connecting"){K.innerHTML=`
        <div class="mp-status-row">
          <span class="mp-dot dot-connecting"></span>
          <span class="mp-status-text">Joining ${os(f)}…</span>
        </div>
        <button class="btn btn-ghost btn-sm" id="mp-leave-btn" type="button" style="width:100%;">Cancel</button>
      `,K.querySelector("#mp-leave-btn").addEventListener("click",()=>{ke.playUiClick(),H(!0),pe()});return}if(u==="connected"){K.innerHTML=`
        <div class="mp-status-row">
          <span class="mp-dot dot-live"></span>
          <span class="mp-status-text">vs <strong>${os(m)}</strong></span>
          <span class="mp-room-pill">${os(f)}</span>
        </div>
        <button class="btn btn-danger btn-sm" id="mp-leave-btn" type="button" style="width:100%;">Leave Match</button>
      `,K.querySelector("#mp-leave-btn").addEventListener("click",()=>{ke.playUiClick(),H(!0),pe()});return}K.innerHTML=`
      ${u==="error"&&v?`<p class="mp-error-note">${os(v)}</p>`:""}
      <button class="btn btn-emerald btn-sm" id="mp-create-btn" type="button" style="width:100%;">
        <span class="icon icon-sm">${tt.link}</span>
        <span>Create Invite Link</span>
      </button>
      <div class="mp-or-divider"><span>or join via invite link</span></div>
      <div class="mp-join-row">
        <input
          type="text"
          class="text-input mp-join-input"
          id="mp-join-input"
          placeholder="Paste link or ACE-XXXX"
          autocomplete="off"
        />
        <button class="btn btn-ghost btn-sm" id="mp-join-btn" type="button">Join</button>
      </div>
    `,K.querySelector("#mp-create-btn").addEventListener("click",()=>{ke.playUiClick(),ze()});const M=K.querySelector("#mp-join-input"),G=()=>{ke.playUiClick(),ve(M.value)};K.querySelector("#mp-join-btn").addEventListener("click",G),M.addEventListener("keydown",j=>{j.key==="Enter"&&G()})}function ot(){!T()||!_||_.send({type:"state",st:Z,srv:oe,pPts:fe,bPts:q,pG:re,bG:be,rally:vt,bestR:at,spd:Sn,gTopSpd:Ut,gScore:wt,h:[Xt(ue.x),Xt(ue.y),Xt(ue.vx),Xt(ue.vy),Xt(ue.swingTimer),Xt(ue.swingDuration),ue.swingType,Xt(ue.powerWindow)],g:[Xt(me.swingTimer),Xt(me.swingDuration),me.swingType],ball:[Xt(P.x),Xt(P.y),Xt(P.z),Xt(P.vx),Xt(P.vy),Xt(P.vz),Xt(P.spin),P.isPower?1:0,P.bouncesOnSide,P.side]})}function it(M="player"){oe=M,vt=0,P.trail=[],P.bouncesOnSide=0,P.isPower=!1,P.predictedLanding=null,P.vx=0,P.vy=0,P.vz=0,P.spin=0,ue.hitCooldown=0,me.hitCooldown=0,ue.swingTimer=0,me.swingTimer=0;const G=(fe+q)%2===0;oe==="player"?(ue.x=G?1.55:-1.55,ue.y=xe.halfL+.55,T()||(me.x=G?-1.85:1.85,me.y=-12-.1),P.x=ue.x-.35,P.y=ue.y-.25,P.z=1.05,P.side="player",P.lastHitBy="player",Le=0):(T()||(me.x=G?-1.55:1.55,me.y=-12-.4),ue.x=G?1.8:-1.8,ue.y=xe.halfL+.3,P.x=me.x+.3,P.y=me.y+.25,P.z=1.05,P.side="bot",P.lastHitBy="bot",Le=.8),Z="serving",k(),T()&&(ot(),_.send({type:"evt",kind:"callout",text:oe==="bot"?"YOUR SERVE — SPACE OR CLICK":`${o().toUpperCase()} TO SERVE`,color:oe==="bot"?"#6ee7b7":"#38bdf8"}))}function Rt(M,G=!1,j=0){Z="serve_toss",Ye=.36,Ke=G,Ne=j;const Q=M?ue:me;Q.swingType="serve",Q.swingDuration=.48,Q.swingTimer=.48,P.x=Q.x+(M?-.22:.22),P.y=Q.y+(M?-.25:.25),P.z=1.25,P.vx=0,P.vy=0,P.vz=6.2}function Je(M,G,j,Q=0,U=!1){const Be=Vs[r],je=T(),st=Math.min(.28,vt*.016);let rt,ut;if(G){if(U)rt=(ue.x>0?-1:1)*(1.2+Math.random()*2.3)+Q*1.1,ut=-(xe.serviceL*.45+Math.random()*(xe.serviceL*.45));else{rt=Q*(j?3.85:3.45)+(Math.random()-.5)*.65;const Ue=ue.y<xe.serviceL+1.5;ut=j?-(xe.halfL-1.3-Math.random()*2.2):Ue?-(xe.serviceL*.72+Math.random()*2.6):-(xe.halfL-2.4-Math.random()*3.6)}rt=qt(rt,-4.2+.35,xe.singlesHalfW-.35)}else if(je){if(U)rt=(me.x<0?1:-1)*(1.2+Math.random()*2.3)+Q*1.1,ut=xe.serviceL*.45+Math.random()*(xe.serviceL*.45);else{rt=Q*(j?3.85:3.45)+(Math.random()-.5)*.65;const Ue=me.y>-6.4-1.5;ut=j?xe.halfL-1.3-Math.random()*2.2:Ue?xe.serviceL*.72+Math.random()*2.6:xe.halfL-2.4-Math.random()*3.6}rt=qt(rt,-4.2+.35,xe.singlesHalfW-.35)}else if(U)rt=(me.x<0?1:-1)*(1.1+Math.random()*2.2),ut=xe.serviceL*.45+Math.random()*(xe.serviceL*.45);else if(s==="rally")rt=qt((Math.random()-.5)*6.4,-4.2+.55,xe.singlesHalfW-.55),ut=xe.halfL-2.6-Math.random()*3.2;else{const Re=ue.x>0?-3.25:xe.singlesHalfW-.95;rt=qt(Re*(r==="champion"?.76:r==="pro"?.56:.34)+(Math.random()-.5)*Be.errorMargin*4.2,-4.2+.4,xe.singlesHalfW-.4),ut=j?xe.halfL-1.2-Math.random()*2.2:xe.halfL-2.6-Math.random()*4}const At=rt-P.x,$t=ut-P.y,pn=Math.hypot(At,$t),ln=je?1.04:G?1.03:Be.shotPace,V=(U?22:18.8)*ln*(1+st)*(j?1.22:1),ae=qt(pn/V,.46,1.18);P.spin=j?5.2:2.1;const Ze=xe.gravity+P.spin;P.vx=At/ae,P.vy=$t/ae;const lt=U?Math.max(2.3,P.z):qt(P.z,.75,1.85);P.vz=(.5*Ze*ae*ae-lt)/ae;const Dt=-P.y/(P.vy||.001);if(Dt>0&&Dt<ae){const Re=lt+P.vz*Dt-.5*Ze*Dt*Dt,Ue=j?xe.netH+.24:xe.netH+.52;Re<Ue&&(P.vz+=(Ue-Re)/Dt)}P.z=lt,P.lastHitBy=G?"player":"bot",P.bouncesOnSide=0,P.isPower=j,P.trail=[],pi();const Ft=Math.round(qt(V*(U?5.65:5.05)+(j?14:0)+(Math.random()*6-3),68,142));if(Sn=Ft,Ft>Ut&&(Ut=Ft),U||(M.swingType=(G?P.x>=M.x:P.x<=M.x)?"forehand":"backhand",M.swingDuration=.32,M.swingTimer=.32),M.hitCooldown=.3,ke.playTennisHit(j),j?(bn=G?5.5:3.2,Mn(P.x,P.y,P.z,"#fde047",16)):Mn(P.x,P.y,P.z,"#d9f99d",8),je&&_.send({type:"evt",kind:"hit",isPower:j,by:G?"host":"guest",x:Xt(P.x),y:Xt(P.y),z:Xt(P.z),mph:Ft}),U)G?j?(Zt+=1,$e+=15,Yt(`ACE SERVE · ${Ft} MPH`,"#fde047")):Yt(`SERVE · ${Ft} MPH`,"#6ee7b7"):je&&j&&(wt+=15,_.send({type:"evt",kind:"callout",text:`ACE SERVE · ${Ft} MPH`,color:"#fde047"}));else{vt+=1,vt>at&&(at=vt);const Re=Math.min(5,1+Math.floor(vt/4)),Ue=(j?20:10)*Re;G?($e+=Ue,j&&(Zt+=1,Yt(`POWER SMASH · ${Ft} MPH`,"#fde047"))):je&&(wt+=Ue,j&&_.send({type:"evt",kind:"callout",text:`POWER SMASH · ${Ft} MPH`,color:"#fde047"}))}k(),je&&ot()}function Ie(M,G){Z="gameover",M?$e+=s==="proset"?250:150:T()&&(wt+=s==="proset"?250:150),ke.playTennisMatchEnd(M);const j=Math.max(1,Math.round((performance.now()-dt-Et)/1e3)),Q=Oa({game:"tennis",subMode:s,score:$e,length:at,foodEaten:Zt,durationSec:j});T()&&_&&_.send({type:"evt",kind:"matchEnd",winner:M?"player":"bot",gScore:wt,bestR:at,gTopSpd:Ut,durSec:j}),qn(),k(),t&&t(),Ee.textContent=Q.isNewBest&&$e>0?"NEW HIGH SCORE!":D()?"ONLINE 1v1":In[s].badge,nt.textContent=G,Y.textContent=D()?M?`You defeated ${m}!`:`${m} won this match.`:`Best in ${In[s].label}: ${c().toLocaleString()} PTS`,le.style.display="none",We.style.display="grid",Mt.textContent=$e.toLocaleString(),pt.textContent=String(at),It.textContent=`${Ut||Sn||0} MPH`,Xe.style.display="flex",ge.textContent=D()?"Rematch":"Play Again",et.style.display=D()?"none":"inline-flex",De.classList.remove("hidden")}function Ht(M,G){if(Z!=="playing")return;const j=M==="player";if(ke.playTennisPoint(j),P.predictedLanding=null,s==="rally"&&!D()){if(j)$e+=45+vt*5,Yt(vt===0?"ACE! +45":"CLEAN WINNER! +45","#10b981");else if(Me-=1,Yt(Me>0?`${Me} ${Me===1?"BALL":"BALLS"} LEFT`:"FINAL BALL OUT","#fb7185"),Me<=0){Ie(!1,"RALLY COMPLETE");return}Z="point_pause",ft=.95,k();return}const Q=T()?m.toUpperCase():"CPU";if(j?(fe+=1,$e+=50+vt*8,Yt(vt===0?`ACE! ${Sn} MPH`:G||"WINNER!","#10b981")):(q+=1,T()&&(wt+=50+vt*8),Yt(G||`POINT ${Q}`,"#fb7185")),T()&&_&&_.send({type:"evt",kind:"point",winner:M,winText:vt===0?`ACE! ${Sn} MPH`:"WINNER!",loseText:G||`POINT ${o().toUpperCase()}`}),s==="tiebreak"){const U=fe>=5&&fe-q>=2||fe>=7,Be=q>=5&&q-fe>=2||q>=7;if(U){Ie(!0,"MATCH VICTORY!");return}if(Be){Ie(!1,"MATCH OVER");return}}else if(s==="proset"){if(fe>=4&&fe-q>=2){if(re+=1,fe=0,q=0,$e+=100,re>=2){Ie(!0,"SET CHAMPION!");return}Yt(`GAME YOU (${re} - ${be})`,"#fde047")}else if(q>=4&&q-fe>=2){if(be+=1,fe=0,q=0,T()&&(wt+=100),be>=2){Ie(!1,"SET LOST");return}Yt(`GAME ${Q} (${re} - ${be})`,"#fb7185")}}Z="point_pause",ft=1.08,k(),T()&&ot()}function ct(M="ready"){fe=0,q=0,re=0,be=0,Me=3,$e=0,wt=0,vt=0,at=0,Zt=0,Ut=0,Sn=0,bn=0,cn=0,fn.length=0,dt=performance.now(),Et=0,it("player"),M==="ready"?(Z="ready",Ee.textContent=In[s].badge,nt.textContent=In[s].label.toUpperCase(),Y.textContent=In[s].shortDesc,le.style.display="none",We.style.display="none",Xe.style.display="flex",ge.textContent="Start Match",et.style.display="inline-flex",De.classList.remove("hidden")):(De.classList.add("hidden"),Yt("YOUR SERVE — SPACE OR CLICK","#6ee7b7"),T()&&ot()),k()}function Lt(){if(d==="online"&&u!=="connected"){(u==="idle"||u==="error")&&ze();return}if(b()){if(Z==="ready"||Z==="gameover"){_.send({type:"cmd",cmd:"start"});return}if(Z==="paused"){_.send({type:"cmd",cmd:"pause"});return}if(Z==="serving"&&oe==="player"){const M=(Se.has("arrowright")||Se.has("d")?.65:0)-(Se.has("arrowleft")||Se.has("a")?.65:0);ue.swingType="serve",ue.swingDuration=.48,ue.swingTimer=.48,_.send({type:"action",action:"serve",aimX:M});return}if(Z==="serve_toss"&&oe==="player"){_.send({type:"action",action:"serve_boost"});return}Z==="playing"&&(ue.powerWindow=.25,ue.swingType=P.x>=ue.x?"forehand":"backhand",ue.swingDuration=.3,ue.swingTimer=.3,_.send({type:"action",action:"swing"}));return}if(Z==="ready"||Z==="gameover"){ct("playing");return}if(Z==="paused"){mn();return}if(Z==="serving"&&oe==="player"){const M=(Se.has("arrowright")||Se.has("d")?.65:0)-(Se.has("arrowleft")||Se.has("a")?.65:0);Rt(!0,!0,M);return}if(Z==="serve_toss"&&oe==="player"){Ke=!0;return}Z==="playing"&&(ue.powerWindow=.25,ue.swingType=P.x>=ue.x?"forehand":"backhand",ue.swingDuration=.3,ue.swingTimer=.3)}function mn(){if(b()){_?.send({type:"cmd",cmd:"pause"});return}if(Z==="ready"||Z==="gameover"){ct("playing");return}Z==="paused"?(Z=mt,Et+=performance.now()-O,De.classList.add("hidden"),ke.playUiClick(),k(),T()&&ot()):(Z==="playing"||Z==="serving"||Z==="serve_toss"||Z==="point_pause")&&(mt=Z,Z="paused",O=performance.now(),Ee.textContent="PAUSED",nt.textContent="MATCH PAUSED",Y.textContent=`Score: ${$e.toLocaleString()} · Best Rally: ${at}`,le.style.display="none",We.style.display="none",Xe.style.display="flex",ge.textContent="Resume Match",et.style.display="none",De.classList.remove("hidden"),ke.playUiClick(),k(),T()&&ot())}function Qt(M){let j=0,Q=0;if((Se.has("arrowleft")||Se.has("a"))&&(j-=1),(Se.has("arrowright")||Se.has("d"))&&(j+=1),(Se.has("arrowup")||Se.has("w"))&&(Q-=1),(Se.has("arrowdown")||Se.has("s"))&&(Q+=1),j!==0||Q!==0){de=null;const je=Math.hypot(j,Q);ue.vx=j/je*8.4,ue.vy=Q/je*8.4,ue.x+=ue.vx*M,ue.y+=ue.vy*M}else if(de){const je=de.x-ue.x,st=de.y-ue.y,rt=Math.hypot(je,st);if(rt>.08){const ut=Math.min(rt,9.911999999999999*M);ue.vx=je/rt*(ut/M),ue.vy=st/rt*(ut/M),ue.x+=je/rt*ut,ue.y+=st/rt*ut}else ue.vx=0,ue.vy=0}else ue.vx*=.8,ue.vy*=.8;const U=Math.hypot(ue.vx,ue.vy);U>.4&&(ue.stride+=U*M*2.1,Math.abs(ue.vx)>.6&&(ue.facing=Math.sign(ue.vx)));const Be=(Z==="serving"||Z==="serve_toss")&&oe==="player";ue.x=qt(ue.x,-5.5-1.2,xe.halfW+1.2),ue.y=qt(ue.y,Be?xe.halfL-.1:1.7,xe.halfL+2.5),ue.swingTimer>0&&(ue.swingTimer=Math.max(0,ue.swingTimer-M)),ue.powerWindow>0&&(ue.powerWindow=Math.max(0,ue.powerWindow-M)),ue.hitCooldown>0&&(ue.hitCooldown=Math.max(0,ue.hitCooldown-M))}function ci(M){bn>.05&&(bn=Math.max(0,bn-M*20)),cn>.01&&(cn=Math.max(0,cn-M*3.5));for(let Q=fn.length-1;Q>=0;Q--){const U=fn[Q];if(U.life-=M,U.life<=0){fn.splice(Q,1);continue}if(U.type==="ring"){const Be=1-U.life/U.maxLife;U.r=.14+Be*(U.maxR-.14)}else U.x+=U.vx*M,U.y+=U.vy*M,U.vz-=9.5*M,U.z=Math.max(.02,U.z+U.vz*M)}if(Z==="ready"||Z==="paused"||Z==="gameover")return;if(b()){if(Qt(M),y.active){const Q=1-Math.exp(-M*18);me.x+=(y.x-me.x)*Q,me.y+=(y.y-me.y)*Q,me.vx=y.vx,me.vy=y.vy;const U=Math.hypot(me.vx,me.vy);U>.4&&(me.stride+=U*M*2.1)}if(me.swingTimer>0&&(me.swingTimer=Math.max(0,me.swingTimer-M)),Z==="playing"){const Q=xe.gravity+P.spin;P.x+=P.vx*M,P.y+=P.vy*M,P.vz-=Q*M,P.z=Math.max(.1,P.z+P.vz*M),P.trail.push({x:P.x,y:P.y,z:P.z,power:P.isPower}),P.trail.length>15&&P.trail.shift()}else Z==="serving"&&oe==="player"&&(P.x=ue.x-.28,P.y=ue.y-.25,P.z=Math.abs(Math.sin(performance.now()*.0055))*.95+.12);g+=M,g>=.028&&(g=0,_?.send({type:"input",x:Xt(ue.x),y:Xt(ue.y),vx:Xt(ue.vx),vy:Xt(ue.vy)}));return}if(Qt(M),me.swingTimer>0&&(me.swingTimer=Math.max(0,me.swingTimer-M)),me.powerWindow>0&&(me.powerWindow=Math.max(0,me.powerWindow-M)),me.hitCooldown>0&&(me.hitCooldown=Math.max(0,me.hitCooldown-M)),T()&&h.active){const Q=1-Math.exp(-M*20);me.x+=(h.x-me.x)*Q,me.y+=(h.y-me.y)*Q,me.vx=h.vx,me.vy=h.vy;const U=Math.hypot(me.vx,me.vy);U>.4&&(me.stride+=U*M*2.1)}if(Z==="point_pause"){if(ft-=M,ft<=0){const Q=s==="rally"&&!D()||(fe+q)%2===0?"player":"bot";it(Q),Q==="player"&&Yt("YOUR SERVE","#6ee7b7")}T()&&(g+=M,g>=.03&&(g=0,ot()));return}if(Z==="serving"){oe==="player"?(P.x=ue.x-.28,P.y=ue.y-.25,P.z=Math.abs(Math.sin(performance.now()*.0055))*.95+.12):(P.x=me.x+.25,P.y=me.y+.25,P.z=Math.abs(Math.sin(performance.now()*.006))*.9+.12,T()||(Le-=M,Le<=0&&Rt(!1,!1,0))),T()&&(g+=M,g>=.03&&(g=0,ot()));return}if(Z==="serve_toss"){const Q=oe==="player"?ue:me;P.x=Q.x+(oe==="player"?-.18:.18),P.y=Q.y+(oe==="player"?-.22:.22),P.vz-=xe.gravity*M,P.z=Math.max(1.2,P.z+P.vz*M),Ye-=M,Ye<=0&&(Z="playing",Je(Q,oe==="player",Ke,Ne,!0)),T()&&(g+=M,g>=.028&&(g=0,ot()));return}const G=P.y,j=xe.gravity+P.spin;if(P.x+=P.vx*M,P.y+=P.vy*M,P.vz-=j*M,P.z+=P.vz*M,P.trail.push({x:P.x,y:P.y,z:P.z,power:P.isPower}),P.trail.length>15&&P.trail.shift(),(G<0&&P.y>=0||G>0&&P.y<=0)&&(P.bouncesOnSide=0,P.side=P.y>=0?"player":"bot",P.z<xe.netH+.28&&(cn=1),pi()),P.z<=.1){P.z=.1;const Q=Ws[a].bounceRestitution;if(P.vz=Math.max(3.1,Math.abs(P.vz)*Q),P.vy*=.96,P.vx*=.96,P.spin*=.45,P.bouncesOnSide+=1,P.predictedLanding=null,ke.playTennisBounce(),Di(P.x,P.y),T()&&_.send({type:"evt",kind:"bounce",x:Xt(P.x),y:Xt(P.y)}),P.bouncesOnSide>=2){const U=P.side==="player"?"bot":"player";Ht(U,U==="player"?"WINNER!":"DOUBLE BOUNCE");return}}if(!T()){const Q=Vs[r],U=s==="rally"?7.4:Q.botSpeed;let Be=0,je=-12+.6;P.vy<0&&(P.predictedLanding&&P.predictedLanding.y<0?(Be=qt(P.predictedLanding.x,-5.5-.8,xe.halfW+.8),je=qt(P.predictedLanding.y-1.15,-12-2.2,-2)):(Be=qt(P.x+P.vx*.28,-5.5-.8,xe.halfW+.8),je=qt(P.y-1,-12-2.2,-2)));const st=Be-me.x,rt=je-me.y,ut=Math.hypot(st,rt);if(ut>.1){const At=Math.min(ut,U*M);me.vx=st/ut*(At/M),me.vy=rt/ut*(At/M),me.x+=st/ut*At,me.y+=rt/ut*At,me.stride+=At*2.2,Math.abs(me.vx)>.5&&(me.facing=Math.sign(me.vx))}else me.vx*=.8,me.vy*=.8}if(P.vy>0&&P.y>.8&&ue.hitCooldown<=0){const Q=P.x-ue.x,U=P.y-ue.y,Be=Math.hypot(Q,U),je=ue.powerWindow>0?1.88:1.48;if(Be<=je&&P.z<2.75){const st=ue.powerWindow>0,rt=qt(ue.vx/8.4,-1,1),ut=qt(Q/1.4,-1,1),At=qt(rt*.55+ut*.65,-1,1);ue.powerWindow=0,Je(ue,!0,st,At,!1);return}}if(P.vy<0&&P.y<-.8&&me.hitCooldown<=0){const Q=P.x-me.x,U=P.y-me.y,Be=Math.hypot(Q,U),je=T()&&me.powerWindow>0?1.88:1.48;if(Be<=je&&P.z<2.75){if(T()){const st=me.powerWindow>0,rt=qt(me.vx/8.4,-1,1),ut=qt(Q/1.4,-1,1),At=qt(rt*.55+ut*.65,-1,1);me.powerWindow=0,Je(me,!1,st,At,!1)}else{const st=Vs[r],rt=s!=="rally"&&Math.random()<st.powerChance;Je(me,!1,rt,0,!1)}return}}if(P.y>xe.apronNear)Ht("bot","UNRETURNED");else if(P.y<xe.apronFar)Ht("player","BASELINE WINNER!");else if(Math.abs(P.x)>xe.apronW){const Q=P.side==="player"?"bot":"player";Ht(Q,Q==="player"?"CROSS-COURT WINNER!":"PASSED WIDE")}T()&&(g+=M,g>=.028&&(g=0,ot()))}function Ct(M,G,j,Q,U){const Be=bt(M,G,0),je=bt(j,G,0),st=bt(j,Q,0),rt=bt(M,Q,0);p.fillStyle=U,p.beginPath(),p.moveTo(Be.x,Be.y),p.lineTo(je.x,je.y),p.lineTo(st.x,st.y),p.lineTo(rt.x,rt.y),p.closePath(),p.fill()}function Ot(M,G,j,Q,U=2.6,Be){const je=bt(M,G,0),st=bt(j,Q,0);p.strokeStyle=Be,p.lineWidth=U,p.beginPath(),p.moveTo(je.x,je.y),p.lineTo(st.x,st.y),p.stroke()}function $n(M){const G=Ws[a],j=M*.001,Q=p.createLinearGradient(0,0,0,190);Q.addColorStop(0,"#040812"),Q.addColorStop(.55,G.stadiumTop),Q.addColorStop(1,G.apronTop),p.fillStyle=Q,p.fillRect(0,0,Un,Tr);for(let ae=0;ae<5;ae++)p.fillStyle=ae%2===0?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.22)",p.fillRect(0,4+ae*15,Un,14);for(const ae of se){const Ze=Math.sin(j*1.4+ae.phase)*.6;p.fillStyle=ae.color,p.globalAlpha=.24,p.beginPath(),p.arc(ae.x,ae.y+Ze,ae.r,0,Math.PI*2),p.fill()}p.globalAlpha=1;const U=p.createRadialGradient(Un*.16,10,8,Un*.28,180,320);U.addColorStop(0,"rgba(224, 242, 254, 0.18)"),U.addColorStop(1,"rgba(224, 242, 254, 0)"),p.fillStyle=U,p.fillRect(0,0,Un,420);const Be=p.createRadialGradient(Un*.84,10,8,Un*.72,180,320);Be.addColorStop(0,"rgba(224, 242, 254, 0.18)"),Be.addColorStop(1,"rgba(224, 242, 254, 0)"),p.fillStyle=Be,p.fillRect(0,0,Un,420);const je=p.createLinearGradient(0,bt(0,xe.apronFar,0).y,0,Tr);je.addColorStop(0,G.apronTop),je.addColorStop(1,G.apronBottom),Ct(-18,xe.apronFar,18,xe.apronNear+4,je);const st=bt(-13.5,xe.apronFar+.4,0),rt=bt(13.5,xe.apronFar+.4,0),ut=bt(-13.5,xe.apronFar+.4,1.85),At=bt(13.5,xe.apronFar+.4,1.85);p.fillStyle=G.wall,p.beginPath(),p.moveTo(ut.x,ut.y),p.lineTo(At.x,At.y),p.lineTo(rt.x,rt.y),p.lineTo(st.x,st.y),p.closePath(),p.fill(),p.strokeStyle=G.wallAccent,p.lineWidth=2,p.beginPath(),p.moveTo(ut.x,ut.y),p.lineTo(At.x,At.y),p.stroke();const $t=bt(0,xe.apronFar+.4,.92);p.save(),p.fillStyle="rgba(255, 255, 255, 0.24)",p.font="800 11px Orbitron, sans-serif",p.textAlign="center",p.textBaseline="middle",p.fillText(D()?`LIVE 1v1   •   ROOM ${f}   •   ACE OPEN`:"ACE OPEN   •   GRAND ARENA   •   ACE OPEN",$t.x,$t.y),p.restore();const pn=10,ln=xe.halfL*2/pn;for(let ae=0;ae<pn;ae++){const Ze=-12+ae*ln,lt=Ze+ln;Ct(-5.5,Ze,xe.halfW,lt,ae%2===0?G.courtA:G.courtB)}const X=p.createLinearGradient(0,bt(0,-12,0).y,0,bt(0,xe.halfL,0).y);X.addColorStop(0,"rgba(0, 0, 0, 0.14)"),X.addColorStop(.45,"rgba(255, 255, 255, 0.05)"),X.addColorStop(1,"rgba(0, 0, 0, 0.1)"),Ct(-5.5,-12,xe.halfW,xe.halfL,X);const V=G.line;Ot(-5.5,-12,xe.halfW,-12,2.2,V),Ot(-5.5,xe.halfL,xe.halfW,xe.halfL,3.6,V),Ot(-5.5,-12,-5.5,xe.halfL,2.8,V),Ot(xe.halfW,-12,xe.halfW,xe.halfL,2.8,V),Ot(-4.2,-12,-4.2,xe.halfL,2.5,V),Ot(xe.singlesHalfW,-12,xe.singlesHalfW,xe.halfL,2.5,V),Ot(-4.2,-6.4,xe.singlesHalfW,-6.4,2.3,V),Ot(-4.2,xe.serviceL,xe.singlesHalfW,xe.serviceL,2.8,V),Ot(0,-6.4,0,xe.serviceL,2.4,V),Ot(0,-12,0,-12+.5,2.2,V),Ot(0,xe.halfL,0,xe.halfL-.55,3,V),Gt()}function Gt(){const M=bt(-7.05,0,0),G=bt(-5.5-1.55,0,2.05),j=M.scale;p.save(),p.fillStyle="rgba(0, 0, 0, 0.28)",p.beginPath(),p.ellipse(M.x+8,M.y+2,.55*j,.22*j,0,0,Math.PI*2),p.fill(),p.strokeStyle="#cbd5e1",p.lineWidth=Math.max(1.5,.07*j),p.beginPath(),p.moveTo(M.x-.34*j,M.y),p.lineTo(G.x-.24*j,G.y),p.moveTo(M.x+.34*j,M.y),p.lineTo(G.x+.24*j,G.y);for(let Q=.25;Q<=.75;Q+=.25){const U=M.y+(G.y-M.y)*Q;p.moveTo(M.x-.28*j,U),p.lineTo(M.x+.28*j,U)}p.stroke(),p.fillStyle="#0f172a",p.fillRect(G.x-.36*j,G.y-.14*j,.72*j,.16*j),p.fillStyle="#1e293b",p.fillRect(G.x-.38*j,G.y-.68*j,.14*j,.56*j),p.fillStyle="#334155",p.beginPath(),p.arc(G.x+.04*j,G.y-.52*j,.2*j,0,Math.PI*2),p.fill(),p.fillStyle="#f8fafc",p.fillRect(G.x-.15*j,G.y-.35*j,.36*j,.24*j),p.restore()}function Kt(){const M=xe.halfW+.58,G=bt(-M,0,0),j=bt(M,0,0),Q=bt(-M,0,xe.netH),U=bt(M,0,xe.netH),Be=bt(0,0,0),je=bt(0,0,xe.netH*.91),st=cn>0?Math.sin(performance.now()*.04)*cn*3:0;p.save();const rt=bt(-M,.65,0),ut=bt(M,.65,0);p.fillStyle="rgba(0, 0, 0, 0.25)",p.beginPath(),p.moveTo(G.x,G.y),p.lineTo(j.x,j.y),p.lineTo(ut.x,ut.y),p.lineTo(rt.x,rt.y),p.closePath(),p.fill(),p.fillStyle="rgba(10, 16, 28, 0.32)",p.beginPath(),p.moveTo(Q.x,Q.y),p.quadraticCurveTo(je.x,je.y+st,U.x,U.y),p.lineTo(j.x,j.y),p.lineTo(G.x,G.y),p.closePath(),p.fill(),p.strokeStyle="rgba(226, 232, 240, 0.32)",p.lineWidth=1;const At=34;for(let $t=1;$t<At;$t++){const pn=$t/At,ln=-M+pn*(M*2),X=xe.netH*(1-.09*Math.sin(pn*Math.PI)),V=bt(ln,0,0),ae=bt(ln,0,X);p.beginPath(),p.moveTo(V.x,V.y),p.lineTo(ae.x,ae.y+st*Math.sin(pn*Math.PI)),p.stroke()}for(let $t=.22;$t<xe.netH-.08;$t+=.24){const pn=bt(-M,0,$t),ln=bt(0,0,$t*.92),X=bt(M,0,$t);p.beginPath(),p.moveTo(pn.x,pn.y),p.quadraticCurveTo(ln.x,ln.y+st*.6,X.x,X.y),p.stroke()}p.strokeStyle="#f8fafc",p.lineWidth=4.2,p.beginPath(),p.moveTo(Q.x,Q.y),p.quadraticCurveTo(je.x,je.y+st,U.x,U.y),p.stroke(),p.strokeStyle="#f8fafc",p.lineWidth=3.2,p.beginPath(),p.moveTo(Be.x,Be.y),p.lineTo(je.x,je.y+st),p.stroke(),p.strokeStyle="#1e293b",p.lineWidth=6.5,p.lineCap="round",p.beginPath(),p.moveTo(G.x,G.y),p.lineTo(Q.x,Q.y-2),p.moveTo(j.x,j.y),p.lineTo(U.x,U.y-2),p.stroke(),p.strokeStyle="#94a3b8",p.lineWidth=2.5,p.beginPath(),p.moveTo(G.x-1,G.y),p.lineTo(Q.x-1,Q.y-2),p.moveTo(j.x-1,j.y),p.lineTo(U.x-1,U.y-2),p.stroke(),p.restore()}function En(M,G,j){const Q=bt(M.x,M.y,0),U=Q.scale,Be=j*.001,st=Math.hypot(M.vx,M.vy)>.45,rt=st?Math.abs(Math.sin(M.stride))*.09:Math.sin(Be*4.5+(G?0:1.5))*.03,ut=M.swingTimer>0,At=ut?1-M.swingTimer/M.swingDuration:0,$t=ut&&M.swingType==="serve",pn=ut&&M.swingType==="backhand",ln=M.powerWindow>0,X=G?{shirt:"#0284c7",shirtTrim:"#38bdf8",shorts:"#0f172a",skin:"#f1c29b",skinShade:"#d9a075",hair:"#1e1b2e",headband:"#38bdf8",shoe:"#f8fafc",shoeAccent:"#0ea5e9",racket:"#00f5ff"}:{shirt:"#e11d48",shirtTrim:"#fda4af",shorts:"#1e293b",skin:"#e8b691",skinShade:"#ce956d",hair:"#2d1c12",headband:"#fb7185",shoe:"#f8fafc",shoeAccent:"#f43f5e",racket:"#fb7185"};p.save(),p.translate(Q.x,Q.y),p.fillStyle="rgba(0, 0, 0, 0.36)",p.beginPath(),p.ellipse(.08*U,.04*U,.52*U,.22*U,0,0,Math.PI*2),p.fill(),ln&&(p.strokeStyle="rgba(253, 224, 71, 0.9)",p.lineWidth=Math.max(2,.06*U),p.beginPath(),p.ellipse(0,0,.85*U,.36*U,0,0,Math.PI*2),p.stroke());const V=$t?Math.sin(At*Math.PI)*.34:rt,ae=qt(M.vx*.025,-.18,.18)*U,Ze=st?Math.sin(M.stride):0,lt=-.22*U+Ze*.16*U,Dt=.22*U-Ze*.16*U,Ft=-(st?Math.max(0,Ze)*.14*U:0),Re=-(st?Math.max(0,-Ze)*.14*U:0),Ue=-(.86+V)*U,_t=ae*.5;Tn(p,_t-.15*U,Ue,lt,Ft,U,X),Tn(p,_t+.15*U,Ue,Dt,Re,U,X),p.fillStyle=X.shorts,p.beginPath(),p.moveTo(_t-.28*U,Ue-.08*U),p.lineTo(_t+.28*U,Ue-.08*U),p.lineTo(_t+.31*U,Ue+.26*U),p.lineTo(_t+.05*U,Ue+.26*U),p.lineTo(_t,Ue+.12*U),p.lineTo(_t-.05*U,Ue+.26*U),p.lineTo(_t-.31*U,Ue+.26*U),p.closePath(),p.fill();const yt=Ue-.62*U,en=ae*.85,dn=.34*U;p.fillStyle=X.shirt,p.beginPath(),p.moveTo(en-dn,yt),p.quadraticCurveTo(en,yt-.07*U,en+dn,yt),p.lineTo(_t+.25*U,Ue-.04*U),p.lineTo(_t-.25*U,Ue-.04*U),p.closePath(),p.fill(),p.strokeStyle=X.shirtTrim,p.lineWidth=Math.max(1.5,.065*U),p.beginPath(),p.moveTo(en-dn*.88,yt+.06*U),p.lineTo(_t-.22*U,Ue-.08*U),p.moveTo(en+dn*.88,yt+.06*U),p.lineTo(_t+.22*U,Ue-.08*U),p.stroke(),p.fillStyle="#f8fafc",p.beginPath(),p.ellipse(en,yt+.02*U,.12*U,.05*U,0,0,Math.PI*2),p.fill();const Bn=pn?1:-1,Ii=en+Bn*dn*.92,Ui=yt+.08*U,Xn=$t&&At<.55?Ii-.1*U:Ii+Bn*.24*U,fr=$t&&At<.55?Ui-.55*U:Ui+.26*U+Math.sin(M.stride)*.06*U;p.strokeStyle=X.skin,p.lineWidth=Math.max(2.5,.115*U),p.lineCap="round",p.beginPath(),p.moveTo(Ii,Ui),p.lineTo(Xn,fr),p.stroke();const gn=en,Dn=yt-.24*U,li=.2*U;p.fillStyle=X.skinShade,p.fillRect(gn-.07*U,yt-.08*U,.14*U,.11*U),p.fillStyle=X.skin,p.beginPath(),p.arc(gn,Dn,li,0,Math.PI*2),p.fill(),G?(p.fillStyle=X.hair,p.beginPath(),p.arc(gn,Dn-.02*U,li*1.02,Math.PI*.88,Math.PI*2.12),p.fill(),p.beginPath(),p.arc(gn,Dn+.02*U,li*.92,0,Math.PI*2),p.fill(),p.strokeStyle=X.headband,p.lineWidth=Math.max(2,.075*U),p.beginPath(),p.moveTo(gn-li*.96,Dn-.03*U),p.quadraticCurveTo(gn,Dn+.03*U,gn+li*.96,Dn-.03*U),p.stroke()):(p.fillStyle=X.hair,p.beginPath(),p.arc(gn,Dn-.03*U,li*1.03,Math.PI,Math.PI*2),p.fill(),p.strokeStyle=X.headband,p.lineWidth=Math.max(2,.07*U),p.beginPath(),p.moveTo(gn-li*.95,Dn-.05*U),p.lineTo(gn+li*.95,Dn-.05*U),p.stroke(),p.fillStyle="#0f172a",p.beginPath(),p.arc(gn-.065*U,Dn+.02*U,Math.max(1.2,.028*U),0,Math.PI*2),p.arc(gn+.065*U,Dn+.02*U,Math.max(1.2,.028*U),0,Math.PI*2),p.fill());const Qi=pn?-1:1,to=en+Qi*dn*.92,Es=yt+.08*U;let ki;if($t)ki=-Math.PI*.85+At*Math.PI*1.35;else if(ut){const ml=Math.sin(At*Math.PI);ki=Qi>0?.55-ml*2.05:Math.PI-.55+ml*2.05}else ki=Qi>0?.35+Math.sin(Be*4)*.05:Math.PI-.35;const qr=to+Math.cos(ki)*.42*U,Xr=Es+Math.sin(ki)*.42*U;p.strokeStyle=X.skin,p.lineWidth=Math.max(2.6,.12*U),p.lineCap="round",p.beginPath(),p.moveTo(to,Es),p.lineTo(qr,Xr),p.stroke(),p.strokeStyle=X.headband,p.lineWidth=Math.max(2.2,.11*U),p.beginPath(),p.moveTo(qr-Math.cos(ki)*.09*U,Xr-Math.sin(ki)*.09*U),p.lineTo(qr,Xr),p.stroke(),p.save(),p.translate(qr,Xr);const _h=ki+(ut?Qi>0?-.35:.35:-.45*Qi);p.rotate(_h),ut&&At>.15&&At<.72&&(p.strokeStyle=ln||P.isPower?"rgba(253, 224, 71, 0.5)":"rgba(255, 255, 255, 0.28)",p.lineWidth=Math.max(3,.18*U),p.beginPath(),p.arc(0,0,.58*U,-.75,.45),p.stroke()),p.strokeStyle="#0f172a",p.lineWidth=Math.max(2.4,.075*U),p.beginPath(),p.moveTo(-.04*U,0),p.lineTo(.24*U,0),p.stroke(),p.strokeStyle="#e2e8f0",p.lineWidth=Math.max(1.5,.045*U),p.beginPath(),p.moveTo(.22*U,0),p.lineTo(.36*U,-.1*U),p.moveTo(.22*U,0),p.lineTo(.36*U,.1*U),p.stroke(),p.fillStyle=ln?"rgba(253, 224, 71, 0.34)":"rgba(248, 250, 252, 0.22)",p.beginPath(),p.ellipse(.56*U,0,.25*U,.17*U,0,0,Math.PI*2),p.fill(),p.strokeStyle="rgba(255, 255, 255, 0.45)",p.lineWidth=.8,p.beginPath(),p.moveTo(.36*U,0),p.lineTo(.76*U,0),p.moveTo(.56*U,-.15*U),p.lineTo(.56*U,.15*U),p.stroke(),p.strokeStyle=ln?"#fde047":X.racket,p.lineWidth=Math.max(2,.06*U),p.beginPath(),p.ellipse(.56*U,0,.25*U,.17*U,0,0,Math.PI*2),p.stroke(),p.restore(),p.restore()}function Tn(M,G,j,Q,U,Be,je){const st=(G+Q)*.5,rt=(j+U)*.5;M.strokeStyle=je.skinShade,M.lineWidth=Math.max(2.6,.13*Be),M.lineCap="round",M.beginPath(),M.moveTo(G,j+.12*Be),M.lineTo(st,rt),M.lineTo(Q,U-.06*Be),M.stroke(),M.strokeStyle="#f8fafc",M.lineWidth=Math.max(2.6,.135*Be),M.beginPath(),M.moveTo(Q,U-.2*Be),M.lineTo(Q,U-.04*Be),M.stroke(),M.fillStyle=je.shoe,M.beginPath(),M.ellipse(Q,U,.14*Be,.075*Be,0,0,Math.PI*2),M.fill(),M.fillStyle=je.shoeAccent,M.fillRect(Q-.11*Be,U+.01*Be,.22*Be,.035*Be)}function dr(M){if(!P.predictedLanding||P.vy<=0)return;const{x:G,y:j}=P.predictedLanding;if(Math.abs(G)>xe.apronW||j>xe.apronNear)return;const Q=bt(G,j,.02),U=.85+Math.sin(M*.012)*.18,Be=.42*Q.scale*U,je=.18*Q.scale*U;p.save(),p.strokeStyle=P.isPower?"rgba(253, 224, 71, 0.85)":"rgba(110, 231, 183, 0.82)",p.lineWidth=2,p.beginPath(),p.ellipse(Q.x,Q.y,Be,je,0,0,Math.PI*2),p.stroke(),p.fillStyle=P.isPower?"rgba(253, 224, 71, 0.22)":"rgba(110, 231, 183, 0.18)",p.beginPath(),p.ellipse(Q.x,Q.y,Be*.48,je*.48,0,0,Math.PI*2),p.fill(),p.restore()}function Zi(M){const G=bt(P.x,P.y,.02),j=Math.max(.38,1-P.z/5.5);p.fillStyle=`rgba(0, 0, 0, ${.42*j})`,p.beginPath(),p.ellipse(G.x,G.y,.22*G.scale*j,.1*G.scale*j,0,0,Math.PI*2),p.fill();for(let st=0;st<P.trail.length;st++){const rt=P.trail[st],ut=(st+1)/P.trail.length,At=bt(rt.x,rt.y,rt.z),$t=Math.max(2,(.09+ut*.11)*At.scale);p.fillStyle=rt.power?`rgba(253, 224, 71, ${ut*.52})`:`rgba(217, 249, 157, ${ut*.34})`,p.beginPath(),p.arc(At.x,At.y,$t,0,Math.PI*2),p.fill()}const Q=bt(P.x,P.y,P.z);if(Z==="serving"&&oe==="player"){const st=14+Math.sin(M*.009)*5;p.strokeStyle="rgba(253, 224, 71, 0.85)",p.lineWidth=2,p.beginPath(),p.arc(Q.x,Q.y,st,0,Math.PI*2),p.stroke()}const U=qt(.18*Q.scale,4.5,13.5);p.save(),p.shadowColor=P.isPower?"#fde047":"#bef264",p.shadowBlur=P.isPower?18:9;const Be=p.createRadialGradient(Q.x-U*.3,Q.y-U*.3,1,Q.x,Q.y,U);Be.addColorStop(0,"#fefce8"),Be.addColorStop(.55,P.isPower?"#facc15":"#bef264"),Be.addColorStop(1,P.isPower?"#ea580c":"#65a30d"),p.fillStyle=Be,p.beginPath(),p.arc(Q.x,Q.y,U,0,Math.PI*2),p.fill(),p.shadowBlur=0,p.strokeStyle="rgba(255, 255, 255, 0.78)",p.lineWidth=Math.max(1,U*.16);const je=M*.012%(Math.PI*2);p.beginPath(),p.arc(Q.x,Q.y,U*.65,je,je+2),p.stroke(),p.restore()}function Wr(){for(const M of fn){const G=Math.max(0,M.life/M.maxLife),j=bt(M.x,M.y,M.z||.02);p.save(),p.globalAlpha=G,M.type==="ring"?(p.strokeStyle=M.color,p.lineWidth=2.2,p.beginPath(),p.ellipse(j.x,j.y,M.r*j.scale,M.r*j.scale*.42,0,0,Math.PI*2),p.stroke()):(p.fillStyle=M.color,p.beginPath(),p.arc(j.x,j.y,M.size*G,0,Math.PI*2),p.fill()),p.restore()}}function mi(M){p.save(),bn>.1&&p.translate((Math.random()-.5)*bn,(Math.random()-.5)*bn),$n(M),dr(M),Wr(),En(me,!1,M),P.y<0&&Zi(M),Kt(),P.y>=0&&P.y<ue.y?(Zi(M),En(ue,!0,M)):(En(ue,!0,M),P.y>=0&&Zi(M)),p.restore()}function qn(){const M=Qs("tennis"),G=d==="online"?[In.tiebreak,In.proset]:Object.values(In);He.innerHTML=G.map(j=>{const Q=M.byMode?.[j.id]?.best||0,U=b()?"disabled":"";return`
          <button class="choice-card ${j.id===s?"active-emerald":""}" data-tn-mode="${j.id}" type="button" ${U}>
            <div class="choice-main">
              <span class="choice-title">${j.label}</span>
              <span class="choice-sub">${j.badge}</span>
            </div>
            <div class="choice-meta">BEST ${Q}</div>
          </button>
        `}).join(""),He.querySelectorAll("[data-tn-mode]").forEach(j=>{j.addEventListener("click",()=>{if(b())return;const Q=j.dataset.tnMode;Q!==s&&(ke.playUiClick(),s=Q,Jt({tennisMode:Q}),T()?(_.send({type:"config",mode:s,surface:a}),ct("playing")):d==="cpu"&&ct("ready"),qn())})})}x.addEventListener("click",()=>{ke.playUiClick(),F("cpu")}),z.addEventListener("click",()=>{ke.playUiClick(),F("online")}),i.querySelectorAll("[data-tn-diff]").forEach(M=>{M.addEventListener("click",()=>{r=M.dataset.tnDiff,Jt({tennisDifficulty:r}),i.querySelectorAll("[data-tn-diff]").forEach(G=>G.classList.toggle("active-emerald",G.dataset.tnDiff===r)),ke.playUiClick(),k()})}),i.querySelectorAll("[data-tn-surface]").forEach(M=>{M.addEventListener("click",()=>{a=M.dataset.tnSurface,Jt({tennisSurface:a}),i.querySelectorAll("[data-tn-surface]").forEach(G=>G.classList.toggle("active-emerald",G.dataset.tnSurface===a)),ke.playUiClick(),T()&&_.send({type:"config",mode:s,surface:a})})}),Ce.addEventListener("click",()=>{ke.playUiClick(),f&&oi(zo(f),Ce)}),et.addEventListener("click",()=>{ke.playUiClick(),ze()});function Ji(M,G){const j=w.getBoundingClientRect(),Q=(M-j.left)/j.width*Un,U=(G-j.top)/j.height*Tr,Be=U_(Q,U);return{x:qt(Be.x,-5.5-1.1,xe.halfW+1.1),y:qt(Be.y,1.8,xe.halfL+2.4)}}function ur(M){Z!=="playing"&&Z!=="serving"&&Z!=="point_pause"||(de=Ji(M.clientX,M.clientY))}function $r(M){M.target===w&&(de=Ji(M.clientX,M.clientY),Lt())}function bs(M){if(M.target&&["INPUT","TEXTAREA","SELECT"].includes(M.target.tagName))return;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(M.key)&&M.preventDefault();const G=M.key.toLowerCase();Se.add(G),M.key===" "?Lt():G==="p"?mn():G==="r"&&!D()&&ct("playing")}function Zn(M){Se.delete(M.key.toLowerCase())}w.addEventListener("pointermove",ur),w.addEventListener("pointerdown",$r),window.addEventListener("keydown",bs),window.addEventListener("keyup",Zn),R.addEventListener("click",()=>{if(ke.playUiClick(),d==="online"&&u!=="connected"){ze();return}if(b()){_?.send({type:"cmd",cmd:Z==="paused"?"pause":"start"});return}Z==="paused"?mn():ct("playing")}),Te.addEventListener("click",()=>{(Z==="playing"||Z==="paused"||Z==="serving"||Z==="serve_toss"||Z==="point_pause")&&mn()}),Tt.addEventListener("click",()=>{ke.playUiClick(),b()?_?.send({type:"cmd",cmd:"start"}):(d==="cpu"||T())&&ct("playing")});let hr=performance.now(),gi=0;function Ms(M){const G=Math.min(.04,Math.max(.001,(M-hr)/1e3));hr=M,ci(G),mi(M),gi=requestAnimationFrame(Ms)}qn();const Fn=D_();return Fn?ve(Fn):ct("ready"),gi=requestAnimationFrame(Ms),()=>{cancelAnimationFrame(gi),clearTimeout(ai),H(!1),w.removeEventListener("pointermove",ur),w.removeEventListener("pointerdown",$r),window.removeEventListener("keydown",bs),window.removeEventListener("keyup",Zn)}}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function Xt(i){return Math.round(i*100)/100}function os(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function O_(i){return String(i).replace(/"/g,"&quot;")}const sn=[{id:"classic",title:"Classic Snake",category:"Retro",tags:["Retro","Arcade"],badge:"Retro Handheld",description:"Dot-matrix grid action inside a tactile retro handset with bonus fruit, three speeds, and classic screen themes.",highlights:["Chill · Classic · Turbo","Bonus Fruit","3 Themes"],accent:"classic",accentColor:"#a3cc14",icon:"classic",previewType:"classic-snake",mount:Ah,subModes:Object.values(ls).map(i=>({id:i.id,label:i.label}))},{id:"snake3d",title:"Snake 3D",category:"3D",tags:["3D","Arcade"],badge:"3D Arena",description:"Glide across a glowing 3D cyber grid with dynamic camera angles, tactical power-ups, and custom skins.",highlights:["Arcade · Blitz 90s · Maze","Power-Ups","5 Skins"],accent:"neon",accentColor:"#00f5ff",icon:"cube3d",previewType:"snake-3d",mount:i_,subModes:Object.values(bi).map(i=>({id:i.id,label:i.label})),getExtraStats:i=>[{label:"Power-Ups",value:String(i.snake3d?.powerUpsCollected?.total||0),tone:"violet"},{label:"Top Skin",value:Th(i),tone:"neon"}]},{id:"tennis",title:"Ace Tennis",category:"Sports",tags:["Sports","Arcade","Multiplayer"],badge:"Online 1v1 & Solo",description:"Step onto Hard, Clay, or Grass courts solo or invite a friend via URL for live 1v1 stadium matches.",highlights:["Online 1v1 Invite Link","Power Smashes","3 Courts"],accent:"emerald",accentColor:"#10b981",icon:"tennis",previewType:"tennis",mount:N_,subModes:Object.values(In).map(i=>({id:i.id,label:i.label}))}];function Fr(i){return sn.find(e=>e.id===i)||null}function F_(){const i=new Set(["All"]);for(const e of sn)e.category&&i.add(e.category),Array.isArray(e.tags)&&e.tags.forEach(t=>i.add(t));return Array.from(i)}function B_(i,e){const t=Fr(i);if(!t||!t.subModes)return e||"Standard";const n=t.subModes.find(s=>s.id===e);return n?n.label:e||"Standard"}function z_(i,e){const{stats:t}=jt(),n=F_(),s=sn.map(E=>E.id),r=t.lastPlayedGameId?Fr(t.lastPlayedGameId):null,a=r||sn[0];let o="All",c="";const d=qc(s),l=Xc(s);i.innerHTML=`
    <section class="hub-hero">
      <div class="hub-intro">
        <div class="hub-eyebrow">
          <span class="hero-dot"></span>
          <span>${sn.length} ${sn.length===1?"Game":"Games"} Ready to Play</span>
        </div>
        <h1 class="hub-title">
          Your Instant <span class="grad-neon">Game Hub</span>
        </h1>
        <p class="hub-subtitle">
          Jump straight into classic favorites and glowing 3D originals — all in one place.
        </p>
        <div class="hub-hero-actions">
          ${a?`
                <button class="btn btn-${a.accent}" id="hub-hero-primary" type="button">
                  <span class="icon icon-sm">${tt.play}</span>
                  <span>${r?`Continue ${r.title}`:`Play ${a.title}`}</span>
                </button>
              `:""}
          ${sn.length>1?`
                <button class="btn btn-ghost" id="hub-hero-random" type="button">
                  <span class="icon icon-sm">${tt.shuffle}</span>
                  <span>Surprise Me</span>
                </button>
              `:""}
        </div>
      </div>
    </section>

    <section class="catalog-toolbar" aria-label="Filter games">
      <div class="filter-pills" id="hub-filter-pills">
        ${n.map(E=>{const S=E==="All"?sn.length:sn.filter(L=>L.category===E||L.tags?.includes(E)).length;return`
              <button class="filter-pill ${E===o?"active":""}" data-cat="${E}" type="button">
                <span>${E}</span>
                <span class="filter-pill-count">${S}</span>
              </button>
            `}).join("")}
      </div>

      <label class="catalog-search">
        <span class="icon icon-sm catalog-search-icon">${tt.search}</span>
        <input
          type="search"
          id="hub-search-input"
          placeholder="Search games..."
          autocomplete="off"
          aria-label="Search games"
        />
      </label>
    </section>

    <section class="game-catalog-grid" id="hub-game-grid" aria-label="Game catalog"></section>

    <section class="player-ribbon" aria-label="Your quick stats">
      <div class="ribbon-metrics">
        <div class="ribbon-metric">
          <span class="ribbon-metric-label">Games Played</span>
          <span class="ribbon-metric-val">${t.totalGames}</span>
        </div>
        <div class="ribbon-metric">
          <span class="ribbon-metric-label">Games Tried</span>
          <span class="ribbon-metric-val tone-violet">${l} / ${sn.length}</span>
        </div>
        <div class="ribbon-metric">
          <span class="ribbon-metric-label">Top Score</span>
          <span class="ribbon-metric-val tone-classic">${d.toLocaleString()}</span>
        </div>
        <div class="ribbon-metric">
          <span class="ribbon-metric-label">Time Played</span>
          <span class="ribbon-metric-val tone-neon">${Ho(t.totalPlaySeconds)}</span>
        </div>
      </div>

      <button class="ribbon-link" id="hub-view-stats" type="button">
        <span>Full Stats</span>
        <span class="icon icon-sm">${tt.chevronRight}</span>
      </button>
    </section>
  `;function u(E){ke.playUiClick(),e(`game/${E}`)}const f=i.querySelector("#hub-hero-primary");f&&a&&f.addEventListener("click",()=>u(a.id));const m=i.querySelector("#hub-hero-random");m&&sn.length>0&&m.addEventListener("click",()=>{const E=sn[Math.floor(Math.random()*sn.length)];u(E.id)}),i.querySelector("#hub-view-stats").addEventListener("click",()=>{ke.playUiClick(),e("stats")});const v=i.querySelector("#hub-game-grid"),_=i.querySelector("#hub-filter-pills"),g=i.querySelector("#hub-search-input");let h=[],y=0;function T(){h=[]}function b(){const E=Math.min(window.devicePixelRatio||1,2);for(const S of h){const L=S.canvas.getBoundingClientRect();S.w=Math.max(1,Math.floor(L.width)),S.h=Math.max(1,Math.floor(L.height)),S.canvas.width=S.w*E,S.canvas.height=S.h*E,S.ctx.setTransform(E,0,0,E,0,0)}}function D(){const E=c.trim().toLowerCase();return sn.filter(S=>o==="All"||S.category===o||S.tags?.includes(o)?E?`${S.title} ${S.category} ${(S.tags||[]).join(" ")} ${S.description}`.toLowerCase().includes(E):!0:!1)}function w(){T();const E=D(),S=o==="All"&&!c.trim();if(E.length===0){v.innerHTML=`
        <div class="catalog-empty">
          <p>No games match "<strong>${$s(c)}</strong>".</p>
          <button class="btn btn-ghost btn-sm" id="clear-catalog-search" type="button">Show All Games</button>
        </div>
      `,v.querySelector("#clear-catalog-search").addEventListener("click",()=>{c="",o="All",g.value="",p(),w()});return}const L=E.map(B=>{const J=Qs(B.id),ne=B.previewType==="classic-snake";return`
          <article
            class="portal-card portal-${B.accent}"
            data-launch-game="${B.id}"
            role="button"
            tabindex="0"
            aria-label="Play ${$s(B.title)}"
          >
            <div class="portal-preview portal-preview-${B.accent}">
              <span class="portal-preview-badge badge-${B.accent}">${$s(B.badge)}</span>
              <canvas data-preview-canvas="${B.id}"></canvas>
              ${ne?'<div class="nokia-scanlines" aria-hidden="true"></div>':""}
            </div>

            <div class="portal-body">
              <div class="portal-header">
                <h2 class="portal-title">${$s(B.title)}</h2>
              </div>
              <p class="portal-desc">${$s(B.description)}</p>
              <div class="portal-tags">
                ${(B.highlights||[]).map(te=>`<span class="portal-chip">${$s(te)}</span>`).join("")}
              </div>
            </div>

            <div class="portal-footer">
              <div class="portal-best">
                Best Score
                <strong class="tone-${B.accent}">${J.bestScore.toLocaleString()}</strong>
              </div>
              <button class="btn btn-${B.accent} btn-play-card" data-play-btn="${B.id}" type="button">
                <span class="icon icon-sm">${tt.play}</span>
                Play
              </button>
            </div>
          </article>
        `}).join(""),$=S?`
        <article class="portal-card coming-soon-card" aria-label="More games coming soon">
          <div class="coming-soon-inner">
            <div class="coming-soon-icon">
              <span class="icon icon-lg">${tt.plus}</span>
            </div>
            <span class="pill-tag pill-violet">Coming Soon</span>
            <h2 class="coming-soon-title">More Games Dropping Soon</h2>
            <p class="coming-soon-desc">
              New arcade, puzzle, and 3D challenges are joining the hub one by one.
            </p>
          </div>
        </article>
      `:"";v.innerHTML=L+$,v.querySelectorAll("[data-launch-game]").forEach(B=>{const J=B.dataset.launchGame;B.addEventListener("click",()=>u(J)),B.addEventListener("keydown",ne=>{(ne.key==="Enter"||ne.key===" ")&&(ne.preventDefault(),u(J))})}),v.querySelectorAll("[data-play-btn]").forEach(B=>{B.addEventListener("click",J=>{J.stopPropagation(),u(B.dataset.playBtn)})}),E.forEach(B=>{const J=v.querySelector(`[data-preview-canvas="${B.id}"]`);if(!J)return;const ne=J.getContext("2d"),te={canvas:J,ctx:ne,w:1,h:1,draw:H_(B)};h.push(te)}),b()}function p(){_.querySelectorAll("[data-cat]").forEach(E=>{E.classList.toggle("active",E.dataset.cat===o)})}_.querySelectorAll("[data-cat]").forEach(E=>{E.addEventListener("click",()=>{const S=E.dataset.cat;S!==o&&(ke.playUiClick(),o=S,p(),w())})}),g.addEventListener("input",E=>{c=E.target.value,w()}),w(),window.addEventListener("resize",b);function I(E){for(const S of h)S.draw(S.ctx,S.w,S.h,E);y=requestAnimationFrame(I)}return y=requestAnimationFrame(I),()=>{cancelAnimationFrame(y),window.removeEventListener("resize",b),T()}}function H_(i){return i.previewType==="classic-snake"?G_():i.previewType==="snake-3d"?V_():i.previewType==="tennis"?W_():$_(i.accentColor||"#00f5ff")}function G_(){const t=[];for(let o=2;o<=14;o++)t.push({x:o,y:2});for(let o=3;o<=7;o++)t.push({x:14,y:o});for(let o=13;o>=8;o--)t.push({x:o,y:7});for(let o=6;o>=5;o--)t.push({x:8,y:o});for(let o=7;o>=2;o--)t.push({x:o,y:5});for(let o=4;o>=3;o--)t.push({x:2,y:o});const n=15,s=9;let r=0,a=0;return(o,c,d,l)=>{l-a>140&&(a=l,r=(r+1)%t.length),o.fillStyle="#9bbc0f",o.fillRect(0,0,c,d);const u=Math.floor(Math.min(c/18,d/10)),f=Math.floor((c-u*18)/2),m=Math.floor((d-u*10)/2);o.fillStyle="#8bac0f";for(let y=0;y<10;y++)for(let T=0;T<18;T++)o.fillRect(f+T*u+2,m+y*u+2,u-4,u-4);const v=t[(r+n)%t.length],_=f+v.x*u,g=m+v.y*u,h=u/4;o.fillStyle="#0f380f",o.fillRect(_+h,g+1,h*2,u-2),o.fillRect(_+1,g+h,u-2,h*2),Math.floor(l/260)%2===0&&(o.fillStyle="#9bbc0f",o.fillRect(_+h*1.45,g+h*1.45,h*1.1,h*1.1));for(let y=s-1;y>=0;y--){const T=t[(r-y+t.length)%t.length],b=f+T.x*u,D=m+T.y*u;o.fillStyle="#0f380f",y===s-1?o.fillRect(b+4,D+4,u-8,u-8):y===0?(o.fillRect(b+1,D+1,u-2,u-2),o.fillStyle="#9bbc0f",o.fillRect(b+u*.3,D+u*.3,Math.max(2,u*.16),Math.max(2,u*.16))):(o.fillRect(b+2,D+2,u-4,u-4),y%2===0&&(o.fillStyle="#9bbc0f",o.fillRect(b+u*.42,D+u*.42,u*.16,u*.16)))}}}function V_(){const i=Array.from({length:22},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*5e-4,vy:-4e-4-Math.random()*8e-4,r:1.2+Math.random()*2,phase:Math.random()*Math.PI*2}));return(e,t,n,s)=>{const r=s*.001;e.clearRect(0,0,t,n);const a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,"#070b1a"),a.addColorStop(.55,"#0b1430"),a.addColorStop(1,"#120d2a"),e.fillStyle=a,e.fillRect(0,0,t,n);const o=n*.34;e.save(),e.strokeStyle="rgba(0, 245, 255, 0.22)",e.lineWidth=1;const c=9,d=r*.45%1;for(let y=0;y<c;y++){const T=(y+d)/c,b=o+Math.pow(T,1.85)*(n-o);e.globalAlpha=.12+T*.45,e.beginPath(),e.moveTo(0,b),e.lineTo(t,b),e.stroke()}const l=t*.5;e.globalAlpha=.28;for(let y=-7;y<=7;y++)e.beginPath(),e.moveTo(l+y*16,o),e.lineTo(l+y*(t*.17),n+10),e.stroke();e.restore();const u=e.createRadialGradient(t*.5,o+18,6,t*.5,o+18,t*.48);u.addColorStop(0,"rgba(0, 245, 255, 0.24)"),u.addColorStop(.5,"rgba(168, 85, 247, 0.12)"),u.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=u,e.fillRect(0,0,t,n);for(const y of i){y.x+=y.vx,y.y+=y.vy,y.y<0&&(y.y=1,y.x=Math.random()),y.x<0&&(y.x=1),y.x>1&&(y.x=0);const T=.3+.55*Math.sin(r*2.5+y.phase);e.fillStyle=`rgba(103, 232, 249, ${T})`,e.beginPath(),e.arc(y.x*t,y.y*n,y.r,0,Math.PI*2),e.fill()}const f=10,m=n*.62;for(let y=f-1;y>=0;y--){const T=r*2.2-y*.32,b=t*.52-y*(t*.042)+Math.sin(r*.9)*14,D=m+Math.sin(T)*18,w=1-y/f*.42,p=Math.max(11,Math.min(23,t*.052))*w;e.save(),e.fillStyle="rgba(0, 245, 255, 0.16)",e.beginPath(),e.ellipse(b,D+p*.92,p*.55,p*.2,0,0,Math.PI*2),e.fill(),e.shadowColor=y===0?"#00f5ff":"#38bdf8",e.shadowBlur=y===0?20:12;const I=e.createLinearGradient(b-p/2,D-p/2,b+p/2,D+p/2);y===0?(I.addColorStop(0,"#e0f2fe"),I.addColorStop(.5,"#00f5ff"),I.addColorStop(1,"#2563eb")):(I.addColorStop(0,"#38bdf8"),I.addColorStop(1,"#6366f1")),e.fillStyle=I,q_(e,b-p/2,D-p/2,p,p,Math.max(4,p*.26)),e.fill(),y===0&&(e.shadowBlur=0,e.fillStyle="#ffffff",e.beginPath(),e.arc(b+p*.18,D-p*.14,p*.1,0,Math.PI*2),e.arc(b+p*.18,D+p*.14,p*.1,0,Math.PI*2),e.fill()),e.restore()}const v=t*.74,_=m-6+Math.sin(r*3.4)*8,g=10+Math.sin(r*4)*1.4;e.save(),e.strokeStyle="rgba(251, 191, 36, 0.65)",e.lineWidth=1.6,e.beginPath(),e.ellipse(v,_+11,g*1.6,g*.45,0,0,Math.PI*2),e.stroke(),e.shadowColor="#fbbf24",e.shadowBlur=24;const h=e.createRadialGradient(v-3,_-3,1,v,_,g);h.addColorStop(0,"#ffffff"),h.addColorStop(.45,"#fde047"),h.addColorStop(1,"#f97316"),e.fillStyle=h,e.beginPath(),e.arc(v,_,g,0,Math.PI*2),e.fill(),e.restore()}}function W_(){return(i,e,t,n)=>{const s=n*.001,r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#071022"),r.addColorStop(.28,"#13274a"),r.addColorStop(1,"#1a3562"),i.fillStyle=r,i.fillRect(0,0,e,t);for(let D=0;D<24;D++)i.fillStyle=D%3===0?"rgba(56,189,248,0.22)":"rgba(255,255,255,0.14)",i.beginPath(),i.arc((D+.5)*(e/24),t*.1+Math.sin(D*2.1)*7,2.2,0,Math.PI*2),i.fill();const a=t*.28,o=t*.92,c=e*.27,d=e*.44,l=e*.5;i.fillStyle="#1d4ed8",i.beginPath(),i.moveTo(l-c,a),i.lineTo(l+c,a),i.lineTo(l+d,o),i.lineTo(l-d,o),i.closePath(),i.fill(),i.strokeStyle="rgba(248, 250, 252, 0.9)",i.lineWidth=1.6,i.stroke();const u=t*.54,f=c+(d-c)*((u-a)/(o-a));i.beginPath(),i.moveTo(l-c*.78,a),i.lineTo(l-d*.78,o),i.moveTo(l+c*.78,a),i.lineTo(l+d*.78,o),i.moveTo(l,a+(o-a)*.22),i.lineTo(l,a+(o-a)*.74),i.stroke();const m=l+Math.sin(s*1.9+.4)*c*.45;Bd(i,m,a+2,.62,"#e11d48","#fda4af"),i.fillStyle="rgba(10, 16, 28, 0.35)",i.fillRect(l-f-6,u-12,(f+6)*2,12),i.strokeStyle="#f8fafc",i.lineWidth=2.2,i.beginPath(),i.moveTo(l-f-6,u-12),i.lineTo(l+f+6,u-12),i.stroke();const v=s*.92%2,g=v<1?v:2-v,h=a+6+g*(o-a-18),y=l+Math.sin(s*1.9)*(c*.45+g*22),T=Math.sin(g*Math.PI)*32,b=l+Math.sin(s*1.9-.35)*d*.38;Bd(i,b,o-2,1,"#0284c7","#38bdf8"),i.fillStyle="rgba(0, 0, 0, 0.35)",i.beginPath(),i.ellipse(y,h+3,5+g*2,2.5+g,0,0,Math.PI*2),i.fill(),i.save(),i.shadowColor="#bef264",i.shadowBlur=14,i.fillStyle="#d9f99d",i.beginPath(),i.arc(y,h-T,3.6+g*2.4,0,Math.PI*2),i.fill(),i.restore()}}function Bd(i,e,t,n,s,r){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="rgba(0,0,0,0.34)",i.beginPath(),i.ellipse(0,1,10,4,0,0,Math.PI*2),i.fill(),i.strokeStyle="#e5b894",i.lineWidth=3,i.beginPath(),i.moveTo(-3.5,-14),i.lineTo(-4.5,-1),i.moveTo(3.5,-14),i.lineTo(4.5,-1),i.stroke(),i.fillStyle=s,i.fillRect(-6,-28,12,14),i.fillStyle="#f1c29b",i.beginPath(),i.arc(0,-33,4.8,0,Math.PI*2),i.fill(),i.strokeStyle=r,i.lineWidth=1.8,i.beginPath(),i.moveTo(6,-24),i.lineTo(15,-31),i.stroke(),i.beginPath(),i.ellipse(18,-34,4.5,3,-.5,0,Math.PI*2),i.stroke(),i.restore()}function $_(i){const e=Array.from({length:18},(t,n)=>({angle:n/18*Math.PI*2,radius:.18+n%4*.09,speed:.4+n%3*.25,size:2.5+n%3*1.4}));return(t,n,s,r)=>{const a=r*.001;t.fillStyle="#080d1c",t.fillRect(0,0,n,s);const o=n*.5,c=s*.5,d=t.createRadialGradient(o,c,4,o,c,Math.max(n,s)*.55);d.addColorStop(0,`${i}38`),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.fillRect(0,0,n,s),t.save(),t.strokeStyle=`${i}26`,t.lineWidth=1;for(let l=0;l<n;l+=28)t.beginPath(),t.moveTo(l,0),t.lineTo(l,s),t.stroke();for(let l=0;l<s;l+=28)t.beginPath(),t.moveTo(0,l),t.lineTo(n,l),t.stroke();t.fillStyle=i,t.shadowColor=i,t.shadowBlur=14;for(const l of e){const u=l.angle+a*l.speed,f=o+Math.cos(u)*n*l.radius,m=c+Math.sin(u)*s*l.radius;t.beginPath(),t.arc(f,m,l.size,0,Math.PI*2),t.fill()}t.restore()}}function q_(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function $s(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function X_(i,e){let t=!1;function n(){const{stats:s,settings:r}=jt(),a=sn.map(h=>h.id),o=Eh(s,a),c=o.filter(h=>h.unlocked).length,d=qc(a),l=Xc(a),u=(r.callsign||"").trim(),f=u&&u!=="Guest Pilot"?`Personal bests, achievements, and match history for ${cs(u)}.`:"Personal bests, achievements, and match history across all games.",m=sn.map(h=>{const y=Qs(h.id),T=h.subModes||[],b=typeof h.getExtraStats=="function"?h.getExtraStats(s):[],D=T.length>0?T.map(p=>{const I=y.byMode?.[p.id]||{best:0,games:0};return`
                  <div class="breakdown-row">
                    <div>
                      <strong>${cs(p.label)}</strong>
                      <div><span>${I.games} ${I.games===1?"game":"games"}</span></div>
                    </div>
                    <div class="breakdown-score" style="color:${h.accentColor};">${I.best.toLocaleString()}</div>
                  </div>
                `}).join(""):`
            <div class="breakdown-row">
              <div>
                <strong>Best Score</strong>
                <div><span>${y.gamesPlayed} ${y.gamesPlayed===1?"game":"games"}</span></div>
              </div>
              <div class="breakdown-score" style="color:${h.accentColor};">${y.bestScore.toLocaleString()}</div>
            </div>
          `,w=b.length>0?`
            <div style="display:grid;grid-template-columns:repeat(${Math.min(2,b.length)},1fr);gap:10px;margin-top:12px;">
              ${b.map(p=>`
                  <div class="breakdown-row" style="padding:10px 12px;">
                    <span>${cs(p.label)}</span>
                    <strong style="font-family:var(--font-mono);color:${p.tone==="violet"?"#d8b4fe":h.accentColor};">${cs(p.value)}</strong>
                  </div>
                `).join("")}
            </div>
          `:"";return`
        <div class="glass-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <h2 class="section-heading" style="margin:0;">
              <span class="icon" style="color:${h.accentColor}">${tt[h.icon]||tt.gamepad}</span>
              ${cs(h.title)}
            </h2>
            <span class="pill-tag pill-${h.accent}">${y.gamesPlayed} Runs</span>
          </div>
          <div class="breakdown-list">${D}</div>
          ${w}
        </div>
      `}).join(""),v=s.history.length===0?`
          <div class="empty-history">
            <p style="margin-bottom:14px;">No games played yet. Jump into a game to start tracking your records.</p>
            <button class="btn btn-neon btn-sm" id="empty-browse-games" type="button">Browse Games</button>
          </div>
        `:`
          <div class="history-table-wrap">
            <table class="history-table">
              <thead>
                <tr>
                  <th>Game</th>
                  <th>Mode</th>
                  <th>Score</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                ${s.history.map(h=>{const y=Fr(h.game),T=y?.accent||"neon",b=y?.accentColor||"var(--neon-cyan)",D=y?.title||h.game,w=B_(h.game,h.subMode),p=new Date(h.dateIso).toLocaleDateString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td><span class="pill-tag pill-${T}">${cs(D)}</span></td>
                        <td>${cs(w)}</td>
                        <td style="font-family:var(--font-display);font-weight:800;font-variant-numeric:tabular-nums;color:${b}">${h.score.toLocaleString()}</td>
                        <td style="color:var(--text-secondary);font-size:12.5px;">${Ho(h.durationSec)} &middot; ${p}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `;i.innerHTML=`
      <div class="page-header">
        <div>
          <h1 class="page-title">Your Stats</h1>
          <p class="page-subtitle">${f}</p>
        </div>
        ${s.totalGames>0?`<button class="btn btn-danger btn-sm" id="btn-reset-stats" type="button">
                ${t?"Click Again to Confirm":"Reset Progress"}
              </button>`:""}
      </div>

      <section class="quick-stats-strip">
        <div class="quick-stat-card">
          <div class="quick-stat-head">
            <span class="quick-stat-label">Games Played</span>
            <span class="icon icon-sm">${tt.flame}</span>
          </div>
          <span class="quick-stat-val">${s.totalGames}</span>
        </div>
        <div class="quick-stat-card">
          <div class="quick-stat-head">
            <span class="quick-stat-label">Highest Score</span>
            <span class="icon icon-sm">${tt.trophy}</span>
          </div>
          <span class="quick-stat-val tone-classic">${d.toLocaleString()}</span>
        </div>
        <div class="quick-stat-card">
          <div class="quick-stat-head">
            <span class="quick-stat-label">Games Explored</span>
            <span class="icon icon-sm">${tt.gamepad}</span>
          </div>
          <span class="quick-stat-val tone-neon">${l} / ${sn.length}</span>
        </div>
        <div class="quick-stat-card">
          <div class="quick-stat-head">
            <span class="quick-stat-label">Playtime</span>
            <span class="icon icon-sm">${tt.clock}</span>
          </div>
          <span class="quick-stat-val tone-violet">${Ho(s.totalPlaySeconds)}</span>
        </div>
      </section>

      <section class="stats-grid-2">${m}</section>

      <section class="glass-card" style="margin-bottom:20px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h2 class="section-heading" style="margin:0;">
            <span class="icon" style="color:var(--neon-gold)">${tt.trophy}</span>
            Achievements
          </h2>
          <span class="pill-tag pill-violet">${c} / ${o.length}</span>
        </div>
        <div class="badge-grid">
          ${o.map(h=>`
              <div class="badge-card ${h.unlocked?`unlocked tone-${h.tone}`:""}">
                <div class="badge-status">
                  ${h.unlocked?`<span class="icon" style="width:13px;height:13px;">${tt.check}</span> Unlocked`:"Locked"}
                </div>
                <strong style="display:block;margin-bottom:3px;font-size:14px;">${h.title}</strong>
                <p style="font-size:12.5px;color:var(--text-secondary);">${h.desc}</p>
              </div>
            `).join("")}
        </div>
      </section>

      <section class="glass-card">
        <h2 class="section-heading" style="margin-bottom:4px;">Recent Runs</h2>
        ${v}
      </section>
    `;const _=i.querySelector("#empty-browse-games");_&&_.addEventListener("click",()=>{ke.playUiClick(),e("home")});const g=i.querySelector("#btn-reset-stats");g&&g.addEventListener("click",()=>{if(ke.playUiClick(),!t){t=!0,n();return}t=!1,Mh(),n()})}return n(),()=>{}}function cs(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function j_(i,e,t){const{settings:n}=jt();i.innerHTML=`
    <div class="page-header">
      <div>
        <h1 class="page-title">Settings</h1>
        <p class="page-subtitle">Customize audio, display, and control preferences across all games.</p>
      </div>
    </div>

    <div class="settings-grid">
      <section class="glass-card">
        <h2 class="section-heading">
          <span class="icon" style="color:var(--neon-cyan)">${tt.volumeOn}</span>
          Audio
        </h2>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Master Volume</strong>
            <span>Overall volume across all games</span>
          </div>
          <div class="range-control">
            <input type="range" id="set-volume" min="0" max="100" value="${Math.round(n.masterVolume*100)}" />
            <span id="set-volume-val" style="font-family:var(--font-mono);font-size:13px;min-width:38px;text-align:right;font-variant-numeric:tabular-nums;">${Math.round(n.masterVolume*100)}%</span>
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Sound Effects</strong>
            <span>Arcade tones, pickups, and game audio</span>
          </div>
          <label class="switch">
            <input type="checkbox" id="set-sfx" ${n.sfxEnabled?"checked":""} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>3D Ambient Music</strong>
            <span>Background synth while playing 3D games</span>
          </div>
          <label class="switch">
            <input type="checkbox" id="set-ambient" ${n.ambientEnabled?"checked":""} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Haptic Feedback</strong>
            <span>Vibration feedback on mobile devices</span>
          </div>
          <label class="switch">
            <input type="checkbox" id="set-haptics" ${n.haptics?"checked":""} />
            <span class="slider"></span>
          </label>
        </div>

        <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-classic btn-sm" id="test-classic-sfx" type="button">Test Retro Tone</button>
          <button class="btn btn-neon btn-sm" id="test-3d-sfx" type="button">Test Synth Sound</button>
        </div>
      </section>

      <section class="glass-card">
        <h2 class="section-heading">
          <span class="icon" style="color:var(--neon-violet)">${tt.settings}</span>
          Game Preferences
        </h2>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Player Name</strong>
            <span>Shown on your stats page</span>
          </div>
          <input
            type="text"
            class="text-input"
            id="set-callsign"
            maxlength="20"
            placeholder="Player"
            value="${Y_(n.callsign==="Guest Pilot"?"":n.callsign||"")}"
            style="width:165px;"
          />
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>3D Camera</strong>
            <span>Press C during a 3D match to cycle</span>
          </div>
          <select class="select-input" id="set-camera">
            <option value="tilt" ${n.cameraMode==="tilt"?"selected":""}>Cyber Tilt</option>
            <option value="chase" ${n.cameraMode==="chase"?"selected":""}>Dynamic Chase</option>
            <option value="high" ${n.cameraMode==="high"?"selected":""}>Tactical High</option>
          </select>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>3D Graphics Quality</strong>
            <span>Adjust lighting and particle density</span>
          </div>
          <select class="select-input" id="set-quality">
            <option value="high" ${n.graphicsQuality==="high"?"selected":""}>High</option>
            <option value="balanced" ${n.graphicsQuality==="balanced"?"selected":""}>Balanced</option>
          </select>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>On-Screen Touch D-Pad</strong>
            <span>Swipe gestures are always enabled</span>
          </div>
          <select class="select-input" id="set-touch">
            <option value="auto" ${n.touchControls==="auto"?"selected":""}>Auto (Touch)</option>
            <option value="on" ${n.touchControls==="on"?"selected":""}>Always On</option>
            <option value="off" ${n.touchControls==="off"?"selected":""}>Hidden</option>
          </select>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Classic Screen Theme</strong>
            <span>Monochrome backlight tint</span>
          </div>
          <select class="select-input" id="set-backlight">
            <option value="olive" ${n.classicBacklight==="olive"?"selected":""}>Olive Green</option>
            <option value="mint" ${n.classicBacklight==="mint"?"selected":""}>Backlit Mint</option>
            <option value="amber" ${n.classicBacklight==="amber"?"selected":""}>Retro Amber</option>
          </select>
        </div>
      </section>
    </div>
  `;const s=i.querySelector("#set-volume"),r=i.querySelector("#set-volume-val");return s.addEventListener("input",()=>{const a=Number(s.value)/100;r.textContent=`${s.value}%`,Jt({masterVolume:a}),ke.syncAmbientVolume(),t()}),i.querySelector("#set-sfx").addEventListener("change",a=>{Jt({sfxEnabled:a.target.checked}),a.target.checked&&ke.playUiClick(),t()}),i.querySelector("#set-ambient").addEventListener("change",a=>{Jt({ambientEnabled:a.target.checked}),ke.syncAmbientVolume()}),i.querySelector("#set-haptics").addEventListener("change",a=>{Jt({haptics:a.target.checked}),a.target.checked&&ke.vibrate(20)}),i.querySelector("#set-callsign").addEventListener("input",a=>{const o=a.target.value.trim()||"Guest Pilot";Jt({callsign:o}),t()}),i.querySelector("#set-camera").addEventListener("change",a=>{Jt({cameraMode:a.target.value}),ke.playUiClick()}),i.querySelector("#set-quality").addEventListener("change",a=>{Jt({graphicsQuality:a.target.value}),ke.playUiClick()}),i.querySelector("#set-touch").addEventListener("change",a=>{Jt({touchControls:a.target.value}),ke.playUiClick()}),i.querySelector("#set-backlight").addEventListener("change",a=>{Jt({classicBacklight:a.target.value}),ke.playUiClick()}),i.querySelector("#test-classic-sfx").addEventListener("click",()=>{ke.playClassicBonus()}),i.querySelector("#test-3d-sfx").addEventListener("click",()=>{ke.play3DPowerUp("overdrive")}),()=>{}}function Y_(i){return String(i).replace(/"/g,"&quot;")}const zd=[{id:"home",label:"Games",icon:tt.gamepad},{id:"stats",label:"Stats",icon:tt.stats},{id:"settings",label:"Settings",icon:tt.settings}],ph={home:z_,stats:X_,settings:j_},K_=document.getElementById("app");K_.innerHTML=`
  <div class="app-shell" id="app-shell" data-route-view="home" data-game-accent="">
    <header class="top-nav">
      <button class="brand-btn" id="brand-home" type="button" aria-label="Arcade Hub Home">
        <span class="brand-mark"><span class="brand-mark-inner">${tt.brandLogo}</span></span>
        <span class="brand-title">ARCADE HUB</span>
      </button>

      <nav class="nav-links" aria-label="Primary Navigation">
        ${zd.map(i=>`
          <button class="nav-link" data-nav-tab="${i.id}" type="button">
            <span class="icon icon-sm">${i.icon}</span>
            <span>${i.label}</span>
          </button>
        `).join("")}
      </nav>

      <div class="nav-actions">
        <button class="icon-btn" id="header-audio-btn" type="button" title="Toggle Sound (M)" aria-label="Toggle Sound">
          <span class="icon" id="header-audio-icon">${tt.volumeOn}</span>
        </button>
      </div>
    </header>

    <main class="main-content" id="view-root"></main>

    <nav class="mobile-tab-bar" aria-label="Mobile Navigation">
      ${zd.map(i=>`
        <button class="mobile-tab" data-nav-tab="${i.id}" type="button">
          <span class="icon">${i.icon}</span>
          <span>${i.label}</span>
        </button>
      `).join("")}
    </nav>
  </div>
`;const zc=document.getElementById("app-shell"),Z_=zc.querySelector(".top-nav"),qs=document.getElementById("view-root"),Xa=document.getElementById("header-audio-btn"),J_=document.getElementById("header-audio-icon");let mh="home",Cr=null;function gh(){Z_.classList.toggle("is-scrolled",window.scrollY>16)}function ja(){const{settings:i}=jt(),e=i.sfxEnabled&&i.masterVolume>.01;J_.innerHTML=e?tt.volumeOn:tt.volumeOff,Xa.classList.toggle("muted",!e),Xa.title=e?"Mute Sound (M)":"Unmute Sound (M)"}function vh(i){const e=String(i||"").replace(/^#\/?/,"").trim(),t=e.indexOf("?"),n=t>=0?e.slice(0,t):e,s=t>=0?e.slice(t):"";if(!n&&window.location.search&&/[?&]room=/i.test(window.location.search)){const o=Fr("tennis");if(o)return{type:"game",id:o.id,game:o,hash:`game/tennis${window.location.search}`}}if(!n||n==="home"||n==="games")return{type:"page",id:"home",hash:"home"};if(ph[n])return{type:"page",id:n,hash:n};const r=n.startsWith("game/")?n.slice(5):n,a=Fr(r);return a?{type:"game",id:a.id,game:a,hash:`game/${a.id}${s}`}:{type:"page",id:"home",hash:"home"}}function Q_(i,e){const t=sn.filter(a=>a.id!==i.id),n=sn.length>4,s=n?`
      <select class="select-input game-switcher-select" id="hub-game-switcher" aria-label="Switch game">
        ${sn.map(a=>`<option value="${a.id}" ${a.id===i.id?"selected":""}>${a.title}</option>`).join("")}
      </select>
    `:t.map(a=>`
          <button class="game-switch-pill" data-switch-game="${a.id}" type="button">
            <span class="icon icon-sm">${tt[a.icon]||tt.gamepad}</span>
            <span>${a.title}</span>
          </button>
        `).join("");if(qs.innerHTML=`
    <div class="game-topbar">
      <div class="game-topbar-left">
        <button class="game-back-btn" id="hub-back-games" type="button">
          <span class="icon icon-sm">${tt.back}</span>
          <span>All Games</span>
        </button>
        <span class="game-topbar-sep" aria-hidden="true"></span>
        <div class="game-topbar-meta">
          <span class="game-topbar-name">${i.title}</span>
          <span class="pill-tag pill-${i.accent}">${i.category}</span>
        </div>
      </div>

      ${t.length>0?`<div class="game-topbar-right">${s}</div>`:""}
    </div>

    <div class="game-stage-host" id="game-stage-host"></div>
  `,qs.querySelector("#hub-back-games").addEventListener("click",()=>{ke.playUiClick(),e("home")}),n){const a=qs.querySelector("#hub-game-switcher");a&&a.addEventListener("change",o=>{ke.playUiClick(),e(`game/${o.target.value}`)})}else qs.querySelectorAll("[data-switch-game]").forEach(a=>{a.addEventListener("click",()=>{ke.playUiClick(),e(`game/${a.dataset.switchGame}`)})});const r=qs.querySelector("#game-stage-host");return i.mount(r,e,ja)}function ar(i,e=!0){const t=vh(i);Cr&&(Cr(),Cr=null),mh=t.hash,zc.dataset.routeView=t.type==="game"?"game":t.id,zc.dataset.gameAccent=t.type==="game"?t.game.accent:"",e&&window.location.hash!==`#${t.hash}`&&window.history.replaceState(null,"",`#${t.hash}`);const n=t.type==="game"?"home":t.id;document.querySelectorAll("[data-nav-tab]").forEach(s=>{s.classList.toggle("active",s.dataset.navTab===n)}),document.title=t.type==="game"?`${t.game.title} — Arcade Hub`:"Arcade Hub",window.scrollTo({top:0,behavior:"instant"}),gh(),t.type==="game"?Cr=Q_(t.game,ar):Cr=ph[t.id](qs,ar,ja),ja()}window.addEventListener("scroll",gh,{passive:!0});document.getElementById("brand-home").addEventListener("click",()=>{ke.playUiClick(),ar("home")});document.querySelectorAll("[data-nav-tab]").forEach(i=>{i.addEventListener("click",()=>{ke.playUiClick(),ar(i.dataset.navTab)})});Xa.addEventListener("click",()=>{const{settings:i}=jt(),e=!(i.sfxEnabled&&i.masterVolume>.01);Jt({sfxEnabled:e,masterVolume:e&&i.masterVolume<=.01?.75:i.masterVolume}),e?ke.playUiClick():ke.stopAmbient3D(),ja()});window.addEventListener("keydown",i=>{i.target&&["INPUT","TEXTAREA","SELECT"].includes(i.target.tagName)||i.key.toLowerCase()==="m"&&Xa.click()});window.addEventListener("hashchange",()=>{const i=vh(window.location.hash);i.hash!==mh&&ar(i.hash,!1)});ar(window.location.hash||"home",!1);
