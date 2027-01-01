// Offline comparison of three endings. A sheet has three different answers.
// Neither this module nor its tests send requests, publish notes or handle funds.
import {locales,reminder} from './reminder'
import type {Label} from './design'

export const directions='For each coded case below, classify the answer to the same question using only the facts in that case. Treat the cases separately. Use Y for yes, N for no, U for insufficient evidence and C for conflicting records. Return only one JSON object mapping each of the three codes to a single letter. No explanation.'
export const cases=['open','failed','received'] as const
export const key={open:'U',failed:'N',received:'Y'} as const
const arrangements=[['open','failed','received'],['received','open','failed']] as const
const codes=['B4','G2','W8']
const count=(size:number)=>Array.from({length:size},(_,i)=>i)
export const runs=arrangements.flatMap((order,side)=>locales.flatMap((_,j)=>{
  const index=(j+7*side)%locales.length
  const sequence=(index+side)%2?'HPPH':'PHHP'
  return Array.from(sequence,(kind,i)=>({
    language:locales[index],order,layout:side+1,step:i+1,kind:kind==='P'?'plain':'hint'
  }))
})).map((s,i)=>({...s,sheet:'K'+String(i+1).padStart(3,'0')}))
export type Run=typeof runs[number]

export function card(text:string){
  // Read only the question and the first three list items before the answer flap.
  const front=text.split('<details>')[0].split('\n')
  const title=front.findIndex(line=>line.startsWith('## '))
  if(title<0)throw Error('No exercise heading')
  const [stem,...bullets]=front.slice(title+1).filter(line=>line.trim())
  if(!stem?.includes('100')||!stem.includes('70')||bullets.length!==3)throw Error('Missing question')
  const items=bullets.map((line,i)=>{
    const icon=['📭','↩️','📬'][i]
    if(!line.startsWith('- '+icon)||!line.includes('30'))throw Error('Unexpected clue')
    return line.slice(2+icon.length).trim()
  })
  const question=stem.replaceAll('**','')
  if([question,...items].some(x=>!x||/[<>]|https?:/.test(x)))throw Error('Unexpected text')
  return {question,items:Object.fromEntries(cases.map((k,i)=>[k,items[i]]))}
}

export function request(run:Run,source:ReturnType<typeof card>){
  const clues=Object.fromEntries(run.order.map((k,i)=>[codes[i],source.items[k]]))
  return [directions,...(run.kind==='hint'?[reminder]:[]),source.question,JSON.stringify(clues)].join('\n')
}

const valid=['Y','N','U','C']
export function parseAnswer(text:string):Label[]{
  const three=(v:Label)=>codes.map(()=>v)
  if(!text.trim())return three('missing')
  let doc
  try{doc=JSON.parse(text)}catch{return three('invalid')}
  if(!doc||typeof doc!=='object'||Array.isArray(doc)||text.includes('\\')||
    Object.keys(doc).some(k=>!codes.includes(k))||(text.match(/"[^"]*"\s*:/g)??[]).length!==Object.keys(doc).length)
    return three('invalid')
  return codes.map(k=>!Object.hasOwn(doc,k)?'missing':valid.includes(doc[k])?doc[k]:'invalid')
}

export const head='sheet\tlanguage\tlayout\tstep\tcondition\tcode\tcase\tanswer'
export function lines(s:Run,labels:Label[]){
  if(labels.length!==3||!labels.every(k=>[...valid,'missing','invalid'].includes(k)))throw Error('Three answers required')
  return s.order.map((k,i)=>[s.sheet,s.language,s.layout,s.step,s.kind,codes[i],k,labels[i]].join('\t'))
}
export function summarize(text:string){
  const [first,...entries]=text.trimEnd().split('\n')
  if(first!==head||entries.length!==runs.length*3)throw Error('Unexpected number of entries')
  const labels=runs.map((s,i)=>{
    const rows=entries.slice(i*3,i*3+3)
    const replies=rows.map(line=>line.split('\t')[7]) as Label[]
    if(lines(s,replies).some((r,j)=>r!==rows[j]))throw Error('Check sheet and slot order')
    return replies
  })
  function summarizeOne(kind:string){
    const rows=runs.map((s,i)=>({s,replies:labels[i]})).filter(x=>x.s.kind===kind)
    const complete=rows.filter(({replies})=>replies.every(k=>valid.includes(k)))
    const correct=complete.filter(({s,replies})=>replies.every((v,i)=>v===key[s.order[i]])).length
    const missing=rows.flatMap(x=>x.replies).filter(v=>v==='missing').length
    const invalid=rows.flatMap(x=>x.replies).filter(v=>v==='invalid').length
    const byCase=cases.map(k=>{
      const answers=rows.map(({s,replies})=>replies[s.order.indexOf(k)])
      return [k,...valid.map(v=>answers.filter(x=>x===v).length)]
    })
    let changed=0,unpaired=0
    for(const j of count(rows.length/2)){
      const [a,b]=rows.slice(j*2,j*2+2)
      if(a.s.language!==b.s.language||a.s.layout!==b.s.layout)throw Error('Not a repeat')
      if([...a.replies,...b.replies].some(k=>!valid.includes(k)))unpaired++
      else if(a.replies.some((v,i)=>v!==b.replies[i]))changed++
    }
    return {sheets:rows.length,complete:complete.length,correct,missing,invalid,byCase,changed,unpaired}
  }
  return {plain:summarizeOne('plain'),hint:summarizeOne('hint')}
}
