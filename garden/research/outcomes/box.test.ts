import {expect,test} from 'bun:test'
import {readFileSync} from 'node:fs'

// Offline reconciliation of eight fictional snapshots. The examples supply
// both the orders and observations. They cannot certify either one.
type Row=Record<string,string>
const here=new URL('../../governance/bounties/',import.meta.url)
function read(file:string,header:string){
  const [top,...lines]=readFileSync(new URL(file,here),'utf8').trimEnd().split(/\r?\n/)
  if(top!==header)throw Error('Wrong table')
  const fields=header.split(',')
  return lines.map(line=>{
    const cells=line.split(',')
    if(cells.length!==fields.length || cells.some(x=>!x.trim()))throw Error('Invalid row')
    return Object.fromEntries(fields.map((k,i)=>[k,cells[i]])) as Row
  })
}
const summary=read('settlement-examples.csv','case,bounty,asset,received,held,unresolved,personal,commons,refunded')
const orders=read('examples/orders.csv','order,bounty,terms,network,asset,authority,source,destination,amount,purpose')
const observations=read('examples/movements.csv','order,network,asset,transaction,position,source,destination,amount')
const cases=read('examples/snapshots.csv','case,order,state')
const scope={bounty:'B-01',terms:'v1',network:'N1',asset:'DEMO'}
const labels=['received','held','unresolved','personal','commons','refunded']
const project=(r:Row)=>labels.map(k=>Number(r[k]))
const scenario=(id:string)=>cases.filter(r=>r.case===id)

function index(list:Row[]){
  const map=new Map<string,Row>()
  for(const r of list){
    if(!r.order || map.has(r.order))throw Error('Repeated order')
    map.set(r.order,r)
  }
  return map
}

// Only compare the named movements of one alternative. Never combine
// the same fictitious transaction across different possible endings.
function tally(snapshot:Row[],plans=orders,inventory=observations){
  const first=snapshot[0]?.case
  if(!first||snapshot.some(x=>x.case!==first))throw Error('Choose one scenario')
  const byOrder=index(plans),byReceipt=index(inventory),used=new Set()
  index(snapshot)
  let received=0,unresolved=0,personal=0,commons=0,refunded=0
  const open:string[]=[],failed:string[]=[]
  for(const {order,state} of snapshot){
    const p=byOrder.get(order),r=byReceipt.get(order)
    if(!p||!r)throw Error('Missing record')
    if(Object.entries(scope).some(([k,v])=>p[k]!==v))throw Error('Outside scope')
    if(p.authority!==p.source)throw Error('Outside the authority of this exercise')
    if(['source','destination','asset','network','amount'].some(k=>r[k]!==p[k]))
      throw Error('Movement differs from order')
    if(!/^(0|[1-9]\d*)$/.test(r.position)||!r.transaction)throw Error('Unknown movement')
    const id=JSON.stringify([r.network,r.transaction,r.position])
    if(used.has(id))throw Error('Same movement twice')
    used.add(id)
    const n=Number(r.amount)
    if(!/^[1-9]\d*$/.test(r.amount)||n>100)throw Error('Outside example range')
    if(r.source!=='Pool'){
      if(p.purpose!=='Deposit'||r.destination!=='Pool')throw Error('Wrong deposit')
      if(state==='confirmed')received+=n
      else if(state==='uncertain')open.push(order)
      else if(state==='failed')failed.push(order)
      else throw Error('Unknown state')
      continue
    }
    if(state==='uncertain'){unresolved+=n;open.push(order);continue}
    if(state==='failed'){failed.push(order);continue}
    if(state!=='confirmed')throw Error('Unknown state')
    if(['Requester','Supporter'].includes(r.destination)){
      const original=byOrder.get(p.purpose)
      if(!original||original.purpose!=='Deposit'||original.source!==r.destination||
         original.amount!==r.amount||!snapshot.some(x=>x.order===p.purpose&&x.state==='confirmed'))
        throw Error('Check each refund')
      refunded+=n
    }else{
      if(p.purpose!=='O-01.P1')throw Error('Wrong purpose')
      if(r.destination==='Solver')personal+=n
      else if(r.destination==='Commons')commons+=n
      else throw Error('Unexpected destination')
    }
  }
  const held=received-unresolved-personal-commons-refunded
  if(held<0)throw Error('Shortfall')
  return {columns:[received,held,unresolved,personal,commons,refunded],open:open.sort(),failed:failed.sort()}
}

