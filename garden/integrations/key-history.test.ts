import {expect,test} from 'bun:test'
import {pairs,sections} from './key-history'
import {applyPhrases,phrases} from './word-check'

const mock=(q:string,a:string)=>JSON.stringify({cases:[{
  id:'BYVoid_OpenCC_Issue_1313_zhixing_s2twp',input:q,expected:{s2twp:a},
}]})
const original='A B C D E F G H I J'
const next='列车运行 列车运行图 列车执行任务 '+original
const right='列車運行 列車運行圖 列車執行任務 '+original
const before='運行\t執行\n'
const after=before+'列車運行\t列車運行\n'

test('the previously published ten parts cannot distinguish these tables',()=>{
  expect(sections(mock(original,original),mock(next,right),before,after))
    .toEqual([[10,10,10],[1,0,1],[2,1,2],[13,11,13]])
})

test('do not compare totals after moving a question or changing an old answer',()=>{
  for(const changed of [next.replace('A B','B A'),next.slice(0,-2)]){
    expect(()=>sections(mock(original,original),mock(changed,right),before,after)).toThrow()
  }
  expect(()=>sections(mock(original,original),mock(next,right.replace('A B','A C')),before,after)).toThrow()
  expect(()=>sections(mock(original,original),mock(next,right),before,after+'A\tB\n')).toThrow()
  expect(()=>pairs(mock('',''))).toThrow()
})

test('a jointly changed answer can give a bad conversion full marks',()=>{
  const question='列车执行任务'
  const reference='列車執行任務'
  const wrong='列車運行任務'
  const outputs=[before,before+'列車執行任務\t'+wrong+'\n',before].map(text=>applyPhrases(question,phrases(text)))
  expect(outputs.map(v=>v===wrong)).toEqual([false,true,false])
  expect(outputs.map(v=>v===reference)).toEqual([true,false,true])
})

test('the file comparison requires explicit opt-in and accepts no extra arguments',()=>{
  for(const args of [[],['--fetch','extra']]){
    const p=Bun.spawnSync([process.execPath,'--no-install','run',import.meta.dir+'/key-history.ts',...args])
    expect(p.exitCode).toBe(2)
    expect(p.stdout.length).toBe(0)
    expect(p.stderr.toString()).toContain('Usage:')
  }
})
