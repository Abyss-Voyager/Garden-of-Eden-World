import {expect,test} from 'bun:test'
import {readFileSync} from 'node:fs'
import {classify,repeated} from './shortcut'
import {hundredths,issues,minimums,proposal} from './recount'

const [heading,...lines]=readFileSync(new URL('eight.csv',import.meta.url),'utf8').trimEnd().split(/\r?\n/)
const keys=heading.split(',')
const entries=lines.map(line=>{
  const cells=line.split(',')
  if(cells.length!==keys.length || cells.some(x=>!x.trim()))throw Error('Incomplete example')
  const row=Object.fromEntries(keys.map((k,i)=>[k,cells[i]]))
  return {...row,transaction:row.transaction} as Record<string,string>&{transaction:string}
})
const names=[...new Set(entries.map(x=>x.case))]

function inspect(group:typeof entries){
  const shares=new Map<string,{due:number,beneficiary:string,fund:string,used:number}>()
  const receipts=new Map<string,{amount:number,recipient:string,source:string,used:number}>()
  const flags=new Set<string>(),links=new Set<string>()
  for(const r of group){
    for(const n of [r.due,r.received,r.assigned]){
      if(!/^[1-9]\d*$/.test(n)||!Number.isSafeInteger(Number(n)))throw Error('Expected small whole units')
    }
    const s=JSON.stringify([r.book,r.share]),m=JSON.stringify([r.transaction,r.position])
    const p=JSON.stringify([s,m])
    if(links.has(p))flags.add('duplicate')
    links.add(p)
    const due=shares.get(s)??{due:+r.due,beneficiary:r.beneficiary,fund:r.fund,used:0}
    const seen=receipts.get(m)??{amount:+r.received,recipient:r.recipient,source:r.source,used:0}
    if(due.due!==+r.due||due.beneficiary!==r.beneficiary||due.fund!==r.fund||
       seen.amount!==+r.received||seen.recipient!==r.recipient||seen.source!==r.source)throw Error('Changed evidence')
    if(due.beneficiary!==seen.recipient)flags.add('destination')
    if(due.fund!==seen.source)flags.add('fund')
    due.used+=+r.assigned
    seen.used+=+r.assigned
    shares.set(s,due)
    receipts.set(m,seen)
  }
  for(const s of shares.values())if(s.used!==s.due)flags.add(s.used<s.due?'partial':'excess')
  for(const r of receipts.values())if(r.used>r.amount)flags.add('overused')
  return [...flags].sort()
}

test('eight new cases, with and without treating a correct installment as open',()=>{
  expect(heading).toBe('case,book,share,beneficiary,fund,due,transaction,position,source,recipient,received,assigned')
  expect(names).toEqual(['S1','S2','S3','S4','S5','S6','S7','S8'])
  const checks=names.map(id=>{
    const rows=entries.filter(r=>r.case===id)
    const flags=inspect(rows)
    expect(inspect(rows.toReversed())).toEqual(flags)
    return {id,flags,alarm:repeated(rows)}
  })
  expect(checks.map(c=>c.flags)).toEqual([[],[],[],['partial'],['overused'],['duplicate'],['destination'],['fund']])
  const a=classify(checks.map(x=>({...x,review:x.flags.some(v=>v!=='partial')})))
  const b=classify(checks.map(x=>({...x,review:x.flags.length>0})))
  expect(a).toEqual({noProblem:4,review:4,falseAlarms:['S1','S2'],missed:['S7','S8']})
  expect(b).toEqual({noProblem:3,review:5,falseAlarms:['S1','S2'],missed:['S4','S7','S8']})
  expect(()=>repeated([])).toThrow()
  expect(()=>repeated([{transaction:''}])).toThrow()
  const split=entries.filter(r=>r.case==='S1')
  expect(()=>inspect([split[0],{...split[1],received:'40'}])).toThrow()
})

