import {test, expect} from 'bun:test'
import {byDawn} from './orchard'
import {dated, type Report} from './window'

const trial = {run:'Night',outlet:'East',start:0,end:6}
function note(source:string, start:number, end:number, flow:Report['flow']='absent'):Report {
  return {...trial,source,start,end,flow}
}

test('time ranges add information that a list of partial reports cannot supply', () => {
  const halves = [note('A',0,3),note('B',3,6)]
  const sight = note('C',2,4,'seen')
  const undated = halves.map(({flow})=>({flow,coverage:'partial' as const}))
  expect(byDawn(undated)).toBe('unknown')
  expect(byDawn([...undated,{flow:'seen',coverage:'partial'}])).toBe('wet')
  expect(dated(trial,halves).finding).toBe('dry')
  expect(dated(trial,[...halves,sight])).toEqual({
    finding:'conflict',dry:[[0,6]],disputed:['C'],uncontested:[],
  })
  const gap = [halves[0],note('D',4,6)]
  expect(dated(trial,gap).finding).toBe('unknown')
  expect(dated(trial,[...gap,sight]).finding).toBe('wet')
  expect(dated(trial,[halves[0],note('E',2,5)]).finding).toBe('unknown')
  expect(dated(trial,[...Array(100).fill(halves[0])]).finding).toBe('unknown')
})

test('a specific contradiction survives even if water was seen later', () => {
  const rows = [note('A',1,3),note('B',2,3,'seen')]
  expect(dated(trial,rows).finding).toBe('conflict')
  const more = [...rows,note('C',3,4,'seen')]
  expect(dated(trial,more)).toEqual({
    finding:'wet',dry:[[1,3]],disputed:['B'],uncontested:['C'],
  })
  expect(dated(trial,more.toReversed())).toEqual(dated(trial,more))
  expect(dated(trial,[...more,...rows])).toEqual(dated(trial,more))
})

test('different experiments and clocks cannot silently fill each other’s gaps', () => {
  const a = note('A',0,3)
  for (const altered of [
    {run:'NextNight'}, {outlet:'West'}, {start:-1}, {end:7}, {start:3},
    {end:1.25}, {source:' '}, {flow:'bad'}, {start:NaN}, {run:undefined},
  ]) expect(() => dated(trial,[a,{...note('B',0,3),...altered} as Report])).toThrow()
  expect(() => dated(trial,[a,note('A',3,6)])).toThrow()
  expect(() => dated(trial,[a,note('A',0,3,'seen')])).toThrow()
  expect(() => dated({...trial,end:0},[])).toThrow()
  expect(dated(trial,[]).finding).toBe('unknown')
})

test('interval union agrees with direct tick inspection on every four-tick dry set', () => {
  const scope = {...trial,end:4}
  const spans: Report[] = []
  for(let i=0;i<4;i++) for(let j=i+1;j<=4;j++) spans.push(note('n'+spans.length,i,j))
  expect(spans.length).toBe(10)
  for(let mask=0;mask<2**spans.length;mask++) {
    const signals = spans.filter((_,i)=>mask & (1<<i))
    const dry = [0,1,2,3].map(t=>signals.some(r=>r.start<=t && t<r.end))
    expect(dated(scope,signals).finding).toBe(dry.every(Boolean)?'dry':'unknown')
    for (const {start,end} of spans) {
      const contradicted = dry.slice(start,end).every(Boolean)
      expect(dated(scope,[...signals,note('Sight',start,end,'seen')]).finding)
        .toBe(contradicted?'conflict':'wet')
    }
  }
})
