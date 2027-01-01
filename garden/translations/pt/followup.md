# Os últimos 30 chegaram?

[🌱 Compostagem · Aguarda revisão do dono do jardim](../../compost/README.md) · [🔴 B · Perguntas repetidas ao mesmo modelo](../../compost/inbox/2026-12-31/review.md#b)

[📚 Guia de leitura](guide.md) · [English](../../research/outcomes/replay/languages/followup.md) · [🌐 15](../README.md)

🟡 [Confira a caixa](balance.md) · [Folhas anteriores](results.md)

## Experimente no papel

Em cada caso, só são possíveis estas duas transferências. A promessa era de 100. Os primeiros 70 chegaram. **Já chegaram os 100?** Anote suas respostas antes de conferir.

- 📭 Os últimos 30 foram enviados. Ainda não há confirmação de que chegaram.
- ↩️ Os últimos 30 não chegaram ao destino. Todos os 30 estão de volta na caixa.
- 📬 Quem recebeu a transferência confirmou que os últimos 30 também chegaram.

<details>
<summary>Confira as três respostas</summary>

📭 U quer dizer que ainda não sabemos. ↩️ N quer dizer não. 📬 Y quer dizer sim. Se só temos o registro do envio, é possível que a transferência tenha chegado ou não. Quando se confirma que a entrega falhou, uma dessas possibilidades é descartada.

Os três casos são para você praticar. Dessas três perguntas, só a primeira apareceu nas folhas que a IA leu no teste abaixo.

⏱️ Essa frase se refere aos dois testes anteriores descritos abaixo. Só o teste de acompanhamento, apresentado à parte no fim da página, usou os três casos.

</details>

## As mesmas palavras, outras perguntas ao lado

Uma IA local leu 32 folhas em chinês tradicional. Na pergunta 5, não havia confirmação de que os últimos 30 tinham chegado. Na pergunta 6, ninguém disse se a pessoa que contribuiu pediu para ficar no anonimato. Nos dois casos, a resposta correta era U.

| Configuração da folha | Posição da pergunta 5 | O código da pergunta 5 | U na 5 | U na 6 | U nas duas |
| --- | --- | --- | ---: | ---: | ---: |
| A | Em primeiro lugar | `W8` | 0 | 8 | 0 |
| B | Depois da pergunta 4 | `W8` | 7 | 7 | 6 |
| C | Em primeiro lugar | `Z1` | 0 | 8 | 0 |
| D | Depois da pergunta 4 | `Z1` | 6 | 3 | 1 |

Cada linha reúne 8 folhas. Nessas duas perguntas, todas as outras respostas foram N. A [previsão](../../research/outcomes/replay/languages/fifth-plan.md) se confirmou nessas folhas. Quando a pergunta 5 mudou de lugar e passou a ter outras perguntas ao lado, houve 7 respostas U a mais com um código e 6 a mais com o outro. Ao trocar apenas os códigos das perguntas 5 e 2, obtivemos a mesma quantidade de respostas U se a pergunta vinha em primeiro lugar. Se ela vinha depois da pergunta 4, houve uma resposta desse tipo a menos.

Só depois percebemos a diferença na pergunta 6. No total, 231 das 256 respostas bateram com o gabarito. Com a mesma configuração da folha, as respostas podem variar. Mudar uma pergunta de lugar também muda quais perguntas ficam ao lado dela. [Primeiras respostas](../../research/outcomes/replay/languages/fifth.tsv) · [Recontagem](../../research/outcomes/fifth.test.ts)

## O lembrete ajudou?

**Nossa segunda previsão falhou.** Testamos [uma instrução extra](../../research/outcomes/replay/languages/reminder-plan.md). Se os fatos não se contradizem e permitem as duas respostas, deixe a questão em aberto. Responda “não” só quando os fatos descartarem a afirmação.

Usamos todas as 15 versões escritas e as mesmas 4 configurações da folha. A IA leu cada folha uma vez com as instruções originais em inglês e outra com o lembrete. Em cada leitura, guardamos a primeira resposta.

| Pares de respostas | Acertou nas duas vezes | Acertou só com o lembrete | Acertou só sem o lembrete | Errou nas duas vezes |
| --- | ---: | ---: | ---: | ---: |
| Perguntas em que se esperava U | 165 | 7 | 4 | 4 |
| Outras perguntas | 292 | 2 | 3 | 3 |

Com 480 respostas em cada condição, o número de acertos passou de 464 para 466. Tínhamos definido de antemão que os acertos deveriam aumentar nas perguntas em que a resposta esperada era U **e não poderiam diminuir nas demais**. Nas demais, houve um acerto a menos. Nos dois estudos, todas as perguntas foram respondidas e todas as respostas eram válidas.

Em cada idioma, havia só um par para cada configuração da folha. Nessa comparação, nenhum par tinha instruções idênticas nas duas leituras. Ler uma folha de novo também pode mudar uma resposta. Esses números não permitem dizer se uma pessoa aprendeu algo, como leem os falantes de um idioma ou se o lembrete causou a diferença.

[Todas as respostas](../../research/outcomes/replay/languages/cue.tsv) · [Contagens por pergunta, idioma e ordem](../../research/outcomes/replay/languages/cue-counts.tsv) · [Verificações sem internet](../../research/outcomes/reminder.test.ts) · [Deixe seu comentário](note.md)

Nas últimas linhas, marcadas com `afterwards`, as perguntas foram agrupadas pela configuração da folha depois que os resultados já eram conhecidos. Isso não muda o teste original.

**No bolso de quem?** Na [caixa](balance.md), quem recebeu os 100 por inteiro? Na linha E, a pessoa que contribuiu recebeu 100 e o fundo comum recebeu 0. Na linha H, essa pessoa recebeu 0 e o fundo comum recebeu 100. Nenhuma das duas linhas diz quem se beneficiou depois.

**Mais um teste.** Em seguida, a mesma IA local testou os três casos do início desta página nas versões em 15 idiomas. Sem o lembrete, a IA acertou as três perguntas em 58/60 folhas. Com o lembrete, acertou as três em 59/60. As demais folhas não passaram na verificação de formato (2 sem o lembrete e 1 com ele). Em cada grupo, conseguimos comparar 29 pares de leituras. Em cada par, a IA leu a mesma folha duas vezes. Nenhuma resposta mudou nesses pares. Esses números descrevem apenas esta rodada. [Como conferimos](../../research/outcomes/replay/languages/endings-plan.md) · [Respostas](../../research/outcomes/replay/languages/endings.tsv)
