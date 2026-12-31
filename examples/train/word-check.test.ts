import {expect,test} from 'bun:test'
import {applyPhrases,phrases,smallExample} from './word-check'

test('the train changes, and the ordinary action retains its meaning',()=>{
  const cases=smallExample()
  expect(cases.map(x=>x.before)).toEqual(['列車執行','列車執行圖','列車執行任務','執行程式'])
  expect(cases.map(x=>x.after)).toEqual(['列車運行','列車運行圖','列車執行任務','執行程式'])
  expect(cases.filter(x=>x.before!==x.after)).toHaveLength(2)
})

test('only the longest phrase at this location wins, without rewriting its output',()=>{
  const terms=phrases('# toy\nA\tX\nAB\tY Z\nX\tA')
  expect(applyPhrases('ABAX',terms)).toBe('YXA')
  expect(applyPhrases('🍏AB',terms)).toBe('🍏Y')
  expect(applyPhrases('',terms)).toBe('')
  expect(()=>phrases('a\tb\na\tc')).toThrow()
  expect(()=>phrases('a\tb\tc')).toThrow()
  expect(()=>phrases('bad line')).toThrow()
})

test('an extra argument cannot select a URL',()=>{
  const p=Bun.spawnSync([process.execPath,'--no-install','run',import.meta.dir+'/word-check.ts',
    '--fetch','extra'])
  expect(p.exitCode).toBe(2)
  expect(p.stdout.length).toBe(0)
  expect(p.stderr.toString()).toContain('Usage:')
})
