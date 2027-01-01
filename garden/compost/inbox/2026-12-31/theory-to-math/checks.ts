// 🟡 AI ideas, pending the owner's review. Pure arithmetic on fictional records.
// Nothing here reads a wallet, a chain or the network, and nothing here pays or judges anyone.
const need = (ok: boolean, why: string) => { if (!ok) throw Error(why) }
const chance = (...xs: number[]) => need(xs.every(x => x >= 0 && x <= 1), "a chance sits between 0 and 1")

// ── gains.md ── repaired g, broken l. How often would a fair coin split this unevenly?
export function luck(g: number, l: number) {
  need([g, l].every(x => Number.isSafeInteger(x) && x >= 0 && x <= 500), "need small whole counts")
  const n = g + l
  if (n === 0) return 1
  let term = 1, sum = 1 // C(n,0), then C(n,i) one step at a time
  for (let i = 1; i <= Math.min(g, l); i++) sum += term = term * (n - i + 1) / i
  return Math.min(1, 2 * sum / 2 ** n)
}

// ── survival.md ── days watched, and whether it was seen to stop on that day.
export type Watch = { days: number, stopped: boolean }
export function alive(rows: readonly Watch[], at: number) {
  need(rows.every(r => r.days > 0), "watch for at least a day")
  if (!rows.some(r => r.days >= at)) return null // nobody has been watched that long
  let s = 1
  for (const t of [...new Set(rows.filter(r => r.stopped && r.days <= at).map(r => r.days))].sort((a, b) => a - b)) {
    const watched = rows.filter(r => r.days >= t).length
    s *= 1 - rows.filter(r => r.stopped && r.days === t).length / watched
  }
  return s
}
// Stops per day watched, before and after a cut. Lindy would need the later rate to be lower.
export function rates(rows: readonly Watch[], cut: number) {
  const rate = (from: number, to: number) => {
    const days = rows.reduce((n, r) => n + Math.max(0, Math.min(r.days, to) - from), 0)
    const stops = rows.filter(r => r.stopped && r.days > from && r.days <= to).length
    return days ? stops / days : null
  }
  return { early: rate(0, cut), late: rate(cut, Infinity) }
}

// ── lifeline.md ── each result lists the ways it can stand. A way needs all of its parts.
export type Ways = Readonly<Record<string, readonly (readonly string[])[]>>
export function standing(ways: Ways, without: readonly string[] = []) {
  const up = new Set<string>()
  for (let grew = true; grew;) {
    grew = false
    for (const [x, options] of Object.entries(ways))
      if (!up.has(x) && !without.includes(x) && options.some(w => w.every(y => up.has(y)))) { up.add(x); grew = true }
  }
  return up
}
export function lifeline(ways: Ways, ...without: string[]) {
  need(without.every(x => x in ways), "unknown part")
  const before = standing(ways), after = standing(ways, without)
  return [...before].filter(x => !after.has(x) && !without.includes(x)).sort()
}

// ── fork.md ── only groups with evidence of what they can do alone are checked.
export type Alone = readonly { group: readonly string[], can: number }[]
export const fork = (share: Readonly<Record<string, number>>, alone: Alone) =>
  alone.map(({ group, can }) => {
    need(group.every(x => x in share), "unknown person")
    return { group: group.join("+"), short: can - group.reduce((n, x) => n + share[x], 0) }
  }).filter(x => x.short > 0)

// ── same.md ── whole coins that add up exactly. Ties follow an order announced beforehand.
export function split(total: number, weight: Readonly<Record<string, number>>, tie: readonly string[]) {
  const names = Object.keys(weight), sum = names.reduce((n, x) => n + weight[x], 0)
  need(Number.isSafeInteger(total) && total >= 0 && sum > 0, "need a whole total and some weight")
  need(names.every(x => Number.isSafeInteger(weight[x]) && weight[x] >= 0), "need whole weights")
  need(names.length === tie.length && names.every(x => tie.includes(x)), "announce a full tie order first")
  const out = Object.fromEntries(names.map(x => [x, Math.floor(total * weight[x] / sum)]))
  const left = total - names.reduce((n, x) => n + out[x], 0)
  const order = [...names].sort((a, b) => (total * weight[b]) % sum - (total * weight[a]) % sum || tie.indexOf(a) - tie.indexOf(b))
  for (const x of order.slice(0, left)) out[x]++
  return out
}
// Read the same rows in every order. How far can one person's amount move?
export function drift<T>(rows: readonly T[], pay: (rows: readonly T[]) => Record<string, number>) {
  need(rows.length <= 7, "try every order only on a short list")
  const base = pay(rows)
  let worst = 0
  const visit = (rest: readonly T[], seen: readonly T[]) => {
    if (!rest.length) {
      const now = pay(seen)
      for (const x of new Set([...Object.keys(base), ...Object.keys(now)])) worst = Math.max(worst, Math.abs((base[x] ?? 0) - (now[x] ?? 0)))
    }
    rest.forEach((r, i) => visit([...rest.slice(0, i), ...rest.slice(i + 1)], [...seen, r]))
  }
  visit(rows, [])
  return worst
}

// ── promise.md ── honest pays c each round, one grab pays d, once seen everyone leaves (0).
// q = chance that a grab is seen. Returns how likely another round must be for honesty to pay.
export function promise(c: number, d: number, q = 1) {
  need(c > 0 && d > 0, "need positive amounts"); chance(q)
  return d <= c ? 0 : (d - c) / (d - c * (1 - q))
}

// ── honey.md ── touching at least k of n independent pots, each with chance p.
export function touch(p: number, n: number, k = 1) {
  chance(p); need(Number.isSafeInteger(n) && n >= 0 && n <= 200 && k >= 1, "need a small count")
  let below = 0, c = 1
  for (let i = 0; i < k && i <= n; i++) { below += c * p ** i * (1 - p) ** (n - i); c = c * (n - i) / (i + 1) }
  return 1 - below
}
// Of the people who touched, what part meant harm? bad = part of everyone who means harm.
export function guilty(bad: number, p: number, q: number, n: number, k = 1) {
  chance(bad, p, q)
  const caught = bad * touch(p, n, k), mistaken = (1 - bad) * touch(q, n, k)
  return caught + mistaken === 0 ? null : caught / (caught + mistaken)
}
