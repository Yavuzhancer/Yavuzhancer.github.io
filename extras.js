const bootScreen=$('#boot')
let bootTimers=[],taps=0
function finish(){
 bootTimers.forEach(clearTimeout)
 bootScreen.close();bootScreen.hidden=true;tone(640)
}
function boot(){
 finish();$('#pet')?.remove();taps=0;home();bootScreen.hidden=false;bootScreen.showModal();$('#skip').focus()
 const messages=['Checking memory…','Mounting project disks…','Starting desktop…','Welcome, Yavuz.']
 $('#startup').textContent=messages[0]
 bootTimers=messages.map((msg,i)=>setTimeout(()=>$('#startup').textContent=msg,i*310))
 bootTimers.push(setTimeout(()=>{finish();if(!settings.remember)setup(true)},1350))
}
$('#skip').onclick=finish
bootScreen.oncancel=finish
$('#mascot').onclick=()=>{finish();game()}
const found=new Set()
try{JSON.parse(localStorage.getItem('yavuz-secrets')||'[]').forEach(x=>found.add(x))}catch{}
function unlock(name){
 if(!found.has(name)){
  found.add(name);tone(850)
  try{localStorage.setItem('yavuz-secrets',JSON.stringify([...found]))}catch{}
  if($('#secrets'))removeWin($('#secrets'))
  toast('Secret unlocked • '+name+' ('+found.size+'/3)')
 }
}
function secrets(){
 const w=panel('secrets','Hidden programs','folder','')
 w.querySelector('.content').innerHTML='<h2>Secrets · '+found.size+'/3</h2><p>Find a program to pin it here.</p>'
 for(const [name,hint,fn] of [['Brick Breaker','Tap the portrait three times.',game],['Duck companion','What does a duck say in Terminal?',pet],['Delft walk','Type the name of my city in Terminal.',()=>visit(null)]]){
  const b=document.createElement('button');b.className='raised hint';b.disabled=!found.has(name);b.textContent=b.disabled?'?  '+hint:'▶  '+name;b.onclick=fn
  w.querySelector('.content').append(b)
 }
}
function pet(){
 unlock('Duck companion')
 if($('#pet'))return $('#pet').remove()
 const b=document.createElement('button');b.id='pet';b.title='Send duck home'
 b.innerHTML='<svg viewBox="0 0 22 17" shape-rendering="crispEdges"><path fill="#211935" d="M1 7h3v2h5V3h2V1h8v2h1v4h2v3h-4v4h-2v2H5v-2H3v-2H1z"/><path fill="#ffca44" d="M3 9h2v1h6V4h1V3h5v1h1v6h-2v3h-2v1H6v-1H5v-2H3z"/><path fill="#fff3ac" d="M6 10h6v2H6z"/><path d="M15 5h2v2h-2z"/><path fill="#ff792d" d="M17 8h5v1h-5z"/></svg>'
 b.onclick=()=>b.remove();document.body.append(b)
}
function game(){
 unlock('Brick Breaker')
 if($('#arcade')){front($('#arcade'));$('#arcade').hidden=false;return}
 const w=panel('arcade','Brick Breaker','pc','<canvas width="360" height="270" tabindex="0" aria-label="Brick Breaker"></canvas><div class="score"></div><button class="raised launch">Play</button> Move with ← → or drag')
 const c=w.querySelector('canvas'),g=c.getContext('2d'),launch=w.querySelector('.launch')
 let paddle=148,x=180,y=235,vx=2.1,vy=-3,bricks=[],active=false,loop,last=0,keys=new Set()
 function resetBoard(){
  keys.clear()
  paddle=148;x=180;y=235;vx=2.1;vy=-3
  bricks=Array.from({length:40},(_,i)=>({x:6+i%8*44,y:16+Math.floor(i/8)*16,row:Math.floor(i/8)}))
 }
 function draw(){
  g.fillStyle='#131530';g.fillRect(0,0,360,270)
  for(const b of bricks){
   g.fillStyle=['#fd8787','#ffaf72','#ffe58c','#74e9cf','#9e9aff'][b.row];g.fillRect(b.x,b.y,40,12)
   g.fillStyle='#ffffff55';g.fillRect(b.x,b.y,40,2)
  }
  g.fillStyle='#fef1d4';g.fillRect(paddle,246,64,7);g.fillRect(x-4,y-4,8,8)
  w.querySelector('.score').textContent='Score '+(40-bricks.length)*10+' / 400'
 }
 function stop(label){active=false;launch.textContent=label}
 function tick(t){
  if(!active)return
  if(w.hidden||document.hidden||topWindow()!==w||!$('#menu').hidden||$('#displaySetup')){stop('Resume');return}
  if(t-last>=15){
   last=t;paddle=Math.max(0,Math.min(296,paddle+5*(keys.has('ArrowRight')-keys.has('ArrowLeft'))))
   x+=vx;y+=vy
   if(x<4||x>356){vx=-vx;x=Math.max(4,Math.min(356,x))}
   if(y<4)vy=Math.abs(vy)
   if(y>=242&&y<=250&&vy>0&&x>paddle-4&&x<paddle+68){vy=-3;vx=(x-paddle-32)/10;if(Math.abs(vx)<.35)vx=.35;tone(340)}
   const hit=bricks.findIndex(b=>x>b.x-4&&x<b.x+44&&y>b.y-4&&y<b.y+16)
   if(hit!==-1){
    const b=bricks[hit]
    if(x-vx<=b.x-4||x-vx>=b.x+44)vx=-vx
    else vy=-vy
    bricks.splice(hit,1);tone(670)
   }
   draw()
   if(!bricks.length)stop('You won! Replay')
   if(y>274)stop('Retry')
  }
  if(active)loop=requestAnimationFrame(tick)
 }
 launch.onclick=()=>{
  if(active){stop('Resume');cancelAnimationFrame(loop);return}
  if(launch.textContent!=='Resume')resetBoard()
  launch.textContent='Pause';active=true;c.focus();loop=requestAnimationFrame(tick)
 }
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);c.focus();move(e)}
 function move(e){const r=c.getBoundingClientRect();paddle=Math.max(0,Math.min(296,(e.clientX-r.left)*360/r.width-32));if(!active)draw()}
 c.onpointermove=move
 w.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();keys.add(e.key)}}
 w.onkeyup=e=>keys.delete(e.key);c.onblur=()=>keys.clear()
 w.cleanup=()=>{active=false;cancelAnimationFrame(loop)}
 resetBoard();draw()
}
for(const [id,title,icon] of [['secrets','Secrets','folder'],['layout','Restore desktop','pc'],['restart','Restart…','pc']]){
 $('#menu').insertAdjacentHTML('beforeend','<button data-action="'+id+'">'+img(icon)+title+'</button>')
}
function inspect(){
 if(++taps===3){taps=0;game()}else toast(taps===1?'A loose pixel…':'One more tap!')
}
document.addEventListener('click',e=>{if(e.target.closest('.portrait'))inspect()})
document.addEventListener('keydown',e=>{
 if(!bootScreen.hidden&&e.key==='Enter'&&e.target.id!=='mascot'){e.preventDefault();finish()}
 else if(['Enter',' '].includes(e.key)&&e.target.closest('.portrait')){e.preventDefault();if(!e.repeat)inspect()}
})
boot()
