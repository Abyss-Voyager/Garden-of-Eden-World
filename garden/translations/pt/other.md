# Outro pomar, uma expressão curta

[📚 Guia de leitura](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [Uma tabela de horários de trens e um programa de computador](packed.md)

🟡 [Os dois verbetes sobre trens](two.md) · [Encontre o registro original](desk.md)

Em um dicionário, testamos uma expressão curta como alternativa. Essa mesma expressão aparece de fato em [outro dicionário](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). Podemos descobrir o que mudou para quem lê o texto?

## Cubra duas linhas com o dedo

Use sempre as mesmas [24 partes de um teste do OpenCC](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202). Em uma cópia do outro dicionário, escolha quais dos três verbetes ficam visíveis, sem mudar mais nada. C mantém [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). D mantém `運行時間`. E troca `運行時` por `執行時期`. [Os dois últimos se sobrepõem](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128).

| Verbetes visíveis | Acertos em 24 | Resultado da parte 14 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

Comece com CDE. Oculte apenas D. O total continua em 23, mas o resultado muda. Recomece e oculte apenas E. O resultado continua igual. Se você ocultar os dois, o resultado da parte 14 bate com a resposta do gabarito, `執行時間`. O total chega a 24.

Agora comece com os três verbetes ocultos. Mostre apenas D. A parte 5, que fala de um trem (`火车运行时间`), passa a bater com o gabarito. A parte 14 (`运行时间`) deixa de bater. O total continua em 14. De qual frase o leitor precisava?

## O que podemos rastrear?

Todas as datas são de dezembro de 2026, no horário UTC. No dia 20, o verbete `列車運行` aparece no [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) e mais tarde no [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170). No dia 26, foi apresentada [uma proposta sobre trens](https://github.com/BYVoid/OpenCC/pull/1564) no OpenCC. Mais tarde, no mesmo dia, [o opencc-fmmseg substituiu o verbete mais longo](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824) por C e acrescentou D. No dia 27, o OpenCC [incorporou outro verbete](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536), `火車運行`.

Só pelas datas, não dá para saber quem pegou a ideia de quem. Uma [segunda conferência de um livro de registros](desk.md) documenta como a ideia foi usada aqui. Para mostrar que outro grupo se beneficiou, descubra qual era a tarefa desse grupo, o que aconteceu antes e depois e o que mais mudou. ❓ Ainda faltam essas evidências no caso desses leitores.

[Nossa pequena comparação](../../integrations/other-garden.ts) e uma verificação local com o OpenCC 1.1.7 deram os mesmos resultados nas oito linhas. Na verificação local, mantivemos as configurações de `s2twp` como estavam na instalação e só trocamos a tabela de expressões de Taiwan. Não executamos o programa do outro projeto. Este teste mede quantas respostas batem com um único gabarito. Outro gabarito pode inverter o resultado da comparação.

[Exemplos para usar sem internet](../../integrations/other-garden.test.ts) · [Confira os dois arquivos de dados públicos](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