test('count gains and losses against the same set of plots',()=>{
  const all=Array.from({length:100},(_,i)=>i+1)
  const earlier=all.slice(0,60)
  const both=(x:number[],y:number[])=>x.filter(n=>y.includes(n)).length
  const after=all.slice(5)
  const retained=both(earlier,after)
  expect([retained,after.length-retained,earlier.length-retained]).toEqual([55,40,5])
  expect(both(earlier,all.slice(0,95))).toBe(60)
  // Every integer in the stated range occurs for the same three totals.
  const possible=new Set<number>()
  for(let a=0;a<=5;a++)for(let b=0;b<=5;b++){
    const failed=[all.slice(0,5),all.slice(a,a+5),all.slice(a+b,a+b+5)]
    possible.add(all.filter(i=>failed.every(f=>!f.includes(i))).length)
  }
  expect([...possible].sort((a,b)=>a-b)).toEqual([85,86,87,88,89,90,91,92,93,94,95])
})

test('1957 Article 148(2), six distinct members in treaty order',()=>{
  const weights=[2,4,4,4,1,2]
  const visit=(rest:number[],ordered:number[]):number[][]=>!rest.length?[ordered]:
    rest.flatMap(i=>visit(rest.filter(n=>n!==i),[...ordered,i]))
  const orders=visit([0,1,2,3,4,5],[])
  expect(new Set(orders.map(o=>o.join(''))).size).toBe(720)
  const first=(order:number[],minimum:number)=>{
    let votes=0
    for(const [i,x] of order.entries()){
      votes+=weights[x]
      if(votes>=12 && i+1>=minimum)return x
    }
    throw Error('No winning set')
  }
  const pivots=(minimum:number)=>weights.map((_,i)=>orders.filter(o=>first(o,minimum)===i).length)
  const loose=pivots(0),strict=pivots(4)
  expect([loose[4],strict[4]]).toEqual([0,12])
  expect(loose.reduce((a,b)=>a+b,0)).toBe(720)
  expect(strict.reduce((a,b)=>a+b,0)).toBe(720)
  for(const order of orders.filter(o=>first(o,4)===4)){
    expect(order.indexOf(4)).toBe(3)
    expect(order.slice(0,3).map(i=>weights[i])).toEqual([4,4,4])
  }
})

test('an aggregate minimum can be rechecked without inventing joint observations',()=>{
  const mock=Array.from({length:35},(_,i)=>(i===0?'INDIA':i===34?'West Bengal':'Zone '+i)+' 83.6% 76.0% 80.2% 76.0%')
  const page=['Table 6','D = Min (A, B, C)',...mock].join('\n')
  expect(minimums(page).matches).toBe(35)
  expect(minimums(page.replace('76.0% 80.2%','75.0% 80.2%')).matches).toBe(34)
  expect(()=>minimums(page.replace('Zone 1 ','Zone 2 '))).toThrow()
  expect(()=>minimums(page.replace('83.6%','183.6%'))).toThrow()
  expect(()=>minimums(page.split('\n').slice(0,-1).join('\n'))).toThrow()
})

test('count only distinct labeled issues and exact hundredths of draft allocations',()=>{
  const header=[...Array(16).fill('x'),'Label','bountysource_issue_id'].join(',')
  const row=(label:string,id:number)=>[...Array(16).fill('0'),label,id].join(',')
  const sample=[header,row('success',1),row('fail',2)].join('\n')
  expect(issues(sample)).toEqual({success:1,fail:1,distinct:2})
  expect(()=>issues(sample+'\n'+row('fail',1))).toThrow()
  expect(()=>issues(sample+'\n'+row('other',3))).toThrow()
  expect(hundredths('500000.04')-hundredths('500000')).toBe(4)
  expect(hundredths('0.4')).toBe(40)
  for(const v of ['-1','0.001','500,000','1.2e2','NaN','9999999999999999'])expect(()=>hundredths(v)).toThrow()
  const cfg='  num_projects_with_package_links: 3\n  num_onchain_developers_with_links: 5\n  budget: 1'
  const record={round_id:'8',op_atlas_id:'mock',is_eligible:true,package_connection_count:0,developer_connection_count:5,op_reward:1.04}
  const inspect=(r:object[])=>proposal(JSON.stringify(r),cfg)
  expect(inspect([record]).gap).toBe(4)
  expect(inspect([record]).different).toBe(0)
  expect(inspect([{...record,is_eligible:false}]).different).toBe(1)
  expect(()=>inspect([record,record])).toThrow()
})
