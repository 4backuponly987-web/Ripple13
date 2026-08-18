
(()=>{'use strict';
const META_THEMES={
 classic:{n:'Classic',i:['●','●','●','●'],cost:0,score:0,tier:'STARTER'},
 fruit:{n:'Fruit Bowl',i:['🍓','🍊','🫐','🍏'],cost:400,score:3000,tier:'COMMON'},
 ocean:{n:'Ocean',i:['🐠','🐟','🐡','🦀'],cost:700,score:6000,tier:'COMMON'},
 traffic:{n:'Traffic',i:['🚗','🚕','🚙','🏎️'],cost:1000,score:10000,tier:'UNCOMMON'},
 gems:{n:'Gems',i:['💎','🔷','🔶','🟣'],cost:1400,score:15000,tier:'UNCOMMON'},
 space:{n:'Space',i:['🪐','🌎','🌕','☄️'],cost:1900,score:22000,tier:'RARE'},
 neon:{n:'Neon',i:['✦','✚','◆','⬢'],cost:2400,score:30000,tier:'RARE'},
 retro:{n:'Retro',i:['■','▲','●','◆'],cost:3000,score:40000,tier:'EPIC'},
 candy:{n:'Candy Rush',i:['🍬','🍭','🍫','🧁'],cost:3500,score:0,tier:'EPIC'},
 jungle:{n:'Jungle',i:['🐸','🦜','🐒','🦎'],cost:4200,score:50000,tier:'EPIC'},
 storm:{n:'Storm',i:['⚡','🌧️','❄️','🌪️'],cost:5000,score:0,tier:'EPIC'},
 lava:{n:'Lava Core',i:['🔥','🌋','☀️','💥'],cost:6000,score:65000,tier:'LEGENDARY'},
 cyber:{n:'Cyber Grid',i:['◈','⬡','✦','▣'],cost:7000,score:0,tier:'LEGENDARY'},
 galaxy:{n:'Galaxy',i:['🌌','⭐','🌠','🛸'],cost:8500,score:75000,tier:'LEGENDARY'},
 royal:{n:'Royal',i:['👑','♛','💠','⚜️'],cost:10000,score:0,tier:'MYTHIC'},
 void:{n:'The Void',i:['⚫','◉','✹','✦'],cost:12500,score:100000,tier:'MYTHIC'}
};
const META_CH=[
 {id:'burst10',n:'First Contact',d:'Burst 10 groups.',goal:10,reward:100,key:'groups'},
 {id:'burst25',n:'Bubble Trouble',d:'Burst 25 groups.',goal:25,reward:180,key:'groups'},
 {id:'burst50',n:'Pop Machine',d:'Burst 50 groups.',goal:50,reward:300,key:'groups'},
 {id:'burst100',n:'Chain Reactor',d:'Burst 100 groups.',goal:100,reward:500,key:'groups'},
 {id:'burst250',n:'Demolition Expert',d:'Burst 250 groups.',goal:250,reward:900,key:'groups'},
 {id:'score5',n:'Warm Up',d:'Reach 5,000 best score.',goal:5000,reward:150,key:'score'},
 {id:'score10',n:'Getting Serious',d:'Reach 10,000 best score.',goal:10000,reward:250,key:'score'},
 {id:'score25',n:'Deep Ripple',d:'Reach 25,000 best score.',goal:25000,reward:450,key:'score'},
 {id:'score50',n:'Pressure Master',d:'Reach 50,000 best score.',goal:50000,reward:800,key:'score'},
 {id:'score75',n:'Elite',d:'Reach 75,000 best score.',goal:75000,reward:1200,key:'score'},
 {id:'score100',n:'Untouchable',d:'Reach 100,000 best score.',goal:100000,reward:2000,key:'score'},
 {id:'chain2',n:'Double Trouble',d:'Reach a ×2 chain.',goal:2,reward:120,key:'chain'},
 {id:'chain3',n:'Domino Effect',d:'Reach a ×3 chain.',goal:3,reward:250,key:'chain'},
 {id:'chain4',n:'Shockwave',d:'Reach a ×4 chain.',goal:4,reward:450,key:'chain'},
 {id:'chain5',n:'Cataclysm',d:'Reach a ×5 chain.',goal:5,reward:800,key:'chain'},
 {id:'turn50',n:'Survivor',d:'Survive 50 turns.',goal:50,reward:250,key:'turns'},
 {id:'turn75',n:'Pressure Cooker',d:'Survive 75 turns.',goal:75,reward:450,key:'turns'},
 {id:'turn100',n:'Endurance',d:'Survive 100 turns.',goal:100,reward:750,key:'turns'}
];
let meta=(()=>{try{return Object.assign({coins:0,theme:'classic',owned:['classic'],groups:0,bestChain:0,claimed:[],lastBest:0,bestTurns:0},JSON.parse(localStorage.getItem('rippleMeta')||'{}'))}catch(_){return{coins:0,theme:'classic',owned:['classic'],groups:0,bestChain:0,claimed:[],lastBest:0,bestTurns:0}}})();
function metaSave(){localStorage.setItem('rippleMeta',JSON.stringify(meta));metaHUD()}
function metaBest(){return Math.max(Number(localStorage.getItem('rippleBest')||0),meta.lastBest||0)}
function metaHUD(){const b=document.getElementById('metaBest'),c=document.getElementById('metaCoins');if(b)b.textContent=metaBest().toLocaleString();if(c)c.textContent=meta.coins.toLocaleString();metaPreview()}
function metaPreview(){const e=document.getElementById('metaPreview');if(!e)return;const t=META_THEMES[meta.theme];e.innerHTML=t.i.map((x,k)=>`<i style="background:${['#56b5ff','#8a6cff','#ff6b83','#35d0b2'][k]}">${meta.theme==='classic'?'':x}</i>`).join('')}
function metaToast(s){const e=document.getElementById('metaToast');e.textContent=s;e.classList.remove('hidden');clearTimeout(metaToast.t);metaToast.t=setTimeout(()=>e.classList.add('hidden'),1600)}
function metaThemes(){
 const h=document.getElementById('metaHeading'),c=document.getElementById('metaContent');
 h.textContent='THEME SHOP';c.innerHTML='';
 Object.entries(META_THEMES).forEach(([k,t])=>{
   const owned=meta.owned.includes(k),eligible=t.score===0||metaBest()>=t.score,can=eligible&&meta.coins>=t.cost;
   const d=document.createElement('div');
   d.className='theme-row'+(meta.theme===k?' selected':'')+(t.tier==='LEGENDARY'?' legendary':t.tier==='MYTHIC'?' mythic':'');
   d.innerHTML=`<div class="theme-tier">${t.tier}</div><div class="theme-icons">${t.i.join(' ')}</div><b>${t.n}</b>
   <small>${owned?'Owned':eligible?`${t.cost.toLocaleString()} coins`:`Reach ${t.score.toLocaleString()} best score`}</small>
   <button class="theme-buy" ${(!owned&&!can)?'disabled':''}>${owned?(meta.theme===k?'SELECTED':'USE'):(can?'UNLOCK':'LOCKED')}</button>`;
   d.querySelector('button').onclick=()=>{if(owned)meta.theme=k;else if(can){meta.coins-=t.cost;meta.owned.push(k);meta.theme=k;metaToast(t.n+' unlocked!')}metaSave();metaThemes()};
   c.appendChild(d);
 });
 document.getElementById('metaModal').classList.remove('hidden');
}
function metaChallengeValue(q){
 if(q.key==='groups')return meta.groups||0;
 if(q.key==='score')return metaBest();
 if(q.key==='chain')return meta.bestChain||0;
 if(q.key==='turns')return meta.bestTurns||0;
 return 0;
}
let metaChallengePage=0;
function metaChallenges(){
 const h=document.getElementById('metaHeading'),c=document.getElementById('metaContent');
 h.textContent='CHALLENGES';c.innerHTML='';
 const perPage=6,pages=Math.ceil(META_CH.length/perPage);
 metaChallengePage=Math.max(0,Math.min(pages-1,metaChallengePage));
 const nav=document.createElement('div');nav.className='challenge-page-nav';
 for(let i=0;i<pages;i++){const btn=document.createElement('button');btn.textContent=i+1;if(i===metaChallengePage)btn.classList.add('active');btn.onclick=()=>{metaChallengePage=i;metaChallenges()};nav.appendChild(btn)}
 c.appendChild(nav);
 META_CH.slice(metaChallengePage*perPage,metaChallengePage*perPage+perPage).forEach(q=>{
   const val=metaChallengeValue(q),done=meta.claimed.includes(q.id),d=document.createElement('div');
   d.className='challenge-row';
   d.innerHTML=`<b>${done?'✓ ':''}${q.n}</b><small>${q.d} • +${q.reward} coins</small>
   <div class="progress"><div style="width:${Math.min(100,val/q.goal*100)}%"></div></div>
   <small>${Math.min(val,q.goal).toLocaleString()} / ${q.goal.toLocaleString()}</small>`;
   c.appendChild(d);
 });
 document.getElementById('metaModal').classList.remove('hidden');
}
function metaCheck(){
 META_CH.forEach(q=>{const val=metaChallengeValue(q);if(val>=q.goal&&!meta.claimed.includes(q.id)){meta.claimed.push(q.id);meta.coins+=q.reward;metaToast(q.n+' +'+q.reward+' coins')}});
 metaSave();
}
window.addEventListener('DOMContentLoaded',()=>{metaHUD();const hb=document.getElementById('gameHomeBtn');if(hb)hb.onclick=()=>document.getElementById('metaHome').classList.remove('hidden');document.getElementById('metaPlay').onclick=()=>document.getElementById('metaHome').classList.add('hidden');document.getElementById('metaThemes').onclick=metaThemes;document.getElementById('metaChallenges').onclick=metaChallenges;document.getElementById('metaClose').onclick=()=>document.getElementById('metaModal').classList.add('hidden')});


const W=8,H=10,$=id=>document.getElementById(id);
const COL=['#56b5ff','#8a6cff','#ff6b83','#35d0b2'];
let board=[],score=0,best=Number(localStorage.getItem('rippleBest')||0),turn=0,ended=false,busy=false,chainCount=0;

function emptyBoard(){return Array.from({length:H},()=>Array(W).fill(null))}
function inb(x,y){return x>=0&&x<W&&y>=0&&y<H}
function countFilled(){return board.flat().filter(v=>v!==null).length}
function occupancy(){return countFilled()/(W*H)}

function reset(){
  board=emptyBoard();score=0;turn=0;ended=false;busy=false;chainCount=0;
  seed(16);$('over').classList.add('hidden');$('message').textContent='Tap a cell. Ripples affect up to 3 blocks away.';render();
}

function seed(n){
  for(let i=0;i<n;i++){
    let tries=120;
    while(tries--){
      const x=Math.floor(Math.random()*W),y=Math.floor(Math.random()*H);
      if(board[y][x]===null){board[y][x]=Math.floor(Math.random()*COL.length);break}
    }
  }
}

function addIncomingDots(){
  const occ=occupancy();
  let n=1;
  // Pressure increases with BOTH run length and board occupancy.
  if(turn>=10 || occ>.48)n=2;
  if(turn>=22 || occ>.68)n=3;
  if(turn>=36 || occ>.82)n=4;

  for(let i=0;i<n;i++){
    let tries=160;
    while(tries--){
      const x=Math.floor(Math.random()*W),y=Math.floor(Math.random()*H);
      if(board[y][x]===null){board[y][x]=Math.floor(Math.random()*COL.length);break}
    }
  }
}

function makeRippleVisual(cx,cy){
  const wrap=$('boardWrap'),b=$('board'),r=b.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
  const cellW=r.width/W,cellH=r.height/H;
  const ring=document.createElement('div');
  ring.className='ripple-ring';
  ring.style.left=(r.left-wr.left+(cx+.5)*cellW)+'px';
  ring.style.top=(r.top-wr.top+(cy+.5)*cellH)+'px';
  wrap.appendChild(ring);
  setTimeout(()=>ring.remove(),420);
}


function makeGroupRippleVisual(cx,cy,radius,color){
  const wrap=$('boardWrap'),b=$('board'),r=b.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
  const cell=Math.min(r.width/W,r.height/H);
  const ring=document.createElement('div');
  ring.className='group-ripple-ring';
  ring.style.left=(r.left-wr.left+cx*(r.width/W))+'px';
  ring.style.top=(r.top-wr.top+cy*(r.height/H))+'px';
  ring.style.setProperty('--group-diameter',(cell*(radius*2+1))+'px');
  ring.style.setProperty('--group-color',color);
  wrap.appendChild(ring);
  setTimeout(()=>ring.remove(),520);
}

function computeBurstRippleMoves(cx,cy,radius){
  const snapshot=board.map(row=>row.slice()),moves=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(snapshot[y][x]===null)continue;

    // Centre is fractional, so use grid-distance from group centre.
    const dx=(x+.5)-cx,dy=(y+.5)-cy;
    const dist=Math.abs(dx)+Math.abs(dy);
    if(dist<.5 || dist>radius+.5)continue;

    let sx=0,sy=0;
    if(Math.abs(dx)>=Math.abs(dy))sx=Math.sign(dx);
    else sy=Math.sign(dy);

    const nx=x+sx,ny=y+sy;
    if(inb(nx,ny)&&snapshot[ny][nx]===null){
      moves.push({x,y,nx,ny,v:snapshot[y][x],dist});
    }
  }
  moves.sort((a,b)=>b.dist-a.dist);
  return moves;
}

function computeRippleMoves(cx,cy){
  const snapshot=board.map(r=>r.slice()),moves=[];

  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(snapshot[y][x]===null)continue;
    const dx=x-cx,dy=y-cy;
    const manhattan=Math.abs(dx)+Math.abs(dy);

    // V2 rule: max ripple radius = 3 blocks.
    if(manhattan<1 || manhattan>3)continue;

    let sx=0,sy=0;
    if(Math.abs(dx)>=Math.abs(dy))sx=Math.sign(dx);
    else sy=Math.sign(dy);

    const nx=x+sx,ny=y+sy;
    if(inb(nx,ny) && snapshot[ny][nx]===null){
      moves.push({x,y,nx,ny,v:snapshot[y][x],dist:manhattan});
    }
  }

  // Furthest pieces move first so outward movement feels physical.
  moves.sort((a,b)=>b.dist-a.dist);
  return moves;
}

