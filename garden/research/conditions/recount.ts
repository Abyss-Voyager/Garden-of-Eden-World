// Data summaries for the companion note. No payment instructions.
// Only --fetch retrieves data. None of the fetched material is executed.
import assert from 'node:assert/strict'

// Table 6 has one national entry and 34 regional entries. An aggregate
// minimum does not identify households that satisfied all three conditions.
export function minimums(text:string) {
  const lines=text.normalize('NFC').replace(/[\u200B-\u200D\uFEFF]/g,'').split(/\r?\n/)
  if (!lines.some(line=>/Table\s+6\b/.test(line)) ||
      !lines.some(line=>/Min\s*\(\s*A,\s*B,\s*C\s*\)/.test(line))) throw Error('Wrong table')
  const names=new Set<string>()
  const rows=[]
  for(const line of lines.filter(l=>l.includes('%'))){
    const cells=line.trim().match(/^(.+?)\s+(\d+\.\d)%\s+(\d+\.\d)%\s+(\d+\.\d)%\s+(\d+\.\d)%$/)
    if (!cells)throw Error('Check the four percentages')
    const name=cells[1].trim().replace(/\s+/g,' ')
    if(names.has(name))throw Error('Repeated location')
    names.add(name)
    const [time,quality,quantity,reported]=cells.slice(2).map(c=>Number(c.replace('.','')))
    if(Math.max(time,quality,quantity,reported)>1000)throw Error('Invalid percentage')
    rows.push({name,time,quality,quantity,reported,lowest:Math.min(time,quality,quantity)})
  }
  if(rows.length!==35 || rows[0].name!=='INDIA'||rows[34].name!=='West Bengal')throw Error('Wrong rows')
  return {
    records:rows.length, matches:rows.filter(r=>r.reported===r.lowest).length,
    nationalTenths:[rows[0].time,rows[0].quality,rows[0].quantity,rows[0].reported],
    // Evidence for which estimate was lowest. A tie is one row.
    lowest:[...['time','quality','quantity'] as const].map(k=>rows.filter(r=>r[k]===r.lowest).length),
    ties:rows.filter(r=>[r.time,r.quality,r.quantity].filter(x=>x===r.lowest).length>1).length,
    columnsFingerprint:new Bun.CryptoHasher('sha256')
      .update(JSON.stringify(rows.map(r=>[r.time,r.quality,r.quantity,r.reported]))).digest('hex'),
  }
}

export function issues(text:string){
  // Fixed input has a header and 18 fields per line. The selected fields
  // are unquoted and contain no delimiters. Reject more general CSV.
  const [top,...data]=text.trimEnd().split(/\r?\n/)
  const fields=top.split(',')
  assert.equal(fields.length,18)
  assert.deepEqual(fields.slice(-2),['Label','bountysource_issue_id'])
  const ids=new Set<string>()
  const results={success:0,fail:0}
  for(const line of data){
    const parts=line.split(',')
    assert.equal(parts.length,18)
    const [label,id]=parts.slice(-2)
    assert.ok((label==='success'||label==='fail') && /^\d+$/.test(id) && !ids.has(id))
    ids.add(id)
    results[label]++
  }
  assert.ok(ids.size>0)
  return {...results,distinct:ids.size}
}

export function hundredths(amount:string) {
  const m=amount.match(/^(0|[1-9]\d*)(?:\.(\d{1,2}))?$/)
  if(!m)throw Error('Expect a nonnegative amount with at most two decimal places')
  const cents=Number(m[1]+(m[2]||'').padEnd(2,'0'))
  if (!Number.isSafeInteger(cents))throw Error('Amount out of range')
  return cents
}

function field(text:string,key:string){
  const hits=[...text.matchAll(new RegExp('^ +'+key+': +(\\d+) *\\r?$','gm'))]
  assert.equal(hits.length,1)
  const result=Number(hits[0][1])
  assert.ok(Number.isSafeInteger(result)&&result>0)
  return result
}

