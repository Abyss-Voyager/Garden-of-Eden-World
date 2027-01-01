# A mesma pergunta, duas respostas

[🌱 Compostagem · Aguarda revisão do dono do jardim](../../compost/README.md) · [🔴 B · Perguntas repetidas ao mesmo modelo](../../compost/inbox/2026-12-31/review.md#b)

[📚 Guia de leitura](guide.md) · [English](../../research/outcomes/replay/languages/results.md) · [🌐 15](../README.md)

↪ [Os últimos 30 chegaram?](followup.md)

**🟡 Experimento local de leitura** · [Experimente primeiro os oito casos](quiz.md) · [繁體中文](../../research/outcomes/replay/languages/結果.md)

Os últimos 30 foram enviados. Ninguém confirmou o recebimento. Será que chegaram os 100?

Na folha 154, o modelo respondeu **U** (ainda não sabemos). Na folha 158, respondeu **N** (não). As duas folhas em chinês tradicional eram idênticas, inclusive nos códigos e na ordem das perguntas. As evidências continuam a sustentar a resposta **U**. Não houve movimentação de dinheiro.

## O que se repetiu

Na [primeira rodada](sheets.md), 117 de 120 respostas coincidiram com o gabarito. Escolhemos as três folhas com divergências e repetimos cada uma oito vezes. Também usamos o inglês como referência para os deslocamentos descritos a seguir. Mantenha os resultados da primeira rodada separados dos demais.

| Folha original sem alterações | Pergunta | Gabarito | Primeira resposta | Vezes em que a resposta se repetiu |
| --- | ---: | --- | --- | ---: |
| Chinês tradicional | 5 | U | N | 8/8 |
| Alemão | 4 | N | Y | 8/8 |
| Tailandês | 5 | U | N | 8/8 |

Ao repetir as folhas originais, registramos 24 divergências nessas três perguntas. Outras cinco surgiram em outras perguntas das mesmas folhas. Uma resposta pode se repetir sem corresponder às evidências.

## O que mudou

Salvamos o [plano](order.md), a [sequência das folhas](../../research/outcomes/replay/languages/design.ts) e o [método de contagem](../../research/outcomes/replay/languages/analysis.ts) antes de coletar as respostas do novo teste. Cada bloco de deslocamentos usa quatro edições e oito perguntas. Em cada edição, comparamos oito arranjos em que as perguntas mudam de posição junto com seus códigos e oito em que só os códigos mudam. Intercalamos os dois tipos de teste conforme o plano.

| Lote | Folhas | Iguais ao gabarito | Diferentes do gabarito | Ausentes | Inválidas |
| --- | ---: | ---: | ---: | ---: | ---: |
| Folhas originais repetidas | 24 | 163 | 29 | 0 | 0 |
| Bloco de deslocamentos 1 | 64 | 478 | 34 | 0 | 0 |
| Bloco de deslocamentos 2 | 64 | 484 | 28 | 0 | 0 |
| Bloco de deslocamentos 3 | 64 | 486 | 26 | 0 | 0 |
| Todas as folhas novas | 216 | 1 611 | 117 | 0 | 0 |

Houve 216 respostas por pergunta. Para as perguntas de 1 a 8, as contagens de divergências foram **0, 1, 0, 51, 56, 9, 0, 0**, nessa ordem. A pergunta 4 verifica quem recebeu o quê. A pergunta 5 trata de uma transferência ainda sem confirmação final. A pergunta 6 procura saber se a pessoa escolheu permanecer anônima.

| Compare as respostas à mesma pergunta dentro de uma edição | Grupos em que a resposta variou | O que foi comparado |
| --- | ---: | --- |
| Solicitação idêntica em todos os detalhes | 29/504 | Cada uma das 63 solicitações distintas contém 8 itens |
| Mesma folha de referência dentro de um bloco | 1/96 | Duas cópias por item, edição e bloco |
| Variar a ordem das perguntas | 10/96 | Oito posições por item, edição e bloco |
| Variar os códigos | 12/96 | Oito códigos por item, edição e bloco |

Esses grupos se sobrepõem e o número de oportunidades de mudança varia de um grupo para outro. Não some as linhas nem use as proporções para classificar as causas. Os 29 grupos em que a resposta variou e as 29 divergências nas repetições das folhas originais medem coisas diferentes.

A previsão de que as respostas se manteriam iguais não se confirmou. Mesmo sem mudar a folha, obtivemos respostas diferentes sob o mesmo identificador de modelo local, Qwen3.8 Flash Next. Não sabemos quais eram as configurações de amostragem, como o cache funcionava ou se as respostas eram independentes. Essas observações não revelam por que uma resposta mudou, como as pessoas interpretariam a pergunta ou quem deveria receber uma recompensa.

[Todos os 1 728 rótulos registrados](../../research/outcomes/replay/languages/repeated.tsv) · [Perguntas](../../research/outcomes/replay/languages/questions.tsv) · [Gabarito](../../research/outcomes/replay/languages/key.tsv) · [Verificações](../../research/outcomes/repeated.test.ts)
