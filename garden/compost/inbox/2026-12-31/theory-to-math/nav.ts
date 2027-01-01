// 🟡 AI idea, pending the owner's review. Whole units only. No wallet, chain, coin or payment.
// pool = money actually received. coins = coins already issued and not yet burned.
export type Pool = readonly [pool: bigint, coins: bigint]
const need = (ok: boolean, why: string) => { if (!ok) throw Error(why) }
const whole = (...xs: bigint[]) => need(xs.every(x => x >= 0n), "need whole numbers, zero or more")

// v = P / N. No coins yet means no price yet.
export function each([pool, coins]: Pool) {
  whole(pool, coins)
  return coins === 0n ? null : Number(pool) / Number(coins)
}
// After issuing m coins with d new money: P' = P + d, N' = N + m
export const issue = ([pool, coins]: Pool, m: bigint, d = 0n): Pool => {
  whole(pool, coins, m, d)
  return [pool + d, coins + m]
}
// 🔴 if P' / N' < P / N. Cross-multiplied so no rounding can hide a small loss.
export function light(before: Pool, after: Pool) {
  whole(...before, ...after)
  if (before[1] === 0n || after[1] === 0n) return "⚪ no price yet"
  return after[0] * before[1] < before[0] * after[1] ? "🔴 thinner" : "🟢 not thinner"
}
// Largest m that keeps every old coin whole: m <= d * N / P, rounded down.
export function most([pool, coins]: Pool, d: bigint) {
  whole(pool, coins, d)
  return pool === 0n || coins === 0n ? null : d * coins / pool
}
// Swap k coins for money and burn them. Payout rounds down, so the remainder stays in the pool.
export function swap([pool, coins]: Pool, k: bigint) {
  whole(pool, coins, k)
  need(k > 0n && k <= coins, "cannot burn more than exist")
  const pay = pool * k / coins
  return { pay, left: [pool - pay, coins - k] as Pool }
}
// Money and coins already promised out leave both sides together, before the payment goes through.
export function promised([pool, coins]: Pool, owed: bigint, k: bigint): Pool {
  whole(pool, coins, owed, k)
  need(owed <= pool && k <= coins, "promised more than there is")
  return [pool - owed, coins - k]
}
