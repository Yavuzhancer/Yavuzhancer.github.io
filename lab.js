function pathLab(){
 if($('#lab')){const w=$('#lab');w.hidden=false;front(w);return}
 const {width:cols,height:rows,start,end,solve,maze}=PathLab
 const titles=['Breadth-first search','A* search']
 const w=panel('lab','Path Lab  /  Algorithms','lab','')
 const area=w.querySelector('.content')
 area.innerHTML=`
 <div class="labTools">
 <button class="raised runLab">▶ Run both</button>
 <button class="raised newMaze">New maze</button>
 <button class="raised clearGrid">Clear</button>
 <select aria-label="Playback speed"><option value="28">Slow</option><option selected value="90">Normal</option><option value="260">Fast</option><option value="100000">Instant</option></select>
 </div>
 <p class="labTip">Drag to draw or erase walls on either board. Find the shortest route from <b>S</b> to <b>G</b>.</p>
 <div class="boards">${titles.map((name,i)=>`<section><h3>${name}</h3>
 <canvas width="600" height="360" tabindex="0" aria-label="${name} grid. Arrow keys move the cursor, space toggles walls."></canvas>
 <div class="metrics"></div></section>`).join('')}</div>
 <div class="key"><span>Wall</span><span>Explored</span><span>Route</span></div>
 <p class="result" role="status"></p>
 <details><summary>How the algorithms work</summary><p>Each move costs one step. No diagonals. Breadth-first search uses a queue to visit cells in expanding rings. A* uses a binary heap to prioritize steps taken plus the horizontal and vertical distance left to the goal. This estimate never overstates the remaining cost, so both searches find a shortest path if one exists.</p><p>One animation step represents one cell taken from the frontier for exploration. The counts measure explored cells, not execution time. A* can spend more time managing its queue.</p></details>`
 const get=s=>area.querySelector(s),boards=[...area.querySelectorAll('canvas')],run=get('.runLab'),result=get('.result')
 let walls=new Set(),runs=[],step=0,frameId,playing=false,done=false,last=0,focus=cols*7+12
 for(const x of [6,12,18])for(let y=0;y<rows;y++){
  if(Math.abs(y-(x===12?3:10))>1)walls.add(y*cols+x)
 }
 function render(){
  boards.forEach((canvas,i)=>{
   const ctx=canvas.getContext('2d'),run=runs[i]
   const count=run?Math.min(Math.floor(step),run.order.length):0
   const complete=run&&count===run.order.length
   const visited=new Set(run?.order.slice(0,count)),path=new Set(complete?run.path:[])
   ctx.fillStyle='#283047';ctx.fillRect(0,0,600,360)
   for(let id=0;id<rows*cols;id++){
    const x=(id%cols)*24,y=Math.floor(id/cols)*24
    ctx.fillStyle=walls.has(id)?'#68738c':path.has(id)?'#ffcd68':visited.has(id)?'#398f91':'#141a30'
    if(id===start||id===end)ctx.fillStyle=id===start?'#9df4ca':'#ff9679'
    ctx.fillRect(x+1,y+1,22,22)
    if(id===start||id===end){
     ctx.fillStyle='#13152a';ctx.font='bold 19px monospace';ctx.fillText(id===start?'S':'G',x+6,y+19)
    }
    if(id===focus&&canvas.matches(':focus-visible')){
     ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.strokeRect(x+2,y+2,20,20)
    }
   }
   canvas.nextElementSibling.textContent=count+' explored  ·  '+(complete?(path.size?path.size-1+' steps':'No path'):'— steps')
  })
 }
 function stop(){playing=false;cancelAnimationFrame(frameId)}
 function resetGrid(){
  stop();step=0;runs=[];done=false;run.textContent='▶ Run both'
  result.textContent='Same grid, same goal. Which search will explore fewer cells?';render()
 }
 function tick(t){
  if(w.hidden||document.hidden){pause();return}
  step+=Math.min(100,t-last)*Number(get('select').value)/1000;last=t;render()
  if(runs.every(r=>step>=r.order.length)){
   done=true;stop();run.textContent='↻ Replay'
   const [b,a]=runs,d=b.order.length-a.order.length
   result.textContent=!a.path.length?'No route. Erase a wall to reconnect the two sides.':
    'Shortest route: '+(a.path.length-1)+' steps. '+(d===0?'Both explored the same number of cells.':(d>0?'A*':'Breadth-first search')+' explored '+Math.abs(d)+' fewer cells.')
   tone(700)
  }else frameId=requestAnimationFrame(tick)
 }
 function pause(){stop();run.textContent='▶ Resume';result.textContent='Paused. Resume or edit either board.'}
 run.onclick=()=>{
  if(playing)return pause()
  if(done||!runs.length){step=0;done=false;runs=[solve(walls),solve(walls,true)]}
  playing=true;last=performance.now();run.textContent='Ⅱ Pause';result.textContent='Searching…'
  frameId=requestAnimationFrame(tick)
 }
 get('.newMaze').onclick=()=>{walls=maze();resetGrid()}
 get('.clearGrid').onclick=()=>{walls.clear();resetGrid()}
 function edit(id,on){
  if(id===start||id===end)return
  if(on)walls.add(id);else walls.delete(id)
 }
 for(const canvas of boards){
  let drawing=false,on,prev
  function cell(e){
   const r=canvas.getBoundingClientRect()
   return Math.min(cols-1,Math.max(0,Math.floor((e.clientX-r.left)*cols/r.width)))+
    cols*Math.min(rows-1,Math.max(0,Math.floor((e.clientY-r.top)*rows/r.height)))
  }
  canvas.onpointerdown=e=>{
   canvas.setPointerCapture(e.pointerId);drawing=true;prev=cell(e);on=!walls.has(prev)
   edit(prev,on);resetGrid()
  }
  canvas.onpointermove=e=>{
   if(!drawing)return
   const n=cell(e),dx=n%cols-prev%cols,dy=Math.floor(n/cols)-Math.floor(prev/cols),length=Math.max(Math.abs(dx),Math.abs(dy))
   for(let k=1;k<=length;k++)edit(prev+Math.round(k*dx/length)+cols*Math.round(k*dy/length),on)
   prev=n;render()
  }
  canvas.onlostpointercapture=()=>drawing=false
  canvas.onfocus=canvas.onblur=render
  canvas.onkeydown=e=>{
   if(e.key===' '){e.preventDefault();edit(focus,!walls.has(focus));resetGrid();return}
   if(!e.key.startsWith('Arrow'))return
   e.preventDefault();e.stopPropagation()
   if(e.key==='ArrowRight'&&focus%cols<cols-1)focus++
   if(e.key==='ArrowLeft'&&focus%cols)focus--
   if(e.key==='ArrowDown'&&focus<cols*(rows-1))focus+=cols
   if(e.key==='ArrowUp'&&focus>=cols)focus-=cols
   render()
  }
 }
 w.cleanup=stop;resetGrid()
}
