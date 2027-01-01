// Supplemental descriptions chosen after the first 216 sheets, before
// the separate 32 sheets. The original prediction in fifth-plan.md stays
// unchanged. No pooling, significance threshold or attribution to a cause.
import {checkTable} from './fifth'

type Result = ReturnType<typeof checkTable>
export function contrasts(rows: Result){
  if(rows.length!==4)throw Error('Need all four variants')
  for(const [i,r] of rows.entries()){
    const counts=[r.U,r.N,r.Y,r.C,r.missing,r.invalid]
    if(r.variant!=='ABCD'[i] || !counts.every(n=>Number.isInteger(n)&&n>=0)
        || counts.reduce((a,b)=>a+b)!==8)throw Error('Need eight fifth-item slots per variant in order')
  }
  if(rows.some(r=>r.missing+r.invalid>0))return null
  const [a,b,c,d]=rows.map(r=>r.U)
  // Moving item 5 changes its neighbors too. Reassigning a code
  // exchanges the labels on items 5 and 2 to keep labels distinct.
  return {
    moved:[b-a,d-c],
    exchanged:[c-a,d-b],
    difference:(d-c)-(b-a),
    predicted:b>a && d>c,
    originalN:rows[0].N
  }
}

// Only a thought experiment. Enumerate independent fair coin outcomes
// (U or no U) in two arms of eight. A single pair's strict win has
// probability wins / total. Squaring it assumes four independent arms.
export function coins(){
  const counts=[1]
  for(let j=0;j<8;j++){
    for(let k=j+1;k>=1;k--)counts[k]=(counts[k]??0)+counts[k-1]
  }
  let wins=0,ties=0,total=0
  for(const [i,x] of counts.entries())for(const [j,y] of counts.entries()){
    total+=x*y
    if(j>i)wins+=x*y
    if(j===i)ties+=x*y
  }
  return {wins,ties,total}
}
