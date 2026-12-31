const E=require('./engine.js');
const assert=require('node:assert/strict');
const {test}=require('node:test');
const empty=()=>Array(9).fill('');
test('winning line and draws are detected',()=>{assert.equal(E.result(['X','X','X','','','','','','']).winner,'X');assert.equal(E.result(['X','O','X','X','O','O','O','X','X']).winner,'draw')});
test('takes an immediate win',()=>assert.equal(E.analyze(['O','O','','X','X','','X','',''],'O').move,2));
test('blocks an immediate threat',()=>assert.equal(E.analyze(['X','X','','','O','','','',''],'O').move,2));
test('does not mutate the board',()=>{const b=empty();E.analyze(b,'X');assert.deepEqual(b,empty())});
test('alpha-beta and exhaustive minimax agree on all root scores',()=>{const b=empty(),a=E.analyze(b,'X'),p=E.analyze(b,'X',{prune:false});assert.deepEqual(a.options,p.options);assert.ok(a.nodes<p.nodes);assert.ok(a.cutoffs>0)});
test('AI never loses against any sequence of legal human moves',()=>{
 const checked=new Set();let endings=0;
 function explore(b,turn){const state=E.result(b);if(state){assert.notEqual(state.winner,'X');endings++;return}
  const key=b.map(x=>x||'-').join('')+turn;if(checked.has(key))return;checked.add(key);
  for(const i of turn==='O'?[E.analyze(b,'O').move]:E.legal(b)){const next=b.slice();next[i]=turn;explore(next,E.other(turn))}
 }
 explore(empty(),'X');assert.ok(endings>20);
});
test('terminal board has no AI move',()=>assert.equal(E.analyze(['X','X','X','','','','','',''],'O').move,null));
