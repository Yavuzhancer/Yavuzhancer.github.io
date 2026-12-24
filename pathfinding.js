// Orthogonal, unit-cost grid. Both solvers return their expansion order for replay.
const PathLab=(()=>{
 const width=25,height=15,size=width*height,start=width+1,end=size-width-2
 function neighbors(id){
  const x=id%width,adj=[]
  if(x<width-1)adj.push(id+1)
  if(id<size-width)adj.push(id+width)
  if(x)adj.push(id-1)
  if(id>=width)adj.push(id-width)
  return adj
 }
 function heuristic(id){
  return Math.abs(id%width-end%width)+Math.abs(Math.floor(id/width)-Math.floor(end/width))
 }
 // Binary heap ordered by estimated total distance, then closeness to the goal.
 class Heap{
  data=[]
  earlier(a,b){return a.f<b.f||a.f===b.f&&a.h<b.h}
  push(a){
   let i=this.data.length
   while(i){
    const p=(i-1)>>1
    if(!this.earlier(a,this.data[p]))break
    this.data[i]=this.data[p];i=p
   }
   this.data[i]=a
  }
  pop(){
   const d=this.data,first=d[0],last=d.pop()
   if(d.length){
    let i=0
    while(i*2+1<d.length){
     let j=i*2+1
     if(j+1<d.length&&this.earlier(d[j+1],d[j]))j++
     if(!this.earlier(d[j],last))break
     d[i]=d[j];i=j
    }
    d[i]=last
   }
   return first
  }
 }
 function solve(walls,astar=false){
  const dist=Array(size).fill(Infinity),prev=[],order=[],path=[],queue=[],heap=new Heap()
  let head=0
  function add(id,g){
   dist[id]=g
   const h=heuristic(id),entry={id,g,h,f:g+h}
   if(astar)heap.push(entry)
   else queue.push(entry)
  }
  add(start,0)
  for(;;){
   const current=astar?heap.pop():queue[head++]
   if(!current)break
   const {id,g}=current
   if(g!==dist[id])continue
   order.push(id)
   if(id===end){
    for(let i=id;i!==undefined;i=prev[i])path.push(i)
    break
   }
   for(const next of neighbors(id)){
    if(walls.has(next)||g+1>=dist[next])continue
    prev[next]=id;add(next,g+1)
   }
  }
  return {order,path:path.reverse()}
 }
 function maze(){
  const walls=new Set(Array.from({length:size},(_,i)=>i)),stack=[start]
  walls.delete(start)
  while(stack.length){
   const id=stack.at(-1),options=neighbors(id).map(n=>2*n-id)
    .filter(n=>n>0&&n<size&&n%width>0&&n%width<width-1&&walls.has(n))
   if(!options.length){stack.pop();continue}
   const next=options[Math.floor(Math.random()*options.length)]
   walls.delete(next);walls.delete((next+id)/2);stack.push(next)
  }
  return walls
 }
 return {width,height,start,end,maze,solve}
})()
if(typeof module!=='undefined')module.exports=PathLab
