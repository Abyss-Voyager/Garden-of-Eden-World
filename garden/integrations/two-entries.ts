// Study two entries of one phrase dictionary against one fixed test.
// Inputs are public text data only. No upstream software runs here.
import {applyPhrases,phrases,readWordSample} from './word-check'
import {pairs} from './key-history'

const a='列車運行', b='火車運行'
const extra=new Map(['时時','间間','状狀','态態','输輸'].map(word=>[word[0],word[1]] as const))
type Example=readonly [string,string]
const convert=(s:string,d:ReadonlyMap<string,string>)=>
  applyPhrases(Array.from(s,c=>extra.get(c)??c).join(''),d)
const check=(condition:boolean)=>{
  if(!condition)throw Error('Unexpected comparison data')
}
function score(test:Example[],table:ReadonlyMap<string,string>){
  const wrong=test.flatMap(([x,y],i)=>convert(x,table)===y?[]:[i+1])
  const whole=convert(test.map(t=>t[0]).join(' '),table)===test.map(t=>t[1]).join(' ')
  check((wrong.length===0)===whole)
  return {matches:test.length-wrong.length,wrong,whole}
}

export function inOneCopy(test:Example[],full:ReadonlyMap<string,string>){
  check(test.length>0 && test.every(([x,y])=>!!x&&!!y&&!/\s/.test(x+y)))
  check(full.get(a)===a&&full.get(b)===b)
  const run=(omitted:string[])=>score(test,new Map([...full].filter(([k])=>!omitted.includes(k))))
  return {neither:run([a,b]),aOnly:run([b]),bOnly:run([a]),both:run([])}
}

// Compare two joining orders. Keep half units when measuring a binary goal.
// The score without either change is baseline and belongs to neither change.
export function contributions(values:number[]) {
  check(values.length===4 && values.every(n=>Number.isInteger(n)&&n>=0&&n<1e6))
  const [base,first,second,together]=values
  const aThenB=[first-base,together-first]
  const bThenA=[together-second,second-base]
  const average=aThenB.map((v,i)=>(v+bThenA[i])/2)
  return {base,gain:together-base,average}
}

const october='bcf847cf3fbd79c74779567f9a491ea8ab878183'
const parent='7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2'
const later='a5180266ceec7881fa10e487d4c49f513ba80d9f'
const lexicon='data/dictionary/TWPhrases.txt', tests='test/testcases/testcases.json'
const files=[
  [october,lexicon,'2651c81e5299b1eb129fc2190818ee4f5540c96148c6a18c1b02ff08e17b5826'],
  [parent,lexicon,'179216679215b047410b8710aaeee6390dc90f3a446cf6f04b0e1267661e40a6'],
  [later,lexicon,'d443147f322c6a32276e55323e30077dcce83b1fdb774a554971fab136985c89'],
  [later,tests,'b6675bdc796f381d4fbb48b626f5481d22050c91c83810fe84d4f9a425644f74'],
] as const

async function get([version,path,digest]:typeof files[number]){
  const url='https://raw.githubusercontent.com/BYVoid/OpenCC/'+version+'/'+path
  const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(15000)})
  check(r.ok)
  const bytes=await r.arrayBuffer()
  check(new Bun.CryptoHasher('sha256').update(bytes).digest('hex')===digest)
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes)
}

