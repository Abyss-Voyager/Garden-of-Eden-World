import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'

// Offline counts for the captured text comparison, not an engine test.
// Each row keeps the same position in a fixed set of 117 cases. Row 88
// is the train question that led to this check. Set it aside before counting.
const names=['S','P','C','V']
const masks=Array.from({length:16},(_,i)=>i)
const columns=masks.map(mask=>names.filter((_,i)=>mask&(1<<i)).join('')||'base')
const path=new URL('./examples/changes.csv',import.meta.url)
const [header,...lines]=readFileSync(path,'utf8').trimEnd().split(/\r?\n/)
const table=lines.map(s=>{
  const [index,source,...values]=s.split(',')
  return {id:+index,source:+source,values}
})
const other=table.filter(t=>t.id!==88)
const correct=(s:string)=>s==='pass'||s==='gain'
const total=(m:number)=>other.filter(t=>correct(t.values[m])).length

test('fixed case positions and directional changes remain visible in each column',()=>{
  expect(header.split(',')).toEqual(['eligible_row','source_row',...columns])
  expect(table).toHaveLength(117)
  expect(other).toHaveLength(116)
  let previous=0
  for(const [i,t] of table.entries()){
    expect(t.id).toBe(i+1)
    expect(t.source).toBeGreaterThan(previous)
    expect(t.source).toBeLessThanOrEqual(323)
    previous=t.source
    expect(t.values).toHaveLength(16)
    expect(['pass','miss']).toContain(t.values[0])
    const allowed=t.values[0]==='pass'?['pass','loss']:['miss','gain','other']
    for(const cell of t.values)expect(allowed).toContain(cell)
  }
  expect(table[87].source).toBe(268)
  expect(new Set(table[87].values)).toEqual(new Set(['pass']))
  expect(masks.map(total)).toEqual([65,64,78,85,66,65,80,87,67,66,81,88,68,67,83,90])
  for(const mask of masks){
    const count=(name:string)=>other.filter(t=>t.values[mask]===name).length
    expect(65+count('gain')-count('loss')).toBe(total(mask))
  }
})

test('more answers match, yet four earlier matches are lost and five misses change wording',()=>{
  const which=(value:string)=>other.filter(t=>t.values[15]===value).map(t=>t.id)
  expect(which('gain')).toHaveLength(29)
  expect(which('loss')).toEqual([3,17,60,113])
  expect(which('pass')).toHaveLength(61)
  expect(which('miss')).toHaveLength(17)
  expect(which('other')).toHaveLength(5)
  expect(other.filter(t=>t.values.every(x=>!correct(x)))).toHaveLength(22)
  expect(other.filter(t=>t.values.includes('loss'))).toHaveLength(6)
})

function permutations(input:number[]):number[][]{
  return input.length?input.flatMap((n,i)=>
    permutations(input.filter((_,j)=>i!==j)).map(next=>[n,...next])):[[]]
}
function paths(changes:number[]){
  const orders=permutations(changes)
  const sums=changes.map(()=>0)
  for(const order of orders){
    let mask=0
    for(const bit of order){
      sums[changes.indexOf(bit)]+=total(mask|bit)-total(mask)
      mask|=bit
    }
    expect(mask).toBe(15)
  }
  return {count:orders.length,means:sums.map(sum=>sum/orders.length)}
}

test('the same segmentation switch can help or hurt depending on the phrase lookup',()=>{
  for(const context of masks.filter(i=>!(i&1))){
    expect(total(context|1)-total(context)).toBe(context&2?7:-1)
  }
  expect(paths([1,2,4,8])).toEqual({count:24,means:[3,18,1.5,2.5]})
  // S and P use the same dictionary file. Group them as one update.
  expect(paths([3,4,8])).toEqual({count:6,means:[21,1.5,2.5]})
  expect(total(15)-total(0)).toBe(25)
})

test('the same 24 orders separate new matches from losses of old ones',()=>{
  const orders=permutations([1,2,4,8])
  function track(which:'gain'|'loss'){
    const counts=masks.map(mask=>other.filter(row=>row.values[mask]===which).length)
    const changes=[0,0,0,0]
    for(const order of orders){
      let mask=0
      for (const bit of order){
        changes[Math.log2(bit)]+=counts[mask|bit]-counts[mask]
        mask|=bit
      }
    }
    return changes.map(value=>value/orders.length)
  }
  const gains=track('gain'),losses=track('loss')
  expect(gains).toEqual([5.5,18.5,2,3])
  expect(losses).toEqual([2.5,0.5,0.5,0.5])
  expect(gains.map((g,i)=>g-losses[i])).toEqual(paths([1,2,4,8]).means)
  const partialLosses=other.filter(t=>t.values.includes('loss')&&t.values[15]==='pass')
  expect(partialLosses.map(t=>t.id)).toEqual([67,80])
  for (const row of partialLosses)for(const mask of masks){
    const trigger=row.id===67?8:4
    expect(row.values[mask]==='loss').toBe(Boolean(mask&trigger)&&!(mask&2))
  }
})

