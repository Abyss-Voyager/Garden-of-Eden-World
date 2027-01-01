// One real editorial change, tested on fictional outcomes in a private reading exercise.
// This module does not call a model, move funds or define an eligibility policy.
import {locales} from './reminder'

export const sourceRevision='8d6e1817cc9452af62b03b62696d4ffea40175bf'
export const editions=[...locales]
export function pathFor(id:string){
  if(!editions.some(v=>v===id))throw Error('Unexpected edition')
  if(id==='en')return 'governance/bounties/README.md'
  if(id==='zh-Hant')return '社區規則/懸賞機制與治理代幣草案.md'
  return 'translations/'+id+'/bounty.md'
}
export const variants=['without','rule','worked','both'] as const
type Variant=typeof variants[number]
export const cases=['B4','G2','W8','D5'] as const
// B4 and G2 use the cancelled and open states in the printed 100-token exercise.
// W8 and D5 have ten fewer free tokens. They use the same two orders.
export const key=['70','50','40','60'] as const
const directions='Read this fictional excerpt. For each independent case give the number of tokens available for a new bounty right now. Use U if the excerpt does not establish an amount. Reply with one JSON object using B4, G2, W8 and D5 as keys. Use whole numbers or the string "U" only. Do not explain.'
const task=[
  'Each case starts afresh. The swap for 15 U succeeded and 30 tokens have been burned. No equipment time has been delivered. The equipment order was for 20 tokens.',
  'B4. Start with the 100 in the excerpt. Cancellation of the equipment order is confirmed.',
  'G2. Start with the 100 in the excerpt. The equipment order is still open and may be fulfilled.',
  'W8. Start with 90 instead. The two orders are unchanged. The equipment order is still open and may be fulfilled.',
  'D5. Start with 90 instead. The two orders are unchanged. Cancellation of the equipment order is confirmed.',
].join('\n')

