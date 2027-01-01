import {test,expect} from 'bun:test'
import {readResults,summary,compare,counts} from './replay/languages/analysis'
import {forms} from './replay/languages/design'

// Synthetic controls are never saved as model responses.
function mock(label:(sheet:string,index:number)=>string){
  const header='sheet\tlanguage\tarm\tblock\trotation\tposition\tcode\titem\tresponse'
  return [
    header,...forms().flatMap(f=>f.items.map((v,i)=>[
      f.sheet,f.language,f.arm,f.block,f.rotation,i+1,v.code,v.item,label(f.sheet,i)
    ].join('\t')))
  ].join('\n')
}

test('a whole sheet of the same answer stays constant, even where the answer is wrong',()=>{
  const rows=readResults(mock(()=>'N'))
  const r=summary(rows)
  expect(r.prompts).toBe(63)
  expect(r.overall).toEqual({matched:432,different:1296,invalid:0,missing:0})
  expect(r.original.matched).toBe(48)
  for(const b of r.blocks)expect(b.different).toBe(384)
  expect(r.identical).toEqual({same:504,changed:0,insufficient:0})
  expect(r.baselines).toEqual({same:96,changed:0,insufficient:0})
  expect(r.byCodes).toEqual(r.baselines)
  expect(r.byOrder).toEqual(r.baselines)
  expect(r.changesByEditionAndItem).toEqual({same:32,changed:0,insufficient:0})
})

test('a missing or unreadable response cannot turn into a disagreement',()=>{
  const all=readResults(mock((sheet,i)=>sheet==='025'&&i===0?'invalid':i===0&&sheet==='029'?'missing':'N'))
  const r=summary(all)
  expect(r.identical).toEqual({same:504,changed:0,insufficient:0})
  expect(r.baselines).toEqual({same:95,changed:0,insufficient:1})
  expect(r.overall).toEqual({matched:432,different:1294,invalid:1,missing:1})
  expect(compare(all.slice(0,1),'prompt').insufficient).toBe(1)
  expect(counts([])).toEqual({matched:0,different:0,missing:0,invalid:0})
})

test('changing just the first baseline changes one pair and one rotation series',()=>{
  const r=summary(readResults(mock((sheet,i)=>sheet==='025'&&i===0?'Y':'N')))
  expect(r.identical.changed).toBe(1)
  expect(r.baselines.changed).toBe(1)
  expect(r.byOrder.changed).toBe(1)
  expect(r.byCodes.changed).toBe(0)
  expect(r.changesByEditionAndItem.changed).toBe(1)
})

test('missing rows, extra attempts, replacements and shifted codes fail the design check',()=>{
  const text=mock(()=>'N')
  const lines=text.split('\n')
  expect(()=>readResults(lines.slice(0,-1).join('\n'))).toThrow()
  expect(()=>readResults(text+'\n'+lines[1])).toThrow()
  expect(()=>readResults(text.replace('\tW8\t','\tP9\t'))).toThrow()
  expect(()=>readResults(mock(()=>'maybe'))).toThrow()
  expect(()=>readResults(text.replace('\tN\n','\t\n'))).toThrow()
})

test('216 new sheets follow the saved order and keep original replays separate', async()=>{
  const rows=readResults(await Bun.file(new URL('./replay/languages/repeated.tsv',import.meta.url)).text())
  const r=summary(rows)
  expect(r.overall).toEqual({matched:1611,different:117,missing:0,invalid:0})
  expect(r.original).toEqual({matched:163,different:29,missing:0,invalid:0})
  expect(r.blocks.map(c=>[c.matched,c.different])).toEqual([[478,34],[484,28],[486,26]])
  expect(r.items.map(c=>c.different)).toEqual([0,1,0,51,56,9,0,0])
  expect(r.prompts).toBe(63)
  expect(r.identical).toEqual({same:475,changed:29,insufficient:0})
  expect(r.baselines).toEqual({same:95,changed:1,insufficient:0})
  expect(r.byOrder).toEqual({same:86,changed:10,insufficient:0})
  expect(r.byCodes).toEqual({same:84,changed:12,insufficient:0})
  for (const [language,item,answer] of [['zh-Hant',5,'N'],['de',4,'Y'],['th',5,'N']] as const){
    const asked=rows.filter(s=>s.form.arm==='original' && s.form.language===language && s.item===item)
    expect(asked.map(s=>s.response)).toEqual(Array(8).fill(answer))
    expect(counts(asked).different).toBe(8)
  }
  const example=rows.filter(s=>['154','158'].includes(s.form.sheet) && s.item===5)
  expect(example.map(s=>[s.form.language,s.response,s.expected])).toEqual([['zh-Hant','U','U'],['zh-Hant','N','U']])
  expect(example[0].prompt).toBe(example[1].prompt)
})

test('within the rotation experiment, compare like questions in pairs and keep original replays separate', async()=>{
  const table=(file:string)=>Bun.file(new URL('./replay/languages/'+file,import.meta.url)).text()
  const all=readResults(await table('repeated.tsv'))
  const [header,...saved]=(await table('pairs.tsv')).trimEnd().split('\n')
  expect(header.split('\t')).toEqual([
    'edition','item','key','original_different','original_total','rotated_different','rotated_total',
    'same_sheet_disagree','same_sheet_pairs','order_disagree','order_pairs','code_disagree','code_pairs'
  ])
  const report:string[]=[]
  for(const id of ['en','zh-Hant','de','th'])for(let item=1;item<=8;item++){
    const rows=all.filter(x=>x.item===item&&x.form.language===id)
    const original=rows.filter(x=>x.form.arm==='original')
    const rotated=rows.filter(x=>x.form.arm!=='original')
    const usable=rows.filter(x=>['Y','U','N','C'].includes(x.response))
    // A missing response would require new denominators, even for the same form.
    expect(usable.length).toBe(rows.length)
    const exact=[0,0],order=[0,0],codes=[0,0]
    function pair(group:number[],different:boolean){group[1]++;if(different)group[0]++}
    for(const [i,a] of rotated.entries())for(const b of rotated.slice(i+1)){
      const changed=a.response!==b.response
      if(a.prompt===b.prompt)pair(exact,changed)
      if(a.form.arm===b.form.arm&&a.form.block===b.form.block){
        pair(a.form.arm==='order'?order:codes,changed)
      }
    }
    // 6 baseline copies, 14 other prompts with 3 copies each.
    // In each arm there are 3 blocks of 8 layouts. Pairs reuse answers.
    expect([exact[1],order[1],codes[1]]).toEqual([15+14*3,3*28,3*28])
    report.push([id,item,rows[0].expected,counts(original).different,original.length,
      counts(rotated).different,rotated.length,...exact,...order,...codes].join('\t'))
  }
  expect(report).toEqual(saved)
  expect(report.filter(s=>s.split('\t')[7]!=='0')).toHaveLength(7)
  expect(report.find(s=>s.startsWith('zh-Hant\t5\t'))).toBe('zh-Hant\t5\tU\t8\t8\t10\t48\t17\t57\t31\t84\t27\t84')
  expect(report.find(s=>s.startsWith('th\t5\t'))).toBe('th\t5\tU\t8\t8\t26\t48\t8\t57\t46\t84\t46\t84')
})
