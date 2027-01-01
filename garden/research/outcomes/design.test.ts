import {expect,test} from 'bun:test'
import {readFileSync} from 'node:fs'
import {forms,editions,decode,original,packet} from './replay/languages/design'

const root=new URL('./replay/languages/',import.meta.url)
const lines=(name:string)=>readFileSync(new URL(name,root),'utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t'))
const prior=lines('first-responses.tsv')
const words=lines('questions.tsv')
const trial=forms()

test('original prompts keep all eight initial codes and positions in each selected edition',()=>{
  expect(trial).toHaveLength(216)
  expect(new Set(trial.map(x=>x.sheet)).size).toBe(216)
  for(const id of editions){
    const expected=prior.filter(([name])=>name===id).map(r=>({item:+r[3],code:r[2]}))
    expect(original(id)).toEqual(expected)
    const old=trial.filter(x=>x.language===id&&x.arm==='original')
    expect(old).toHaveLength(id==='en'?0:8)
    for(const f of old)expect(f.items).toEqual(expected)
  }
})

test('one factor varies in each arm with separate duplicated baselines',()=>{
  for(const id of editions)for(const block of [1,2,3]){
    const subset=trial.filter(x=>x.language===id&&x.arm!=='original'&&x.block===block)
    expect(subset).toHaveLength(16)
    const q=words.filter(row=>row[0]===id).map(r=>r[2])
    const prompts=subset.map(r=>packet(r,q))
    expect(prompts[0]).toBe(prompts[1])
    expect(new Set(prompts).size).toBe(15)
    for(const item of [1,2,3,4,5,6,7,8]){
      for(const arm of ['order','codes']){
        const rows=subset.filter(r=>r.arm===arm)
        const positions=rows.map(r=>r.items.findIndex(x=>x.item===item))
        const codes=rows.map((r,i)=>r.items[positions[i]].code)
        expect(new Set(positions).size).toBe(arm==='order'?8:1)
        expect(new Set(codes).size).toBe(arm==='codes'?8:1)
      }
    }
  }
})

test('missing, unreadable and valid disagreements stay distinct',()=>{
  const first=trial[0],code=first.items[0].code
  const full=(v:unknown)=>JSON.stringify(Object.fromEntries(first.items.map(x=>[x.code,v])))
  expect(decode(first,'')).toEqual(Array(8).fill('missing'))
  expect(decode(first,'{}')).toEqual(Array(8).fill('missing'))
  expect(decode(first,JSON.stringify({[code]:'C'}))).toEqual(['C',...Array(7).fill('missing')])
  expect(decode(first,full('U'))).toEqual(Array(8).fill('U'))
  for(const s of ['{','null','[]','{"ZZ":"Y"}',full(0),full('Yes'),'{"B4":"Y","B4":"N"}']){
    expect(decode(first,s)).toEqual(Array(8).fill('invalid'))
  }
  expect(()=>packet(first,[])).toThrow()
})
