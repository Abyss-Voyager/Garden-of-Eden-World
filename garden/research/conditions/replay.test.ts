// All examples in this test are fictional. No downloads or external processes.
import {test,expect} from 'bun:test'
import {amounts,cents,delta,exchangeOne,reorder,requirePin,walk,withinRuns} from './replay'

test('a later weight replaces the earlier edge between the same two nodes',()=>{
  const initial=new Map([['source',1]])
  const observe=(a:number,b:number)=>{
    const out=walk([['source','east',a],['source','west',1],
      ['source','east',b],['source','east',0]],initial,0.5,1e-12)
    expect(out.nodes).toBe(3)
    expect(out.replacements).toBe(1)
    // Both destinations have no outgoing edges. There is no restart mass on either one.
    return out.scores.get('east')!/out.scores.get('west')!
  }
  expect(observe(1,3)).toBeCloseTo(3,10)
  expect(observe(3,1)).toBeCloseTo(1,10)
  expect(observe(1,1)).toBeCloseTo(1,10)
  expect(()=>walk([['s','t',-1]],initial,0.5)).toThrow()
  expect(()=>walk([],initial,0.5)).toThrow()
})

test('the cap and the minimum both act before rounding',()=>{
  const v=amounts(new Map([['x',68],['y',24],['z',7],['w',1]]),100,5,50)
  expect(v.get('x')).toBe(50)
  expect(v.get('w')).toBe(0)
  expect(v.get('y')).toBeCloseTo(50*24/31,10)
  expect(v.get('z')).toBeCloseTo(50*7/31,10)
  const thirds=amounts(new Map([['A',1],['B',1],['C',1]]),100,1,50)
  const before=[...thirds.values()]
  expect(before.reduce((s,v)=>s+v,0)).toBeCloseTo(100,10)
  expect(before.map(cents)).toEqual([3333,3333,3333])
  expect(()=>cents(1.005)).toThrow()
  expect(()=>cents(Infinity)).toThrow()
})

test('preserving month slots does not preserve each pair’s sequence of observations',()=>{
  const a='2025-01-01,STARRED,d1,x,j,t,DEVTOOL'
  const b='2025-02-01,STARRED,d1,x,j,t,DEVTOOL'
  const c='2025-01-01,STARRED,d2,y,j,t,DEVTOOL'
  const sheet=(...items:string[])=>['header',...items,''].join('\n')
  const input=sheet(a,b,c)
  expect(reorder(input,'within')).toBe(sheet(c,b,a))
  expect(withinRuns(input)).toBe(input)
  expect(reorder(input,'chronological')).toBe(sheet(a,c,b))
  expect(withinRuns(sheet(a,c,b))).toBe(sheet(c,a,b))
  expect(exchangeOne(input,new Set(['STARRED']))).toBe(sheet(b,a,c))
  expect(()=>exchangeOne(input,new Set())).toThrow()
  expect(()=>requirePin('displayed',new Uint8Array())).toThrow()
})

test('equal totals can still differ by project or eligibility',()=>{
  const first={amounts:new Map([['x',100],['y',200]]),eligible:new Set(['x','y'])}
  const second={amounts:new Map([['y',100],['x',200]]),eligible:new Set(['x','y'])}
  expect(delta(second,first)).toEqual({matched:0,eligibilityChanges:0,up:1,down:1,
    largestCents:100,gainCents:100,lossCents:100,totalCents:300})
  const reordered={...first,amounts:new Map([...first.amounts].reverse())}
  expect(delta(reordered,first).matched).toBe(2)
  expect(delta({...first,eligible:new Set(['y'])},first).eligibilityChanges).toBe(1)
  expect(()=>delta({...first,amounts:new Map([['x',100],['w',200]])},first)).toThrow()
})

test('when dates are the only difference, swapping those fields is the same observation',()=>{
  const m='2024-01-01',n='2025-01-01'
  const suffix=',STARRED,d1,x,j,t,DEVTOOL'
  const simple=['head',m+suffix,n+suffix,''].join('\n')
  const change=exchangeOne(simple,new Set(['STARRED']))
  expect(change).toBe(['head',n+suffix,m+suffix,''].join('\n'))
  // Distinct event labels give an actual negative control.
  const other=suffix.replace('STARRED','FORKED')
  const different=['head',m+suffix,n+other,''].join('\n')
  const flip=exchangeOne(different,new Set(['STARRED','FORKED']))
  expect(flip).not.toBe(['head',n+suffix,m+other,''].join('\n'))
})
