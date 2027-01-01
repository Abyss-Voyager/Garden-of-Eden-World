# Se o primeiro resultado falhar em um teste posterior

[📚 Guia de leitura](guide.md) · [English](../../governance/bounties/balance-check.md) · [🌐 15](../README.md)

↪ [O que prometemos?](promise.md)

**🟡 Exercício teórico · 0.2** · [繁體中文](../../社區規則/尾款反例試算.md) · [Versão original](contract.md) · [Seis verificações](matrix.md)

[Tente conciliar os recibos](receipts.md) · Os totais abaixo não revelam se o destinatário mudou ou se um recibo já foi usado em outro livro.

> **Restam 30 na caixa. Surge uma solução melhor. Podemos prometer mais 100?** Faltam 70. Encontrar uma solução melhor não repõe o dinheiro da caixa.

Esta página esclarece em que condições valem duas afirmações da versão 0.1. O cálculo simples do saldo pressupõe que não haja transferências pendentes. O exemplo de reembolso pressupõe que ainda não tenha havido nenhum pagamento. Nenhum dos dois exemplos define o que fazer quando uma contestação é aceita. Aqui não há movimentação de recursos.

## 🟡 Acompanhe o caminho do dinheiro

Cada linha mostra uma situação possível para **os mesmos 100**, em um único ativo e para uma única recompensa. Não há taxas nem recuperação de valores. Comece pela linha em que 70 já foram pagos. Teste cada alternativa separadamente. Nunca some os valores de linhas diferentes.

| Caso | Valor retido aqui | Transferência pendente de confirmação | Valor recebido por pessoas | Valor recebido pelo patrimônio comum | Devolvido aos financiadores |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · Entram 80 e 20 | 100 | 0 | 0 | 0 | 0 |
| B · 70 recebidos | 30 | 0 | 70 | 0 | 0 |
| C · Últimos 30 enviados, ainda sem confirmação do resultado | 0 | 30 | 70 | 0 | 0 |
| D · Falha confirmada, os 30 voltam a constar no saldo daqui | 30 | 0 | 70 | 0 | 0 |
| E · Recebimento dos últimos 30 confirmado | 0 | 0 | 100 | 0 | 0 |
| F · Após B, o resultado anterior é invalidado | 30 | 0 | 70 | 0 | 0 |
| G · Partindo de A, ninguém atende aos critérios até o encerramento e não há pendências | 0 | 0 | 0 | 0 | 100 |
| H · Partindo de A, confirma-se que o titular da cota aprovada não tem cartão. O patrimônio comum recebeu a cota | 0 | 0 | 0 | 100 | 0 |

Some as cinco colunas. Cada unidade entra em uma única coluna. Em C, o zero indica que não há **outro** valor a distribuir. Isso não diz nada sobre o saldo que aparece na tela da carteira naquele momento. Aguarde evidências antes de tentar de novo ou de fazer um reembolso. A ausência de recibo, por si só, não prova que a transferência falhou nem que deu certo. D e E são dois desfechos possíveis de C.

Faça a conciliação separadamente para cada recompensa, rede e ativo. Mesmo que haja 70 reservados para outra recompensa na mesma carteira, esse valor não pode cobrir a diferença. Confira o valor e o destino de cada transferência. Se algum valor for recuperado mais tarde, registre-o como uma entrada à parte, verificada e vinculada ao pagamento original.

## 🟡 Os mesmos números, direitos diferentes

| O que mudou depois de B? | O que podemos concluir? | O que permanece em aberto? |
| --- | --- | --- |
| Quem resolveu o problema ainda atende aos critérios e o resultado continua válido | Ainda há 30 a pagar. Verifique se há alguma transferência pendente antes de autorizar o pagamento. | Quem pode liberar o pagamento? |
| As evidências deixam de sustentar o primeiro resultado | Os 70 foram recebidos. Mantenha a correção vinculada à conclusão original. Retenha os 30 restantes para análise. | Alguém tem direito aos 30? Quem? |
| Outra solução é aprovada no teste | Um novo pedido de 100, diante dos 30 retidos, deixaria uma diferença de 70. Registre o pedido à parte das recompensas que já têm recursos garantidos. | Ainda é preciso decidir como aplicar as condições anteriores, se é possível recuperar valores, quem arca com as perdas e se haverá novo financiamento. |
| Uma carteira foi perdida | Perder o acesso, por si só, não prova que a pessoa não tem cartão. Enquanto houver dúvida, deixe a cota pendente. | Qual é a data de referência para verificar a elegibilidade? Como restaurar o acesso? |

**É preciso distinguir o dinheiro disponível, os pedidos de pagamento e o poder de decisão.** Os 70 continuam registrados mesmo que a primeira solução perca o reconhecimento. Um pedido pode ser legítimo mesmo que faltem recursos. Este exercício não anula nenhum pedido, não autoriza um segundo pagamento, não exige a devolução do dinheiro nem divide os 30 restantes entre os financiadores. O patrimônio comum protegido permanece intacto.

## 🟡 Toda objeção afeta este pagamento?

Imagine outra tarefa com os mesmos 30 em aberto. A promessa em teste é que a água chegará até o amanhecer **se houver energia elétrica**. Qualquer pessoa pode apresentar evidências, até mesmo quem acabou de chegar e não tem tokens.

| Evidências | Efeito neste teste | Valor adicional retido por causa deste relato |
| --- | --- | ---: |
| Mesmo com energia e nas condições combinadas, não chegou água durante toda a noite | Reabra o teste de abastecimento. Mantenha em análise a parte ainda não paga. | 30 |
| Faltou água durante uma queda de energia, situação fora das condições combinadas | Registre a questão de como manter o abastecimento em caso de falha. O relato não contradiz o que foi prometido nas condições do teste. | 0 |
| Mais uma cópia de um relato já respondido, sem novas evidências | Vincule o relato à decisão anterior. Reavalie o caso se alguma condição ou observação tiver mudado. | 0 |

Se o valor da nova retenção for zero, isso não libera recursos. As retenções anteriores continuam valendo. Se houver dúvida sobre a relevância do relato, identifique a afirmação contestada e solicite uma revisão. Registre quem está esperando, desde quando, quais evidências faltam e quando o caso será reexaminado. A simples passagem do tempo não resolve as dúvidas sobre as evidências.

❓ Quem decide se o relato é relevante, quem pode contestar essa decisão e qual é o prazo para responder? Como uma pessoa sem recursos pode participar enquanto espera? Quais riscos cabem ao patrocinador, a quem resolveu o problema ou a outra parte disposta a assumi-los? Essas questões continuam em aberto.

[Confira os números](../../governance/bounties/settlement-examples.csv) · [Contribua com outro caso](CONTRIBUTING.md)
