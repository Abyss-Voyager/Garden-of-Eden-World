// Read the saved exercises only. No network, wallets or model requests.
// Matching numbers and links are not a review of the words surrounding them.
import {expect,test} from 'bun:test'
import {readFileSync} from 'node:fs'
import {dirname,join,relative} from 'node:path'
import {observations} from '../../integrations/packed'

const base=join(import.meta.dir,'../..')
const read=(file:string)=>readFileSync(join(base,file),'utf8')
const ids=[...new Set(read('research/outcomes/replay/languages/questions.tsv')
  .trimEnd().split('\n').slice(1).map(r=>r.split('\t')[0]))]
if(ids.length!==15||!ids.every(id=>/^(?:[a-z]{2}|zh-Han[st])$/.test(id)))throw Error('Check reading editions')

const destinations={
  missing:['research/outcomes/missing.md','research/outcomes/少一張紙.md'],
  replay:['research/conditions/replay.md','research/conditions/只換兩行.md'],
  followup:['research/outcomes/replay/languages/followup.md','research/outcomes/replay/languages/換個位置.md'],
  one:['research/outcomes/one.md','research/outcomes/解了幾題.md'],
  quiz:['research/outcomes/replay/languages/try.md','research/outcomes/replay/languages/先玩八題.md'],
  contract:['governance/core-contract.md','社區規則/伊甸園核心智能合約草案.md'],
  balance:['governance/bounties/balance-check.md','社區規則/尾款反例試算.md'],
  compute:['governance/bounties/compute.md','社區規則/算力借到了嗎.md'],
  other:['integrations/other-garden.md','integrations/另一座果園.md'],
  packed:['integrations/packed.md','integrations/同樣四個字.md'],
  study:['research/conditions/README.md','research/conditions/繁體中文.md']
}
type Page=keyof typeof destinations
const page=(id:string,key:Page)=>id==='en'?destinations[key][0]:id==='zh-Hant'?destinations[key][1]:'translations/'+id+'/'+key+'.md'
function table(id:string,key:Page){
  return read(page(id,key)).split('\n').filter(l=>l.startsWith('|')&&!/^\|[ :|-]+\|$/.test(l))
    .map(l=>l.split('|').slice(1,-1).map(c=>c.replaceAll('**','').replaceAll('\x60','').trim()))
}
function links(doc:string){
  const body=read(doc).replace(/<!--[\s\S]*?-->/g,'')
  return new Set([...body.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)]
    .map(m=>m[1]).filter(s=>!s.includes(':')).map(s=>join(dirname(doc),decodeURI(s))))
}

test('each reading guide leads directly to the trial, exercise, draft and evidence',()=>{
  const all=links('translations/README.md')
  const front=links('README.md')
  for(const id of ids){
    const guide='translations/'+id+'/guide.md'
    expect(all.has(guide)).toBe(true)
    expect(all.has(page(id,'one'))).toBe(true)
    const landing=id==='en'?front:links('translations/'+id+'/README.md')
    expect(landing.has(guide)).toBe(true)
    expect(landing.has(page(id,'one'))).toBe(true)
    const routes=links(guide)
    for(const key of Object.keys(destinations) as Page[]){
      expect(routes.has(page(id,key)),relative(dirname(guide),page(id,key))).toBe(true)
    }
    expect([...routes].filter(p=>p.endsWith('.png')).length).toBe(6)
  }
})

test('all editions preserve eight cash snapshots and nine separate exchange outcomes',()=>{
  const cash=read('governance/bounties/settlement-examples.csv').trimEnd().split('\n').slice(1)
    .map(line=>line.split(',')).map(row=>[row[0],...row.slice(4)])
  const orders=read('governance/bounties/examples/resource-orders.csv').trimEnd().split('\n').slice(1)
    .map(line=>line.split(','))
  const equipment=Array.from('ABCDEFGHI',name=>{
    const rows=orders.filter(r=>r[0]===name)
    const sum=(status:string)=>rows.filter(r=>r[6]===status).reduce((n,r)=>n+Number(r[2]),0)
    return [name,...[50+sum('cancelled'),sum('open'),sum('confirmed')].map(String)]
  })
  for(const id of ids){
    const snapshots=table(id,'balance').filter(c=>c.length===6&&/^\d+$/.test(c[1]))
    expect(snapshots.map(r=>[r[0].match(/[A-H]/)?.[0],...r.slice(1)]),id).toEqual(cash)
    const units=table(id,'compute').filter(c=>c.length===5&&/^\d+$/.test(c[2]))
    expect(units.map(r=>[r[0],...r.slice(2)]),id).toEqual(equipment)
  }
})

