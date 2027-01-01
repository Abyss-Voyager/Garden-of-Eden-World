import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'

// Two synthetic sheets from one writer. Splitting files does not make
// their evidence independent. No connection to a wallet or a ledger service.
type Row=Record<string,string>
function table(file:string,header:string):Row[]{
  const [top,...lines]=readFileSync(new URL(file,import.meta.url),'utf8').trimEnd().split(/\r?\n/)
  if(top!==header)throw Error('Wrong columns')
  const fields=top.split(',')
  return lines.map(line=>{
    const values=line.split(',')
    if(values.length!==fields.length || values.some(x=>!x.trim()))throw Error('Incomplete fixture')
    return Object.fromEntries(fields.map((k,i)=>[k,values[i]]))
  })
}
const links=table('eight.csv','case,book,share,beneficiary,fund,due,transaction,position,source,recipient,received,assigned')
const inventory=table('receipts.csv','case,transaction,position,source,recipient,received,state,permitted')
const get=(rows:Row[],id:string)=>rows.filter(r=>r.case===id)
function units(s:string){
  if(!/^[1-9]\d*$/.test(s)||!Number.isSafeInteger(+s))throw Error('Need whole units')
  return +s
}
const key=(r:Row)=>JSON.stringify([r.case,r.transaction,r.position])
const account=(r:Row)=>{
  if(!/^[A-Za-z]+$/.test(r.book)||!/^[A-Za-z]+$/.test(r.share))throw Error('Unknown example format')
  return r.book+'.'+r.share
}
function compare(matches:Row[],observations:Row[]){
  const ids=new Set([...matches,...observations].map(r=>r.case))
  if(ids.size!==1)throw Error('Compare exactly one case')
  const byMovement=new Map<string,Row>(),byShare=new Map<string,Row>()
  const flags=new Set<string>(),pairs=new Set<string>()
  const spent=new Map<string,number>(),assigned=new Map<string,number>()
  // Residuals describe proposed bookkeeping, never an instruction to pay.
  const add=(map:Map<string,number>,k:string,n:number)=>{
    const total=(map.get(k)??0)+n
    if(!Number.isSafeInteger(total))throw Error('Outside fixture range')
    map.set(k,total)
  }
  for(const r of observations){
    const k=key(r)
    if(byMovement.has(k))throw Error('Repeated observation')
    if(!['confirmed','unknown'].includes(r.state))throw Error('Unrecognized observation')
    byMovement.set(k,r)
    if(r.state==='unknown')flags.add('unresolved')
  }
  for(const r of matches){
    const a=account(r),m=key(r),id=JSON.stringify([a,m])
    if(pairs.has(id))flags.add('duplicate')
    pairs.add(id)
    const earlier=byShare.get(a)
    if(earlier && ['due','fund','beneficiary'].some(k=>r[k]!==earlier[k]))throw Error('Changed share')
    byShare.set(a,r)
    add(assigned,a,units(r.assigned))
    add(spent,m,units(r.assigned))
    const source=byMovement.get(m)
    if(!source){flags.add('missing');continue}
    if(!source.permitted.split('+').includes(a))flags.add('permission')
    if(source.recipient!==r.beneficiary)flags.add('destination')
    if(source.source!==r.fund)flags.add('fund')
    if(['received','recipient','source'].some(k=>source[k]!==r[k]))flags.add('evidence')
  }
  const gaps=Array.from(byShare,([id,r])=>[id,units(r.due)-assigned.get(id)!] as const)
  const remaining=Array.from(byMovement,([id,r])=>[r.transaction+'#'+r.position,
    r.state==='confirmed'?units(r.received)-(spent.get(id)??0):null] as const)
  for(const [,n] of gaps)if(n!==0)flags.add(n>0?'shareGap':'excess')
  for(const [,n] of remaining)if(n!==null&&n!==0)flags.add(n>0?'unused':'overused')
  return {gaps,remaining,flags:[...flags].sort()}
}

test('a second sheet exposes both the movement and the share residuals',()=>{
  const expectFlags:Record<string,string[]>={
    S1:[],S2:[],S3:[],S4:['shareGap'],S5:['overused'],
    S6:['duplicate'],S7:['destination'],S8:['fund'],
  }
  for(const data of [links,inventory])expect([...new Set(data.map(r=>r.case))]).toEqual(Object.keys(expectFlags))
  for(const [id,flags] of Object.entries(expectFlags)){
    const a=get(links,id),b=get(inventory,id)
    expect(compare(a,b).flags).toEqual(flags)
    expect(compare(a.toReversed(),b.toReversed()).flags).toEqual(flags)
  }
  expect(compare(get(links,'S5'),get(inventory,'S5')).remaining).toEqual([['Twice#0',-30]])
})

test('5 assigned can leave the same gap with 5 or 10 already received',()=>{
  const a=get(links,'S4'),b=get(inventory,'S4')
  const small=compare(a,b)
  const more=[{...b[0],received:'10'}]
  expect(compare(a,more).flags).toEqual(['evidence','shareGap','unused'])
  const large=compare([{...a[0],received:'10'}],more)
  expect(small.gaps).toEqual([['One.X',5]])
  expect(large.gaps).toEqual(small.gaps)
  expect(small.remaining).toEqual([['Half#0',0]])
  expect(large.remaining).toEqual([['Half#0',5]])
  expect(large.flags).toEqual(['shareGap','unused'])
  const [oneOfTwo]=get(links,'S6')
  const hypothetical=compare([oneOfTwo],get(inventory,'S6'))
  expect(hypothetical.gaps).toEqual(large.gaps)
  expect(hypothetical.remaining).toEqual([['Copy#0',5]])
  expect(compare(get(links,'S6'),get(inventory,'S6')).flags).toEqual(['duplicate'])
})

