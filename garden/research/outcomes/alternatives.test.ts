import {expect,test} from 'bun:test'
import {readFileSync} from 'node:fs'
import {observed,example,type Reading} from './orchard'
import {dated,type Report} from './window'

// Sensitivity exercise in sixths of a fruit. Planting is necessary and
// insufficient. With planting and both routes the fixed harvest is 12.
// "a" and "b" are the yields of each route paired with planting.
function sixths(a:number,b:number) {
  for (const n of [a,b]) {
    if (!Number.isInteger(n) || n < 0 || n > 12) throw Error('Outside this grid')
  }
  return [24+a+b, 24+a-2*b, 24+b-2*a]
}

function candidates(a?:number,b?:number) {
  const plausible = (n?:number) => n === undefined ? Array.from({length:13},(_,i)=>i) : [n]
  return plausible(a).flatMap(x=>plausible(b).map(y=>sixths(x,y)))
}
function bounds(grid:number[][]) {
  return [0,1,2].map(i=>{
    const column = grid.map(row=>row[i])
    return [Math.min(...column)/6,Math.max(...column)/6]
  })
}

test('the same full harvest does not identify the two untried combinations', () => {
  const all = candidates()
  expect(all.length).toBe(169)
  expect(new Set(all.map(v=>v.join(','))).size).toBe(169)
  expect(bounds(all)).toEqual([[4,8],[0,6],[0,6]])
  expect(candidates(12).length).toBe(13)
  expect(bounds(candidates(12))).toEqual([[6,8],[2,6],[0,2]])
  expect(candidates(12,6)).toEqual([[42,24,6]])
  expect(candidates(0,0)).toEqual([[24,24,24]])
  expect(() => candidates(-1,6)).toThrow()
  expect(() => candidates(1,13)).toThrow()
  expect(() => candidates(NaN,0)).toThrow()
  expect(() => candidates(0,0.5)).toThrow()
  // Check the compact formula independently by averaging all joining orders.
  const orders = ['PAB','PBA','APB','ABP','BPA','BAP']
  for (let a=0;a<=12;a++) for(let b=0;b<=12;b++) {
    const value = (s:string) => !s.includes('P') ? 0 :
      s.includes('A') ? (s.includes('B') ? 12 : a) : s.includes('B') ? b : 0
    const totals = [...'PAB'].map(actor=>orders.reduce((acc,order)=>{
      const prior = order.slice(0,order.indexOf(actor))
      return acc + value(prior + actor) - value(prior)
    },0))
    expect(sixths(a,b)).toEqual(totals)
    expect(totals.reduce((x,y)=>x+y)).toBe(72)
    expect(totals.every(x=>x>=0)).toBe(true)
  }
})

// In this separate, closed comparison, a known pipe supplies eight fruits
// and the second plot yields four. Both plots need planting. In the toy
// model only, one arrival is sufficient and the two possible explanations
// for the four are a full rain tank or the same piped supply.
// Both follow the same valve. Carrying cannot help. The planter is eligible,
// the pipe contributor is confirmed cardless, so the pipe share goes to commons.
const scope = {run:'WithoutPipe', outlet:'Second', start:0,end:6}
function control(key:string,start:number,end:number,flow:Report['flow']):Report {
  return {...scope,source:key,start,end,flow}
}
function plan(connected: Reading, separate: ReturnType<typeof dated>) {
  if (connected!=='wet') return undefined
  const {finding,disputed} = separate
  if (disputed.length || finding==='unknown' || finding==='conflict') return undefined
  // Of the four, the planter adds all four if the tank suffices, otherwise
  // two. The other eight always need both people. Split independent plots.
  const personal = 4 + (finding==='wet' ? 4 : 2)
  return {Plant:personal,Commons:12-personal,Pipe:0}
}

const [heading,...table] = readFileSync(new URL('fruit-receipts.csv',import.meta.url),'utf8')
  .trim().split(/\r?\n/)
const recorded = table.map(l=>l.split(',')).filter(([trial])=>trial==='AsAgreed')
  .map((row)=>{
    const [,id,recipient,amount,state] = row
    if (row.length !== 5 || state !== 'received' || !/^[1-9]\d*$/.test(amount))
      throw Error('Expected confirmed fictional deliveries')
    return {id,recipient,amount:Number(amount)}
  })