export function proposal(text:string,config:string){
  const limits=[field(config,'num_projects_with_package_links'),field(config,'num_onchain_developers_with_links')]
  const budget=hundredths(String(field(config,'budget')))
  const entries=JSON.parse(text)
  // Retain the decimal spellings in this pinned flat result file.
  const amounts=Array.from(text.matchAll(/"op_reward"\s*:\s*([^,\s}]+)/g),m=>m[1])
  assert.ok(Array.isArray(entries) && entries.length>0 && entries.length===amounts.length)
  const ids=new Set<string>()
  let total=0,different=0
  const groups=[[0,0],[0,0]]
  for(const [i,row] of entries.entries()){
    const {op_atlas_id:id,round_id:round,package_connection_count:p,developer_connection_count:d}=row
    assert.ok(typeof id==='string' && id.trim()!=='' && !ids.has(id))
    ids.add(id)
    assert.ok(round==='8' && Number.isSafeInteger(p) && p>=0 && Number.isSafeInteger(d) && d>=0)
    assert.equal(typeof row.is_eligible,'boolean')
    if ((p>=limits[0] || d>=limits[1])!==row.is_eligible)different++
    const cents=hundredths(amounts[i])
    assert.equal(row.op_reward,Number(amounts[i]))
    total+=cents
    assert.ok(Number.isSafeInteger(total))
    // Rows: zero and nonzero package connections. Columns: positive and zero draft amount.
    groups[Number(p>0)][Number(cents===0)]++
  }
  return {distinct:ids.size,limits,different,groups,total,budget,gap:total-budget}
}

const data=[
  [
    "https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json",
    "86618a524749f3b76ab5d8b436f050e5326c3b2af05b1deb830fe8e0aaaf9cda"
  ],
  [
    "https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml",
    "4cc04af670b296def3ae5ccd92c7fd2e37fc0824c8a3548620fe9c9e5d69abd0"
  ],
  [
    "https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv",
    "8d3bd4426423f56e222d6329858dba37e162038262ef3a55809fdcda775a33d2"
  ]
] as const
async function read(index:0|1|2) {
  const [url,digest]=data[index]
  const response=await fetch(url,{redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)})
  assert.ok(response.ok)
  const bytes=await response.arrayBuffer()
  assert.equal(new Bun.CryptoHasher('sha256').update(bytes).digest('hex'),digest)
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes)
}
if(import.meta.main){
  const args=Bun.argv.slice(2)
  if(args.length!==1 || !['--table6','--fetch'].includes(args[0])){
    console.error('Usage: bun run research/conditions/recount.ts --table6 | --fetch')
    process.exitCode=2
  }else{
    try{
      if(args[0]==='--table6'){
        const result=minimums(await Bun.stdin.text())
        assert.equal(result.columnsFingerprint,'851d9a56db9dac0165acef9ac417191bb98806c0df98d16363e56f27dc21c67a')
        assert.equal(result.matches,35)
        assert.deepEqual(result.nationalTenths,[836,760,802,760])
        assert.deepEqual(result.lowest,[6,19,10])
        assert.equal(result.ties,0)
        console.log(JSON.stringify(result))
      }else{
        const [output,parameters,file]=await Promise.all([read(0),read(1),read(2)])
        const draft=proposal(output,parameters)
        const labels=issues(file)
        assert.deepEqual(draft,{distinct:303,limits:[3,5],different:0,groups:[[37,210],[46,10]],total:50000004,budget:50000000,gap:4})
        assert.deepEqual(labels,{success:1508,fail:1308,distinct:2816})
        // The following two inputs are transcribed from the paper,
        // not independent counts of rows in the model file.
        const closedUnpaid=692,tableTwo=3509
        const counted=labels.distinct+closedUnpaid
        console.log(JSON.stringify({draftHundredths:draft,labels,closedUnpaid,tableTwo,counted,difference:tableTwo-counted}))
      }
    }catch{
      console.error('Unexpected input or result. Check the source edition, fields and file availability.')
      process.exitCode=1
    }
  }
}

// The companion comparison uses the same three pinned inputs.
export {read as readPinned}
