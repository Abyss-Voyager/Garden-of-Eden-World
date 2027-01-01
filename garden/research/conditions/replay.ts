// Independent replay of one published Optimism Retro Funding illustration.
// Only the seven exact public DATA files listed below are accepted.
// Public row identifiers are used in memory. Report aggregates only.
// See replay.md for methods, sources, and limits. No payout instructions.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

const revision='24c3bad69a0d7a5714f03decaebf44c999b6598c'
const origin='https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/'+revision+'/results/S8/M11/'
export const dataFiles={
  packages:['data/devtooling__dependency_graph.csv','1b6e86288194a0804fa7034c7f54a4c27be6ec5af3dcce8a943f68075f0cf593'],
  events:['data/devtooling__developer_graph.csv','2b45114f723a74cc6ff8e14fbe4f21501176d5541a7fccc8be4535e2f5db69d1'],
  builders:['data/devtooling__onchain_metadata.csv','a33df68a7e5a2513101f8e7680ce20ebf43d0d1a1e00eb8f030a6c21f86f3af2'],
  tools:['data/devtooling__project_metadata.csv','28e28c9cb32b7aba3e832aa27fd580bbe163912ff14504a5f15099b8f37f26ce'],
  labels:['data/devtooling__utility_labels.csv','663bc26b000026e0ee07fd717b07d0bb2a7abbec60288b5d372e7e953a30a870'],
  weights:['weights/devtooling__arcturus.yaml','4cc04af670b296def3ae5ccd92c7fd2e37fc0824c8a3548620fe9c9e5d69abd0'],
  displayed:['outputs/devtooling__results.json','86618a524749f3b76ab5d8b436f050e5326c3b2af05b1deb830fe8e0aaaf9cda']
} as const
type Part=keyof typeof dataFiles
type Files=Record<Part,string>
export function requirePin(k:Part,bytes:Uint8Array){
  assert.equal(createHash('sha256').update(bytes).digest('hex'),dataFiles[k][1],k+' changed')
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes)
}
type Score=Map<string,number>
type Link=[from:string,to:string,weight:number]
type Row=Record<string,string>
const sum=(values:Iterable<number>)=>{
  let total=0
  for(const x of values)total+=x
  return total
}
const add=(m:Score,k:string,d:number)=>m.set(k,(m.get(k)??0)+d)
const norm=(m:Score)=>{
  const total=sum(m.values())
  assert.ok(total>0&&Number.isFinite(total))
  for(const [k,x] of m)m.set(k,x/total)
  return m
}
// These particular CSV files have no embedded newlines.
function csv(text:string,count:number):Row[]{
  const [header,...lines]=text.trimEnd().split(/\r?\n/)
  const keys=header.split(',')
  assert.equal(lines.length,count)
  return lines.map(line=>{
    const fields:string[]=[]
    let s='',quoted=false
    for(let i=0;i<line.length;i++){
      const c=line[i]
      if(c==='"'){
        if(quoted&&line[i+1]==='"'){i++;s+='"'}
        else quoted=!quoted
      }else if(c===','&&!quoted){fields.push(s);s=''}
      else s+=c
    }
    assert.ok(!quoted)
    fields.push(s)
    assert.equal(fields.length,keys.length)
    return Object.fromEntries(keys.map((k,i)=>[k,fields[i]]))
  })
}
function initial(rows:Row[],weights:Record<string,number>){
  const mass:Score=new Map()
  for(const [key,w] of Object.entries(weights)){
    if(w===0||!(key in rows[0]))continue
    const values=rows.map(r=>Math.log1p(Number(r[key])))
    const lo=Math.min(...values),hi=Math.max(...values)
    rows.forEach((r,i)=>add(mass,r.project_id,w*(lo===hi?0.5:(values[i]-lo)/(hi-lo))))
  }
  return norm(mass)
}

