// Compare the scope of two versions of the same public test, using data only.
import { applyPhrases, phrases, readWordSample } from './word-check'
const url='https://raw.githubusercontent.com/BYVoid/OpenCC/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json'
const priorHash='0bb08fba997c368ce2865faa8f3b0444f03b4c47589028128211e40452942553'
const id='BYVoid_OpenCC_Issue_1313_zhixing_s2twp'
function check(v:unknown):asserts v {
  if(!v)throw Error('Earlier and later test data do not match this case')
}

export function pairs(text:string){
  const rows=Bun.JSONC.parse(text).cases.filter((r:{id:string})=>r.id===id)
  check(rows.length===1)
  const q:string[]=rows[0].input.split(' ')
  const a:string[]=rows[0].expected.s2twp.split(' ')
  check(q.length===a.length && q.every(Boolean) && a.every(Boolean))
  return q.map((word,i)=>[word,a[i]] as const)
}

export function sections(oldFile:string,newFile:string,previous:string,current:string){
  const old=pairs(oldFile),now=pairs(newFile)
  check(old.length===10 && now.length===13)
  check(JSON.stringify(old)===JSON.stringify(now.slice(3)))
  const before=phrases(previous),after=phrases(current)
  check(current.replace('列車運行\t列車運行\n','')===previous && !before.has('列車運行') && after.has('列車運行'))
  return [old,now.slice(0,1),now.slice(1,3),now].map(set=>{
    const count=(d:Map<string,string>)=>set.filter(([x,y])=>applyPhrases(x,d)===y).length
    return [set.length,count(before),count(after)]
  })
}

async function earlier() {
  const r=await fetch(url,{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)})
  check(r.ok)
  const bytes=await r.arrayBuffer()
  check(new Bun.CryptoHasher('sha256').update(bytes).digest('hex')===priorHash)
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes)
}

if(import.meta.main){
  const args=Bun.argv.slice(2)
  if(args.length!==1 || args[0]!=='--fetch'){
    console.error('Usage: bun run integrations/key-history.ts --fetch')
    process.exitCode=2
  }else{
    try{
      const data=await Promise.all([earlier(),readWordSample('tests'),readWordSample('previous'),readWordSample('current')] as const)
      const rows=sections(...data)
      check(JSON.stringify(rows)==='[[10,10,10],[1,0,1],[2,1,2],[13,11,13]]')
      console.log(JSON.stringify({columns:['parts','before','after'],order:['old','train','other new','combined'],rows}))
    }catch{
      console.error('Public data unavailable, changed or inconsistent.')
      process.exitCode=1
    }
  }
}
