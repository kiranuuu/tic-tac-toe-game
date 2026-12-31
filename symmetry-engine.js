/* Exact minimax with a symmetry-canonical transposition table. */
(function(root){
'use strict';
const engine=typeof module==='object'&&module.exports?require('./engine.js'):root.Minimax;
function makeSymmetryEngine(E){
 const transforms=[];
 for(let f=0;f<2;f++)for(let r=0;r<4;r++){
  transforms.push(Array.from({length:9},(_,i)=>{
   let x=i%3,y=Math.floor(i/3);if(f)x=2-x;
   for(let k=0;k<r;k++){[x,y]=[2-y,x];}
   return y*3+x;
  }));
 }
 function canonical(board){
  return transforms.map(indices=>indices.map(i=>board[i]||'.').join('')).reduce((a,b)=>a<b?a:b);
 }
 function analyze(board,player){
  if(board.length!==9||!['X','O'].includes(player)||board.some(x=>!['','X','O'].includes(x)))throw new TypeError('Expected a valid 9-cell board and player');
  if(E.result(board))return {move:null,options:[],nodes:0,hits:0,unique:0,cutoffs:0};
  const work=board.slice(),memo=new Map();let nodes=0,hits=0;
  function visit(turn,depth){
   nodes++;
   const key=canonical(work)+'|'+turn+'|'+depth;
   if(memo.has(key)){hits++;return memo.get(key);}
   const end=E.result(work);
   let score;
   if(end)score=end.winner==='draw'?0:end.winner===player?10-depth:depth-10;
   else{
    const maximizing=turn===player; score=maximizing?-Infinity:Infinity;
    for(const i of E.legal(work)){
     work[i]=turn;const value=visit(E.other(turn),depth+1);work[i]='';
     score=maximizing?Math.max(score,value):Math.min(score,value);
    }
   }
   memo.set(key,score);return score;
  }
  const options=E.legal(work).map(i=>{
   work[i]=player;const score=visit(E.other(player),1);work[i]='';
   return {index:i,score,outcome:score>0?'Win':score<0?'Loss':'Draw'};
  });
  const best=options.reduce((a,b)=>b.score>a.score?b:a);
  return {move:best.index,options,nodes,hits,unique:memo.size,cutoffs:0};
 }
 return {canonical,analyze};
}
const api=makeSymmetryEngine(engine);
if(typeof module==='object'&&module.exports)module.exports=api;
else root.SymmetryMinimax=api;
})(typeof window==='object'?window:this);