test('a missing observation, an unallocated receipt and an uncertain delivery cannot be interchangeable',()=>{
  const a=get(links,'S3'),b=get(inventory,'S3')
  expect(compare(a,b.slice(1)).flags).toEqual(['missing'])
  expect(compare(a.slice(1),b).flags).toEqual(['unused'])
  const pending=compare(a,[{...b[0],state:'unknown'},b[1]])
  expect(pending.flags).toEqual(['unresolved'])
  expect(pending.remaining).toEqual([['First#0',null],['Second#0',0]])
  expect(compare(a.slice(1),b.slice(1)).flags).toEqual([])
  expect(()=>compare(a,[...b,b[0]])).toThrow()
  expect(()=>compare(a,get(inventory,'S7'))).toThrow()
  expect(()=>compare([],[])).toThrow()
})

test('correct totals do not confer permission to split a receipt',()=>{
  const a=get(links,'S1'),b=get(inventory,'S1')
  const withoutPermission=compare(a,[{...b[0],permitted:'One.X'}])
  expect(withoutPermission.remaining).toEqual([['Split#0',0]])
  expect(withoutPermission.gaps).toEqual([['One.X',0],['One.Y',0]])
  expect(withoutPermission.flags).toEqual(['permission'])
})

// This separate column set is transcribed from the old snapshot 4732a09.
// It can expose disagreement with that version. It is NOT proof of assent.
const agreed=table('agreed-shares.csv','case,book,share,beneficiary,fund,due')
function againstTerms(promises:Row[],matches:Row[],observations:Row[]){
  if(!promises.length)throw Error('No terms to compare')
  const id=promises[0].case
  if([...promises,...matches,...observations].some(r=>r.case!==id))
    throw Error('Different exercises')
  const known=new Map<string,Row>()
  for(const p of promises){
    const k=account(p)
    if(known.has(k))throw Error('Repeated share')
    units(p.due)
    known.set(k,p)
  }
  const seen=new Set<string>(),flags=new Set<string>()
  const checked=matches.flatMap(row=>{
    const k=account(row)
    const earlier=known.get(k)
    if(!earlier){flags.add('unknownShare');return []}
    seen.add(k)
    for(const col of ['due','fund','beneficiary'])if(earlier[col]!==row[col])flags.add('terms')
    // Keep the submitted values intact. Compare a copy to the old promise.
    return [{...row,...earlier}]
  })
  const omitted=[...known.keys()].filter(k=>!seen.has(k)).sort()
  if(omitted.length)flags.add('unmatchedShare')
  const result=checked.length||observations.length?compare(checked,observations):null
  for(const flag of result?.flags??[])flags.add(flag)
  return {flags:[...flags].sort(),omitted,comparedGaps:result?.gaps??[]}
}

test('compare each exercise with a fixed prior file, including the full list of shares',()=>{
  const source=readFileSync(new URL('eight.csv',import.meta.url),'utf8').replaceAll('\r\n','\n')
  expect(new Bun.CryptoHasher('sha256').update(source).digest('hex')).toBe(
    '9a905522183df11c65aefdab5de9848bc97c0ae079581c7a13754b354110f842')
  const extract=[...new Set(source.trimEnd().split('\n').slice(1)
    .map(l=>l.split(',').slice(0,6).join(',')))]
  expect(extract).toEqual(agreed.map(r=>Object.values(r).join(',')))
  expect(agreed).toHaveLength(13)
  for(const id of new Set(agreed.map(r=>r.case))){
    const a=get(links,id),b=get(inventory,id),p=get(agreed,id)
    expect(againstTerms(p,a,b).flags).toEqual(compare(a,b).flags)
  }
})

test('the books balance after rewriting a promise even though only 5 of the original 10 is matched',()=>{
  const p=get(agreed,'S4'),a=get(links,'S4'),b=get(inventory,'S4')
  const changed=[{...a[0],due:'5'}]
  expect(compare(changed,b)).toEqual({flags:[],gaps:[['One.X',0]],remaining:[['Half#0',0]]})
  expect(againstTerms(p,changed,b)).toEqual({
    flags:['shareGap','terms'],omitted:[],comparedGaps:[['One.X',5]],
  })
  expect(againstTerms(p,a,b).flags).toEqual(['shareGap'])
  // A different reference changes the answer. No inference about who agreed.
  expect(againstTerms([{...p[0],due:'5'}],changed,b).flags).toEqual([])
  expect(p[0].due).toBe('10')
})

test('a simultaneous change of payee or source in two files fails against the earlier file',()=>{
  const p=get(agreed,'S3'),a=get(links,'S3'),b=get(inventory,'S3')
  for(const change of [{beneficiary:'Find',recipient:'Find'},{fund:'Other',source:'Other'}]){
    const aa=[{...a[0],...change},a[1]]
    const bb=[{...b[0],...change},b[1]]
    expect(compare(aa,bb).flags).toEqual([])
    expect(againstTerms(p,aa,bb).flags).toEqual('fund' in change?['fund','terms']:['destination','terms'])
  }
  expect(againstTerms(p,a.slice(1),b.slice(1)).omitted).toEqual(['One.X'])
  expect(againstTerms(p,[],[]).omitted).toEqual(['One.X','One.Y'])
  expect(againstTerms(p,[{...a[0],share:'Z'},a[1]],b).flags)
    .toEqual(['unknownShare','unmatchedShare','unused'])
  expect(()=>againstTerms([],a,b)).toThrow()
  expect(()=>againstTerms([...p,p[0]],a,b)).toThrow()
  expect(()=>againstTerms(p,get(links,'S4'),b)).toThrow()
})
