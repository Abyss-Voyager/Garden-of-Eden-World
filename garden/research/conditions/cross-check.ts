// Recheck three public tables. No external code, accounts or transaction data.
// Counts use integers throughout. A trial in thousandths never lands on a tie.
import assert from 'node:assert/strict'
import {hundredths,issues,proposal,readPinned} from './recount'

type WaterRow = {
  // Tenths of a percentage point. null is an absent question.
  parts: [number,number|null,number]
  domain: number
  household: number
  n: number[]
}
const total=(a:number[])=>a.reduce((s,v)=>s+v,0)
export function sameUnit(rows:WaterRow[]){
  assert.ok(rows.length>0)
  for(const row of rows){
    const rates=row.parts.filter((x):x is number=>x!==null)
    assert.ok([...rates,row.domain,row.household].every(n=>Number.isInteger(n)&&n>=0&&n<=1000))
    assert.equal(row.domain,Math.min(...rates))
    assert.equal(row.n.length,5)
    assert.ok(row.n.every(n=>Number.isSafeInteger(n)&&n>=0))
    assert.equal(row.n[1]===0,row.parts[1]===null)
  }
  const data=rows.filter(x=>x.parts[1]!==null)
  assert.ok(data.length>0)
  const differences=data.map(x=>x.domain-x.household).sort((a,b)=>a-b)
  const sums=[0,1,2].map(i=>total(data.map(x=>x.parts[i]!)))
  return {
    complete:data.length,
    excluded:rows.length-data.length,
    lower:differences.filter(d=>d>0).length,
    range:[differences[0],differences.at(-1)],
    // Divide each by the same number of complete rows before reporting a mean.
    sumOfMinima:total(data.map(x=>x.domain)),
    minimumOfSums:Math.min(...sums),
    sumOfHouseholdEstimates:total(data.map(x=>x.household)),
    differentSampleCounts:data.filter(x=>x.n[3]!==x.n[4]).length
  }
}

