# 贡献记录与依赖关系的证据

[📚 伊甸园导览](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [追踪一次真实的用词修正](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

贡献记录表能呈现只统计代码贡献时会遗漏的工作。锁文件能显示项目需要哪些软件包。表格中的一行可以涵盖多种角色。仅凭两个软件包之间的关联，还无法得知软件运行时实际发生了什么。

🟡 [一项悬赏任务的五个组成部分](components.md) · 一份涉及 Drips Wave、Drips、EAS、Allo 和 UMA 的提案 · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## 同一个版本，两项观察结果

第一个示例从 [All Contributors CLI 的提交记录 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349) 读取三个文件。软件包清单标明的版本是 **7.2.2**。

| 证据 | 在该版本中观察到的结果 |
| --- | --- |
| [贡献者致谢表](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | 共 106 行，其中 81 行列出了 `code`，其余 25 行没有列出。 |
| [必需的依赖包](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65)和 [pnpm 锁文件](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | 直接依赖包的快照有 6 个，间接依赖包的快照有 26 个。加上根节点，共有 33 个节点和 41 条有向边。 |

从 [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147) 往下追踪。经由 [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) 或 [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) 都能到达 `strip-ansi@7.2.0`。示例会检查两条路径，共享的快照只计一次。

## 在本地运行

在代码仓库根目录下用 Bun 运行（已用 1.3.14 版测试）。无须安装任何软件包。测试使用合成数据，离线运行。

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

可以换成本地文件，或用 `-` 指定其中一个输入流。每条命令会输出一份汇总后的 JSON 报告。本地读取工具不接受网址（URL）、不写入文件，也绝不运行软件包脚本。请勿将私有输入数据纳入版本控制。即使统计数量很小，结合上下文仍可能透露信息。

- **All Contributors。** 将 `.all-contributorsrc` 作为 JSON 读取。每个[标准关键词](https://allcontributors.org/en/project/specification/emoji-key/)在每行只计一次。每行的自定义标签统一归入 `other`，每行也只计一次。同一行可以列出多种角色。缺少 `code` 只说明表中没有列出这一项。如果角色列表格式有误，就会停止生成报告。
- **pnpm。** 读取 `package.json` 和 [v9 版锁文件](https://pnpm.io/lockfile-format)，跳过可选的[引导文档](https://pnpm.io/lockfile)。在唯一的根项目导入项（importer）中，比对必需的依赖包名称与版本说明符，核实解析出的版本，并且只沿 `dependencies` 追踪。排除开发依赖和可选依赖分支。该读取工具支持常规软件包注册中心（registry）的快照，版本号须为稳定的三段式版本。根项目可指定精确版本，或用插入符（caret）或波浪号（tilde）指定版本范围。如果必需的依赖路径上存在目标缺失、声明冲突、别名、工作区链接、对等依赖（peer）或捆绑包（bundled），就会停止生成报告。即使本地文件相互吻合，也无法仅凭这一点证明它们来自同一来源。
- **依赖关系图报告。** 起点和终点都相同的有效有向边只计一次。根节点单独计算。直接路径优先于更长的路径。`roots + direct + indirect + unlinkedOrUnknown = nodes`。当 `incomplete` 为 true 时，表示所提供的数据存在缺漏或冲突。统计数字仍只反映观察到的关联。这些读取工具不会校验源数据的完整结构规范，也无法证明软件包已安装或已使用。

## 可选的公开数据核查

每条命令只会从指定的 HTTPS 来源将数据读入内存，不附带凭据，拒绝重定向，并核对数字是否符合预期。不会发送任何本地输入数据。如果获取失败或结果有变，命令就会以非零状态码退出，不会改用其他版本。

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**独立的 CycloneDX 示例。** [Laravel PHP 演示项目](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json)有 62 个组件，另有根节点。图中有 1 个直接依赖、61 个间接依赖和 113 条边。[1.2 版 JSON 读取工具](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855)以 `metadata.component` 为根节点，使用不重复的 `bom-ref` 值建立关联，并且只根据 `dependencies` 建立边。仅含 ref 字段的行表示该节点是叶节点。如果整行缺失，该节点对其他项目的依赖关系仍然未知。重复的引用仍无法解析。

**旧版 deps.dev 示例。** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies)从根节点开始，通过索引标识节点。**7.2.0** 样本有 34 个节点、33 组不同的 system/name/version 键、6 个直接依赖、27 个间接依赖和 44 条边。核查时，对 7.2.1 和 7.2.2 的请求均返回 HTTP 404。Google 列出的端点预计停用日期为 2027 年 5 月 20 日。已保存的 v3 JSON 仍可离线读取。
