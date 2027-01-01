import {expect,test} from 'bun:test'
import {compareWords} from './other-garden'
const q=[
  ['列车运行','列車運行'],['火车运行','火車運行'],
  ['火车运行时间','火車運行時間'],['运行时间','執行時間'],
  ['列车执行任务','列車執行任務'],
] as const
const sheet=new Map([['運行','執行'],['車運行','車運行'],['運行時間','運行時間'],['運行時','執行時期']])
test('an entry can fix a train phrase while changing a separate example',()=>{
  const prior=[...sheet]
  const rows=compareWords(q,sheet)
  expect(rows.map(r=>r.kept)).toEqual(['-','C','D','CD','E','CE','DE','CDE'])
  expect(rows.map(r=>r.wrong)).toEqual([[1,2,3],[],[1,2,4],[4],[1,2,3,4],[4],[1,2,4],[4]])
  expect([...sheet]).toEqual(prior)
})
test('two different misses can hide behind equal totals',()=>{
  const r=compareWords(q,sheet)
  expect([r[7].time,r[5].time,r[3].time,r[1].time]).toEqual(['運行時間','執行時期間','運行時間','執行時間'])
  expect([r[7].count,r[5].count,r[3].count,r[1].count]).toEqual([4,4,4,5])
})
test('a different answer to an unchanged prompt can reverse a comparison',()=>{
  const a=compareWords(q,sheet)
  const b=compareWords(q.map(([x,y],i)=>[x,i===3?'運行時間':y] as const),sheet)
  expect([a[1].count,a[7].count,b[1].count,b[7].count]).toEqual([5,4,4,5])
})
test('the question and the three dictionary switches must all be present',()=>{
  expect(()=>compareWords([],sheet)).toThrow()
  const copy=new Map(sheet)
  copy.delete('車運行')
  expect(()=>compareWords(q,copy)).toThrow()
  expect(()=>compareWords(q,new Map(sheet).set('火車運行','火車運行'))).toThrow()
})
