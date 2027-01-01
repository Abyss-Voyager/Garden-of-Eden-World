# O que um total pode esconder

[📚 Guia de leitura](guide.md) · [English](../../research/conditions/cross-check.md) · [🌐 15](../README.md)

↪ [Trocar duas linhas de lugar pode mudar a parcela de alguém?](replay.md)

[繁體中文](../../research/conditions/總數少說了什麼.md) · [A primeira comparação](recount.md) · [Fontes do estudo](catalog.md)

**Um problema a menos e mais dinheiro. Será que a ausência de uma única linha explica as duas diferenças?**

## 1 · Conte os problemas e as ofertas separadamente

A coluna de valores soma as ofertas. “Paga” é a classificação que o grupo de pesquisa deu a uma issue, ou seja, a um problema registrado. Esta tabela não contém recibos de pagamento.

| Registros do Bountysource | Issues registradas | Recompensas oferecidas | Valor oferecido em USD |
| --- | ---: | ---: | ---: |
| Encerradas e pagas | 1 508 | 2 402 | 218 624 |
| Abertas no momento da verificação | 1 308 | 2 125 | 146 435 |
| Encerradas e não pagas | 692 | ? | 41 856 |
| Soma dos três grupos | 3 508 | ? | 406 915 |
| Artigo, tabela 2 | 3 509 | 5 445 | 406 425 |

<details>
<summary>É possível fazer os dois totais coincidirem?</summary>

Contamos as issues distintas no [arquivo de dados](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv), agrupando `I_B_cnt` e `I_B_total_value` por `Label`. Isso cobre apenas as duas primeiras linhas. A terceira vem da [figura 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) e da [seção 8.1](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12).

Em comparação com a [tabela 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5), os três grupos somados têm **uma issue a menos e 490 dólares a mais**. Acrescentar uma única issue com valor igual ou superior a zero não resolve as duas diferenças. Faltam as linhas do grupo ausente e a conciliação dos dados entre as versões. Uma mesma issue pode ter uma segunda oferta de recompensa.

</details>

## 2 · O arredondamento pode explicar 0,04 a mais?

Os valores das [303 propostas exibidas](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) somam 500 000,04 OP. O [orçamento](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79) é de 500 000 OP. Há 220 propostas de valor zero, 8 no limite de 25 000 e outras 75 com valores positivos. Por padrão, o [programa que calcula a distribuição](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78) arredonda cada linha para duas casas decimais. O [código que o chama](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89) mantém essa configuração.

🟡 Imagine três listas diferentes logo antes do arredondamento. Comece pelos valores exibidos. Altere apenas alguns dos primeiros valores entre os 75, na ordem em que aparecem no arquivo. Antes do arredondamento, cada lista fictícia soma 500 000.

| O que subtrair | Depois do arredondamento | Linhas que diferem do que aparece na tela |
| --- | ---: | ---: |
| 0,001 de cada um dos primeiros 40 valores | 500 000,04 | 0 |
| 0,004 de cada um dos primeiros 10 valores | 500 000,04 | 0 |
| 0,01 de cada um dos primeiros 4 valores | 500 000,00 | 4 |

Depois do arredondamento, duas das listas fictícias reproduzem todas as linhas exibidas. Essa é uma explicação possível. Só com os [arquivos que mostram os resultados](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241), não dá para saber quais eram os valores anteriores, qual execução exata gerou os resultados ou quanto alguém recebeu.

🟡 **E se o total fosse diferente antes do arredondamento?** Nos três primeiros testes, subtraímos de propósito um total de 0,04. Agora, deixe cada um dos 75 valores aumentar ou diminuir até 0,004, um milésimo por vez. Mantenha as outras linhas sem alterações. Os mesmos valores exibidos são compatíveis com **601 totais diferentes**, de 499 999,740 a 500 000,340. Por exemplo, ao somar 0,004 a 10 dos 75 valores, obtemos 500 000,08 antes do arredondamento. Conferimos todos os totais nesse intervalo limitado. Isso não indica quais listas o processo de distribuição poderia de fato gerar.

## 3 · O mesmo domicílio atendeu aos três critérios?

🟡 Em outro pomar, verificamos o acesso à água, o horário de abastecimento e a qualidade da água. Os lados leste e oeste têm o mesmo número de talhões.

| Local | Acesso | Horário de abastecimento | Qualidade | Menor valor da linha |
| --- | ---: | ---: | ---: | ---: |
| Leste | 90% | 60% | 90% | 60% |
| Oeste | 60% | 90% | 90% | 60% |
| Média de cada coluna calculada primeiro | 75% | 75% | 90% | 75% |

Primeiro, escolha o menor número de cada linha e calcule a média dos dois resultados. Você obtém **60%**. Agora, calcule primeiro a média de cada coluna e escolha a menor delas. Você obtém **75%**. Nenhum dos dois resultados revela quais talhões atenderam aos três critérios ao mesmo tempo.

Na [tabela 2 de outro estudo sobre água potável](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/), 25 dos 27 levantamentos apresentaram dados para os três critérios. Dois omitiram a disponibilidade. Em cada uma dessas 25 linhas, o menor dos índices nacionais ficou acima da estimativa calculada por domicílio. As diferenças entre as estimativas publicadas variaram de 0,9 a 20 pontos percentuais. Em 9 linhas, até o tamanho da amostra foi diferente entre as duas estimativas.

Comparamos os valores publicados. O [estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/) atribui pesos aos dados da amostra. Não recalculamos as estimativas agregadas, não testamos a significância estatística nem tiramos conclusões sobre quem tinha acesso à água no [levantamento feito à parte na Índia](recount.md).

## Faça as verificações

A leitura do código mostra em que etapa o programa de distribuição arredonda os valores. A verificação pública abaixo usa os resultados e as configurações publicados, sem executar esse programa. Os testes sem conexão usam linhas fictícias e números transcritos do artigo.

Na pasta principal do projeto, execute `bun test ./research/conditions/cross-check.test.ts` para testar os [exemplos sem conexão](../../research/conditions/cross-check.test.ts). A [verificação pública](../../research/conditions/cross-check.ts) é opcional e lê quatro arquivos pela rede. Ela confere os três arquivos de entrada nas versões indicadas e os números selecionados na tabela do levantamento. Os números citados do artigo sobre recompensas ainda precisam ser conferidos na página original.

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ Se você pudesse pedir mais um registro, escolheria a lista de issues, os valores antes do arredondamento ou as observações de cada talhão? A que pergunta esse registro daria resposta?
