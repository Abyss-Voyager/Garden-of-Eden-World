# Duas correções, um trem

[📚 Guia de leitura](guide.md) · [English](../../integrations/two-entries.md) · [🌐 15](../README.md)

↪ [Outro pomar, uma expressão curta](other.md)

**🟡 Aplique dois testes diferentes às mesmas mudanças** · [繁體中文](../../integrations/兩行詞.md) · [A primeira correção](phrases.md) · [Quem escreveu o teste?](credit.md)

As duas palavras em chinês se referem a trens. A [primeira mudança](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) preserva `列車運行` (A). A [mudança posterior](https://github.com/BYVoid/OpenCC/commit/a5180266ceec7881fa10e487d4c49f513ba80d9f) preserva `火車運行` (B). O que acontece se avaliarmos as duas com o teste anterior?

| Entradas ativas em uma cópia | [13 partes do teste anterior](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) | [24 partes do teste posterior](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) | A frase do teste posterior está toda correta? |
| --- | ---: | ---: | --- |
| Nenhuma | 11 | 14 | ❌ |
| Somente A | 13 | 16 | ❌ |
| Somente B | 11 | 22 | ❌ |
| As duas | 13 | 24 | ✅ |

O teste anterior não verifica B. No teste mais longo, só A corrige as partes 1 e 2. Só B corrige as partes de 4 a 11. As outras 14 já estavam certas. Uma pequena diferença no teste muda o que conseguimos perceber do trabalho feito.

## O que contamos?

Experimente incluir primeiro A e depois B. Recomece e inverta a ordem. Calcule a média do que cada entrada acrescenta nas duas ordens.

| Pergunta | Quanto A acrescenta em média | Quanto B acrescenta em média |
| --- | ---: | ---: |
| Quantas partes a mais passam no teste anterior? | 2 | 0 |
| Quantas a mais passam no teste posterior? | 2 | 8 |
| A frase inteira passa no teste posterior? Conte 1 se passar. | 1/2 | 1/2 |

Na última linha, é sempre a segunda entrada que completa a frase, independentemente da ordem. Cada entrada fica em segundo lugar uma vez. Contar mais exemplos da mesma expressão pode aumentar o peso que ela parece ter. Esses números mostram os efeitos em um teste nas condições descritas. Eles não determinam a cota de cada pessoa, quantas pessoas foram beneficiadas nem quantos resultados distintos houve.

## O que mostram as versões mais antigas

Avaliamos sempre as mesmas 24 partes. [Uma versão do dicionário de outubro](https://github.com/BYVoid/OpenCC/blob/bcf847cf3fbd79c74779567f9a491ea8ab878183/data/dictionary/TWPhrases.txt#L734) acertou 14. Logo [antes de A](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786), eram 14 acertos. Depois de A, eram 16. Logo [antes de B](https://github.com/BYVoid/OpenCC/blob/7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2/data/dictionary/TWPhrases.txt#L138), eram 16 e, depois de B, 24. As partes que falharam foram as mesmas nas duas avaliações com 14 acertos e também nas duas com 16. Outras entradas mudaram entre as duas correções. Essas versões não provam que as expressões nunca tivessem funcionado antes.

A tabela do início usa apenas o [dicionário depois de B](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536). Omitimos algumas entradas só na cópia em memória. A combinação em que só B está ativa é hipotética. Também testamos as 24 partes com uma instalação do OpenCC 1.1.7 e os mesmos dicionários de texto. Os acertos e os erros coincidiram. O programa e a [comparação simplificada](../../integrations/two-entries.ts) usam o mesmo teste e o mesmo texto esperado.

<details>
<summary>Repita a comparação</summary>

O primeiro comando usa exemplos de controle fictícios e locais. O segundo confere sete arquivos públicos de dados em versões específicas. Ele reproduz este caso em um único sentido de conversão, sem instalar nem executar o projeto original.

```sh
bun test ./integrations/two-entries.test.ts
bun run integrations/two-entries.ts --fetch
```

</details>

❓ Antes de começar o trabalho, o que precisa aparecer corretamente no texto para quem pediu ajuda? O que deve continuar funcionando depois da mudança?

## 🟡 E se outra linha puder fazer as duas tarefas?

Só em uma cópia, acrescente uma entrada mais curta, C, com o texto `車運行`. Ela não constava do dicionário testado. Inventamos essa alternativa para o exercício, sem sugerir que o projeto deva adotá-la.

| Com o teste posterior | A | B | C |
| --- | ---: | ---: | ---: |
| Comece com as três entradas. Ao retirar uma delas, quantas partes deixam de ficar corretas? | 0 | 0 | 0 |
| Média de acertos adicionais nas seis ordens possíveis de inclusão | 1 | 4 | 5 |
| Ganho médio quando só conta a frase inteira correta | 1/6 | 1/6 | 4/6 |

Com C sozinha, todas as 24 partes ficam corretas. Com A e B juntas, também. Nas seis ordens possíveis, C completa a frase quatro vezes. A e B completam a frase uma vez cada. Mudar as alternativas disponíveis altera esses números, mesmo quando a frase final fica igual. C não existia no trabalho original. Inventá-la depois não dá direito a crédito pelo trabalho feito na época.

Dos 323 casos no [arquivo posterior](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json), 117 têm resposta para esse sentido de conversão. Nenhum dos outros 116 textos de entrada contém a expressão mais curta, seja em chinês tradicional ou simplificado. Para cada um desses 116 textos, o programa local produziu o mesmo resultado nas oito combinações. Só 65 resultados coincidiram com as respostas fornecidas. Usamos a versão local 1.1.7 com um dicionário regional mais recente e mantivemos as demais etapas. Não identificamos a causa das outras 51 diferenças.

Execute `bun run integrations/substitute.ts --fetch` para testar as [oito combinações e fazer a busca literal](../../integrations/substitute.ts). O comando usa a comparação simplificada e dois arquivos públicos. Fizemos o teste local com o programa completo à parte. O [último exercício](../../integrations/two-entries.test.ts) mostra por que cada exemplo novo precisa de evidências próprias para justificar a resposta esperada.

[Quais respostas mudaram quando trocamos outros dicionários?](changes.md) Em uma das comparações com os mesmos 116 textos de entrada, 29 resultados passaram a coincidir com o esperado e quatro que antes coincidiam deixaram de coincidir.
