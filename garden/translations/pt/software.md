# Evidências de contribuições e dependências

[📚 Guia de leitura](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [Acompanhe um caso real de correção de uma palavra](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

Uma tabela de contribuições pode revelar trabalhos que passam despercebidos quando se conta apenas o código. Um arquivo que fixa as versões das dependências (lockfile) pode mostrar de quais pacotes o projeto precisa. Uma linha pode registrar várias funções. A ligação entre dois pacotes não revela o que aconteceu durante a execução do software.

🟡 [Cinco componentes para uma recompensa](components.md) · Uma proposta para Drips Wave, Drips, EAS, Allo e UMA · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## Uma versão, duas observações

O primeiro exemplo lê três arquivos do [All Contributors CLI na revisão 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349). O manifesto indica a versão **7.2.2**.

| Evidências | O que se observou nessa versão |
| --- | --- |
| [Tabela de reconhecimento](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | Das 106 linhas, 81 mencionam `code`. As outras 25 não. |
| [Dependências obrigatórias](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65) e [lockfile do pnpm](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | Há 6 registros de versões de dependências diretas e 26 de indiretas. Com a raiz, o grafo tem 33 nós e 41 arestas direcionadas. |

Siga [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147). Tanto [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) quanto [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) levam a `strip-ansi@7.2.0`. O exemplo verifica os dois caminhos e conta o registro de versão compartilhado uma única vez.

## Execute localmente

Execute os comandos na raiz do repositório com o Bun (testado na versão 1.3.14). Não é preciso instalar pacotes. Os dados de teste são fictícios. Os testes funcionam sem conexão com a internet.

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

Substitua os arquivos de exemplo por arquivos locais ou use `-` para um dos fluxos de entrada. Cada comando exibe um relatório consolidado em JSON. O leitor local não aceita URLs, não grava arquivos nem executa scripts de pacotes. Mantenha os dados privados fora do controle de versão. Dependendo do contexto, até contagens pequenas podem revelar informações.

- **All Contributors.** Leia `.all-contributorsrc` como JSON. Conte cada [palavra-chave padrão](https://allcontributors.org/en/project/specification/emoji-key/) apenas uma vez por linha. Agrupe os rótulos personalizados em `other` e conte esse grupo uma vez por linha. Cada linha pode indicar várias funções. A ausência de `code` só informa o que deixou de ser registrado na tabela. Listas de funções com formato inválido interrompem a geração do relatório.
- **pnpm.** Leia `package.json` e o [lockfile v9](https://pnpm.io/lockfile-format). Ignore o [documento de inicialização](https://pnpm.io/lockfile) opcional. Confira os nomes e os especificadores das dependências obrigatórias no único importador da raiz, verifique as versões resolvidas e siga apenas `dependencies`. Exclua os ramos de desenvolvimento e os opcionais. O leitor aceita registros simples de pacotes com versões estáveis de três partes. Na raiz, a versão pode ser especificada de forma exata ou com acento circunflexo ou til. Se o caminho das dependências obrigatórias contiver referências sem destino, declarações conflitantes, nomes alternativos, vínculos com o espaço de trabalho, dependências de pares ou pacotes incorporados, a geração do relatório será interrompida. A correspondência entre arquivos locais, por si só, não comprova que tenham a mesma origem.
- **Relatórios de grafos.** Conte uma única vez cada par válido de origem e destino. A raiz fica separada. Um caminho direto tem prioridade sobre caminhos mais longos. `roots + direct + indirect + unlinkedOrUnknown = nodes`. Se `incomplete` for verdadeiro, há lacunas ou conflitos nos dados fornecidos. As contagens continuam descrevendo os vínculos observados. Esses leitores não validam todo o esquema dos dados de origem nem comprovam a instalação ou o uso dos pacotes.

## Verificações públicas opcionais

Cada comando carrega na memória apenas os dados das fontes HTTPS predefinidas, sem enviar credenciais. Ele rejeita redirecionamentos e confere os valores esperados. Nenhum dado de entrada local é enviado. Se a consulta falhar ou o resultado mudar, o comando termina com um código diferente de zero, sem recorrer a outra versão.

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**Exemplo independente com CycloneDX.** A [demonstração de Laravel em PHP](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json) tem 62 componentes além da raiz, 1 dependência direta, 61 dependências indiretas e 113 arestas. O [leitor de JSON 1.2](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855) usa `metadata.component` como raiz, valores únicos de `bom-ref` para estabelecer os vínculos e apenas `dependencies` para definir as arestas. Uma linha que contém apenas a referência declara um nó folha. Quando falta a linha, não se sabe de quais outros componentes aquele nó depende. As referências duplicadas ficam sem resolução.

**Exemplo com a versão antiga do deps.dev.** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies) identifica os nós pelo índice, a partir da raiz. A amostra da versão **7.2.0** tem 34 nós, 33 combinações distintas de sistema/nome/versão, 6 dependências diretas, 27 dependências indiretas e 44 arestas. Durante a verificação, as consultas às versões 7.2.1 e 7.2.2 retornaram HTTP 404. O Google indica 20 de maio de 2027 como a data de desativação desse ponto de acesso. Ainda é possível ler offline os arquivos JSON da versão v3 que foram salvos.
