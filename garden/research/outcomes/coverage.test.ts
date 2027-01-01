import {expect, test} from 'bun:test'
import {contributors} from '../../integrations/summarize'
import fixture from '../../integrations/examples/contributors.json'

// This independent check compares rows, without guessing anything about identity.
function reports(input: typeof fixture) {
  const full = contributors(input)
  const selected = input.contributors.filter(row => row.contributions.includes('code'))
  expect(full.withCode).toBe(selected.length)
  expect(full.rows).toBe(input.contributors.length)
  expect(full.withoutListedCode).toBe(full.rows - selected.length)
  return {all: full.rows, code: selected.length}
}

test('the question determines which coverage check is relevant', () => {
  expect(reports(fixture)).toEqual({all:3, code:1})
  expect(reports({contributors:fixture.contributors.map(row => ({
    contributions:[...row.contributions, 'code']
  }))})).toEqual({all:3, code:3})
})

test('adding a second role to a row changes the tag, without creating a row', () => {
  const extra = structuredClone(fixture)
  extra.contributors[1].contributions.push('code')
  expect(reports(extra)).toEqual({all:3, code:2})
  expect(reports(fixture)).toEqual({all:3, code:1})
})

test('renaming a custom label leaves row coverage unchanged', () => {
  const copy = structuredClone(fixture)
  copy.contributors[2].contributions = ['another-role']
  expect(reports(copy)).toEqual(reports(fixture))
})

test('repeating the same query is still a report about one table', () => {
  const first = reports(fixture)
  expect(reports(fixture)).toEqual(first)
  expect(reports(fixture)).toEqual(first)
  expect(first.all).toBe(3)
})
