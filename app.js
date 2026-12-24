const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const repo='https://github.com/Yavuzhancer'
const work=[
 ['Crystalloids','Cloud Backend Engineer Trainee · Nov 2026 – present','I develop backend services on Google Cloud for client contact databases.'],
 ['Nabuminds','Data Science Intern · Jul – Aug 2024','I built and evaluated workflows for identifying affiliate fraud. I used PyTorch, Optuna and MLflow to tune models and compare experiments.'],
 ['HUMANISE','Software Engineer · Apr – Jun 2024','I worked on the robotic arm of a teleoperated rover, connecting gamepad and VR controls to Raspberry Pi motor and sensor logic.'],
 ['BreakWater Technologies','Software Developer Intern · Jul – Aug 2023','I worked mainly on frontend features with React, TypeScript and Angular and explored backend development, QA and platform engineering.'],
 ['ParkEt.com','Entrepreneur · Jul – Aug 2021','I used license plate recognition to calculate parking time for an Istanbul parking payment project.']
]
const places=[
 ['Backgammon Coach','board',18,'Backgammon Club','I built a web app for reviewing backgammon moves. Pick a position, explore your options and see what you could play differently.','<a href="https://backgammon-coach.fly.dev/" target="_blank" rel="noopener">Open Backgammon Coach ↗</a>'],
 ['HUMANISE','claw',51,'Robot Lab','How do you stop a remote gripper from closing too far? On the HUMANISE rover, I worked on Raspberry Pi control software that checked sensor input before driving the motors. The operator could control the arm with a gamepad or VR interface.','<small>Robotics · Raspberry Pi · Teleoperation</small>'],
 ['Keu','pool',86,'Pool Hall','A booking prototype for pool cafés in Delft. Players choose a table, date and duration. Staff can see reservations on a timeline, add walk-ins and mark no-shows. I used React, TypeScript and Supabase.','<a href="'+repo+'/keu" target="_blank" rel="noopener">Explore the source ↗</a>']
]
const img=name=>'<img alt="" src="'+name+'.webp">'
const apps={profile:['YavuzOS','pc'],projects:['Projects','folder'],cv:['LinkedIn','cv'],experience:['Experience','gear'],github:['GitHub','term'],terminal:['Terminal','term'],education:['Education','cv'],contact:['Contact','pc']}
for(const [id,[title,icon]] of Object.entries(apps)){
 const html='<button data-action="'+id+'">'+img(icon)+'<span>'+title+'</span></button>'
 $('#menu').insertAdjacentHTML('beforeend',html)
 if($('#shortcuts').childElementCount<5)$('#shortcuts').insertAdjacentHTML('beforeend',html)
}
const icons=['M5 2h10l4 4v16H5z M12 7v10m-4-4 4 4 4-4','M2 7h20v14H2z M8 7V3h8v4','M4 5l7 7-7 7m9 0h8']
const bio='<div class="bio"><div class="portrait">'+img('yavuz')+'</div><div><h1>Yavuz Hançer</h1><p>Software Engineer</p>⌖ Delft, NL</div></div><div class="actions">'+['LinkedIn','Experience','GitHub'].map((l,i)=>'<button class="raised" data-action="'+['cv','experience','github'][i]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="'+icons[i]+'"/></svg>'+l+'</button>').join('')+'</div>'
const gallery='<div class="projects">'+places.map(([name,icon],i)=>'<button class="project" data-action="shop'+i+'">'+img(icon)+'<span>'+name+'</span></button>').join('')+'</div>'
let z=1, sound=false, audio, toastTimer
function tone(freq=520){
 if(!sound)return
 audio??=new AudioContext()
 const osc=audio.createOscillator(),gain=audio.createGain()
 osc.type='triangle';osc.frequency.value=freq;osc.connect(gain);gain.connect(audio.destination)
 gain.gain.setValueAtTime(.09,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.17)
 osc.start();osc.stop(audio.currentTime+.2)
}
function toast(message){
 $('#toast').textContent=message;$('#toast').hidden=false
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,2600)
}
function front(w){
 w.style.zIndex=++z
 all('#tasks button').forEach(b=>b.classList.toggle('pressed',b.id==='task-'+w.id))
}
function removeWin(w){$('#task-'+w.id).remove();w.remove()}
function fit(w,x,y){
 w.style.translate='none'
 w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,x))+'px'
 w.style.top=Math.max(0,Math.min(innerHeight-$('footer').offsetHeight-w.offsetHeight,y))+'px'
}
function panel(id,title,icon,body){
 let w=$('#'+id)
 if(w){w.hidden=false;front(w);return w}
 w=document.createElement('section');w.id=id;w.setAttribute('aria-label',title)
 w.className='win '+(['projects','profile'].includes(id)?'':'other')
 w.innerHTML='<header>'+img(icon)+'<b>'+title+'</b><button class="raised" aria-label="Minimize">−</button><button class="raised" aria-label="Maximize">□</button><button class="raised" aria-label="Close">×</button></header><div class="content">'+body+'</div>'
 $('#windows').append(w)
 if(id==='projects')w.querySelector('header b').innerHTML='<button data-action="projects" title="Explore Delft">Projects</button>'
 const task=document.createElement('button');task.id='task-'+id;task.className='raised';task.title=title
 task.innerHTML=img(icon)+'<span>'+title+'</span>';$('#tasks').append(task)
 task.onclick=()=>{if(!w.hidden&&+w.style.zIndex===z){w.hidden=true;task.classList.remove('pressed')}else{w.hidden=false;front(w)}}
 const h=w.firstChild,[min,max,close]=h.querySelectorAll('button')
 min.onclick=()=>{w.hidden=true;task.classList.remove('pressed')}
 max.onclick=()=>w.classList.toggle('max');close.onclick=()=>removeWin(w)
 h.ondblclick=e=>{if(!e.target.closest('button'))max.click()}
 w.onpointerdown=()=>front(w)
 h.onpointerdown=e=>{
  if(e.target.closest('button')||w.classList.contains('max'))return
  const r=w.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top
  h.setPointerCapture(e.pointerId)
  h.onpointermove=p=>{if(h.hasPointerCapture(p.pointerId))fit(w,p.clientX-dx,p.clientY-dy)}
  h.onlostpointercapture=()=>h.onpointermove=null
 }
 front(w);return w
}
function reset(){all('.win').forEach(removeWin)}
function home(){
 reset();$('#town').hidden=true;$('#desktop').hidden=false;moving=false
 panel('projects','Projects','folder',gallery);panel('profile','YavuzOS – Yavuz Hançer','pc',bio)
}
function action(id){
 if(id==='home')return home()
 if(id==='github')return window.open(repo,'_blank','noopener')
 if(id==='cv')return window.open('https://www.linkedin.com/in/yavuzhancer/','_blank','noopener')
 if(id==='projects'||id.startsWith('shop'))return visit(id==='projects'?null:Number(id.slice(-1)))
 if(id.startsWith('detail'))return detail(Number(id.slice(-1)))
 if(id==='list')return panel('list','Project list','folder',gallery.replaceAll('shop','detail'))
 if(id==='profile'){if(!$('#town').hidden)return home();return panel(id,'YavuzOS – Yavuz Hançer','pc',bio)}
 const [title,icon]=apps[id]
 if(id==='experience')panel(id,title,icon,work.map(([name,role,text])=>'<article><h3>'+name+'</h3><small>'+role+'</small><p>'+text+'</p></article>').join(''))
 if(id==='education')panel(id,title,icon,'<h2>TU Delft</h2><small>BSc Computer Science and Engineering · 2022–2026</small><p>For my thesis, I studied whether a reinforcement learning agent trained on EUR/USD could transfer what it learned to GBP/USD.</p><h3>Üsküdar American Academy</h3>International Baccalaureate · Istanbul · 2017–2022')
 if(id==='contact')panel(id,title,icon,'<h2>Get in touch</h2><p>Based in Delft, Netherlands.</p><a target="_blank" rel="noopener" href="https://www.linkedin.com/in/yavuzhancer/">LinkedIn ↗</a> &nbsp; <a target="_blank" rel="noopener" href="'+repo+'">GitHub ↗</a>')
 if(id==='terminal'){
 const w=panel(id,title,icon,'<pre>YavuzOS v1.0\nType help for commands.\n</pre><form>&gt; <input autocomplete="off" aria-label="Command"></form>')
 const input=w.querySelector('input'),out=w.querySelector('pre');input.focus()
 input.form.onsubmit=e=>{
  e.preventDefault();const cmd=input.value.trim().toLowerCase();input.value=''
  const replies={help:'whoami • skills • projects • contact • clear • exit\nHint: try quack',whoami:'Yavuz Hançer • Software engineer • Delft',skills:'Java, Python, TypeScript, SQL, Google Cloud, React, Docker',quack:'Three ducks in a canal. Only one knows SQL. 🦆'}
  if(cmd==='exit')return removeWin(w)
  if(['contact','projects'].includes(cmd))return action(cmd)
  if(cmd==='quack')duck()
  out.textContent=cmd==='clear'?'':out.textContent+'> '+cmd+'\n'+(Object.hasOwn(replies,cmd)?replies[cmd]:'Unknown command. Try help.')+'\n'
  input.scrollIntoView({block:'nearest'})
 }
 }
}
const town=$('#town'),street=$('#street'),player=$('#player'),ctx=player.getContext('2d')
let x=34,goal=34,target=null,moving=false,last=0,frame=-1
const sprite=['     #######','    #########','   ###########','   ##bbbbbbb##','   #bsssssssb#','   #ss##ss##s#','   bss#sss#ssb','   bsssssssssb','    bssbbbssb','    bbswwwsbb','     #bbbbb#','   ##nn###nn##','  #lnnn###nnnl#','  #lnnnn#nnnnn#','  #ln#nn#nn#nn#','  #nn#nn#nn#nn#','  #nn#nn#nn#nn#','  #ss#nn#nn#ss#','  #bb#nn#nn#bb#','   ############']
function draw(step){
 if(frame===step)return
 frame=step;ctx.clearRect(0,0,18,27)
 const colors={'#':'#1c1424',s:'#ffb67e',b:'#a95739',n:'#26335a',l:'#6584ae',w:'#fff4d9'}
 sprite.forEach((row,j)=>[...row].forEach((c,i)=>{if(colors[c]){ctx.fillStyle=colors[c];ctx.fillRect(i,j+(step?0:1),1,1)}}))
 for(const side of [-1,1]){
  const leg=side===-1?5:10,shift=step*side
  ctx.fillStyle='#19203b';ctx.fillRect(leg,20,3,4);ctx.fillRect(leg+shift,23,3,3)
  ctx.fillStyle='#140f21';ctx.fillRect(leg+shift-1,25,5,2)
  ctx.fillStyle='#faf1df';ctx.fillRect(leg+shift-1,25,5,1)
 }
}
function nearest(p=x){return places.reduce((a,b,i)=>Math.abs(p-b[2])<Math.abs(p-places[a][2])?i:a,0)}
function position(){
 player.style.left=x+'%';const i=nearest()
 all('.shop').forEach((b,j)=>b.classList.toggle('near',j===i))
 $('#enter').textContent='Enter '+places[i][3]
 town.scrollLeft=street.offsetWidth*x/100-town.clientWidth/2
}
function walk(p,i=null){
 goal=Math.min(96,Math.max(4,p));target=i
 player.style.transform=goal<x?'scaleX(-1)':''
 if(!moving){moving=true;last=performance.now();requestAnimationFrame(tick)}
}
function tick(time){
 if(!moving)return
 const d=goal-x,speed=matchMedia('(prefers-reduced-motion: reduce)').matches?100:Math.min(50,time-last)*.048
 last=time
 if(Math.abs(d)<=speed){x=goal;moving=false;draw(0);position();if(target!==null)detail(target);return}
 x+=Math.sign(d)*speed;draw(Math.floor(time/125)%2?1:-1);position();requestAnimationFrame(tick)
}
function visit(i){
 reset();$('#desktop').hidden=true;town.hidden=false
 x=town.scrollWidth>town.clientWidth?51:34;draw(0);position()
 if(i!==null)walk(places[i][2],i)
}
function detail(i){
 const [name,icon,,shop,copy,extra]=places[i]
 all('#list,#case').forEach(removeWin)
 panel('case',shop,icon,'<article><h2>'+name+'</h2><p>'+copy+'</p>'+extra+'</article><p><button class="raised" data-action="back">← Back to Delft</button></p>')
 tone(790)
}
places.forEach(([,icon,p,label],i)=>{
 const btn=document.createElement('button');btn.className='shop';btn.style.left=p+'%'
 btn.innerHTML='<span>'+label+'</span>';btn.onclick=()=>walk(p,i);street.append(btn)
})
street.onclick=e=>{if(e.target===street)walk((e.clientX-street.getBoundingClientRect().left)*100/street.clientWidth)}
function advance(dir){const i=(nearest(moving?goal:x)+dir+3)%3;walk(places[i][2])}
$('#prev').onclick=()=>advance(-1);$('#next').onclick=()=>advance(1)
$('#enter').onclick=()=>{let i=nearest(moving?goal:x);walk(places[i][2],i)}
function duck(){toast('Secret found! The Delft duck patrol. 🦆');[410,320,535].forEach((n,i)=>setTimeout(()=>tone(n),i*120))}
$('#ducks').onclick=duck
$('#sun').onclick=()=>toast($('#desktop').classList.toggle('night')?'After hours in Delft':'Golden hour')
$('#sound').onclick=e=>{sound=!sound;e.target.setAttribute('aria-pressed',sound);toast(sound?'Sound on':'Sound off')}
function menu(open){$('#menu').hidden=!open;$('#start').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{
 if(e.target.closest('button'))tone()
 if(e.target.closest('#start'))return menu($('#menu').hidden)
 menu(false)
 const id=e.target.closest('[data-action]')?.dataset.action
 if(id==='back')removeWin($('#case'))
 else if(id)action(id)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(!$('#menu').hidden)return menu(false)
  const w=all('.win:not([hidden])').sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]
  if(w)return removeWin(w)
  if(!town.hidden)return home()
 }
 if(town.hidden||$('.win:not([hidden])')||!$('#menu').hidden)return
 if(['ArrowRight','ArrowLeft','d','a'].includes(e.key)){e.preventDefault();if(!e.repeat)advance(['ArrowRight','d'].includes(e.key)?1:-1);document.activeElement.blur()}
 if(e.key==='Enter'&&!e.target.closest('button'))$('#enter').click()
})
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit'})}
window.onresize=()=>{all('.win').forEach(w=>{w.style.cssText='z-index:'+w.style.zIndex});if(!town.hidden)position()}
clock();setInterval(clock,10000);home()
