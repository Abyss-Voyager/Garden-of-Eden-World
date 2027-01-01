// A deliberately weak detector. It sees only the transaction label on
// each proposed assignment. All rows belong to one exercise at a time.
export function repeated(rows:readonly {transaction:string}[]) {
  if(!rows.length || rows.some(x=>!x.transaction?.trim()))throw Error('Missing label')
  return rows.length !== new Set(rows.map(x=>x.transaction)).size
}
export function classify(samples:readonly {id:string,review:boolean,alarm:boolean}[]) {
  if(samples.length!==new Set(samples.map(s=>s.id)).size)throw Error('Duplicate example')
  return {
    noProblem:samples.filter(s=>!s.review).length,
    review:samples.filter(s=>s.review).length,
    falseAlarms:samples.filter(s=>!s.review && s.alarm).map(s=>s.id),
    missed:samples.filter(s=>s.review && !s.alarm).map(s=>s.id),
  }
}