test('every edition shows the two tasks separately and keeps both answer keys',()=>{
  const rows=observations(read('integrations/engine-words.csv'))
  const label=(k:string)=>k==='-'?'—':k
  for(const id of ids){
    expect(table(id,'one').slice(1).map(r=>r.join('')),id).toEqual([
      'T❌❌0','P✅❌1','S✅❌1','R❌✅1','B✅✅2'
    ])
    expect(table(id,'other').slice(1),id).toEqual(rows.map(r=>[label(r.kept),String(r.count),r.time]))
    expect(table(id,'packed').slice(1),id).toEqual(rows.map(r=>[label(r.kept),String(r.count),String(r.alternate)]))
  }
})


test('four cards and a sequence of versions preserve the agreed examples in every edition',()=>{
  for(const id of ids){
    const cases=table(id,'missing')
    expect(cases.slice(1,5).map(r=>r.slice(1).join('')),id).toEqual(['400','040','040','004'])
    expect(cases.slice(6).map(r=>r.slice(1).join('')),id).toEqual(['20','21','22'])
    const paper=read(page(id,'missing'))
    expect(paper.includes('210')).toBe(true)
    expect(paper.split('<details>').length).toBe(2)
  }
})

test('the same number of changed rows can hide different magnitudes in every edition',()=>{
  const parse=(s:string)=>Number(s.replace(/[^0-9]/g,''))
  for(const id of ids){
    const rows=table(id,'replay').slice(1)
    expect(rows.map(r=>r.slice(1).map(parse)),id).toEqual([
      [0,0,303,50000004],[2,73,228,49999998],[39,36,228,49999998],
      [42,33,228,50000002],[0,0,303,50000004],[0,0,303,50000004]
    ])
    const paper=read(page(id,'replay'))
    const normalized=paper.replace(/[ ,\u202f.]/g,'')
    for(const value of ['2193','2199','311733','311739','45911','2163']){
      expect(normalized.includes(value),id+' '+value).toBe(true)
    }
    expect(links(page(id,'replay')).has('research/conditions/second-approach.ts')).toBe(true)
  }
})


import {card,summarize} from './replay/languages/endings'
test('all reader editions use the same fixed wording we gave the model',()=>{
  const root='research/outcomes/replay/languages/'
  const records=read(root+'endings-inputs.tsv').trimEnd().split('\n').slice(1).map(line=>line.split('\t'))
  const {plain,hint}=summarize(read(root+'endings.tsv'))
  for(const id of ids){
    const file=page(id,'followup')
    const doc=read(file)
    const [,question,open,failed,received]=records.find(row=>row[0]===id)!
    expect(card(doc),id).toEqual({question,items:{open,failed,received}})
    const r=table(id,'followup')
    expect(r.slice(1,5).map(row=>[row[0],...row.slice(2)]),id).toEqual([
      ['A','W8','0','8','0'],['B','W8','7','7','6'],['C','Z1','0','8','0'],['D','Z1','6','3','1']
    ])
    expect(r.slice(6).map(row=>row.slice(1).map(Number)),id).toEqual([[165,7,4,4],[292,2,3,3]])
    const paths=links(file)
    for(const path of [root+'endings-plan.md',root+'endings.tsv',page(id,'balance')])expect(paths.has(path),id).toBe(true)
    expect(doc.match(/\b\d+\/(?:60|30)\b/g),id).toEqual([
      plain.correct+'/60',hint.correct+'/60'
    ])
    const suffix=doc.split('\n\n').at(-1)!.replace(/\]\([^)]+\)/g,'')
    expect(suffix.match(/\d+/g)?.map(Number),id).toEqual([15,plain.correct,60,hint.correct,60,
      plain.sheets-plain.complete,hint.sheets-hint.complete,30-hint.unpaired])
    const cash=table(id,'balance').filter(c=>c.length===6&&/^\d+$/.test(c[1]))
    const route=cash.filter(c=>/^[^A-H]*[EH]/.test(c[0])).map(row=>row.slice(3,5))
    expect(route,id).toEqual([['100','0'],['0','100']])
  }
})

