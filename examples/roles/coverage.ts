// One record may list several kinds of work. Output only aggregate counts.
const url = "https://raw.githubusercontent.com/all-contributors/cli/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc"
const fingerprint = "311480893e80bbbd95ead8d5dfede145fad757c61ff15f4ce52b3fe2b6d7af52"

const sample = {
  contributors: [
    { contributions: ["code", "test"] },
    { contributions: ["doc", "review"] },
    { contributions: ["bug"] },
  ],
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

export function coverage(input: unknown) {
  if (!record(input) || !Array.isArray(input.contributors)) throw Error("Expected contributors")
  let withCode = 0
  const examples = { bug: 0, doc: 0, review: 0 }
  for (const row of input.contributors) {
    if (!record(row) || !Array.isArray(row.contributions) || !row.contributions.length ||
      row.contributions.some(value => typeof value !== "string" || !value || value.trim() !== value)) {
      throw Error("Expected a nonempty list of role labels for each row")
    }
    const roles = new Set(row.contributions)
    if (roles.has("code")) {
      withCode++
    } else {
      for (const key of ["bug", "doc", "review"] as const) {
        if (roles.has(key)) examples[key]++
      }
    }
  }
  const rows = input.contributors.length
  return { rows, withCode, withoutListedCode: rows - withCode, examplesAmongRowsWithoutCode: examples }
}

async function fixedExample() {
  const result = await fetch(url, {
    redirect: "error", credentials: "omit", referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(15000),
  })
  if (!result.ok) throw Error("Source unavailable")
  const body = await result.arrayBuffer()
  if (Bun.SHA256.hash(body, "hex") !== fingerprint) throw Error("Source changed")
  return coverage(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body)))
}

if (import.meta.main) {
  const args = Bun.argv.slice(2)
  if (args.length === 0) console.log(JSON.stringify(coverage(sample)))
  else if (args.length === 1 && args[0] === "--fetch") {
    try {
      console.log(JSON.stringify(await fixedExample()))
    } catch {
      console.error("The public example could not be verified.")
      process.exitCode = 1
    }
  } else {
    console.error("Usage: bun run examples/roles/coverage.ts [--fetch]")
    process.exitCode = 2
  }
}
