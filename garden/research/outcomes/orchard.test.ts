import {expect, test} from 'bun:test'
import {byDawn, compare, example, explore, inModel, observed, reconcile, settings, switches} from './orchard'

test('a dry moment and a dry night answer different questions', () => {
  const glimpse = {flow:'absent',coverage:'partial'} as const
  const arrival = {flow:'seen',coverage:'partial'} as const
  const wholeNight = {flow:'absent',coverage:'full'} as const
  expect(byDawn([])).toBe('unknown')
  expect(byDawn([glimpse])).toBe('unknown')
  expect(byDawn([glimpse, glimpse])).toBe('unknown')
  expect(byDawn([glimpse, arrival])).toBe('wet')
  expect(byDawn([wholeNight])).toBe('dry')
  expect(byDawn([arrival, wholeNight])).toBe('conflict')
  expect(() => byDawn([{flow:'seen'} as any])).toThrow()
})

test('every combination once, each contrast holds the other conditions fixed', () => {
  const all = [...settings()]
  expect(all.length).toBe(64)
  expect(new Set(all.map(c => switches.map(k => Number(c[k])).join(''))).size).toBe(64)
  const summary = explore()
  expect(summary.contrasts.map(x => [x.key, x.different, x.same, x.unresolved])).toEqual([
    ['pump', 3, 21, 8], ['power', 3, 21, 8], ['tank', 9, 15, 8], ['valve', 15, 9, 8],
    ['gauge', 0, 16, 16], ['witness', 0, 16, 16]
  ])
  for (const row of summary.contrasts) expect(row.different + row.same + row.unresolved).toBe(row.pairs)
})

test('an operating pump can coexist with a dry outlet', () => {
  expect(observed({...example, valve:false})).toBe('dry')
  expect(observed({...example, valve:false, tank:true})).toBe('dry')
})

test('no observations, no verdict. Adding a witness can answer the question without supplying water', () => {
  for (const c of settings({gauge:false, witness:false})) {
    expect(observed(c)).toBe('unknown')
    expect(compare(c, 'pump').contrast).toBe('unresolved')
    expect(observed({...c, witness:true})).toBe(inModel(c))
    expect(inModel({...c, witness:true})).toBe(inModel(c))
    expect(inModel({...c, gauge:true})).toBe(inModel(c))
  }
})

test('a filled tank substitutes for a working pump, except when both paths are blocked', () => {
  expect(compare(example,'pump')).toMatchObject({off:'dry',on:'wet'})
  expect(compare({...example,tank:true},'pump')).toMatchObject({off:'wet',on:'wet'})
  expect(compare({...example,tank:true,valve:false},'pump')).toMatchObject({off:'dry',on:'dry'})
})

test('complements can succeed where neither resource alone can', () => {
  expect([...settings({valve:true, tank:false, gauge:true, witness:false})].map(observed))
    .toEqual(['dry','dry','dry','wet'])
})

test('replaying evidence cannot settle a contradiction or provide a missing reading', () => {
  expect(reconcile([])).toBe('unknown')
  expect(reconcile(['unknown','unknown'])).toBe('unknown')
  expect(reconcile(['wet','wet','unknown'])).toBe('wet')
  expect(reconcile(['wet','wet','dry'])).toBe('conflict')
  expect(reconcile(['conflict','wet'])).toBe('conflict')
  expect(() => reconcile(['broken' as any])).toThrow()
})

test('ill-defined inputs do not become negative findings', () => {
  expect(() => observed({} as any)).toThrow()
  expect(() => compare(example, 'name' as any)).toThrow()
  expect(() => [...settings({power:undefined})]).toThrow()
  expect(() => [...settings({other:false} as any)]).toThrow()
})
