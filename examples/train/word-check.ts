// A narrow replay of one public Chinese phrase correction. Offline by
// default. With --fetch the only inputs are three pinned public data files.
// No imported project code, package installation, local input or disk writes.

const base = 'https://raw.githubusercontent.com/BYVoid/OpenCC/'
const parent = 'd2d21fda6606efb7b39bcc0225a8d2e567836651'
const fix = 'e1bec19c8fbde8e7b0dba4b985366a8a49e6acde'
const dictionary = '/data/dictionary/TWPhrases.txt'
const material = {
  previous: [base+parent+dictionary,'e455618f79752421cd964a0247152b4bdce97717d5eb36844be53a631e21e91f'],
  current: [base+fix+dictionary,'48f47d44372793bd7e3bd51457e21640614a7b339b7235f5fd75ba732759d0ac'],
  tests: [base+fix+'/test/testcases/testcases.json','7a5c20f00125aab4e49c4b42557d4e46f14efdf90928e88201dc94bccb9e8f99'],
} as const
const target = 'BYVoid_OpenCC_Issue_1313_zhixing_s2twp'
const word = '列車運行'

export {read as readWordSample}

// Only substitutions needed to bring these particular inputs to the
// traditional script before testing regional vocabulary. No general
// conversion, linguistic judgment or fallback to the expected output.
const script = new Map(['车車','运運','图圖','执執','务務','线線','强強','决決','员員','会會']
  .map(pair=>[pair[0],pair[1]] as const))

function requireMatch(ok:unknown):asserts ok {
  if (!ok) throw Error('Input or result differs from the fixed example')
}

export function phrases(text:string) {
  const map = new Map<string,string>()
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.startsWith('#')) continue
    const cells = line.split('\t')
    const [key,values] = cells
    requireMatch(cells.length===2 && key && values && !map.has(key))
    const first = values.split(' ')[0]
    requireMatch(first)
    map.set(key,first)
  }
  return map
}

export function applyPhrases(input:string, table:ReadonlyMap<string,string>) {
  const text = Array.from(input,c=>script.get(c)??c)
  const output = []
  for (let start=0; start<text.length;) {
    let end = text.length
    let value: string|undefined
    while(end>start){
      value=table.get(text.slice(start,end).join(''))
      if(value!==undefined)break
      end--
    }
    if(value===undefined) {
      output.push(text[start])
      start++
    } else {
      output.push(value)
      start=end
    }
  }
  return output.join('')
}

const sample = ['列车运行','列车运行图','列车执行任务','运行程序']
export function smallExample(){
  const before = phrases('運行\t執行\n運行程序\t執行程式')
  const after = new Map(before).set(word,word)
  return sample.map(input=>({input,before:applyPhrases(input,before),after:applyPhrases(input,after)}))
}

async function read(kind:keyof typeof material) {
  const [url,hash]=material[kind]
  const res=await fetch(url,{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)})
  requireMatch(res.ok)
  const data = await res.arrayBuffer()
  requireMatch(new Bun.CryptoHasher('sha256').update(data).digest('hex')===hash)
  return new TextDecoder('utf-8',{fatal:true}).decode(data)
}

async function fixedExample(){
  const [oldText,newText,tests]=await Promise.all([read('previous'),read('current'),read('tests')])
  const rows = Bun.JSONC.parse(tests).cases.filter((x:{id:string})=>x.id===target)
  requireMatch(rows.length===1)
  const words = (rows[0].input as string).split(' ')
  const expected = (rows[0].expected.s2twp as string).split(' ')
  requireMatch(words.length===13 && words.length===expected.length)
  const before=phrases(oldText)
  const after=phrases(newText)
  requireMatch(!before.has(word) && after.get(word)===word)
  requireMatch(newText.replace(word+'\t'+word+'\n','')===oldText)
  const without = new Map([...after].filter(([key])=>key!==word))
  function run(table:ReadonlyMap<string,string>){
    const output=words.map(w=>applyPhrases(w,table))
    const mismatches=output.flatMap((v,i)=>v===expected[i]?[]:[i+1])
    return {matches:words.length-mismatches.length,mismatches}
  }
  const results={parent:run(before),corrected:run(after),withoutEntry:run(without)}
  requireMatch(results.parent.mismatches.join(',')==='1,2' && results.corrected.matches===13 &&
    results.withoutEntry.mismatches.join(',')==='1,2')
  return {case:target,direction:'s2twp',parts:words.length,results}
}

if(import.meta.main){
  const args=Bun.argv.slice(2)
  if(!args.length)console.log(JSON.stringify(smallExample()))
  else if(args.length===1 && args[0]==='--fetch') {
    try {console.log(JSON.stringify(await fixedExample()))}
    catch {
      console.error('Public sample unavailable, changed or inconsistent.')
      process.exitCode=1
    }
  } else {
    console.error('Usage: bun run examples/train/word-check.ts [--fetch]')
    process.exitCode=2
  }
}
