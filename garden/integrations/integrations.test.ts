import { describe, expect, test } from "bun:test";
import { contributors, cycloneDX, depsDev } from "./summarize";
import { pnpmRuntime } from "./pnpm";
import roles from "./examples/contributors.json";
import manifest from "./examples/manifest.json";
import deps from "./examples/deps-dev.json";
import bom from "./examples/cyclonedx.json";

const lock = await Bun.file(import.meta.dir + "/examples/lock.yaml").text();
const project = lock.split("---")[2];

describe("All Contributors", () => {
  test("counts a keyword once per row, allowing overlap", () => {
    expect(contributors(roles)).toEqual({
      rows: 3, withCode: 1, withoutListedCode: 2,
      roles: { code: 1, doc: 2, other: 1, review: 1 },
    });
  });
  test("uses only fixed labels, without reconciling accounts or guessing case", () => {
    const row = { login: "private", name: "private", contributions: [
      "private", "constructor", "__proto__", "Code", "translation", "translation",
    ] };
    expect(contributors({ contributors: [row, row, { contributions: [] }] })).toEqual({
      rows: 3, withCode: 0, withoutListedCode: 3, roles: { other: 2, translation: 2 },
    });
  });
  test("a malformed list cannot inflate the no-code count", () => {
    for (const row of [null, {}, { contributions: [123] }, { contributions: "code" }]) {
      expect(() => contributors({ contributors: [row] })).toThrow("Invalid input");
    }
  });
});

describe("pnpm v9 required runtime", () => {
  test("skips the boot document, optional and development branches", () => {
    const result = { roots: 1, nodes: 4, edges: 4, dependencySnapshots: 3, direct: 2, indirect: 1 };
    expect(pnpmRuntime(manifest, lock, [
      ["left@1.1.0", "shared@1.0.0"], ["right@2.0.1", "shared@1.0.0"],
    ])).toEqual(result);
    expect(pnpmRuntime(manifest, project)).toEqual(result);
    expect(() => pnpmRuntime(manifest, lock, [["shared@1.0.0"]])).toThrow();
  });
  test("cycles terminate and a direct snapshot also reached indirectly stays direct", () => {
    const cycle = Bun.YAML.parse(project) as { snapshots: Record<string, unknown> };
    cycle.snapshots["shared@1.0.0"] = { dependencies: { left: "1.1.0" } };
    const changed = Bun.YAML.stringify(cycle);
    expect(pnpmRuntime(manifest, changed)).toMatchObject({ edges: 5, direct: 2, indirect: 1 });
  });
  test("same name at a different version is a separate snapshot", () => {
    const changed = project.replace("packages:\n", "packages:\n  shared@2.0.0: {}\n")
      .replace("snapshots:\n", "snapshots:\n  shared@2.0.0: {}\n")
      .replace("shared: 1.0.0", "shared: 2.0.0");
    expect(pnpmRuntime(manifest, changed)).toMatchObject({ dependencySnapshots: 4, indirect: 2 });
  });
  test("requires an exact manifest/lock match and a compatible resolution", () => {
    for (const changed of [
      project.replace("^1.0.0", "~1.0.0"),
      project.replace("left:", "renamed:"),
      project.replace("left:", "surplus: {specifier: 1.0.0, version: 1.0.0}\n      left:"),
      project.replaceAll("1.1.0", "2.0.0"),
    ]) expect(() => pnpmRuntime(manifest, changed)).toThrow();
    expect(() => pnpmRuntime({ ...manifest, optionalDependencies: { left: "^1.0.0" } }, lock)).toThrow();
    expect(() => pnpmRuntime({ ...manifest, peerDependencies: { host: "*" } }, lock)).toThrow();
  });
  test("unresolved, ambiguous and unsupported inputs yield no partial graph", () => {
    for (const changed of [
      project.replace("9.0", "8.0"),
      project.replace("shared: 1.0.0", "missing: 1.0.0"),
      project.replace("shared@1.0.0: {}", "different@1.0.0: {}"),
      project.replace("snapshots:", "other:"),
      project.replace("1.1.0", "link:../left"),
      project.replace("1.1.0", "1.1.0(peer@1.0.0)"),
      project.replace("shared: 1.0.0", "shared: alias@1.0.0"),
      project.replace("importers:", "importers:\n  extra: {}"),
      project + "---\n" + project,
      lock + "---\n" + project,
      lock.split("---")[1],
      "invalid: [",
    ]) expect(() => pnpmRuntime(manifest, changed)).toThrow("Unsupported or inconsistent");
  });
});

