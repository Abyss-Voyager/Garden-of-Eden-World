// The public inputs are plain text. Compare one phrase case using this
// project's small matcher. No foreign program or installation is needed.
import {strict as assert} from 'node:assert'
import {applyPhrases,phrases} from './word-check'
import {pairs} from './key-history'

const switches=[['車運行','車運行'],['運行時間','運行時間'],['運行時','執行時期']] as const
const traditional=new Map(['时時','间間','状狀','态態','输輸'].map(x=>[x[0],x[1]] as const))

export function compareWords(questions:ReadonlyArray<readonly [string,string]>,words:ReadonlyMap<string,string>){
  assert.ok(questions.length && questions.every(([x,y])=>x&&y&&!/\s/.test(x+y)))
  for(const [word,value] of switches)assert.equal(words.get(word),value)
  assert.equal(words.get('運行'),'執行')
  assert.ok(!words.has('列車運行')&&!words.has('火車運行'))
  return Array.from({length:8},(_,bits)=>{
    const copy=new Map(words)
    let kept=''
    for(const [j,[key]] of switches.entries()){
      if(bits & (1<<j))kept+='CDE'[j]
      else copy.delete(key)
    }
    const apply=(s:string)=>applyPhrases(Array.from(s,c=>traditional.get(c)??c).join(''),copy)
    const actual=questions.map(([s])=>apply(s))
    const wrong=questions.flatMap(([,wanted],n)=>actual[n]===wanted?[]:[n+1])
    assert.equal(apply(questions.map(x=>x[0]).join(' ')),actual.join(' '))
    return {kept:kept||'-',count:questions.length-wrong.length,wrong,time:apply('运行时间')}
  })
}

const base='https://raw.githubusercontent.com/'
const inputs=[
  ['laisuk/opencc-fmmseg/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt','a2a4e14c826fc695fabab8100929e4ef0f9dc9fa77794d44eb19045468356b63'],
  ['BYVoid/OpenCC/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json','b6675bdc796f381d4fbb48b626f5481d22050c91c83810fe84d4f9a425644f74'],
] as const

async function get([path,id]:typeof inputs[number]){
  const res=await fetch(base+path,{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)})
  assert.ok(res.ok)
  const bytes=await res.arrayBuffer()
  assert.equal(new Bun.CryptoHasher('sha256').update(bytes).digest('hex'),id)
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes)
}

export function verifyWords(dict:string,tests:string){
  const questions=pairs(tests)
  assert.equal(questions.length,24)
  assert.deepEqual(questions[13],['运行时间','執行時間'])
  const rows=compareWords(questions,phrases(dict))
  const trains=[1,2,4,5,6,7,8,9,10,11], fewer=trains.filter(i=>i!==5)
  assert.deepEqual(rows.map(r=>r.wrong),[trains,[],[...fewer,14],[14],[...trains,14],[14],[...fewer,14],[14]])
  assert.deepEqual(rows.map(r=>r.count),[14,24,14,23,13,23,14,23])
  assert.deepEqual(rows.map(r=>r.time),['執行時間','執行時間','運行時間','運行時間','執行時期間','執行時期間','運行時間','運行時間'])
  return rows
}

if(import.meta.main){
  if(Bun.argv.length===3&&Bun.argv[2]==='--fetch'){
    const [dict,tests]=await Promise.all(inputs.map(get))
    console.table(verifyWords(dict,tests))
  }else console.log('Use --fetch to check two fixed public text files.')
}
