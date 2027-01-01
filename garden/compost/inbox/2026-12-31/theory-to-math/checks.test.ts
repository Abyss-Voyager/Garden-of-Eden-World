// 🟡 Fictional records unless a line says otherwise.
// Run: bun test ./compost/inbox/2026-12-31/theory-to-math
import { expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { alive, drift, fork, guilty, lifeline, luck, promise, rates, split, standing, touch, type Watch, type Ways } from "./checks"

// ── gains.md ── counts come from this garden's two earlier local trials on one fixed sheet.
const tally = (file: string, column: string) => {
  const [head, ...rows] = readFileSync(new URL(`../../../../integrations/examples/${file}`, import.meta.url), "utf8").trimEnd().split(/\r?\n/).map(x => x.split(","))
  const at = head.indexOf(column)
  expect(at).toBeGreaterThan(0)
  return ["gain", "loss"].map(mark => rows.filter(r => r[at] === mark).length)
}
test("gains: 29 repaired and 4 broken is hard to explain by luck, 4 and 3 is not", () => {
  expect(tally("changes.csv", "SPCV")).toEqual([29, 4])
  expect(tally("return-data.csv", "all-SP")).toEqual([4, 3])
  expect(luck(29, 4)).toBeLessThan(0.0001)
  expect(luck(4, 3)).toBe(1)
  expect([luck(5, 0), luck(6, 0)]).toEqual([0.0625, 0.03125])
  expect(luck(0, 0)).toBe(1)
  expect(() => luck(-1, 2)).toThrow()
})
test("gains: same answer as listing every way the coins could fall", () => {
  for (let g = 0; g <= 7; g++) for (let l = 0; l <= 7; l++) {
    const n = g + l
    let hits = 0
    for (let mask = 0; mask < 2 ** n; mask++) {
      const heads = mask.toString(2).replaceAll("0", "").length
      if (Math.abs(heads - n / 2) >= Math.abs(g - n / 2)) hits++
    }
    expect(luck(g, l)).toBeCloseTo(hits / 2 ** n, 12)
  }
})

// ── survival.md ──
const five: Watch[] = [
  { days: 30, stopped: true }, { days: 60, stopped: false }, { days: 90, stopped: true },
  { days: 20, stopped: false }, { days: 120, stopped: false },
]
test("survival: three of five still in use is not a 60% chance of lasting 90 days", () => {
  expect(five.filter(r => !r.stopped).length / five.length).toBe(0.6)
  expect(alive(five, 60)).toBe(0.75)
  expect(alive(five, 90)).toBe(0.375)
  expect(alive(five, 121)).toBeNull() // nobody watched that long
})
test("survival: brand new records cannot raise the 90 day figure", () => {
  const more = [...five, ...Array.from({ length: 50 }, () => ({ days: 1, stopped: false }))]
  expect(alive(more, 90)).toBe(0.375)
  expect(more.filter(r => !r.stopped).length / more.length).toBeGreaterThan(0.9)
})
test("survival: with every record finished it equals plain counting", () => {
  const done = [10, 20, 20, 40, 70].map(days => ({ days, stopped: true }))
  for (const t of [5, 10, 20, 39, 40, 70]) expect(alive(done, t)).toBeCloseTo(done.filter(r => r.days > t).length / 5, 12)
})
test("survival: the made-up five do not show older results lasting better", () => {
  const { early, late } = rates(five, 60)
  expect(early).toBeCloseTo(1 / 230, 12)
  expect(late).toBeCloseTo(1 / 90, 12)
})

// ── lifeline.md ──
const orchard: Ways = {
  種植: [[]], 引水: [[]], 挑水: [[]], 記帳: [[]],
  果實: [["種植", "引水"], ["種植", "挑水"]],
  種子: [["果實"]], 賣果: [["果實", "記帳"]], 傳單: [["記帳"]],
}
test("lifeline: remove one part and count what falls with it", () => {
  expect(standing(orchard).size).toBe(8)
  expect(lifeline(orchard, "種植")).toEqual(["果實", "種子", "賣果"].sort())
  expect(lifeline(orchard, "果實")).toEqual(["種子", "賣果"].sort())
  expect(lifeline(orchard, "記帳")).toEqual(["傳單", "賣果"].sort())
  expect(lifeline(orchard, "引水")).toEqual([])
  expect(lifeline(orchard, "挑水")).toEqual([])
  expect(lifeline(orchard, "引水", "挑水").length).toBe(3) // backups only show when both go
  expect(() => lifeline(orchard, "錯字")).toThrow("unknown part")
})
test("lifeline: things that only hold each other up do not stand", () => {
  expect(standing({ a: [["b"]], b: [["a"]] }).size).toBe(0)
})
test("lifeline: twenty useless copies hanging on one result change nothing for others", () => {
  const copies = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`空殼${i}`, [["種子"]]]))
  expect(lifeline({ ...orchard, ...copies }, "引水")).toEqual([])
  expect(lifeline({ ...orchard, ...copies }, "種植").length).toBe(23) // counterexample: padding does inflate the parent
})

