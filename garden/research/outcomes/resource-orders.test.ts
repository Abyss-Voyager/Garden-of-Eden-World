import {test,expect} from 'bun:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// Independent paper endings for the same 100 tokens AFTER the outcome was paid.
// A receipt here covers a single whole order. No identity, real value or API.
const path=new URL('../../governance/bounties/examples/resource-orders.csv',import.meta.url)
const [header,...rows]=readFileSync(path,'utf8').trimEnd().split(/\r?\n/)
const cases=rows.map(row=>{
  const cells=row.split(',')
  assert.equal(cells.length,8)
  const [scenario,id,tokens,unit,promised,observed,decision,receipt]=cells
  return {scenario,id,tokens,unit,promised,observed,decision,receipt}
})
type Order=typeof cases[number]
const get=(s:string)=>cases.filter(c=>c.scenario===s)

function account(orders:Order[]){
  assert.ok(orders.length===2||orders.length===3)
  const split=orders.length===3
  const ids=new Set(['U1','G1',...(split?['G2']:[])])
  const seen=new Set<string>()
  let held=0,burned=0,free=50
  for(const row of orders){
    assert.equal(row.scenario,orders[0].scenario)
    assert.ok(ids.delete(row.id))
    const u=row.id==='U1'
    assert.equal(row.unit,u?'U':'GPU_minutes')
    assert.equal(row.promised,u?'15':split?'60':'120')
    assert.equal(row.tokens,u?'30':split?'10':'20')
    const tokens=Number(row.tokens)
    assert.ok(row.observed==='?'||/^(0|[1-9]\d*)$/.test(row.observed)&&+row.observed<=+row.promised)
    if(row.receipt!=='-'){
      assert.ok(row.receipt.length>0&&!seen.has(row.receipt)&&+row.observed>0)
      seen.add(row.receipt)
    }
    if(row.decision==='cancelled'){
      assert.equal(row.observed,'0')
      assert.equal(row.receipt,'-')
      free+=tokens
    }else if(row.decision==='confirmed'){
      assert.equal(row.observed,row.promised)
      assert.notEqual(row.receipt,'-')
      burned+=tokens
    }else{
      assert.equal(row.decision,'open')
      held+=tokens
    }
  }
  assert.equal(ids.size,0)
  assert.equal(free+held+burned,100)
  return [free,held,burned]
}

test('the same number of unburned tokens can leave different amounts available',()=>{
  expect(header).toBe('case,order,tokens,unit,promised,observed,decision,receipt')
  const names=[...new Set(cases.map(c=>c.scenario))]
  expect(names.join('')).toBe('ABCDEFGHI')
  expect(names.map(id=>account(get(id)))).toEqual([
    [50,0,50],[70,0,30],[50,20,30],
    [50,20,30],[50,10,40],[60,0,40],
    [100,0,0],[50,50,0],[50,20,30],
  ])
  expect(account(get('C'))[0]).toBeLessThan(70)
  expect(account(get('B'))[0]).toBe(70)
})

test('a partial run, repeated receipt or mismatched unit cannot close a second order',()=>{
  const [money,first,second]=get('E')
  const partial=get('D')[1]
  expect(()=>account([money,{...partial,scenario:'E',decision:'confirmed'}])).toThrow()
  expect(()=>account([money,first,{...second,receipt:first.receipt,observed:'60',decision:'confirmed'}])).toThrow()
  expect(()=>account([money,first,{...second,decision:'cancelled'}])).toThrow()
  expect(()=>account([money,first,first])).toThrow()
  expect(()=>account([money,first,{...second,unit:'U'}])).toThrow()
  expect(()=>account([money,first,{...second,tokens:'20'}])).toThrow()
  expect(()=>account([money,first,{...second,decision:'confirmed',observed:'60'}])).toThrow()
  expect(account([money,first,{...second,decision:'confirmed',observed:'60',receipt:'next'}])).toEqual([50,0,50])
})

// Only the promise changes. An exclusive hour is an uninterrupted interval
// on the named device, with no overlap. This exercise has one known clock.
type Booking={device:string,from:number,to:number}
function exclusive(a:Booking,b:Booking){
  for(const x of [a,b])assert.ok(x.device&&Number.isFinite(x.from)&&x.to-x.from===60)
  return a.device!==b.device||a.to<=b.from||b.to<=a.from
}
test('two bookings for an exclusive hour may refer to one slot',()=>{
  const slot={device:'Demo',from:0,to:60}
  expect(exclusive(slot,{...slot})).toBe(false)
  expect(exclusive(slot,{device:'Demo',from:59,to:119})).toBe(false)
  expect(exclusive(slot,{device:'Demo',from:60,to:120})).toBe(true)
  expect(exclusive(slot,{...slot,device:'Another'})).toBe(true)
  expect(()=>exclusive(slot,{...slot,to:59})).toThrow()
})
