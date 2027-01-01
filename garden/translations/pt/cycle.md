# O pomar está melhor do que ontem?

[📚 Guia de leitura](guide.md) · [English](../../research/outcomes/cycle.md) · [🌐 15](../README.md)

↪ [Guarde uma pista para amanhã](note.md)

**🟡 Um exercício no papel** · [繁體中文](../../research/outcomes/復水.md) · [O que conta como resultado?](outcomes.md)

| Qual saída de água? | Ontem | Hoje | Amanhã |
| --- | --- | --- | --- |
| Leste | 💧 | — | 💧 |
| Oeste | — | 💧 | — |

Aqui, 💧 indica que a água chegou. Um traço indica que não chegou água durante todo o período de observação. Em cada uma das três colunas, o total é um. Quem ficou sem água hoje?

<details>
<summary>Descubra a parte que falta na história</summary>

De ontem para hoje, o lado leste ficou sem água e o oeste passou a recebê-la. De hoje para amanhã, a água volta ao leste e deixa de chegar ao oeste. Comparar só a primeira e a última coluna esconde as duas interrupções. Se o lado oeste sumir do último relatório, não saberemos como ficou o abastecimento ali. Mantenha esse talhão na lista.

Considere quatro talhões identificados pelo nome. Em cada uma de duas datas, cada talhão pode estar seco ou molhado. Há 256 comparações possíveis se levarmos em conta a ordem das datas. Em 54 delas, o total não muda e pelo menos um talhão fica sem água. Essas são possibilidades previstas pelo modelo descrito. Não medimos com que frequência ocorrem.

</details>

## Mude uma condição

| Afirmação | Faça esta comparação | Limite |
| --- | --- | --- |
| A proteção evitou danos ao cano. | Faça o teste em cópias. Mantenha iguais o cano e as condições de pressão. Mude apenas a proteção. | Se os dois canos resistirem, registre esse resultado. Ainda não sabemos o que aconteceria sob pressão maior. |
| A reabertura da válvula melhorou o abastecimento. | Inclua o período anterior ao fechamento da válvula. | Registre separadamente a interrupção e a retomada do abastecimento, mesmo que a mesma pessoa tenha feito as duas mudanças. Não sabemos qual era a intenção dela. |
| O conserto de uma saída de água prova que o abastecimento melhorou no pomar inteiro. | Mantenha a lista original de talhões. Confira onde o abastecimento melhorou, onde piorou e onde faltam medições. | Ainda está em aberto se é aceitável melhorar o abastecimento de um lado e piorar o do outro. |
| Um reparo de dez anos atrás continua essencial. | Em uma cópia de uma versão mais recente, desative o reparo. Faça um teste com o reservatório vazio e outro com ele cheio. | O reservatório cheio pode esconder uma falha da bomba. Registre a nova comparação com a data em que foi feita. |

[Confira as quatro comparações](../../research/outcomes/scope.test.ts) · [Preserve um exemplo que funciona](credit.md)

## E se o horário for impreciso?

A saída ficou seca de 0 a 3 e de 4 a 6. Segundo um relato, a água chegou em algum momento de 2 a 4. Cada intervalo inclui o instante inicial e exclui o final. Ainda é possível que a água tenha chegado no intervalo de 3 a 4. O relato de alguém que viu a água chegar conta como observação. Uma lacuna no registro, por si só, não conta.

🟡 Compare duas interpretações dos dados dos [mesmos dois talhões](evidence.md). Use apenas relatos confiáveis com a mesma referência de tempo. Mantenha as demais hipóteses.

| Evidências sobre uma única chegada de água | Aceite o relato se ainda houver algum horário possível | Peça mais evidências sempre que parte do período relatado coincidir com um período sem água |
| --- | --- | --- |
| Primeiro relato indicando o intervalo de 2 a 4 | Experimente destinar 8 ao plantio e 4 ao patrimônio comum | Deixe a divisão em aberto |
| Primeiro relato indicando o intervalo de 3 a 4 | Experimente dividir em 8 e 4 | Experimente dividir em 8 e 4 |
| Primeiro de 2 a 3, depois com o intervalo ampliado para 2 a 4 | Mantenha a divergência registrada | Mantenha a divergência registrada |
| Ninguém relatou ter visto a água chegar e não houve observação de 3 a 4 | Desconhecido | Desconhecido |
| A observação cobriu todo o período sem água e ninguém relatou ter visto a água chegar | Experimente dividir em 6 e 6 | Experimente dividir em 6 e 6 |

Em seis períodos, há 64 maneiras de distribuir os registros de falta de água e 21 intervalos contínuos de um ou mais períodos em que alguém pode ter relatado a chegada da água. Das 1 344 combinações, em 321 o intervalo relatado não coincide com nenhum período seco. Em 321, os registros contradizem o relato em todo o intervalo. Em 702, há períodos secos e outros em que a água pode ter chegado. Os dois métodos divergem nessas 702 combinações. Ao analisar versões de um mesmo relato, a [comparação](../../research/outcomes/versions.test.ts) também deixa em aberto os casos em que o horário mudou. Nenhum dos métodos confirma a autenticidade de uma fonte ou altera recibos.

❓ Como outra pessoa poderia conferir um relato com um intervalo de tempo amplo sem exigir de quem acaba de chegar mais provas do que se exige do líder do projeto?