// In the simple directed graph, the last positive edge for a pair wins.
// The count of raw links used by the initial weights is a separate input.
export function walk(edges:Link[],initial:Score,damping:number,tolerance=1e-8){
  const ids=new Map<string,number>()
  const out:Map<number,number>[]=[]
  const index=(key:string)=>{
    if(!ids.has(key)){ids.set(key,ids.size);out.push(new Map())}
    return ids.get(key)!
  }
  let replacements=0
  for(const [from,to,w] of edges){
    assert.ok(Number.isFinite(w)&&w>=0)
    if(w===0)continue
    const a=index(from),b=index(to)
    if(out[a].has(b))replacements++
    out[a].set(b,w)
  }
  const n=out.length
  assert.ok(n>0&&damping>0&&damping<1&&tolerance>0)
  const totals=out.map(r=>sum(r.values()))
  const input=Array.from(ids.keys(),k=>initial.get(k)??0)
  assert.ok(input.every(w=>Number.isFinite(w)&&w>=0))
  const mass=sum(input)
  const p=input.map(w=>mass>0?w/mass:1/n)
  let x=p.map(()=>1/n)
  for(let step=1;step<=100;step++){
    let stranded=0
    for(let i=0;i<n;i++)if(!totals[i])stranded+=x[i]
    const next=p.map(t=>t*(1-damping+damping*stranded))
    for(let i=0;i<n;i++)for(const [to,w] of out[i]){
      next[to]+=damping*x[i]*(w/totals[i])
    }
    const change=sum(next.map((v,i)=>Math.abs(v-x[i])))
    x=next
    if(change<n*tolerance){
      assert.ok(Math.abs(sum(x)-1)<1e-10)
      return {scores:new Map(Array.from(ids,([k,i])=>[k,x[i]] as const)),nodes:n,step,replacements}
    }
  }
  throw Error('Iteration budget exhausted')
}

export function amounts(scores:Score,budget:number,floor:number,cap:number){
  assert.ok(budget>0&&floor>0&&cap>=floor&&cap<=budget)
  const share=(weights:Score,balance:number)=>{
    const result:Score=new Map()
    let mass=sum(weights.values())
    for(const [id,w] of [...weights].sort((a,b)=>b[1]-a[1])){
      assert.ok(w>=0&&Number.isFinite(w))
      const given=w>0&&mass>0?Math.min(cap,w/mass*balance):0
      result.set(id,given)
      balance-=given
      mass-=w
    }
    return result
  }
  const first=share(scores,budget)
  const second:Score=new Map()
  let left=budget
  for(const [id,n] of first){
    if(n===cap)left-=n
    else second.set(id,n<floor?0:n)
  }
  for(const [id,n] of share(second,left))first.set(id,n)
  return first
}
// Avoid assuming a tie-breaking rule. A tie or a near tie stops this check.
export function cents(x:number){
  assert.ok(Number.isFinite(x)&&x>=0)
  const scaled=x*100
  assert.ok(Math.abs(scaled%1-0.5)>1e-7,'rounding tie needs its own check')
  return Math.round(scaled)
}
export type Choice={
  reverseEvents?:boolean, reversePackages?:boolean, reverseFilter?:boolean,
  tolerance?:number
}

