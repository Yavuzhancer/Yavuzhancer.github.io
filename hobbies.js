const musicIcon='<svg viewBox="0 0 24 24" shape-rendering="crispEdges"><path fill="#18152b" d="M7 3h7V2h7v17h-2v2h-5v-2h-2v-4h2v-2h4V8l-8 1v11H8v2H3v-2H1v-4h2v-2h4z"/><path fill="#ffb452" d="M8 4h7V3h5v15h-2v2h-3v-2h-2v-2h2v-2h4V6L9 8v11H7v2H4v-2H2v-2h2v-2h4z"/></svg>'
apps.hobbies=['After Hours','pc']
for(const parent of ['#shortcuts','#menu'])$(parent).insertAdjacentHTML('beforeend','<button class="music" data-action="hobbies">'+musicIcon+'<span>After Hours</span></button>')
function hobbies(){
 if($('#hobbies')){const w=$('#hobbies');w.hidden=false;front(w);return}
 const w=panel('hobbies','After Hours','pc','')
 const area=w.querySelector('.content')
 area.innerHTML='<div class="tabs"></div><div id="hobby"></div>'
 const target=$('#hobby')
 let interval,context
 function pause(){clearInterval(interval);interval=null}
 w.cleanup=()=>{pause();context?.close()}
 function show(i){
  pause()
  all('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  if(i===0){
   target.innerHTML='<h2>Music production</h2><p>Build an eight-step loop. Switch the squares on or off, then press Play.</p><div id="sampler"></div><div class="transport"><button class="raised">▶ Play</button><input type="range" min="70" max="160" value="108" aria-label="Tempo"><output>108 BPM</output></div><small>Interactive demo · synthesized in your browser</small>'
   const rows=['Kick','Snare','Hat','Bass'],pattern=['10001000','00100010','01010101','10010010']
   const play=$('.transport button'),tempo=$('.transport input')
   rows.forEach((name,row)=>{
    const line=document.createElement('div')
    line.innerHTML='<span>'+name+'</span>'
    for(let i=0;i<8;i++){
     const pad=document.createElement('button')
     pad.setAttribute('aria-label',name+' step '+(i+1));pad.setAttribute('aria-pressed',pattern[row][i]==='1')
     pad.onclick=()=>pad.setAttribute('aria-pressed',pad.getAttribute('aria-pressed')!=='true')
     line.append(pad)
    }
    $('#sampler').append(line)
   })
   let step=0
   function beat(){
    if(w.hidden||document.hidden){pause();play.textContent='▶ Play';return}
    all('#sampler button').forEach((pad,i)=>{
     pad.classList.toggle('beat',i%8===step)
     if(i%8!==step||pad.getAttribute('aria-pressed')!=='true')return
     const row=Math.floor(i/8),start=context.currentTime,gain=context.createGain()
     const length=[.25,.12,.04,.22][row]
     let src
     if(row===1||row===2){
      src=context.createBufferSource()
      const buffer=context.createBuffer(1,Math.floor(context.sampleRate*length),context.sampleRate)
      const data=buffer.getChannelData(0)
      for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
      src.buffer=buffer
      const filter=context.createBiquadFilter();filter.type='highpass';filter.frequency.value=row===1?950:6500;src.connect(filter);filter.connect(gain)
     }else{
      src=context.createOscillator();src.type=row===0?'sine':'triangle'
      src.frequency.value=row===0?145:[110,110,130.81,164.81,110,146.83,98,130.81][step]
      if(row===0)src.frequency.exponentialRampToValueAtTime(45,start+.14)
      src.connect(gain)
     }
     gain.gain.value=[.36,.16,.12,.16][row];gain.gain.exponentialRampToValueAtTime(.0001,start+length)
     gain.connect(context.destination);src.start();src.stop(start+length)
    })
    step=(step+1)%8
   }
   function schedule(){pause();interval=setInterval(beat,30000/tempo.value)}
   tempo.oninput=()=>{$('.transport output').value=tempo.value+' BPM';if(interval)schedule()}
   play.onclick=()=>{
    if(interval){pause();play.textContent='▶ Play';return}
    context??=new AudioContext();context.resume();beat();schedule();play.textContent='■ Stop'
   }
  }else if(i===1){
   target.innerHTML='<h2>Stamps & coins</h2><p>I collect stamps and coins. Here’s a digital edition inspired by the places I’ve studied and worked.</p><div class="stamps"></div><p id="caption"></p><small>Original digital designs · Select a stamp to read its story.</small>'
   ;[['İstanbul','01','I went to school in Istanbul and worked on ParkEt.com, a project about parking in the city.','M1 18h38v3H1zM6 17V4h2v13h3q2-9 9-9t9 9h3V4h2v13z'],['Delft','02','I studied computer science at TU Delft. The desktop wallpaper is a nod to the canals here.','M2 20V9l5-4 5 4v11h3V8h2V5h2V1h2v4h2v3h2v12h3V9l5-4 5 4v11z'],['Tallinn','03','I interned at BreakWater Technologies and later worked on fraud detection at Nabuminds in Tallinn.','M2 20V9h8v11h3V7l5-6 5 6v13h3v-8l6-6 6 6v8z']].forEach(([name,n,story,path],j)=>{
    const b=document.createElement('button')
    b.innerHTML='<small>'+n+'</small><svg viewBox="0 0 40 22"><path d="'+path+'" fill="currentColor"/></svg>'+name
    b.onclick=()=>{$('#caption').textContent=story;all('.stamps button').forEach(t=>t.classList.toggle('chosen',t===b))}
    $('.stamps').append(b);if(j===0)b.click()
   })
  }else{
   target.innerHTML='<h2>Off the clock</h2><p>Alongside music and collecting, I enjoy indoor climbing, reading and photography.</p><figure><img src="sunset.webp" alt="Delft sunset illustration"><figcaption>Delft · Pixel illustration</figcaption></figure><button class="raised">Switch scene</button>'
   let day=false
   target.querySelector('button').onclick=()=>{day=!day;target.querySelector('img').src=day?'delft.webp':'sunset.webp';target.querySelector('img').alt=day?'Delft street illustration':'Delft sunset illustration'}
  }
 }
 ;['Sequencer','Album','Off the clock'].forEach((name,i)=>{
  const b=document.createElement('button');b.textContent=name;b.onclick=()=>show(i);$('.tabs').append(b)
 })
 show(0)
}
