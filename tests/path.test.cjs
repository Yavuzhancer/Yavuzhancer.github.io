const assert=require('node:assert/strict')
const {width,height,start,end,solve,maze}=require('../dist/pathfinding.js')
function check(walls,expected){
 const bfs=solve(walls),astar=solve(walls,true)
 assert.equal(bfs.path.length,astar.path.length)
 if(expected!==undefined)assert.equal(bfs.path.length,expected)
 for(const {order,path} of [bfs,astar]){
  assert.equal(order.length,new Set(order).size)
  if(!path.length)continue
  assert.equal(path[0],start)
  assert.equal(path.at(-1),end)
  for(const [i,n] of path.entries()){
   assert(!walls.has(n))
   if(i){
    const p=path[i-1]
    assert.equal(Math.abs(n%width-p%width)+Math.abs(Math.floor(n/width)-Math.floor(p/width)),1)
   }
  }
 }
 return bfs.path.length
}
check(new Set(),35)
check(new Set([start-1,start+1,start-width,start+width]),0)
let seed=123
for(let i=0;i<1000;i++){
 const walls=new Set()
 for(let n=0;n<width*height;n++){
  seed=(1664525*seed+1013904223)>>>0
  if(n!==start&&n!==end&&seed/2**32<.3)walls.add(n)
 }
 check(walls)
 assert(check(maze())>0)
}
console.log('2002 pathfinding checks passed')
