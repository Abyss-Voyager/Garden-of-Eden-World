import {expect, test} from 'bun:test'
import {readFileSync} from 'node:fs'

// These are alternative rules for growing imaginary fruit. They do not price
// a contribution or authorize a payment. Each action has a different actor.
type Act = 'plant' | 'pipe' | 'carry'
type Orchard = (members: ReadonlySet<Act>) => number
const actions: Act[] = ['plant', 'pipe', 'carry']

function orders(remaining: Act[]): Act[][] {
  if (!remaining.length) return [[]]
  return remaining.flatMap(a =>
    orders(remaining.filter(b => b !== a)).map(rest => [a, ...rest]))
}

function split(harvest: Orchard) {
  const permutations = orders(actions)
  const sum = {plant:0, pipe:0, carry:0}
  for (const order of permutations) {
    const team = new Set<Act>()
    for (const action of order) {
      const before = harvest(team)
      team.add(action)
      sum[action] += harvest(team) - before
    }
  }
  return actions.map(a => sum[a] / permutations.length)
}

const water: Record<string, Orchard> = {
  pipeOnly: s => s.has('plant') && s.has('pipe') ? 12 : 0,
  either: s => s.has('plant') && (s.has('pipe') || s.has('carry')) ? 12 : 0,
  both: s => s.size === 3 ? 12 : 0,
  halfBackup: s => !s.has('plant') ? 0 : s.has('pipe') ? 12 : s.has('carry') ? 6 : 0,
  rainPlot: s => s.has('plant') ? 4 : 0,
  pipePlot: s => s.has('plant') && s.has('pipe') ? 8 : 0,
}

test('different feasible combinations can support the same harvest', () => {
  expect(new Set(orders(actions).map(row => row.join(','))).size).toBe(6)
  expect(split(water.pipeOnly)).toEqual([6,6,0])
  expect(split(water.either)).toEqual([8,2,2])
  expect(split(water.both)).toEqual([4,4,4])
  expect(split(water.halfBackup)).toEqual([7,4,1])
  expect(split(water.rainPlot)).toEqual([4,0,0])
  expect(split(water.pipePlot)).toEqual([4,4,0])
  expect(split(s => water.rainPlot(s) + water.pipePlot(s))).toEqual([8,4,0])
})

test('the same activity is not necessarily indispensable', () => {
  const team = new Set(actions)
  const withoutPipe = new Set<Act>(['plant','carry'])
  for (const trial of [water.either, water.both, water.halfBackup]) {
    expect(trial(team)).toBe(12)
  }
  expect(water.either(withoutPipe)).toBe(12)
  expect(water.halfBackup(withoutPipe)).toBe(6)
  expect(water.both(withoutPipe)).toBe(0)
})

type Place = 'personal' | 'commons' | 'cardPending' | 'originPending'

// The planting share is known and eligible. Attribution of the piped plot
// might be missing even when its eight fruits are counted.
function destinations(pipeCard: 'present' | 'absent' | 'unknown', origin: 'known' | 'unclear') {
  const result: Record<Place,number> = {personal:0, commons:0, cardPending:0, originPending:0}
  result.personal += split(water.rainPlot)[0]
  if (origin === 'unclear') {
    result.originPending += water.pipePlot(new Set(actions))
  } else {
    const [plant, pipe] = split(water.pipePlot)
    result.personal += plant
    const target: Place = pipeCard === 'present' ? 'personal' : pipeCard === 'absent' ? 'commons' : 'cardPending'
    result[target] += pipe
  }
  return result
}

test('allocation and evidence of delivery answer different questions', () => {
  const known = destinations('absent','known')
  expect(known).toEqual({personal:8, commons:4, cardPending:0, originPending:0})
  expect(destinations('present','known')).toEqual({personal:12, commons:0, cardPending:0, originPending:0})
  expect(destinations('unknown','known')).toEqual({personal:8, commons:0, cardPending:4, originPending:0})
  for (const card of ['present','absent','unknown'] as const) {
    expect(destinations(card,'unclear')).toEqual({personal:4, commons:0, cardPending:0, originPending:8})
  }
  const paid = {toPeople:8, toCommons:0, onTheWay:4}
  expect(paid.toPeople + paid.toCommons + paid.onTheWay).toBe(12)
  expect(known.commons - paid.toCommons).toBe(4)
  expect(known.originPending + known.cardPending).toBe(0)
})

test('one overall count cannot establish three conditions for the same plots', () => {
  const plots = Array.from({length:100},(_,i) => i)
  const failures = (start: number) => new Set(plots.slice(start, start+5))
  const eligible = (...missing: Set<number>[]) =>
    plots.filter(i => missing.every(set => !set.has(i))).length
  expect(eligible(failures(0), failures(0), failures(0))).toBe(95)
  expect(eligible(failures(0), failures(5), failures(10))).toBe(85)
})


