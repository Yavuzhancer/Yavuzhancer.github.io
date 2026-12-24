const scenes=[['sunset','Delft sunset'],['delft','Canal walk'],['istanbul','İstanbul'],['orbit','Orbit 85']]
const accents=[['Classic','#16188d','#040467'],['Pine','#006760','#003f47'],['Plum','#7d316b','#462452'],['Rust','#a63919','#702519']]
const settings={scene:0,accent:0,remember:false}
try{
 const saved=JSON.parse(localStorage.getItem('yavuz-display'))
 if(saved&&scenes[saved.scene]&&accents[saved.accent])Object.assign(settings,saved)
}catch{}
function applyDisplay(prefs){
 const root=document.documentElement.style
 root.setProperty('--wall','url("'+scenes[prefs.scene][0]+'.webp")')
 root.setProperty('--accent',accents[prefs.accent][1])
 root.setProperty('--shade',accents[prefs.accent][2])
 $('#sun').hidden=prefs.scene!==0
}
applyDisplay(settings)
function setup(starting){
 const draft={...settings}
 const d=document.createElement('dialog')
 d.id='displaySetup';d.setAttribute('aria-label','Display settings')
 d.innerHTML=`<div class="setupBox"><header>${img('pc')}<b>YavuzOS • Display setup</b><button class="raised cancel" aria-label="Close">×</button></header>
 <div class="setupBody">
 <h2>${starting?'Welcome to YavuzOS':'Display settings'}</h2>
 <p>${starting?'Yavuz Hançer · Software Engineer · Delft, NL':'Preview your changes on the desktop.'}</p>
 <h3>01 &nbsp; Wallpaper</h3>
 <div class="scenes">${scenes.map(([key,title])=>'<button class="raised"><img alt="" src="'+key+'.webp"><span>'+title+'</span></button>').join('')}</div>
 <h3>02 &nbsp; Window colour</h3>
 <div class="accents">${accents.map(([title,color])=>'<button class="raised"><i style="background:'+color+'"></i>'+title+'</button>').join('')}</div>
 <div class="setupFoot"><label><input type="checkbox"> Skip setup next time</label>
 <button class="raised save">${starting?'Start YavuzOS →':'Apply'}</button></div>
 </div></div>`
 document.body.append(d)
 const check=d.querySelector('input');check.checked=draft.remember
 function preview(){
  applyDisplay(draft)
  for(const key of ['scene','accent'])d.querySelectorAll('.'+key+'s button').forEach((b,i)=>{
   b.setAttribute('aria-pressed',i===draft[key])
   b.onclick=()=>{draft[key]=i;preview()}
  })
 }
 function close(){applyDisplay(settings);d.close();d.remove()}
 d.querySelector('.save').onclick=()=>{
  Object.assign(settings,draft,{remember:check.checked})
  try{localStorage.setItem('yavuz-display',JSON.stringify(settings))}catch{toast('Settings apply to this visit only.')}
  $('#desktop').classList.remove('night');close();tone(600)
 }
 d.querySelector('.cancel').onclick=close
 d.oncancel=e=>{e.preventDefault();close()}
 d.onkeydown=e=>e.stopPropagation()
 preview();d.showModal();d.querySelector('.save').focus()
}
for(const [id,title,icon] of [['appearance','Display settings','gear'],['lab','Path Lab','lab']]){
 apps[id]=[title,icon]
 const html='<button data-action="'+id+'">'+img(icon)+'<span>'+title+'</span></button>'
 $('#menu').insertAdjacentHTML('afterbegin',html)
 if(id==='lab')$('#shortcuts').insertAdjacentHTML('beforeend',html)
}