export function derive(files:Omit<Files,'displayed'>,opts:Choice={}){
  const {simulation:s,allocation:a}=Bun.YAML.parse(files.weights) as any
  const packages=csv(files.packages,1470)
  const activity=csv(files.events,11327).map(r=>({
    month:Date.parse(r.bucket_month),kind:r.event_type,dev:r.developer_id,id:r.project_id
  }))
  const builders=csv(files.builders,138),tools=csv(files.tools,303)
  const labels=new Map(csv(files.labels,249).map(r=>[r.project_name,r.recommendation]))
  const toolIds=new Set(tools.map(r=>r.project_id))
  const chainIds=new Set(builders.map(r=>r.project_id))
  assert.equal(toolIds.size,tools.length)
  assert.equal(chainIds.size,builders.length)
  const utility=new Map(tools.map(t=>[t.project_id,s.utility_weights[labels.get(t.project_name)??'']??1]))
  const latest=Math.max(...activity.map(v=>v.month))
  const commits=activity.filter(e=>e.kind==='COMMIT_CODE'&&chainIds.has(e.id))
  const chosen=new Map((opts.reverseFilter?[...commits].reverse():commits).map(e=>[e.dev,e.id]))
  const work=activity.filter(e=>toolIds.has(e.id)&&chosen.get(e.dev)!==e.id)
  const countPackages:Score=new Map(),countWork:Score=new Map()
  const uniqueSources=(pairs:string[][],n:Score)=>{
    const source=new Map<string,Set<string>>()
    for(const [from,to] of pairs){
      add(n,to,1)
      if(!source.has(to))source.set(to,new Set())
      source.get(to)!.add(from)
    }
    return source
  }
  const dependencies=uniqueSources(packages.map(r=>[r.onchain_builder_project_id,r.devtooling_project_id]),countPackages)
  const developers=uniqueSources(work.map(e=>[e.dev,e.id]),countWork)
  const chainMass=initial(builders,s.onchain_project_pretrust_weights)
  const toolMass=initial(tools.map(r=>({...r,
    num_package_connections:String(countPackages.get(r.project_id)??0),
    num_developer_connections:String(countWork.get(r.project_id)??0)
  })),s.devtooling_project_pretrust_weights)
  const combined=new Map(chainMass)
  for(const [k,v] of toolMass)add(combined,k,v)
  const months=new Map<number,Map<string,Set<string>>>()
  for(const {month,dev,id} of commits){
    if(!months.has(month))months.set(month,new Map())
    const row=months.get(month)!
    if(!row.has(dev))row.set(dev,new Set())
    row.get(dev)!.add(id)
  }
  for(const month of months.values())for(const [dev,ids] of month){
    add(combined,dev,sum(Array.from(ids,id=>chainMass.get(id)!))/ids.size)
  }
  const weight=(kind:string,link:string,target:string,month:number)=>{
    const years=(latest-month)/86400000/365
    return s.event_type_weights[kind.toLowerCase()]*Math.pow(2,-years/s.link_type_time_decays[link])*
      (link==='onchain_project_to_developer'?1:(utility.get(target)??1))
  }
  const pkgEdges:Link[]=packages.map(r=>[r.onchain_builder_project_id,r.devtooling_project_id,
    weight(r.dependency_source,'package_dependency',r.devtooling_project_id,latest)])
  const sourceEdges:Link[]=commits.map(e=>[e.id,e.dev,weight(e.kind,'onchain_project_to_developer',e.dev,e.month)])
  const workEdges:Link[]=work.map(e=>[e.dev,e.id,weight(e.kind,'developer_to_devtooling_project',e.id,e.month)])
  if(opts.reversePackages)pkgEdges.reverse()
  if(opts.reverseEvents){sourceEdges.reverse();workEdges.reverse()}
  const pa=walk(pkgEdges,combined,s.alpha_onchain,opts.tolerance)
  const pb=walk([...sourceEdges,...workEdges],combined,s.alpha_devtooling,opts.tolerance)
  const mix:Score=new Map()
  for(const [link,pass] of [['package_dependency',pa],['developer_to_devtooling_project',pb]] as const){
    const restricted=norm(new Map([...pass.scores].filter(([k])=>toolIds.has(k))))
    for(const [k,v] of restricted)add(mix,k,v*s.link_type_weights[link])
  }
  const allowed:Score=new Map()
  const eligible=new Set<string>()
  for(const id of toolIds){
    const c1=dependencies.get(id)?.size??0,c2=developers.get(id)?.size??0
    if(c1>=s.eligibility_thresholds.num_projects_with_package_links||
       c2>=s.eligibility_thresholds.num_onchain_developers_with_links){
      eligible.add(id)
      if((mix.get(id)??0)>0)allowed.set(id,mix.get(id)!)
    }
  }
  const prize=amounts(norm(allowed),a.budget,a.min_amount_per_project,a.budget*a.max_share_per_project)
  const before=new Map(Array.from(toolIds,k=>[k,prize.get(k)??0]))
  const shown=new Map(Array.from(before,([k,v])=>[k,cents(v)]))
  const compact=({nodes,step,replacements}:typeof pa)=>({nodes,step,replacements})
  return {before,shown,eligible,summary:{
    commits:commits.length,otherEvents:work.length,packages:compact(pa),developerGraph:compact(pb),
    n:before.size,eligible:eligible.size,funded:[...shown.values()].filter(v=>v>0).length,
    cap:[...shown.values()].filter(v=>v===2500000).length,
    before:sum(before.values()),roundedCents:sum(shown.values())}}
}