const change=(table:Row[],order:string,fields:Row)=>table.map(r=>r.order===order?{...r,...fields}:r)

test('derive the eight zero-fee snapshots from orders and reports at each movement',()=>{
  expect(summary.map(row=>row.case).join('')).toBe('ABCDEFGH')
  expect([...new Set(cases.map(r=>r.case))].join('')).toBe('ABCDEFGH')
  expect(orders.map(r=>r.order).sort()).toEqual(observations.map(r=>r.order).sort())
  expect(new Set(cases.map(r=>r.order))).toEqual(new Set(orders.map(r=>r.order)))
  for(const row of summary){
    expect([row.bounty,row.asset]).toEqual([scope.bounty,scope.asset])
    const report=tally(scenario(row.case))
    expect(report.columns).toEqual(project(row))
    expect(report.columns.slice(1).reduce((a,b)=>a+b,0)).toBe(report.columns[0])
    expect(tally(scenario(row.case).toReversed())).toEqual(report)
  }
  expect(tally(scenario('B')).columns).toEqual(tally(scenario('F')).columns)
  expect(tally(scenario('C')).open).toEqual(['Last'])
  expect(tally(scenario('D')).failed).toEqual(['Last'])
  expect(tally(scenario('G')).columns[5]).toBe(80+20)
})

test('an unconfirmed deposit adds nothing and an unconfirmed outgoing movement is kept separate',()=>{
  const pending=change(scenario('A'),'TopUp',{state:'uncertain'})
  expect(tally(pending)).toEqual({columns:[80,80,0,0,0,0],open:['TopUp'],failed:[]})
  expect(tally(scenario('C')).columns).toEqual([100,0,30,70,0,0])
  expect(tally(scenario('D')).columns).toEqual([100,30,0,70,0,0])
  expect(tally(scenario('E')).columns).toEqual([100,0,0,100,0,0])
  expect(()=>tally(change(scenario('E'),'TopUp',{state:'uncertain'}))).toThrow('Shortfall')
  expect(()=>tally(change(scenario('G'),'Seed',{state:'failed'}))).toThrow('Check each refund')
  expect(()=>tally(change(scenario('E'),'Last',{state:'unknown'}))).toThrow('Unknown state')
})

test('a changed destination, a duplicate movement or a second authority cannot quietly pass',()=>{
  for(const fields of [{source:'Another'},{destination:'Other'},{network:'N2'},{asset:'OTHER'},{amount:'31'}])
    expect(()=>tally(scenario('E'),orders,change(observations,'Last',fields))).toThrow('Movement differs')
  for(const fields of [{terms:'v2'},{bounty:'B-02'},{network:'N2'},{asset:'OTHER'}])
    expect(()=>tally(scenario('E'),change(orders,'Last',fields))).toThrow('Outside scope')
  expect(()=>tally(scenario('E'),change(orders,'Last',{authority:'Core'}))).toThrow('authority')
  expect(()=>tally(scenario('G'),orders,change(observations,'ReturnTopUp',{position:'0'}))).toThrow('Same movement')
  expect(()=>tally(scenario('G'),change(orders,'ReturnSeed',{purpose:'TopUp'}))).toThrow('Check each refund')
  expect(()=>tally(scenario('H'),orders,change(observations,'Share',{destination:'Solver'}))).toThrow('Movement differs')
  expect(()=>tally([...scenario('C'),scenario('C')[3]])).toThrow('Repeated order')
  expect(()=>tally([...scenario('A'),...scenario('B')])).toThrow('Choose one scenario')
  expect(()=>tally(scenario('E'),orders,observations.filter(r=>r.order!=='Last'))).toThrow('Missing record')
})

