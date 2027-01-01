// A deliberately small reader for required dependencies in a pnpm v9 root importer.
type Row = Record<string, unknown>;

function unsupported(): never {
  throw new Error("Unsupported or inconsistent pnpm input");
}

function map(value: unknown): Row {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return unsupported();
  return value as Row;
}

function importer(doc: Row) {
  const importers = map(doc.importers);
  if (doc.lockfileVersion !== "9.0" || Object.keys(importers).length !== 1) return unsupported();
  return map(importers["."]);
}

function projectDocument(yaml: string) {
  let parsed: unknown;
  try {
    parsed = Bun.YAML.parse(yaml);
  } catch {
    return unsupported();
  }
  const documents = Array.isArray(parsed) ? parsed : [parsed];
  if (documents.length === 2) {
    const boot = importer(map(documents[0]));
    const keys = Object.keys(boot);
    if (!keys.length || keys.some(k => k !== "configDependencies" && k !== "packageManagerDependencies")) {
      return unsupported();
    }
    for (const key of keys) map(boot[key]);
  } else if (documents.length !== 1) return unsupported();
  return map(documents.at(-1));
}

const packageName = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/;
const release = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/;

function key(name: string, version: unknown) {
  if (!packageName.test(name) || typeof version !== "string" || !release.test(version)) {
    return unsupported();
  }
  return name + "@" + version;
}

function requirePlainDependencies(pkg: Row) {
  if (pkg.peerDependencies !== undefined || pkg.bundledDependencies !== undefined ||
      pkg.bundleDependencies !== undefined) return unsupported();
}

function checkOptional(group: Row, name: string) {
  if (group.optionalDependencies !== undefined && Object.hasOwn(map(group.optionalDependencies), name)) {
    return unsupported();
  }
}

export function pnpmRuntime(
  manifest: unknown,
  yaml: string,
  expectedPaths: readonly (readonly string[])[] = [],
) {
  const pkg = map(manifest);
  if (typeof pkg.name !== "string") return unsupported();
  key(pkg.name, pkg.version);
  requirePlainDependencies(pkg);
  const doc = projectDocument(yaml);
  const root = importer(doc);
  if ("configDependencies" in root || "packageManagerDependencies" in root) return unsupported();
  const requested = map(pkg.dependencies);
  const locked = map(root.dependencies);
  const packages = map(doc.packages);
  const snapshots = map(doc.snapshots);
  const direct = new Set<string>();
  if (Object.keys(requested).length !== Object.keys(locked).length) return unsupported();
  for (const [name, spec] of Object.entries(requested)) {
    if (!Object.hasOwn(locked, name) || typeof spec !== "string" ||
        !release.test(spec.replace(/^[~^]/, ""))) return unsupported();
    const entry = map(locked[name]);
    const target = key(name, entry.version);
    if (entry.specifier !== spec || !Bun.semver.satisfies(entry.version as string, spec)) {
      return unsupported();
    }
    checkOptional(pkg, name);
    checkOptional(root, name);
    direct.add(target);
  }

  // Appending to a Map during iteration visits each newly reached snapshot once.
  // The empty key represents the root and cannot collide with a package key.
  const links = new Map<string, Set<string>>([["", direct]]);
  let edges = 0;
  for (const targets of links.values()) {
    edges += targets.size;
    for (const target of targets) {
      if (links.has(target)) continue;
      if (!Object.hasOwn(packages, target) || !Object.hasOwn(snapshots, target)) return unsupported();
      requirePlainDependencies(map(packages[target]));
      const snapshot = map(snapshots[target]);
      if (snapshot.optional === true) return unsupported();
      const next = new Set<string>();
      if (snapshot.dependencies !== undefined) {
        for (const [name, version] of Object.entries(map(snapshot.dependencies))) {
          checkOptional(snapshot, name);
          next.add(key(name, version));
        }
      }
      links.set(target, next);
    }
  }
  // Optional assertions for the pinned public example. Never print the path or keys.
  for (const path of expectedPaths) {
    let from = "";
    for (const to of path) {
      if (!links.get(from)?.has(to)) return unsupported();
      from = to;
    }
  }
  const dependencySnapshots = links.size - 1;
  return {
    roots: 1, nodes: links.size, edges, dependencySnapshots,
    direct: direct.size, indirect: dependencySnapshots - direct.size,
  };
}
