// 🟡 The source and timestamps below are stipulated, not authenticated.
import { test, expect } from "bun:test"

// Both histories keep exactly the same old booking. A later account is distinct from a reply.
test("can we find a contemporaneous reply about this exact reschedule?", () => {
  const exported = { booked: "Q1 at 10:30", changed: "Q2 at 11:00", staffNote: "agreed", loggedAt: "12:00" }
  type Reply = { from: string, to: string, at: number, says: "yes" | "no" }
  const yes: Reply = { from: "proofreader", to: "Q1→Q2", at: 605, says: "yes" } // 10:05
  const no: Reply = { ...yes, says: "no" }
  const visible = (rows: Reply[]) => {
    // Exercise question: which replies appear before 10:30? No identity validation.
    const evidence = new Set(rows.filter(r => r.from === "proofreader" && r.to === "Q1→Q2" && r.at < 630).map(r => r.says))
    return [...evidence].sort()
  }
  const histories = [yes, no].map(reply => ({ slip: exported, separate: [reply] }))
  expect(histories[0].slip).toEqual(histories[1].slip)
  expect(histories.map(h => visible(h.separate))).toEqual([["yes"], ["no"]])
  expect(visible([])).toEqual([])
  expect(visible([{...yes, at: 720}, {...yes, to: "Q3→Q4"}, {...yes, from: "clerk"}])).toEqual([])
  expect(visible([yes, no, yes])).toEqual(["no","yes"])
})
