/* Deterministic game engine shared by the browser and Node tests. */
(function(root){
'use strict';
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const order=[4,0,2,6,8,1,3,5,7];
const other=p=>p==='X'?'O':'X';
function result(board){
 const line=lines.find(([a,b,c])=>board[a]&&board[a]===board[b]&&board[b]===board[c]);
 return line?{winner:board[line[0]],line}:board.every(Boolean)?{winner:'draw',line:[]}:null;
}
function legal(board){return order.filter(i=>!board[i])}
function analyze(board,player,{prune=true}={}){
 if(board.length!==9||!['X','O'].includes(player)||board.some(x=>!['','X','O'].includes(x)))throw new TypeError('Expected a valid 9-cell board and player');
 if(result(board))return {move:null,options:[],nodes:0,cutoffs:0};
 let nodes=0,cutoffs=0;const work=board.slice();
 function search(turn,depth,alpha,beta){
  nodes++;const state=result(work);
  if(state)return state.winner==='draw'?0:state.winner===player?10-depth:depth-10;
  const max=turn===player;let score=max?-Infinity:Infinity;
  for(const i of legal(work)){
   work[i]=turn;const value=search(other(turn),depth+1,alpha,beta);work[i]='';
   if(max){score=Math.max(score,value);alpha=Math.max(alpha,score)}
   else{score=Math.min(score,value);beta=Math.min(beta,score)}
   if(prune&&alpha>=beta){cutoffs++;break}
  }
  return score;
 }
 const options=legal(work).map(i=>{
  work[i]=player;const score=search(other(player),1,-Infinity,Infinity);work[i]='';
  return {index:i,score,outcome:score>0?'Win':score<0?'Loss':'Draw'};
 });
 const best=options.reduce((a,b)=>b.score>a.score?b:a);
 return {move:best.index,options,nodes,cutoffs};
}
const api={result,legal,analyze,other};
if(typeof module==='object'&&module.exports)module.exports=api;
else root.Minimax=api;
})(typeof window==='object'?window:this);
