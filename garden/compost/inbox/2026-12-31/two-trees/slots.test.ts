// 🟡 Fictional whole-minute intervals, one day, one clock. Endpoints can touch.
import { expect, test } from "bun:test"

type Slot = readonly [number, number]
const minutes = ([start, end]: Slot) => {
  if (![start, end].every(Number.isSafeInteger) || start < 0 || end > 1440 || start >= end)
    throw Error("need an ordered slot on one day")
  return end - start
}
const overlap = (a: Slot, b: Slot) => Math.max(0, Math.min(a[1], b[1]) - Math.max(a[0], b[0]))
function book(a: Slot, b: Slot, machines: "one exclusive" | "two independent" | "unknown") {
  const offered = minutes(a) + minutes(b)
  const collision = overlap(a, b)
  if (machines === "unknown" && collision > 0) return { offered, ceiling: null }
  return { offered, ceiling: offered - (machines === "one exclusive" ? collision : 0) }
}

// Minutes after 09:00. These are stated observations, not inferred demand.
const find: Slot = [0, 60], fix: Slot = [30, 90]
const used = { find: [0, 60], fix: [60, 120], proof: [120, 150] } as const
const makeUp: Slot = [fix[1], used.fix[1]]
function report(booking: Slot | null) {
  return {
    actual: Object.values(used).reduce((n, e) => n + minutes(e), 0),
    inOriginalFixSlot: overlap(fix, used.fix),
    afterOriginalFixSlot: minutes(makeUp),
    intersectsProof: booking === null ? null : overlap(makeUp, booking),
  }
}
test("two exclusive tickets, one observer log, three possible original bookings", () => {
  expect(book(find, fix, "one exclusive")).toEqual({ offered: 120, ceiling: 90 })
  const cases = [[120, 150], [90, 120], null] as const
  expect(cases.map(report)).toEqual([0, 30, null].map(intersectsProof => ({
    actual: 150, inOriginalFixSlot: 30, afterOriginalFixSlot: 30, intersectsProof,
  })))
  expect(overlap(used.find, used.fix) + overlap(used.fix, used.proof) + overlap(used.find, used.proof)).toBe(0)
})

test("two studio signs may refer to the same room", () => {
  const first: Slot = [480, 525], second: Slot = [510, 530] // 08:00–08:45 and 08:30–08:50
  expect(book(first, second, "one exclusive")).toEqual({ offered: 65, ceiling: 50 })
  expect(book(first, second, "two independent")).toEqual({ offered: 65, ceiling: 65 })
  expect(book(first, second, "unknown").ceiling).toBeNull()
  expect(() => book(first, [500, 500], "one exclusive")).toThrow("ordered")
})

// Independent check: count distinct minutes instead of subtracting intersections.
test("each ordered pair of positive intervals on a small eight-minute clock", () => {
  const slots: Slot[] = []
  for (let a = 0; a < 8; a++) for (let b = a+1; b <= 8; b++) slots.push([a, b])
  const ticks = ([a,b]: Slot) => Array.from({length: b-a}, (_, i) => a + i)
  let pairs = 0
  for (const a of slots) for (const b of slots) {
    const distinct = new Set([...ticks(a), ...ticks(b)]).size
    expect(book(a, b, "one exclusive").ceiling).toBe(distinct)
    expect(book(a, b, "one exclusive")).toEqual(book(b, a, "one exclusive"))
    pairs++
  }
  expect(pairs).toBe(1296)
})

test("same usage, different commitments when the new slip is linked", () => {
  const pages = { original: [90,120], later: [120,150] } as const
  function promised(relation: "replaces" | "extra" | "missing") {
    if (relation === "missing") return null
    const retained = relation === "extra" ? minutes(pages.original) : 0
    return minutes(find) + minutes(fix) + minutes(pages.later) + retained
  }
  expect([promised("replaces"), promised("extra"), promised("missing")]).toEqual([150,180,null])
  expect(report(pages.original).actual).toBe(150)
})
