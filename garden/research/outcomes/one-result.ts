// Two fictional needs were named in advance in the bounty example.
// Reviewers must first decide what each report refers to. This small
// exercise cannot infer a new outcome from a filename, hash or label.
export const requirements={
  amounts:['correct','misallocated'],
  receipt:['C','E','F','M','Q'],
} as const

type Goal=keyof typeof requirements
export type Note={
  trial:string,goal:Goal,example:string,agrees:boolean,
  reports:number
}
export type Finding='open'|'failed'|'conflict'|'passed'
const goals=Object.keys(requirements) as Goal[]
export function scoreTrial(trial:string,notes:readonly Note[]){
  const ok=(s:string)=>typeof s==='string'&&s.trim()!==''&&s.trim()===s
  if(!ok(trial))throw Error('Name one trial')
  const seen=new Map<string,Set<boolean>>()
  for(const n of notes){
    if(!ok(n.trial)||!goals.includes(n.goal)
      || !(requirements[n.goal] as readonly string[]).includes(n.example)
      || typeof n.agrees!=='boolean'||!Number.isSafeInteger(n.reports)||n.reports<1)
      throw Error('Unexpected paper evidence')
    if(n.trial!==trial)continue
    const k=n.goal+'/'+n.example
    if(!seen.has(k))seen.set(k,new Set())
    // A positive count says at least one report exists. No vote weights.
    seen.get(k)!.add(n.agrees)
  }
  const decision=(goal:Goal):Finding=>{
    const cells=requirements[goal].map(x=>seen.get(goal+'/'+x))
    if(cells.some(c=>c?.size===2))return 'conflict'
    if(cells.some(c=>c?.has(false)))return 'failed'
    if(cells.some(c=>!c))return 'open'
    return 'passed'
  }
  const result={amounts:decision('amounts'),receipt:decision('receipt')}
  return {...result,shown:goals.filter(k=>result[k]==='passed')}
}

// Assumes a prior review has established that the same two needs,
// examples and conditions still apply. This is a comparison of evidence,
// never a withdrawal of an earlier record or an instruction to pay.
export function compareTrials(first:string,later:string,notes:readonly Note[]){
  if(first===later)throw Error('Need two distinct trials')
  const a=scoreTrial(first,notes).shown,b=scoreTrial(later,notes).shown
  return {
    retained:a.filter(k=>b.includes(k)),
    noLongerShown:a.filter(k=>!b.includes(k)),
    newlyShown:b.filter(k=>!a.includes(k)),
  }
}

// The sequence and trial identities are supplied by the reviewer.
// Count a return only as a return to the record. A gap may mean that
// evidence was missing, so this alone cannot prove a repair or an author.
export function paperHistory(trials:readonly string[],notes:readonly Note[]){
  if(!trials.length||new Set(trials).size!==trials.length)throw Error('Use a dated sequence of distinct trials')
  if(notes.some(n=>!trials.includes(n.trial)))throw Error('Unplaced trial')
  const ever=new Set<Goal>()
  let previous:Goal[]=[]
  return trials.map(trial=>{
    const {shown,...states}=scoreTrial(trial,notes)
    const firstHere=shown.filter(k=>!ever.has(k))
    const again=shown.filter(k=>ever.has(k)&&!previous.includes(k))
    const stayed=shown.filter(k=>previous.includes(k))
    const missingNow=previous.filter(k=>!shown.includes(k))
    for(const k of shown)ever.add(k)
    previous=shown
    return {trial,states,firstHere,again,stayed,missingNow,distinct:ever.size}
  })
}

// A separate list states which trials to expect, in the agreed order.
// This exercise can detect omissions relative to that list. It cannot
// certify the list itself, the date, or the meaning of the two goals.
export function firstOnList(expected:readonly string[],notes:readonly Note[]){
  const history=paperHistory(expected,notes)
  const prior=history.slice(0,-1)
  const last=history.at(-1)!
  const checked=new Set(notes.map(n=>n.trial))
  const classify=(goal:Goal)=>{
    if(last.states[goal]!=='passed')return 'not-shown-now'
    if(prior.some(t=>t.states[goal]==='passed'))return 'seen-before'
    if(prior.some(t=>t.states[goal]!=='failed'))return 'uncertain'
    return 'first-on-list'
  }
  return {
    missingTrials:expected.filter(t=>!checked.has(t)),
    amounts:classify('amounts'),
    receipt:classify('receipt')
  }
}

// A third piece of paper, imagined to be kept separately. One line
// records that a particular observation was handed in. This does not
// prove that the archived observation, key or date was truthful.
export type Slip = Note & {ticket:string}
export type Sitting = {trial:string,day:number}
export type Register = {sittings:readonly Sitting[],archive:readonly Slip[]}

function indexTickets(list:readonly Slip[]){
  const index=new Map<string,Slip>()
  for(const s of list){
    if(typeof s.ticket!=='string'||s.ticket.trim()===''||s.ticket.trim()!==s.ticket||
       index.has(s.ticket))throw Error('Expected distinct receipt numbers')
    index.set(s.ticket,s)
  }
  return index
}

export function compareRegister(register:Register,present:readonly Slip[]){
  const dates=register.sittings.map(t=>t.day)
  if(!dates.every(n=>Number.isSafeInteger(n)&&n>0))throw Error('Expected whole days')
  if(new Set(dates).size!==dates.length)throw Error('The sequence is unresolved')
  const trials=[...register.sittings].sort((a,b)=>a.day-b.day).map(t=>t.trial)
  const archive=indexTickets(register.archive),now=indexTickets(present)
  const missing=Array.from(archive.keys()).filter(k=>!now.has(k)).sort()
  const extra=Array.from(now.keys()).filter(k=>!archive.has(k)).sort()
  const altered=Array.from(archive.keys()).filter(k=>{
    const a=archive.get(k)!,b=now.get(k)
    return b&&(a.trial!==b.trial||a.goal!==b.goal||a.example!==b.example||
      a.agrees!==b.agrees||a.reports!==b.reports)
  }).sort()
  // Even if the pages all exist, a disputed line might be missing.
  // Do not infer that the final version was first from a partial copy.
  const differences={missing,extra,altered}
  if(missing.length||extra.length||altered.length)return {...differences,comparison:null}
  const history=paperHistory(trials,present)
  const latest=history.at(-1)!
  const prior=history.slice(0,-1)
  const after=(goal:Goal)=>{
    if(latest.states[goal]!=='passed')return 'not-shown-now'
    if(!prior.some(t=>t.states[goal]==='passed'))return 'no-earlier-pass-in-record'
    return ({
      passed:'also-passed-before',
      failed:'pass-after-failure',
      open:'pass-after-gap',
      conflict:'pass-after-dispute'
    } as const)[prior.at(-1)!.states[goal]]
  }
  return {...differences,comparison:{
    order:trials,first:firstOnList(trials,present),amounts:after('amounts'),receipt:after('receipt')
  }}
}
