/**
 * A fictional orchard, for testing the wording of a claim.
 * Replace these assumptions when looking at a real project.
 * No conclusion about people is encoded here.
 */
export const switches = ['pump', 'power', 'tank', 'valve', 'gauge', 'witness'] as const
export type Switch = typeof switches[number]
export type Conditions = Record<Switch, boolean>
export type Reading = 'wet' | 'dry' | 'unknown' | 'conflict'
export type Observation = {
  // Each report concerns the same outlet and comes from within the test window.
  flow: 'seen' | 'absent'
  coverage: 'partial' | 'full'
}
export const example: Conditions = {
  pump: true, power: true, tank: false, valve: true, gauge: true, witness: false
}

function check(c: Conditions) {
  for (const k of switches) {
    if (!Object.hasOwn(c, k) || typeof c[k] !== 'boolean') throw new Error('Incomplete fictional setup')
  }
}

// The model contains a hidden state. Real observers see only evidence.
// "wet" means water reached the marked outlet within the agreed window.
export function inModel(c: Conditions): 'wet' | 'dry' {
  check(c)
  return c.valve && (c.tank || (c.pump && c.power)) ? 'wet' : 'dry'
}

// Reconcile conclusions for the same question and the same entire window.
export function reconcile(readings: readonly Reading[]): Reading {
  const evidence = new Set<Reading>()
  for (const r of readings) {
    if (!['wet', 'dry', 'unknown', 'conflict'].includes(r)) throw new Error('Invalid reading')
    if (r !== 'unknown') evidence.add(r)
  }
  if (evidence.has('conflict') || evidence.size > 1) return 'conflict'
  return evidence.has('wet') ? 'wet' : evidence.has('dry') ? 'dry' : 'unknown'
}

// Has water reached the outlet at least once during the given window?
// Each trusted report covers part or all of it. Partial reports have no
// timestamps here, so even many of them cannot establish full coverage.
export function byDawn(reports: readonly Observation[]): Reading {
  return reconcile(reports.map(({flow, coverage}) => {
    if (!['seen', 'absent'].includes(flow) || !['full', 'partial'].includes(coverage)) {
      throw new Error('Invalid observation')
    }
    if (flow === 'seen') return 'wet'
    return coverage === 'full' ? 'dry' : 'unknown'
  }))
}

// Each active channel covers the full window accurately in this example.
export function observed(c: Conditions): Reading {
  const state = inModel(c)
  const reports: Observation[] = []
  for (const active of [c.gauge, c.witness]) {
    if (active) reports.push({flow:state === 'wet' ? 'seen' : 'absent', coverage:'full'})
  }
  return byDawn(reports)
}

// Hold the other switches fixed. Observing the outlet and supplying it are different roles.
export function compare(c: Conditions, key: Switch) {
  check(c)
  if (!switches.includes(key)) throw new Error('Unknown switch')
  const off = observed({...c, [key]: false})
  const on = observed({...c, [key]: true})
  const role = key === 'gauge' || key === 'witness' ? 'observation' : 'supply'
  const contrast = off === 'unknown' || on === 'unknown'
    ? 'unresolved' : off === on ? 'same reading' : 'different readings'
  return {key, role, off, on, contrast}
}

// Recursively change one condition and retain each branch. This is a closed
// thought experiment. Its rows are predictions, never field observations.
export function* settings(prefix: Partial<Conditions> = {}): Generator<Conditions> {
  for (const [key, value] of Object.entries(prefix)) {
    if (!switches.includes(key as Switch) || typeof value !== 'boolean') throw new Error('Invalid condition')
  }
  const key = switches.find(k => !Object.hasOwn(prefix, k))
  if (key === undefined) {
    yield {...prefix} as Conditions
    return
  }
  for (const value of [false, true]) yield* settings({...prefix, [key]: value})
}

export function explore() {
  const trials = [...settings()]
  const contrasts = switches.map(key => {
    const pairs = trials.filter(t => !t[key]).map(t => compare(t, key))
    return {
      key, pairs: pairs.length,
      different: pairs.filter(p => p.contrast === 'different readings').length,
      same: pairs.filter(p => p.contrast === 'same reading').length,
      unresolved: pairs.filter(p => p.contrast === 'unresolved').length
    }
  })
  return {settings: trials.length, contrasts}
}

if (import.meta.main) {
  console.log(JSON.stringify({
    scope: 'Fictional model only. All claims concern the marked outlet by dawn.',
    pumpWithoutTank: compare(example, 'pump'),
    pumpWithTank: compare({...example, tank:true}, 'pump'),
    noObserver: compare({...example, gauge:false}, 'pump'),
    exploration: explore()
  }, null, 2))
}