function applyRippleMoves(moves){
  const usedFrom=new Set(),usedTo=new Set();
  for(const m of moves){
    const a=m.x+','+m.y,b=m.nx+','+m.ny;
    if(usedFrom.has(a)||usedTo.has(b))continue;
    if(board[m.y][m.x]===null || board[m.ny][m.nx]!==null)continue;

    board[m.ny][m.nx]=board[m.y][m.x];
    board[m.y][m.x]=null;
    usedFrom.add(a);usedTo.add(b);
  }
}

function findGroups(){
  const seen=new Set(),groups=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(board[y][x]===null || seen.has(x+','+y))continue;

    const v=board[y][x],q=[[x,y]],g=[];
    seen.add(x+','+y);

    while(q.length){
      const [cx,cy]=q.shift();
      g.push([cx,cy]);

      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nx=cx+dx,ny=cy+dy,k=nx+','+ny;
        if(inb(nx,ny) && board[ny][nx]===v && !seen.has(k)){
          seen.add(k);q.push([nx,ny]);
        }
      }
    }

    // V2: requires FOUR matching connected dots.
    if(g.length>=4)groups.push({cells:g,color:v});
  }
  return groups;
}

function centerOf(group){
  let sx=0,sy=0;
  group.cells.forEach(([x,y])=>{sx+=x+.5;sy+=y+.5});
  return {x:sx/group.cells.length,y:sy/group.cells.length};
}