describe("deps.dev v3 graph", () => {
  test("two paths to a shared node count once", () => {
    expect(depsDev(deps)).toEqual({
      nodes: 4, edges: 4, roots: 1, direct: 2, indirect: 1, distinctVersionKeys: 4,
      unlinkedOrUnknown: 0, incomplete: false, issues: [],
    });
  });
  test("deduplicates exact edges, tolerates cycles and prefers the direct path", () => {
    const nodes = deps.nodes.map(n => ({ ...n }));
    nodes[3].relation = "DIRECT";
    const edges = [...deps.edges, deps.edges[0], { fromNode: 3, toNode: 0 },
      { fromNode: 0, toNode: 0 }, { fromNode: 0, toNode: 3 }];
    expect(depsDev({ nodes, edges })).toMatchObject({
      roots: 1, direct: 3, indirect: 0, edges: 7, incomplete: false,
    });
  });
  test("the same version can occupy multiple node indices", () => {
    const nodes = [...deps.nodes, deps.nodes[3]];
    const edges = [...deps.edges, { fromNode: 2, toNode: 4 }];
    expect(depsDev({ nodes, edges })).toMatchObject({ nodes: 5, distinctVersionKeys: 4, indirect: 2 });
  });
  test("missing edges do not become paths inferred from relation labels", () => {
    expect(depsDev({ nodes: deps.nodes })).toMatchObject({
      roots: 1, direct: 0, indirect: 0, unlinkedOrUnknown: 3, incomplete: true,
    });
    expect(depsDev({ nodes: [], edges: [] })).toMatchObject({ roots: 0, incomplete: true });
  });
  test("does not walk through unknown nodes or coerce edge indices", () => {
    const nodes = [deps.nodes[0], null, deps.nodes[2]];
    const edges = [null, ...[1, "2", -1, 1.5, 99].map(toNode => ({ fromNode: 0, toNode })),
      { fromNode: 1, toNode: 2 }];
    expect(depsDev({ nodes, edges })).toMatchObject({
      edges: 0, direct: 0, unlinkedOrUnknown: 2, issues: ["invalidEdge", "invalidNode", "unlinkedOrUnknown"],
    });
  });
  test("uses the documented first node unless the response contradicts it", () => {
    const onlyKeys = deps.nodes.map(({ versionKey }) => ({ versionKey }));
    expect(depsDev({ ...deps, nodes: onlyKeys }).roots).toBe(1);
    expect(depsDev({ ...deps, nodes: [...deps.nodes, deps.nodes[0]] })).toMatchObject({
      roots: 0, direct: 0, indirect: 0, unlinkedOrUnknown: 5, incomplete: true,
    });
  });
  test("flags contradictory relations and source errors without printing messages", () => {
    const graph = depsDev({ ...deps, error: "private", nodes: deps.nodes.map((n, i) =>
      i === 1 ? { ...n, relation: "INDIRECT", errors: ["private"] } : n) });
    expect(graph.issues).toEqual(["relationMismatch", "sourceError"]);
    expect(JSON.stringify(graph)).not.toContain("private");
  });
});

