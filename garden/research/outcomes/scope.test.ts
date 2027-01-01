import {test,expect} from 'bun:test'
import {example,observed,compare,type Conditions,type Reading} from './orchard'

// Only the changing question is under test. No model of real pipes or rewards.
type Pipe={fixture:string,pressure:string,guard:boolean,state:'intact'|'leak'|'unknown'}
function compared(a:Pipe,b:Pipe){
  if(a.fixture!==b.fixture || a.pressure!==b.pressure || a.guard===b.guard)return 'unmatched'
  if(a.state==='unknown'||b.state==='unknown')return 'unknown'
  const [on,off]=a.guard?[a,b]:[b,a]
  if(on.state===off.state)return 'unchanged'
  return on.state==='intact'?'supported here':'worse here'
}

test('an intact pipe without a matched comparison is insufficient',()=>{
  const bare:Pipe={fixture:'same',pressure:'high',guard:false,state:'leak'}
  const protectedPipe:Pipe={...bare,guard:true,state:'intact'}
  expect(compared(bare,protectedPipe)).toBe('supported here')
  expect(compared(protectedPipe,bare)).toBe('supported here')
  expect(compared(protectedPipe,{...bare,pressure:'low'})).toBe('unmatched')
  expect(compared(protectedPipe,{...bare,state:'intact'})).toBe('unchanged')
  expect(compared(protectedPipe,{...bare,state:'unknown'})).toBe('unknown')
  expect(compared({...bare,state:'intact'},{...protectedPipe,state:'leak'})).toBe('worse here')
})

function change(a:Reading,b:Reading){
  if([a,b].includes('conflict'))return 'conflict'
  if([a,b].includes('unknown'))return 'unknown'
  if(a===b)return 'same'
  return b==='wet'?'gain':'loss'
}

test('a different start changes the claim about reopening the same valve',()=>{
  const dry={...example,valve:false}
  const readings=[example,dry,example].map(observed)
  expect(readings).toEqual(['wet','dry','wet'])
  const [start,during,end]=readings
  expect([change(start,during),change(during,end),change(start,end)]).toEqual(['loss','gain','same'])
  // Losing the first measurement leaves the start-to-end comparison open.
  expect(change(observed({...example,gauge:false,witness:false}),end)).toBe('unknown')
  expect(change('conflict',end)).toBe('conflict')
})

type RecordAtPlot={plot:string,value:Reading}
function shifts(domain:string[],previous:RecordAtPlot[],next:RecordAtPlot[]){
  const scope=new Set(domain)
  if(!domain.length || scope.size!==domain.length || domain.some(id=>!id.trim()))throw Error('Invalid scope')
  function indexed(observations:RecordAtPlot[]){
    const evidence=new Map<string,Reading>()
    for(const {plot,value} of observations){
      if(!scope.has(plot)||evidence.has(plot)||!['wet','dry','unknown','conflict'].includes(value))
        throw Error('Check plot records before comparing')
      evidence.set(plot,value)
    }
    return evidence
  }
  const first=indexed(previous),last=indexed(next)
  return domain.map(plot=>({plot,change:change(first.get(plot)??'unknown',last.get(plot)??'unknown')}))
}

test('cover the same plots even when some disappear from the latest report',()=>{
  const scope=['east','west']
  const initial:RecordAtPlot[]=[{plot:'east',value:'dry'},{plot:'west',value:'wet'}]
  const current:RecordAtPlot[]=[{plot:'east',value:'wet'},{plot:'west',value:'dry'}]
  expect(shifts(scope,initial,current)).toEqual([{plot:'east',change:'gain'},{plot:'west',change:'loss'}])
  expect(shifts(scope,initial,current.toReversed())).toEqual(shifts(scope,initial,current))
  expect(shifts(scope,initial,current.slice(0,1))[1].change).toBe('unknown')
  expect(shifts(scope,initial,[current[0],{plot:'west',value:'conflict'}])[1].change).toBe('conflict')
  expect(()=>shifts(['east'],initial,current)).toThrow()
  expect(()=>shifts(scope,initial,[current[0],current[0]])).toThrow()
})

test('for all binary records at four named plots, the total hides the identities but must reconcile',()=>{
  const domain=['first','second','third','fourth']
  const assignments=Array.from({length:16},(_,mask)=>domain.map((plot,i):RecordAtPlot=>({
    plot,value:mask & (1<<i)?'wet':'dry',
  })))
  const count=(rows:RecordAtPlot[])=>rows.filter(x=>x.value==='wet').length
  let sameTotalWithLoss=0
  for(const previous of assignments)for(const next of assignments){
    const rows=shifts(domain,previous,next)
    const lost=rows.filter(x=>x.change==='loss').length
    const gained=rows.filter(x=>x.change==='gain').length
    expect(count(next)-count(previous)).toBe(gained-lost)
    if(count(previous)===count(next)&&lost>0)sameTotalWithLoss++
  }
  expect(sameTotalWithLoss).toBe(54)
})

test('keep a later use of an old repair linked but separately dated',()=>{
  // Assumption for this model only: switching the repair off disables the pump.
  const record=(episode:string,conditions:Conditions)=>({
    episode,claim:'pump-dependent delivery',repair:'restart',...compare(conditions,'pump')
  })
  const early=record('season-1',example)
  const later=record('season-10',{...example,tank:true})
  const laterEmpty=record('season-10',{...example,tank:false})
  expect(early.contrast).toBe('different readings')
  expect(later.repair).toBe(early.repair)
  expect(later.episode).not.toBe(early.episode)
  expect(later.contrast).toBe('same reading')
  expect(laterEmpty.contrast).toBe('different readings')
  expect(early.contrast).toBe('different readings')
})

// Four readings are east and west yesterday, then east and west today.
// Missing terms and an explicitly empty list of commitments have different meanings.
function checkPromise(readings:Reading[],promised:number[]|null){
  if(promised===null)return null
  if(readings.length!==4||new Set(promised).size!==promised.length||
    promised.some(i=>!Number.isInteger(i)||i<0||i>3))throw Error('Check the promised periods')
  const counts={wet:0,dry:0,unknown:0,conflict:0}
  for(const i of promised)counts[readings[i]]++
  return counts
}

test('a loss of service and a missed promise ask different questions',()=>{
  const first:Reading[]=['wet','dry','dry','wet']
  const missing:Reading[]=['wet','dry','unknown','wet']
  expect(change(first[0],first[2])).toBe('loss')
  expect(checkPromise(first,[0,1,2,3])).toEqual({wet:2,dry:2,unknown:0,conflict:0})
  expect(checkPromise(missing,[0,1,2,3])).toEqual({wet:2,dry:1,unknown:1,conflict:0})
  expect(checkPromise(first,[0,3])).toEqual({wet:2,dry:0,unknown:0,conflict:0})
  expect(checkPromise(first,[0,3])).toEqual(checkPromise(missing,[0,3]))
  expect(checkPromise(first,null)).toBeNull()
  expect(checkPromise(first,[])).toEqual({wet:0,dry:0,unknown:0,conflict:0})
  expect(checkPromise(['wet','dry','conflict','wet'],[2])?.conflict).toBe(1)
  expect(()=>checkPromise(first,[0,0])).toThrow()
  expect(()=>checkPromise(first,[4])).toThrow()
})