function animateMerge(group){
  return new Promise(resolve=>{
    const wrap=$('boardWrap'),b=$('board'),r=b.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
    const cw=r.width/W,ch=r.height/H;
    const c=centerOf(group);
    const centerX=r.left-wr.left+c.x*cw, centerY=r.top-wr.top+c.y*ch;

    const ghosts=[];
    group.cells.forEach(([x,y])=>{
      const g=document.createElement('div');
      g.className='merge-ghost';
      g.style.width=(cw*.58)+'px';
      g.style.height=(ch*.58)+'px';
      g.style.background=COL[group.color];
      g.style.left=(r.left-wr.left+(x+.5)*cw-cw*.29)+'px';
      g.style.top=(r.top-wr.top+(y+.5)*ch-ch*.29)+'px';
      wrap.appendChild(g);
      ghosts.push(g);
    });

    requestAnimationFrame(()=>{
      ghosts.forEach(g=>{
        g.style.left=(centerX-cw*.29)+'px';
        g.style.top=(centerY-ch*.29)+'px';
        g.style.transform='scale(.55)';
        g.style.opacity='.65';
      });
    });

    setTimeout(()=>{
      ghosts.forEach(g=>g.remove());

      const core=document.createElement('div');
      core.className='burst-core';
      core.style.width=(cw*.78)+'px';
      core.style.height=(ch*.78)+'px';
      core.style.left=centerX+'px';
      core.style.top=centerY+'px';
      core.style.background=COL[group.color];
      wrap.appendChild(core);

      for(let i=0;i<10;i++){
        const p=document.createElement('div');
        p.className='particle';
        p.style.left=(centerX-4)+'px';
        p.style.top=(centerY-4)+'px';
        p.style.background=COL[group.color];
        const a=Math.PI*2*i/10,dist=45+Math.random()*45;
        p.style.setProperty('--dx',Math.cos(a)*dist+'px');
        p.style.setProperty('--dy',Math.sin(a)*dist+'px');
        wrap.appendChild(p);
        setTimeout(()=>p.remove(),460);
      }

      setTimeout(()=>core.remove(),320);
      resolve();
    },230);
  });
}

