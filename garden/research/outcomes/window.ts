import {byDawn, type Reading} from './orchard'

// One synthetic run at one outlet. Tick ranges are half-open, [start,end).
// No source is authenticated here. Only use comparable, already screened
// observations on the same clock. A sighting may be anywhere in its range.
export type Window = {run:string, outlet:string, start:number, end:number}
export type Report = Window & {source:string, flow:'seen'|'absent'}
type Range = [number,number]

function validate(w: Window) {
  if (typeof w.run !== 'string' || !w.run.trim() ||
      typeof w.outlet !== 'string' || !w.outlet.trim() ||
      !Number.isSafeInteger(w.start) || !Number.isSafeInteger(w.end) || w.start >= w.end)
    throw Error('Invalid observation window')
}

function union(spans: Range[]): Range[] {
  const merged: Range[] = []
  for (const [lo, hi] of spans.toSorted(([a], [b]) => a - b)) {
    const last = merged.at(-1)
    if (!last || last[1] < lo) merged.push([lo, hi])
    else last[1] = Math.max(last[1], hi)
  }
  return merged
}

export function dated(window: Window, rows: readonly Report[]) {
  validate(window)
  const sources = new Map<string,Report>()
  for (const r of rows) {
    validate(r)
    if (r.run !== window.run || r.outlet !== window.outlet ||
        r.start < window.start || r.end > window.end)
      throw Error('Observation is outside the agreed scope')
    if (typeof r.source !== 'string' || !r.source.trim() ||
        !['absent','seen'].includes(r.flow)) throw Error('Invalid source or observation')
    const old = sources.get(r.source)
    if (old && (old.start !== r.start || old.end !== r.end || old.flow !== r.flow))
      throw Error('One source ID describes different observations')
    sources.set(r.source,r)
  }
  const reports = [...sources.values()]
  const dry = union(reports.filter(r => r.flow === 'absent').map(r => [r.start, r.end]))
  const seen = reports.filter(r => r.flow === 'seen')
  // A sighting need not have a precise time. A shorter dry report rules it
  // out only if the union of dry ranges covers every possible sighting time.
  const ruledOut = (r: Report) => dry.some(([lo,hi]) => lo <= r.start && r.end <= hi)
  const disputed = seen.filter(ruledOut).map(r => r.source).sort()
  const uncontested = seen.filter(r => !ruledOut(r)).map(r => r.source).sort()
  const full = dry.length === 1 && dry[0][0] === window.start && dry[0][1] === window.end
  const arrival: Reading = byDawn([
    ...seen.map(() => ({flow:'seen',coverage:'partial'} as const)),
    ...(full ? [{flow:'absent',coverage:'full'} as const] : [])
  ])
  // Different questions: can a specific report be true, and is there any
  // undisputed sighting in the night? Keep a local conflict visible even
  // when a separate reading supports the broad arrival claim.
  const finding: Reading = disputed.length && !uncontested.length ? 'conflict' : arrival
  return {finding, dry, disputed, uncontested}
}
