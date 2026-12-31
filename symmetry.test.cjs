const {test}=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
const S=require('./symmetry-engine.js');
const empty=()=>Array(9).fill('');
test('rotations and reflections share a canonical key',()=>{
 const a=['X','','O','','X','','','',''];
 const rotation=[6,3,0,7,4,1,8,5,2].map(i=>a[i]);
 const reflection=[2,1,0,5,4,3,8,7,6].map(i=>a[i]);
 assert.equal(S.canonical(a),S.canonical(rotation));
 assert.equal(S.canonical(a),S.canonical(reflection));
});
test('symmetry caching preserves exact values and reduces opening search calls',()=>{
 const a=E.analyze(empty(),'X',{prune:false}),b=S.analyze(empty(),'X');
 assert.deepEqual(b.options,a.options);assert.ok(b.nodes<a.nodes);
 assert.equal(b.nodes,b.unique+b.hits);assert.ok(b.hits>0);
});
test('every reachable nonterminal game state agrees with alpha-beta',()=>{
 const seen=new Set();let evaluated=0;
 function visit(board,turn){
  const key=board.map(x=>x||'.').join('')+turn;
  if(seen.has(key))return;seen.add(key);
  if(E.result(board))return;
  const a=E.analyze(board,turn),b=S.analyze(board,turn);
  assert.deepEqual(b.options,a.options,key);assert.equal(b.move,a.move,key);
  evaluated++;
  for(const i of E.legal(board)){const next=board.slice();next[i]=turn;visit(next,E.other(turn));}
 }
 visit(empty(),'X');assert.equal(seen.size,5478);assert.equal(evaluated,4520);
});
