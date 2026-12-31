document.addEventListener('DOMContentLoaded',()=>{
 const E=window.Minimax,$=id=>document.getElementById(id);
 let board=Array(9).fill(''),turn='X',timer=null,finished=false;
 const cells=board.map((_,i)=>{
  const cell=document.createElement('button');cell.type='button';cell.className='cell';cell.addEventListener('click',()=>play(i));$('board').append(cell);return cell;
 });
 function inspect(){
  const a=E.analyze(board,turn,{prune:$('algorithm').value==='pruned'});
  const other=E.analyze(board,turn,{prune:$('algorithm').value!=='pruned'});
  $('nodes').textContent=a.nodes.toLocaleString();$('cutoffs').textContent=a.cutoffs.toLocaleString();
  $('moves').replaceChildren();$('comparison').textContent='';
  $('analysis-label').textContent=finished?'Game complete':'Optimal outcomes for '+turn;
  for(const option of [...a.options].sort((a,b)=>b.score-a.score)){
   const row=document.createElement('div'),name=document.createElement('span'),value=document.createElement('b');
   row.className='candidate';name.textContent='Row '+(Math.floor(option.index/3)+1)+', column '+(option.index%3+1);
   value.textContent=option.outcome+(option.index===a.move?' · Best':'');value.className=option.outcome.toLowerCase();
   row.append(name,value);$('moves').append(row);
  }
  if(a.nodes&&other.nodes){
   const baseline=$('algorithm').value==='pruned'?other.nodes:a.nodes,pruned=$('algorithm').value==='pruned'?a.nodes:other.nodes;
   $('comparison').textContent='Alpha-beta explores '+Math.round((1-pruned/baseline)*100)+'% fewer nodes for this position.';
  }
 }
 function render(){
  const outcome=E.result(board);finished=!!outcome;
  cells.forEach((cell,i)=>{
   cell.textContent=board[i];cell.className='cell '+(board[i]==='X'?'x':board[i]==='O'?'o':'')+(outcome?.line.includes(i)?' winning':'');
   cell.disabled=finished||!!board[i]||($('mode').value==='ai'&&turn==='O');
   cell.setAttribute('aria-label','Row '+(Math.floor(i/3)+1)+', column '+(i%3+1)+': '+(board[i]||'empty'));
  });
  $('turn-indicator').textContent=outcome?(outcome.winner==='draw'?'Draw':outcome.winner+' wins'):$('mode').value==='ai'?(turn==='X'?'Your turn · X':'AI thinking · O'):turn+' to move';
  inspect();
 }
 function play(i){
  if(finished||board[i]||($('mode').value==='ai'&&turn==='O'))return;
  board[i]=turn;turn=E.other(turn);render();
  if(!finished&&$('mode').value==='ai'&&turn==='O'){
   timer=setTimeout(()=>{const a=E.analyze(board,'O',{prune:$('algorithm').value==='pruned'});if(a.move!==null){board[a.move]='O';turn='X'}render();timer=null},250);
  }
 }
 function reset(){if(timer!==null)clearTimeout(timer);timer=null;board=Array(9).fill('');turn='X';finished=false;render()}
 $('restart').addEventListener('click',reset);$('mode').addEventListener('change',reset);$('algorithm').addEventListener('change',inspect);
 render();
});
