import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
import {evaluate,header,plan,renderRows,reminder,locales} from './replay/languages/reminder'
import {layout} from './replay/languages/fifth'
import type {Label} from './replay/languages/design'

const file=(s:string)=>readFileSync(new URL('./replay/languages/'+s,import.meta.url),'utf8')
const key=file('key.tsv').trimEnd().split('\n').slice(1).map(r=>r.split('\t')[1] as Label)
const sample=(pick:(item:number,condition:string)=>Label)=>[header,...plan.flatMap((f,i)=>
  renderRows(i,f.items.map(x=>pick(x.item,f.condition))))].join('\n')

test('the extra directions are fixed and each language has four paired layouts',()=>{
  expect(file('reminder-plan.md').split('\n').filter(l=>l.startsWith('> '))).toEqual(['> '+reminder])
  expect(plan).toHaveLength(120)
  expect(new Set(plan.map(s=>s.sheet)).size).toBe(120)
  for(let k=0;k<120;k+=2){
    const [a,b]=plan.slice(k,k+2)
    expect(a.language).toBe(b.language)
    expect(a.variant).toBe(b.variant)
    expect(a.items).toEqual(layout(a.variant))
    expect(b.items).toEqual(a.items)
    expect([a.condition,b.condition].sort()).toEqual(['hint','plain'])
  }
  const first=plan.filter((_,i)=>i%2===0)
  for(const language of locales){
    const cases=first.filter(f=>f.language===language)
    expect(cases.map(x=>x.variant).sort().join('')).toBe('ABCD')
    expect(cases.filter(x=>x.condition==='hint')).toHaveLength(2)
  }
  for(const name of 'ABCD'){
    const cases=first.filter(s=>s.variant===name)
    expect(cases).toHaveLength(15)
    expect([7,8]).toContain(cases.filter(s=>s.condition==='plain').length)
  }
})

test('a net gain can still fail if other answers are lost',()=>{
  const agree=sample(i=>key[i-1])
  const improve=sample((i,c)=>c==='plain'&&key[i-1]==='U'?'N':key[i-1])
  const damage=sample((i,c)=>c==='plain'&&key[i-1]==='U'?'N':c==='hint'&&i===8?'U':key[i-1])
  expect(evaluate(agree,key).predicted).toBe(false)
  expect(evaluate(improve,key).unknown.improved).toBe(180)
  expect(evaluate(improve,key).predicted).toBe(true)
  expect(evaluate(damage,key).other.lost).toBe(60)
  expect(evaluate(damage,key).predicted).toBe(false)
  for(const tag of ['missing','invalid'] as const){
    const partial=sample((i,c)=>i===6&&c==='hint'?tag:key[i-1])
    const result=evaluate(partial,key)
    expect(result.predicted).toBeNull()
    expect(result.all.hint[tag]).toBe(60)
    expect(result.total.excluded).toBe(60)
  }
  expect(()=>evaluate(agree.replace('H001','H002'),key)).toThrow()
  expect(()=>evaluate(agree.replace(/\n[^\n]+$/,''),key)).toThrow()
})

test('the saved cue pairs preserve all gains, losses and partial counts',()=>{
  const text=file('cue.tsv'),result=evaluate(text,key)
  expect(result.all).toEqual({
    plain:{matched:464,different:16,missing:0,invalid:0},
    hint:{matched:466,different:14,missing:0,invalid:0}
  })
  expect(result.unknown).toEqual({both:165,improved:7,lost:4,neither:4,excluded:0})
  expect(result.other).toEqual({both:292,improved:2,lost:3,neither:3,excluded:0})
  expect(result.predicted).toBe(false)

  const replies=text.trimEnd().split('\n').slice(1).map(l=>l.split('\t'))
  const lookup=new Map<string,string>()
  for(const r of replies){
    const k=[r[2],r[3],r[7],r[4]].join('/')
    expect(lookup.has(k)).toBe(false)
    lookup.set(k,r[8])
  }
  const counts=new Map<string,number[]>()
  for(const row of replies.filter(r=>r[4]==='plain')){
    const [,round,lang,layout,,,code,item,plain]=row
    const hint=lookup.get([lang,layout,item,'hint'].join('/'))!
    const expectCode=plan[Number(row[0].slice(1))-1]
    expect(String(expectCode.round)).toBe(round)
    expect(expectCode.items.find(u=>u.item===Number(item))?.code).toBe(code)
    const expected=key[Number(item)-1]
    const half='AC'.includes(layout)?'AC':'BD'
    const type=expected==='U'?'U':'other'
    const group=['all',lang,layout,'q'+item,type==='U'?'unknown':'other',
      'first-'+plan[2*Math.floor((Number(row[0].slice(1))-1)/2)].condition,
      half+'-'+type,layout+'-'+type]
    const column=plain.length>1||hint.length>1?4:(plain===expected?0:1)+(hint===expected?0:2)
    for(const label of group){
      if(!counts.has(label))counts.set(label,[0,0,0,0,0])
      counts.get(label)![column]++
    }
  }
  const lines=file('cue-counts.tsv').trimEnd().split('\n').slice(1)
  expect(lines).toHaveLength(counts.size)
  for(const line of lines){
    const [,label,...nums]=line.split('\t')
    expect(counts.get(label),label).toEqual(nums.map(Number))
    counts.delete(label)
  }
  expect(counts.size).toBe(0)
  // The fifth item can move in either direction under the same pair of instructions.
  expect([lookup.get('zh-Hant/B/5/plain'),lookup.get('zh-Hant/B/5/hint')]).toEqual(['U','N'])
  expect([lookup.get('zh-Hant/C/5/plain'),lookup.get('zh-Hant/C/5/hint')]).toEqual(['N','U'])
})