async function compare(){
  const [oct,priorB,latest,test,priorA,first,testA]=await Promise.all([
    ...files.map(get),readWordSample('previous'),readWordSample('current'),readWordSample('tests'),
  ])
  check(latest.replace(b+'\t'+b+'\n','')===priorB)
  check(first.replace(a+'\t'+a+'\n','')===priorA)
  const longer=pairs(test),shorter=pairs(testA)
  check(longer.length===24 && shorter.length===13)
  check(JSON.stringify([...longer.slice(0,3),...longer.slice(14)])===JSON.stringify(shorter))
  const sequence=[oct,priorA,first,priorB,latest].map(t=>score(longer,phrases(t)))
  check(sequence.map(r=>r.matches).join(',')==='14,14,16,16,24')

  check(sequence[0].wrong.join()===sequence[1].wrong.join())
  check(sequence[2].wrong.join()===sequence[3].wrong.join())
  const all=phrases(latest)
  const fixed=Object.values(inOneCopy(longer,all))
  const earlier=Object.values(inOneCopy(shorter,all))
  check(fixed.map(row=>row.matches).join(',')==='14,16,22,24')
  check(earlier.map(row=>row.matches).join(',')==='11,13,11,13')
  check(fixed[1].wrong.join(',')==='4,5,6,7,8,9,10,11'&&fixed[2].wrong.join(',')==='1,2')
  const bySection=contributions(fixed.map(row=>row.matches))
  const bySentence=contributions(fixed.map(row=>Number(row.whole)))
  return {sequence,fixed,bySection,bySentence,earlier}
}
if(import.meta.main){
  if(Bun.argv.length!==3 || Bun.argv[2]!=='--fetch'){
    console.error('Usage: bun run integrations/two-entries.ts --fetch')
    process.exitCode=2
  }else{
    try{console.log(JSON.stringify(await compare()))}
    catch{console.error('Public files unavailable, changed or inconsistent.');process.exitCode=1}
  }
}

// A deliberately invented substitute. Never inserted in a real dictionary.
// Test each possible subset of A, B and the shorter entry C against the
// same saved words. This is a sensitivity check on a single exercise.
export function alternatives(test:Example[],dictionary:ReadonlyMap<string,string>){
  const c='車運行'
  check(!dictionary.has(c))
  const {neither,aOnly,bOnly,both}=inOneCopy(test,dictionary)
  const extended=inOneCopy(test,new Map(dictionary).set(c,c))
  const results=[neither,aOnly,bOnly,both,...Object.values(extended)]
  // A, B and C use bits 1, 2 and 4. All six orders are equally weighted.
  function trace(goal:(row:typeof results[number])=>number){
    const values=results.map(goal)
    const increments=[0,0,0],loss=[0,1,2].map(i=>values[7]-values[7^(1<<i)])
    const sequences=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
    for(const order of sequences){
      let mask=0
      for(const member of order){
        const old=mask
        mask|=1<<member
        increments[member]+=values[mask]-values[old]
      }
    }
    check(increments.reduce((x,y)=>x+y,0)===6*(values[7]-values[0]))
    return {values,loss,increments,orders:sequences.length}
  }
  return {parts:trace(x=>x.matches),sentence:trace(x=>Number(x.whole))}
}

export async function thirdEntry(){
  const [dict,text]=await Promise.all([get(files[2]),get(files[3])])
  const selected='BYVoid_OpenCC_Issue_1313_zhixing_s2twp'
  const cases=Bun.JSONC.parse(text).cases as {id:string,input:string,expected:Record<string,string>}[]
  const questions=cases.filter(r=>typeof r.input==='string'&&typeof r.expected?.s2twp==='string')
  const outside=questions.filter(r=>r.id!==selected)
  check(cases.length===323&&questions.length===117&&outside.length===116)
  check(new Set(questions.map(r=>r.id)).size===117)
  const otherMatches=outside.filter(r=>/[車车][运運]行/.test(r.input)).length
  check(otherMatches===0)
  const comparisons=alternatives(pairs(text),phrases(dict))
  check(comparisons.parts.values.join(',')==='14,16,22,24,24,24,24,24')
  check(comparisons.parts.increments.join(',')==='6,24,30')
  check(comparisons.sentence.increments.join(',')==='1,1,4')
  // This counts literal input strings only. The narrow routine is not a
  // general converter for the other cases. Engine checks are separate.
  return {comparisons,otherQuestions:outside.length,otherMatches}
}
