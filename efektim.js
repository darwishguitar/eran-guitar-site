
const $=i=>document.getElementById(i);
const SW={gate:true,comp:false,wah:false,drive:true,chorus:false,phaser:false,flanger:false,trem:false,delay:false,rev:true};
let ac,src,n={},raf,stream;
const PRE={clean:{comp:true,cmp:40,wah:false,phaser:false,flanger:false,trem:false,dtype:'od',gain:5,bass:2,mid:0,treb:2,drive:false,chorus:true,chd:35,delay:false,rev:true,rmix:25},
crunch:{gain:35,bass:2,mid:2,treb:1,drive:true,chorus:false,delay:false,rev:true,rmix:18},
rock:{gain:60,bass:3,mid:3,treb:2,drive:true,chorus:false,delay:true,dt:350,dfb:25,dmix:20,rev:true,rmix:18},
metal:{gain:90,bass:5,mid:-5,treb:4,drive:true,chorus:false,delay:false,rev:true,rmix:12,gth:-45},
funk:{comp:true,cmp:60,wah:true,wahm:'auto',wahp:60,gain:15,drive:true,dtype:'od',bass:0,mid:2,treb:3,chorus:false,phaser:false,flanger:false,trem:false,delay:false,rev:true,rmix:12},
surf:{gain:8,drive:false,trem:true,trs:45,trd:55,rev:true,rmix:60,bass:-2,mid:0,treb:4,wah:false,phaser:false,flanger:false,chorus:false,delay:false},
psych:{gain:55,drive:true,dtype:'fuzz',phaser:true,phs:20,delay:true,dt:420,dfb:45,dmix:35,rev:true,rmix:30,wah:false,flanger:false,trem:false,chorus:false},
fuzz:{gain:85,drive:true,dtype:'fuzz',bass:4,mid:-2,treb:2,wah:false,phaser:false,flanger:false,trem:false,chorus:false,delay:false,rev:true,rmix:15},
ambient:{gain:10,bass:1,mid:0,treb:3,drive:false,chorus:true,chd:55,delay:true,dt:520,dfb:55,dmix:40,rev:true,rmix:50}};
function curve(k,t){const N=2048,c=new Float32Array(N);const a=1+k*1.5;for(let i=0;i<N;i++){const x=i*2/N-1;if(t==='fuzz'){const y=Math.sign(x)*(1-Math.exp(-Math.abs(x)*(2+k*.6)));c[i]=Math.max(-.85,Math.min(.95,y*1.2+.06))}else if(t==='dist'){c[i]=Math.max(-1,Math.min(1,a*x*.6))*.9+Math.tanh(a*x)*.1}else c[i]=Math.tanh(a*x)/Math.tanh(a)}return c}
function impulse(sec){const r=ac.sampleRate,l=r*sec,b=ac.createBuffer(2,l,r);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<l;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/l,3)}return b}
function v(id){return +$(id).value}
function apply(){if(!ac)return;const t=ac.currentTime;
 const g=v('gain'),dt=$('dtype').value;n.drive.curve=curve(SW.drive?g:0,SW.drive?dt:'od');n.pre.gain.setTargetAtTime(SW.drive?1+g/12:1,t,.02);n.post.gain.setTargetAtTime(SW.drive?1/(1+g/40):1,t,.02);
 n.bass.gain.value=v('bass');n.mid.gain.value=v('mid');n.treb.gain.value=v('treb');
 n.chW.gain.setTargetAtTime(SW.chorus?v('chd')/100*.6:0,t,.05);n.lfoG.gain.value=.0025*v('chd')/100+.0005;
 n.dl.delayTime.setTargetAtTime(v('dt')/1000,t,.05);n.fb.gain.value=v('dfb')/100;n.dW.gain.setTargetAtTime(SW.delay?v('dmix')/100:0,t,.05);
 n.rW.gain.setTargetAtTime(SW.rev?v('rmix')/100*1.2:0,t,.05);
 const c=v('cmp')/100;n.comp.threshold.value=SW.comp?-10-c*40:0;n.comp.ratio.value=SW.comp?2+c*10:1;n.compMk.gain.value=SW.comp?1+c*1.5:1;
 n.wah.Q.value=SW.wah?6:0.0001;n.wahDry.gain.value=SW.wah?0:1;n.wahWet.gain.value=SW.wah?1:0;n.wahLfo.frequency.value=1.6;n.wahLfoG.gain.value=$('wahm').value==='lfo'&&SW.wah?900:0;if($('wahm').value==='man')n.wah.frequency.setTargetAtTime(350+v('wahp')/100*2200,t,.03);
 n.phW.gain.setTargetAtTime(SW.phaser?.7:0,t,.05);n.phL.frequency.value=.05+v('phs')/100*2.5;
 n.flW.gain.setTargetAtTime(SW.flanger?.6:0,t,.05);n.flLG.gain.value=.0018*v('fld')/100+.0002;
 n.trem.gain.value=SW.trem?1-v('trd')/200:1;n.trLG.gain.value=SW.trem?v('trd')/200:0;n.trL.frequency.value=1+v('trs')/100*11;n.out.gain.setTargetAtTime(v('vol')/100*1.4,t,.02)}
