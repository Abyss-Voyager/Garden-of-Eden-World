import {test,expect} from 'bun:test'
import {coins,contrasts} from './replay/languages/contrasts'

function example(...counts:number[]){
  return counts.map((U,i)=>({variant:('ABCD' as const)[i] as 'A'|'B'|'C'|'D',
    U,N:8-U,Y:0,C:0,missing:0,invalid:0}))
}

test('the original prediction can pass with small moves or large exchanges',()=>{
  expect(contrasts(example(0,1,0,1))).toEqual({moved:[1,1],exchanged:[0,0],difference:0,predicted:true,originalN:8})
  expect(contrasts(example(0,8,6,8))).toEqual({moved:[8,2],exchanged:[6,0],difference:-6,predicted:true,originalN:8})
  expect(contrasts(example(0,8,8,8))).toEqual({moved:[8,0],exchanged:[8,0],difference:-8,predicted:false,originalN:8})
  expect(contrasts(example(6,4,0,1))?.predicted).toBe(false)
})

test('all possible valid U counts agree with both ways of comparing the contrasts',()=>{
  for(let a=0;a<=8;a++)for(let b=0;b<=8;b++)for(let c=0;c<=8;c++)for(let d=0;d<=8;d++){
    const r=contrasts(example(a,b,c,d))!
    expect(r.difference).toBe((d-b)-(c-a))
    expect(r.predicted).toBe(Math.min(b-a,d-c)>0)
  }
})

test('a missing or invalid target stops the comparison',()=>{
  for(const f of ['missing','invalid'] as const)for(let i=0;i<4;i++){
    const rows=example(1,3,0,4)
    rows[i][f]++
    rows[i].N--
    expect(contrasts(rows)).toBeNull()
  }
  expect(()=>contrasts(example(1,2,3))).toThrow()
  expect(()=>contrasts(example(1,2,3,9))).toThrow()
  expect(()=>contrasts(example(1,2,3,4).reverse())).toThrow()
})

test('a directional prediction can come true even for four independent sets of coin flips',()=>{
  const r=coins()
  expect(r).toEqual({wins:26333,ties:12870,total:65536})
  expect(2*r.wins+r.ties).toBe(r.total)
  expect(Math.round(1000*(r.wins/r.total)**2)).toBe(161)
})