test('a ledger cannot determine the rights attached to a snapshot',()=>{
  // Same receipts in B, D and F. Those receipts do not settle a challenge.
  const ref=tally(scenario('B')).columns
  for(const id of ['D','F'])expect(tally(scenario(id)).columns).toEqual(ref)
  const otherClaim=100
  expect(otherClaim-ref[1]).toBe(70)
  // A report listing only the earlier movements cannot see the later one.
  const partial=scenario('E').filter(r=>r.order!=='Last')
  expect(tally(partial).columns).toEqual(ref)
  expect(tally(partial).columns).not.toEqual(tally(scenario('E')).columns)
})

test('repeating an order under another name and keeping a stale summary cannot prove a payment',()=>{
  const copy={...orders.find(x=>x.order==='Last')!,order:'OtherName'}
  const same={...observations.find(x=>x.order==='Last')!,order:'OtherName'}
  const extra={case:'E',order:'OtherName',state:'confirmed'}
  expect(()=>tally([...scenario('E'),extra],[...orders,copy],[...observations,same])).toThrow('Same movement')
  const other={...same,transaction:'Distinct'}
  expect(()=>tally([...scenario('E'),extra],[...orders,copy],[...observations,other])).toThrow('Shortfall')
  const old=project(summary.find(s=>s.case==='E')!)
  const renamed=change(orders,'Last',{destination:'Commons'})
  const altered=change(observations,'Last',{destination:'Commons'})
  const columns=tally(scenario('E'),renamed,altered).columns
  expect(columns).toEqual([100,0,0,70,30,0])
  expect(columns).not.toEqual(old)
  expect(columns[0]).toBe(old[0])
  expect(columns[1]).toBe(old[1])
  // The original order and a separately obtained list of real movements
  // are assumptions. Changing all sources together defeats a consistency test.
})

test('the same final amount cannot turn both a payment and a refund into one funded ending',()=>{
  const extra=scenario('G').filter(x=>x.order.startsWith('Return')).map(r=>({...r,case:'B'}))
  expect(()=>tally([...scenario('B'),...extra])).toThrow('Shortfall')
  for(const n of [0,20,30,70,100]){
    const pledgeOnly=n===0?[]:[{case:'E',order:'Seed',state:'confirmed'}]
    const revised=change(orders,'Seed',{amount:String(n)})
    const observed=change(observations,'Seed',{amount:String(n)})
    const outgoing=scenario('E').filter(r=>r.order==='First'||r.order==='Last')
    const check=()=>tally([...pledgeOnly,...outgoing],revised,observed)
    if(n<100)expect(check).toThrow('Shortfall')
    else expect(check().columns).toEqual([100,0,0,100,0,0])
  }
})

// The cash table above does not include a decision clock. Add a fictional
// audit trail and compare the same observations with two different histories.
// This is retrospective. A flag never removes a transfer from the cash record.
type Change='eligible'|'cardless'|'card unknown'|'challenge'|'overturned'|'unchallenged'|'closed'
type Event={review:Change}|{order:string,permit:string,state:'confirmed'|'uncertain'|'failed'}
type OrderEvent=Extract<Event,{permit:string}>
const ask=(review:Change):Event=>({review})
const notice=(order:string,permit:string,state:OrderEvent['state']='confirmed'):OrderEvent=>({order,permit,state})
const seed=notice('Seed','P80'),topUp=notice('TopUp','P20')
const first=notice('First','P70'),last=notice('Last','P30')
const paid=[seed,topUp,ask('eligible'),first]
const trails:Record<string,Event[]>={
  A:[seed,topUp],
  B:paid,
  C:[...paid,{...last,state:'uncertain'}],
  D:[...paid,{...last,state:'failed'}],
  E:[...paid,last],
  F:[...paid,ask('challenge'),ask('overturned')],
  G:[seed,topUp,ask('closed'),notice('ReturnSeed','R80'),notice('ReturnTopUp','R20')],
  H:[seed,topUp,ask('cardless'),notice('Share','C100')],
}
// The left side is fixed in this exercise. Changing an order cannot change
// its permit. These records are assumptions, not signed authorizations.
const controls=[
  ['P80','Seed','Requester','Pool',80,'Deposit'],
  ['P20','TopUp','Supporter','Pool',20,'Deposit'],
  ['P70','First','Pool','Solver',70,'O-01.P1'],
  ['P30','Last','Pool','Solver',30,'O-01.P1'],
  ['R80','ReturnSeed','Pool','Requester',80,'Seed'],
  ['R20','ReturnTopUp','Pool','Supporter',20,'TopUp'],
  ['C100','Share','Pool','Commons',100,'O-01.P1'],
] as const