async function start(){
 try{ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
 stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:1,latency:0}});
 }catch(e){$('msg').textContent='אין גישה למיקרופון – אשר הרשאה בכרום (סמל המנעול ליד הכתובת).';return}
 src=ac.createMediaStreamSource(stream);
 const C=()=>ac.createGain();
 n.hp=ac.createBiquadFilter();n.hp.type='highpass';n.hp.frequency.value=70;
 n.gateG=C();n.an=ac.createAnalyser();n.an.fftSize=1024;
 n.pre=C();n.drive=ac.createWaveShaper();n.drive.oversample='4x';n.post=C();
 n.cab=ac.createBiquadFilter();n.cab.type='lowpass';n.cab.frequency.value=6500;
 n.bass=ac.createBiquadFilter();n.bass.type='lowshelf';n.bass.frequency.value=140;
 n.mid=ac.createBiquadFilter();n.mid.type='peaking';n.mid.frequency.value=750;n.mid.Q.value=.8;
 n.treb=ac.createBiquadFilter();n.treb.type='highshelf';n.treb.frequency.value=3200;
 n.dry=C();n.mix=C();n.out=C();
 n.ch=ac.createDelay(.05);n.ch.delayTime.value=.012;n.lfo=ac.createOscillator();n.lfo.frequency.value=.8;n.lfoG=C();n.lfo.connect(n.lfoG).connect(n.ch.delayTime);n.lfo.start();n.chW=C();
 n.dl=ac.createDelay(2);n.fb=C();n.dW=C();n.dlf=ac.createBiquadFilter();n.dlf.type='lowpass';n.dlf.frequency.value=3500;
 n.rev=ac.createConvolver();n.rev.buffer=impulse(2.6);n.rW=C();
 src.connect(n.hp);n.hp.connect(n.an);n.hp.connect(n.gateG);
 n.comp=ac.createDynamicsCompressor();n.comp.attack.value=.005;n.comp.release.value=.15;n.compMk=C();
 n.wah=ac.createBiquadFilter();n.wah.type='bandpass';n.wah.frequency.value=800;n.wahDry=C();n.wahWet=C();n.wahOut=C();
 n.wahLfo=ac.createOscillator();n.wahLfoG=C();n.wahLfo.connect(n.wahLfoG).connect(n.wah.frequency);n.wahLfo.start();
 n.gateG.connect(n.comp).connect(n.compMk);n.compMk.connect(n.wahDry).connect(n.wahOut);n.compMk.connect(n.wah).connect(n.wahWet).connect(n.wahOut);
 n.wahOut.connect(n.pre).connect(n.drive).connect(n.post).connect(n.cab).connect(n.bass).connect(n.mid).connect(n.treb);
 n.trem=C();n.trL=ac.createOscillator();n.trLG=C();n.trL.connect(n.trLG).connect(n.trem.gain);n.trL.start();
 n.treb.connect(n.trem);n.trem.connect(n.dry).connect(n.mix);
 n.trem.connect(n.ch).connect(n.chW).connect(n.mix);
 let ph=n.trem;n.phL=ac.createOscillator();n.phLG=C();n.phLG.gain.value=600;n.phL.connect(n.phLG);n.phL.start();
 [300,700,1500,3000].forEach(f=>{const a=ac.createBiquadFilter();a.type='allpass';a.frequency.value=f;a.Q.value=.7;n.phLG.connect(a.frequency);ph.connect(a);ph=a});n.phW=C();ph.connect(n.phW).connect(n.mix);
 n.fl=ac.createDelay(.03);n.fl.delayTime.value=.003;n.flL=ac.createOscillator();n.flL.frequency.value=.25;n.flLG=C();n.flL.connect(n.flLG).connect(n.fl.delayTime);n.flL.start();n.flFb=C();n.flFb.gain.value=.55;n.flW=C();
 n.trem.connect(n.fl);n.fl.connect(n.flFb).connect(n.fl);n.fl.connect(n.flW).connect(n.mix);
 n.mix.connect(n.out);
 n.mix.connect(n.dl);n.dl.connect(n.dlf).connect(n.fb).connect(n.dl);n.dl.connect(n.dW).connect(n.out);
 n.mix.connect(n.rev);n.rev.connect(n.rW).connect(n.out);
 n.out.connect(ac.destination);
 apply();loop();$('go').textContent='■ עצור';$('go').classList.add('on');$('msg').textContent='';
}
function loop(){const b=new Float32Array(n.an.fftSize);let open=1;
 const tick=()=>{n.an.getFloatTimeDomainData(b);let s=0;for(const x of b)s+=x*x;const rms=Math.sqrt(s/b.length),db=20*Math.log10(rms+1e-9);
  $('lvl').style.width=Math.max(0,Math.min(100,(db+80)*1.4))+'%';$('db').textContent=db.toFixed(0)+' dB';
  const th=v('gth'),t=ac.currentTime;
  if(SW.wah&&$('wahm').value==='auto'){const e=Math.max(0,Math.min(1,(db+50)/40*(v('wahp')/60)));n.wah.frequency.setTargetAtTime(380+e*2400,t,.03)}
  if(!SW.gate){n.gateG.gain.setTargetAtTime(1,t,.005)}else if(db>th){if(!open){open=1}n.gateG.gain.setTargetAtTime(1,t,.004)}else if(db<th-4){open=0;n.gateG.gain.setTargetAtTime(0,t,.06)}
  raf=requestAnimationFrame(tick)};tick()}
function stop(){cancelAnimationFrame(raf);stream&&stream.getTracks().forEach(t=>t.stop());ac&&ac.close();ac=null;$('go').textContent='▶ הפעל';$('go').classList.remove('on')}
$('go').onclick=()=>ac?stop():start();
document.querySelectorAll('input[type=range]').forEach(r=>{const o=$('v_'+r.id);const u=()=>{o&&(o.textContent=r.value);apply()};r.oninput=u;u()});
['dtype','wahm'].forEach(i=>$(i).onchange=apply);
document.querySelectorAll('.sw').forEach(b=>b.onclick=()=>{const k=b.dataset.sw;SW[k]=!SW[k];b.classList.toggle('on',SW[k]);apply()});
document.querySelectorAll('.pre button').forEach(b=>b.onclick=()=>{const p=PRE[b.dataset.p];document.querySelectorAll('.pre button').forEach(x=>x.classList.toggle('sel',x===b));
 for(const k in p){if(k in SW){SW[k]=p[k];const s=document.querySelector(`[data-sw=${k}]`);s&&s.classList.toggle('on',p[k])}else if($(k)){$(k).value=p[k];$('v_'+k)&&($('v_'+k).textContent=p[k])}}apply()});