// Reorder only records, preserving the header and every row.
// "within" reverses occurrences of each month in its original slots.
// "chronological" orders months and retains each month's internal order.
export function reorder(text:string,mode:'reverse'|'within'|'chronological'){
  const [head,...rows]=text.trimEnd().split(/\r?\n/)
  const month=(s:string)=>s.split(',',1)[0]
  let out:string[]
  if(mode==='reverse')out=[...rows].reverse()
  else{
    assert.ok(rows.every(l=>/^\d{4}-\d\d-01,/.test(l)))
    if(mode==='chronological')out=[...rows].sort((a,b)=>Date.parse(month(a))-Date.parse(month(b)))
    else{
      const groups=new Map<string,string[]>()
      for(const row of rows){
        const k=month(row)
        if(!groups.has(k))groups.set(k,[])
        groups.get(k)!.push(row)
      }
      out=rows.map(r=>groups.get(month(r))!.pop()!)
      assert.ok(out.every((r,i)=>month(r)===month(rows[i])))
    }
  }
  const sorted=[...out].sort()
  assert.ok([...rows].sort().every((r,i)=>r===sorted[i]))
  return [head,...out].join('\n')+'\n'
}

type Recorded={amounts:Score,eligible:Set<string>}
export function delta(observed:Recorded,base:Recorded){
  assert.equal(observed.amounts.size,base.amounts.size)
  const gaps=[...observed.amounts].map(([k,v])=>{
    assert.ok(base.amounts.has(k)&&Number.isSafeInteger(v)&&Number.isSafeInteger(base.amounts.get(k)))
    return v-base.amounts.get(k)!
  })
  const up=gaps.filter(x=>x>0),down=gaps.filter(x=>x<0)
  return {
    matched:gaps.filter(x=>x===0).length,
    eligibilityChanges:[...observed.amounts.keys()].filter(k=>observed.eligible.has(k)!==base.eligible.has(k)).length,
    up:up.length,down:down.length,largestCents:Math.max(...gaps.map(Math.abs)),
    gainCents:sum(up),lossCents:-sum(down)||0,
    totalCents:sum(observed.amounts.values())
  }
}

export function compare(files:Files){
  const {displayed,...inputs}=files
  const rows={events:inputs.events,packages:inputs.packages}
  const base=derive(inputs)
  const changed=(which:'events'|'packages',order:'reverse'|'within'|'chronological')=>
    derive({...inputs,[which]:reorder(rows[which],order)})
  const trials={
    asStored:base,
    reverseEvents:changed('events','reverse'),
    withinMonth:changed('events','within'),
    chronological:changed('events','chronological'),
    reversePackages:changed('packages','reverse'),
    reverseFilterOnly:derive(inputs,{reverseFilter:true}),
    reverseEdgesOnly:derive(inputs,{reverseEvents:true}),
    tighter:derive(inputs,{tolerance:1e-12})
  }
  // Only now read the answer column. Never use file order to match projects.
  const official:Recorded={amounts:new Map(),eligible:new Set()}
  for(const p of JSON.parse(displayed)){
    const id=p.oso_project_id
    assert.ok(typeof id==='string'&&!official.amounts.has(id))
    assert.ok(typeof p.is_eligible==='boolean')
    if(p.is_eligible)official.eligible.add(id)
    const c=cents(p.op_reward)
    assert.ok(Math.abs(c/100-p.op_reward)<1e-8)
    official.amounts.set(id,c)
  }
  const report=Object.entries(trials).map(([name,t])=>{
    const gap=delta({amounts:t.shown,eligible:t.eligible},official)
    assert.ok(Math.abs(500000-t.summary.before)<1e-6)
    assert.equal(gap.totalCents-sum(official.amounts.values()),gap.gainCents-gap.lossCents)
    return {name,...gap}
  })
  const read=(run:typeof base)=>({amounts:run.shown,eligible:run.eligible})
  const matched=delta(read(trials.reverseEvents),read(trials.reverseEdgesOnly)).matched
  const deviation=[...base.before.values()].map(x=>cents(x)-x*100)
  const increasing=deviation.filter(n=>n>1e-7).length
  const decreasing=deviation.filter(n=>n< -1e-7).length
  return {original:base.summary,increasing,decreasing,matched,report}
}

// Unlike reversing rows that share any month, this never interleaves new
// dates for one pair. The date sequence inside each contiguous run is fixed.
export function withinRuns(text:string){
  const [header,...rows]=text.trimEnd().split(/\r?\n/)
  const result:string[]=[]
  for(let start=0;start<rows.length;){
    let end=start+1
    while(end<rows.length&&rows[start].slice(0,10)===rows[end].slice(0,10))end++
    result.push(...rows.slice(start,end).reverse())
    start=end
  }
  assert.equal(result.length,rows.length)
  return [header,...result].join('\n')+'\n'
}

