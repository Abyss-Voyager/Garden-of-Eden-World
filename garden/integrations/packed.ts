// A narrow reader for the two pinned data files, not a general CBOR library.
// Parse the complete frame and retain just tw_phrases.map. A key there is
// an array of characters, so searching for a byte substring is insufficient.
import {strict as assert} from 'node:assert'
import {phrases} from './word-check'
import {compareWords,verifyWords} from './other-garden'
import {pairs} from './key-history'

export function entries(bytes:Uint8Array){
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length)
  let pos=0,seen=0
  const decoder=new TextDecoder('utf-8',{fatal:true})
  const get=()=>view.getUint8(pos++)
  function read(path:string,depth=0):unknown{
    assert.ok(depth<=18&&++seen<=1850000&&pos<bytes.length)
    const header=get(),type=header>>5,extra=header&31
    assert.ok(extra<28)
    const size=extra<=23?extra:2**(extra-24)
    let n=extra
    if(extra>=24){
      n=0
      for(let i=0;i<size;i++)n=n*256+get()
    }
    // Only skip scalars outside the phrase table.
    if(type===0||type===1||type===7)return undefined
    assert.ok(n<=bytes.length-pos)
    if(type===2||type===3){
      const start=pos
      pos+=n
      return type===3&&path!=='skip'?decoder.decode(bytes.subarray(start,pos)):undefined
    }
    if(type===4){
      let word=''
      for(let i=0;i<n;i++){
        const c=read(path==='key'?'text':'skip',depth+1)
        if(path==='key'){
          assert.ok(typeof c==='string'&&Array.from(c).length===1)
          word+=c
        }
      }
      return path==='key'?word:undefined
    }
    assert.equal(type,5)
    const map=new Map<string,string>()
    for(let i=0;i<n;i++){
      const key=read(path==='entries'?'key':path==='skip'?'skip':'text',depth+1)
      const next=path==='root'&&key==='tw_phrases'?'table'
        :path==='table'&&key==='map'?'entries':path==='entries'?'value':'skip'
      const val=read(next,depth+1)
      if(next==='entries'||next==='table'){
        assert.ok(val instanceof Map && val.size>0 && !map.size)
        for(const [k,v] of val)map.set(k,v)
      }else if(next==='value'){
        assert.ok(typeof key==='string'&&typeof val==='string'&&key.length>0&&!map.has(key))
        map.set(key,val)
      }
    }
    return map
  }
  assert.ok(bytes.length<=2000000)
  const result=read('root')
  assert.ok(result instanceof Map&&result.size>0)
  assert.equal(pos,bytes.length)
  return result as Map<string,string>
}

export function compareTables(a:ReadonlyMap<string,string>,b:ReadonlyMap<string,string>){
  const only=(a:ReadonlyMap<string,string>,b:ReadonlyMap<string,string>)=>[...a.keys()].filter(k=>!b.has(k))
  const changed=[...a.keys()].filter(k=>b.has(k)&&a.get(k)!==b.get(k))
  const left=only(a,b),right=only(b,a)
  return {same:a.size-left.length-changed.length,left,right,changed}
}

const project='laisuk/opencc-fmmseg/7c1af3cafd3092a27328337191ae475e012b2824/'
const pins=[
  [project+'src/dictionary_lib/dicts/dictionary_maxlength.zstd','0c7d0eea834b50daada449c8ded490e0b184266ae3cdf4d88fc0190d2990246c'],
  [project+'tests/dicts/dictionary_maxlength.zstd','b8af29d0dcbffd39b4e1dc2ad67799067495f0eb3f6968636a8d9f12b03e20c3'],
  [project+'dicts/TWPhrases.txt','a2a4e14c826fc695fabab8100929e4ef0f9dc9fa77794d44eb19045468356b63'],
  ['BYVoid/OpenCC/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json','b6675bdc796f381d4fbb48b626f5481d22050c91c83810fe84d4f9a425644f74'],
] as const

async function fixed([path,sum]:typeof pins[number]){
  const response=await fetch('https://raw.githubusercontent.com/'+path,{
    credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)
  })
  assert.ok(response.ok)
  const bytes=new Uint8Array(await response.arrayBuffer())
  assert.equal(new Bun.CryptoHasher('sha256').update(bytes).digest('hex'),sum)
  return bytes
}

// Each Y or N below records one comparison against the OpenCC key.
// Derive the alternate count by changing just answer 14, never the output.
export function observations(csv:string){
  const [header,...lines]=csv.trimEnd().split(/\r?\n/)
  assert.equal(header,'visible,matched_parts,part_14,rail_end,program_end')
  assert.equal(lines.length,8)
  return lines.map((line,i)=>{
    const cells=line.split(',')
    assert.equal(cells.length,5)
    const [kept,marks,time,rail,program]=cells
    assert.equal(kept,['-','C','D','CD','E','CE','DE','CDE'][i])
    assert.match(marks,/^[YN]{24}$/)
    for(const t of [time,rail,program])assert.ok(['運行時間','執行時間','執行時期間'].includes(t))
    assert.equal(marks[13]==='Y',time==='執行時間')
    const wrong=Array.from(marks).flatMap((x,j)=>x==='N'?[j+1]:[])
    const count=24-wrong.length
    const alternate=count-Number(marks[13]==='Y')+Number(time==='運行時間')
    return {kept,count,wrong,time,alternate,rail:rail==='運行時間',program:program==='執行時間'}
  })
}

async function audit(){
  const [main,fixture,flat,question]=await Promise.all(pins.map(fixed))
  const text=new TextDecoder('utf-8',{fatal:true})
  const dict=text.decode(flat),tests=text.decode(question)
  const table=phrases(dict)
  const normal=entries(Bun.zstdDecompressSync(main))
  const other=entries(Bun.zstdDecompressSync(fixture))
  assert.deepEqual(compareTables(table,normal),{same:1277,left:[],right:[],changed:[]})
  const {same,left,right,changed}=compareTables(table,other)
  assert.deepEqual([other.size,same,left.length,right.length,changed.length],[849,836,430,2,11])
  for(const key of ['車運行','運行時間','運行時'])assert.ok(normal.has(key)&&!other.has(key))
  const answers=pairs(tests)
  const rows=verifyWords(dict,tests)
  assert.deepEqual(compareWords(answers,normal),rows)
  const alt=compareWords(answers.map(([s,v],i)=>[s,i===13?'運行時間':v] as const),normal)
  const actual=observations(await Bun.file(import.meta.dir+'/engine-words.csv').text())
  assert.deepEqual(actual.map(({kept,count,wrong,time})=>({kept,count,wrong,time})),rows)
  assert.deepEqual(actual.map(r=>r.alternate),alt.map(r=>r.count))
  console.log({bundled:normal.size,fixture:other.size,same,original:rows.map(r=>r.count),alternate:alt.map(r=>r.count)})
}

if(import.meta.main){
  if(Bun.argv.length===3&&Bun.argv[2]==='--fetch')await audit()
  else console.log('Use --fetch to compare four pinned public files with saved observations.')
}
