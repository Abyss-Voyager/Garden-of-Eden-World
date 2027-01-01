// Input strings stay local. Only fixed labels and aggregate counts leave this module.
type Row = Record<string, unknown>;

function record(value: unknown): value is Row {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonempty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function invalid(): never {
  throw new Error("Invalid input");
}

// Exact All Contributors keywords. Custom types may contain private information.
const roles = new Set([
  "a11y", "audio", "blog", "bug", "business", "code", "content", "data",
  "design", "doc", "eventOrganizing", "example", "financial", "fundingFinding",
  "ideas", "infra", "maintenance", "mentoring", "platform", "plugin",
  "projectManagement", "promotion", "question", "research", "review", "security",
  "talk", "test", "tool", "translation", "tutorial", "userTesting", "video",
]);

export function contributors(input: unknown) {
  if (!record(input) || !Array.isArray(input.contributors)) return invalid();
  const counts = new Map<string, number>();
  let withCode = 0;
  for (const row of input.contributors) {
    if (!record(row) || !Array.isArray(row.contributions)) return invalid();
    const listed = new Set<string>();
    for (const role of row.contributions) {
      if (!nonempty(role)) return invalid();
      listed.add(roles.has(role) ? role : "other");
    }
    if (listed.has("code")) withCode++;
    for (const role of listed) counts.set(role, (counts.get(role) ?? 0) + 1);
  }
  const rows = input.contributors.length;
  return {
    rows, withCode, withoutListedCode: rows - withCode,
    roles: Object.fromEntries([...counts].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)),
  };
}

type Issue =
  | "unknownRoot" | "missingGraph" | "invalidNode" | "invalidEdge"
  | "ambiguousRef" | "missingDependencyRow" | "duplicateDependencyRow"
  | "sourceError" | "relationMismatch" | "unlinkedOrUnknown";

class Graph {
  readonly issues = new Set<Issue>();
  readonly next: Set<number>[];

  constructor(nodes: number) {
    this.next = Array.from({ length: nodes }, () => new Set<number>());
  }

  add(from: number | undefined, to: number | undefined) {
    if (from === undefined || to === undefined) this.issues.add("invalidEdge");
    else this.next[from].add(to);
  }

  summary(root: number | undefined, relations?: unknown[]) {
    // Breadth first. A direct edge wins even if another path is longer.
    const nodes = this.next.length;
    const seen = new Set<number>();
    if (root === undefined) this.issues.add("unknownRoot");
    else seen.add(root);
    for (const from of seen) {
      for (const to of this.next[from]) seen.add(to);
    }

    let edges = 0, direct = 0, indirect = 0;
    for (let i = 0; i < nodes; i++) {
      edges += this.next[i].size;
      if (root === undefined || !seen.has(i)) continue;
      const observed = i === root ? "SELF" : this.next[root].has(i) ? "DIRECT" : "INDIRECT";
      if (observed === "DIRECT") direct++;
      if (observed === "INDIRECT") indirect++;
      if (relations?.[i] !== undefined && relations[i] !== observed) {
        this.issues.add("relationMismatch");
      }
    }
    const unlinkedOrUnknown = nodes - seen.size;
    if (unlinkedOrUnknown) this.issues.add("unlinkedOrUnknown");
    return {
      nodes, edges, roots: root === undefined ? 0 : 1, direct, indirect, unlinkedOrUnknown,
      incomplete: this.issues.size > 0, issues: [...this.issues].sort(),
    };
  }
}

export function depsDev(input: unknown) {
  if (!record(input) || !Array.isArray(input.nodes)) return invalid();
  const graph = new Graph(input.nodes.length);
  const versions = new Set<string>();
  const relations: unknown[] = [];
  const valid = new Set<number>();
  if (input.error !== undefined && input.error !== "") graph.issues.add("sourceError");
  for (const [i, node] of input.nodes.entries()) {
    const key = record(node) ? node.versionKey : undefined;
    if (record(node)) {
      relations[i] = node.relation;
      if (node.errors !== undefined && (!Array.isArray(node.errors) || node.errors.length)) {
        graph.issues.add("sourceError");
      }
    }
    if (!record(key) || !nonempty(key.system) || !nonempty(key.name) || !nonempty(key.version)) {
      graph.issues.add("invalidNode");
      continue;
    }
    valid.add(i);
    versions.add(JSON.stringify([key.system, key.name, key.version]));
  }
  const index = (n: unknown) => typeof n === "number" && valid.has(n) ? n : undefined;
  if (!Array.isArray(input.edges)) graph.issues.add("missingGraph");
  else for (const edge of input.edges) {
    if (!record(edge)) graph.issues.add("invalidEdge");
    else graph.add(index(edge.fromNode), index(edge.toNode));
  }
  // The v3 response defines index zero as the root. Conflicting claims are ambiguous.
  const conflict = (relations[0] !== undefined && relations[0] !== "SELF")
    || relations.some((relation, i) => i !== 0 && relation === "SELF");
  const root = conflict ? undefined : index(0);
  return { ...graph.summary(root, relations), distinctVersionKeys: versions.size };
}

export function cycloneDX(input: unknown) {
  if (!record(input) || input.bomFormat !== "CycloneDX" || input.specVersion !== "1.2") {
    return invalid();
  }
  const component = record(input.metadata) ? input.metadata.component : undefined;
  const items: unknown[] = [];
  if (component !== undefined) items.push(component);
  // Containment lists declare nodes. Only dependencies declare edges.
  function collect(list: unknown) {
    if (list === undefined) return;
    if (!Array.isArray(list)) return invalid();
    for (const item of list) items.push(item);
  }
  collect(input.components);
  collect(input.services);
  for (const item of items) {
    if (!record(item)) continue;
    collect(item.components);
    collect(item.services);
  }

  const graph = new Graph(items.length);
  const refs = new Map<string, number | undefined>();
  for (const [i, item] of items.entries()) {
    const ref = record(item) ? item["bom-ref"] : undefined;
    if (!nonempty(ref)) graph.issues.add("invalidNode");
    else if (refs.has(ref)) {
      refs.set(ref, undefined);
      graph.issues.add("ambiguousRef");
    } else refs.set(ref, i);
  }
  const index = (ref: unknown) => nonempty(ref) ? refs.get(ref) : undefined;
  const root = record(component) ? index(component["bom-ref"]) : undefined;
  const declared = new Set<number>();
  if (!Array.isArray(input.dependencies)) graph.issues.add("missingGraph");
  else for (const row of input.dependencies) {
    const from = record(row) ? index(row.ref) : undefined;
    if (!record(row) || from === undefined) {
      graph.issues.add("invalidEdge");
      continue;
    }
    if (declared.has(from)) graph.issues.add("duplicateDependencyRow");
    declared.add(from);
    // A ref-only row is a declared leaf. An absent row has unknown dependencies.
    if (row.dependsOn === undefined) continue;
    if (!Array.isArray(row.dependsOn)) graph.issues.add("invalidEdge");
    else for (const target of row.dependsOn) graph.add(from, index(target));
  }
  if (declared.size < items.length) graph.issues.add("missingDependencyRow");
  return graph.summary(root);
}
