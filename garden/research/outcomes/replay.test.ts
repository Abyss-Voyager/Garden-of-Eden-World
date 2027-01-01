import {expect,test} from 'bun:test'
import {readFileSync} from 'node:fs'

// Re-score captured, fictional, first-pass labels. No model calls.
function rows(file:string,heading:string[]) {
  const [first,...lines] = readFileSync(new URL('./replay/'+file+'.tsv',import.meta.url),'utf8')
    .trimEnd().split(/\r?\n/)
  if (first !== heading.join('\t')) throw Error('Unexpected table')
  return lines.map(l=>{
    const cells = l.split('\t')
    if (cells.length !== heading.length) throw Error('Incomplete line')
    return Object.fromEntries(heading.map((h,i)=>[h,cells[i]])) as Record<string,string>
  })
}

const forms = ['A','B','C','D']
const prompts = rows('questions',['form','item','language','reported_by','question'])
const answer = rows('first-responses',['form','item','first_response'])
const key = rows('key',['case','tree','expected',...forms])

test('each version has exactly one answer per item and the predicted labels are preserved',()=>{
  expect(prompts.length).toBe(80)
  expect(answer.length).toBe(80)
  expect(key.length).toBe(20)
  expect(new Set(key.map(k=>k.case)).size).toBe(20)
  expect(new Set(key.map(k=>k.tree)).size).toBe(6)
  for (const f of forms) {
    const group = prompts.filter(p=>p.form===f)
    expect(group.length).toBe(20)
    expect(new Set(group.map(p=>p.item)).size).toBe(20)
    expect(new Set(key.map(k=>k[f])).size).toBe(20)
    for (const k of key) {
      const actual = answer.filter(a=>a.form===f && a.item===k[f])
      expect(group.filter(p=>p.item===k[f]).length).toBe(1)
      expect(actual.length).toBe(1)
      expect(k.expected).toMatch(/^[YNUC]$/)
      expect(actual[0].first_response).toBe(k.expected)
    }
  }
})

test('compare language, swapped roles and omitted roles without mixing up the questions',()=>{
  const speaker = (name:string)=> {
    if (['Newcomer','新手'].includes(name)) return 1
    if (['Project lead','項目負責人'].includes(name)) return 2
    if (name==='') return 0
    throw Error('Unknown role')
  }
  for (const k of key) {
    const [a,b,c,d] = forms.map(f=>prompts.find(p=>p.form===f && p.item===k[f])!)
    expect(new Set([a.language,b.language])).toEqual(new Set(['zh-Hant','en']))
    expect(speaker(a.reported_by)).toBe(speaker(b.reported_by))
    expect(speaker(a.reported_by)+speaker(c.reported_by)).toBe(3)
    expect(speaker(d.reported_by)).toBe(0)
    for (const x of [c,d]) {
      expect(x.language).toBe(a.language)
      expect(x.question).toBe(a.question)
    }
  }
  // The printed question is deliberately repeated. It is not three
  // independent observations of what an untried combination could yield.
  for (const [text,n] of [['12 fruits. No other',7],['收成 12 顆。沒試過',5]] as const) {
    const same = prompts.filter(r=>r.question.includes(text))
    expect(same.length).toBe(n)
    expect(new Set(same.map(r=>r.question)).size).toBe(1)
  }
})
