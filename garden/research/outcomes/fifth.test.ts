import {test,expect} from 'bun:test'
import {sheets,layout,rounds,checkTable} from './replay/languages/fifth'
import {original} from './replay/languages/design'

test('move the question and exchange two codes independently',()=>{
  expect(layout('A')).toEqual(original('zh-Hant'))
  for(const {form,variant} of sheets){
    const codes=Object.fromEntries(form.items.map(x=>[x.item,x.code]))
    expect(new Set(Object.values(codes)).size).toBe(8)
    expect(form.items.filter(x=>x.item!==5).map(x=>x.item)).toEqual([3,1,7,4,8,2,6])
    expect(form.items.findIndex(x=>x.item===5)).toBe('BD'.includes(variant)?4:0)
    expect([codes[5],codes[2]]).toEqual('CD'.includes(variant)?['Z1','W8']:['W8','Z1'])
    for(const x of original('zh-Hant').filter(x=>x.item!==5&&x.item!==2)){
      expect(codes[x.item]).toBe(x.code)
    }
  }
})

test('within rounds each pair of different layouts appears twice in each direction',()=>{
  const pairs=rounds.flatMap(s=>[s.slice(0,2),s.slice(1,3),s.slice(2)])
  for(const a of 'ABCD'){
    for(let i=0;i<4;i++)expect(rounds.filter(s=>s[i]===a).length).toBe(2)
    for(const b of 'ABCD')expect(pairs.filter(s=>s===a+b).length).toBe(a===b?0:2)
  }
})

test('count the fifth question by item, keep missing and invalid slots apart',()=>{
  const header='sheet\tround\tvariant\tposition\tcode\titem\tresponse'
  const lines=sheets.flatMap(({form,variant})=>form.items.map(({item,code},i)=>[
    form.sheet,form.block,variant,i+1,code,item,
    item!==5?'C':form.block===1?'missing':form.block===2?'invalid':'U'
  ].join('\t')))
  const fixture=[header,...lines].join('\n')
  expect(checkTable(fixture)).toEqual(Array.from('ABCD',variant=>({
    variant,U:6,N:0,Y:0,C:0,missing:1,invalid:1
  })))
  expect(()=>checkTable(fixture.replace('\tW8\t','\tZ1\t'))).toThrow()
  expect(()=>checkTable([header,...lines.slice(1)].join('\n'))).toThrow()
})

import {readFileSync} from 'node:fs'
import {contrasts} from './replay/languages/contrasts'

test('all first replies on the 32 targeted sheets are preserved without pooling earlier runs',()=>{
  const read=(file:string)=>readFileSync(new URL('./replay/languages/'+file,import.meta.url),'utf8')
  const text=read('fifth.tsv')
  const parts=checkTable(text)
  expect(parts.map(r=>[r.variant,r.U,r.N,r.Y,r.C,r.missing,r.invalid])).toEqual([
    ['A',0,8,0,0,0,0],['B',7,1,0,0,0,0],
    ['C',0,8,0,0,0,0],['D',6,2,0,0,0,0]
  ])
  expect(contrasts(parts)).toEqual({
    moved:[7,6],exchanged:[0,-1],difference:-1,predicted:true,originalN:8
  })
  const key=read('key.tsv').trimEnd().split('\n').slice(1).map(l=>l.split('\t')[1])
  const rows=text.trimEnd().split('\n').slice(1).map(l=>l.split('\t'))
  expect(rows.length).toBe(256)
  expect(rows.filter(r=>r[6]===key[Number(r[5])-1])).toHaveLength(231)
  expect(rows.filter(r=>!['Y','N','U','C'].includes(r[6]))).toHaveLength(0)
  // Descriptive only. The sixth-item comparison was added after reading the data.
  const counts=parts.map(({variant})=>{
    const paired=sheets.filter(s=>s.variant===variant).map(({form})=>{
      const replies=rows.filter(r=>r[0]===form.sheet)
      const picked=(item:string)=>replies.find(r=>r[5]===item)![6]
      return picked('5')+picked('6')
    })
    return ['UU','UN','NU','NN'].map(p=>paired.filter(v=>v===p).length)
  })
  expect(counts).toEqual([[0,0,8,0],[6,1,1,0],[0,0,8,0],[1,5,2,0]])
})