// A follow-up chosen by input order, never by the size of a change.
// A given pair has one project, so swapping two of its dates does not
// change its utility label, the set of active developers or event counts.
export function exchangeOne(text:string,positive:Set<string>){
  const [head,...rows]=text.trimEnd().split(/\r?\n/)
  const groups=new Map<string,number[]>()
  rows.forEach((line,i)=>{
    const [,kind,dev,,,project,side]=line.split(',')
    if(side!=='DEVTOOL'||!positive.has(kind))return
    const pair=dev+'/'+project
    if(!groups.has(pair))groups.set(pair,[])
    groups.get(pair)!.push(i)
  })
  for(const indices of groups.values()){
    const a=indices[0],b=indices.at(-1)!
    if(rows[a].slice(0,10)===rows[b].slice(0,10))continue
    const out=[...rows]
    ;[out[a],out[b]]=[rows[b],rows[a]]
    return [head,...out].join('\n')+'\n'
  }
  throw Error('No pair with different dates')
}

export function checkDates(files:Files){
  const {events,packages,builders,tools,labels,weights}=files
  const inputs={events,packages,builders,tools,labels,weights}
  const cfg=Bun.YAML.parse(inputs.weights) as any
  const positive=new Set(Object.entries(cfg.simulation.event_type_weights)
    .filter(([,n])=>Number(n)>0).map(([k])=>k.toUpperCase()))
  const chronological=reorder(events,'chronological')
  const table=(events:string)=>{
    const t=derive({...inputs,events})
    return {amounts:t.shown,eligible:t.eligible}
  }
  const original=table(events),ordered=table(chronological)
  const swap=exchangeOne(events,positive)
  const rows=(s:string)=>s.trimEnd().split(/\r?\n/).slice(1)
  const compareRows=(from:string,to:string)=>{
    const a=rows(from),b=rows(to)
    const changed=a.filter((line,i)=>line!==b[i]).length
    const sorted=[...b].sort()
    assert.ok(a.length===b.length&&[...a].sort().every((r,i)=>r===sorted[i]))
    return changed
  }
  const same=withinRuns(events),sameSorted=withinRuns(chronological)
  const dates=rows(events).map(s=>s.slice(0,10))
  return {
    dates:new Set(dates).size,
    up:dates.filter((s,i)=>i>0&&s>dates[i-1]).length,
    down:dates.filter((s,i)=>i>0&&s<dates[i-1]).length,
    changed:[compareRows(events,same),compareRows(chronological,sameSorted),compareRows(events,swap)],
    observed:[delta(table(same),original),delta(table(sameSorted),ordered),delta(table(swap),original)]
  }
}