function reviewAtEachStep(events:Event[],instructions:Row[]=orders){
  const list=index(instructions)
  const used=new Set<string>(),findings:string[]=[],unknown=new Set<string>()
  let phase:Change|'waiting'='waiting',committed=0,confirmed=0,refunded=0
  let challenged=false,reversed=false,closed=false
  for(const e of events){
    if('review' in e){
      if(e.review==='challenge')challenged=true
      else if(e.review==='overturned')reversed=true
      else if(e.review==='unchallenged')challenged=false
      else if(e.review==='closed')closed=true
      else phase=e.review
      continue
    }
    const p=list.get(e.order)
    if(!p)throw Error('No order for this report')
    const label=(reason:string)=>findings.push(e.order+'/'+reason)
    const permit=controls.find(row=>row[0]===e.permit)
    if(!permit||permit[1]!==p.order||permit[2]!==p.source||permit[2]!==p.authority||
       permit[3]!==p.destination||permit[4]!==Number(p.amount)||permit[5]!==p.purpose||
       Object.entries(scope).some(([k,v])=>p[k]!==v))label('permit')
    if(used.has(e.permit))label('reused')
    used.add(e.permit)
    if(p.source!=='Pool')continue
    if(unknown.size)label('earlier delivery unknown')
    if(challenged)label('challenge')
    if(reversed)label('overturned')
    const n=Number(p.amount)
    if(p.purpose==='O-01.P1'){
      if(closed||refunded>0)label('refund path')
      if(phase==='waiting'||phase==='card unknown')label('eligibility open')
      if(phase==='eligible'&&p.destination!=='Solver'||
         phase==='cardless'&&p.destination!=='Commons')label('wrong recipient')
      if(committed+n>100)label('share exceeds 100')
      if(e.state!=='failed')committed+=n
      if(e.state==='confirmed')confirmed+=n
    }else{
      if(!closed||phase!=='waiting'||committed>0)label('review or award')
      if(e.state!=='failed')refunded+=n
    }
    if(e.state==='uncertain')unknown.add(e.order)
  }
  return {findings,confirmed,committed,refunded,unknown:[...unknown],challenged,reversed}
}

test('projecting out the review history reproduces the cash sheets but erases the difference between B and F',()=>{
  for(const [id,events] of Object.entries(trails)){
    const movements=events.flatMap(e=>'order' in e?[{case:id,order:e.order,state:e.state}]:[])
    expect(movements).toEqual(scenario(id))
    const audit=reviewAtEachStep(events)
    const report=tally(movements)
    expect(audit.findings).toEqual([])
    expect(audit.confirmed).toBe(report.columns[3]+report.columns[4])
    expect(audit.refunded).toBe(report.columns[5])
    expect(audit.unknown).toEqual(report.open)
    expect(audit.reversed).toBe(id==='F')
  }
})

test('a later objection changes what is in dispute without rewriting earlier receipts',()=>{
  const stop=[ask('challenge'),ask('overturned')]
  const late=reviewAtEachStep([...paid,...stop,last])
  const early=reviewAtEachStep([...paid,last,...stop])
  expect(late.confirmed).toBe(100)
  expect(late.confirmed).toBe(early.confirmed)
  expect(late.findings).toEqual(['Last/challenge','Last/overturned'])
  expect(early.findings).toEqual([])
  expect(early.reversed).toBe(true)
  expect(tally([...scenario('F'),{case:'F',order:'Last',state:'confirmed'}]).columns)
    .toEqual(tally(scenario('E')).columns)
  expect(reviewAtEachStep([...paid,ask('challenge'),ask('unchallenged'),last]).findings).toEqual([])
  expect(reviewAtEachStep([...trails.F,ask('unchallenged'),last]).findings).toEqual(['Last/overturned'])
})

