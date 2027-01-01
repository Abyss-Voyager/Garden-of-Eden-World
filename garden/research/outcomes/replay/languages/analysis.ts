// Read saved sheets only. This file never asks a model or contacts a service.
import {readFileSync} from 'node:fs'
import {forms,packet,type Form,type Label} from './design'

const items = [1,2,3,4,5,6,7,8]
const labels: Label[] = ['Y','N','U','C','missing','invalid']
const isLabel = (x:Label) => x!=='missing' && x!=='invalid'
const load = (name:string) => readFileSync(new URL(name,import.meta.url),'utf8')

function rows(raw:string,header:string){
  const [first,...data] = raw.replace(/\r?\n$/,'').split(/\r?\n/)
  if(first!==header)throw Error('Unexpected columns')
  return data.map((line,i)=>{
    const cells=line.split('\t')
    if(cells.length!==header.split('\t').length || cells.some(s=>!s.trim()))
      throw Error('Incomplete row '+(i+2))
    return cells
  })
}

type Slot = {
  form:Form, prompt:string, position:number, item:number, code:string,
  response:Label, expected:Label
}
export function readResults(data:string):Slot[]{
  const key=rows(load('key.tsv'),'item\texpected\treason')
  if(key.length!==8 || key.some(([i,k],n)=>+i!==n+1 || !/^[YNUC]$/.test(k)))
    throw Error('Check answer key')
  const words=rows(load('questions.tsv'),'language\titem\tquestion')
  const inputs=rows(data,'sheet\tlanguage\tarm\tblock\trotation\tposition\tcode\titem\tresponse')
  const plan=forms()
  if(inputs.length!==plan.length*8)throw Error('Record missing answers as missing slots')
  return plan.flatMap((form,index)=>{
    const text=words.filter(([id])=>id===form.language)
    if(text.some(([,n],i)=>+n!==i+1))throw Error('Unexpected item order')
    // Same instructions on every sheet. Group by the exact ordered questions
    // and their codes, including the two copies at rotation zero.
    const prompt=packet(form,text.map(r=>r[2]))
    return form.items.map(({code,item},i)=>{
      const position=i+1
      const values=inputs[index*8+i]
      const planned=[form.sheet,form.language,form.arm,form.block,form.rotation,position,code,item]
      if(planned.some((v,k)=>String(v)!==values[k]))throw Error('Unexpected slot on '+form.sheet)
      const response=values[8] as Label
      if(!labels.includes(response))throw Error('Unknown label')
      return {form,prompt,item,position,code,response,expected:key[item-1][1] as Label}
    })
  })
}

export function counts(slots:Slot[]){
  const totals={matched:0,different:0,missing:0,invalid:0}
  for(const {response,expected} of slots){
    if(response==='missing'||response==='invalid')totals[response]++
    else if(response===expected)totals.matched++
    else totals.different++
  }
  return totals
}

// Only compare two or more readable labels. "Same" can include repeats of
// a wrong answer. Missing and invalid replies never create a change.
export function compare(slots:Slot[],by:'prompt'|'rotation'|'baseline'|'item'){
  const groups=new Map<string,Slot[]>()
  for(const slot of slots){
    const {form:f,prompt,item}=slot
    if(by==='baseline'&&(f.arm==='original'||f.rotation!==0))continue
    if(by==='rotation'&&f.arm==='original')continue
    const key=JSON.stringify([f.language,item,
      by==='prompt'?prompt:by==='rotation'?[f.block,f.arm]:by==='baseline'?f.block:null])
    if(!groups.has(key))groups.set(key,[])
    groups.get(key)!.push(slot)
  }
  const results={same:0,changed:0,insufficient:0}
  for(const members of groups.values()){
    const answers=members.map(row=>row.response).filter(isLabel)
    if(answers.length<2)results.insufficient++
    else if(new Set(answers).size===1)results.same++
    else results.changed++
  }
  return results
}

export function summary(all:Slot[]){
  const originals=all.filter(x=>x.form.arm==='original')
  const rotated=all.filter(x=>x.form.arm!=='original')
  const grouped=(arm:Form['arm'])=>rotated.filter(x=>x.form.arm===arm)
  return {
    overall:counts(all), original:counts(originals),
    blocks:[1,2,3].map(i=>counts(rotated.filter(x=>x.form.block===i))),
    items:items.map(item=>counts(all.filter(x=>x.item===item))),
    prompts:new Set(all.map(s=>s.prompt)).size,
    identical:compare(all,'prompt'),baselines:compare(rotated,'baseline'),
    byOrder:compare(grouped('order'),'rotation'),
    byCodes:compare(grouped('codes'),'rotation'),
    changesByEditionAndItem:compare(all,'item'),
  }
}
