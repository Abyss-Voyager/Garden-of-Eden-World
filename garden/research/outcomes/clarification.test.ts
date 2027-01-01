import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {
  index,pathFor,runs,editions,variants,request,head,lines,parseAnswer,excerpt,key,summarize
} from './replay/languages/clarification'

const read=(p:string)=>readFileSync(join(import.meta.dir,'../..',p),'utf8')
const root='research/outcomes/replay/languages/'

test('four readings per edition, two copies of each prompt, no answer sheet',()=>{
  expect(index(read)).toBe(read(root+'clarification-inputs.tsv'))
  expect(runs).toHaveLength(120)
  const inputs=runs.map(r=>request(r,read(pathFor(r.language))))
  expect(new Set(inputs).size).toBe(60)
  expect(inputs).toEqual([...inputs].reverse())
  // A leading > marks the printed Markdown quotation.
  for(const value of inputs)expect(value).not.toMatch(/https?:|\.md\)|\.csv|Abyss-Voyager|</)
  for(const edition of editions){
    const doc=read(pathFor(edition))
    const readings=variants.map(v=>excerpt(doc,v))
    const notes=readings.map(s=>s.split('\n').find(l=>l.startsWith('> '))?.slice(2)??'')
    expect(notes[0]).toBe('')
    expect(notes[1]).not.toMatch(/\d/)
    expect(notes[2]).toMatch(/15.*50.*20.*30/)
    expect(notes[3].replace(/\s/g,'')).toBe((notes[1]+notes[2]).replace(/\s/g,''))
    for(const block of readings.slice(1))expect(block.replace(/^> .*\n\n/m,'')).toBe(readings[0])
  }
})

test('the revised example states the order outcomes. Starting with ten fewer changes both answers',()=>{
  const records=read('governance/bounties/examples/resource-orders.csv').trimEnd().split('\n')
    .slice(1).map(s=>s.split(','))
  const available=(n:number,scenario:'B'|'C')=>{
    const orders=records.filter(r=>r[0]===scenario)
    expect(orders.map(r=>r[2])).toEqual(['30','20'])
    expect(orders[0][6]).toBe('confirmed')
    expect(orders[1][6]).toBe(scenario==='C'?'open':'cancelled')
    return String(n-orders.filter(r=>r[6]!=='cancelled').reduce((s,r)=>s+Number(r[2]),0))
  }
  expect([available(100,'B'),available(100,'C'),available(90,'C'),available(90,'B')]).toEqual([...key])
  expect(parseAnswer('{"W8":40,"D5":"60","G2":50,"B4":"70"}')).toEqual([...key])
  expect(parseAnswer('{"B4":70,"G2":"U","W8":-1}')).toEqual(['70','U','invalid','missing'])
  for(const s of ['{"B4":70,"B4":50}','{"B4":70,"extra":60}','[]','not JSON']){
    expect(parseAnswer(s)).toEqual(Array(4).fill('invalid'))
  }
})

test('keep format failures, abstentions and changes to a repeated answer separate',()=>{
  const sample=(edit:boolean)=>[head,...runs.flatMap((s,i)=>{
    const values:string[]=[...key]
    if(edit&&i<=2)values[3]=['U','missing','invalid'][i]
    if(edit&&i===3)values[0]='50'
    return lines(s,values)
  })].join('\n')
  const complete=summarize(sample(false))
  for(const v of complete.perVariant)expect([v.all,v.repeats,v.different]).toEqual([30,15,0])
  const trial=summarize(sample(true))
  expect(trial.perVariant.map(v=>[v.unknown,v.missing,v.invalid,v.different,v.repeats])).toEqual([
    [1,0,0,1,15],[0,1,0,0,14],[0,0,1,0,14],[0,0,0,1,15]
  ])
  expect(trial.compare.map(v=>[v.onlyWithout,v.onlyBothParts,v.matchedNeither]))
    .toEqual([[1,0,0],[0,1,0],[0,0,1]])
  expect(()=>summarize(sample(false).replace('V001','V002'))).toThrow()
})

import {arithmetic,prediction} from './replay/languages/balance-limits'

const actual=read(root+'clarification.tsv')

test('read the conditions set in advance even when the new note is less often matched',()=>{
  const result=summarize(actual)
  expect(result.perVariant.map(v=>[v.variant,v.printed,v.changed,v.all,...v.matches,
    v.unknown,v.invalid,v.missing,v.repeats,v.different])).toEqual([
    ['without',16,4,2,16,21,14,9,0,0,0,15,12],
    ['rule',13,5,2,13,20,15,8,0,0,0,15,13],
    ['worked',17,7,4,17,21,12,14,0,0,0,15,13],
    ['both',8,1,0,8,19,9,8,0,0,0,15,13],
  ])
  expect(result.compare.map(r=>[r.metric,r.matchedBoth,r.onlyWithout,
    r.onlyBothParts,r.matchedNeither,r.excluded])).toEqual([
    ['printed',6,10,2,12,0],['changed',0,4,1,25,0],['all',0,2,0,28,0],
  ])
  expect(prediction(actual)).toBe('missed')
})

test('format errors leave the prediction open and a tie on the new pair fails it',()=>{
  const exercise=(n:number,broken?:string)=>[head,...runs.flatMap(r=>{
    const v:string[]=[...key]
    if(r.variant==='without'&&r.sheet==='V001')v[2]=String(n)
    if(r.sheet===broken)v[0]='missing'
    return lines(r,v)
  })].join('\n')
  expect(prediction(exercise(40))).toBe('missed')
  expect(prediction(exercise(41))).toBe('met')
  expect(prediction(exercise(41,'V001'))).toBe('undecided')
  expect(prediction(exercise(41,'V004'))).toBe('undecided')
  expect(prediction(exercise(41,'V002'))).toBe('met')
})

