// Network access lives only in this explicit, fixed-source smoke test.
import { pnpmRuntime } from "./pnpm";
import { contributors, cycloneDX, depsDev } from "./summarize";

const cli = "https://raw.githubusercontent.com/all-contributors/cli/888f3a1020c8a96256bddd7227b0235d9f7d8349/";
const urls = {
  roles: cli + ".all-contributorsrc",
  manifest: cli + "package.json",
  lock: cli + "pnpm-lock.yaml",
  cyclonedx: "https://raw.githubusercontent.com/CycloneDX/bom-examples/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json",
  legacy: "https://api.deps.dev/v3/systems/npm/packages/%40all-contributors%2Fcli/versions/7.2.0:dependencies",
};

async function read(key: keyof typeof urls) {
  const response = await fetch(urls[key], {
    redirect: "error", credentials: "omit", signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error("Example unavailable");
  return response.text();
}

function verify(ok: boolean) {
  if (!ok) throw new Error("Unexpected example");
}

async function snapshot() {
  const [rows, manifest, yaml] = await Promise.all([read("roles"), read("manifest"), read("lock")]);
  const pkg = JSON.parse(manifest);
  verify(pkg.name === "@all-contributors/cli" && pkg.version === "7.2.2");
  const roles = contributors(JSON.parse(rows));
  const runtime = pnpmRuntime(pkg, yaml, [
    ["yargs@18.2.1", "cliui@9.0.1", "strip-ansi@7.2.0"],
    ["yargs@18.2.1", "string-width@8.3.0", "strip-ansi@7.2.0"],
  ]);
  verify(roles.rows === 106 && roles.withCode === 81 && roles.withoutListedCode === 25);
  verify(runtime.direct === 6 && runtime.indirect === 26 && runtime.edges === 41);
  return { example: "cli-7.2.2", contributors: roles, requiredRuntime: runtime };
}

async function bom() {
  const data = JSON.parse(await read("cyclonedx"));
  const report = cycloneDX(data);
  verify(data.components.length === 62 && report.nodes === 63 && report.edges === 113
    && report.direct === 1 && report.indirect === 61 && !report.incomplete);
  return { example: "laravel-demo-cyclonedx-1.2", graph: report };
}

async function legacy() {
  const data = JSON.parse(await read("legacy"));
  const root = data.nodes[0].versionKey;
  verify(root.system === "NPM" && root.name === "@all-contributors/cli" && root.version === "7.2.0");
  const report = depsDev(data);
  verify(report.nodes === 34 && report.edges === 44 && report.distinctVersionKeys === 33
    && report.direct === 6 && report.indirect === 27 && !report.incomplete);
  return { example: "legacy-deps-dev-cli-7.2.0", graph: report };
}

if (import.meta.main) {
  const samples = { cli: snapshot, cyclonedx: bom, "deps-dev": legacy };
  const [flag, name, ...extra] = Bun.argv.slice(2);
  if (flag !== "--fetch" || !Object.hasOwn(samples, name) || extra.length) {
    console.error("Usage: bun run integrations/public-examples.ts --fetch <cli|cyclonedx|deps-dev>");
    process.exitCode = 2;
  } else {
    try {
      console.log(JSON.stringify(await samples[name as keyof typeof samples]()));
    } catch {
      console.error("The selected public example is unavailable or differs from the documented sample.");
      process.exitCode = 1;
    }
  }
}
