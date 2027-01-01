# Contribution and dependency evidence

[🌱 Compost · Pending owner review](../compost/README.md)

🚆 [Trace a real word correction](word-check.md) · [繁體中文](火車和程式.md)

A contribution table can show work that a code-only count misses. A lockfile can show which packages a project requires. A row can cover several roles. A link between two packages leaves open what happened when the software ran.

🟡 [Five components for one bounty](../governance/bounties/integrations.md) · A proposal for Drips Wave, Drips, EAS, Allo and UMA · [繁中討論稿](../社區規則/懸賞整合討論.md)

## One revision, two observations

The first example reads three files from [All Contributors CLI at 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349). Its manifest says **7.2.2**.

| Evidence | Observed at that revision |
| --- | --- |
| [Recognition table](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | 106 rows. 81 list `code`. The other 25 omit it. |
| [Required dependencies](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65) and [pnpm lockfile](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | 6 direct and 26 indirect dependency snapshots. Including the root gives 33 nodes and 41 directed edges. |

Follow [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147). Both [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) and [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) lead to `strip-ansi@7.2.0`. The example checks both paths and counts the shared snapshot once.

## Run locally

Run from the repository root with Bun (tested on 1.3.14). No package installation is needed. The fixtures are synthetic. The tests run offline.

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

Substitute local files or use `-` for one input stream. Each command prints one aggregate JSON report. The local reader accepts no URLs, writes no files and never runs package scripts. Keep private inputs outside version control. Small counts can still reveal information in context.

- **All Contributors.** Read `.all-contributorsrc` as JSON. Count each [standard keyword](https://allcontributors.org/en/project/specification/emoji-key/) once per row. Combine custom labels under `other` once per row. Rows may list multiple roles. Missing `code` says only what the table lists. Malformed role lists stop the report.
- **pnpm.** Read `package.json` and [lockfile v9](https://pnpm.io/lockfile-format). Skip the optional [boot document](https://pnpm.io/lockfile). Match required names and specifiers in the sole root importer, verify resolved versions and follow only `dependencies`. Exclude development and optional branches. This reader supports plain registry snapshots with stable three-part versions and exact, caret or tilde root specs. Missing targets, conflicting declarations, aliases, workspace links, peers and bundled packages on the required path stop the report. Matching local files alone cannot prove shared provenance.
- **Graph reports.** Count each valid directed pair once. The root stays separate. A direct path takes priority over longer paths. `roots + direct + indirect + unlinkedOrUnknown = nodes`. A true `incomplete` flags gaps or conflicts in the supplied data. Counts still describe observed links. These readers do not validate the entire source schema or prove installation or use.

## Optional public checks

Each command reads only its fixed HTTPS sources into memory, omits credentials, rejects redirects and checks the expected figures. No local input is sent. A failed fetch or changed result exits nonzero without substituting another version.

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**Independent CycloneDX example.** The [Laravel PHP demo](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json) has 62 components plus the root, 1 direct dependency, 61 indirect dependencies and 113 edges. The [1.2 JSON reader](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855) uses `metadata.component` as the root, unique `bom-ref` values for links and only `dependencies` for edges. A ref-only row declares a leaf. An absent row leaves outgoing dependencies unknown. Duplicate references remain unresolved.

**Legacy deps.dev example.** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies) identifies nodes by index, beginning with the root. The **7.2.0** sample has 34 nodes, 33 distinct system/name/version keys, 6 direct dependencies, 27 indirect dependencies and 44 edges. Requests for 7.2.1 and 7.2.2 returned HTTP 404 during the check. Google lists May 20, 2027 as the endpoint shutdown date. Saved v3 JSON remains readable offline.

## 繁體中文摘要

同一份 7.2.2 提交中，106 筆有 25 筆沒列 `code`，不能據此判斷誰沒寫過程式。鎖定檔另有 32 個必要依賴快照，重複路徑只算一次。名單與依賴圖各自提供查證線索。要確認行為有何改變，還得做對照。預設離線執行，只有明示 `--fetch` 才讀取指定公開範例。Laravel 和舊版 7.2.0 各自獨立。

[What counts as an outcome?](../research/outcomes/README.md) · [繁體中文](../translations/zh-Hant/README.md)