type Delivery = typeof recorded[number]
function remaining(due: NonNullable<ReturnType<typeof plan>>, supplied: Delivery[]) {
  const left = {...due}
  const ids = new Set<string>()
  for (const {id,recipient,amount} of supplied) {
    if (!id.trim() || ids.has(id) || !Object.hasOwn(left,recipient) ||
        !Number.isSafeInteger(amount) || amount<=0 || amount>12)
      throw Error('Check delivery data')
    ids.add(id)
    left[recipient as keyof typeof left] -= amount
  }
  return left
}

test('a different matched observation can change the proposed shares, never the receipts', () => {
  expect(heading).toBe('scenario,delivery,recipient,amount,observed')
  expect(recorded).toEqual([{id:'One',recipient:'Plant',amount:8},{id:'Two',recipient:'Commons',amount:4}])
  const initial = observed(example)
  expect(initial).toBe(observed({...example,tank:true}))
  const seen = control('Observation',3,4,'seen')
  const left = control('First',0,3,'absent')
  const right = control('Last',3,6,'absent')
  const tank = dated(scope,[seen])
  const pipe = dated(scope,[left,right])
  expect(tank.finding).toBe(observed({...example,pump:false,tank:true}))
  expect(pipe.finding).toBe(observed({...example,pump:false}))
  expect(plan(initial,dated(scope,[]))).toBeUndefined()
  expect(plan(initial,dated(scope,[left]))).toBeUndefined()
  expect(plan(initial,dated(scope,[left,right,seen]))).toBeUndefined()
  expect(plan(initial,dated(scope,[seen,right,control('Earlier',1,2,'seen')]))).toBeUndefined()
  expect(plan('unknown',tank)).toBeUndefined()
  expect(remaining(plan(initial,tank)!,recorded)).toEqual({Plant:0,Commons:0,Pipe:0})
  expect(remaining(plan(initial,pipe)!,recorded)).toEqual({Plant:-2,Commons:2,Pipe:0})
})

test('a missing, extra or wrongly directed delivery can disagree with a planned share', () => {
  const due = plan('wet',dated(scope,[control('Observation',3,4,'seen')]))!
  const misplaced = {...recorded[1],recipient:'Pipe'}
  expect(remaining(due,[recorded[0],misplaced])).toEqual({Plant:0,Commons:4,Pipe:-4})
  expect(remaining(due,[recorded[0]])).toEqual({Plant:0,Commons:4,Pipe:0})
  expect(remaining(due,[...recorded,{...misplaced,id:'Extra'}])).toEqual({Plant:0,Commons:0,Pipe:-4})
  expect(()=>remaining(due,[...recorded,...recorded])).toThrow()
  expect(()=>remaining(due,[{...misplaced,recipient:'Other'}])).toThrow()
})

test('change the date, baseline or plot and the question changes', () => {
  // Low pressure gives no discrimination. Only a matched stressful trial
  // distinguishes these two invented pipes. It does not predict frequency.
  const holds = (guard:boolean,stress:boolean) => guard || !stress
  expect(holds(true,false)).toBe(holds(false,false))
  expect(holds(true,true)).not.toBe(holds(false,true))
  // The interrupted service was also present before the closure.
  const flow = (valve:boolean) => observed({...example,valve})
  expect([true,false,true].map(flow)).toEqual(['wet','dry','wet'])
  // Count which plots changed instead of just comparing the two totals.
  const plots = Array.from({length:100},(_,i)=>i)
  const changes = (before:Set<number>,after:Set<number>) => [
    plots.filter(i=>before.has(i)&&after.has(i)).length,
    plots.filter(i=>!before.has(i)&&after.has(i)).length,
    plots.filter(i=>before.has(i)&&!after.has(i)).length,
  ]
  const original = new Set(plots.slice(0,60))
  expect(changes(original,new Set(plots.slice(0,95)))).toEqual([60,35,0])
  expect(changes(original,new Set(plots.slice(5)))).toEqual([55,40,5])
  // A test on a different date with a full tank can hide the old pump effect.
  const later = {...example,tank:true}
  expect(observed(example)).not.toBe(observed({...example,pump:false}))
  expect(observed(later)).toBe(observed({...later,pump:false}))
})