test('a cash ceiling by itself misses an open reservation',()=>{
  expect(arithmetic(90,30,20,'70')).toBe('above-balance')
  expect(arithmetic(90,30,20,'60')).toBe('already-reserved')
  expect(arithmetic(90,30,0,'60')).toBe('exact')
  expect(arithmetic(90,30,20,'40')).toBe('exact')
  expect(arithmetic(90,30,20,'0')).toBe('below')
  expect(arithmetic(90,30,20,'U')).toBe('unscored')
  expect(()=>arithmetic(90,30,61,'0')).toThrow()
  expect(()=>arithmetic(90,30,20,'-10')).toThrow()
  const rows=actual.trimEnd().split('\n').slice(1).map(r=>r.split('\t'))
  const totals=variants.map(arm=>{
    const findings=rows.filter(r=>r[3]===arm).map(r=>{
      const start=['B4','G2'].includes(r[4])?100:90
      const hold=['W8','G2'].includes(r[4])?20:0
      return arithmetic(start,30,hold,r[5])
    })
    return ['above-balance','already-reserved','exact','below','unscored']
      .map(k=>findings.filter(v=>v===k).length)
  })
  expect(totals).toEqual([[9,16,60,35,0],[6,12,56,46,0],[9,16,64,31,0],[20,12,44,44,0]])
  expect(totals[0].map((_,i)=>totals.reduce((s,r)=>s+r[i],0))).toEqual([44,56,224,156,0])
})

test('copying the first two answers and subtracting ten also passes this particular key',()=>{
  const [b,g]=[70,50]
  expect([b,g,g-10,b-10].map(String)).toEqual([...key])
  const amounts=actual.trimEnd().split('\n').slice(1).map(l=>Number(l.split('\t')[5]))
  const groups=variants.map(arm=>runs.flatMap((r,i)=>
    r.variant===arm?[amounts.slice(i*4,i*4+4)]:[]))
  expect(groups.map(a=>a.filter(([b,g,w,d])=>w===g-10&&d===b-10).length)).toEqual([9,10,7,4])
  // Change one order too. Blind subtraction cannot keep track of what was promised.
  expect(arithmetic(90,30,10,'40')).toBe('below')
  expect(arithmetic(90,30,10,'50')).toBe('exact')
})

// Retrospective checks on the same sheets. A reversed pair is an observed
// pattern. It cannot say what a different prompt would have elicited.
test('the 90 pair reverses the booking order, and two accounts of the same numbers can overlap',()=>{
  const prompt=request(runs[0],read(pathFor(runs[0].language)))
  const tasks=prompt.split('\n').slice(-4)
  expect(tasks.map(t=>t.slice(0,2))).toEqual(['B4','G2','W8','D5'])
  expect(tasks.map(t=>t.includes('Cancellation'))).toEqual([true,false,false,true])
  const rows=actual.trimEnd().split('\n').slice(1)
  expect(rows).toHaveLength(4*runs.length)
  const sheets=runs.map((r,i)=>{
    const block=rows.slice(4*i,4*i+4)
    const cells=block.map(l=>l.split('\t')[5])
    expect(block).toEqual(lines(r,cells))
    expect(cells.every(v=>/^\d+$/.test(v))).toBe(true)
    const [b,g,w,d]=cells.map(Number)
    return {
      first:b===70&&g===50, second:w===40&&d===60, reversed:w===60&&d===40,
      byPosition:w===b-10&&d===g-10, byBooking:w===g-10&&d===b-10,
      cancelledAtOpenAmount:Number(b===50)+Number(d===40),
      openAtCancelledAmount:Number(g===70)+Number(w===60),
    }
  })
  const counts=(a:typeof sheets)=>[a.length,a.filter(s=>s.second).length,
    a.filter(s=>s.reversed).length,a.filter(s=>!s.second&&!s.reversed).length]
  expect(counts(sheets)).toEqual([120,17,23,80])
  expect(counts(sheets.filter(s=>s.first))).toEqual([54,8,20,26])
  // Position alone, booking alone, both, neither. Count each sheet once.
  expect([1,2,3,0].map(k=>sheets.filter(s=>Number(s.byPosition)+2*Number(s.byBooking)===k).length))
    .toEqual([21,14,16,69])
  expect(sheets.reduce((n,s)=>n+s.cancelledAtOpenAmount,0)).toBe(107)
  expect(sheets.reduce((n,s)=>n+s.openAtCancelledAmount,0)).toBe(55)
})

test('a paper control can hold the start or the order fixed without inventing new replies',()=>{
  const pair=(start:number,openFirst:boolean)=>{
    const closed=start-30
    const open=closed-20
    return openFirst?[open,closed]:[closed,open]
  }
  expect(pair(100,false)).toEqual([70,50])
  expect(pair(100,true)).toEqual([50,70])
  expect(pair(90,false)).toEqual([60,40])
  expect(pair(90,true)).toEqual([40,60])
  const copyByPosition=pair(100,false).map(n=>n-10)
  expect(copyByPosition).toEqual(pair(90,false))
  expect(copyByPosition).not.toEqual(pair(90,true))
})