async function resolveGroups(){
  chainCount=0;
  let total=0;
  let safety=0;

  while(safety++<12){
    const groups=findGroups();
    if(!groups.length)break;

    chainCount++;meta.bestChain=Math.max(meta.bestChain,chainCount);

    // Resolve sequentially so each burst and secondary ripple is readable.
    for(const group of groups){
      // Group may have been altered by an earlier ripple in the same pass.
      const liveCells=group.cells.filter(([x,y])=>board[y][x]===group.color);
      if(liveCells.length<4)continue;

      const liveGroup={cells:liveCells,color:group.color};
      await animateMerge(liveGroup);

      // Recalculate centre from the live group.
      const c=centerOf(liveGroup);

      liveCells.forEach(([x,y])=>{
        if(board[y][x]===group.color)board[y][x]=null;
      });

      const size=liveCells.length;meta.groups++;

      // 4 dots -> radius 1
      // 5-6 dots -> radius 2
      // 7+ dots -> radius 3
      // Never exceeds the agreed 3-block maximum.
      const burstRadius=size>=7?3:size>=5?2:1;

      // Strong visual confirmation, scaled by group size.
      makeGroupRippleVisual(c.x,c.y,burstRadius,COL[group.color]);

      // The burst itself affects nearby dots and can create another group.
      const burstMoves=computeBurstRippleMoves(c.x,c.y,burstRadius);
      applyRippleMoves(burstMoves);

      const sizeBonus=1+(size-4)*.35;
      const chainBonus=1+(chainCount-1)*.55;
      total += Math.round(size*120*sizeBonus*chainBonus);

      render();

      if(navigator.vibrate){
        navigator.vibrate(size>=7?[14,30,20]:size>=5?[10,22,14]:8);
      }

      // Let the secondary ripple be visible before checking cascades.
      await new Promise(r=>setTimeout(r,240));
    }
  }

  if(total>0){
    score+=total;
    if(score>best){best=score;localStorage.setItem('rippleBest',String(best))}
    $('message').innerHTML=(chainCount>1?`<span class="combo-pop">CHAIN ×${chainCount}</span> `:'Burst! ')+'+'+total;
  }

  meta.lastBest=Math.max(meta.lastBest,score);metaCheck();return total;
}

