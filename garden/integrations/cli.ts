import { readFile } from "node:fs/promises";
import { pnpmRuntime } from "./pnpm";
import { contributors, cycloneDX, depsDev } from "./summarize";

const formats = { contributors, "deps-dev": depsDev, cyclonedx: cycloneDX };
const [format, ...sources] = Bun.argv.slice(2);
const local = (path: string) => path.length > 0 && !/^(?:[a-z][a-z\d+.-]*:|[\\/]{2})/i.test(path);
if ((format === "pnpm" ? sources.length !== 2 : !Object.hasOwn(formats, format) || sources.length !== 1)
    || !sources.every(local) || sources.filter(path => path === "-").length > 1) {
  console.error("Usage: bun run integrations/cli.ts <contributors|deps-dev|cyclonedx> <local-file|->");
  console.error("       bun run integrations/cli.ts pnpm <manifest|-> <lockfile|->");
  process.exitCode = 2;
} else {
  try {
    const [first, second] = await Promise.all(sources.map(path =>
      path === "-" ? Bun.stdin.text() : readFile(path, "utf8")));
    const input: unknown = JSON.parse(first);
    const report = format === "pnpm"
      ? pnpmRuntime(input, second)
      : formats[format as keyof typeof formats](input);
    console.log(JSON.stringify(report));
  } catch {
    // Parser, filesystem and validation errors can expose raw data and paths.
    console.error("Cannot read this input as the selected format or verify its consistency.");
    process.exitCode = 1;
  }
}
