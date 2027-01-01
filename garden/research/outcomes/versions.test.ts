import {test,expect} from 'bun:test'
import {dated,type Report} from './window'

// Compare the claims in the OLD and NEW versions before using a comparison.
// The example assumes a known link to one observation. Two opaque identifiers
// alone cannot prove that link. These are paper-review flags only.
const target = {run:'One',outlet:'South',start:0,end:6}
const dry:Report[]=[
  {...target,source:'early',flow:'absent',end:3},
  {...target,source:'late',flow:'absent',start:4},
]
const sight=(start:number,end:number):Report=>({...target,start,end,source:'one-event',flow:'seen'})
function review(fixed:Report[],versions:Report[]){
  if(!versions.length)throw Error('A version is required')
  const first = versions[0]
  if(first.flow!=='seen'||fixed.some(r=>r.flow!=='absent'))throw Error('Expected one sighting history and dry comparisons')
  const readings = versions.map(s=>{
    if(s.source!==first.source || s.flow!==first.flow)throw Error('Different claim')
    return dated(target,[...fixed,s])
  })
  const start = Math.max(...versions.map(r=>r.start))
  const end = Math.min(...versions.map(r=>r.end))
  // If all versions concern a single event, only their common times fit
  // all of the assertions. A new version does not erase a contradiction.
  const common = start<end?dated(target,[...fixed,{...first,start,end}]):undefined
  const changed = versions.some(v=>v.start!==first.start || v.end!==first.end)
  const conflict = !common || common.disputed.length>0
  return {readings:readings.map(d=>d.finding),changed,conflict,open:!!(changed || conflict)}
}

test('a broader time range can fit the reports while the original still conflicts',()=>{
  const precise=sight(2,3), broad=sight(2,4)
  expect(review(dry,[precise,broad])).toEqual({
    readings:['conflict','wet'],changed:true,conflict:true,open:true,
  })
  expect(review(dry,[broad,precise]).conflict).toBe(true)
  expect(review(dry,[broad]).open).toBe(false)
  const filled=[...dry,{...dry[0],start:3,end:4,source:'gap'}]
  expect(review(filled,[broad]).readings).toEqual(['conflict'])
  expect(review(filled,[broad]).open).toBe(true)
  expect(dated(target,filled).finding).toBe('dry')
})

test('being consistent separately is weaker than describing one possible event',()=>{
  const middle:Report={...target,start:2,end:4,source:'middle',flow:'absent'}
  const a=sight(1,4),b=sight(2,5)
  expect(review([middle],[a,b])).toEqual({
    readings:['wet','wet'],changed:true,conflict:true,open:true,
  })
  expect(review([], [sight(1,2),sight(3,4)]).conflict).toBe(true)
  expect(review([], [a,a]).open).toBe(false)
  expect(review([], [a,b])).toEqual({
    readings:['wet','wet'],changed:true,conflict:false,open:true,
  })
  // Without an established shared event, there could be two sightings.
  const separate=dated(target,[middle,a,{...b,source:'other-event'}])
  expect(separate.finding).toBe('wet')
  expect(separate.disputed).toHaveLength(0)
  expect(()=>review([],[])).toThrow()
  expect(()=>review([],[a,{...b,source:'other-event'}])).toThrow()
  expect(()=>review([],[a,{...b,flow:'absent'}])).toThrow()
})

test('the shared-time test agrees with enumeration of possible event ticks',()=>{
  const times=[0,1,2,3,4,5]
  const versions=times.flatMap(i=>times.filter(j=>j>=i).map(j=>sight(i,j+1)))
  expect(versions.length).toBe(21)
  let pairs=0
  for(let mask=0;mask<64;mask++){
    const unavailable=times.filter(t=>mask & (1<<t))
    const negative=unavailable.map(t=>({...target,start:t,end:t+1,
      source:'dry-'+t,flow:'absent' as const}))
    for(const a of versions)for(const b of versions){
      const possible=times.some(t=>!unavailable.includes(t) &&
        a.start<=t && t<a.end && b.start<=t && t<b.end)
      expect(review(negative,[a,b]).conflict).toBe(!possible)
      pairs++
    }
  }
  expect(pairs).toBe(28224)
})

// Run a separate sensitivity exercise. A broad first report and a sighting
// whose scope later changed are different questions. Neither authorizes payment.
function sketches(negative:Report[],history:Report[],reading:'possible'|'check overlap'){
  if(negative.some(r=>r.flow!=='absent'))throw Error('Expected only dry observations in the comparison')
  if(history.length){
    const result=review(negative,history)
    if(result.open)return {choices:[],note:result.conflict?'conflict':'changed'}
    const v=history[0]
    if(reading==='check overlap' && negative.some(r=>r.start<v.end&&r.end>v.start))
      return {choices:[],note:'overlap'}
  }
  const current=dated(target,[...negative,...history.slice(-1)])
  if(current.disputed.length || current.finding==='conflict')return {choices:[],note:'conflict'}
  if(current.finding==='unknown')return {choices:[],note:'missing'}
  // Only for the previously described two plots and one eligible planter.
  return {choices:current.finding==='wet'?[8,4]:[6,6],note:'illustration'}
}

test('a comparison must not silently drop a changed or disputed report',()=>{
  const first=sight(2,3),broader=sight(2,4)
  for(const rule of ['possible','check overlap'] as const){
    expect(sketches(dry,[first,broader],rule)).toEqual({choices:[],note:'conflict'})
    expect(sketches(dry,[broader,first],rule).choices).toEqual([])
    expect(sketches(dry,[broader,sight(3,4)],rule).note).toBe('changed')
    expect(sketches(dry,[sight(3,4)],rule).choices).toEqual([8,4])
    expect(sketches(dry,[],rule).note).toBe('missing')
    expect(()=>sketches([first],[],rule)).toThrow()
    const fill={...dry[0],source:'fill',start:3,end:4}
    expect(sketches([...dry,fill],[],rule).choices).toEqual([6,6])
    expect(sketches([...dry,fill],[broader],rule).note).toBe('conflict')
    expect(()=>sketches(dry,[{...first,flow:'absent'}],rule)).toThrow()
  }
  expect(sketches(dry,[broader],'possible').choices).toEqual([8,4])
  expect(sketches(dry,[broader],'check overlap')).toEqual({choices:[],note:'overlap'})
})

test('where two stated readings disagree, the first sighting has both dry and possible times',()=>{
  const ticks=[0,1,2,3,4,5]
  const intervals=ticks.flatMap(i=>ticks.filter(j=>j>=i).map(j=>sight(i,j+1)))
  const totals={clear:0,overlap:0,conflict:0}
  for(let mask=0;mask<64;mask++){
    const gaps=ticks.filter(t=>mask & (1<<t))
    const reported=gaps.map(t=>({...target,source:'negative-'+t,start:t,end:t+1,flow:'absent' as const}))
    for(const row of intervals){
      const a=sketches(reported,[row],'possible')
      const b=sketches(reported,[row],'check overlap')
      const negative=gaps.filter(t=>row.start<=t&&t<row.end).length
      const group=negative===0?'clear':negative===row.end-row.start?'conflict':'overlap'
      totals[group]++
      expect(a.choices.length>0).toBe(group!=='conflict')
      expect(b.choices.length>0).toBe(group==='clear')
    }
  }
  expect(totals).toEqual({clear:321,overlap:702,conflict:321})
})