async function tap(x,y){
  if(ended||busy)return;
  busy=true;
  turn++;meta.bestTurns=Math.max(meta.bestTurns||0,turn);

  makeRippleVisual(x,y);

  const moves=computeRippleMoves(x,y);
  applyRippleMoves(moves);
  render();

  await new Promise(r=>setTimeout(r,120));
  await resolveGroups();

  addIncomingDots();
  render();

  await new Promise(r=>setTimeout(r,80));
  await resolveGroups();
  render();

  const occ=occupancy();
  if(occ>=.975){
    ended=true;meta.lastBest=Math.max(meta.lastBest,score);meta.bestTurns=Math.max(meta.bestTurns||0,turn);metaCheck();
    $('final').textContent='Score '+score+' • Best '+best+' • '+turn+' turns';
    $('over').classList.remove('hidden');
  }

  busy=false;
}

function updatePressure(){
  const occ=occupancy(),pct=Math.round(occ*100);
  $('pressureFill').style.width=pct+'%';

  const b=$('board');
  b.classList.remove('pressure-high','pressure-critical');

  if(occ>=.90){
    $('pressureText').textContent='CRITICAL';
    $('pressureText').style.color='#ff5f76';
    b.classList.add('pressure-critical');
  }else if(occ>=.78){
    $('pressureText').textContent='HIGH';
    $('pressureText').style.color='#ffb84d';
    b.classList.add('pressure-high');
  }else if(occ>=.55){
    $('pressureText').textContent='RISING';
    $('pressureText').style.color='#ffd166';
  }else{
    $('pressureText').textContent='LOW';
    $('pressureText').style.color='#35d0b2';
  }
}

