// Local, read-only portfolio shell. No commands run on the visitor's device.
function terminal(){
 const w=panel('terminal','Terminal • yavuz@delft','term','')
 if(w.querySelector('input')){w.querySelector('input').focus();return}
 const area=w.querySelector('.content')
 area.innerHTML='<pre></pre><form><label></label><input autofocus autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command"></form><div class="examples"></div>'
 const input=area.querySelector('input'),out=area.querySelector('pre'),label=area.querySelector('label')
 const cmds=['help','ls','cd','cat','pwd','lab','appearance','whoami','hobbies','open','projects','skills','clear','history','date','exit','contact','experience','quack','delft','play']
 const history=[]
 let cwd='',pointer=0,draft=''
 const pages={
  'about.txt':'Yavuz Hançer • Software Engineer, Delft\nTU Delft graduate working on cloud backend services at Crystalloids. Outside work I climb, take photos and make music.',
  'skills.txt':'Java, Python, TypeScript, SQL, C++\nSpring, React, Google Cloud, Docker, PostgreSQL',
  'experience.txt':work.map(([name,role])=>name+' — '+role).join('\n'),
  'contact.txt':contactEmail+'\ngithub.com/Yavuzhancer\nlinkedin.com/in/yavuzhancer',
  ...Object.fromEntries(disks.map(([id,name,, ,stack,copy])=>['projects/'+id+'.txt',[name,stack,copy].join('\n')]))
 }
 const names=dir=>dir==='projects'?disks.map(d=>d[0]+'.txt'):['projects/',...Object.keys(pages).filter(p=>!p.includes('/'))]
 function resolve(path){
  path=path.replace(/^\/home\/yavuz(?=\/|$)/,'~')
  const parts=path.startsWith('/')||path.startsWith('~')?[]:cwd.split('/').filter(Boolean)
  for(const p of path.split('/'))if(p==='..')parts.pop();else if(p&&p!=='.'&&p!=='~')parts.push(p)
  return parts.join('/')
 }
 function write(msg,color=''){
  const line=document.createElement('span');line.textContent=msg+'\n';line.style.color=color;out.append(line)
 }
 function prompt(){label.textContent='~'+(cwd?'/'+cwd:'')+' $ ';area.scrollTop=area.scrollHeight}
 function run(raw){
  const [cmd,...args]=raw.trim().toLowerCase().split(/\s+/),arg=args.join(' ').replace(/^['"]|['"]$/g,'')
  const path=resolve(arg),dir=['','projects'].includes(path)
  if(!cmd)return
  if(cmd==='open'&&!arg){write('Try open keu, open lab or open projects.');prompt();return}
  history.push(raw);pointer=history.length;draft=''
  write(label.textContent+raw,'#6cf1bd')
  switch(cmd){
   case 'help':write('ls [path]       list files\ncd projects     change directory (cd .. to return)\ncat <file>      read a file\nopen <name>     launch an app or project, e.g. open keu\nlab, appearance, whoami, hobbies, skills, pwd, history, date, clear, exit\nTab completes names. ↑ ↓ recall commands.\nHidden commands? Ask a duck.');break
   case 'ls':case 'dir':write(dir?names(path).join('   '):'No directory named '+arg);break
   case 'cd':if(arg==='projects/'||arg==='projects')cwd='projects';else if(!arg||dir)cwd=arg?path:'';else write('No directory named '+arg);break
   case 'pwd':write('/home/yavuz'+(cwd?'/'+cwd:''));break
   case 'cat':case 'read':write(pages[path]&&Object.hasOwn(pages,path)?pages[path]:pages[path+'.txt']||'File not found. Type ls to list files.');break
   case 'whoami':write(pages['about.txt']);break
   case 'skills':write(pages['skills.txt']);break
   case 'clear':case 'cls':out.replaceChildren();break
   case 'date':write(new Date().toLocaleString('en-GB',{timeZone:'Europe/Amsterdam'})+' Delft');break
   case 'history':write(history.join('\n'));break
   case 'exit':removeWin(w);return
   case 'lab':pathLab();break
   case 'hobbies':hobbies();break
   case 'quack':pet();write('Duck mode toggled. Try delft.');break
   case 'delft':unlock('Delft walk');visit(null);return
   case 'play':case 'arcade':game();break
   default:{
    const name=cmd==='open'?arg:cmd
    if(name==='pipcount'){library(0);break}
    if(name==='lab'||name==='path lab'){pathLab();break}
    const i=disks.findIndex(d=>d[0]===name.split('/').pop().replace(/\.txt$/,'')||d[1].toLowerCase()===name)
    if(i>=0)library(i)
    else if(Object.hasOwn(apps,name))action(name)
    else write('Unknown command or app. Type help or try open keu.','#ffbd9d')
   }
  }
  prompt()
 }
 write('YavuzOS 2.0   /   Portfolio shell','#f6d69d')
 write('Type help or select a command below.');prompt()
 for(const cmd of ['help','ls','whoami','cd projects','open keu','clear']){
  let b=document.createElement('button');b.textContent=cmd;b.onclick=()=>run(cmd);area.lastChild.append(b)
 }
 area.onclick=e=>{if(!e.target.closest('button')&&!getSelection().toString())input.focus()}
 area.addEventListener('click',e=>{
  if(e.target.matches('.examples button')&&w===topWindow())input.focus()
 })
 input.form.onsubmit=e=>{e.preventDefault();const raw=input.value;input.value='';run(raw)}
 input.onkeydown=e=>{
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
   e.preventDefault();if(pointer===history.length)draft=input.value
   pointer=Math.min(history.length,Math.max(0,pointer+(e.key==='ArrowUp'?-1:1)))
   input.value=history[pointer]??draft
  }
  if(e.key==='Tab'&&!e.shiftKey&&input.value){
   const parts=input.value.split(' '),prefix=parts.pop()
   const base=prefix.slice(0,prefix.lastIndexOf('/')+1)
   const options=parts.length===0?cmds:parts[0]==='open'&&!base?[...new Set([...Object.keys(apps),...disks.map(d=>d[0])])]:names(resolve(base)).map(n=>base+n)
   const matches=options.filter(c=>c.startsWith(prefix))
   if(matches.length&&!(matches.length===1&&prefix===matches[0])){e.preventDefault();if(matches.length===1)input.value=[...parts,matches[0]].join(' ');else{write(matches.join('  '));prompt()}}
  }
 }
 input.focus()
}