test('reconcile the calculated shares against deliveries, including a wrong recipient', () => {
  // These scenarios share one confirmed cardless pipe contributor. Only the
  // planter may receive a personal share here. Each scenario starts afresh.
  const planned = destinations('absent','known')
  const [header, ...data] = readFileSync(new URL('./fruit-receipts.csv',import.meta.url),'utf8')
    .trimEnd().split(/\r?\n/)
  expect(header).toBe('scenario,delivery,recipient,amount,observed')
  const scenarios = ['InTransit', 'AsAgreed', 'Misrouted']
  const rows = data.map(line => line.split(','))
  expect([...new Set(rows.map(r => r[0]))]).toEqual(scenarios)
  const balances = scenarios.map(scenario => {
    const deliveries = rows.filter(r => r[0] === scenario)
    expect(deliveries.length).toBe(2)
    expect(new Set(deliveries.map(r => r[1])).size).toBe(2)
    let personal = 0, commons = 0, pending = 0
    for (const row of deliveries) {
      const [,id,recipient,amount,observed] = row
      expect(row.length).toBe(5)
      expect(id).toMatch(/^(One|Two)$/)
      expect(recipient).toMatch(/^(Plant|Commons)$/)
      expect(amount).toMatch(/^[1-9]\d*$/)
      expect(observed).toMatch(/^(received|unresolved)$/)
      if (observed === 'unresolved') {
        expect(recipient).toBe('Commons')
        pending += Number(amount)
      } else if (recipient === 'Plant') personal += Number(amount)
      else commons += Number(amount)
    }
    expect(personal + commons + pending).toBe(planned.personal + planned.commons)
    return [planned.personal - personal, planned.commons - commons, pending]
  })
  // Pending describes part of the amount still unconfirmed. Do not add it again.
  expect(balances).toEqual([[0,4,4], [0,0,0], [-4,4,0]])
})

// A logical counterexample only. A and B are two fictional lists for the
// same person on the same day. There is no live lookup or eligibility rule.
test('one empty list leaves both card states possible for the same four fruits',()=>{
  type World = {a:boolean,b:boolean}
  const possible:World[]=[false,true].flatMap(a=>[false,true].map(b=>({a,b})))
  const compatible=(a:boolean|null,b:boolean|null)=>
    possible.filter(w=>(a===null||w.a===a)&&(b===null||w.b===b))
  const histories=compatible(false,null)
  expect(histories).toHaveLength(2)
  // Even under the extra assumption that these two lists are exhaustive,
  // the two completions would lead to different allocations.
  expect(histories.map(w=>destinations(w.a||w.b?'present':'absent','known'))).toEqual([
    {personal:8,commons:4,cardPending:0,originPending:0},
    {personal:12,commons:0,cardPending:0,originPending:0}
  ])
  expect(destinations('unknown','known')).toEqual({personal:8,commons:0,cardPending:4,originPending:0})
  expect(compatible(false,false)).toEqual([{a:false,b:false}])
  // Drop the assumption that two lists cover every source. The state of
  // the third list once again permits either answer, even after two misses.
  const third=[false,true].map(c=>possible.some(w=>!w.a&&!w.b&&(w.a||w.b||c)))
  expect(third).toEqual([false,true])
  // Two opposed claims for the same list and time fit no world.
  expect(compatible(false,null).filter(w=>w.a)).toHaveLength(0)
})

test('a constant answer can pass three card cases without distinguishing a card from a gap',()=>{
  // All four cases start with no match in list A. Coverage is a separate
  // premise. "Complete" includes the date, freshness and correct lookup.
  const read=(b:'valid'|'missing'|'silent',complete:boolean)=>{
    const status=b==='valid'?'present':b==='missing'&&complete?'absent':'unknown'
    const d=destinations(status,'known')
    return [d.personal-8,d.cardPending,d.commons]
  }
  const four=[read('valid',false),read('missing',false),read('silent',false),read('missing',true)]
  expect(four).toEqual([[4,0,0],[0,4,0],[0,4,0],[0,0,4]])
  expect(read('silent',true)).toEqual([0,4,0])
  expect(read('valid',true)).toEqual([4,0,0])
  for(const v of four)expect(v.reduce((a,b)=>a+b,0)).toBe(4)
  const no=()=>false
  const hits=four.map(([,,shared])=>(shared===4)===no())
  expect(hits).toEqual([true,true,true,false])
  // Always putting the fruit on hold fails even in the first three.
  expect(four.map(([,held])=>held===4)).toEqual([false,true,true,false])
})