function render(){
  const b=$('board');
  b.innerHTML='';

  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const c=document.createElement('div');
    c.className='cell';

    const v=board[y][x];
    if(v!==null){
      const o=document.createElement('div');
      o.className='orb';
      o.style.background=COL[v];
      if(meta.theme!=='classic'){o.textContent=META_THEMES[meta.theme].i[v%META_THEMES[meta.theme].i.length];o.style.display='grid';o.style.placeItems='center';o.style.fontSize='clamp(15px,5vw,29px)'}
      c.appendChild(o);
    }

    c.addEventListener('click',()=>tap(x,y));
    b.appendChild(c);
  }

  $('score').textContent=score.toLocaleString();
  $('best').textContent=best.toLocaleString();
  $('turn').textContent=turn;
  updatePressure();
}

$('restart').onclick=reset;
$('again').onclick=reset;
reset();

async function setupOffline(){
  const state=$('offlineState');
  if(!('serviceWorker' in navigator)){
    state.textContent='Unavailable';
    return;
  }

  try{
    state.textContent='Preparing…';

    const reg=await navigator.serviceWorker.register('./sw.js?v=4',{
      scope:'./',
      updateViaCache:'none'
    });

    await navigator.serviceWorker.ready;
    try{await reg.update()}catch(_){}
    if(reg.waiting)reg.waiting.postMessage('SKIP_WAITING');

    // Prime all shell assets while online.
    const shell=[
      './index.html','./app.js','./style.css',
      './manifest.webmanifest','./icon-192.png','./icon-512.png'
    ];
    for(const path of shell){
      try{await fetch(path+'?prime=4',{cache:'reload'})}catch(_){}
    }

    await new Promise(r=>setTimeout(r,900));

    let cached=true;
    for(const path of shell){
      const hit=await caches.match(new URL(path,location.href).href,{ignoreSearch:true});
      if(!hit){cached=false;break}
    }

    if(cached){
      state.textContent='Ready ✓';
      state.style.color='#35d0b2';
      return;
    }

    state.textContent='Open online once';
  }catch(e){
    console.error('Ripple offline setup failed',e);
    state.textContent='Not ready';
  }
}

window.addEventListener('load',setupOffline);
})();