test('an actual payment can be inconsistent with the earlier review, purpose or single-use permit',()=>{
  const afterUnknown=reviewAtEachStep([...trails.C,last])
  expect(afterUnknown.findings).toContain('Last/earlier delivery unknown')
  expect(afterUnknown.findings).toContain('Last/reused')
  expect(afterUnknown.findings).toContain('Last/share exceeds 100')
  const newName=reviewAtEachStep([...trails.E,{...last,permit:'New'}])
  expect(newName.findings).toEqual(['Last/permit','Last/share exceeds 100'])
  const card=reviewAtEachStep([seed,topUp,ask('cardless'),first])
  expect(card.findings).toEqual(['First/wrong recipient'])
  expect(card.confirmed).toBe(70)
  expect(reviewAtEachStep([...paid,ask('card unknown'),last]).findings).toEqual(['Last/eligibility open'])
  expect(reviewAtEachStep([...paid,ask('closed'),notice('ReturnSeed','R80')]).findings)
    .toContain('ReturnSeed/review or award')
  expect(reviewAtEachStep(trails.E,change(orders,'Last',{terms:'v2'})).findings).toEqual(['Last/permit'])
  expect(reviewAtEachStep(trails.E,change(orders,'Last',{authority:'Core'})).findings).toEqual(['Last/permit'])
})

// Two systems can describe consecutive steps of a single contribution.
// A sponsorship reference is useful for comparison but does not turn two
// confirmed arrivals into one. Keep additional cash visible for review.
function funding(reports:Row[]){
  const physical=new Map<string,Row>(),flags=new Set<string>()
  for(const r of reports){
    if(r.network!==scope.network||r.asset!==scope.asset||
       !r.transaction||!/^(0|[1-9]\d*)$/.test(r.position)||
       !['confirmed','uncertain'].includes(r.state)||
       !/^[1-9]\d*$/.test(r.amount)||Number(r.amount)>100)throw Error('Unusable report')
    const id=JSON.stringify([r.network,r.transaction,r.position])
    const old=physical.get(id)
    if(old && ['source','destination','amount','state','order'].some(field=>old[field]!==r[field]))
      throw Error('Conflicting reports of one movement')
    physical.set(id,r)
  }
  const arrivals=new Map<string,number>()
  let received=0
  for(const r of physical.values()){
    if(r.destination==='Relay')continue
    if(r.destination!=='Pool'||r.source==='Pool')throw Error('Not an incoming movement here')
    if(r.state!=='confirmed'){flags.add('unresolved');continue}
    received+=+r.amount
    const p=controls.find(x=>x[1]===r.order&&x[5]==='Deposit')
    if(!p||r.source!==p[2]){flags.add('origin');continue}
    arrivals.set(r.order,(arrivals.get(r.order)??0)+Number(r.amount))
  }
  let matched=0
  for(const p of controls.filter(x=>x[5]==='Deposit')){
    const amount=arrivals.get(p[1])??0
    // Any mismatch leaves this whole contribution for investigation.
    if(amount!==p[4])flags.add('deposit total')
    else matched+=amount
  }
  return {received,matched,flags:[...flags].sort()}
}

test('a relay record and a pool record do not add up to two final deposits',()=>{
  const start=observations.slice(0,2).map(r=>({...r,state:'confirmed'}))
  const [fund,support]=start
  const relay={...support,transaction:'Upstream',destination:'Relay'}
  const expected={received:100,matched:100,flags:[]}
  expect(funding([fund,relay])).toEqual({received:80,matched:80,flags:['deposit total']})
  expect(funding([fund,relay,support,support])).toEqual(expected)
  expect(funding([support,relay,fund])).toEqual(expected)
  expect(funding([fund,relay,{...support,state:'uncertain'}])).toEqual(
    {received:80,matched:80,flags:['deposit total','unresolved']})
  // A second distinct credit to the pool stays in reported cash. Its
  // existence alone cannot raise the terms or identify a second sponsor.
  const extra={...support,transaction:'Different'}
  expect(funding([fund,relay,support,extra])).toEqual({received:120,matched:80,flags:['deposit total']})
  expect(funding([fund,support,{...extra,order:'New'}])).toEqual({received:120,matched:100,flags:['origin']})
  expect(()=>funding([fund,support,{...support,amount:'10'}])).toThrow('Conflicting reports')
  expect(()=>funding([fund,{...support,asset:'Other'}])).toThrow('Unusable report')
})

