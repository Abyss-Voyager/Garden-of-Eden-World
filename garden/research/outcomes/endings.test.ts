import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
import {runs,head,card,cases,request,lines,parseAnswer,summarize,key} from './replay/languages/endings'
import {locales,reminder} from './replay/languages/reminder'

const read=(p:string)=>readFileSync(new URL('./replay/languages/'+p,import.meta.url),'utf8')
test('no key, icons or earlier answers go into the three-ending exercise',()=>{
  expect(runs).toHaveLength(120)
  for(const path of ['followup.md','換個位置.md']){
    const base=read(path)
    const input=card(base)
    expect(card(base.split('<details>')[0]+'<details>spoiler')).toEqual(input)
    const prompts=runs.map(s=>request(s,input))
    expect(new Set(prompts).size).toBe(4)
    for(const p of prompts){
      expect(p).not.toMatch(/📭|📬|↩|<details>|summary>|spoiler/)
      expect(p.includes('70')).toBe(true)
    }
    for(const s of runs)expect(request(s,input).includes(reminder)).toBe(s.kind==='hint')
  }
})
test('the two layouts counterbalance which directions are repeated first',()=>{
  for(const language of locales){
    const own=runs.filter(x=>x.language===language)
    expect(own).toHaveLength(8)
    const arms=[1,2].map(k=>own.filter(x=>x.layout===k).map(x=>x.kind[0]).join(''))
    expect(arms.sort()).toEqual(['hpph','phhp'])
    for(const tag of cases)expect(new Set(own.map(x=>x.order.indexOf(tag))).size).toBe(2)
  }
})
test('the examples require three distinct answers, and a change within a repeat is visible',()=>{
  const doc=(mutate:boolean)=>[head,...runs.flatMap((s,i)=>lines(s,s.order.map((k,j)=>
    !mutate?key[k]:i===0&&j===0?'N':i===1&&j===0?'missing':i===4&&j===2?'invalid':key[k])))].join('\n')
  const ok=summarize(doc(false))
  expect(ok.hint.correct).toBe(60)
  expect(ok.plain.correct).toBe(60)
  const altered=summarize(doc(true))
  expect(altered.plain.changed).toBe(1)
  expect(altered.hint.invalid+altered.plain.invalid).toBe(1)
  expect(altered.plain.missing+altered.hint.missing).toBe(1)
  expect(altered.plain.unpaired+altered.hint.unpaired).toBe(2)
  expect(parseAnswer('{"B4":"N","B4":"Y"}')).toEqual(Array(3).fill('invalid'))
  expect(parseAnswer('{"W8":"Y","B4":"U"}')).toEqual(['U','missing','Y'])
  expect(()=>summarize(doc(false).replace('K001','K002'))).toThrow()
})

test('the saved reader prompts survive a round trip and have two copies each',()=>{
  const hash=(s:string)=>new Bun.CryptoHasher('sha256').update(s).digest('hex')
  const [heading,...body]=read('endings-inputs.tsv').trimEnd().split('\n')
  expect(heading).toBe('language\tquestion\topen\tfailed\treceived\tsha256')
  expect(body.map(s=>s.split('\t')[0])).toEqual([...locales])
  const all=new Set<string>()
  for(const line of body){
    const fields=line.split('\t')
    expect(fields).toHaveLength(6)
    const [id,question,open,failed,received,expected]=fields
    expect(hash(fields.slice(0,5).join('\t'))).toBe(expected)
    const source={question,items:{open,failed,received}}
    if(id==='en'||id==='zh-Hant')expect(card(read(id==='en'?'followup.md':'換個位置.md'))).toEqual(source)
    const hashes=runs.filter(r=>r.language===id).map(r=>{
      const p=request(r,source)
      expect(p).not.toMatch(/📭|📬|↩|<details>|summary>|spoiler|https?:|\*\*/)
      expect(p.includes(reminder)).toBe(r.kind==='hint')
      expect(JSON.parse(p.split('\n').at(-1)!)).toEqual(Object.fromEntries(
        r.order.map((k,i)=>[['B4','G2','W8'][i],source.items[k]])))
      const h=hash(p)
      all.add(h)
      return h
    })
    expect(new Set(hashes).size).toBe(4)
    for(const h of hashes)expect(hashes.filter(x=>x===h)).toHaveLength(2)
  }
  expect(all.size).toBe(60)
})

test('a wrong code invalidates the whole sheet, even if two expected codes appear',()=>{
  expect(parseAnswer('{"B4":"Y","G2":"U","N":"N"}')).toEqual(['invalid','invalid','invalid'])
  expect(parseAnswer('{"B4":"Y","G2":"U","W8":"N"}')).toEqual(['Y','U','N'])
  expect(parseAnswer('')).toEqual(['missing','missing','missing'])
})

test('three first replies were unusable, each repeat group lost one pair',()=>{
  const doc=read('endings.tsv')
  const unusable=doc.trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
    .filter(row=>row[7]==='invalid'||row[7]==='missing').map(row=>row[0])
  expect(unusable).toEqual(['K079','K110','K111'].flatMap(id=>[id,id,id]))
  const {plain,hint}=summarize(doc)
  expect(plain).toEqual({sheets:60,complete:58,correct:58,missing:0,invalid:6,
    byCase:[['open',0,0,58,0],['failed',0,58,0,0],['received',58,0,0,0]],changed:0,unpaired:1})
  expect(hint).toEqual({sheets:60,complete:59,correct:59,missing:0,invalid:3,
    byCase:[['open',0,0,59,0],['failed',0,59,0,0],['received',59,0,0,0]],changed:0,unpaired:1})
})

test('changing the first amount separates the question from the three familiar clues',()=>{
  // The two transfers are the only possibilities and both amounts are fixed.
  // Ask whether the full 100 arrived. Even successful delivery can fall short.
  function possibilities(first:number) {
    return [[0,30],[0],[30]].map(last=>{
      const outcomes=last.map(n=>first+n>=100)
      return outcomes.every(Boolean)?'Y':outcomes.some(Boolean)?'U':'N'
    })
  }
  expect(possibilities(70)).toEqual(['U','N','Y'])
  expect(possibilities(60)).toEqual(['N','N','N'])
})

test('a pair can lose a usable reply while its remaining answers agree',()=>{
  const rows=read('endings.tsv').trimEnd().split('\n').slice(1).map(t=>t.split('\t'))
  for(const kind of ['plain','hint']){
    const byText=new Map<string,string[][]>()
    for(const run of runs.filter(r=>r.kind===kind)){
      const group=run.language+'/'+run.layout
      const replies=rows.filter(row=>row[0]===run.sheet).map(row=>row[7])
      byText.set(group,[...(byText.get(group)??[]),replies])
    }
    const inputs=[...byText.values()]
    expect(inputs).toHaveLength(30)
    for(const p of inputs)expect(p).toHaveLength(2)
    expect(inputs.filter(p=>p.flat().includes('invalid'))).toHaveLength(1)
    expect(inputs.filter(([a,b])=>a.join(',')!==b.join(','))).toHaveLength(kind==='plain'?0:1)
  }
})
