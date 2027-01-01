import { expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Read only the fixed workbook 0.2 fixture. This is a static check of its
// formulas, not an Excel engine or a parser for user-supplied spreadsheets.
const base = join(import.meta.dir, '../../governance/developer-rewards')
const unzip = Bun.which('unzip')
function xml(file: string) {
  const result = Bun.spawnSync([unzip!, '-p', join(base,'伊甸園項目帳本.xlsx'), 'xl/'+file+'.xml'])
  if (result.exitCode !== 0) throw Error('Could not read the ledger fixture')
  return result.stdout.toString()
}
function unescapeText(s:string) {
  return s.replaceAll('&gt;', '>').replaceAll('&lt;', '<').replaceAll('&quot;', '"').replaceAll('&amp;', '&')
}
function sheet(n:1|2) {
  const words = [...xml('sharedStrings').matchAll(/<x:si>([\s\S]*?)<\/x:si>/g)].map(item=>
    unescapeText([...item[1].matchAll(/<x:t[^>]*>(.*?)<\/x:t>/g)].map(x=>x[1]).join(''))
  )
  const values = new Map<string,string>()
  const formulas = new Map<string,string>()
  const cells = xml('worksheets/sheet'+n).matchAll(/<x:c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/x:c>)/g)
  for (const [,attrs,body=''] of cells) {
    const id = attrs.match(/\br="([A-Z]+\d+)"/)?.[1]
    if (!id || values.has(id)) throw Error('Check cell references')
    const value = body.match(/<x:v>(.*?)<\/x:v>/)?.[1] ?? ''
    const f = body.match(/<x:f[^>]*>(.*?)<\/x:f>/)?.[1]
    if (f) formulas.set(id,unescapeText(f))
    values.set(id,attrs.includes('t="s"') ? words[+value] : unescapeText(value))
  }
  return {values,formulas}
}

test.skipIf(!unzip)('the original sample agrees with all 19 rows in the eleven-column reading copy',()=>{
  const {values,formulas} = sheet(1)
  expect(formulas).toEqual(sheet(2).formulas)
  const csv = readFileSync(join(base,'ledger/逐筆帳.csv'),'utf8').trimEnd().split(/\r?\n/)
  expect(csv[0]).toBe('分錄,應分編號,數量,單位,錢包,來自,去向,日期,類別,關聯分錄,用途')
  expect(csv.length).toBe(20)
  const columns = [...'CZGHIEFBDRK']
  csv.slice(1).forEach((line,i)=>{
    const row = columns.map(c=>(values.get(c+(17+i))??'').replace(/T00:00:00\.000Z$/,''))
    expect(row).toEqual(line.split(','))
  })
})

test.skipIf(!unzip)('the workbook links a payment by card and share, with a separate nonempty name check',()=>{
  const {values,formulas} = sheet(1)
  for (let i=17;i<=56;i++){
    const j=formulas.get('J'+i)!
    expect(j).toContain('F'+i+'=""')
    expect(j).toContain('COUNTIFS($C$17:$C$56,Z'+i+',$D$17:$D$56,"項目應分",$H$17:$H$56,H'+i+',$X$17:$X$56,X'+i+')<>1')
    expect(formulas.get('AA'+i)).toContain('G'+i+'-SUMIFS($G$17:$G$56,$Z$17:$Z$56,C'+i+',$D$17:$D$56,"回饋功勳者",$X$17:$X$56,X'+i+',$H$17:$H$56,H'+i+',$I$17:$I$56,"出帳")')
  }
  expect(['C27','C28','C29','C31'].map(c=>values.get(c))).toEqual(['A15','A16','L11','L12'])

  // Recalculate just the matching terms above for the two payment rows.
  // The other fields in these fictional rows are held fixed throughout.
  function compare(swap?:'F'|'X'|'G'){
    const copy = new Map(values)
    if (swap) {
      copy.set(swap+'29',values.get(swap+'31')!)
      copy.set(swap+'31',values.get(swap+'29')!)
    }
    const get=(c:string,i:number)=>copy.get(c+i)!
    const promises=[27,28],payments=[29,31]
    const link=(i:number,j:number)=>get('Z',j)===get('C',i) && get('D',i)==='項目應分'
      && get('H',j)===get('H',i) && get('X',j)===get('X',i)
    const match=payments.every(j=>get('F',j) && promises.filter(i=>link(i,j)).length===1)
    const byName=(i:number,j:number)=>get('F',i)===get('F',j)
    const conflicts=payments.filter(j=>promises.some(i=>link(i,j)&&!byName(i,j)))
    const delta=(accept:typeof link)=>promises.map(i=>
      +get('G',i)-payments.filter(j=>accept(i,j)).reduce((n,j)=>n+Number(get('G',j)),0))
    return {match,conflicts,byCard:match?delta(link):null,byName:delta(byName)}
  }
  expect(compare()).toEqual({match:true,conflicts:[],byCard:[0,30],byName:[0,30]})
  expect(compare('F')).toEqual({match:true,conflicts:[29,31],byCard:[0,30],byName:[-40,70]})
  expect(compare('X')).toEqual({match:false,conflicts:[],byCard:null,byName:[0,30]})
  expect(compare('G')).toEqual({match:true,conflicts:[],byCard:[-40,70],byName:[-40,70]})
  // A disagreement cannot identify the true recipient or authorize a payment.
})

test.skipIf(!unzip)('renaming both promises and payments together can hide a changed payee label',()=>{
  const {values} = sheet(1)
  const read = (v:Map<string,string>)=>{
    const entries = [27,28].map(p=>{
      const get=(c:string,i:number)=>v.get(c+i)!
      const paid = [29,31].filter(j=>get('Z',j)===get('C',p) && get('H',j)===get('H',p)
        && get('X',j)===get('X',p) && get('F',j)===get('F',p))
      const gap = Number(get('G',p))-paid.reduce((n,j)=>n+Number(get('G',j)),0)
      return {name:get('F',p),card:get('X',p),gap,rows:paid.length}
    })
    return {gaps:entries.map(e=>e.gap),counts:entries.map(e=>e.rows),open:entries.find(e=>e.gap>0)!}
  }
  const copy = new Map(values)
  for (const [a,b] of [['F27','F28'],['F29','F31']]) {
    copy.set(a,values.get(b)!)
    copy.set(b,values.get(a)!)
  }
  const before=read(values),after=read(copy)
  expect(before.counts).toEqual([1,1])
  expect(after.counts).toEqual(before.counts)
  expect(before.gaps).toEqual([0,30])
  expect(after.gaps).toEqual(before.gaps)
  expect(after.open.card).toBe(before.open.card)
  expect(before.open.name).toBe('改善地圖者')
  expect(after.open.name).toBe('找出問題者')
  // A separate copy fixed before the change can detect changed fields.
  // No field here authenticates an editor or proves actual receipt.
  const originalFile=readFileSync(join(base,'ledger/逐筆帳.csv'),'utf8').trimEnd().split(/\r?\n/).slice(1)
  expect(originalFile.flatMap((line,i)=>line.split(',')[6]!==copy.get('F'+(17+i))?[line.split(',')[0]]:[]))
    .toEqual(['A15','A16','L11','L12'])
})