// The plan concerns a mixed set of inputs. The underlying answers and engine
// runs are external to this recount. Row numbers come from the pinned case file.
const data=(name:string)=>readFileSync(new URL('./examples/'+name,import.meta.url),'utf8')
const plan=JSON.parse(data('return-plan.json'))
function saved(name:string,fields:string[]){
  const [labels,...records]=data(name).trimEnd().split(/\r?\n/).map(line=>line.split(','))
  expect(labels).toEqual(['eligible_row','source_row',...fields])
  expect(records).toHaveLength(table.length)
  return records.map(([a,b,...values],i)=>{
    expect([a,b]).toEqual([String(table[i].id),String(table[i].source)])
    expect(values).toHaveLength(fields.length)
    return {id:+a,values}
  })
}
test('restoring old keys recovers four answers but fails the no-loss prediction',()=>{
  const choices=plan.variants.flatMap((v:{id:string})=>plan.placements.map((p:string)=>v.id+'-'+p))
  expect(choices).toEqual(['one-S','one-P','one-SP','all-S','all-P','all-SP'])
  expect(plan.cases.eligible).toEqual(table.length)
  expect(plan.cases.aside).toBe(88)
  expect(columns[15]).toBe(plan.baseline)
  const losses=other.filter(row=>row.values[15]==='loss').map(t=>t.id)
  expect(plan.cases.earlierLosses).toEqual(losses)
  const observations=saved('return-data.csv',choices)
  for (const row of observations){
    const before=correct(table[row.id-1].values[15])
    for (const v of row.values)expect(before?['pass','loss']:['miss','gain','other']).toContain(v)
  }
  expect(observations[plan.cases.aside-1].values).toEqual(Array(6).fill('pass'))
  const sample=observations.filter(row=>row.id!==plan.cases.aside)
  const counts=choices.map((_:string,i:number)=>{
    const rows=(label:string)=>sample.filter(row=>row.values[i]===label).map(row=>row.id)
    const matches=sample.filter(row=>correct(row.values[i])).length
    expect(matches).toBe(total(15)+rows('gain').length-rows('loss').length)
    return [matches,rows('gain'),rows('loss'),rows('other')]
  })
  expect(counts).toEqual([
    [91,[3],[],[]],[90,[],[],[]],[91,[3],[],[]],
    [92,[3,17],[],[19,25,30,51,60]],
    [89,[113],[44,45],[60]],
    [91,losses,[44,45,57],[19,25,30,51]]
  ])
  const newLosses=sample.filter(t=>t.values[5]==='loss')
  expect(newLosses.every(t=>table[t.id-1].values[15]==='gain')).toBe(true)
  expect(newLosses.length===0).toBe(false)
})

test('the unmodified installed dictionary set gives a separate baseline',()=>{
  const rows=saved('installed.csv',['installed_1_1_7'])
  for(const row of rows)expect(['match','miss']).toContain(row.values[0])
  expect(rows.filter(t=>t.id!==88&&t.values[0]==='match')).toHaveLength(31)
  expect([3,17,60,113,88].map(i=>rows[i-1].values[0])).toEqual(['match','miss','miss','miss','miss'])
})

test('name the starting set before counting what was gained or lost',()=>{
  const installed=saved('installed.csv',['installed_1_1_7'])
  const replay=saved('return-data.csv',['one-S','one-P','one-SP','all-S','all-P','all-SP'])
  const before=[
    (id:number)=>installed[id-1].values[0]==='match',
    (id:number)=>correct(table[id-1].values[0]),
    (id:number)=>correct(table[id-1].values[15]),
  ]
  const deltas=(index:number)=>before.map(start=>{
    const end=(id:number)=>correct(replay[id-1].values[index])
    const gains=other.filter(t=>!start(t.id)&&end(t.id)).length
    const losses=other.filter(t=>start(t.id)&&!end(t.id)).map(t=>t.id)
    return [other.filter(t=>start(t.id)).length,gains,losses]
  })
  expect(deltas(5)).toEqual([[31,60,[]],[65,26,[]],[90,4,[44,45,57]]])
  expect(deltas(3)).toEqual([[31,61,[]],[65,29,[60,113]],[90,2,[]]])
  expect(other.every(r=>!before[0](r.id)||before[1](r.id))).toBe(true)
})