describe("CycloneDX 1.2", () => {
  test("resolves by bom-ref, keeping two versions and a ref-only leaf", () => {
    expect(cycloneDX(bom)).toEqual({
      nodes: 3, edges: 2, roots: 1, direct: 1, indirect: 1,
      unlinkedOrUnknown: 0, incomplete: false, issues: [],
    });
  });
  test("records cycles, merges identical directed edges and flags repeated declarations", () => {
    const dependencies = [...bom.dependencies, { ref: "root", dependsOn: ["v1", "v1"] },
      { ref: "v2", dependsOn: ["root"] }];
    expect(cycloneDX({ ...bom, dependencies })).toMatchObject({
      edges: 3, direct: 1, indirect: 1, issues: ["duplicateDependencyRow"],
    });
  });
  test("an absent row leaves outgoing dependencies unknown", () => {
    expect(cycloneDX({ ...bom, dependencies: bom.dependencies.slice(0, 2) }))
      .toMatchObject({ indirect: 1, incomplete: true, issues: ["missingDependencyRow"] });
    expect(cycloneDX({ ...bom, dependencies: undefined }))
      .toMatchObject({ direct: 0, indirect: 0, unlinkedOrUnknown: 2, incomplete: true });
  });
  test("no root is inferred from order or a source without incoming edges", () => {
    const result = cycloneDX({ ...bom, metadata: undefined });
    expect(result).toMatchObject({ roots: 0, nodes: 2, direct: 0, indirect: 0, unlinkedOrUnknown: 2 });
    expect(result.issues).toContain("unknownRoot");
  });
  test("ambiguous, missing and dangling references never create links", () => {
    const components = [...bom.components, bom.components[0], { name: "private" }];
    const result = cycloneDX({ ...bom, components });
    expect(result).toMatchObject({ edges: 0, roots: 1, unlinkedOrUnknown: 4, incomplete: true });
    expect(result.issues).toContain("ambiguousRef");
    expect(result.issues).toContain("invalidEdge");
    expect(JSON.stringify(result)).not.toContain("private");
  });
  test("nested declarations alone imply no dependency", () => {
    const result = cycloneDX({ ...bom, components: [{ ...bom.components[0], components: [bom.components[1]] }],
      services: [{ "bom-ref": "isolated" }], dependencies: [...bom.dependencies, { ref: "isolated" }] });
    expect(result).toMatchObject({ nodes: 4, direct: 1, indirect: 1, unlinkedOrUnknown: 1 });
  });
  test("rejects other formats or schema versions", () => {
    expect(() => cycloneDX({ ...bom, specVersion: "1.6" })).toThrow();
    expect(() => cycloneDX({ ...bom, bomFormat: "other" })).toThrow();
  });
});

test("both graph readers agree with the paths in all 512 directed three-node graphs", () => {
  // With three nodes each reachable non-root has a simple path of length one or two.
  const nodes = deps.nodes.slice(0, 3).map(({ versionKey }) => ({ versionKey }));
  const refs = ["root", "v1", "v2"];
  for (let mask = 0; mask < 512; mask++) {
    const links = (i: number, j: number) => Boolean(mask & (1 << (3 * i + j)));
    const direct = Number(links(0, 1)) + Number(links(0, 2));
    const indirect = Number(!links(0, 1) && links(0, 2) && links(2, 1))
      + Number(!links(0, 2) && links(0, 1) && links(1, 2));
    const dependencies = refs.map((ref, i) => ({
      ref, dependsOn: refs.filter((_, j) => links(i, j)),
    }));
    const edges = dependencies.flatMap((d, fromNode) =>
      d.dependsOn.map(ref => ({ fromNode, toNode: refs.indexOf(ref) })));
    const expected = {
      nodes: 3, roots: 1, edges: edges.length, direct, indirect,
      unlinkedOrUnknown: 2 - direct - indirect, incomplete: direct + indirect !== 2,
    };
    expect(cycloneDX({ ...bom, dependencies })).toMatchObject(expected);
    expect(depsDev({ nodes, edges })).toMatchObject(expected);
  }
});

function run(args: string[], stdin = "", entry = "cli.ts") {
  const result = Bun.spawnSync([process.execPath, "run", entry, ...args], {
    cwd: import.meta.dir, stdin: new TextEncoder().encode(stdin),
  });
  return { code: result.exitCode, out: result.stdout.toString(), err: result.stderr.toString() };
}

describe("local interface", () => {
  test("reads local files and stdin, including one of the two pnpm inputs", () => {
    expect(run(["contributors", "examples/contributors.json"])).toEqual(
      run(["contributors", "-"], JSON.stringify(roles)));
    expect(JSON.parse(run(["pnpm", "examples/manifest.json", "-"], lock).out).dependencySnapshots).toBe(3);
  });
  test("no input, identities, parser diagnostics or paths escape on error", () => {
    for (const result of [
      run(["contributors", "-"], '{"private":'),
      run(["pnpm", "examples/manifest.json", "-"], "private: ["),
      run(["cyclonedx", "private-missing.json"]),
      run(["contributors", "https://private.invalid"]),
      run(["__proto__", "-"], "private"),
    ]) {
      expect(result.code).not.toBe(0);
      expect(result.out).toBe("");
      expect(result.err).not.toContain("private");
    }
  });
  test("the network sample refuses unknown URLs, extra arguments and implicit fetches", () => {
    for (const args of [[], ["cli"], ["--fetch", "https://private.invalid"], ["--fetch", "cli", "extra"]]) {
      expect(run(args, "", "public-examples.ts").code).toBe(2);
    }
  });
});
