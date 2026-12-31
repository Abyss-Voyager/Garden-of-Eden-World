import { expect, test } from "bun:test"
import { coverage } from "./coverage"

test("overlapping roles count once per row and can overlap across columns", () => {
  const contributors = [
    {contributions: ["bug", "code", "code"]},
    {contributions: ["doc", "review", "doc"]},
    {contributions: ["bug"]},
  ]
  const result = coverage({ contributors })
  expect(result).toEqual({
    rows: 3, withCode: 1, withoutListedCode: 2,
    examplesAmongRowsWithoutCode: { bug: 1, doc: 1, review: 1 },
  })
  expect(coverage({contributors: [...contributors].reverse()})).toEqual(result)
})

test("two rows with the same identifier remain two rows, with no identifiers in output", () => {
  const row = { login: "example", contributions: ["custom-role"] }
  const result = coverage({ contributors: [row, row] })
  expect(result).toEqual({
    rows: 2, withCode: 0, withoutListedCode: 2,
    examplesAmongRowsWithoutCode: {bug: 0, doc: 0, review: 0},
  })
  expect(coverage({contributors: []}).rows).toBe(0)
})

test("a missing or malformed list is not treated as evidence of a non-code role", () => {
  for (const contributions of [null, undefined, "code", [], [""], [9], [" code "]]) {
    expect(() => coverage({ contributors: [{ contributions }] })).toThrow()
  }
  expect(() => coverage({})).toThrow()
})

test("the CLI rejects an unrecognized source argument", () => {
  const p = Bun.spawnSync([process.execPath, "--no-install", "run",
    import.meta.dir + "/coverage.ts", "--fetch", "unknown"])
  expect(p.exitCode).toBe(2)
  expect(p.stdout.length).toBe(0)
})
