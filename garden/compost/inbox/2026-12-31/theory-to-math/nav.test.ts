// 🟡 Fictional pool. Run: bun test ./compost/inbox/2026-12-31/theory-to-math/nav.test.ts
import { expect, test } from "bun:test"
import { each, issue, light, most, promised, swap, type Pool } from "./nav"

const start: Pool = [1_000_000n, 100n]

test("the owner's example, then 100 more coins with no new money", () => {
  expect(each(start)).toBe(10_000)
  const after = issue(start, 100n)
  expect(each(after)).toBe(5_000)
  expect(light(start, after)).toBe("🔴 thinner")
})
test("swap one coin and burn it, everyone else keeps the same value", () => {
  const { pay, left } = swap(start, 1n)
  expect(pay).toBe(10_000n)
  expect(left).toEqual([990_000n, 99n])
  expect(each(left)).toBe(10_000)
})
test("200,000 arrives, 20 coins is the limit and 21 is one too many", () => {
  expect(most(start, 200_000n)).toBe(20n)
  expect(light(start, issue(start, 20n, 200_000n))).toBe("🟢 not thinner")
  expect(light(start, issue(start, 21n, 200_000n))).toBe("🔴 thinner")
  expect(Math.round(each(issue(start, 21n, 200_000n))!)).toBe(9_917)
  expect(most(start, 0n)).toBe(0n)
  expect(most(start, 9_999n)).toBe(0n)
})
test("a promise is not money, so it must not raise the limit", () => {
  const promised = 200_000n, received = 0n
  expect(most(start, received)).toBe(0n)
  expect(most(start, promised)).toBe(20n) // the mistake this guards against
  expect(light(start, issue(start, 20n, received))).toBe("🔴 thinner")
  expect(Math.round(each(issue(start, 20n, received))!)).toBe(8_333)
})
test("no coins means no price, and a lone first coin owns the whole pool", () => {
  expect(each([1_000_000n, 0n])).toBeNull()
  expect(most([1_000_000n, 0n], 200_000n)).toBeNull()
  expect(light([0n, 0n], [0n, 5n])).toBe("⚪ no price yet")
  expect(swap([1_000_000n, 1n], 1n).pay).toBe(1_000_000n)
})
test("counterexample: leaving one day before a gift misses it", () => {
  const early = swap(start, 1n)
  const later = swap(issue(start, 0n, 500_000n), 1n)
  expect([early.pay, later.pay]).toEqual([10_000n, 15_000n])
})
test("counterexample: coins issued with no money are always red once the pool has money", () => {
  for (let m = 1n; m <= 50n; m++) expect(light(start, issue(start, m))).toBe("🔴 thinner")
})
test("cannot burn more than exist, cannot use negative numbers", () => {
  expect(() => swap(start, 101n)).toThrow("more than exist")
  expect(() => swap(start, 0n)).toThrow()
  expect(() => issue(start, -1n)).toThrow("zero or more")
})
test("a swap that is still being paid leaves both sides together", () => {
  expect(each(promised(start, 100_000n, 10n))).toBe(10_000)
  const forgot = promised(start, 0n, 10n) // coins removed, money forgotten
  expect(Math.round(each(forgot)!)).toBe(11_111)
  expect(light(start, forgot)).toBe("🟢 not thinner") // green and still wrong
  expect(() => promised(start, 1_000_001n, 0n)).toThrow("more than there is")
})
// Independent check: walk m upward one coin at a time instead of using the formula.
test("the limit matches a one-by-one search on every small pool", () => {
  let checked = 0
  for (let p = 1n; p <= 24n; p++) for (let n = 1n; n <= 12n; n++) for (let d = 0n; d <= 12n; d++) {
    let m = 0n
    while ((p + d) * n >= p * (n + m + 1n)) m++
    expect(most([p, n], d)).toBe(m)
    checked++
  }
  expect(checked).toBe(3744)
})
test("on every small pool, swapping never makes the remaining coins thinner", () => {
  let checked = 0
  for (let p = 0n; p <= 24n; p++) for (let n = 2n; n <= 12n; n++) for (let k = 1n; k < n; k++) {
    const { pay, left } = swap([p, n], k)
    expect(light([p, n], left)).toBe("🟢 not thinner")
    expect(pay + left[0]).toBe(p)
    checked++
  }
  expect(checked).toBe(1650)
})
