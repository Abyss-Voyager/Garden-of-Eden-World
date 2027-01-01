// A targeted comparison selected AFTER the 216 sheets. It sends no requests.
import {original, type Entry, type Form} from './design'

const variants = ['A','B','C','D'] as const
type Variant = typeof variants[number]
export const rounds = ['ABDC','BCAD','CDBA','DACB','ABDC','BCAD','CDBA','DACB']

export function layout(v:Variant): Entry[] {
  const start = original('zh-Hant')
  const moved = v==='B' || v==='D'
  const recoded = v==='C' || v==='D'
  // Shift the first item to immediately after item 4. The other
  // seven items retain their relative order. Keep all codes unique.
  const items = moved ? [1,2,3,4,0,5,6,7].map(i=>start[i]) : start
  return items.map(({item,code})=>({
    item,code: !recoded ? code : item===5 ? 'Z1' : item===2 ? 'W8' : code
  }))
}

export const sheets=rounds.flatMap((sequence,i)=>
  Array.from(sequence,(letter,j)=>{
    const variant=letter as Variant
    const form:Form={sheet:'T'+String(i*4+j+1).padStart(2,'0'),
      language:'zh-Hant',block:i+1,rotation:0,arm:'original',items:layout(variant)}
    return {form,variant}
  })
)

export function checkTable(raw:string){
  const [header,...lines]=raw.trimEnd().split(/\r?\n/)
  if(header!=='sheet\tround\tvariant\tposition\tcode\titem\tresponse' || lines.length!==sheets.length*8)
    throw Error('Preserve all 256 slots including missing or invalid responses')
  const rows=sheets.flatMap(({form,variant},i)=>form.items.map(({item,code},j)=>{
    const cells=lines[8*i+j].split('\t')
    if(cells.length!==7 || cells.slice(0,6).join('\t')!==[form.sheet,form.block,variant,j+1,code,item].join('\t'))
      throw Error('Unexpected comparison row')
    const response=cells[6]
    if(!['Y','N','U','C','missing','invalid'].includes(response))throw Error('Unexpected label')
    return {variant,item,response}
  }))
  return variants.map(variant=>{
    const answers=rows.filter(x=>x.variant===variant && x.item===5).map(x=>x.response)
    const count=(label:string)=>answers.filter(x=>x===label).length
    return {variant,U:count('U'),N:count('N'),Y:count('Y'),C:count('C'),
      missing:count('missing'),invalid:count('invalid')}
  })
}