test('the monetary columns alone can overstate how much arrived for the original agreement',()=>{
  const repeated={...observations[1],order:'New',transaction:'Different'}
  const newPlan={...orders[1],order:'New'}
  const list=[...scenario('B'),{case:'B',order:'New',state:'confirmed'}]
  const columns=tally(list,[...orders,newPlan],[...observations,repeated]).columns
  expect(columns).toEqual([120,50,0,70,0,0])
  expect(reviewAtEachStep([...trails.B,notice('New','P20')],[...orders,newPlan]).findings)
    .toEqual(['New/permit','New/reused'])
})

// A real intermediary would also change the sender of the final movement.
// Try linking two distinct legs by a separately supplied routing record.
// Do not change the reported sender or infer a link from matching amounts.
function traceRelay(inbound:Row,outbound:Row,route:Row|undefined){
  const movement=(row:Row)=>JSON.stringify([row.network,row.transaction,row.position])
  const upstream=movement(inbound),last=movement(outbound)
  const sameUnit=[inbound,outbound].every(r=>r.network===scope.network&&r.asset===scope.asset)
  if(!sameUnit||upstream===last||!route||route.inbound!==upstream||route.outbound!==last||
     route.bounty!=='B-01'||route.terms!=='v1'||route.order!=='TopUp')return 'link unverified'
  if(inbound.source!=='Supporter'||inbound.destination!=='Relay'||
     outbound.source!=='Relay'||outbound.destination!=='Pool')return 'route mismatch'
  if(inbound.amount!=='20'||outbound.amount!=='20')return 'amount differs'
  if(inbound.state!=='confirmed'||outbound.state!=='confirmed')return 'delivery open'
  return 'one linked arrival of 20'
}

test('a relay changes the last sender, so tracing the original sponsor needs evidence for both legs',()=>{
  const fund={...observations[0],state:'confirmed'}
  const upstream={...observations[1],transaction:'Upstream',destination:'Relay',state:'confirmed'}
  const end={...observations[1],source:'Relay',state:'confirmed'}
  const proof={inbound:'["N1","Upstream","0"]',outbound:'["N1","Deposit2","0"]',
    bounty:'B-01',terms:'v1',order:'TopUp'}
  expect(funding([fund,upstream,end])).toEqual({received:100,matched:80,flags:['deposit total','origin']})
  expect(traceRelay(upstream,end,undefined)).toBe('link unverified')
  expect(traceRelay(upstream,end,proof)).toBe('one linked arrival of 20')
  expect(traceRelay(upstream,{...end,state:'uncertain'},proof)).toBe('delivery open')
  expect(traceRelay(upstream,{...end,amount:'19'},proof)).toBe('amount differs')
  expect(traceRelay(upstream,{...end,source:'Other'},proof)).toBe('route mismatch')
  expect(traceRelay(upstream,end,{...proof,bounty:'B-02'})).toBe('link unverified')
  expect(traceRelay(upstream,{...end,transaction:'Other'},proof)).toBe('link unverified')
  expect(end.source).toBe('Relay')
})

test('receipt time alone cannot settle when an earlier payment was sent',()=>{
  // The three timestamps refer to the same order and clock. A late entry
  // in a book supplies none of the missing times.
  const timing=(overturned:number,arrived:number,sent?:number,permitted?:number)=>{
    if(sent===undefined||permitted===undefined)return 'missing'
    if(permitted>sent||sent>arrived)return 'inconsistent'
    if([permitted,sent].includes(overturned))return 'order unclear'
    if(overturned<permitted)return 'permission after reversal'
    if(overturned<sent)return 'sent after reversal'
    return 'sent before reversal'
  }
  expect(timing(4,7)).toBe('missing')
  expect(timing(4,7,3,2)).toBe('sent before reversal')
  expect(timing(4,7,5,2)).toBe('sent after reversal')
  expect(timing(4,7,6,5)).toBe('permission after reversal')
  expect(timing(4,7,4,3)).toBe('order unclear')
  expect(timing(4,7,8,3)).toBe('inconsistent')
  expect(timing(4,7,3,5)).toBe('inconsistent')
})
