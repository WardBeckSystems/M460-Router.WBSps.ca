const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./m460-circuit-CVmqaZdf.js","./m460-circuit-DO8snNhx.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`wbs.m460Router.consoleState.v1`,t=[{identifier:`program`,shortLabel:`PGM`,fullName:`Program Stereo Bus`,group:`bus`,defaultBeforeFader:!1,accentClass:`m460-accent-program`},{identifier:`subgroup-1`,shortLabel:`SUB 1`,fullName:`Subgroup Bus 1`,group:`bus`,defaultBeforeFader:!1,accentClass:`m460-accent-bus`},{identifier:`subgroup-2`,shortLabel:`SUB 2`,fullName:`Subgroup Bus 2`,group:`bus`,defaultBeforeFader:!1,accentClass:`m460-accent-bus`},{identifier:`subgroup-3`,shortLabel:`SUB 3`,fullName:`Subgroup Bus 3`,group:`bus`,defaultBeforeFader:!1,accentClass:`m460-accent-bus`},{identifier:`subgroup-4`,shortLabel:`SUB 4`,fullName:`Subgroup Bus 4`,group:`bus`,defaultBeforeFader:!1,accentClass:`m460-accent-bus`},{identifier:`auxiliary-1`,shortLabel:`AUX 1`,fullName:`Auxiliary Send 1`,group:`auxiliary`,defaultBeforeFader:!1,accentClass:`m460-accent-auxiliary`},{identifier:`auxiliary-2`,shortLabel:`AUX 2`,fullName:`Auxiliary Send 2`,group:`auxiliary`,defaultBeforeFader:!1,accentClass:`m460-accent-auxiliary`},{identifier:`auxiliary-3`,shortLabel:`AUX 3`,fullName:`Auxiliary Send 3`,group:`auxiliary`,defaultBeforeFader:!0,accentClass:`m460-accent-auxiliary`},{identifier:`auxiliary-4`,shortLabel:`AUX 4`,fullName:`Auxiliary Send 4`,group:`auxiliary`,defaultBeforeFader:!0,accentClass:`m460-accent-auxiliary`},{identifier:`foldback-1`,shortLabel:`FB 1`,fullName:`Foldback Studio 1`,group:`foldback`,defaultBeforeFader:!0,accentClass:`m460-accent-foldback`},{identifier:`foldback-2`,shortLabel:`FB 2`,fullName:`Foldback Studio 2`,group:`foldback`,defaultBeforeFader:!0,accentClass:`m460-accent-foldback`},{identifier:`interruptible-1`,shortLabel:`IFB 1`,fullName:`Interruptible Foldback 1`,group:`interruptible`,defaultBeforeFader:!0,accentClass:`m460-accent-interruptible`},{identifier:`interruptible-2`,shortLabel:`IFB 2`,fullName:`Interruptible Foldback 2`,group:`interruptible`,defaultBeforeFader:!0,accentClass:`m460-accent-interruptible`}],n=t.filter(e=>e.group!==`bus`),r=t.filter(e=>e.group===`bus`),i=[{variant:`M460M`,label:`HOST 1`,sourceKind:`voice-pulse`,inputMode:`MIC`},{variant:`M460M`,label:`HOST 2`,sourceKind:`silent`,inputMode:`MIC`},{variant:`M460A`,label:`GUEST A`,sourceKind:`tone-400`,inputMode:`MIC`},{variant:`M460A`,label:`GUEST B`,sourceKind:`silent`,inputMode:`MIC`},{variant:`M460`,label:`REMOTE 1`,sourceKind:`tone-1000`,inputMode:`LINE`},{variant:`M460`,label:`REMOTE 2`,sourceKind:`silent`,inputMode:`LINE`},{variant:`M460A`,label:`PLAYBACK`,sourceKind:`pink-noise`,inputMode:`LINE`},{variant:`M460M`,label:`STINGERS`,sourceKind:`silent`,inputMode:`LINE`}];function a(e,t,n){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}function o(e){return e<=-90?0:10**(e/20)}function s(e){let t=a(e,0,1);return t<=.005?-96:t>=.75?(t-.75)/.25*10:-60*(1-t/.75)**1.85}function c(e){if(e<=-85)return`-INF`;let t=Math.round(e*10)/10;return`${t>0?`+`:``}${t.toFixed(1)} dB`}function l(){let e={};for(let n of t)e[n.identifier]=!1;return e}function u(){let e={};for(let n of t)e[n.identifier]={assigned:!1,level:.75,beforeFader:n.defaultBeforeFader};return e}function d(e){let t=i[e]??{variant:`M460`,label:`CH ${e+1}`,sourceKind:`silent`,inputMode:`LINE`},n=l(),r=u();return n.program=e<6||e===6,e<2?(n[`subgroup-1`]=!0,n[`foldback-1`]=!0,n[`interruptible-1`]=!0,r[`foldback-1`]={assigned:!0,level:.72,beforeFader:!0},r[`interruptible-1`]={assigned:!0,level:.78,beforeFader:!0}):e<4?(n[`subgroup-2`]=!0,n[`foldback-2`]=!0,n[`interruptible-2`]=!0,r[`foldback-2`]={assigned:!0,level:.72,beforeFader:!0},r[`interruptible-2`]={assigned:!0,level:.78,beforeFader:!0}):e<6?(n[`subgroup-3`]=!0,n[`auxiliary-1`]=!0,r[`auxiliary-1`]={assigned:!0,level:.68,beforeFader:!1}):(n[`subgroup-4`]=!0,n[`auxiliary-2`]=!0,r[`auxiliary-2`]={assigned:!0,level:.65,beforeFader:!1}),{channelNumber:e+1,variant:t.variant,label:t.label,sourceKind:t.sourceKind,tapFlowIdentifier:``,inputMode:t.inputMode,gainDecibels:0,phaseInverted:!1,highPassEnabled:e<4,highPassHertz:80,equaliser:{enabled:t.variant!==`M460`,lowDecibels:0,lowMidDecibels:0,highMidDecibels:0,highDecibels:0},soundReinforcementDirectOut:!1,panEnabled:!0,panPosition:0,faderLevel:.75,channelOn:e===0||e===2||e===4||e===6,beforeFaderListen:!1,soloActive:!1,afterFaderListen:!1,busAssignments:n,sendControls:r}}function f(){return t.map((e,t)=>({identifier:e.identifier,shortLabel:e.shortLabel,fullName:e.fullName,group:e.group,level:.78,muted:!1,afterFaderListen:!1,tapRouterOutput:t<12?t+1:0,interruptActive:!1,interruptDimDecibels:-18,programFeedEnabled:e.group===`interruptible`}))}function p(){return{version:1,viewMode:`split`,audioRunning:!1,monitorLevel:.75,monitorDimmed:!1,talkbackLevel:.8,talkbackToFoldback:!1,tapBaseAddress:``,channels:Array.from({length:8},(e,t)=>d(t)),destinations:f(),snapshots:{A:null,B:null,C:null,D:null}}}function m(e,t,n,r){let i=e.channels.map((e,i)=>{if(i!==t)return e;let a=e.sendControls[n];return{...e,busAssignments:{...e.busAssignments,[n]:r},sendControls:{...e.sendControls,[n]:{...a,assigned:r}}}});return{...e,channels:i}}function h(e,t,n){let r=e.channels.map((e,r)=>r===t?n(e):e);return{...e,channels:r}}function g(e,t,n){let r=e.destinations.map(e=>e.identifier===t?n(e):e);return{...e,destinations:r}}function _(e,n){let r=e.channels.map((e,r)=>{let i=l(),a=u(),o=(e,t=.75)=>{i[e]=!0,a[e]={...a[e],assigned:!0,level:t}};return n===`all-program`?o(`program`,.75):n===`one-to-one`?o((t[r+1]??t[0]).identifier,.75):n===`mix-minus`?(o(`program`,.75),r!==4&&o(`interruptible-1`,.78),r!==5&&o(`interruptible-2`,.78),r>=2&&o(`foldback-1`,.7),r<2&&o(`foldback-2`,.7),r<4&&o(`auxiliary-1`,.65)):n===`broadcast`&&(o(`program`,.75),r<2?(o(`subgroup-1`,.75),o(`foldback-1`,.72),o(`interruptible-1`,.78)):r<4?(o(`subgroup-2`,.75),o(`foldback-2`,.72),o(`interruptible-2`,.78)):r<6?(o(`subgroup-3`,.75),o(`auxiliary-1`,.68)):(o(`subgroup-4`,.75),o(`auxiliary-2`,.68))),{...e,busAssignments:i,sendControls:a}});return{...e,channels:r}}function v(e,t,n){let r={slot:t,savedAt:new Date().toISOString(),label:n??`MEMORY ${t}`,channels:structuredClone(e.channels),destinations:structuredClone(e.destinations)};return{...e,snapshots:{...e.snapshots,[t]:r}}}function y(e,t){let n=e.snapshots[t];return n?{...e,channels:structuredClone(n.channels),destinations:structuredClone(n.destinations)}:e}function b(e){return e.group!==`interruptible`||!e.interruptActive?1:o(e.interruptDimDecibels)}function x(e){let t=[];for(let n of e.destinations){if(n.tapRouterOutput<1||n.tapRouterOutput>12)continue;let r=[];if(!n.muted)for(let t of e.channels)t.channelOn&&t.inputMode!==`OFF`&&t.busAssignments[n.identifier]&&t.tapFlowIdentifier&&r.push(t.tapFlowIdentifier);t.push({out:n.tapRouterOutput,inputs:r})}return t}function S(e){let n=0;for(let r of e.channels)for(let e of t)r.busAssignments[e.identifier]&&(n+=1);return n}function C(){let n=p();if(typeof localStorage>`u`)return n;try{let r=localStorage.getItem(e);if(!r)return n;let i=JSON.parse(r);return!i||i.version!==1||!Array.isArray(i.channels)||i.channels.length!==8||!Array.isArray(i.destinations)||i.destinations.length!==t.length?n:{...n,...i,audioRunning:!1}}catch{return n}}function w(t){if(typeof localStorage<`u`)try{localStorage.setItem(e,JSON.stringify({...t,audioRunning:!1}))}catch{}}var T=class{currentState;undoStack=[];listeners=new Set;constructor(e){this.currentState=e??C()}getState(){return this.currentState}canUndo(){return this.undoStack.length>0}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}update(e,t=!0){let n=e(this.currentState);n!==this.currentState&&(t&&(this.undoStack.push(this.currentState),this.undoStack.length>40&&this.undoStack.shift()),this.currentState=n,w(n),this.emit())}undo(){let e=this.undoStack.pop();return e?(this.currentState={...e,audioRunning:this.currentState.audioRunning},w(this.currentState),this.emit(),!0):!1}setViewMode(e){this.update(t=>({...t,viewMode:e}),!1)}emit(){for(let e of this.listeners)e(this.currentState)}},E={linear:0,decibels:-96,signalPresent:!1,peakWarning:!1},D=.025;function ee(e){let t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),i=0,a=0,o=0,s=0,c=0,l=0,u=0;for(let e=0;e<t;e+=1){let t=Math.random()*2-1;i=.99886*i+t*.0555179,a=.99332*a+t*.0750759,o=.969*o+t*.153852,s=.8665*s+t*.3104856,c=.55*c+t*.5329522,l=-.7616*l-t*.016898;let n=i+a+o+s+c+l+u+t*.5362;u=t*.115926,r[e]=n*.055}return n}function O(e,t){e.getFloatTimeDomainData(t);let n=0,r=0;for(let e=0;e<t.length;e+=1){let i=Math.abs(t[e]);i>r&&(r=i),n+=i*i}let i=Math.sqrt(n/t.length),a=Math.max(i*1.414,r*.65),o=a>3e-5?20*Math.log10(a):-96;return{linear:Math.min(1,a),decibels:o,signalPresent:o>-52,peakWarning:o>-3}}var te=class{audioContext=null;pinkNoiseBuffer=null;channels=[];destinations=null;talkbackOscillator=null;talkbackModulator=null;talkbackBus=null;monitorGain=null;monitorAnalyser=null;scratchBuffer=new Float32Array(new ArrayBuffer(1024));running=!1;isRunning(){return this.running}async start(e){this.audioContext||this.buildGraph(),this.audioContext&&this.audioContext.state===`suspended`&&await this.audioContext.resume(),this.running=!0,this.applyState(e)}async stop(){this.running=!1,this.audioContext&&this.audioContext.state===`running`&&await this.audioContext.suspend()}dispose(){this.running=!1;for(let e of this.channels)this.teardownChannelSource(e);if(this.talkbackOscillator)try{this.talkbackOscillator.stop()}catch{}if(this.talkbackModulator)try{this.talkbackModulator.stop()}catch{}this.audioContext&&=(this.audioContext.close(),null),this.channels=[],this.destinations=null}applyState(e){if(!this.audioContext||!this.destinations)return;let n=this.audioContext.currentTime,r=e.channels.some(e=>e.soloActive),i=e.channels.some(e=>e.beforeFaderListen),a=e.destinations.some(e=>e.afterFaderListen)||e.channels.some(e=>e.afterFaderListen);for(let i=0;i<e.channels.length;i+=1){let a=e.channels[i],c=this.channels[i];if(!c)continue;c.sourceKind!==a.sourceKind&&this.configureChannelSource(c,a.sourceKind);let l=(a.inputMode===`OFF`?0:a.inputMode===`PAD`?o(-20):a.inputMode===`MIC`?o(6):1)*o(a.gainDecibels);c.inputGain.gain.setTargetAtTime(l,n,D),c.phaseGain.gain.setTargetAtTime(a.phaseInverted?-1:1,n,D);let u=a.highPassEnabled?Math.max(20,a.highPassHertz):10;c.highPassFilter.frequency.setTargetAtTime(u,n,D);let d=a.variant!==`M460`&&a.equaliser.enabled;c.equaliserLow.gain.setTargetAtTime(d?a.equaliser.lowDecibels:0,n,D),c.equaliserLowMid.gain.setTargetAtTime(d&&a.variant===`M460M`?a.equaliser.lowMidDecibels:0,n,D),c.equaliserHighMid.gain.setTargetAtTime(d?a.equaliser.highMidDecibels:0,n,D),c.equaliserHigh.gain.setTargetAtTime(d?a.equaliser.highDecibels:0,n,D);let f=!r||a.soloActive,p=a.channelOn&&f?o(s(a.faderLevel)):0;c.channelFader.gain.setTargetAtTime(p,n,D),c.panner.pan.setTargetAtTime(a.panEnabled?a.panPosition:0,n,D),c.beforeFaderListenSend.gain.setTargetAtTime(+!!a.beforeFaderListen,n,D),c.channelListenSend.gain.setTargetAtTime(+!!a.afterFaderListen,n,D);for(let e of t){let t=e.identifier,r=!!a.busAssignments[t],i=a.sendControls[t];if(e.group===`bus`)c.beforeSends[t].gain.setTargetAtTime(0,n,D),c.postSends[t].gain.setTargetAtTime(+!!r,n,D);else{let e=r?o(s(i.level)):0,l=i.beforeFader;c.beforeSends[t].gain.setTargetAtTime(l&&a.inputMode!==`OFF`?e:0,n,D),c.postSends[t].gain.setTargetAtTime(l?0:e,n,D)}}}this.talkbackBus&&this.talkbackBus.gain.setTargetAtTime(e.talkbackLevel*.25,n,D);let c=i||a;for(let t of e.destinations){let r=this.destinations[t.identifier];if(!r)continue;let i=b(t);r.duckStage.gain.setTargetAtTime(i,n,D);let a=t.group===`interruptible`&&t.interruptActive||t.group===`foldback`&&e.talkbackToFoldback;r.talkbackInject.gain.setTargetAtTime(+!!a,n,D);let l=t.muted?0:o(s(t.level));r.masterGain.gain.setTargetAtTime(l,n,D),r.afterFaderListenSend.gain.setTargetAtTime(+!!t.afterFaderListen,n,D),r.programMonitorSend.gain.setTargetAtTime(+(t.identifier===`program`&&!c),n,D)}if(this.monitorGain){let t=e.monitorDimmed?o(-18):1,r=o(s(e.monitorLevel))*t*.35;this.monitorGain.gain.setTargetAtTime(r,n,D)}}readMeters(){let e={};for(let n of t)e[n.identifier]=E;if(!this.running||!this.audioContext||!this.destinations||!this.monitorAnalyser)return{channelMeters:Array.from({length:8},()=>E),destinationMeters:e,monitorMeter:E};let n=this.channels.map(e=>O(e.channelAnalyser,this.scratchBuffer)),r={};for(let e of t)r[e.identifier]=O(this.destinations[e.identifier].analyser,this.scratchBuffer);return{channelMeters:n,destinationMeters:r,monitorMeter:O(this.monitorAnalyser,this.scratchBuffer)}}buildGraph(){let e=new(window.AudioContext||window.webkitAudioContext);this.audioContext=e,this.pinkNoiseBuffer=ee(e);let n=e.createGain();n.gain.value=.25;let r=e.createAnalyser();r.fftSize=256,n.connect(r),r.connect(e.destination),this.monitorGain=n,this.monitorAnalyser=r;let i=e.createGain();i.connect(n);let a=e.createGain();a.connect(n);let o=e.createOscillator();o.type=`triangle`,o.frequency.value=520;let s=e.createOscillator();s.type=`sine`,s.frequency.value=4.5;let c=e.createGain();c.gain.value=85,s.connect(c),c.connect(o.frequency);let l=e.createGain();l.gain.value=.2,o.connect(l),o.start(),s.start(),this.talkbackOscillator=o,this.talkbackModulator=s,this.talkbackBus=l;let u={};for(let r of t){let t=e.createGain(),i=e.createGain(),o=e.createGain();o.gain.value=0;let s=e.createGain(),c=e.createAnalyser();c.fftSize=256;let d=e.createGain();d.gain.value=0;let f=e.createGain();f.gain.value=+(r.identifier===`program`),t.connect(i),i.connect(s),l.connect(o),o.connect(s),s.connect(c),s.connect(d),d.connect(a),s.connect(f),f.connect(n),u[r.identifier]={sumInput:t,duckStage:i,talkbackInject:o,masterGain:s,analyser:c,afterFaderListenSend:d,programMonitorSend:f}}this.destinations=u,this.channels=[];for(let n=0;n<8;n+=1){let n=e.createGain(),r=e.createGain(),o=e.createBiquadFilter();o.type=`highpass`,o.frequency.value=80,o.Q.value=.707;let s=e.createBiquadFilter();s.type=`lowshelf`,s.frequency.value=100;let c=e.createBiquadFilter();c.type=`peaking`,c.frequency.value=600,c.Q.value=1.2;let l=e.createBiquadFilter();l.type=`peaking`,l.frequency.value=2800,l.Q.value=1.1;let d=e.createBiquadFilter();d.type=`highshelf`,d.frequency.value=9500;let f=e.createGain(),p=e.createGain(),m=e.createStereoPanner(),h=e.createGain(),g=e.createAnalyser();g.fftSize=256;let _=e.createGain();_.gain.value=0;let v=e.createGain();v.gain.value=0,n.connect(r),r.connect(o),o.connect(s),s.connect(c),c.connect(l),l.connect(d),d.connect(f),f.connect(p),f.connect(_),_.connect(i),p.connect(m),m.connect(h),h.connect(g),h.connect(v),v.connect(a);let y={},b={};for(let n of t){let t=e.createGain();t.gain.value=0;let r=e.createGain();r.gain.value=0,f.connect(t),t.connect(u[n.identifier].sumInput),h.connect(r),r.connect(u[n.identifier].sumInput),y[n.identifier]=t,b[n.identifier]=r}this.channels.push({sourceKind:`silent`,sourceNode:null,oscillator:null,pulseOscillator:null,pulseDepth:null,microphoneStream:null,inputGain:n,phaseGain:r,highPassFilter:o,equaliserLow:s,equaliserLowMid:c,equaliserHighMid:l,equaliserHigh:d,beforeFaderTap:f,channelFader:p,panner:m,postFaderTap:h,channelAnalyser:g,beforeFaderListenSend:_,channelListenSend:v,beforeSends:y,postSends:b})}}teardownChannelSource(e){if(e.sourceNode){try{e.sourceNode.disconnect()}catch{}e.sourceNode=null}if(e.oscillator){try{e.oscillator.stop()}catch{}e.oscillator=null}if(e.pulseOscillator){try{e.pulseOscillator.stop()}catch{}e.pulseOscillator=null}if(e.pulseDepth){try{e.pulseDepth.disconnect()}catch{}e.pulseDepth=null}if(e.microphoneStream){for(let t of e.microphoneStream.getTracks())t.stop();e.microphoneStream=null}}configureChannelSource(e,t){if(this.teardownChannelSource(e),e.sourceKind=t,this.audioContext&&t!==`silent`&&t!==`tap-flow`){if(t===`tone-1000`||t===`tone-400`){let n=this.audioContext.createOscillator(),r=this.audioContext.createGain();n.type=`sine`,n.frequency.value=t===`tone-1000`?1e3:400,r.gain.value=.22,n.connect(r),r.connect(e.inputGain),n.start(),e.oscillator=n,e.sourceNode=r}else if(t===`pink-noise`&&this.pinkNoiseBuffer){let t=this.audioContext.createBufferSource();t.buffer=this.pinkNoiseBuffer,t.loop=!0,t.connect(e.inputGain),t.start(),e.sourceNode=t}else if(t===`voice-pulse`){let t=this.audioContext.createOscillator();t.type=`sawtooth`,t.frequency.value=260;let n=this.audioContext.createBiquadFilter();n.type=`bandpass`,n.frequency.value=950,n.Q.value=1.4;let r=this.audioContext.createGain();r.gain.value=.16;let i=this.audioContext.createOscillator();i.type=`sine`,i.frequency.value=3.2;let a=this.audioContext.createGain();a.gain.value=.14,i.connect(a),a.connect(r.gain),t.connect(n),n.connect(r),r.connect(e.inputGain),t.start(),i.start(),e.oscillator=t,e.pulseOscillator=i,e.pulseDepth=a,e.sourceNode=r}else t===`microphone`&&navigator.mediaDevices?.getUserMedia&&navigator.mediaDevices.getUserMedia({audio:!0}).then(t=>{if(!this.audioContext||e.sourceKind!==`microphone`){for(let e of t.getTracks())e.stop();return}let n=this.audioContext.createMediaStreamSource(t);n.connect(e.inputGain),e.microphoneStream=t,e.sourceNode=n}).catch(()=>{})}}},k={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},A=e=>String(e??``).replace(/[&<>"']/g,e=>k[e]);function ne(e){return-135+Math.min(1,Math.max(0,e))*270}function re(e){return e<=-54?-44:-44+(Math.min(3,Math.max(-42,e))+42)/45*88}function j(e){let t=(e.angle??ne(e.normalised)).toFixed(1);return`
    <div class="${e.small?`m460-knob m460-knob-small`:`m460-knob`}" ${e.dataAttributes} role="slider" tabindex="0"
      aria-label="${A(e.label)}" aria-valuetext="${A(e.valueText)}"
      title="${A(e.label)}: ${A(e.valueText)} (drag up/down or scroll)">
      <div class="m460-knob-dial">
        <svg viewBox="-24 -24 48 48" class="m460-knob-svg" aria-hidden="true">
          <circle cx="0" cy="0" r="20" class="m460-knob-skirt" />
          <g class="m460-knob-rotor" style="transform: rotate(${t}deg)">
            <circle cx="0" cy="0" r="15" class="m460-knob-body" />
            <circle cx="0" cy="0" r="9.5" class="m460-knob-cap m460-cap-${e.capTone}" />
            <line x1="0" y1="-4" x2="0" y2="-16.5" class="m460-knob-pointer" />
          </g>
        </svg>
      </div>
      <div class="m460-knob-label">${A(e.label)}</div>
      <div class="m460-knob-readout">${A(e.valueText)}</div>
    </div>`}function M(e,t,n=!1){return`
    <div class="m460-vu${n?` m460-vu-compact`:``}" data-meter-id="${A(e)}">
      <svg viewBox="0 0 110 64" class="m460-vu-svg" aria-label="${A(t)}">
        <rect x="1.5" y="1.5" width="107" height="61" rx="3" class="m460-vu-bezel" />
        <rect x="5" y="5" width="100" height="54" rx="2" class="m460-vu-face" />
        <path d="M 16 44 A 46 46 0 0 1 73 18" class="m460-vu-scale" fill="none" />
        <path d="M 73 18 A 46 46 0 0 1 94 44" class="m460-vu-scale-red" fill="none" />
        <text x="16" y="34" class="m460-vu-tick">-20</text>
        <text x="34" y="23" class="m460-vu-tick">-10</text>
        <text x="53" y="18" class="m460-vu-tick">-3</text>
        <text x="72" y="18" class="m460-vu-tick-red">0</text>
        <text x="87" y="29" class="m460-vu-tick-red">+3</text>
        <text x="55" y="42" text-anchor="middle" class="m460-vu-caption">${A(t)}</text>
        <g class="m460-vu-needle-group" style="transform: rotate(-44deg)">
          <line x1="55" y1="58" x2="55" y2="12" class="m460-vu-needle" />
        </g>
        <circle cx="55" cy="58" r="5" class="m460-vu-pivot" />
      </svg>
      <span class="m460-vu-peak-lamp" aria-hidden="true"></span>
    </div>`}function N(e,t){if(!e)return;let n=e.querySelector(`.m460-vu-needle-group`);if(n){let e=re(t.decibels);n.style.transform=`rotate(${e.toFixed(1)}deg)`}let r=e.querySelector(`.m460-vu-peak-lamp`);r&&r.classList.toggle(`lit`,t.peakWarning)}function ie(e,t){let n=null,r=0,i=0;e.addEventListener(`pointerdown`,e=>{let a=e.target?.closest(`.m460-knob`);a&&(e.detail===2?t(a,0,!0):(n=a,r=e.clientY,i=e.clientX,a.setPointerCapture(e.pointerId),e.preventDefault()))}),e.addEventListener(`pointermove`,e=>{if(!n)return;let a=r-e.clientY+(e.clientX-i);if(r=e.clientY,i=e.clientX,a===0)return;let o=e.shiftKey?.002:.0065;t(n,a*o,!1)});let a=()=>{n=null};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`wheel`,e=>{let n=e.target?.closest(`.m460-knob`);if(!n)return;e.preventDefault();let r=e.shiftKey?.015:.04;t(n,(e.deltaY<0?1:-1)*r,!1)},{passive:!1}),e.addEventListener(`keydown`,e=>{let n=e.target?.closest(`.m460-knob`);n&&(e.key===`ArrowUp`||e.key===`ArrowRight`?(e.preventDefault(),t(n,.04,!1)):e.key===`ArrowDown`||e.key===`ArrowLeft`?(e.preventDefault(),t(n,-.04,!1)):(e.key===`Home`||e.key===`0`)&&(e.preventDefault(),t(n,0,!0)))})}var ae=[`M460`,`M460A`,`M460M`],oe=[`OFF`,`MIC`,`PAD`,`LINE`],se=[{value:`silent`,label:`SILENT`},{value:`voice-pulse`,label:`VOICE PULSE`},{value:`tone-1000`,label:`1 KHZ TONE`},{value:`tone-400`,label:`400 HZ TONE`},{value:`pink-noise`,label:`PINK NOISE`},{value:`microphone`,label:`MIC INPUT`},{value:`tap-flow`,label:`TAP MXL FLOW`}];function ce(e,t){let i=r.map(n=>{let r=e.busAssignments[n.identifier];return`
      <button type="button"
        class="m460-rect-key m460-rect-white${r?` lit`:``}"
        data-action="toggle-crosspoint"
        data-channel="${t}"
        data-destination="${n.identifier}"
        aria-pressed="${r?`true`:`false`}"
        title="Route CH ${e.channelNumber} (${A(e.label)}) to ${A(n.fullName)}">
        <span>${A(n.shortLabel)}</span>
      </button>`}).join(``),a=n.map(n=>{let r=e.busAssignments[n.identifier];return`
      <button type="button"
        class="m460-rect-key m460-rect-yellow${r?` lit`:``}"
        data-action="toggle-crosspoint"
        data-channel="${t}"
        data-destination="${n.identifier}"
        aria-pressed="${r?`true`:`false`}"
        title="Route CH ${e.channelNumber} (${A(e.label)}) to ${A(n.fullName)}">
        <span>${A(n.shortLabel)}</span>
      </button>`}).join(``);return`
    <div class="m460-assign-bank">
      <div class="m460-module-head">
        <span>WBS</span>
        <i class="m460-screw" aria-hidden="true"></i>
        <span>CH ${e.channelNumber}</span>
      </div>
      <div class="m460-bank-section-label">BUS ASSIGN</div>
      <div class="m460-rect-grid m460-rect-grid-bus">${i}</div>
      <div class="m460-bank-section-label">AUX / FB / IFB</div>
      <div class="m460-rect-grid m460-rect-grid-send">${a}</div>
    </div>`}function le(e,t){if(e.variant===`M460`)return`
      <div class="m460-strip-block m460-eq-slot m460-eq-blank">
        <div class="m460-block-title">PREAMP ONLY</div>
        <div class="m460-block-note">4-110 TRANSFORMER STAGE</div>
      </div>`;let n=e.equaliser,r=n.enabled?``:` m460-dimmed`,i=j({label:`LF`,valueText:c(n.lowDecibels),normalised:(n.lowDecibels+12)/24,capTone:`white`,small:!0,dataAttributes:`data-knob="eq-low" data-channel="${t}"`}),a=e.variant===`M460M`?j({label:`LMF`,valueText:c(n.lowMidDecibels),normalised:(n.lowMidDecibels+12)/24,capTone:`white`,small:!0,dataAttributes:`data-knob="eq-low-mid" data-channel="${t}"`}):``,o=j({label:e.variant===`M460M`?`HMF`:`MF`,valueText:c(n.highMidDecibels),normalised:(n.highMidDecibels+12)/24,capTone:`white`,small:!0,dataAttributes:`data-knob="eq-high-mid" data-channel="${t}"`}),s=j({label:`HF`,valueText:c(n.highDecibels),normalised:(n.highDecibels+12)/24,capTone:`white`,small:!0,dataAttributes:`data-knob="eq-high" data-channel="${t}"`}),l=e.variant===`M460M`?`<button type="button" class="m460-round-key${e.soundReinforcementDirectOut?` lit-amber`:``}"
            data-action="toggle-direct-out" data-channel="${t}"
            aria-pressed="${e.soundReinforcementDirectOut?`true`:`false`}"
            title="5A14-054 Sound Reinforcement Direct Output">SR</button>`:``;return`
    <div class="m460-strip-block m460-eq-slot">
      <div class="m460-block-row">
        <span class="m460-block-title">${e.variant===`M460M`?`4-126 EQ`:`3-BAND EQ`}</span>
        <div class="m460-round-cluster">
          <button type="button" class="m460-round-key${n.enabled?` lit-green`:``}"
            data-action="toggle-eq" data-channel="${t}"
            aria-pressed="${n.enabled?`true`:`false`}"
            title="Equalizer Insert">IN</button>
          ${l}
        </div>
      </div>
      <div class="m460-knob-grid${r}">
        ${i}${a}${o}${s}
      </div>
    </div>`}function ue(e,t){return`
    <div class="m460-strip-block">
      <div class="m460-block-title">SEND LEVELS</div>
      <div class="m460-send-grid">${n.map(n=>{let r=e.sendControls[n.identifier],i=s(r.level),a=n.group===`interruptible`?`amber`:n.group===`foldback`?`blue`:`grey`,o=r.level<=0?`off`:r.beforeFader?`pre`:`post`,l=o===`off`?0:(r.beforeFader?-1:1)*r.level;return`
      <div class="m460-send-row${r.assigned?` active`:` m460-dimmed`}" data-tap="${o}">
        <div class="m460-send-knob">
          <svg class="m460-send-scale" viewBox="-24 -24 48 48" aria-hidden="true"><path class="m460-send-pre" d="M-8 20.5A22 22 0 0 1 -14.7 -16.4"/><path class="m460-send-post" d="M8 20.5A22 22 0 0 0 14.7 -16.4"/></svg>
          ${j({label:n.shortLabel,valueText:!r.assigned||o===`off`?`OFF`:`${o.toUpperCase()} ${c(i)}`,normalised:r.level,angle:180-l*150,capTone:a,small:!0,dataAttributes:`data-knob="send-level" data-channel="${t}" data-destination="${n.identifier}"`})}
          <button type="button" class="m460-send-push"
            data-action="toggle-crosspoint" data-channel="${t}" data-destination="${n.identifier}"
            aria-pressed="${r.assigned?`true`:`false`}"
            title="Push: ${A(n.fullName)} off or on. Turn left PRE, right POST; double-click: the other tap"></button>
        </div>
      </div>`}).join(``)}</div>
    </div>`}var P=`Not acting: this M460 makes routes only. PFL, AFL and SOLO that act on sound are on the FADERS`;function de(e,t,n){let r=(e,r,i,a,o)=>`<button type="button" class="m460-cue-key${n&&i?` lit-${a}`:``}" data-action="${e}" data-channel="${t}"
      aria-pressed="${n&&i}" title="${n?o:P}"${n?``:` disabled`}>${r}</button>`;return`<div class="m460-transport-keys">
          ${r(`toggle-pfl`,`PFL`,e.beforeFaderListen,`amber`,`Pre-Fader Listen to monitor bus`)}
          ${r(`toggle-channel-afl`,`AFL`,e.afterFaderListen,`amber`,`After-Fader Listen to monitor bus`)}
          ${r(`toggle-solo`,`SOLO`,e.soloActive,`blue`,`Solo in place`)}
        </div>${n?``:`<small class="m460-not-acting" title="${P}">PFL · AFL · SOLO: NOT ACTING</small>`}`}function F(e,t,n,r){let i=ae.map(n=>`
      <button type="button" class="m460-variant-key${e.variant===n?` active`:``}"
        data-action="set-variant" data-channel="${t}" data-variant="${n}"
        aria-pressed="${e.variant===n?`true`:`false`}">${n}</button>`).join(``),o=oe.map(n=>`
      <button type="button" class="m460-mode-key${e.inputMode===n?` active`:``}"
        data-action="set-input-mode" data-channel="${t}" data-mode="${n}"
        aria-pressed="${e.inputMode===n?`true`:`false`}">${n}</button>`).join(``),l=se.map(t=>`<option value="${t.value}"${e.sourceKind===t.value?` selected`:``}>${t.label}</option>`).join(``),u=e.sourceKind===`tap-flow`?`<select class="m460-dot-select" data-action="set-tap-flow" data-channel="${t}" aria-label="Audio Tap flow for channel ${e.channelNumber}">
          <option value="">PICK TAP FLOW</option>
          ${n.map(t=>`<option value="${A(t.flowIdentifier)}"${e.tapFlowIdentifier===t.flowIdentifier?` selected`:``}>${A(t.label)}</option>`).join(``)}
        </select>`:``,d=j({label:`SENS`,valueText:c(e.gainDecibels),normalised:(e.gainDecibels+20)/50,capTone:`red`,dataAttributes:`data-knob="gain" data-channel="${t}"`}),f=j({label:`HPF`,valueText:e.highPassEnabled?`${Math.round(e.highPassHertz)} Hz`:`OFF`,normalised:(e.highPassHertz-40)/210,capTone:`grey`,small:!0,dataAttributes:`data-knob="hpf" data-channel="${t}"`}),p=Math.abs(e.panPosition)<.04?`CENTER`:e.panPosition<0?`L ${Math.round(Math.abs(e.panPosition)*100)}`:`R ${Math.round(e.panPosition*100)}`,m=j({label:`PAN`,valueText:e.panEnabled?p:`BYP`,normalised:(e.panPosition+1)/2,capTone:`white`,small:!0,dataAttributes:`data-knob="pan" data-channel="${t}"`}),h=s(e.faderLevel),g=a(e.faderLevel,0,1)*100;return`
    <section class="m460-strip" data-channel-strip="${t}" data-variant="${e.variant}">
      ${ce(e,t)}
      <div class="m460-aluminium-rail" aria-hidden="true"></div>
      <div class="m460-input-module">
        <div class="m460-module-head">
          <span>WBS</span>
          <i class="m460-screw" aria-hidden="true"></i>
          <span class="m460-model-tag">${e.variant}</span>
        </div>

        <div class="m460-variant-bar" role="group" aria-label="Module variant">${i}</div>

        <div class="m460-strip-block">
          <div class="m460-block-title">SOURCE &amp; PREAMP</div>
          <select class="m460-dot-select" data-action="set-source" data-channel="${t}" aria-label="Audio source for channel ${e.channelNumber}">
            ${l}
          </select>
          ${u}
          <div class="m460-mode-bar" role="group" aria-label="Input selector">${o}</div>
          <div class="m460-preamp-row">
            ${d}
            <div class="m460-preamp-side">
              ${f}
              <div class="m460-round-cluster">
                <button type="button" class="m460-round-key${e.phaseInverted?` lit-amber`:``}"
                  data-action="toggle-phase" data-channel="${t}"
                  aria-pressed="${e.phaseInverted?`true`:`false`}"
                  title="Polarity Invert (180 degrees)">&Oslash;</button>
                <button type="button" class="m460-round-key${e.highPassEnabled?` lit-green`:``}"
                  data-action="toggle-hpf" data-channel="${t}"
                  aria-pressed="${e.highPassEnabled?`true`:`false`}"
                  title="High-Pass Filter SW17">HP</button>
              </div>
            </div>
          </div>
        </div>

        ${le(e,t)}
        ${ue(e,t)}

        <div class="m460-strip-block">
          <div class="m460-pan-row">
            ${m}
            <button type="button" class="m460-round-key${e.panEnabled?` lit-green`:``}"
              data-action="toggle-pan" data-channel="${t}"
              aria-pressed="${e.panEnabled?`true`:`false`}"
              title="Pan Pot Insert">PAN</button>
          </div>
        </div>

        <div class="m460-meter-slot">
          ${M(`channel-${t}`,`CH ${e.channelNumber}`,!0)}
        </div>

        <div class="m460-fader-stage">
          <div class="m460-fader-scale" aria-hidden="true">
            <span>+10</span><span>0</span><span>-10</span><span>-20</span><span>-40</span><span>&infin;</span>
          </div>
          <div class="m460-fader-track-wrap">
            <input type="range" class="m460-fader-input" min="0" max="1" step="0.005"
              value="${e.faderLevel.toFixed(3)}"
              data-action="set-fader" data-channel="${t}"
              aria-label="Channel ${e.channelNumber} fader"
              style="--fader-fill:${g.toFixed(1)}%" />
            <div class="m460-fader-readout">${A(c(h))}</div>
          </div>
        </div>

        ${de(e,t,r)}

        <button type="button" class="m460-chon-key${e.channelOn?` lit`:``}"
          data-action="toggle-channel-on" data-channel="${t}"
          aria-pressed="${e.channelOn?`true`:`false`}">
          ${e.channelOn?`CH ON`:`OFF`}
        </button>

        <input type="text" class="m460-scribble-tape" maxlength="10"
          value="${A(e.label)}"
          data-action="set-label" data-channel="${t}"
          aria-label="Channel ${e.channelNumber} scribble strip name" />

        <div class="m460-module-foot">
          <span>${e.variant}</span>
          <i class="m460-screw" aria-hidden="true"></i>
        </div>
      </div>
    </section>`}function fe(e,t,n,r,i){if(t===`gain`){let t=r?0:a(e.gainDecibels+n*50,-20,30);return{...e,gainDecibels:Math.round(t*2)/2}}if(t===`hpf`){let t=r?80:a(e.highPassHertz+n*210,40,250);return{...e,highPassEnabled:!0,highPassHertz:Math.round(t)}}if(t===`pan`){let t=r?0:a(e.panPosition+n*2,-1,1);return{...e,panPosition:Math.round(t*100)/100}}if(t.startsWith(`eq-`)){let i=e=>r?0:Math.round(a(e+n*24,-12,12)*2)/2,o={...e.equaliser,enabled:!0};return t===`eq-low`&&(o.lowDecibels=i(o.lowDecibels)),t===`eq-low-mid`&&(o.lowMidDecibels=i(o.lowMidDecibels)),t===`eq-high-mid`&&(o.highMidDecibels=i(o.highMidDecibels)),t===`eq-high`&&(o.highDecibels=i(o.highDecibels)),{...e,equaliser:o}}if(t===`send-level`&&i){let t=e.sendControls[i],o=(t.beforeFader?-1:1)*t.level,s=o===0?n:a(o+n,-1,1),c=Math.abs(s)<.01?0:s,l=r?t.level:Math.abs(c),u=r?!t.beforeFader:c===0?t.beforeFader:c<0;return{...e,busAssignments:{...e.busAssignments,[i]:!0},sendControls:{...e.sendControls,[i]:{...t,assigned:!0,level:Math.round(l*1e3)/1e3,beforeFader:u}}}}return e}var pe=[{group:`bus`,heading:`PROGRAM & SUBGROUP BUSES`},{group:`auxiliary`,heading:`AUXILIARY SENDS (AUX 1-4)`},{group:`foldback`,heading:`STUDIO FOLDBACK (FB 1-2)`},{group:`interruptible`,heading:`INTERRUPTIBLE FOLDBACK (IFB 1-2)`}],me=[{decibels:-12,label:`-12`},{decibels:-18,label:`-18`},{decibels:-24,label:`-24`},{decibels:-96,label:`CUT`}];function he(e,t,n){let r=s(e.level),i=e.identifier===`program`?`red`:e.group===`interruptible`?`amber`:e.group===`foldback`?`blue`:`white`,a=j({label:`LEVEL`,valueText:e.muted?`MUTED`:c(r),normalised:e.level,capTone:i,small:!0,dataAttributes:`data-knob="master-level" data-destination="${e.identifier}"`}),o=Array.from({length:13},(t,n)=>{let r=n===0?`LOCAL`:`RTR ${n}`;return`<option value="${n}"${e.tapRouterOutput===n?` selected`:``}>${r}</option>`}).join(``),l=e.group===`interruptible`?`
        <div class="m460-ifb-box">
          <button type="button" class="m460-talk-key${e.interruptActive?` lit`:``}"
            data-action="toggle-ifb-interrupt" data-destination="${e.identifier}"
            aria-pressed="${e.interruptActive?`true`:`false`}"
            title="Interrupt ${A(e.shortLabel)}: duck programme feed and inject producer talkback">
            ${e.interruptActive?`TALKING`:`INTERRUPT`}
          </button>
          <div class="m460-dim-bar" role="group" aria-label="IFB dim depth">
            ${me.map(t=>`
                <button type="button" class="m460-mini-pill${e.interruptDimDecibels===t.decibels?` lit`:``}"
                  data-action="set-ifb-dim" data-destination="${e.identifier}" data-decibels="${t.decibels}">${t.label}</button>`).join(``)}
          </div>
        </div>`:``;return`
    <div class="m460-dest-card m460-group-${e.group}${e.muted?` is-muted`:``}${e.interruptActive?` is-interrupt`:``}">
      <div class="m460-dest-head">
        <span class="m460-dest-name">${A(e.shortLabel)}</span>
        <span class="m460-dest-count">${t} IN</span>
      </div>
      ${M(`destination-${e.identifier}`,e.shortLabel,!0)}
      <div class="m460-dest-controls">
        ${a}
        <div class="m460-dest-buttons">
          <button type="button" class="m460-cue-key${n&&e.afterFaderListen?` lit-amber`:``}"
            data-action="toggle-afl" data-destination="${e.identifier}"
            aria-pressed="${n&&e.afterFaderListen?`true`:`false`}"
            title="${n?`After-Fader Listen on monitor bus`:`Not acting: this M460 makes routes only`}"${n?``:` disabled`}>AFL</button>
          <button type="button" class="m460-cue-key${e.muted?` lit-red`:``}"
            data-action="toggle-dest-mute" data-destination="${e.identifier}"
            aria-pressed="${e.muted?`true`:`false`}"
            title="Mute destination output">MUTE</button>
          <select class="m460-rtr-select" data-action="set-tap-output" data-destination="${e.identifier}"
            aria-label="Audio Tap router output for ${A(e.shortLabel)}">
            ${o}
          </select>
        </div>
      </div>
      ${l}
    </div>`}function I(e,t){let n=pe.map(n=>{let r=e.destinations.filter(e=>e.group===n.group).map(n=>{let r=e.channels.filter(e=>e.busAssignments[n.identifier]).length;return he(n,r,t)}).join(``);return`
      <div class="m460-dest-group">
        <div class="m460-group-heading">${n.heading}</div>
        <div class="m460-dest-grid">${r}</div>
      </div>`}).join(``),r=j({label:`MON LVL`,valueText:e.monitorDimmed?`DIM -18`:c(s(e.monitorLevel)),normalised:e.monitorLevel,capTone:`white`,small:!0,dataAttributes:`data-knob="monitor-level"`}),i=j({label:`TB LVL`,valueText:`${Math.round(e.talkbackLevel*100)}%`,normalised:e.talkbackLevel,capTone:`amber`,small:!0,dataAttributes:`data-knob="talkback-level"`}),a=(()=>{if(!t)return`PFL · AFL: NOT ACTING HERE`;let n=e.channels.find(e=>e.beforeFaderListen);if(n)return`PFL: CH ${n.channelNumber} (${n.label})`;let r=e.channels.find(e=>e.afterFaderListen);if(r)return`AFL: CH ${r.channelNumber} (${r.label})`;let i=e.destinations.find(e=>e.afterFaderListen);return i?`AFL: ${i.shortLabel}`:`MONITOR: PGM STEREO`})();return`
    <section class="m460-panel m460-master-module" aria-label="M460-BUS Master Outputs and IFB Control">
      <div class="m460-module-head">
        <span>WBS</span>
        <i class="m460-screw" aria-hidden="true"></i>
        <span>M460-BUS MASTER / AUX / FB / IFB</span>
      </div>

      <div class="m460-control-room-bar">
        <div class="m460-cr-meter-box">
          ${M(`monitor-bus`,`CONTROL ROOM`,!1)}
          <div class="m460-cr-status">${A(a)}</div>
        </div>
        <div class="m460-cr-knobs">
          ${r}
          ${i}
        </div>
        <div class="m460-cr-keys">
          <button type="button" class="m460-toolbar-key${e.monitorDimmed?` lit-amber`:``}"
            data-action="toggle-monitor-dim" aria-pressed="${e.monitorDimmed?`true`:`false`}">DIM -18</button>
          <button type="button" class="m460-toolbar-key${e.talkbackToFoldback?` lit-red`:``}"
            data-action="toggle-tb-foldback" aria-pressed="${e.talkbackToFoldback?`true`:`false`}">TB &rarr; FB 1/2</button>
          <button type="button" class="m460-toolbar-key" data-action="clear-listen">CLEAR PFL/AFL</button>
        </div>
      </div>

      <div class="m460-dest-sections">${n}</div>

      <div class="m460-module-foot">
        <span>MASTER BUSES, SENDS &amp; INTERRUPTIBLE FOLDBACK</span>
        <i class="m460-screw" aria-hidden="true"></i>
      </div>
    </section>`}function L(e,t,n,r=.78){return n?r:Math.round(a(e+t,0,1)*1e3)/1e3}var R=[{preset:`broadcast`,label:`BROADCAST`},{preset:`mix-minus`,label:`MIX-MINUS`},{preset:`one-to-one`,label:`1:1 DIRECT`},{preset:`all-program`,label:`ALL PGM`},{preset:`clear`,label:`CLEAR`}],ge=[`A`,`B`,`C`,`D`];function z(e,n){let r=S(e),i=t.map(t=>{let n=e.destinations.find(e=>e.identifier===t.identifier),r=n?.muted?` is-muted`:``,i=n?.interruptActive?` is-interrupt`:``;return`
      <th scope="col" class="m460-mx-colhead ${t.accentClass}${r}${i}">
        <div class="m460-mx-col-short">${A(t.shortLabel)}</div>
        <div class="m460-mx-col-group">${A(t.group.toUpperCase())}</div>
      </th>`}).join(``),a=e.channels.map((e,n)=>{let r=t.map(t=>{let r=e.busAssignments[t.identifier],i=e.sendControls[t.identifier],a=t.group===`bus`?`m460-xpt-white`:`m460-xpt-yellow`,o=t.group===`bus`?``:i.beforeFader?`P`:`F`;return`
          <td class="m460-mx-cell">
            <button type="button"
              class="m460-xpt-key ${a}${r?` lit`:``}"
              data-action="toggle-crosspoint"
              data-channel="${n}"
              data-destination="${t.identifier}"
              aria-pressed="${r?`true`:`false`}"
              title="CH ${e.channelNumber} (${A(e.label)}) -> ${A(t.fullName)}">
              <span class="m460-xpt-led" aria-hidden="true"></span>
              <span class="m460-xpt-tag">${r?o||`ON`:``}</span>
            </button>
          </td>`}).join(``);return`
        <tr class="m460-mx-row${e.channelOn?` is-live`:``}">
          <th scope="row" class="m460-mx-rowhead">
            <span class="m460-mx-signal-led" data-row-signal="${n}" aria-hidden="true"></span>
            <span class="m460-mx-chnum">CH ${e.channelNumber}</span>
            <span class="m460-mx-chname">${A(e.label)}</span>
            <span class="m460-mx-chvar">${e.variant}</span>
          </th>
          ${r}
        </tr>`}).join(``);return`
    <section class="m460-panel m460-matrix-module" aria-label="M460-MX Crosspoint Router Matrix">
      <div class="m460-module-head">
        <span>WBS</span>
        <i class="m460-screw" aria-hidden="true"></i>
        <span>M460-MX CROSSPOINT ROUTER</span>
      </div>

      <div class="m460-matrix-toolbar">
        <div class="m460-toolbar-group">
          <span class="m460-toolbar-label">PRESETS</span>
          ${R.map(e=>`
      <button type="button" class="m460-toolbar-key"
        data-action="apply-preset" data-preset="${e.preset}">${e.label}</button>`).join(``)}
        </div>
        <div class="m460-toolbar-group">
          <span class="m460-toolbar-label">SNAPSHOTS</span>
          ${ge.map(t=>{let n=!!e.snapshots[t];return`
      <div class="m460-snap-pair">
        <button type="button" class="m460-toolbar-key${n?` lit-amber`:``}"
          data-action="recall-snapshot" data-slot="${t}"
          title="${n?`Recall memory ${t}`:`Memory ${t} is empty`}">MEM ${t}</button>
        <button type="button" class="m460-toolbar-mini"
          data-action="save-snapshot" data-slot="${t}"
          title="Store current console and router state into memory ${t}">STO</button>
      </div>`}).join(``)}
        </div>
        <div class="m460-toolbar-group">
          <button type="button" class="m460-toolbar-key" data-action="undo"${n?``:` disabled`} title="Undo last routing change (Ctrl+Z)">UNDO</button>
          <span class="m460-dot-counter">${r} XPT</span>
        </div>
      </div>

      <div class="m460-matrix-wrap">
        <table class="m460-mx-table">
          <thead>
            <tr>
              <th scope="col" class="m460-mx-corner">INPUT &rarr; DEST</th>
              ${i}
            </tr>
          </thead>
          <tbody>${a}</tbody>
        </table>
      </div>

      <div class="m460-module-foot">
        <span>8 &times; 13 BUS / AUX / FB / IFB MATRIX</span>
        <i class="m460-screw" aria-hidden="true"></i>
      </div>
    </section>`}var B=class{online=!1;baseAddress=``;flows=[];lastSyncText=`STANDALONE`;lastSentPayloads=new Map;listeners=new Set;pollTimer=null;getSnapshot(){return{online:this.online,baseAddress:this.baseAddress,flows:this.flows,lastSyncText:this.lastSyncText}}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}configure(e){let t=e.trim().replace(/\/+$/,``);this.baseAddress=t,this.lastSentPayloads.clear(),this.pollTimer!==null&&(window.clearInterval(this.pollTimer),this.pollTimer=null),t?(this.probeOnce(),this.pollTimer=window.setInterval(()=>{this.probeOnce()},5e3)):(this.online=!1,this.flows=[],this.lastSyncText=`STANDALONE`,this.emit())}dispose(){this.pollTimer!==null&&(window.clearInterval(this.pollTimer),this.pollTimer=null)}async probeOnce(){if(this.baseAddress)try{let e=await fetch(`${this.baseAddress}/api/mxl?fields=flow_id,id,label,format,media_type,active`,{cache:`no-store`});if(!e.ok){this.markOffline(`HTTP ${e.status}`);return}let t=await e.json(),n=Array.isArray(t)?t:Array.isArray(t.flows)?t.flows:[];this.flows=n.map(e=>{let t=String(e.flow_id??e.id??``).trim();return{flowIdentifier:t,label:String(e.label??t).trim(),mediaType:String(e.media_type??`audio`),active:!!(e.active??!0)}}).filter(e=>e.flowIdentifier.length>0),this.online=!0,this.lastSyncText=`TAP ONLINE (${this.flows.length} FLOWS)`,this.emit()}catch{this.markOffline(`STANDALONE (NO TAP)`)}}async syncRouting(e){if(!this.online||!this.baseAddress)return;let t=x(e);for(let e of t){let t=JSON.stringify(e);if(this.lastSentPayloads.get(e.out)!==t){this.lastSentPayloads.set(e.out,t);try{!(await fetch(`${this.baseAddress}/api/router`,{method:`POST`,headers:{"Content-Type":`application/json`},body:t})).ok&&this.lastSentPayloads.get(e.out)===t&&this.lastSentPayloads.delete(e.out)}catch{this.markOffline(`TAP LINK LOST`);return}}}}markOffline(e){let t=this.online||this.lastSyncText!==e;this.online=!1,this.lastSentPayloads.clear(),this.lastSyncText=e,t&&this.emit()}emit(){let e=this.getSnapshot();for(let t of this.listeners)t(e)}},V=e=>({...e,channels:e.channels.map(e=>({...e,sourceKind:`tap-flow`}))}),H=null;function _e(e){if(H)return H;let t=new T,n=new B;t.update(V,!1);let r=()=>{n.syncRouting(t.getState())};return t.subscribe(r),n.subscribe(r),window.addEventListener(`storage`,e=>{e.key===`wbs.m460Router.consoleState.v1`&&e.newValue&&t.update(()=>V(C()),!1)}),n.configure(e),H={store:t,tapBridge:n},H}var U=new Map,W=0,ve=400,G=new WeakSet;function ye(e){Promise.resolve(e.sent).catch(()=>void 0).then(()=>e.key.turn(!1))}function K(e,t,n){if(U.has(e.name)||e.mayPress&&!e.mayPress(n))return!1;let r={key:e,holder:t,downAt:Date.now(),wasLit:e.lit,sent:void 0};return U.set(e.name,r),r.wasLit||(r.sent=e.turn(!0)),!0}function q(e){U.delete(e.key.name),W=Date.now();let t=Date.now()-e.downAt;(e.wasLit||e.key.manner===`hold_only`||t>=300)&&ye(e)}function J(e){U.delete(e.key.name),W=Date.now(),e.wasLit||e.key.turn(!1)}function Y(e,t){[...U.values()].filter(e).forEach(t)}var be=e=>e.key===`Enter`||e.key===` `;function xe(e){if(G.has(e))return;G.add(e);let t=e.document;e.addEventListener(`pointerup`,e=>Y(t=>t.holder===e.pointerId,q),!0),e.addEventListener(`pointercancel`,e=>Y(t=>t.holder===e.pointerId,J),!0),e.addEventListener(`keyup`,e=>Y(t=>t.holder===e.key,t=>{e.preventDefault(),q(t)}),!0),e.addEventListener(`blur`,()=>Y(e=>typeof e.holder==`string`,J)),t.addEventListener(`visibilitychange`,()=>{t.hidden&&Y(()=>!0,J)}),e.addEventListener(`pagehide`,()=>Y(()=>!0,J))}function Se(e,t){let n=(e.ownerDocument??e).defaultView;if(!n)return;xe(n);let r=e=>e.target instanceof n.Element?t(e.target):null;e.addEventListener(`pointerdown`,e=>{let t=e;if(t.button>0)return;let n=r(t);n&&K(n,t.pointerId,t)}),e.addEventListener(`keydown`,e=>{let t=e;if(!be(t)||t.ctrlKey||t.altKey||t.metaKey)return;let n=r(t);n&&(t.preventDefault(),t.repeat||K(n,t.key,t))}),e.addEventListener(`click`,e=>{let t=r(e);t&&(e.stopImmediatePropagation(),e.preventDefault(),U.has(t.name)||Date.now()-W<ve||t.manner===`tap_or_hold`&&(!t.mayPress||t.mayPress(e))&&t.turn(!t.lit))},!0),e.addEventListener(`contextmenu`,e=>{r(e)&&e.preventDefault()})}var Ce=new Set;function we(e){Ce.add(e)}var Te={changed:null,open:null},Ee=()=>Te.changed?.(),De=`modulepreload`,Oe=function(e,t){return new URL(e,t).href},ke={},Ae=function(e){return e.pathname.endsWith(`.css`)},X=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Z=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Oe(t,n);let r=s(t),i=Ae(r);return X(ke,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:De,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},je={M460:`M460 INPUT`,M460A:`M460A INPUT`,M460M:`M460M INPUT/EQ`},Q=(e,t,n,r,i=``)=>`<section class="wbs-mod m460-rack-mod ${i}" data-rack-units="${t}" style="--rack-units:${t}" aria-label="${A(`${e} ${n}`)}">
    <div class="wbs-mod-top"><span>WBS</span><i class="wbs-screw"></i><span>${A(e)}</span></div>
    ${r}
    <div class="wbs-mod-does">${A(n)}</div>
  </section>`;function Me(e,t,n,r){we({root:e,of:e=>{let i=e.querySelector(`[data-channel-strip]`);if(!i)return null;let a=Number(i.dataset.channelStrip),o=t.getState().channels[a],s=()=>{let e=t.getState().channels[a];return e.sourceKind===`tap-flow`?n.getSnapshot().flows.find(t=>t.flowIdentifier===e.tapFlowIdentifier)?.label??(e.tapFlowIdentifier||`NO SOURCE`):e.sourceKind.toUpperCase()};return{model:o.variant,copy:a+1,open:async()=>(await Z(async()=>{let{routingBoardExtra:e}=await import(`./m460-circuit-CVmqaZdf.js`);return{routingBoardExtra:e}},__vite__mapDeps([0,1]),import.meta.url)).routingBoardExtra(t,a,r,s)}}})}function Ne(e,n={}){let r=n.rack,{store:i,tapBridge:a}=r?_e(r.tapBase):{store:new T,tapBridge:new B},o=new te,s=r?``:i.getState().tapBaseAddress;s&&a.configure(s);let c=null,l=()=>{let t=i.getState(),n=a.getSnapshot(),o=t.channels.map((e,t)=>F(e,t,n.flows,!r)).join(``);e.innerHTML=r?`<div class="wbs-bay m460-rack-bay" data-view="split">${t.channels.map((e,t)=>Q(e.variant,2,je[e.variant]??`INPUT`,F(e,t,n.flows,!r),`m460-rack-strip`)).join(``)}${Q(`M460-MX`,5,`ROUTER MATRIX`,z(t,i.canUndo()),`m460-rack-matrix`)}${Q(`M460-BUS`,5,`BUS & IFB MASTER`,I(t,!r),`m460-rack-master`)}</div>`:`
      <div class="m460-shell" data-view="${t.viewMode}">
        <header class="m460-topbar">
          <div class="m460-brand-block">
            <div class="m460-logo-badge">WBS</div>
            <div>
              <div class="m460-brand-title">M460 Console &amp; Crosspoint Router</div>
              <div class="m460-brand-sub">Standalone M460 / M460A / M460M Strips &middot; Buses, Auxes, Foldback &amp; IFB</div>
            </div>
          </div>
          <div class="m460-topbar-controls">
            <div class="m460-segmented" role="group" aria-label="Workspace view">
              <button type="button" data-action="set-view" data-view="split" class="${t.viewMode===`split`?`active`:``}">Split</button>
              <button type="button" data-action="set-view" data-view="console" class="${t.viewMode===`console`?`active`:``}">M460 Strips</button>
              <button type="button" data-action="set-view" data-view="router" class="${t.viewMode===`router`?`active`:``}">Router &amp; Buses</button>
            </div>
            <button type="button" class="m460-power-btn${t.audioRunning?` lit`:``}" data-action="toggle-audio">
              ${t.audioRunning?`AUDIO LIVE`:`START AUDIO`}
            </button>
            <input type="text" class="m460-tap-input" data-action="set-tap-address"
              value="${A(t.tapBaseAddress)}"
              placeholder="Tap URL (optional)"
              aria-label="Optional Audio Tap server address" />
            <span class="m460-tap-pill${n.online?` online`:``}">${A(n.lastSyncText)}</span>
            <button type="button" class="m460-toolbar-key" data-action="export-json" title="Download console state file">EXPORT</button>
          </div>
        </header>

        <main class="m460-workspace">
          <div class="m460-console-bay" aria-label="M460 Input Channels">${o}</div>
          <div class="m460-router-bay">
            ${z(t,i.canUndo())}
            ${I(t,!r)}
          </div>
        </main>
      </div>`},u=i.subscribe(()=>{let e=i.getState();r?Z(()=>import(`./m460-circuit-CVmqaZdf.js`).then(t=>t.syncTrackFeeds(r.tapBase,e.channels)),__vite__mapDeps([0,1]),import.meta.url):(o.applyState(e),a.syncRouting(e)),l()});r&&(Z(()=>import(`./m460-circuit-CVmqaZdf.js`).then(e=>e.syncTrackFeeds(r.tapBase,i.getState().channels)),__vite__mapDeps([0,1]),import.meta.url),Me(e,i,a,r.tapBase));let d=a.subscribe(()=>{l(),r||a.syncRouting(i.getState())}),f={"toggle-pfl":`beforeFaderListen`,"toggle-channel-afl":`afterFaderListen`,"toggle-solo":`soloActive`},p=e=>{let t=e.closest(`[data-action]`);if(!t||t.disabled)return null;let n=t.dataset.action??``,r=Number(t.dataset.channel??-1),a=t.dataset.destination,o=f[n];return o&&r>=0?{name:`m460/${r+1}/${o}`,manner:`tap_or_hold`,lit:!!i.getState().channels[r]?.[o],turn:e=>i.update(t=>h(t,r,t=>({...t,[o]:e})),!1)}:n===`toggle-afl`&&a?{name:`m460/master/${a}/afterFaderListen`,manner:`tap_or_hold`,lit:!!i.getState().destinations.find(e=>e.identifier===a)?.afterFaderListen,turn:e=>i.update(t=>g(t,a,t=>({...t,afterFaderListen:e})),!1)}:null},b=e=>{let t=e.target?.closest(`[data-action]`);if(!t)return;let n=t.dataset.action??``,r=Number(t.dataset.channel??-1),a=t.dataset.destination;if(n===`set-view`){let e=t.dataset.view??`split`;i.setViewMode(e)}else if(n===`toggle-audio`)i.getState().audioRunning?o.stop().then(()=>{i.update(e=>({...e,audioRunning:!1}),!1)}):o.start(i.getState()).then(()=>{i.update(e=>({...e,audioRunning:!0}),!1)});else if(n===`export-json`){let e=new Blob([JSON.stringify(i.getState(),null,2)],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`m460-router-console.json`,n.click(),URL.revokeObjectURL(t)}else if(n===`toggle-crosspoint`&&r>=0&&a)i.update(e=>{let t=e.channels[r]?.busAssignments[a]??!1;return m(e,r,a,!t)});else if(n===`set-variant`&&r>=0){let e=t.dataset.variant??`M460`;i.update(t=>h(t,r,t=>({...t,variant:e,equaliser:{...t.equaliser,enabled:e!==`M460`}})))}else if(n===`set-input-mode`&&r>=0){let e=t.dataset.mode??`LINE`;i.update(t=>h(t,r,t=>({...t,inputMode:e})))}else if(n===`toggle-phase`&&r>=0)i.update(e=>h(e,r,e=>({...e,phaseInverted:!e.phaseInverted})));else if(n===`toggle-hpf`&&r>=0)i.update(e=>h(e,r,e=>({...e,highPassEnabled:!e.highPassEnabled})));else if(n===`toggle-eq`&&r>=0)i.update(e=>h(e,r,e=>({...e,equaliser:{...e.equaliser,enabled:!e.equaliser.enabled}})));else if(n===`toggle-direct-out`&&r>=0)i.update(e=>h(e,r,e=>({...e,soundReinforcementDirectOut:!e.soundReinforcementDirectOut})));else if(n===`toggle-pan`&&r>=0)i.update(e=>h(e,r,e=>({...e,panEnabled:!e.panEnabled})));else if(n===`toggle-channel-on`&&r>=0)i.update(e=>h(e,r,e=>({...e,channelOn:!e.channelOn})));else if(n===`apply-preset`){let e=t.dataset.preset??`broadcast`;i.update(t=>_(t,e))}else if(n===`save-snapshot`){let e=t.dataset.slot??`A`;i.update(t=>v(t,e),!1)}else if(n===`recall-snapshot`){let e=t.dataset.slot??`A`;i.update(t=>y(t,e))}else if(n===`undo`)i.undo();else if(n===`toggle-dest-mute`&&a)i.update(e=>g(e,a,e=>({...e,muted:!e.muted})));else if(n===`toggle-ifb-interrupt`&&a)i.update(e=>g(e,a,e=>({...e,interruptActive:!e.interruptActive})));else if(n===`set-ifb-dim`&&a){let e=Number(t.dataset.decibels??-18);i.update(t=>g(t,a,t=>({...t,interruptDimDecibels:e})))}else n===`toggle-monitor-dim`?i.update(e=>({...e,monitorDimmed:!e.monitorDimmed}),!1):n===`toggle-tb-foldback`?i.update(e=>({...e,talkbackToFoldback:!e.talkbackToFoldback}),!1):n===`clear-listen`&&i.update(e=>({...e,channels:e.channels.map(e=>({...e,beforeFaderListen:!1,afterFaderListen:!1,soloActive:!1})),destinations:e.destinations.map(e=>({...e,afterFaderListen:!1}))}))},x=e=>{let t=e.target;if(!t||!t.dataset.action)return;let n=t.dataset.action,r=Number(t.dataset.channel??-1),o=t.dataset.destination;if(n===`set-source`&&r>=0){let e=t.value;i.update(t=>h(t,r,t=>({...t,sourceKind:e})))}else if(n===`set-tap-flow`&&r>=0){let e=t.value;i.update(t=>h(t,r,t=>({...t,tapFlowIdentifier:e})))}else if(n===`set-label`&&r>=0){let e=t.value.trim().toUpperCase()||`CH ${r+1}`;i.update(t=>h(t,r,t=>({...t,label:e})))}else if(n===`set-tap-output`&&o){let e=Number(t.value);i.update(t=>g(t,o,t=>({...t,tapRouterOutput:Number.isFinite(e)?e:0})))}else if(n===`set-tap-address`){let e=t.value.trim();i.update(t=>({...t,tapBaseAddress:e}),!1),a.configure(e)}},S=e=>{let t=e.target;if(!t||t.dataset.action!==`set-fader`)return;let n=Number(t.dataset.channel??-1),r=Number(t.value);n<0||!Number.isFinite(r)||i.update(e=>h(e,n,e=>({...e,faderLevel:r})),!1)},C=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`){let t=document.activeElement?.tagName??``;if(t===`INPUT`||t===`TEXTAREA`)return;e.preventDefault(),i.undo()}};Se(e,p),e.addEventListener(`click`,b),e.addEventListener(`change`,x),e.addEventListener(`input`,S),window.addEventListener(`keydown`,C),ie(e,(e,t,n)=>{let r=e.dataset.knob??``,a=Number(e.dataset.channel??-1),o=e.dataset.destination;r===`master-level`&&o?i.update(e=>g(e,o,e=>({...e,level:L(e.level,t,n)})),!1):r===`monitor-level`?i.update(e=>({...e,monitorLevel:L(e.monitorLevel,t,n,.75)}),!1):r===`talkback-level`?i.update(e=>({...e,talkbackLevel:L(e.talkbackLevel,t,n,.8)}),!1):a>=0&&i.update(e=>h(e,a,e=>fe(e,r,t,n,o)),!1)});let w=()=>{let n=o.readMeters();for(let t=0;t<n.channelMeters.length;t+=1){let r=n.channelMeters[t];N(e.querySelector(`[data-meter-id="channel-${t}"]`),r);let i=e.querySelector(`[data-row-signal="${t}"]`);i&&i.classList.toggle(`lit`,r.signalPresent)}for(let r of t)N(e.querySelector(`[data-meter-id="destination-${r.identifier}"]`),n.destinationMeters[r.identifier]);N(e.querySelector(`[data-meter-id="monitor-bus"]`),n.monitorMeter),c=window.requestAnimationFrame(w)};return l(),r||(c=window.requestAnimationFrame(w)),{store:i,audioEngine:o,tapBridge:a,dispose:()=>{c!==null&&window.cancelAnimationFrame(c),e.removeEventListener(`click`,b),e.removeEventListener(`change`,x),e.removeEventListener(`input`,S),window.removeEventListener(`keydown`,C),u(),d(),r||a.dispose(),o.dispose()}}}var $=document.getElementById(`m460RouterRoot`);$&&Ne($);export{_ as a,n as i,A as n,y as o,r,m as s,Ee as t};