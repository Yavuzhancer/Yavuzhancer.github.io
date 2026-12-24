// One entry per disk. The first three also feature in the desktop window.
const disks=[
 ['backgammon','Backgammon Coach','Web','board','Move analysis · Coaching',places[0][4],places[0][5]],
 ['humanise','HUMANISE','Hardware','claw','Raspberry Pi · Gamepad · VR',places[1][4]],
 ['keu','Keu','Web','pool','React · TypeScript · Supabase',places[2][4],places[2][5]],
 ['lab','Path Lab','Algorithms','lab','JavaScript · Graph search · Binary heap','Draw a maze, then compare breadth-first search and A* on the same board. Step counts show the length of the route, while exploration counts show how much of the grid each algorithm searched.','<button class="raised" data-action="lab">▶ Launch Path Lab</button> <a href="https://github.com/Yavuzhancer/Yavuzhancer.github.io/blob/yavuzos/pathfinding.js" target="_blank" rel="noopener">Source ↗</a>'],
 ['forex','Trading agents','ML','chart','Python · Reinforcement learning','My TU Delft thesis explored what a trading agent could carry over from one currency pair to another. I compared training on GBP/USD from scratch with adapting an agent trained on EUR/USD.'],
 ['gallery','Fahriye Göncü','Web','art','JavaScript · WebP · Node.js','A bilingual art portfolio with a build script that converts original artwork into three image sizes and updates the gallery catalog. The site itself runs as static HTML, CSS and JavaScript.','<a href="'+repo+'/fahriye-goncu" target="_blank" rel="noopener">View repository ↗</a>'],
 ['planner','Task planner','Apps','check','JavaFX · Spring · WebSockets','I built a full-stack planning app with JavaFX and Spring. The project involved keeping clients up to date using long polling and WebSockets.'],
 ['ray','Ray tracing','Graphics','orb','C++ · Computer graphics','I implemented and debugged a C++ ray tracer, exploring how rays cast from the camera produce an image.'],
 ['classifier','Grocery classifier','ML','fruit','Neural networks · Classification','I trained and tuned a neural network that assigns supermarket products to seven categories.'],
 ['recommend','Recommender','ML','star','Collaborative filtering · Data pipelines','I built a recommendation pipeline that looks for patterns in large datasets and uses collaborative filtering to suggest items.']
]
const glyphs={
 chart:'M2 2v12h13v-2H4V2zM5 8h2v3H5zM8 5h2v6H8zM11 3h2v8h-2z',
 art:'M1 2h14v12H1zM3 4v7l4-4 3 3 3-2V4zM10 5h2v2h-2z',
 check:'M2 7h3v2h2V7h2V5h2V3h3v3h-2v2h-2v2H8v3H5v-2H3z',
 orb:'M5 1h6v1h2v2h2v8h-2v2h-2v1H5v-1H3v-2H1V4h2V2h2zM5 4v3h3V4z',
 fruit:'M7 4h2V2h4v2H9v2h4v1h2v5h-2v2H3v-2H1V7h2V6h4z',
 star:'M7 1h2v3h2v2h4v2h-2v2h-2v2h2v3h-3v-2H6v2H3v-3h2v-2H3V8H1V6h4V4h2z'
}
function diskIcon(key,i){
 const art=glyphs[key]?'<svg viewBox="0 0 16 16"><path fill-rule="evenodd" d="'+glyphs[key]+'"/></svg>':img(key)
 return '<span class="disk" style="--h:'+([14,42,158,253,332,200,23,126,217][i%9])+'"><i></i><b>'+art+'</b></span>'
}
function library(selected=null){
 let w=panel('library','Projects • A:/','folder','')
 const area=w.querySelector('.content')
 let filter='All',query='',index=selected,mode='grid'
 area.innerHTML='<div class="tools"><button class="raised" id="up">← All</button><input id="find" type="search" aria-label="Search projects" placeholder="Search projects or tools…"><button class="raised" id="view">List</button></div><div id="filters"></div><div id="files"></div><div id="count"></div>'
 const find=$('#find'),files=$('#files'),view=$('#view')
 function draw(){
  $('#filters').innerHTML=['All',...new Set(disks.map(d=>d[2]))].map(f=>'<button aria-pressed="'+(filter===f)+'">'+f+'</button>').join('')
  const ids=disks.map((_,i)=>i).filter(i=>(filter==='All'||disks[i][2]===filter)&&disks[i].slice(0,6).join(' ').toLowerCase().includes(query))
  files.className=mode
  if(index!==null){
   const [key,name,type,icon,stack,copy,extra]=disks[index]
   files.className='readme'
   files.innerHTML='<div>'+diskIcon(icon,index)+'<small>'+type+' / '+key+'.txt</small><h2>'+name+'</h2><strong>'+stack+'</strong><p>'+copy+'</p>'+(extra||'')+'</div><button id="returnFiles" class="raised">← Back to results</button>'
   $('#returnFiles').onclick=()=>{index=null;draw()}
  }else{
   files.innerHTML=ids.map(i=>'<button class="file" data-index="'+i+'">'+diskIcon(disks[i][3],i)+'<span>'+disks[i][1]+'</span><small>'+disks[i][2]+'</small></button>').join('')||'<p>No disks found. Try a different search.</p>'
  }
  files.scrollTop=0
  $('#count').textContent=index===null?ids.length+' of '+disks.length+' projects':'A:/projects/'+disks[index][0]+'.txt'
 }
 files.onclick=e=>{let b=e.target.closest('.file');if(b){index=Number(b.dataset.index);draw()}}
 find.oninput=()=>{query=find.value.toLowerCase().trim();index=null;draw()}
 $('#filters').onclick=e=>{if(e.target.tagName==='BUTTON'){filter=e.target.textContent;index=null;draw()}}
 $('#up').onclick=()=>{filter='All';query=find.value='';index=null;draw()}
 view.onclick=()=>{index=null;mode=mode==='grid'?'list':'grid';view.textContent=mode==='list'?'Grid':'List';draw()}
 draw()
}