// An opt-in, read-only comparison. All code executed is local. Do not
// include source rows in errors, fixtures or reports.
async function publicData(){
  const result={} as Files
  for(const part of Object.keys(dataFiles) as Part[]){
    const r=await fetch(origin+dataFiles[part][0],{
      signal:AbortSignal.timeout(25_000),redirect:'error',credentials:'omit'
    })
    if(!r.ok)throw Error('Data unavailable')
    const bytes=await r.bytes()
    result[part]=requirePin(part,bytes)
  }
  return result
}
if(import.meta.main){
  const args=Bun.argv.slice(2)
  if(args.length!==1||args[0]!=='--fetch'){
    console.error('No request made. Use --fetch to compare seven pinned public data files.')
    process.exitCode=2
  }else{
    try{
      const files=await publicData()
      const {original,increasing,decreasing,matched,report}=compare(files)
      const chronology=checkDates(files)

      const pair=pairControls(files)
      const {result,verification}=secondApproach(files)
      assert.equal(pair.differingColumns,1)
      assert.ok(pair.sameDatesAndSwap)
      assert.deepEqual(pair.changedRows,[2,2,0,1,1])
      assert.deepEqual(pair.repeats,[0,0,0,1,1])
      assert.ok(pair.sameZeros.every(n=>n===220)&&pair.sameCaps.every(n=>n===8))
      assert.equal(pair.matchingAmounts,303)
      for(const i of [0,1,4])assert.deepEqual(pair.variants[i],chronology.observed[2])
      for(const i of [2,3])assert.deepEqual(pair.variants[i],reportWithoutName(report[0]))
      assert.equal(verification.acrossAll.same,303)
      assert.equal(verification.fundedOnly.same,83)
      assert.equal(result.bothCapped,8)
      assert.deepEqual(result.changedAtFixedNodeOrder,[0,0])
      assert.deepEqual(result.edgeChanges,{weight:1090,added:0,dropped:0})
      const back=verification.reverseAcrossAll
      assert.deepEqual([back.same,back.up,back.down,back.gained,back.lost,back.maxIncrease,back.maxDecrease],
        [228,39,36,3117.33,3117.39,459.11,396.35])
      console.log(JSON.stringify({pair,second:{result,verification}}))
      console.log(JSON.stringify({original,increasing,decreasing,matched,report,chronology},null,2))
      const table=[...report,...chronology.observed].map(row=>[
        row.matched,row.eligibilityChanges,row.up,row.down,row.largestCents,
        row.gainCents,row.lossCents,row.totalCents
      ])
      assert.equal(original.eligible,83)
      assert.equal(original.funded,83)
      assert.equal(original.cap,8)
      assert.deepEqual([increasing,decreasing,matched],[44,31,303])
      assert.deepEqual(chronology.changed,[944,11266,2])
      assert.deepEqual(table,[
        [303,0,0,0,0,0,0,50000004],
        [228,0,39,36,45911,311733,311739,49999998],
        [228,0,37,38,49501,314477,314480,50000001],
        [228,0,42,33,92642,366590,366592,50000002],
        [303,0,0,0,0,0,0,50000004],
        [303,0,0,0,0,0,0,50000004],
        [228,0,39,36,45911,311733,311739,49999998],
        [297,0,1,5,1,1,5,50000000],
        [303,0,0,0,0,0,0,50000004],
        [303,0,0,0,0,0,0,50000002],
        [228,0,2,73,2163,2193,2199,49999998]
      ])
    }catch{
      console.error('Could not reproduce the comparison. Check input availability and the pinned files first.')
      process.exitCode=1
    }
  }
}

import {secondApproach} from './second-approach'
function reportWithoutName({name,...data}:ReturnType<typeof compare>['report'][number]){
  return data
}

// Each contrast starts from the same input. A change in month labels
// is synthetic. No claim is made about when any historical event occurred.
export function pairControls(files:Files){
  const {events,packages,builders,tools,labels,weights}=files
  const inputs={packages,builders,tools,labels,weights}
  const raw=(s:string)=>s.trimEnd().split(/\r?\n/)
  const rows=raw(events)
  const cfg=Bun.YAML.parse(weights) as any
  const positive=new Set(Object.entries(cfg.simulation.event_type_weights)
    .filter(([,w])=>Number(w)>0).map(([k])=>k.toUpperCase()))
  const swapped=raw(exchangeOne(events,positive))
  const changed=rows.map((l,i)=>l===swapped[i]?-1:i).filter(i=>i>0)
  assert.equal(changed.length,2)
  const [a,b]=changed
  const alternative=([changeA,changeB]:[boolean,boolean])=>{
    const x=[...rows]
    for(const i of [a,b]){
      if(i===a?changeA:changeB)x[i]=swapped[i].slice(0,10)+rows[i].slice(10)
    }
    return x
  }
  const dates=alternative([true,true])
  const other=rows.map((r,i)=>r.slice(0,10)+swapped[i].slice(10))
  const scored=(lines:string[])=>{
    const t=derive({...inputs,events:lines.join('\n')+'\n'})
    return {amounts:t.shown,eligible:t.eligible}
  }
  const base=scored(rows)
  const variants=[swapped,dates,other,alternative([true,false]),alternative([false,true])]
  const comparisons=variants.map(scored)
  return {
    sameZeros:comparisons.map(t=>[...base.amounts].filter(([k,v])=>v===0&&t.amounts.get(k)===0).length),
    sameCaps:comparisons.map(t=>[...base.amounts].filter(([k,v])=>v===2500000&&t.amounts.get(k)===v).length),
    differingColumns:rows[0].split(',').map((_,i)=>i)
      .filter(i=>rows[a].split(',')[i]!==rows[b].split(',')[i]).length,
    changedRows:variants.map(x=>x.filter((r,i)=>rows[i]!==r).length),
    repeats:variants.map(x=>x.length-new Set(x).size),
    sameDatesAndSwap:dates.every((r,i)=>r===swapped[i]),
    matchingAmounts:delta(comparisons[1],comparisons[0]).matched,
    variants:comparisons.map(t=>delta(t,base))
  }
}
