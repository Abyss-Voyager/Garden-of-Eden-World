import {test,expect} from 'bun:test'
import {smallExample} from '../../integrations/word-check'

// The output of the real public phrase correction is compared here with
// an invented alternative. No historical proposal or prevented loss is inferred.
const [train,,task]=smallExample()
const reference=['列車運行','列車執行任務']
const original=[train.before,task.before]
const repairs={
  broad:original.map(s=>s.replaceAll('執行','運行')),
  narrow:[train.after,task.after],
}
const passing=(tests:readonly number[])=>{
  if(tests.length===0)return undefined
  if(tests.some(k=>k!==0&&k!==1))throw Error('Unknown check')
  return Object.entries(repairs).filter(([,output])=>tests.every(i=>output[i]===reference[i])).map(([k])=>k)
}

test('preserving a correct phrase separates two repairs without changing the output',()=>{
  expect(original).toEqual(['列車執行','列車執行任務'])
  expect(repairs.broad).toEqual(['列車運行','列車運行任務'])
  expect(repairs.narrow).toEqual(reference)
  expect(passing([0])).toEqual(['broad','narrow'])
  expect(passing([0,1])).toEqual(['narrow'])
  expect(passing([1])).toEqual(['narrow'])
  expect(repairs.narrow[1]).toBe(original[1])
  expect(passing([])).toBeUndefined()
  expect(()=>passing([2])).toThrow()
})

test('repeating the first observation cannot replace the protected example',()=>{
  expect(passing([0,0,0])).toEqual(passing([0]))
  expect(passing([1,0,1])).toEqual(passing([0,1]))
  expect(repairs.narrow).toEqual([train.after,task.after])
})

test('an earlier check may have screened a proposal only if the check was used',()=>{
  type Row={claim:string,step:number,kind:'write'|'compare'|'choose',ref:string}
  function witnessed(list:Row[]){
    const step=(kind:Row['kind'])=>list.filter(r=>r.kind===kind&&r.claim==='train'&&r.ref==='task-v1')
    const [write,run,decision]=[step('write'),step('compare'),step('choose')]
    return write.some(w=>run.some(r=>decision.some(d=>w.step<r.step && r.step<d.step)))
  }
  const sample:Row[]=(['write','compare','choose'] as const)
    .map((kind,i)=>({claim:'train',step:i+1,kind,ref:'task-v1'}))
  expect(witnessed(sample)).toBe(true)
  expect(witnessed(sample.toReversed())).toBe(true)
  // Changing or removing evidence makes prior use unestablished.
  expect(witnessed([sample[0],sample[2]])).toBe(false)
  expect(witnessed([{...sample[0],step:4},sample[1],sample[2]])).toBe(false)
  expect(witnessed([sample[0],{...sample[1],ref:'other'},sample[2]])).toBe(false)
  expect(witnessed([sample[0],{...sample[1],claim:'another'},sample[2]])).toBe(false)
})

// The earlier witnessed() example checks only the sequence of references.
// In this second exercise keep the test outcome and the decision separate.
type Cycle={problem:string,version:string}
type Note=Cycle & {id:string,at:number,role:'warning'|'expectation'}
type Trial=Cycle & {id:string,at:number,kind:'copy'|'submitted',patch:string,check:string,outcome:'pass'|'fail'}
type Choice=Cycle & {at:number,read:string[],rejected:{patch:string,reason:string}[]}
function history(notes:Note[],trials:Trial[],choice:Choice){
  const rows=[...notes,...trials]
  if(rows.some(r=>!r.id.trim()||!Number.isSafeInteger(r.at)||r.at<0)||
     !Number.isSafeInteger(choice.at)||choice.at<0||new Set(rows.map(r=>r.id)).size!==rows.length)
    throw Error('Unclear reference or time')
  const same=(r:Cycle)=>r.problem===choice.problem&&r.version===choice.version
  const prior=notes.filter(n=>same(n)&&n.at<choice.at)
  const used=trials.filter(r=>same(r)&&r.at<choice.at&&
    prior.some(n=>n.role==='expectation'&&n.id===r.check&&n.at<r.at))
  const rejected=used.filter(r=>r.kind==='submitted'&&r.outcome==='fail'&&
    choice.rejected.some(x=>x.patch===r.patch&&x.reason===r.id))
  const warnings=prior.filter(n=>n.role==='warning')
  const refs=(a:{id:string}[])=>a.map(r=>r.id).sort()
  return {
    warnings:refs(warnings),acknowledged:refs(warnings.filter(n=>choice.read.includes(n.id))),
    compared:refs(used),failedCopies:refs(used.filter(r=>r.kind==='copy' && r.outcome==='fail')),
    rejectedWithReference:refs(rejected),
  }
}

test('warnings survive even if no bad candidate was submitted',()=>{
  const scope={problem:'train',version:'first'}
  const early:Note={...scope,id:'Warn',at:1,role:'warning'}
  const guard:Note={...scope,id:'Preserve',at:3,role:'expectation'}
  const pass:Trial={...scope,id:'Run',at:4,kind:'submitted',patch:'narrow',check:'Preserve',outcome:'pass'}
  const decision:Choice={...scope,at:5,read:['Warn'],rejected:[]}
  const before=history([early,guard],[pass],decision)
  expect(before).toEqual({warnings:['Warn'],acknowledged:['Warn'],compared:['Run'],failedCopies:[],rejectedWithReference:[]})
  expect(history([early],[],{...decision,read:[]})).toEqual({
    ...before,acknowledged:[],compared:[],
  })
  expect(history([early,guard],[pass],{...decision,rejected:[{patch:'narrow',reason:'Run'}]}).rejectedWithReference).toEqual([])
  expect(history([early,guard],[{...pass,at:2}],decision).compared).toEqual([])
  expect(history([early,guard],[{...pass,version:'later'}],decision).compared).toEqual([])
  expect(history([early,guard],[{...pass,check:'Warn'}],decision).compared).toEqual([])
  expect(history([early,guard],[{...pass,at:5}],decision).compared).toEqual([])
  expect(()=>history([early,early],[pass],decision)).toThrow()
})

test('a failed copy, an actual submission and a rejection citing the test are separate records',()=>{
  const scope={problem:'train',version:'first'}
  const notes:Note[]=[{...scope,id:'Preserve',at:2,role:'expectation'}]
  const failed:Trial={...scope,id:'Run',at:3,kind:'submitted',patch:'broad',check:'Preserve',outcome:'fail'}
  const d:Choice={...scope,at:4,read:[],rejected:[{patch:'broad',reason:'Run'}]}
  const copy=history(notes,[{...failed,kind:'copy'}],d)
  expect(copy.failedCopies).toEqual(['Run'])
  expect(copy.rejectedWithReference).toEqual([])
  expect(history(notes,[failed],{...d,rejected:[]}).rejectedWithReference).toEqual([])
  expect(history(notes,[failed],{...d,rejected:[{patch:'other',reason:'Run'}]}).rejectedWithReference).toEqual([])
  expect(history(notes,[failed],{...d,rejected:[{patch:'broad',reason:'other'}]}).rejectedWithReference).toEqual([])
  expect(history(notes,[failed],d).rejectedWithReference).toEqual(['Run'])
})
