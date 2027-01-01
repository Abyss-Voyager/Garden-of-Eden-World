# 👑 A generosidade de um líder começa pela transparência nas contas

[📚 Guia de leitura](guide.md) · [English](../../governance/developer-rewards/ledger/README.md) · [🌐 15](../README.md)

↪ [O que prometemos?](promise.md)

[🟡 Quando um comprovante pode justificar dois lançamentos?](receipts.md)

[繁體中文](../../governance/developer-rewards/ledger/帳本.md) · [Consultar os lançamentos](../../governance/developer-rewards/ledger/entries.csv) · [Experimentar a planilha em chinês tradicional](../../governance/developer-rewards/伊甸園項目帳本.xlsx) · [Proposta de recompensas para desenvolvedores](work.md)

O líder do projeto controla a carteira e decide mostrar para onde foi o dinheiro. Na mesma página aparecem o valor que ele retirou e o que um colaborador ainda espera receber.

**🟡 Exemplo prático · Mapa para iniciantes · Novembro de 2026** · Unidades fictícias. Saldo inicial zero.

| Recebido | Gasto | Saldo da carteira | Valor ainda devido aos colaboradores |
| ---: | ---: | ---: | ---: |
| **1 000** | **400** | **600** | **30** |

## Para onde foram as 1 000 unidades?

Um patrocinador enviou 600 (L01) e o trabalho de manutenção rendeu 400 (L08). Outros 300 foram prometidos (L02), mas ainda não chegaram.

| Destino | Valor | Lançamento |
| --- | ---: | --- |
| 🍎 Duas pessoas que identificaram e corrigiram um problema | 30 + 70 | L11, L12 |
| 👑 Líder do projeto | 40 | L16 |
| 🌳 Patrimônio comum | 120 | L14 |
| 🛠️ Testes para a próxima versão | 50 | L13 |
| Serviço de testes e taxa de pagamento | 80 + 10 | L07, L09 |
| Ainda na carteira | **600** | Ainda não se sabe qual foi o lucro |

## Como as contas da carteira podem fechar se alguém ainda tem 30 a receber?

Abra os [lançamentos](../../governance/developer-rewards/ledger/entries.csv) e digite `A16` no [campo de busca acima da tabela](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files#searching-data). Restam duas linhas. Uma registra o acordo e a outra, o pagamento.

| Contribuição | Cota acordada | Pagamento registrado | Em aberto |
| --- | ---: | ---: | ---: |
| Encontrou o problema | 30 (A15) | 30 (L11) | 0 |
| Melhorou o mapa | 100 (A16) | 70 (L12) | **30** |

O livro-razão não informa a causa da diferença. Os 120 destinados ao patrimônio comum não podem ser usados para cobrir os 30 que faltam. Se o líder dividir com outros um valor que poderia ter guardado para si, registre essa doação à parte. Neste exemplo, não há registro de nenhuma doação desse tipo no mês.

**Quem se beneficiou do patrimônio comum?** O lançamento L15 mostra que uma equipe de testes usou um conjunto de materiais compartilhados. As evidências não comprovam que os 120 de L14 tenham sido usados para pagar esses materiais.

## 🟡 Onde uma blockchain poderia ajudar

Imagine conferir o mesmo pagamento de 70 registrado em L12 por três ângulos diferentes.

| Quem verifica? | O que podem verificar? |
| --- | --- |
| 📖 Um leitor | A16 registra o acordo de pagar 100 pela melhoria do mapa. L12 registra um pagamento de 70 referente a esse acordo. |
| 🔗 Um observador da rede | Se o pagamento foi feito na blockchain, use a rede e o ID da transação para conferir o [status da transferência](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/), o ativo, o valor e o endereço de destino. Se houver várias transferências na transação, identifique a que corresponde ao pagamento. |
| 🙋 Quem recebeu o pagamento | Cabe a quem recebeu o pagamento confirmar de forma independente que os 70 se referem a esse acordo ou informar uma divergência. Até que essa pessoa responda, a confirmação fica pendente. |

Conte o pagamento uma única vez, mesmo que apareça nos três registros. Um pagamento feito fora da blockchain pode ser conferido por meio de um recibo. A transferência, por si só, não prova que a divisão foi justa nem revela todas as receitas que ficaram sem registro.

🟡 Para uma futura versão pública, comece pelos totais e pelas referências com divulgação autorizada. Mantenha dados pessoais, recibos originais e vínculos entre identificadores e pessoas fora do repositório. Acrescente as correções com referências aos lançamentos originais.

❓ Quais detalhes todos podem ver? Quais devem ser verificados apenas pelas partes?

Esta página e a tabela resumem 19 lançamentos fictícios da versão 0.2 da planilha. Editar uma cópia baixada não atualiza esta página. Nenhuma carteira está conectada, nenhum registro foi gravado na blockchain e nenhum pagamento foi feito.
