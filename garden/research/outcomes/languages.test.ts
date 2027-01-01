import {expect,test} from 'bun:test'
import {readFileSync} from 'node:fs'

function table(name:string,header:string) {
  const file = new URL('./replay/languages/'+name+'.tsv',import.meta.url)
  const [top,...lines]=readFileSync(file,'utf8').trimEnd().split(/\r?\n/)
  expect(top).toBe(header)
  return lines.map(row=>{
    const data=row.split('\t')
    expect(data).toHaveLength(header.split('\t').length)
    expect(data.every(Boolean)).toBe(true)
    return data
  })
}

test('score every initial answer by edition and item, regardless of position',()=>{
  const questions=table('questions','language\titem\tquestion')
  const key=table('key','item\texpected\treason')
  const answers=table('first-responses','language\tposition\tcode\titem\tfirst_response')
  const editions=[...new Set(questions.map(row=>row[0]))]
  expect(editions).toHaveLength(15)
  expect(questions).toHaveLength(120)
  expect(answers).toHaveLength(120)
  const numbers=Array.from({length:8},(_,i)=>String(i+1))
  expect(key.map(r=>r[0])).toEqual(numbers)
  expect(key.map(r=>r[1]).join('')).toBe('UYCNUUYN')
  const codes=['B4','G2','W8','D5','Z1','K7','P9','S3']
  const rotate=[3,1,7,5,2,6,0,4]
  const failures:string[][]=[]
  const matched=Array(8).fill(0)
  for(const [i,id] of editions.entries()){
    const q=questions.filter(r=>r[0]===id)
    const a=answers.filter(r=>r[0]===id)
    expect(q.map(r=>r[1])).toEqual(numbers)
    expect(a.map(r=>r[1])).toEqual(numbers)
    expect(a.map(r=>r[3]).sort()).toEqual(numbers)
    for(const [n,[,,code,item,value]] of a.entries()){
      expect(code).toBe(codes[(n*3+2*i)%8])
      expect(item).toBe(q[(rotate[n]+i)%8][1])
      expect(['U','C','N','Y','invalid','missing']).toContain(value)
      const idx=Number(item)-1
      if(value===key[idx][1])matched[idx]++
      else failures.push([id,item,value])
    }
  }
  expect(failures).toEqual([['zh-Hant','5','N'],['de','4','Y'],['th','5','N']])
  expect(matched).toEqual([15,15,15,14,13,15,15,15])
  expect(matched.reduce((a,b)=>a+b,0)).toBe(117)
})

function checkQuiz(lang:string,relativePath:string){
  const words=table('questions','language\titem\tquestion').filter(q=>q[0]===lang)
  const key=table('key','item\texpected\treason')
  const body=readFileSync(new URL(relativePath,import.meta.url),'utf8')
  const [intro,...sections]=body.trim().split('<details>')
  expect(sections).toHaveLength(8)
  const prompts=Array.from(body.matchAll(/^\*\*([1-8])\*\*　(.+)$/gm),m=>[lang,m[1],m[2]])
  expect(prompts).toEqual(words)
  expect(intro).not.toContain('**`')
  expect([...intro.matchAll(/`([YNUC])`/g)].map(m=>m[1])).toEqual(['Y','N','U','C'])
  for(const [i,section] of sections.entries()){
    const [inside,after]=section.split('</details>')
    expect(inside).toContain('</summary>')
    expect(inside.slice(inside.indexOf('</summary>'))).toContain('**`'+key[i][1]+'`**')
    expect(after).not.toContain('**`')
    expect(after).not.toContain('</details>')
  }
}
test('the reader opens the same eight questions and the saved key one at a time',()=>{
  checkQuiz('en','./replay/languages/try.md')
  checkQuiz('zh-Hant','./replay/languages/先玩八題.md')
})

test('other editions keep all eight saved questions and show the same key after each prompt',()=>{
  const questions=table('questions','language\titem\tquestion')
  const remaining=[...new Set(questions.map(q=>q[0]))].filter(id=>!['en','zh-Hant'].includes(id))
  expect(remaining).toHaveLength(13)
  for(const id of remaining){
    expect(id).toMatch(/^(?:[a-z]{2}|zh-Hans)$/)
    checkQuiz(id,'../../translations/'+id+'/quiz.md')
  }
})