// ── fork.md ──
test("fork: two pairs could each make 12 alone but receive 10", () => {
  const share = { 種植: 8, 引水: 2, 挑水: 2 }
  const alone = [{ group: ["種植", "引水"], can: 12 }, { group: ["種植", "挑水"], can: 12 }, { group: ["引水", "挑水"], can: 0 }]
  expect(fork(share, alone)).toEqual([{ group: "種植+引水", short: 2 }, { group: "種植+挑水", short: 2 }])
  expect(fork({ 種植: 12, 引水: 0, 挑水: 0 }, alone)).toEqual([])
  expect(fork({ 種植: 7, 引水: 4, 挑水: 1 }, [{ group: ["種植", "引水"], can: 12 }, { group: ["種植", "挑水"], can: 6 }])).toEqual([{ group: "種植+引水", short: 1 }])
})
test("fork: of all 91 whole splits of 12, only one keeps both pairs", () => {
  const alone = [{ group: ["p", "a"], can: 12 }, { group: ["p", "b"], can: 12 }]
  const calm: number[][] = []
  let all = 0
  for (let p = 0; p <= 12; p++) for (let a = 0; a + p <= 12; a++) { all++; if (!fork({ p, a, b: 12 - p - a }, alone).length) calm.push([p, a, 12 - p - a]) }
  expect(all).toBe(91)
  expect(calm).toEqual([[12, 0, 0]])
})

// ── same.md ──
const last = (rows: readonly { side: string, weight: number }[]) => {
  const w: Record<string, number> = {}
  for (const r of rows) w[r.side] = r.weight // the later row wins
  const sum = Object.values(w).reduce((a, b) => a + b)
  return Object.fromEntries(Object.entries(w).map(([k, v]) => [k, 12 * v / sum]))
}
const added = (rows: readonly { side: string, weight: number }[]) => {
  const w: Record<string, number> = {}
  for (const r of rows) w[r.side] = (w[r.side] ?? 0) + r.weight
  const sum = Object.values(w).reduce((a, b) => a + b)
  return Object.fromEntries(Object.entries(w).map(([k, v]) => [k, 12 * v / sum]))
}
test("same: reading order moves 3 of 12 when the later row wins, and none when rows add up", () => {
  const rows = [{ side: "西", weight: 1 }, { side: "東", weight: 1 }, { side: "東", weight: 3 }]
  expect(last(rows)).toEqual({ 西: 3, 東: 9 })
  expect(last([rows[0], rows[2], rows[1]])).toEqual({ 西: 6, 東: 6 })
  expect(drift(rows, last)).toBe(3)
  expect(drift(rows, added)).toBe(0)
})
test("same: rounding each share alone hands out 101 of 100 coins", () => {
  const w = { 種植: 8, 引水: 2, 挑水: 2 }
  expect(Object.values(w).map(x => Math.round(100 * x / 12)).reduce((a, b) => a + b)).toBe(101)
  expect(split(100, w, ["種植", "引水", "挑水"])).toEqual({ 種植: 67, 引水: 17, 挑水: 16 })
  expect(split(100, w, ["挑水", "引水", "種植"])).toEqual({ 種植: 66, 引水: 17, 挑水: 17 }) // a tie, so the order must be announced
  expect(() => split(100, w, ["種植"])).toThrow("announce")
})
test("same: totals always match and nobody is off by a whole coin", () => {
  for (let total = 0; total <= 30; total++) for (let a = 0; a <= 5; a++) for (let b = 0; b <= 5; b++) for (let c = 1; c <= 5; c++) {
    const out = split(total, { a, b, c }, ["a", "b", "c"])
    expect(out.a + out.b + out.c).toBe(total)
    for (const [k, w] of Object.entries({ a, b, c })) expect(Math.abs(out[k] - total * w / (a + b + c))).toBeLessThan(1)
  }
})

// ── promise.md ──
test("promise: 10 a round against one grab of 40 needs a 75% chance of another round", () => {
  expect(promise(10, 40)).toBe(0.75)
  expect(promise(10, 40, 0.5)).toBeCloseTo(6 / 7, 12)
  expect(promise(10, 15)).toBeCloseTo(1 / 3, 12) // paid in smaller pieces, less to grab
  expect(promise(10, 40, 0)).toBe(1) // never seen, so no chance is enough
  expect(promise(10, 10)).toBe(0)
})
test("promise: adding up the rounds one at a time agrees with the formula", () => {
  for (const [c, d, q] of [[10, 40, 1], [10, 40, 0.5], [10, 15, 1], [3, 20, 0.8]]) {
    const total = (keep: number, first: number, stay: number) => { let sum = first, go = keep * stay; for (let i = 0; i < 20000; i++) { sum += go * c; go *= keep } return sum }
    const edge = promise(c, d, q)
    const honest = (k: number) => total(k, c, 1), grab = (k: number) => total(k, d, 1 - q)
    expect(honest(edge + 0.01)).toBeGreaterThan(grab(edge + 0.01))
    expect(honest(edge - 0.01)).toBeLessThan(grab(edge - 0.01))
  }
})

// ── honey.md ──
test("honey: ten pots catch most harm, and also touch many honest people", () => {
  expect(touch(0.2, 10)).toBeCloseTo(0.8926, 4)
  expect(touch(0.02, 10)).toBeCloseTo(0.1829, 4)
  expect(guilty(0.01, 0.2, 0.02, 10)!).toBeCloseTo(0.047, 3)
  expect(touch(0.2, 10, 3)).toBeCloseTo(0.3222, 4)
  expect(guilty(0.01, 0.2, 0.02, 10, 3)!).toBeCloseTo(0.79, 2)
  expect(guilty(0, 0.2, 0, 10)).toBeNull()
})
test("honey: same answer as listing every pattern of touched pots", () => {
  for (const p of [0.02, 0.2, 0.5]) for (let n = 0; n <= 9; n++) for (let k = 1; k <= 4; k++) {
    let sum = 0
    for (let mask = 0; mask < 2 ** n; mask++) {
      const hit = mask.toString(2).replaceAll("0", "").length
      if (hit >= k) sum += p ** hit * (1 - p) ** (n - hit)
    }
    expect(touch(p, n, k)).toBeCloseTo(sum, 10)
  }
})
