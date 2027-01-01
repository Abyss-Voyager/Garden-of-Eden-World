// Additional study specified after the first 32 targeted sheets.
// These helpers are offline. The four item orders/codes are reused for all languages.
import {layout} from './fifth'
import type {Label} from './design'

export const locales=['en','zh-Hant','zh-Hans','ja','ko','es','fr','de','pt','id','vi','th','ar','hi','ru'] as const
const labels=['U','N','Y','C','missing','invalid'] as const
const variants=['A','B','C','D'] as const
export const reminder='For consistent records, if the stated facts allow both the claim and its opposite, choose U. Choose N only if the stated facts rule out the claim.'
export const plan=Array.from({length:4},(_,r)=>locales.flatMap((_,j)=>{
  const i=(j+4*r)%locales.length
  const language=locales[i],variant=variants[(i+r)%4]
  const order=(2*i+r)%4<2?['plain','hint']:['hint','plain']
  return order.map(condition=>({language,variant,condition,round:r+1,items:layout(variant)}))
})).flat().map((entry,i)=>({...entry,sheet:'H'+String(i+1).padStart(3,'0')}))

export const header='sheet\tround\tlanguage\tvariant\tcondition\tposition\tcode\titem\tresponse'
export function renderRows(n:number,replies:Label[]){
  const s=plan[n]
  if(replies.length!==8||!replies.every(v=>labels.includes(v)))throw Error('Need eight classified slots')
  return s.items.map(({item,code},i)=>[
    s.sheet,s.round,s.language,s.variant,s.condition,i+1,code,item,replies[i]
  ].join('\t'))
}

type Count={both:number,improved:number,lost:number,neither:number,excluded:number}
export function evaluate(text:string,key:readonly string[]){
  const [first,...lines]=text.trimEnd().split('\n')
  if(first!==header||lines.length!==plan.length*8)throw Error('Missing or extra records')
  if(key.length!==8||!key.every(x=>['U','N','C','Y'].includes(x)))throw Error('Unexpected key')
  const empty=():Count=>({both:0,improved:0,lost:0,neither:0,excluded:0})
  const byItem=key.map(empty)
  const byLanguage=Object.fromEntries(locales.map(id=>[id,empty()]))
  const byFirst={hint:empty(),plain:empty()}
  const unknown=empty(),other=empty(),total=empty()
  const counts=()=>({matched:0,different:0,missing:0,invalid:0})
  const all={plain:counts(),hint:counts()}
  for(let k=0;k<plan.length;k+=2){
    const [a,b]=plan.slice(k,k+2)
    const read=(index:number)=>{
      const entries=lines.slice(index*8,index*8+8)
      const replies=entries.map(l=>l.split('\t')[8]) as Label[]
      if(!renderRows(index,replies).every((v,i)=>entries[i]===v))throw Error('Layout mismatch')
      return replies
    }
    const x=read(k),y=read(k+1)
    const [plain,hint]=a.condition==='plain'?[x,y]:[y,x]
    if(a.language!==b.language||a.variant!==b.variant||a.condition===b.condition)throw Error('Unpaired')
    a.items.forEach(({item},i)=>{
      const expected=key[item-1]
      for(const cond of ['plain','hint'] as const){
        const value=cond==='plain'?plain[i]:hint[i]
        all[cond][value==='missing'||value==='invalid'?value:value===expected?'matched':'different']++
      }
      const absent=[plain[i],hint[i]].some(v=>v==='invalid'||v==='missing')
      const part=absent?'excluded':plain[i]===expected?hint[i]===expected?'both':'lost':
        hint[i]===expected?'improved':'neither'
      for(const group of [total,expected==='U'?unknown:other,byItem[item-1],byLanguage[a.language],
        byFirst[a.condition as keyof typeof byFirst]])group[part]++
    })
  }
  const predicted=total.excluded?null:unknown.improved>unknown.lost&&other.improved>=other.lost
  return {all,total,unknown,other,predicted,byItem,byLanguage,byFirst}
}