import {summarize as clarification} from './replay/languages/clarification'

const availablePage=(id:string)=>id==='en'?'research/outcomes/reserved.md'
  :id==='zh-Hant'?'research/outcomes/剩下的七十枚.md':'translations/'+id+'/reserved.md'
const notepad=(id:string)=>id==='en'?'research/outcomes/field-note.md'
  :id==='zh-Hant'?'research/outcomes/留一筆.md':'translations/'+id+'/note.md'

test('the first answer opens before the second question and readers can keep a private note',()=>{
  for(const id of ids){
    const first=page(id,'one')
    const lesson=read(first).split('\n## ')[0]
    expect(lesson.split('<details>'),id).toHaveLength(2)
    const [question,solution]=lesson.split('<details>')
    expect(question.trimEnd().split('\n').at(-1)).toMatch(/^\*\*.+\*\*$/)
    const [answers,slip]=solution.split('</details>')
    expect(answers,id).toMatch(/\*\*1\*\*[\s\S]+\*\*0\*\*/)
    expect(slip.split('＿＿'),id).toHaveLength(4)
    for(const doc of [notepad(id),availablePage(id),'translations/'+id+'/guide.md']){
      expect(links(first).has(doc),first+' to '+doc).toBe(true)
      expect(slip.includes(']('+relative(dirname(first),doc)+')'),id).toBe(true)
    }
    const followup=read(page(id,'followup')).split('</details>')[0]
    expect(followup.includes('⏱️'),id).toBe(true)
  }
})

test('a reservation is distinct from what remains. Readers see the actual trial counts',()=>{
  const base='research/outcomes/replay/languages/'
  const results=clarification(read(base+'clarification.tsv')).perVariant
  const rows=results.map(r=>[r.printed,r.changed])
  const changed=results.reduce((n,r)=>n+r.different,0)
  const total=results.reduce((n,r)=>n+r.repeats,0)
  const answers=read(base+'clarification.tsv').trimEnd().split('\n').slice(1).map(r=>r.split('\t'))
  const high=answers.filter(r=>Number(r[5])>(['B4','G2'].includes(r[4])?100:90)-30).length
  expect([changed,total,high,answers.length]).toEqual([51,60,44,480])
  const nums=(s:string)=>(s.match(/\d+/g)??[]).map(Number)
  for(const id of ids){
    const doc=availablePage(id)
    const guide='translations/'+id+'/guide.md'
    expect(links(guide).has(doc),id).toBe(true)
    for(const p of [guide,notepad(id),page(id,'compute'),base+'clarification-plan.md',base+'clarification.tsv'])
      expect(links(doc).has(p),doc+' to '+p).toBe(true)
    const raw=read(doc)
    const [front,answer]=raw.split('<details>')
    expect(front,id).toContain('100')
    expect(front,id).toContain('90')
    const back=answer.split('</details>')[0]
    expect(nums(back).sort((a,b)=>a-b),id).toEqual([20,40,50,60,70,90])
    const cells=raw.split('\n').filter(l=>l.startsWith('|')).slice(2)
      .map(l=>l.split('|').slice(-3,-1).map(x=>Number(x.trim())))
    expect(cells,id).toEqual(rows)
    const suffix=raw.slice(raw.lastIndexOf('|')+1)
    for(const n of [changed,total,high,answers.length])expect(nums(suffix).includes(n),id+' '+n).toBe(true)
  }
})

test('leave room for both outcomes under both starting balances, then return to the guide',()=>{
  for(const id of ids){
    const form=read(availablePage(id)).split('<details>')[0]
    expect(form.split('＿＿').length,id).toBe(5)
    expect(form.split(/^📝 /m).slice(1).map(r=>r.trim().replace(/\s/g,'')),id)
      .toEqual(['100①＿＿②＿＿','90①＿＿②＿＿'])
    expect(links(notepad(id)).has('translations/'+id+'/guide.md'),id).toBe(true)
  }
})