const study='https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/'
async function waterTable(){
  const r=await fetch(study,{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)})
  assert.ok(r.ok)
  const text=await r.text()
  assert.ok(text.includes('id="t2"'))
  const bodies=[...text.matchAll(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/g)]
  assert.equal(bodies.length,1)
  const cells=[...bodies[0][1].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(m=>
    [...m[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map(c=>c[1].replace(/<[^>]*>/g,'').trim()))
  assert.equal(cells.length,28)
  assert.ok(cells.every(r=>r.length===13))
  assert.ok(cells.at(-1)![0].startsWith('Mean'))
  function rate(s:string){
    const m=s.match(/^(\d{1,3})(?:\.(\d))? \(/)
    assert.ok(m)
    return Number(m[1])*10+Number(m[2]??0)
  }
  const rows:WaterRow[]=cells.slice(0,27).map(c=>({
    parts:[rate(c[3]),c[5]==='NA'?null:rate(c[5]),rate(c[7])],
    domain:rate(c[9]),household:rate(c[11]),
    n:[4,6,8,10,12].map(i=>Number(c[i].replaceAll(',','')))
  }))
  // Guard just the values we read, since the surrounding HTML changes.
  const observed=rows.map(r=>[...r.parts,r.domain,r.household,...r.n])
  assert.equal(new Bun.CryptoHasher('sha256').update(JSON.stringify(observed)).digest('hex'),
    'a9f5013aa1604125b528dca2ae325bbdba79f58a045bf54a48095cdc2a459ecf')
  return sameUnit(rows)
}

export function groupedBounties(text:string){
  const known=issues(text)
  const [head,...rows]=text.trimEnd().split(/\r?\n/)
  assert.deepEqual(head.split(',').slice(0,2),['I_B_cnt','I_B_total_value'])
  const byLabel={success:[0,0,0],fail:[0,0,0]}
  for(const row of rows){
    const values=row.split(',')
    const group=byLabel[values[16] as keyof typeof byLabel]
    assert.ok(/^[1-9]\d*$/.test(values[0])&&/^\d+$/.test(values[1]))
    group[0]++
    group[1]+=Number(values[0])
    group[2]+=Number(values[1])
    assert.ok(group.every(Number.isSafeInteger))
  }
  assert.equal(known.distinct,byLabel.success[0]+byLabel.fail[0])
  return byLabel
}

// The published amounts are in hundredths. Use an alternative, invented set of
// earlier amounts, all still inside the allowed range. This is an existence check.
export function possibleRounding(final:number[],cap:number,floor:number,count:number,subtract:number){
  assert.ok([cap,floor,count,subtract].every(Number.isSafeInteger))
  assert.ok(cap>floor&&floor>0&&count>0&&subtract>0)
  assert.ok(final.every(x=>Number.isSafeInteger(x)&&(x===0||x>=floor&&x<=cap)))
  let available=0
  const trial=final.map(x=>{
    let earlier=x*10
    if(x>floor&&x<cap&&available++<count)earlier-=subtract
    assert.ok(Number.isSafeInteger(earlier)&&(earlier===0||earlier>=floor*10))
    assert.notEqual(earlier%10,5)
    return earlier
  })
  assert.ok(available>=count)
  const rounded=trial.map(x=>Math.floor((x+5)/10))
  assert.ok([total(rounded),total(trial)].every(Number.isSafeInteger))
  return {beforeThousandths:total(trial),afterHundredths:total(rounded),
    changed:rounded.filter((v,i)=>v!==final[i]).length}
}
function example(text:string,config:string){
  const known=proposal(text,config)
  const amounts=[...text.matchAll(/"op_reward"\s*:\s*([^,\s}]+)/g)].map(m=>hundredths(m[1]))
  assert.equal(total(amounts),known.total)
  assert.equal(known.budget,50000000)
  assert.ok(/^ +min_amount_per_project: +200 *\r?$/m.test(config))
  assert.ok(/^ +max_share_per_project: +0\.05 *\r?$/m.test(config))
  const cap=known.budget/20,floor=20000
  const counts=[amounts.filter(x=>x===0).length,amounts.filter(x=>x===cap).length,
    amounts.filter(x=>x>floor&&x<cap).length]
  const attempts=[[40,1],[10,4],[4,10]].map(([n,d])=>possibleRounding(amounts,cap,floor,n,d))

  const grid=compatibleTotals(amounts,cap,floor)
  assert.deepEqual(grid,{rows:75,from:499999740,through:500000340,count:601})
  return {counts,attempts}
}

if(import.meta.main){
  const args=Bun.argv.slice(2)
  if(args.length!==1||args[0]!=='--fetch'){
    console.error('No request made. To read four public files, use bun run research/conditions/cross-check.ts --fetch')
    process.exitCode=2
  }else{
    try{
      const [water,op,config,paper]=await Promise.all([waterTable(),readPinned(0),readPinned(1),readPinned(2)])
      assert.deepEqual(water,{complete:25,excluded:2,lower:25,range:[9,200],sumOfMinima:9522,
        minimumOfSums:11593,sumOfHouseholdEstimates:6539,differentSampleCounts:9})
      const grouped=groupedBounties(paper)
      assert.deepEqual(grouped,{success:[1508,2402,218624],fail:[1308,2125,146435]})
      const rounding=example(op,config)
      const same={beforeThousandths:500000000,afterHundredths:50000004,changed:0}
      assert.deepEqual(rounding,{counts:[220,8,75],attempts:[same,same,
        {beforeThousandths:500000000,afterHundredths:50000000,changed:4}]})
      console.log(JSON.stringify({water,grouped,rounding}))
    }catch(e){
      console.error('Recheck the four source versions and availability. No substitute data used.',
        e instanceof Error?e.name:'')
      process.exitCode=1
    }
  }
}

// Restrict the unknowns to thousandths. Leave zeros and capped amounts fixed.
// Try nine compatible values for each remaining row. Move one row at a time
// from its lowest compatible value to its highest, recording every total.
export function compatibleTotals(shown:number[],cap:number,floor:number){
  const integer=(n:number)=>assert.ok(Number.isSafeInteger(n))
  integer(cap);integer(floor)
  assert.ok(floor>0&&cap>floor&&shown.length>0)
  const active:number[]=[]
  const prior=shown.map((c,i)=>{
    integer(c);integer(c*10)
    if(c===0||c===cap)return c*10
    assert.ok(c>floor&&c<cap)
    active.push(i)
    return c*10-4
  })
  const amounts:number[]=[]
  const save=()=>{
    const n=total(prior)
    integer(n)
    assert.ok(prior.every((p,i)=>(p===0||p>=floor*10&&p<=cap*10)
      &&p%10!==5&&Math.floor((p+5)/10)===shown[i]))
    amounts.push(n)
  }
  save()
  for(const i of active){
    for(let j=0;j<8;j++){prior[i]++;save()}
  }
  assert.ok(amounts.every((n,i)=>n===amounts[0]+i))
  return {rows:active.length,through:amounts.at(-1),from:amounts[0],count:amounts.length}
}
