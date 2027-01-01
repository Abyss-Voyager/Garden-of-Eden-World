import {expect,test} from 'bun:test'
import {entries,compareTables,observations} from './packed'
const csv=await Bun.file(import.meta.dir+'/engine-words.csv').text()

test('read character sequences as keys and reject a truncated or trailing frame',()=>{
  // An invented CBOR example of tw_phrases.map with one two-character key.
  const fixture=Uint8Array.from([0xa1,0x6a,...Buffer.from('tw_phrases'),0xa1,0x63,...Buffer.from('map'),
    0xa1,0x82,0x61,65,0x61,66,0x61,67])
  expect([...entries(fixture)]).toEqual([['AB','C']])
  for(let i=0;i<fixture.length;i++)expect(()=>entries(fixture.slice(0,i))).toThrow()
  expect(()=>entries(Uint8Array.from([...fixture,0]))).toThrow()
  expect(()=>entries(Uint8Array.of(0xbf,0xff))).toThrow()
})

test('same size can conceal changed values and missing terms',()=>{
  const a=new Map([['A','a'],['B','b'],['C','c']])
  const b=new Map([['A','a'],['B','x'],['D','c']])
  expect(compareTables(a,b)).toEqual({same:1,left:['C'],right:['D'],changed:['B']})
})
test('one changed answer flips which rows agree with the full key',()=>{
  const rows=observations(csv)
  expect(rows.map(r=>r.count)).toEqual([14,24,14,23,13,23,14,23])
  expect(rows.map(r=>r.alternate)).toEqual([13,23,15,24,13,23,15,24])
  expect(rows.filter(r=>r.count===24).map(r=>r.kept)).toEqual(['C'])
  expect(rows.filter(r=>r.alternate===24).map(r=>r.kept)).toEqual(['CD','CDE'])
  expect(rows[0].wrong.filter(n=>!rows[2].wrong.includes(n))).toEqual([5])
  expect(rows[2].wrong.filter(n=>!rows[0].wrong.includes(n))).toEqual([14])
})
test('two extra end-of-phrase checks stay separate from the 24 parts',()=>{
  const rows=observations(csv)
  expect(rows.filter(r=>r.rail).map(r=>r.kept)).toEqual(['D','CD','DE','CDE'])
  expect(rows.filter(r=>r.program).map(r=>r.kept)).toEqual(['-','C'])
  expect(rows.some(r=>r.rail&&r.program)).toBe(false)
  expect(()=>observations(csv.replace('執行時間','運行時間'))).toThrow()
  expect(()=>observations(csv.replace(/,Y{24},/,',Y,'))).toThrow()
  expect(()=>observations(csv.trim().split('\n').slice(0,-1).join('\n'))).toThrow()
})
