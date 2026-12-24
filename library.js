// One entry per disk. The first three also feature in the desktop window.
// Explicit selection shared with the terminal. No repository discovery at runtime.
const disks=[
 ['backgammon','Backgammon Coach','Web','board','Pipcount · GNU Backgammon · Match analysis',places[0][4],places[0][5]],
 ['humanise','HUMANISE','Hardware','claw','Raspberry Pi · Gamepad · VR',places[1][4]],
 ['keu','Keu','Web','pool','React · TypeScript · Supabase',places[2][4],places[2][5]],
 ['lab','Path Lab','Algorithms','lab','JavaScript · Graph search · Binary heap','Draw a maze, then compare breadth-first search and A* on the same board. Step counts show the length of the route, while exploration counts show how much of the grid each algorithm searched.','<button class="raised" data-action="lab">▶ Launch Path Lab</button> <a href="https://github.com/Yavuzhancer/Yavuzhancer.github.io/blob/yavuzos/pathfinding.js" target="_blank" rel="noopener">Source ↗</a>'],
 ['forex','Forex transfer learning','ML','chart','Python · Deep Q-learning · TU Delft','My TU Delft thesis explored what a trading agent could carry over from one currency pair to another. I compared training a new agent on GBP/USD with reusing one trained on EUR/USD. I tested direct transfer, partial fine-tuning and full retraining.'],
 ['planner','Task planner','Apps','check','JavaFX · Spring · WebSockets','I built a full-stack planning app with JavaFX and Spring. The project involved keeping clients up to date using long polling and WebSockets.'],
]
const glyphs={
 chart:'M2 2v12h13v-2H4V2zM5 8h2v3H5zM8 5h2v6H8zM11 3h2v8h-2z',
 check:'M2 7h3v2h2V7h2V5h2V3h3v3h-2v2h-2v2H8v3H5v-2H3z',
}
function diskIcon(key,i){
 const art=glyphs[key]?'<svg viewBox="0 0 16 16"><path fill-rule="evenodd" d="'+glyphs[key]+'"/></svg>':img(key)
 return '<span class="disk" style="--h:'+([14,42,158,253,332,200,23,126,217][i%9])+'"><i></i><b>'+art+'</b></span>'
}
function library(selected=null){
 const previous=$('#library')
 let w=panel('library','Projects • A:/','folder','')
 if(previous){w.openDisk(selected);return}
 const area=w.querySelector('.content')
 let filter='All',query='',index=selected,mode='grid'
 area.innerHTML='<div class="tools"><button class="raised" id="up">← All</button><input id="find" type="search" aria-label="Search projects" placeholder="Search projects or tools…"><button class="raised" id="view">List</button></div><div id="filters"></div><div id="files"></div><div id="count"></div>'
 const find=$('#find'),files=$('#files'),view=$('#view')
 w.openDisk=i=>{
  if(i!==null){filter='All';query=find.value=''}
  index=i;draw()
 }
 function draw(){
  $('#filters').innerHTML=['All',...new Set(disks.map(d=>d[2]))].map(f=>'<button aria-pressed="'+(filter===f)+'">'+f+'</button>').join('')
  const ids=disks.map((_,i)=>i).filter(i=>(filter==='All'||disks[i][2]===filter)&&disks[i].filter((_,j)=>j!==3&&j<6).join(' ').toLowerCase().includes(query))
  files.className=mode
  if(index!==null){
   const [key,name,type,icon,stack,copy,extra]=disks[index]
   files.className='readme'
   files.innerHTML='<div>'+diskIcon(icon,index)+'<small>'+type.toUpperCase()+' &nbsp; / &nbsp; '+String(index+1).padStart(2,'0')+'</small><h2>'+name+'</h2><strong>'+stack+'</strong><p>'+copy+'</p>'+(extra||'')+'</div><button id="returnFiles" class="raised">← Back to results</button>'
   $('#returnFiles').onclick=()=>{index=null;draw()}
  }else{
   files.innerHTML=ids.map(i=>'<button class="file" data-index="'+i+'">'+diskIcon(disks[i][3],i)+'<span>'+disks[i][1]+'</span><small>'+disks[i][2]+'</small></button>').join('')||'<p>No matches. Clear the search or choose another category.</p>'
  }
  files.scrollTop=0;$('#up').disabled=index===null&&!query&&filter==='All'
  $('#count').textContent=index===null?ids.length+' of '+disks.length+' selected projects':'A:/projects/'+disks[index][0]+'.txt'
 }
 files.onclick=e=>{let b=e.target.closest('.file');if(b){index=Number(b.dataset.index);draw()}}
 find.oninput=()=>{query=find.value.toLowerCase().trim();index=null;draw()}
 $('#filters').onclick=e=>{if(e.target.tagName==='BUTTON'){filter=e.target.textContent;index=null;draw()}}
 $('#up').onclick=()=>{filter='All';query=find.value='';index=null;draw()}
 view.onclick=()=>{index=null;mode=mode==='grid'?'list':'grid';view.textContent=mode==='list'?'Grid':'List';draw()}
 draw()
}
