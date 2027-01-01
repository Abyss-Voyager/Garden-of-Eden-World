import { expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Only the small unquoted tables in this exercise. There are no wallet operations.
const base = join(import.meta.dir, '../../governance')
function rows(file: string, header: string) {
  const [first, ...data] = readFileSync(join(base, file), 'utf8').trimEnd().split(/\r?\n/)
  const keys = header.split(',')
  if (first !== header || new Set(keys).size !== keys.length) throw Error('Unexpected columns')
  return data.map(line => {
    const values = line.split(',')
    if (values.length !== keys.length || /["\r]/.test(line)) throw Error('Unexpected row')
    return Object.fromEntries(keys.map((key, i) => [key, values[i]])) as Record<string, string>
  })
}

function positive(s: string) {
  if (!/^[1-9]\d*$/.test(s) || !Number.isSafeInteger(Number(s))) throw Error('Expected small whole units')
  return Number(s)
}

type Row = Record<string, string>
const share = (r: Row) => JSON.stringify([r.book, r.share])
const movement = (r: Row) => JSON.stringify([r.network, r.transaction, r.position])

function index(data: Row[], key: (r: Row) => string) {
  const result = new Map<string, Row>()
  for (const row of data) {
    if (result.has(key(row)) || Object.values(row).some(x => !x.trim())) throw Error('Ambiguous source')
    result.set(key(row), row)
  }
  return result
}

const obligations = rows('bounties/examples/obligations.csv', 'book,share,fund,network,unit,beneficiary,due')
const transfers = rows('bounties/examples/transfers.csv', 'network,transaction,position,fund,unit,recipient,amount,observed')
const matches = rows('bounties/examples/matches.csv', 'example,book,share,network,transaction,position,assigned')
const due = index(obligations, share)
const receipts = index(transfers, movement)

// A flag invalidates the proposed match set. A clean example checks arithmetic
// only for the shares it mentions. It cannot establish consent or completeness.
function inspect(proposals: Row[]) {
  const flags = new Set<string>()
  const pairs = new Set<string>()
  const byShare = new Map<string, number>()
  const byTransfer = new Map<string, number>()
  if (proposals.length === 0) flags.add('missing')
  for (const row of proposals) {
    const pair = JSON.stringify([share(row), movement(row)])
    if (pairs.has(pair)) flags.add('duplicate')
    pairs.add(pair)
    const claim = due.get(share(row))
    const receipt = receipts.get(movement(row))
    if (!claim || !receipt) {
      flags.add('missing')
      continue
    }
    if (receipt.observed !== 'received') flags.add('unresolved')
    if (claim.beneficiary !== receipt.recipient) flags.add('destination')
    for (const field of ['network', 'unit', 'fund']) {
      if (claim[field] !== receipt[field]) flags.add(field)
    }
    const n = positive(row.assigned)
    byTransfer.set(movement(row), (byTransfer.get(movement(row)) ?? 0) + n)
    byShare.set(share(row), (byShare.get(share(row)) ?? 0) + n)
  }
  for (const [id, n] of byTransfer) {
    if (n > positive(receipts.get(id)!.amount)) flags.add('overused')
  }
  for (const [id, n] of byShare) {
    const amountDue = positive(due.get(id)!.due)
    if (n > amountDue) flags.add('excess')
    if (n < amountDue) flags.add('partial')
  }
  return [...flags].sort()
}

const outcomes: Record<string, string[]> = {
  A: [], B: ['fund', 'overused'], C: [], D: ['destination'],
  E: [], F: [], G: ['unresolved'], H: ['unit'], I: [],
  J: ['excess'], K: ['overused'], L: ['partial'],
  M: ['duplicate', 'excess', 'overused'], N: ['network'], O: ['missing'], P: ['fund'],
  Q: ['duplicate'],
  R: ['fund'], S: [], T: [], U: ['fund', 'overused'], V: ['overused'],
}

test('the example catalog has one expectation per case', () => {
  expect([...new Set(matches.map(row => row.example))].sort()).toEqual(Object.keys(outcomes))
  expect(inspect([])).toEqual(['missing'])
  expect(() => index([...transfers, {...transfers[0], recipient: 'Find'}], movement)).toThrow()
  expect(() => index([...obligations, {...obligations[0], due: '40'}], share)).toThrow()
})

for (const [id, flags] of Object.entries(outcomes)) {
  test('paper matches ' + id, () => {
    const trial = matches.filter(row => row.example === id)
    expect(inspect(trial)).toEqual(flags)
    expect(inspect(trial.toReversed())).toEqual(flags)
  })
}

test('a receipt can be split without assigning any unit twice', () => {
  const [first, second] = matches.filter(row => row.example === 'C')
  for (let i = 1; i <= 30; i++) {
    for (let j = 1; j <= 30; j++) {
      const flags = inspect([{...first, assigned: String(i)}, {...second, assigned: String(j)}])
      expect(flags.includes('overused')).toBe(i + j > 30)
      expect(flags.length === 0).toBe(i === 10 && j === 20)
    }
  }
})

test('swapping payees preserves the total but changes both personal balances', () => {
  const data = rows('developer-rewards/ledger/entries.csv',
    'Entry,Share ID,Amount,Unit,Wallet,From,To,Date,Category,Related entry,Purpose')
  const claims = data.filter(r => r.Category === 'Agreed share')
  const paid = data.filter(r => r.Category === 'Contributor payment')
  expect(claims.map(r => r.Entry)).toEqual(['A15', 'A16'])
  expect(paid.map(r => r.Entry)).toEqual(['L11', 'L12'])
  const compare = (payments: Row[]) => {
    const delta = claims.map(r => positive(r.Amount) - payments
      .filter(p => p.To === r.To && p.Unit === r.Unit)
      .reduce((n, p) => n + positive(p.Amount), 0))
    const mismatches = payments.filter(p => !claims.some(r =>
      r.Entry === p['Share ID'] && p.To === r.To && p.Unit === r.Unit)).length
    return {delta, mismatches}
  }
  expect(compare(paid)).toEqual({delta: [0, 30], mismatches: 0})
  expect(compare(paid.map((r, i) => ({...r, To: paid[1-i].To}))))
    .toEqual({delta: [-40, 70], mismatches: 2})
  // The separate acceptance example totals 130 rather than the 100 paid above.
  expect(compare(paid.map((r, i) => ({...r, Amount: ['30', '100'][i]}))).delta).toEqual([0, 0])
  expect(compare(paid.map((r, i) => ({...r, Amount: ['60', '70'][i]}))).delta).toEqual([-30, 30])
})

test('the eight cash snapshots cannot distinguish an overturned decision by amounts alone', () => {
  const data = rows('bounties/settlement-examples.csv',
    'case,bounty,asset,received,held,unresolved,personal,commons,refunded')
  expect(data.map(r => r.case).join('')).toEqual('ABCDEFGH')
  const values = data.map(r => [r.held, r.unresolved, r.personal, r.commons, r.refunded].map(Number))
  data.forEach((r, i) => {
    expect(values[i].every(n => Number.isSafeInteger(n) && n >= 0)).toBe(true)
    expect(values[i].reduce((n, x) => n + x, 0)).toBe(positive(r.received))
    expect(r.received).toBe('100')
  })
  expect(values[1]).toEqual([30, 0, 70, 0, 0])
  expect(values[2]).toEqual([0, 30, 70, 0, 0])
  expect(values[1]).toEqual(values[5])
})

// Each case supplies its own list of expected movements. A receipt can be
// present even if no book matched it. A partial list cannot prove completeness.
function unassigned(expected: Row[], proposed: Row[]) {
  const remaining = index(expected, movement)
  const totals = new Map([...remaining].map(([k, r]) => [k, positive(r.amount)]))
  for (const r of remaining.values()) {
    if (r.observed !== 'received') throw Error('Resolve pending evidence separately')
  }
  for (const r of proposed) {
    const k = movement(r)
    if (!totals.has(k)) throw Error('Receipt outside the supplied list')
    totals.set(k, totals.get(k)! - positive(r.assigned))
  }
  return [...totals.values()]
}

test('two locked bounties using the same asset still have separate funds', () => {
  const pair = transfers.filter(x => x.fund.startsWith('Locked-'))
  const wrong = matches.filter(x => x.example === 'R')
  const right = matches.filter(x => x.example === 'S')
  expect(unassigned(pair, wrong)).toEqual([0, 0])
  expect(unassigned(pair, right)).toEqual([0, 0])
  expect(inspect(wrong)).toEqual(['fund'])
  expect(inspect(right)).toEqual([])
  expect(unassigned(pair, matches.filter(x => x.example === 'U'))).toEqual([-30, 30])
  expect(unassigned(pair, right.slice(0, 1))).toEqual([0, 30])
})

test('check the movement list as well as the entered shares', () => {
  const money = transfers.filter(x => x.network === 'N1' && x.transaction === 'TX2' && x.position === '0')
  const rowsFor = (code: string) => matches.filter(x => x.example === code)
  expect(unassigned(money, [])).toEqual([30])
  expect(inspect(rowsFor('T'))).toEqual([])
  expect(unassigned(money, rowsFor('T'))).toEqual([20])
  expect(unassigned(money, rowsFor('C'))).toEqual([0])
  const all = rowsFor('V')
  expect(inspect(all.slice(0, 2))).toEqual([])
  expect(inspect(all.slice(2))).toEqual([])
  expect(unassigned(money, all)).toEqual([-30])
  expect(() => unassigned([], all)).toThrow()
  expect(() => unassigned(transfers.filter(r => r.transaction === 'TX3'), rowsFor('G'))).toThrow()
})

import {classify, repeated} from '../conditions/shortcut'

test('a repeated transaction label on the original A–V match cases',()=>{
  const scored=Object.keys(outcomes).map(id=>{
    const sample=matches.filter(row=>row.example===id)
    return {id,review:inspect(sample).length>0,alarm:repeated(sample)}
  })
  expect(classify(scored)).toEqual({
    noProblem:7,review:15,falseAlarms:['C','E','F'],
    missed:['G','H','J','L','N','O','P','R'],
  })
  // Under the match check T is clean, even though a separate reconciliation
  // can still find an unused receipt balance. D has two positions, one ID.
  expect(scored.find(x=>x.id==='T')).toEqual({id:'T',review:false,alarm:false})
  expect(scored.find(x=>x.id==='D')).toEqual({id:'D',review:true,alarm:true})
})

test('the installment comparison can abstain on missing or unknown transfer evidence',()=>{
  const samples=Object.keys(outcomes).map(id=>{
    const rows=matches.filter(r=>r.example===id)
    const flags=inspect(rows)
    const unknown=flags.includes('unresolved')||flags.includes('missing')
    return {id,unknown,review:flags.some(f=>f!=='partial'),alarm:repeated(rows)}
  })
  expect(samples.filter(s=>s.unknown).map(s=>s.id)).toEqual(['G','O'])
  expect(classify(samples.filter(s=>!s.unknown))).toEqual({
    noProblem:8,review:12,falseAlarms:['C','E','F'],missed:['H','J','N','P','R'],
  })
})

import {requirements,scoreTrial,compareTrials,type Note} from './one-result'

// The two amounts come from the promises. Copying the example cannot
// establish that a real participant received anything.
function outcomeReports(trial:string,method:'total'|'amounts'|'label'|'both'|'receipt'){
  const claims=rows('developer-rewards/ledger/entries.csv',
    'Entry,Share ID,Amount,Unit,Wallet,From,To,Date,Category,Related entry,Purpose')
    .filter(r=>r.Category==='Agreed share')
  const owed=claims.map(r=>positive(r.Amount))
  expect(claims.map(r=>r.Entry)).toEqual(['A15','A16'])
  expect(owed).toEqual([30,100])
  const result:Note[]=[]
  for(const example of requirements.amounts){
    const paid=example==='correct'?[30,100]:[60,70]
    const net=owed[0]+owed[1]-paid[0]-paid[1]
    const answer=(method==='total'||method==='receipt')?[net,0]:owed.map((a,j)=>a-paid[j])
    const wanted=example==='correct'?[0,0]:[-30,30]
    result.push({trial,goal:'amounts',example,agrees:answer.every((x,i)=>x===wanted[i]),reports:1})
  }
  for(const example of requirements.receipt){
    const proposals=matches.filter(r=>r.example===example)
    expect(proposals.length).toBe(2)
    const flagged=method==='label'?repeated(proposals.map(r=>({transaction:r.transaction})))
      :method==='both'||method==='receipt'?inspect(proposals).includes('duplicate'):false
    result.push({trial,goal:'receipt',example,agrees:flagged===(example==='M'||example==='Q'),reports:1})
  }
  return result
}

test('count the two specified outcomes, not attempts or problem reports',()=>{
  const none=outcomeReports('T','total')
  const first=outcomeReports('P','amounts')
  const shortcut=outcomeReports('S','label')
  const full=outcomeReports('B','both')
  const notes=[...none,...first,...shortcut,...full]
  expect(shortcut.filter(n=>!n.agrees).map(n=>n.example)).toEqual(['C','E','F'])
  expect(['T','P','S','B'].map(t=>scoreTrial(t,notes).shown.length)).toEqual([0,1,1,2])
  expect(compareTrials('P','B',notes)).toEqual({retained:['amounts'],noLongerShown:[],newlyShown:['receipt']})
  expect(compareTrials('S','P',notes).newlyShown).toEqual([])
  for(const reports of [1,3,100]){
    expect(scoreTrial('T',none.map(n=>({...n,reports}))).shown).toEqual([])
    expect(scoreTrial('P',first.map(n=>({...n,reports}))).shown).toEqual(['amounts'])
    expect(scoreTrial('P',[...first,...first,...first].toReversed())).toEqual(scoreTrial('P',first))
  }
})

test('the same total can hide a different result, and evidence cannot be spliced across copies',()=>{
  const first=outcomeReports('P','amounts'),later=outcomeReports('R','receipt')
  const all=[...first,...later]
  expect(compareTrials('P','R',all)).toEqual({retained:[],noLongerShown:['amounts'],newlyShown:['receipt']})
  const mixed=all.filter(n=>n.agrees)
  expect(scoreTrial('P',mixed).receipt).toBe('open')
  expect(scoreTrial('R',mixed).amounts).toBe('open')
  expect(scoreTrial('missing',mixed).shown).toEqual([])
})

test('a single conflicting report survives even against 100 identical reports',()=>{
  const base=outcomeReports('B','both').map(n=>({...n,reports:100}))
  for(const n of base){
    const contradiction={...n,agrees:false,reports:1}
    const result=scoreTrial('B',[...base,contradiction])
    expect(result[n.goal]).toBe('conflict')
    expect(result.shown).toEqual([n.goal==='amounts'?'receipt':'amounts'])
    expect(scoreTrial('B',base.filter(x=>x!==n))[n.goal]).toBe('open')
    expect(scoreTrial('B',[...base.filter(x=>x!==n),contradiction])[n.goal]).toBe('failed')
  }
  for(const reports of [0,-1,0.1,NaN,Number.MAX_SAFE_INTEGER+1])
    expect(()=>scoreTrial('B',[{...base[0],reports}])).toThrow()
  expect(()=>scoreTrial('B',[{...base[0],example:'unknown'}])).toThrow()
  expect(()=>compareTrials('B','B',base)).toThrow()
})

test('exhaust all 128 subsets of the seven passing checks',()=>{
  const list=outcomeReports('B','both')
  expect(list).toHaveLength(7)
  const counts=[0,0,0]
  for(let i=0;i<128;i++){
    const chosen=list.filter((_,j)=>Boolean(i&(1<<j)))
    const n=scoreTrial('B',chosen).shown.length
    expect(n).toBe(Number((i&3)===3)+Number((i&124)===124))
    counts[n]++
  }
  expect(counts).toEqual([93,34,1])
})

test('one repeated report cannot change any of the five paper trials',()=>{
  for(const method of ['total','amounts','label','receipt','both'] as const){
    const records=outcomeReports(method,method)
    const first=scoreTrial(method,records)
    for(const chosen of records){
      const many=records.map(n=>n===chosen?{...n,reports:100}:n)
      expect(scoreTrial(method,many)).toEqual(first)
    }
  }
})

import {paperHistory} from './one-result'

test('a return is new against yesterday but already present in the longer record',()=>{
  const notes=[...outcomeReports('P','amounts'),...outcomeReports('R','receipt'),...outcomeReports('B','both')]
  const [p,r,b]=paperHistory(['P','R','B'],notes)
  expect([p,r,b].map(x=>x.distinct)).toEqual([1,2,2])
  expect(r.missingNow).toEqual(['amounts'])
  expect(r.states.amounts).toBe('failed')
  expect(b.again).toEqual(['amounts'])
  expect(b.stayed).toEqual(['receipt'])
  expect(b.firstHere).toEqual([])
  const short=paperHistory(['R','B'],notes.filter(n=>n.trial!=='P'))
  expect(short[1].firstHere).toEqual(['amounts'])
  const gap=paperHistory(['P','R','B'],notes.filter(n=>n.trial!=='R'||n.goal==='receipt'))
  expect(gap[1].states.amounts).toBe('open')
  expect(gap[2].again).toEqual(['amounts'])
  expect(()=>paperHistory(['P','P'],notes)).toThrow()
  expect(()=>paperHistory(['R','B'],notes)).toThrow()
})

test('a detector of identical lines passes five cases but misses a split entry on one share',()=>{
  const sameLine=(rs:Row[])=>new Set(rs.map(r=>JSON.stringify(r))).size!==rs.length
  for(const id of requirements.receipt){
    const rs=matches.filter(r=>r.example===id)
    expect(sameLine(rs)).toBe(inspect(rs).includes('duplicate'))
  }
  const [a,b]=matches.filter(r=>r.example==='Q')
  for(let first=1;first<10;first++){
    const input=[{...a,assigned:String(first)},{...b,assigned:String(10-first)}]
    expect(sameLine(input)).toBe(first===5)
    expect(inspect(input)).toEqual(['duplicate'])
  }
  expect(inspect([{...a,assigned:'6'},{...b,assigned:'6'}])).toEqual(['duplicate','excess'])
  expect(inspect([{...a,assigned:'10'}])).toEqual([])
})

test('the S trial adds a transaction label alarm to the same amount check as P',()=>{
  const get=(kind:'label'|'amounts')=>outcomeReports('x',kind).filter(r=>r.goal==='amounts')
  expect(get('label')).toEqual(get('amounts'))
  expect(get('label').every(r=>r.agrees)).toBe(true)
})

test('change the question about receipts without changing any tool output',()=>{
  const cases=requirements.receipt.map(id=>matches.filter(r=>r.example===id))
  const repeatedLabels=cases.map(rs=>repeated(rs.map(r=>({transaction:r.transaction}))))
  expect(repeatedLabels).toEqual([true,true,true,true,true])
  const control=matches.filter(r=>r.example==='I')
  expect(control.map(r=>r.transaction)).toEqual(['TX5','TX6'])
  expect(repeated(control.map(r=>({transaction:r.transaction})))).toBe(false)
  expect(inspect(control)).toEqual([])
  const scores=(['total','amounts','label','receipt','both'] as const).map(mode=>{
    const base=outcomeReports('x',mode)
    const old=scoreTrial('x',base)
    const observed=cases.map(rs=>mode==='label'?repeated(rs.map(r=>({transaction:r.transaction})))
      :mode==='receipt'||mode==='both'?inspect(rs).includes('duplicate'):false)
    const check=(key:boolean[])=>Number(old.amounts==='passed')+
      Number(observed.every((flag,i)=>flag===key[i]))
    const earlier=check([false,false,false,true,true])
    expect(earlier).toBe(old.shown.length)
    return [earlier,check(repeatedLabels)]
  })
  expect(scores).toEqual([[0,0],[1,1],[1,2],[1,0],[2,1]])
  // An always-on alarm fits all five alternative examples. It fails I.
  const constant=()=>true
  expect(repeatedLabels.every(x=>x===constant())).toBe(true)
  expect(constant()).not.toBe(repeated(control.map(r=>({transaction:r.transaction}))))
})

import {firstOnList} from './one-result'

test('one result can look new when an earlier page is missing',()=>{
  const expected=['P','R','B']
  const notes=[...outcomeReports('P','amounts'),...outcomeReports('R','receipt'),...outcomeReports('B','both')]
  const goals=['amounts','receipt'] as const
  // Take every subset of the two earlier pages. B is always the same.
  const seen=[]
  for(const keep of [expected,['P','B'],['R','B'],['B']]){
    const subset=notes.filter(n=>keep.includes(n.trial))
    const today=paperHistory(keep,subset).at(-1)!
    expect(today.states).toEqual({amounts:'passed',receipt:'passed'})
    const full=firstOnList(expected,subset)
    expect(full.missingTrials).toEqual(expected.filter(x=>!keep.includes(x)))
    const relisted=firstOnList(keep,subset)
    expect(goals.filter(g=>relisted[g]==='first-on-list')).toEqual(today.firstHere)
    seen.push([today.firstHere.length,full.amounts,full.receipt])
  }
  expect(seen).toEqual([
    [0,'seen-before','seen-before'],
    [1,'seen-before','uncertain'],
    [1,'uncertain','seen-before'],
    [2,'uncertain','uncertain']
  ])
  // An earlier passing example does not disappear because a later one is open.
  const hole=notes.filter(n=>n.trial!=='R'||n.goal==='receipt')
  expect(firstOnList(expected,hole).amounts).toBe('seen-before')
  const partial=notes.filter(n=>n.trial!=='P'||n.example!=='correct')
  expect(firstOnList(expected,partial)).toEqual({
    missingTrials:[],amounts:'uncertain',receipt:'seen-before'
  })
  // Reversing the order changes the comparison even with no missing rows.
  expect(paperHistory(['B','R','P'],notes)[0].firstHere).toEqual([...goals])
  const claim=notes.find(n=>n.trial==='P'&&n.goal==='amounts')!
  const disputed=[...notes,{...claim,agrees:false}]
  expect(firstOnList(expected,disputed).amounts).toBe('uncertain')
  expect(firstOnList(expected,notes.filter(n=>n.trial!=='B')).amounts).toBe('not-shown-now')
  expect(firstOnList(['P','R'],notes.filter(n=>n.trial!=='B')).receipt).toBe('first-on-list')
})

test('two incompatible answers to the same example cannot both pass on the same alarm output',()=>{
  // Five bits describe all possible alarms on C, E, F, M and Q.
  const original=[false,false,false,true,true]
  const alternative=[true,true,true,true,true]
  const matchesBoth=[]
  for(let pattern=0;pattern<32;pattern++){
    const fits=(key:boolean[])=>key.every((v,i)=>v===Boolean(pattern&(1<<i)))
    if(fits(original)&&fits(alternative))matchesBoth.push(pattern)
  }
  expect(matchesBoth).toEqual([])
})

import {compareRegister,type Slip,type Register} from './one-result'

test('a page list can miss the removal of a single disputed line',()=>{
  const trials=['P','R','B']
  const reports=[...outcomeReports('P','amounts'),...outcomeReports('R','receipt'),...outcomeReports('B','both')]
  const original=reports.find(n=>n.trial==='P'&&n.goal==='amounts'&&n.example==='correct')!
  const disputed=[...reports,{...original,agrees:false}]
  const slips:Slip[]=disputed.map((n,i)=>({...n,ticket:'note-'+i}))
  const register:Register={sittings:trials.map((trial,i)=>({trial,day:i+1})),archive:slips.map(n=>({...n}))}
  const incomplete=slips.slice(1)
  expect(firstOnList(trials,slips).amounts).toBe('uncertain')
  expect(firstOnList(trials,incomplete)).toEqual({
    missingTrials:[],amounts:'first-on-list',receipt:'seen-before'
  })
  expect(compareRegister(register,incomplete)).toEqual({
    missing:['note-0'],extra:[],altered:[],comparison:null
  })
  expect(compareRegister(register,slips).comparison?.first.amounts).toBe('uncertain')
  for(let i=0;i<slips.length;i++){
    const oneLess=slips.filter((_,j)=>j!==i)
    const wrong=slips.map((n,j)=>i===j?{...n,agrees:!n.agrees}:n)
    expect(compareRegister(register,oneLess).missing).toEqual([slips[i].ticket])
    expect(compareRegister(register,wrong).altered).toEqual([slips[i].ticket])
    expect(compareRegister(register,wrong).comparison).toBeNull()
  }
  expect(()=>compareRegister(register,[...slips,slips[0]])).toThrow()
  expect(compareRegister(register,[...slips,{...slips[0],ticket:'extra'}]).extra).toEqual(['extra'])
  // If the separate record is missing the very same line there is no way
  // to detect the omission from the two copies alone.
  const alsoShort={...register,archive:register.archive.slice(1)}
  expect(compareRegister(alsoShort,incomplete).comparison?.first.amounts).toBe('first-on-list')
})

test('changing filing order cannot change the dates, while changing dates can change the history',()=>{
  const p=outcomeReports('P','amounts'),r=outcomeReports('R','receipt'),b=outcomeReports('B','both')
  const rows=[...p,...r,...b].map((n,i)=>({...n,ticket:'n'+i}))
  const dates=['P','R','B'].map((trial,i)=>({trial,day:i+1}))
  const register={sittings:dates,archive:rows}
  const saved=compareRegister(register,rows)
  expect(saved.comparison?.amounts).toBe('pass-after-failure')
  expect(saved.comparison?.receipt).toBe('also-passed-before')
  // All pairs of observations and all six arrangements of the three dates on paper.
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
    const copy=[...rows]
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
    expect(compareRegister(register,copy)).toEqual(saved)
  }
  for(const order of ['012','021','102','120','201','210']){
    const list=Array.from(order,k=>dates[Number(k)])
    expect(compareRegister({sittings:list,archive:rows},[...rows].reverse())).toEqual(saved)
  }
  const differentDates=[{trial:'P',day:2},{trial:'R',day:1},{trial:'B',day:3}]
  const later=compareRegister({sittings:differentDates,archive:rows},rows)
  expect(later.comparison?.amounts).toBe('also-passed-before')
  expect(later.comparison?.receipt).toBe('pass-after-failure')
  expect(later.comparison?.first).toEqual(saved.comparison?.first)
  const sameDay=dates.map(d=>({...d,day:1}))
  expect(()=>compareRegister({sittings:sameDay,archive:rows},rows)).toThrow('sequence')
  const gap=rows.filter(n=>n.trial!=='R'||n.goal!=='amounts')
  const dispute=[...rows,{...rows[p.length+1],agrees:true,ticket:'dissent'}]
  expect(compareRegister({sittings:dates,archive:gap},gap).comparison?.amounts).toBe('pass-after-gap')
  expect(compareRegister({sittings:dates,archive:dispute},dispute).comparison?.amounts).toBe('pass-after-dispute')
})

test('a first appearance follows the supplied dates, independent of the filing sequence',()=>{
  const notes=[...outcomeReports('P','amounts'),...outcomeReports('R','receipt'),...outcomeReports('B','both')]
    .map((n,i)=>({...n,ticket:'row-'+i}))
  const sitting=(trial:string,day:number)=>({trial,day})
  const count=(sittings:ReturnType<typeof sitting>[],copy:Slip[])=>{
    const checked=compareRegister({sittings,archive:notes},copy)
    expect(checked.comparison).not.toBeNull()
    const order=checked.comparison!.order
    const first=paperHistory(order,copy).find(t=>t.firstHere.includes('amounts'))
    return [scoreTrial('B',copy).shown.length,first?.trial]
  }
  const days=[sitting('P',1),sitting('R',2),sitting('B',3)]
  const swapped=[sitting('P',3),sitting('R',2),sitting('B',1)]
  expect(count(days,notes)).toEqual([2,'P'])
  expect(count([...days].reverse(),[...notes].reverse())).toEqual([2,'P'])
  expect(count(swapped,notes)).toEqual([2,'B'])
  expect(count([...swapped].reverse(),[...notes].reverse())).toEqual([2,'B'])
})

test('two identical final answers cannot distinguish a change of mind from an unchanged prediction',()=>{
  const records=[{before:3,after:3},{before:4,after:3}]
  expect(new Set(records.map(r=>r.after)).size).toBe(1)
  expect(records.map(r=>r.before!==r.after)).toEqual([false,true])
  // These invented counts concern how many of the four cases give "no".
  // Without the earlier answer both histories are possible.
})
