// A second calculation, written from the published model and source
// before comparison with the first implementation. Adapted here to
// consume the same pinned data in memory. No shared graph, solver,
// summation, CSV parser or rounding helper.
type Row = Record<string, string>
type Mass = Map<string, number>
type Matrix = Map<string, Mass>
type Link = { src: string, dst: string, event: string, t: number }
type Weights = Record<string, number>

function valid(ok: unknown, msg: string): asserts ok {
  if (!ok) throw new Error(msg)
}
function sum(xs: Iterable<number>) {
  let s = 0, err = 0
  for (const x of xs) {
    const next = s + x
    err += Math.abs(s) >= Math.abs(x) ? s - next + x : x - next + s
    s = next
  }
  return s + err
}
function add(a: Mass, id: string, x: number) { a.set(id, (a.get(id) ?? 0) + x) }
function unit(a: Mass) {
  const s = sum(a.values())
  valid(s > 0 && Number.isFinite(s), 'No nonzero mass')
  for (const [k, x] of a) a.set(k, x / s)
  return a
}
function getOrAdd<K,V>(d: Map<K,V>, k: K, empty: () => V) {
  if (!d.has(k)) d.set(k, empty())
  return d.get(k)!
}
export function secondApproach(files:Record<'builders'|'tools'|'labels'|'events'|'packages'|'weights'|'displayed',string>){
  const data:Record<string,string>={
    'parameters.yaml':files.weights,
    'devtooling__onchain_metadata.csv.txt':files.builders,
    'devtooling__project_metadata.csv.txt':files.tools,
    'devtooling__dependency_graph.csv.txt':files.packages,
    'devtooling__developer_graph.csv.txt':files.events,
    'devtooling__utility_labels.csv.txt':files.labels
  }
  function read(name:string){return data[name]}
  function csv(name: string) {
    const text = (read('devtooling__' + name + '.csv.txt')).replaceAll('\r\n', '\n')
    const out: Row[] = []
    let keys: string[] = [], fields: string[] = [], cell = '', quoted = false
    for (let pos = 0; pos <= text.length; pos++) {
      const c = text[pos] ?? '\n'
      if (c === '"') {
        if (quoted && text[pos+1] === '"') { cell += c; pos++ }
        else quoted = !quoted
      } else if (!quoted && (c === ',' || c === '\n')) {
        fields.push(cell); cell = ''
        if (c === ',') continue
        if (!keys.length) keys = fields
        else if (fields.length > 1 || fields[0]) {
          valid(fields.length === keys.length, 'Bad CSV width')
          out.push(Object.fromEntries(keys.map((k, i) => [k, fields[i]])))
        }
        fields = []
      } else cell += c
    }
    valid(!quoted && keys.length === new Set(keys).size, 'Invalid CSV')
    return out
  }
  const chain = csv('onchain_metadata'), tools = csv('project_metadata')
  const deps = csv('dependency_graph'), devs = csv('developer_graph')
  const labels = csv('utility_labels')
  const {simulation: cfg, allocation: costs} = Bun.YAML.parse(read('parameters.yaml')) as any
  const chains = new Set(chain.map(x => x.project_id)), projects = new Set(tools.map(x => x.project_id))
  valid(chains.size === chain.length && projects.size === tools.length, 'Repeated project key')
  const label = new Map(labels.map(r => [r.project_name, r.recommendation]))
  const utility = new Map(tools.map(r => [r.project_id, cfg.utility_weights[label.get(r.project_name) ?? ''] ?? 1]))
  const latest = Math.max(...devs.map(r => Date.parse(r.bucket_month)))
  valid(Number.isFinite(latest), 'Unexpected date')
  const pkg = 'package_dependency', source = 'onchain_project_to_developer', use = 'developer_to_devtooling_project'
  const packages = deps.map(r => ({src:r.onchain_builder_project_id, dst:r.devtooling_project_id, event:r.dependency_source, t:latest}))

  function seed(rows: Row[], weights: Weights, extras: Record<string, Mass> = {}) {
    const a: Mass = new Map()
    for (const [k, factor] of Object.entries(weights)) {
      if (!factor || (!(k in rows[0]) && !(k in extras))) continue
      const values = rows.map(r => Math.log1p(k in extras ? extras[k].get(r.project_id) ?? 0 : Number(r[k])))
      const lo = Math.min(...values), hi = Math.max(...values)
      rows.forEach((r, i) => add(a, r.project_id, factor * (hi === lo ? 0.5 : (values[i] - lo) / (hi - lo))))
    }
    return unit(a)
  }
  const economic = seed(chain, cfg.onchain_project_pretrust_weights)
  function byTarget(rows: Link[]) {
    const n: Mass = new Map(), distinct = new Map<string, Set<string>>()
    for (const r of rows) {
      add(n, r.dst, 1)
      getOrAdd(distinct, r.dst, () => new Set<string>()).add(r.src)
    }
    return { n, count: (id: string) => distinct.get(id)?.size ?? 0 }
  }
  const dependencyStats = byTarget(packages)

  function weighted(groups: [string, Link[]][]) {
    const edges: Matrix = new Map(), nodes = new Set<string>()
    let nPositive = 0, overwritten = 0
    for (const [kind, rows] of groups) {
      const decay = Math.LN2 / cfg.link_type_time_decays[kind]
      for (const r of rows) {
        const years = Math.floor((latest-r.t) / 86400000) / 365
        const amount = cfg.event_type_weights[r.event.toLowerCase()]
        const w = Math.exp(-decay*years) * amount * (kind === source ? 1 : utility.get(r.dst) ?? 1)
        if (!(w > 0)) continue
        nPositive++
        nodes.add(r.src); nodes.add(r.dst)
        const out = getOrAdd(edges, r.src, () => new Map<string, number>())
        if (out.has(r.dst)) overwritten++
        out.set(r.dst, w)
      }
    }
    return {edges, nodes, stats:{nPositive, overwritten, pairs:nPositive-overwritten, nodes:nodes.size}}
  }
  const dependencyGraph = weighted([[pkg, packages]])
  function page(g: ReturnType<typeof weighted>, prior: Mass, alpha: number, fixedOrder: boolean) {
    const ids = [...g.nodes]
    if (fixedOrder) ids.sort()
    const N = ids.length, index = new Map(ids.map((id,i) => [id, i]))
    const p = Float64Array.from(ids, id => prior.get(id) ?? 0)
    const norm = sum(p)
    for (let i = 0; i < N; ++i) p[i] = norm ? p[i]/norm : 1/N
    const outgoing = ids.map(id => {
      const m = g.edges.get(id)
      if (!m) return []
      const total = sum(m.values())
      return [...m].map(([to, w]) => [index.get(to)!, w/total])
    })
    let x = new Float64Array(N).fill(1/N)
    for (let iter = 1; iter <= 100; ++iter) {
      const y = new Float64Array(N)
      let sink = 0, l1 = 0
      for (let i = 0; i < N; ++i) {
        if (!outgoing[i].length) sink += x[i]
        for (const [j, prob] of outgoing[i]) y[j] += x[i] * prob
      }
      for (let i = 0; i < N; ++i) {
        y[i] = alpha * (y[i] + sink*p[i]) + (1-alpha)*p[i]
        l1 += Math.abs(y[i]-x[i])
      }
      if (l1 < N * 1e-8) {
        valid(Math.abs(sum(y) - 1) < 1e-10, 'PageRank mass mismatch')
        const scores: Mass = new Map()
        ids.forEach((id, i) => { if (projects.has(id)) scores.set(id,y[i]) })
        return {scores:unit(scores), iter}
      }
      x = y
    }
    throw new Error('PageRank did not converge after 100 iterations')
  }
  function cents(v: number) {
    const c = v * 100, lo = Math.floor(c)
    return c - lo === 0.5 ? lo + lo%2 : Math.round(c)
  }
  function pay(scores: Mass) {
    const budget = costs.budget, cap = budget * costs.max_share_per_project, min = costs.min_amount_per_project
    function spread(m: Mass, funds: number) {
      let remain = sum(m.values())
      const paid: Mass = new Map()
      for (const [key, v] of [...m].sort((a,b) => b[1]-a[1])) {
        const amount = remain && v ? Math.min(cap, (v / remain) * funds) : 0
        valid(amount >= 0 && Number.isFinite(amount), 'Invalid share')
        paid.set(key, amount)
        funds -= amount; remain -= v
      }
      return paid
    }
    const initial = spread(new Map([...scores].map(([k,v]) => [k, v*budget])), budget)
    const below: Mass = new Map(), raw: Mass = new Map()
    for (const [id, value] of initial) {
      if (value === cap) raw.set(id, cap)
      else below.set(id, value < min ? 0 : value)
    }
    for (const [k,v] of spread(below, budget-cap*raw.size)) if (v > 0) raw.set(k, v)
    const money = new Map([...raw].map(([k,v]) => [k,cents(v)]))
    const total = sum(raw.values()), rounded = sum(money.values())/100
    valid(Math.abs(total-budget) < 1e-6, 'Budget mismatch')
    return {raw, money, stats:{funded:raw.size,capped:[...raw.values()].filter(v=>v===cap).length,total,rounded}}
  }
  function run(rows: Row[], fixedOrder = false) {
    const commits: Link[] = [], interactions: Link[] = []
    const last = new Map<string,string>()
    const history = new Map<number, Map<string,Set<string>>>()
    for (const r of rows) if (chains.has(r.project_id) && r.event_type === 'COMMIT_CODE') {
      const src = r.project_id, dst = r.developer_id, t = Date.parse(r.bucket_month)
      commits.push({src,dst,t,event:r.event_type})
      last.set(dst, src)
      const month = getOrAdd(history,t,()=>new Map<string,Set<string>>())
      getOrAdd(month,dst,()=>new Set<string>()).add(src)
    }
    let removed = 0
    for (const r of rows) if (projects.has(r.project_id)) {
      if (last.get(r.developer_id) === r.project_id) { removed++; continue }
      interactions.push({src:r.developer_id,dst:r.project_id,t:Date.parse(r.bucket_month),event:r.event_type})
    }
    const interactionStats = byTarget(interactions)
    const toolScores = seed(tools, cfg.devtooling_project_pretrust_weights, {
      num_package_connections:dependencyStats.n, num_developer_connections:interactionStats.n
    })
    const prior = new Map(economic)
    for (const [k,v] of toolScores) add(prior,k,v)
    for (const [,month] of [...history].sort((a,b)=>a[0]-b[0])) {
      for (const [dev,ids] of month) add(prior,dev,sum([...ids].map(k=>economic.get(k) ?? 0))/ids.size)
    }
    const graph = weighted([[source,commits],[use,interactions]])
    const a = page(dependencyGraph, prior, cfg.alpha_onchain, fixedOrder)
    const b = page(graph, prior, cfg.alpha_devtooling, fixedOrder)
    const scores: Mass = new Map()
    const e = cfg.eligibility_thresholds
    let eligible = 0
    for (const id of projects) {
      if (dependencyStats.count(id) < e.num_projects_with_package_links && interactionStats.count(id) < e.num_onchain_developers_with_links) continue
      eligible++
      const v = (a.scores.get(id) ?? 0)*cfg.link_type_weights[pkg] + (b.scores.get(id) ?? 0)*cfg.link_type_weights[use]
      if (v > 0) scores.set(id,v)
    }
    const allocation = pay(unit(scores))
    return { ...allocation, last, graph, stats:{commits:commits.length,interactions:interactions.length,removed,graph:graph.stats,
      iterations:[a.iter,b.iter],eligible,positive:scores.size,...allocation.stats} }
  }
  function compare(a: Mass, b: Mass, scale: number) {
    let up=0, down=0, gained=0, lost=0, maxIncrease=0, maxDecrease=0, added=0, dropped=0
    const union = new Set([...a.keys(), ...b.keys()])
    for (const k of union) {
      const delta = (b.get(k) ?? 0) - (a.get(k) ?? 0)
      if (!a.has(k)) added++
      if (!b.has(k)) dropped++
      if (delta>0) {up++; gained+=delta; maxIncrease=Math.max(maxIncrease,delta)}
      if (delta<0) {down++; lost-=delta; maxDecrease=Math.max(maxDecrease,-delta)}
    }
    return {n:union.size,same:union.size-up-down,changed:up+down,up,down,added,dropped,
      gained:gained/scale,lost:lost/scale,maxIncrease:maxIncrease/scale,maxDecrease:maxDecrease/scale}
  }
  function edgesChanged(g: Matrix, h: Matrix) {
    let weight=0, added=0, dropped=0
    for (const [i,row] of g) for (const [j,x] of row) {
      const y = h.get(i)?.get(j)
      if (y === undefined) dropped++
      else if (x !== y) weight++
    }
    for (const [i,row] of h) for (const j of row.keys()) if (!g.get(i)?.has(j)) added++
    return {weight,added,dropped}
  }
  const reversed = devs.slice().reverse()
  const normal = run(devs), opposite = run(reversed)
  const check = run(devs,true), checkOpposite = run(reversed,true)
  const cap = cents(costs.budget * costs.max_share_per_project)
  const result = {
    rows:[chain.length,tools.length,deps.length,devs.length,labels.length],
    missingEconomicColumns:Object.keys(cfg.onchain_project_pretrust_weights).filter(k=>!(k in chain[0])).length,
    packages:dependencyGraph.stats, original:normal.stats, reversed:opposite.stats,
    commitMappingChanges:[...normal.last].filter(([k,v])=>opposite.last.get(k)!==v).length,
    edgeChanges:edgesChanged(normal.graph.edges,opposite.graph.edges),
    bothCapped:[...normal.money].filter(([id,v])=>v===cap && opposite.money.get(id)===cap).length,
    centsDiff:compare(normal.money,opposite.money,100), rawDiff:compare(normal.raw,opposite.raw,1),
    changedAtFixedNodeOrder:[compare(normal.money,check.money,100).changed,compare(opposite.money,checkOpposite.money,100).changed]
  }
  // Compare against the display only after both runs and fixed-order controls.
  const official = JSON.parse(files.displayed)
  const published: Mass = new Map(), all: Mass = new Map(), allReversed: Mass = new Map()
  valid(Array.isArray(official), 'Invalid display')
  for (const {oso_project_id:id, op_reward:amount} of official) {
    valid(projects.has(id) && !published.has(id), 'Unknown or repeated project key')
    valid(typeof amount === 'number' && Number.isFinite(amount) && amount >= 0 && cents(amount)/100 === amount, 'Amount or precision unexpected')
    published.set(id, cents(amount))
    all.set(id,normal.money.get(id) ?? 0)
    allReversed.set(id,opposite.money.get(id) ?? 0)
  }
  valid(published.size === projects.size,'Missing project keys')
  const positive = new Map([...published].filter(([,v])=>v>0))
  const verification = {
    total:sum(published.values())/100, acrossAll:compare(published,all,100),
    fundedOnly:compare(positive,normal.money,100), reverseAcrossAll:compare(published,allReversed,100)
  }
  return {result,verification}
}
