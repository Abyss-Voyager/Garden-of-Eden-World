import {expect,test} from 'bun:test'
import {inOneCopy,contributions} from './two-entries'
import {phrases} from './word-check'

// These small examples illustrate the arithmetic independently of the
// optional comparison of the full public dictionary and upstream test.
const table=phrases('運行\t執行\n列車運行\t列車運行\n火車運行\t火車運行\n')
const partA=['列车运行','列車運行'] as const
const partB=['火车运行','火車運行'] as const
const control=['列车执行任务','列車執行任務'] as const

test('both changes are needed for a whole sentence even with unequal section counts',()=>{
  const questions=[partA,control,partB,['火车运行时间','火車運行時間'] as const]
  const snapshot=[...table]
  const q=Object.values(inOneCopy(questions,table))
  expect(q.map(r=>r.matches)).toEqual([1,2,3,4])
  expect(q.map(r=>r.whole)).toEqual([false,false,false,true])
  expect(contributions(q.map(r=>r.matches))).toEqual({base:1,gain:3,average:[1,2]})
  expect(contributions(q.map(r=>Number(r.whole)))).toEqual({base:0,gain:1,average:[0.5,0.5]})
  expect([...table]).toEqual(snapshot)
})

test('adding copies affects a count without fixing another kind of phrase',()=>{
  for(let n=1;n<=8;n++){
    const cases=[partA,control,...Array(n).fill(partB)]
    const q=Object.values(inOneCopy(cases,table))
    expect(contributions(q.map(r=>r.matches)).average).toEqual([1,n])
    expect(contributions(q.map(r=>Number(r.whole))).average).toEqual([0.5,0.5])
  }
  expect(contributions([14,16,22,24])).toEqual({base:14,gain:10,average:[2,8]})
  expect(contributions([11,13,11,13])).toEqual({base:11,gain:2,average:[2,0]})
  expect(contributions([0,1,0,1]).average).toEqual([1,0])
})

test('a passed control cannot earn the two later entries a second copy of its credit',()=>{
  const q=Object.values(inOneCopy([control],table))
  expect(contributions(q.map(r=>r.matches))).toEqual({base:1,gain:0,average:[0,0]})
  expect(()=>inOneCopy([],table)).toThrow()
  expect(()=>inOneCopy([partA],new Map())).toThrow()
  expect(()=>inOneCopy([['','empty']],table)).toThrow()
  expect(()=>contributions([0,1,1])).toThrow()
  expect(()=>contributions([0,1,1,Infinity])).toThrow()
})

import {alternatives} from './two-entries'

test('a hypothetical third entry can replace both specific entries on this test',()=>{
  const q=[partA,partB,control,['火车运行时间','火車運行時間'] as const]
  const result=alternatives(q,table)
  expect(result.parts.values).toEqual([1,2,3,4,4,4,4,4])
  expect(result.sentence.values).toEqual([0,0,0,1,1,1,1,1])
  expect(result.parts.loss).toEqual([0,0,0])
  expect(result.sentence.loss).toEqual([0,0,0])
  expect(result.sentence.increments).toEqual([1,1,4])
  expect(result.parts.increments).toEqual([3,6,9])
  expect(result.parts.orders).toBe(6)
  expect(table.has('車運行')).toBe(false)
  expect(()=>alternatives(q,new Map(table).set('車運行','車運行'))).toThrow()
})

test('an extra invented question can distinguish a shared entry from two specific ones',()=>{
  // Invented expected text, not a claim of correct usage. The alternate
  // requirement reverses the score on the last part.
  const demo=[partA,partB,['客车运行','客車運行'] as const]
  const reversed=[partA,partB,['客车运行','客車執行'] as const]
  const broad=alternatives(demo,table)
  const narrow=alternatives(reversed,table)
  expect(broad.parts.values).toEqual([0,1,1,2,3,3,3,3])
  expect(narrow.parts.values).toEqual([1,2,2,3,2,2,2,2])
  expect(broad.sentence.increments).toEqual([0,0,6])
  expect(narrow.sentence.increments).toEqual([1,1,-2])
  expect(narrow.sentence.loss).toEqual([0,0,-1])
})
