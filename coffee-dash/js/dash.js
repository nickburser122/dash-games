(function(){
'use strict';
var SAVE_PREFIX='dash:',HUB_NAME='dash-hub',APP='dash-games',VER=1,MAXB=65536;
var cfg=null,panel=null,els={},open=false,noSave=false,lastSave='',hold=false;
var local=location.protocol==='file:';
var hubUrl=local?'../index.html':'../';

function ls(){try{return window.localStorage}catch(e){return null}}
function get(id){
  var s=ls();if(!s)return null;
  try{var r=JSON.parse(s.getItem(SAVE_PREFIX+id));return r&&typeof r==='object'&&r.data&&typeof r.data==='object'?r:null}catch(e){return null}
}
function put(id,data,via){
  var s=ls();if(!s)return false;
  try{s.setItem(SAVE_PREFIX+id,JSON.stringify({app:APP,v:VER,id:id,at:Date.now(),via:via||'auto',data:data}));return true}catch(e){return false}
}
function say(t,bad){
  if(!els.msg)return;
  els.msg.textContent=t||'';
  els.msg.className=bad?'bad':'';
  clearTimeout(say.t);
  if(t)say.t=setTimeout(function(){els.msg.textContent=''},3500);
}
function snap(){
  if(!cfg||!cfg.save)return null;
  try{var d=cfg.save();return d&&typeof d==='object'?d:null}catch(e){return null}
}
function persist(){
  if(!cfg||noSave)return false;
  var d=snap();
  if(!d){
    var st=ls();
    if(st&&lastSave!=='gone')try{st.removeItem(SAVE_PREFIX+cfg.id)}catch(e){}
    lastSave='gone';
    return false;
  }
  var j=JSON.stringify(d);
  if(j===lastSave)return true;
  if(put(cfg.id,d,'auto')){lastSave=j;return true}
  return false;
}
function download(name,obj){
  var b=new Blob([JSON.stringify(obj,null,1)],{type:'application/json'});
  var u=URL.createObjectURL(b),a=document.createElement('a');
  a.href=u;a.download=name;a.rel='noopener';a.style.display='none';
  document.body.appendChild(a);a.click();
  setTimeout(function(){a.remove();URL.revokeObjectURL(u)},4000);
}
function wrap(id,rec){return{app:APP,v:VER,saved:new Date().toISOString(),saves:(function(){var o={};o[id]=rec;return o})()}}
function exportOwn(){
  var d=snap();
  if(!d){say('Nothing to save yet',true);return}
  persist();
  var rec=get(cfg.id)||{app:APP,v:VER,id:cfg.id,at:Date.now(),via:'auto',data:d};
  download(cfg.id+'-progress.json',wrap(cfg.id,rec));
  say('Saved to file');
}
function parseFile(text,id){
  if(text.length>MAXB)throw new Error('big');
  var o=JSON.parse(text);
  if(!o||o.app!==APP||o.v!==VER||!o.saves||typeof o.saves!=='object')throw new Error('fmt');
  var r=o.saves[id];
  if(!r||typeof r!=='object'||!r.data||typeof r.data!=='object')throw new Error('none');
  return r.data;
}
function importOwn(file){
  if(!file)return;
  if(file.size>MAXB){say('File is too big',true);return}
  var fr=new FileReader();
  fr.onload=function(){
    var data;
    try{data=parseFile(String(fr.result),cfg.id)}
    catch(e){say(e.message==='none'?'No progress for this game in that file':'Not a Dash Games file',true);return}
    var ok=false;
    try{ok=cfg.load(data)!==false}catch(e){ok=false}
    if(!ok){say('Could not use that file',true);return}
    var d=snap();
    if(d){put(cfg.id,d,'auto');lastSave=JSON.stringify(d)}
    say('Progress loaded');
  };
  fr.onerror=function(){say('Could not read the file',true)};
  fr.readAsText(file);
}
function icon(p){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">'+p+'</svg>'}
var IC={
  play:icon('<path d="M8 5v14l11-7z"/>'),
  home:icon('<path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/>'),
  save:icon('<path d="M12 3v10.2l3.6-3.6 1.4 1.4-6 6-6-6 1.4-1.4 3.6 3.6V3zM5 18h14v3H5z"/>'),
  load:icon('<path d="M12 17V6.8L8.4 10.4 7 9l6-6 6 6-1.4 1.4L14 6.8V17zM5 18h14v3H5z" transform="translate(-1 0)"/>'),
  fresh:icon('<path d="M12 5a7 7 0 1 0 6.9 8.2h-2.1A5 5 0 1 1 12 7c1.4 0 2.6.6 3.6 1.5L13 11h7V4l-2.6 2.6A8.9 8.9 0 0 0 12 5z"/>')
};
function css(){
  var s=document.createElement('style');
  s.textContent=
'#dash-panel{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;flex-direction:column;gap:26px;padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));background:rgba(22,10,58,.72);font:700 16px "Fredoka","Trebuchet MS",system-ui,sans-serif;color:#fff;-webkit-user-select:none;user-select:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'+
'#dash-panel.on{display:flex}'+
'#dash-panel [hidden]{display:none!important}'+
'#dash-panel button,#dash-panel a{font:inherit;color:inherit;cursor:pointer}'+
'#dash-panel .row{display:flex;align-items:center;justify-content:center;gap:28px}'+
'#dash-panel .big{display:grid;place-items:center;border:6px solid #2a1038;border-radius:50%;padding:0;color:#2a1038;text-decoration:none;box-sizing:border-box}'+
'#dash-panel .big:active{transform:scale(.92)}'+
'#dash-go{width:132px;height:132px;background:#8dff5a}'+
'#dash-hub{width:84px;height:84px;background:#7df9ff}'+
'#dash-go svg{width:72px;height:72px;margin-left:8px}'+
'#dash-hub svg{width:44px;height:44px}'+
'#dash-panel .small{display:flex;align-items:center;gap:8px;min-height:48px;padding:0 18px 0 12px;border:4px solid #2a1038;border-radius:999px;background:#fff;color:#2a1038;box-sizing:border-box}'+
'#dash-panel .small:active{transform:scale(.94)}'+
'#dash-panel .small svg{width:24px;height:24px;flex:none}'+
'#dash-panel .small.arm{background:#ffb84d}'+
'#dash-panel button:focus-visible,#dash-panel a:focus-visible{outline:5px solid #fff;outline-offset:4px}'+
'#dash-msg{min-height:1.4em;text-align:center;font-size:17px;text-shadow:0 2px 0 #2a1038}'+
'#dash-msg.bad{color:#ffb3c1}'+
'#dash-panel input{display:none}'+
'@media (max-height:420px){#dash-panel{gap:12px}#dash-go{width:96px;height:96px}#dash-go svg{width:52px;height:52px}#dash-hub{width:64px;height:64px}#dash-hub svg{width:34px;height:34px}#dash-panel .row{gap:20px}}'+
'@media (prefers-reduced-motion:no-preference){#dash-go{animation:dashpl 1.6s ease-in-out infinite}}'+
'@keyframes dashpl{50%{transform:scale(1.08)}}';
  document.head.appendChild(s);
}
function build(){
  if(panel)return;
  css();
  panel=document.createElement('div');
  panel.id='dash-panel';
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label','Paused');
  panel.innerHTML=
'<div class="row"><button id="dash-go" class="big" type="button" aria-label="Resume game">'+IC.play+'</button>'+
'<a id="dash-hub" class="big" href="'+hubUrl+'" target="'+HUB_NAME+'" aria-label="Open the game menu in its own tab" title="Menu">'+IC.home+'</a></div>'+
'<div class="row" id="dash-tools"><button id="dash-save" class="small" type="button">'+IC.save+'<span>Save</span></button>'+
'<button id="dash-load" class="small" type="button">'+IC.load+'<span>Load</span></button>'+
'<button id="dash-new" class="small" type="button" hidden>'+IC.fresh+'<span>New</span></button></div>'+
'<div id="dash-msg" role="status" aria-live="polite"></div>'+
'<input id="dash-file" type="file" accept="application/json,.json">';
  document.body.appendChild(panel);
  els.go=panel.querySelector('#dash-go');
  els.hub=panel.querySelector('#dash-hub');
  els.save=panel.querySelector('#dash-save');
  els.load=panel.querySelector('#dash-load');
  els.fresh=panel.querySelector('#dash-new');
  els.msg=panel.querySelector('#dash-msg');
  els.file=panel.querySelector('#dash-file');
  els.fresh.hidden=!(cfg&&cfg.fresh);
  els.hub.hidden=!!(cfg&&cfg.solo);
  els.save.hidden=els.load.hidden=!(cfg&&cfg.save&&cfg.load);
  els.go.addEventListener('click',function(){api.resume()});
  els.hub.addEventListener('click',function(){persist()});
  els.save.addEventListener('click',exportOwn);
  els.load.addEventListener('click',function(){els.file.value='';els.file.click()});
  els.file.addEventListener('change',function(){importOwn(els.file.files&&els.file.files[0])});
  var armT=0;
  els.fresh.addEventListener('click',function(){
    if(!els.fresh.classList.contains('arm')){
      els.fresh.classList.add('arm');els.fresh.lastChild.textContent='Sure?';
      clearTimeout(armT);armT=setTimeout(disarm,3000);return;
    }
    disarm();
    noSave=true;
    var s=ls();if(s)try{s.removeItem(SAVE_PREFIX+cfg.id)}catch(e){}
    location.reload();
  });
  function disarm(){clearTimeout(armT);els.fresh.classList.remove('arm');els.fresh.lastChild.textContent='New'}
  ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','touchmove','click','contextmenu','wheel'].forEach(function(n){
    panel.addEventListener(n,function(e){e.stopPropagation()},{passive:true});
  });
  panel.addEventListener('keydown',function(e){
    if(e.key==='Escape'||e.key==='p'||e.key==='P'){e.preventDefault();e.stopPropagation();if(!e.repeat)api.resume();return}
    e.stopPropagation();
  });
  panel.addEventListener('keyup',function(e){e.stopPropagation()});
  panel.addEventListener('contextmenu',function(e){e.preventDefault()});
}
function claim(){
  try{
    if(!navigator.locks||!navigator.locks.request)return;
    navigator.locks.request('dash-game-'+cfg.id,{mode:'shared'},function(){return new Promise(function(){})}).catch(function(){});
  }catch(e){}
}
function onStorage(e){
  if(!cfg||!e.key||e.key!==SAVE_PREFIX+cfg.id||!e.newValue)return;
  var r;try{r=JSON.parse(e.newValue)}catch(x){return}
  if(!r||r.via!=='import'||!r.data||typeof r.data!=='object')return;
  var res=false;
  try{res=cfg.load(r.data)}catch(x){res=false}
  if(res!==false){
    var d=snap();if(d)lastSave=JSON.stringify(d);
    if(res==='hold')api.pause();
  }
}
var api={
  init:function(c){
    cfg=c;
    window.name='dash-'+c.id;
    var r=get(c.id);
    if(r&&c.load){
      try{
        var res=c.load(r.data);
        if(res!==false){
          var d0=snap();
          if(d0)put(c.id,d0,'auto');
          lastSave=JSON.stringify(d0||{});
          hold=res==='hold';
        }
      }catch(e){}
    }
    var ready=function(){build();if(hold){hold=false;api.pause()}};
    if(document.body)ready();else document.addEventListener('DOMContentLoaded',ready);
    claim();
    window.addEventListener('storage',onStorage);
    window.addEventListener('pagehide',persist);
    document.addEventListener('visibilitychange',function(){
      if(document.hidden){
        if(cfg.playing&&cfg.playing())api.pause();
        else persist();
      }
    });
    setInterval(function(){if(!document.hidden&&!open&&cfg.playing&&cfg.playing())persist()},8000);
  },
  pause:function(){
    if(!cfg)return;
    build();
    if(open){return}
    open=true;
    try{cfg.pause()}catch(e){}
    persist();
    setTimeout(persist,500);
    panel.classList.add('on');
    if(!document.hidden)try{els.go.focus({preventScroll:true})}catch(e){}
  },
  resume:function(){
    if(!cfg||!open)return;
    open=false;
    if(panel)panel.classList.remove('on');
    if(document.activeElement&&document.activeElement.blur)try{document.activeElement.blur()}catch(e){}
    try{cfg.resume()}catch(e){}
  },
  toggle:function(){if(open)api.resume();else api.pause()},
  isOpen:function(){return open},
  hub:function(){
    persist();
    var w=null;
    try{w=window.open(hubUrl,HUB_NAME)}catch(e){}
    if(w){try{w.focus()}catch(e){}}
    else api.pause();
  },
  save:persist
};
window.Dash=api;
})();
