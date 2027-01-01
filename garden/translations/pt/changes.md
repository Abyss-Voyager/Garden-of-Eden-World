# Quatro mudanças e quatro respostas que deixaram de coincidir com o esperado

[🌱 Compostagem · Aguarda revisão do dono do jardim](../../compost/README.md) · [🔴 A · Mesmo teste reutilizado](../../compost/inbox/2026-12-31/review.md#a)

[📚 Guia de leitura](guide.md) · [English](../../integrations/changes.md) · [🌐 15](../README.md)

**🟡 Uma comparação local** · [繁體中文](../../integrations/答對更多以後.md) · [O trem](two.md) · [Consultar as linhas](../../integrations/examples/changes.csv)

**Antes, 65 respostas coincidiam com o esperado. Depois, 90. Todas as que coincidiam antes continuaram a coincidir?**

Aqui, “antes” se refere a `base`, a primeira configuração que mistura versões. Na instalação sem alterações, 31 respostas coincidiram com o esperado. Comparamos os três pontos de partida mais adiante.

<details>
<summary>Veja as linhas 3, 17, 60 e 113</summary>

Essas quatro respostas coincidiam com o esperado antes e deixaram de coincidir depois. Outras 29 fizeram o caminho inverso. O total aumentou em 25. Procure os quatro números na primeira coluna, `eligible_row`. Cada linha representa um caso de teste nesta comparação. Ela não informa quantas pessoas usam a expressão.

| Entre os outros 116 casos | Coincidiu depois | Não coincidiu depois |
| --- | ---: | ---: |
| Coincidiu antes | 61 | 4 |
| Não coincidiu antes | 29 | 22 |

Dos 22 casos em que o resultado continuou diferente do esperado, cinco passaram a dar outra resposta. Os outros 17 mantiveram a mesma resposta de antes.

</details>

## A mesma mudança pode ajudar e prejudicar?

Escolha uma frase em chinês. Primeiro, decida onde separá-la em palavras (`S`). Depois, procure as expressões no dicionário (`P`). As duas etapas consultam o mesmo arquivo em momentos diferentes. Experimente mudar os dados de uma etapa por vez.

| Correspondências entre as 116 respostas | Busca de expressões na versão anterior | Busca de expressões na versão posterior |
| --- | ---: | ---: |
| Separação em palavras na versão anterior | 65 | 78 |
| Separação em palavras na versão posterior | 64 | 85 |

Se mudarmos apenas a separação em palavras, perdemos uma correspondência. Se a busca de expressões já usar a versão posterior, a mesma mudança acrescenta sete. Esse padrão de perda e ganho se mantém quando variamos as outras duas configurações, a conversão de caracteres (`C`) e as variantes regionais (`V`). Com as quatro mudanças juntas, chegamos a 90 correspondências.

🟡 Experimente aplicar as quatro mudanças em todas as ordens possíveis. Nas 24 ordens, as variações médias são de 3, 18, 1,5 e 2,5 correspondências, na sequência `S P C V`. Se trocarmos o arquivo compartilhado uma única vez para as duas etapas ao mesmo tempo, restam seis ordens possíveis. As médias passam a ser 21, 1,5 e 2,5. Nos dois cálculos, a soma é 25. Um arquivo, uma etapa e uma pessoa são coisas diferentes. Esses números não determinam o pagamento nem a classificação de ninguém.

## O que verificamos

Usamos os 117 casos com resultado esperado para `s2twp` entre os 323 da [versão especificada do arquivo de teste](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json). Deixamos de lado a pergunta sobre o trem que motivou esta análise. A resposta a ela coincidiu com o esperado nas 16 combinações. É a linha 88 entre as 117 selecionadas e a linha 268 na lista completa. As duas contagens começam em 1.

[Refaça a contagem das observações salvas](../../integrations/changes.test.ts) com `bun test ./integrations/changes.test.ts`. Isso confere apenas os números. Em `base`, as quatro etapas usam os arquivos anteriores. As colunas seguintes indicam quais mudanças foram aplicadas. Os rótulos comparam o resultado tanto com a resposta fornecida quanto com o resultado de referência.

| Rótulo | Significado |
| --- | --- |
| `pass` | Continua a coincidir com o esperado |
| `loss` | Coincidia antes e deixou de coincidir |
| `gain` | Não coincidia antes e passou a coincidir |
| `miss` | Mesmo texto, ainda diferente do esperado |
| `other` | Outro texto, ainda diferente do esperado |

<details>
<summary>Como obtivemos os resultados</summary>

Mantivemos a versão instalada do OpenCC 1.1.7 e a [ordem de conversão anterior](https://github.com/BYVoid/OpenCC/blob/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/config/s2twp.json). Comparamos os arquivos de texto da versão [1.1.7](https://github.com/BYVoid/OpenCC/tree/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/dictionary) com os [da versão posterior](https://github.com/BYVoid/OpenCC/tree/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary). Variamos `STPhrases` tanto na separação em palavras quanto na busca de expressões. Nas outras etapas, variamos `STCharacters` e `TWVariants`. Usamos sempre a versão posterior de `TWPhrases`, com as duas entradas referentes a trens.

Para cada uma das 16 combinações, leia as linhas do dicionário em UTF-8. Ignore as linhas em branco e os comentários que começam com `#`. Converta o texto de entrada inteiro e confira se o resultado é exatamente igual ao texto esperado. Mantenha os casos na ordem em que aparecem no arquivo. A [lista de entradas](../../integrations/examples/dictionary-inputs.csv) informa as versões e as impressões digitais dos arquivos. Em uma segunda verificação, substituímos os arquivos de texto anteriores pelos dicionários instalados. Os resultados das duas configurações coincidiram nas 1 872 comparações.

Misturamos versões de propósito. A [configuração posterior](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/config/s2twp.json) inclui outros dicionários e usa etapas de processamento diferentes. Não executamos essa versão nem avaliamos a qualidade linguística em geral. A simples coincidência com o texto fornecido não prova que a redação esteja correta.

</details>

❓ Qual das quatro respostas que deixaram de coincidir com o esperado mudaria sua decisão? Dê um exemplo em que o texto antigo faça diferença.

## O que aconteceu quando colocamos as entradas antigas de volta?

🟡 **Nossa previsão não se confirmou.** Depois de identificar as quatro perdas, salvamos um [plano](../../integrations/examples/return-plan.json) em `615dfee`. Esperávamos recuperar as quatro sem perder nenhuma das 90 correspondências. Usamos as mesmas perguntas de novo.

Comece com `SPCV`. Mantenha todas as entradas da versão posterior. Acrescente uma única chave ausente (`二极管`, da linha 3) ou todas as 713 chaves ausentes que constavam da versão anterior de `STPhrases`, sempre com os valores antigos. Altere apenas as etapas selecionadas. Avalie [os seis testes](../../integrations/examples/return-data.csv) usando as 90 correspondências como referência. Deixe o exemplo do trem de lado como antes. A resposta sobre o trem continuou a coincidir com o esperado em todos os testes.

| Teste | Correspondências entre as 116 respostas | Linhas que passaram a coincidir | Linhas que deixaram de coincidir |
| --- | ---: | --- | --- |
| `one-S` | 91 | 3 | — |
| `one-P` | 90 | — | — |
| `one-SP` | 91 | 3 | — |
| `all-S` | 92 | 3, 17 | — |
| `all-P` | 89 | 113 | 44, 45 |
| `all-SP` | 91 | 3, 17, 60, 113 | 44, 45, 57 |

O último teste recuperou as quatro correspondências perdidas, mas perdeu três que havíamos ganhado antes. Se olhássemos só o total final, veríamos uma correspondência a mais. Se olhássemos só os quatro casos selecionados, não veríamos nenhuma das três perdas.

## Qual mudança protegeu o que já funcionava?

Nas 16 combinações iniciais, as respostas das linhas 67 e 80 também deixaram de coincidir com o esperado em algumas etapas intermediárias. As duas voltaram a coincidir no final. Nas mesmas 24 ordens possíveis, podemos acompanhar duas mudanças separadamente. A primeira coluna numérica acompanha as 51 respostas que inicialmente divergiam do esperado. A segunda acompanha as 65 que coincidiam. Cada número indica quanto a contagem varia, em média, quando se aplica aquela mudança.

| Mudança | Novas correspondências | Correspondências iniciais perdidas | Variação líquida |
| --- | ---: | ---: | ---: |
| `S` | 5,5 | 2,5 | 3 |
| `P` | 18,5 | 0,5 | 18 |
| `C` | 2 | 0,5 | 1,5 |
| `V` | 3 | 0,5 | 2,5 |

## Os quatro casos também falharam no teste do projeto original?

O ponto de partida faz diferença. Com seus próprios dicionários, o [pacote 1.1.7 instalado](../../integrations/examples/installed.csv) produziu resultados iguais a 31 das 116 respostas esperadas na versão posterior. Das linhas 3, 17, 60 e 113, só a linha 3 coincidiu. A resposta sobre o trem ficou diferente do esperado. Nossa configuração mista de referência, com 65 correspondências, já usava um dicionário regional mais recente.

Na versão posterior, o [teste do projeto original](https://github.com/BYVoid/OpenCC/actions/runs/52046185307/job/160926248541) registrou aprovação para `CommandLineConvertTest.ConvertFromJson`. O [código do teste](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/CommandLineConvertTest.cpp#L308-L392) lê os textos esperados para cada configuração, executa o conversor com `--include-tofu-risk-dictionaries`, compara as linhas uma a uma e confere o número de linhas. Os quatro casos constam do arquivo. Isso indica que os resultados dos quatro coincidiram com o esperado naquele teste. Só vimos o resultado do conjunto. Não tivemos acesso aos textos individuais das respostas nem repetimos o teste localmente com aquela compilação.

A [compilação](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/CMakeLists.txt#L137-L157) gera um dicionário adicional a partir de expressões regionais. A configuração posterior o usa nas duas etapas. Como várias coisas mudaram, o resultado do teste, por si só, não revela qual mudança fez uma resposta específica coincidir com o esperado.

❓ Se um teste preserva mais usos antigos e outro corrige mais exemplos entre os que motivaram a análise, para quais usos ainda precisamos de um exemplo fornecido por um leitor?

## Um resultado final, três pontos de partida

Mantenha o resultado de `all-SP` fixo em 91. Cubra a primeira coluna e tente responder à pergunta “Quantas correspondências perdemos?”

| Ponto de partida | Ganhos | Perdas |
| --- | ---: | ---: |
| Instalação sem alterações, 31 correspondências | 60 | 0 |
| `base`, 65 correspondências | 26 | 0 |
| `SPCV`, 90 correspondências | 4 | 3 |

Já `all-S` termina com 92 correspondências. Preserva todas as 31 da instalação sem alterações e todas as 90 de `SPCV`. Nas linhas 60 e 113, perde as correspondências de `base`. O teste do projeto original usou uma opção definida explicitamente. Ainda é preciso verificar à parte o que o leitor vê com as configurações padrão de uma instalação mais recente.
