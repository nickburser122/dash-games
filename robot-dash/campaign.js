const RD=(()=>{
const $=id=>document.getElementById(id),menu=$('menu'),panel=$('panel'),veil=$('veil');
const worlds=[
['Dusk City','Volt Knight','Hull plating','+2 health','wal brl wal bar dro wheel wal','Hold fire. Jump barrels or cut through them.'],
['Turbine Bay','Sun Moth','Turbo barrel','25% faster fire','jet hov kite gun hov bom dro','Fly through a drone convoy. Hold jump to climb.'],
['Acid Works','King Clamp','Phase coil','Faster dash','wheel pit jmp swing las pit prism','Jump the acid. Catch the overhead hook to swing.'],
['Iron Rails','Iron Crawler','Plasma edge','Longer, stronger cuts','train tnk brl tnk wal bar wheel','Ride the armored express through enemy lines.'],
['Frost Grid','Frost Fang','Flux magnet','Double pickup range','prism las shl las kite shd las','Dash through violet gates. Each gate resets dash.'],
['Sky Forge','Foundry Titan','Pulse cell','Faster charge','flip wal bar dro shd wheel wal','Gravity reverses. Jump away from the ceiling.'],
['Blast Pit','Pyro Hydra','Blast core','Stronger charge blast','mech tnk gun tnk wheel tnk bom','Pilot the siege suit. Its armor blocks three hits.'],
['Ion Port','Storm Ark','Vector boots','Triple jump','mis gun mis bom kite mis shd','Cut incoming shots to send them back.'],
['Last Crown','Zero Emperor','Nova reactor','Twin fire in Endless','wheel las swing prism tnk bar mis','Break the royal armor. Dash through the final barrage.']
];
let mask=0,stored=true,active=-1,route=0,engine,back=null;
try{mask=(Number(localStorage.getItem('robot_dash_cores'))||0)&511}catch{stored=false}
const has=i=>!!(mask&1<<i),count=()=>worlds.filter((_,i)=>has(i)).length,refresh=()=>$('count').textContent=count()+'/9';refresh();
function show(title,body,buttons,exit){back=exit;veil.hidden=false;panel.innerHTML='<h2>'+title+'</h2>'+body;for(const [label,action,style] of buttons){const el=document.createElement('button');el.textContent=label;el.className=style||'';el.onclick=action;panel.append(el)}panel.scrollTop=0}
function close(){veil.hidden=true;back=null;document.activeElement?.blur()}
function home(){engine.stop();close();menu.hidden=false;document.body.className='';refresh()}
function launch(i,sector=0){active=i;route=sector;close();menu.hidden=true;document.body.className='play';engine.run(i,sector)}
function missions(){show('Campaign','<p>Beat each boss in 30 seconds</p><div class="grid"></div>',[['Back',home]],home);const grid=panel.querySelector('.grid');worlds.forEach((world,i)=>{const el=document.createElement('button');el.disabled=i>0&&!has(i-1);el.innerHTML=`0${i+1}<br>${world[0]}<small>${has(i)?'Cleared':el.disabled?'Locked':'Play'}</small>`;el.onclick=()=>brief(i);grid.append(el)})}
function brief(i){const [name,boss,core,bonus,pattern,hint]=worlds[i];show('0'+(i+1)+' / '+name,`<b>${boss}</b><p>${hint}</p><p>Hold FIRE to target the boss. Defeat it before time runs out.</p><b>${core} · ${bonus}</b>`,[['Start mission',()=>launch(i),'gold'],['Campaign',missions]],missions)}
function result(win,score,best,timeout){if(win){const fresh=!has(active);mask|=1<<active;try{localStorage.setItem('robot_dash_cores',String(mask))}catch{stored=false}refresh();show(active===8?'Crown shattered':'Mission clear',`<p>${fresh?'Upgrade installed':'Upgrade equipped'}</p><b>${worlds[active][2]}</b><p>${worlds[active][3]}</p>${active===8?'<p>All routes unlocked in Endless!</p>':''}${stored?'':'<p>Save unavailable • session only</p>'}`,[[active===8?'Open world':'Next mission',active===8?routes:()=>brief(active+1),'gold'],['Campaign',missions],['Main menu',home]],home)}else{show(timeout?'Time up':'System down',`<b>Score ${score}</b><p>${active<0?'Best '+best:'Hold fire and dash through incoming shots.'}</p>`,[['Retry',()=>launch(active,route),'gold'],[active<0?'Main menu':'Campaign',active<0?home:missions]],home)}}
function routes(){show('Open world','<p>Choose your starting route</p><div class="grid"></div>',[['Back',home]],home);worlds.forEach(([name],i)=>{const el=document.createElement('button');el.textContent=name;el.onclick=()=>launch(-1,i);panel.querySelector('.grid').append(el)})}
function fork(visit){show('Route junction','<p>Choose the next sector • keep your score and health</p><div class="grid"></div>',[],null);worlds.forEach(([name],i)=>{const el=document.createElement('button');el.textContent=name;el.onclick=()=>{close();visit(i)};panel.querySelector('.grid').append(el)})}
function pause(){if(!engine.playing())return;engine.pause(true);show('Paused','',[['Resume',resume,'gold'],['Controls',()=>help(pause)],['Restart',()=>launch(active,route)],['Main menu',home]],resume)}
function resume(){close();engine.pause(false)}
function help(exit){show('Controls',[['Jump','Space / W / ↑'],['Dash','D / →'],['Cut / Deflect','A / ←'],['Fire','Hold S / ↓'],['Charge blast','Hold Q • release'],['Pause','P / Esc']].map(([a,b])=>`<div class="row">${a}<b>${b}</b></div>`).join('')+'<p>Jump again in midair. Dash through lasers. On touch, use the five buttons along the bottom.</p>',[['Back',exit]],exit)}
$('campaign').onclick=missions;$('endless').onclick=()=>mask===511?routes():launch(-1);$('help').onclick=()=>help(close);
$('upgrades').onclick=()=>show('Upgrades '+count()+'/9',worlds.map(([name,boss,core,bonus],i)=>`<div class="row">${has(i)?'<b>'+core+'</b>':'0'+(i+1)+' '+core}<span>${bonus}</span></div>`).join('')+'<p>Clear missions to keep upgrades in both modes.</p>',[['Back',close]],close);
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}};if(!document.fullscreenEnabled)$('full').hidden=true;
addEventListener('keydown',e=>{if(e.code==='KeyM')return;if(!veil.hidden||!menu.hidden){e.stopImmediatePropagation();if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();if(!e.repeat)back?.()}if(e.code==='Enter'&&document.activeElement===document.body&&!e.repeat){e.preventDefault();(veil.hidden?$('campaign'):panel.querySelector('button:not(:disabled)'))?.click()}}},true);
return {worlds,has,result,fork,bind:x=>engine=x,pause,resume,isOpen:()=>!veil.hidden,toggle:()=>veil.hidden?pause():back?.()}
})();