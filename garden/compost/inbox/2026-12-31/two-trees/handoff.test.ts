// 🟡 Closed exercise. One day, one clock, synthetic records only.
import { Database } from "bun:sqlite"
import { expect, test } from "bun:test"

type Entry = { id: string, pointsTo: string | null, body: string }
const original: Entry[] = [
  { id: "Q1", pointsTo: null, body: "Proofread booked 10:30–11:00" },
  { id: "D1", pointsTo: "Q1", body: "Original slot missed. Can we check the change?" },
]
const followup = { id: "L1", pointsTo: "D1", body: "Confirmed use 11:00–11:30. Consent still unknown." }

// A second copy is assumed to be held separately. It cannot authenticate the writer.
const reference = JSON.stringify(original)
const archive = () => {
  const db = new Database(":memory:")
  db.run("CREATE TABLE pages(id TEXT PRIMARY KEY, pointsTo TEXT, body TEXT NOT NULL)")
  return db
}
function add(db: Database, e: Entry) {
  const old = db.query("SELECT * FROM pages WHERE id = ?").get(e.id) as Entry | null
  if (!old) db.run("INSERT INTO pages VALUES(?, ?, ?)", [e.id, e.pointsTo, e.body])
  else if (old.pointsTo !== e.pointsTo || old.body !== e.body) throw Error("conflicting identifier")
}
const read = (db: Database) => db.query("SELECT * FROM pages ORDER BY id").all() as Entry[]
const same = (a: Entry, b: Entry) => a.id === b.id && a.pointsTo === b.pointsTo && a.body === b.body

function resolve(rows: Entry[], expected: Entry[]) {
  const index = new Map<string, Entry>()
  for (const e of rows) {
    const previous = index.get(e.id)
    if (previous && !same(previous, e)) throw Error("conflicting identifier")
    index.set(e.id, e)
  }
  for (const e of expected) {
    const found = index.get(e.id)
    if (!found) throw Error("missing " + e.id)
    if (!same(found, e)) throw Error("changed " + e.id)
  }
  const path: Entry[] = []
  let key: string | null = "L1"
  while (key !== null) {
    const page = index.get(key)
    if (!page) throw Error("missing " + key)
    if (path.includes(page)) throw Error("cycle")
    path.push(page)
    key = page.pointsTo
  }
  if (path.map(e => e.id).join("/") !== "L1/D1/Q1") throw Error("wrong link")
  return path
}

test("close the source, reopen a plain copy and reply without rewriting the past", () => {
  const source = archive()
  original.forEach(e => add(source, e))
  const frozen = JSON.stringify(read(source))
  source.close()

  const copy = archive(), later = archive()
  try {
    for (const e of JSON.parse(frozen)) add(copy, e)
    copy.run("PRAGMA query_only=ON")
    expect(() => add(copy, followup)).toThrow(/readonly/i)
    add(later, followup)
    add(later, followup)
    expect(read(later)).toHaveLength(1)
    expect(() => add(later, { ...followup, body: "Consent affirmed" })).toThrow("conflicting")
    const packed = JSON.stringify([...read(copy), ...read(later)])
    expect(packed).not.toBe(frozen)
    expect(JSON.stringify(read(copy))).toBe(frozen)
    const path = resolve(JSON.parse(packed).reverse(), JSON.parse(reference))
    expect(path).toEqual([followup, original[1], original[0]])
  } finally {
    copy.close()
    later.close()
  }
})

test("a missing page, a substitution under the same ID and a broken reply all matter", () => {
  const rows = [...original, followup]
  for (const page of rows) {
    expect(() => resolve(rows.filter(e => e.id !== page.id), original)).toThrow("missing " + page.id)
  }
  const altered = { ...original[0], body: "Proofread booked 11:00–11:30" }
  expect(() => resolve([altered, original[1], followup], original)).toThrow("changed Q1")
  expect(() => resolve([...rows, altered], original)).toThrow("conflicting")
  expect(() => resolve([...original, { ...followup, pointsTo: "Q1" }], original)).toThrow("wrong link")
  expect(() => resolve([...original, { ...followup, pointsTo: "L1" }], original)).toThrow("cycle")
  // If the reference changes with the source, this method cannot expose the substitution.
  const replacement = [altered, original[1]]
  expect(resolve([...replacement, followup], replacement).at(-1)).toEqual(altered)
})
