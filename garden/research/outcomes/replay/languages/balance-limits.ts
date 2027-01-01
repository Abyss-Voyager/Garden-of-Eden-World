import {summarize} from './clarification'

// Apply the written comparison after collection. The original 100-token
// condition concerns the total number of sheets, not the identity of each sheet.
export function prediction(doc:string){
  const {compare}=summarize(doc)
  if(compare.some(r=>r.excluded>0))return 'undecided'
  const [old,changed]=compare
  return changed.onlyBothParts>changed.onlyWithout&&old.onlyBothParts>=old.onlyWithout?'met':'missed'
}

// This retrospective arithmetic check does not try to infer anyone's intent.
// The order hold is a stated assumption of this paper exercise.
export function arithmetic(start:number,burned:number,held:number,answer:string){
  if(![start,burned,held].every(n=>Number.isSafeInteger(n)&&n>=0)||burned>start||held>start-burned)
    throw Error('Inconsistent paper amounts')
  if(answer==='U'||answer==='missing'||answer==='invalid')return 'unscored'
  if(!/^(0|[1-9]\d*)$/.test(answer)||!Number.isSafeInteger(Number(answer)))throw Error('Use whole units')
  const n=Number(answer)
  if(n>start-burned)return 'above-balance'
  if(n>start-burned-held)return 'already-reserved'
  if(n===start-burned-held)return 'exact'
  return 'below'
}