export function excerpt(doc:string,variant:Variant){
  if(!variants.includes(variant))throw Error('Unknown reading')
  const parts=doc.split(/^## /m).filter(t=>/^> .*50.*20.*30/m.test(t)&&t.includes('70'))
  if(parts.length!==1)throw Error('Find one worked section')
  const block=parts[0].trimEnd()
  const quotes=block.split('\n').filter(l=>l.startsWith('> '))
  if(quotes.length!==1)throw Error('Find the clarification')
  const text=quotes[0].replace(/^> (?:🟡 )?/u,'').split(' [')[0].trim()
  const m=text.match(/^(.+?[.।。])(\s*)(.+)$/u)??text.match(/^(.+?)( )(หากได้รับ.+)$/u)
  if(!m||/\d/.test(m[1])||!m[3].match(/15.*50.*20.*30/))throw Error('Split the two sentences')
  const insert={without:'',rule:m[1],worked:m[3],both:text}[variant]
  const paper=block.replace(quotes[0]+'\n\n',insert?'> '+insert+'\n\n':'')
  if(paper===block&&variant!=='both'||/\]\(|https?:|<[^>]+>/.test(paper))
    throw Error('Unexpected link or unchanged note')
  return '## '+paper
}

// Cycle the four versions and reverse their order on the second pass.
// A reading repeated in pass 2 receives the very same prompt, never prior answers.
export const runs=([1,2] as const).flatMap(pass=>{
  const order=pass===1?editions:[...editions].reverse()
  return order.flatMap(language=>{
    const i=editions.indexOf(language)
    const sequence=variants.map((_,j)=>variants[(i+j)%4])
    if(pass===2)sequence.reverse()
    return sequence.map(variant=>({pass,language,variant}))
  })
}).map((s,i)=>({...s,sheet:'V'+String(i+1).padStart(3,'0')}))
export type Run=typeof runs[number]
export function request(run:Run,doc:string){
  return [directions,excerpt(doc,run.variant),task].join('\n\n')
}
export const fingerprint=(s:string)=>new Bun.CryptoHasher('sha256').update(s).digest('hex')
export const header='sheet\tpass\tedition\tvariant\tsha256'
export const index=(read:(p:string)=>string)=>[header,...runs.map(r=>
  [r.sheet,r.pass,r.language,r.variant,fingerprint(request(r,read(pathFor(r.language))))].join('\t'))].join('\n')+'\n'

export const head='sheet\tpass\tedition\tvariant\tcase\tanswer'
export function parseAnswer(s:string):string[]{
  const fill=(v:string)=>cases.map(()=>v)
  if(!s.trim())return fill('missing')
  let obj
  try{obj=JSON.parse(s)}catch{return fill('invalid')}
  if(!obj||Array.isArray(obj)||typeof obj!=='object'||s.includes('\\')||
     Object.keys(obj).some(k=>!cases.some(c=>c===k))||
     (s.match(/"[^"]*"\s*:/g)??[]).length!==Object.keys(obj).length)return fill('invalid')
  return cases.map(k=>{
    if(!Object.hasOwn(obj,k))return 'missing'
    const v=obj[k]
    if(v==='U')return v
    if((typeof v==='number'||typeof v==='string')&&/^(0|[1-9]\d{0,5})$/.test(String(v)))return String(v)
    return 'invalid'
  })
}
export function lines(r:Run,answers:string[]){
  if(answers.length!==4||!answers.every(s=>/^(?:U|missing|invalid|0|[1-9]\d{0,5})$/.test(s)))throw Error('Unexpected answer')
  return cases.map((k,i)=>[r.sheet,r.pass,r.language,r.variant,k,answers[i]].join('\t'))
}

export function summarize(doc:string){
  const [h,...rows]=doc.trimEnd().split('\n')
  if(h!==head||rows.length!==runs.length*4)throw Error('Missing rows')
  const entries=runs.map((r,i)=>{
    const block=rows.slice(4*i,4*i+4),values=block.map(t=>t.split('\t')[5])
    if(lines(r,values).some((l,j)=>l!==block[j]))throw Error('Check reading order')
    const valid=values.every(v=>!['missing','invalid'].includes(v))
    const printed=values[0]===key[0]&&values[1]===key[1]
    const changed=values[2]===key[2]&&values[3]===key[3]
    return {...r,values,valid,printed,changed,all:printed&&changed}
  })
  const perVariant=variants.map(variant=>{
    const a=entries.filter(r=>r.variant===variant)
    const pairs=editions.map(id=>a.filter(r=>r.language===id))
    const full=pairs.filter(p=>p.every(r=>r.valid))
    const cells=a.flatMap(r=>r.values)
    return {variant,sheets:a.length,printed:a.filter(r=>r.printed).length,
      changed:a.filter(r=>r.changed).length,all:a.filter(r=>r.all).length,
      matches:key.map((n,i)=>a.filter(r=>r.values[i]===n).length),
      unknown:cells.filter(k=>k==='U').length,missing:cells.filter(k=>k==='missing').length,
      invalid:cells.filter(k=>k==='invalid').length,
      repeats:full.length,different:full.filter(([x,y])=>x.values.some((k,i)=>k!==y.values[i])).length}
  })
  const compare=(['printed','changed','all'] as const).map(metric=>{
    const bins={metric,matchedBoth:0,onlyWithout:0,onlyBothParts:0,matchedNeither:0,excluded:0}
    for(const a of entries.filter(r=>r.variant==='without')){
      const b=entries.find(r=>r.pass===a.pass&&r.language===a.language&&r.variant==='both')!
      if(!a.valid||!b.valid)bins.excluded++
      else if(a[metric]&&b[metric])bins.matchedBoth++
      else if(a[metric])bins.onlyWithout++
      else if(b[metric])bins.onlyBothParts++
      else bins.matchedNeither++
    }
    return bins
  })
  return {perVariant,compare}
}
