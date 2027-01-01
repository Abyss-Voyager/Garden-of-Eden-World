# O que prometemos?

[📚 Guia de leitura](guide.md) · [English](../../governance/bounties/promise.md) · [🌐 15](../README.md)

**🟡 Dois exercícios no papel** · [繁體中文](../../社區規則/當初答應多少.md) · [Versão preliminar do texto principal](contract.md) · [Oito desfechos](balance.md)

## O livro-razão mostra 5. O recibo também mostra 5.

Abra a [linha original](../../research/conditions/eight.csv#L8) de `S4`. Cubra o valor devido. O recibo confirma o recebimento de 5. O livro-razão aloca 5 a esse trabalho. O pagamento foi integral?

| O que a versão anterior diz | Valor devido na cópia | Valor recebido e alocado | Diferença na cópia | Diferença em relação à versão anterior |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10 | 5 | 5 | 5 |
| 10 | 5 | 5 | 0 | 5 |

Na última linha, só uma célula muda. O recibo ainda confere com o pagamento. O que mudou foi a promessa.

As [treze cotas anteriores](../../research/conditions/agreed-shares.csv) vêm dos oito exemplos daquela versão salva. A [comparação](../../research/conditions/receipts.test.ts) confere a lista original, inclusive as cotas omitidas nas duas planilhas posteriores. Ela também pode detectar se alguém trocou o beneficiário ou a origem dos recursos nas duas cópias. A tabela antiga já era um exemplo resolvido. Copiar suas seis primeiras colunas não prova que alguém tenha concordado com os termos, que o dinheiro tenha sido transferido ou que uma mudança tenha sido autorizada.

## Há 30 na caixa. Quem pode reivindicar esse valor?

Comece outro exercício com um fundo de 100. Escolha uma letra. Procure o mesmo número de ordem nas [instruções](../../governance/bounties/examples/orders.csv), nas [movimentações](../../governance/bounties/examples/movements.csv) e na [situação daquele caso](../../governance/bounties/examples/snapshots.csv). Confira a linha correspondente no [resumo](../../governance/bounties/settlement-examples.csv). Sempre verifique a situação antes de considerar que o valor foi recebido.

| Caso | Retido | Entrega incerta | Valor confirmado como recebido por quem resolveu o problema | O que mais importa? |
| --- | ---: | ---: | ---: | --- |
| B | 30 | 0 | 70 | Não há registro do envio dos últimos 30. |
| C | 0 | 30 | 70 | Ainda precisamos de um registro de entrega. |
| D | 30 | 0 | 70 | A última tentativa falhou. Os 30 voltam a ser contabilizados aqui. |
| F | 30 | 0 | 70 | A decisão anterior foi revertida. O recibo original permanece válido. |

B, D e F têm os mesmos totais. Só o [histórico do caso](balance.md) indica qual decisão mudou. Se você omitir a última movimentação de um caso concluído, também poderá obter os números de B.

A [verificação no papel](../../research/outcomes/box.test.ts) abrange os oito casos. Ela compara a versão dos termos, a rede, o ativo, a origem, o destino, o valor, a autoridade responsável e o identificador da movimentação. Nos reembolsos, vincula os valores de 80 e 20 aos respectivos depósitos originais. Neste exemplo, só o fundo faz pagamentos. Outro componente pode consultar o registro do pagamento sem pagar de novo.

## O que ainda está faltando?

Os dois exercícios usam registros fictícios criados em conjunto. A nova tabela descreve instruções possíveis. Não há assinaturas nem provas de consentimento. Uma comparação real exigiria o acordo original salvo antes do início do trabalho, suas revisões e aprovações, uma avaliação com data do resultado e da elegibilidade e um registro separado de todas as movimentações do mesmo conjunto de casos. Mantenha os registros privados fora do Git.

❓ Se duas versões divergirem, quem pode mostrar qual delas valia naquela data? Enquanto não houver resposta, com que ajuda pode contar quem está esperando? [Experimente o exercício sobre o patrimônio comum.](access.md)

## 🟡 Dois relógios e duas paradas no caminho do dinheiro

**Quando as evidências mudaram?** Compare dois cenários. Em um, o recibo vem antes da revisão. No outro, o mesmo recibo vem depois. Em cada linha, o total recebido ao final é 100.

| Ordem dos eventos | O que o recibo comprova | O que a revisão muda |
| --- | --- | --- |
| Chegaram 70, depois mais 30 e, em seguida, a decisão sobre o resultado foi revertida | Total recebido de 100 | A decisão mudou depois. Mantenha ambas as datas. |
| Chegaram 70, a decisão sobre o resultado foi revertida e só depois chegaram os 30 | Total recebido de 100 | Neste exemplo, os últimos 30 foram enviados apesar da mudança de decisão. Guarde esse recibo também. |

Aqui, supomos que o pagamento e a chegada do recibo ocorreram na mesma etapa. Se apenas o recibo chegou tarde, precisamos saber quando o pagamento foi autorizado e enviado antes de chegar à mesma conclusão. Uma contestação posterior não revela o que o remetente sabia antes.

**Onde o dinheiro parou?** Um apoiador envia 20 a um intermediário. O intermediário envia 20 ao fundo. Só o valor que chega ao fundo se soma aos 80 iniciais. Agora o fundo tem 100. Para reconhecer a contribuição do apoiador, também precisamos de evidências que liguem as duas movimentações. A simples coincidência dos valores não comprova esse vínculo.

| O que o fundo de fato registrou | Total recebido pelo fundo | O que verificar |
| --- | ---: | --- |
| Nenhum recebimento confirmado depois dos primeiros 80 | 80 | O intermediário fez o envio? |
| Duas cópias do mesmo registro de recebimento confirmado de 20 | 100 | Conte a movimentação uma única vez. |
| Dois recebimentos distintos de 20, ambos confirmados | 120 | Guarde os dois registros. Quanto desse valor se refere a este acordo? |

As [verificações adicionais](../../research/outcomes/box.test.ts) comparam os históricos fictícios de revisão, as autorizações de uso único e o limite original de 100 com os registros de caixa. Elas apontam uma proposta de pagamento com base em uma decisão já revertida e uma autorização repetida. Conferem separadamente as duas etapas da transferência. Esses exercícios pressupõem um único fundo, uma única cota e nenhuma taxa. Não permitem verificar a origem de um registro, mostrar como um serviço real funciona ou decidir o que fazer com um depósito extra.
