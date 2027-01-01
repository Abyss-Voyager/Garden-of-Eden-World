# Duas verificações que você pode fazer no papel

[📚 Guia de leitura](guide.md) · [English](../../research/outcomes/desk.md) · [🌐 15](../README.md)

↪ [Será que a falta de uma única página pode mudar a resposta?](missing.md) · [Outro pomar, uma expressão curta](other.md)

🟡 Casos fictícios · [繁體中文](../../research/outcomes/核對兩張紙.md) · [Deixe um comentário](note.md)

## 1. Cubra a lista B

Uma pessoa ganhou 4 dos [12 frutos](harvest.md) por trazer água. Na lista A, não há registro de cartão em nome dessa pessoa. Ninguém consultou a lista B. **Os 4 frutos já podem ir para o fundo comum?**

<details>
<summary>Descubra a lista B</summary>

| O que a lista B mostra para o mesmo dia | O que os registros nos dizem |
| --- | --- |
| Um cartão válido em nome dessa pessoa | Esse cartão ficou de fora da lista A. |
| Nenhum registro encontrado | Essa pessoa não consta em nenhuma das duas listas. Será que existe uma terceira? |
| Sem resposta | Ainda só temos os dados da lista A. |

Se A e B fossem as únicas fontes e ambas estivessem completas e atualizadas, duas buscas sem resultado confirmariam que a pessoa não tinha cartão naquele dia. Sem essa garantia, deixe em aberto o destino dos 4 frutos neste exercício. Se ficar confirmado que a pessoa não tinha cartão, a proposta destina os 4 frutos ao fundo comum. Os registros não dizem se a pessoa queria permanecer anônima.

❓ Quem poderia confirmar o que as listas abrangem e a que data se referem sem divulgar dados pessoais?

</details>

## 2. Troque dois nomes de lugar

No [livro de exemplo](ledger.md), prometeram pagar 30 a uma pessoa e 100 a outra. Os pagamentos registrados foram de 30 e 70. Imagine que você troca de lugar apenas os nomes dos destinatários nos dois registros de pagamento. Deixe os números dos cartões onde estão. **Quem ainda tem dinheiro a receber?**

<details>
<summary>Compare as duas formas de ler os registros</summary>

| Critério | Quem identificou o problema | Quem melhorou o mapa |
| --- | --- | --- |
| Número do cartão e parte prometida | Recebeu o valor exato | Recebeu 30 a menos |
| Nomes trocados | Recebeu 40 a mais | Recebeu 70 a menos |

Nas duas leituras, o total dos pagamentos registrados ficou 30 abaixo do total prometido. Os nomes não batem com os números dos cartões. Peça uma confirmação independente antes de decidir em qual registro confiar.

Na [pasta de trabalho 0.2](../../governance/developer-rewards/伊甸園項目帳本.xlsx), compare `F29` e `F31` com `X29` e `X31`. As fórmulas verificam se os campos de nome estão preenchidos e se os números dos cartões correspondem às partes prometidas. Se você trocar de lugar apenas os números dos cartões, a verificação falha. Lemos as fórmulas e simulamos as trocas na memória do computador. Não abrimos o Excel nem movimentamos dinheiro.

</details>

[Exemplos com cartões](../../research/outcomes/harvest.test.ts) · [Verificações da pasta de trabalho](../../research/outcomes/workbook.test.ts) · [Como comparar comprovantes](receipts.md)

O [guia introdutório do W3C](https://www.w3.org/TR/owl2-primer/) explica por que uma afirmação pode ser verdadeira mesmo que não esteja registrada. O [modelo de credenciais](https://www.w3.org/TR/vc-data-model-2.0/) distingue a verificação de uma credencial da verificação das afirmações que ela contém. Na [especificação de listas de status](https://www.w3.org/TR/vc-bitstring-status-list/), a falha na consulta é tratada como um caso à parte. Nenhum desses documentos define os critérios de participação no Jardim.

## Encontre seu trabalho de novo

🔖 Guarde o link do [livro original](../../governance/developer-rewards/ledger/逐筆帳.csv) com a data de 2026-12-31 em Taipé. Procure `A16`. O [teste feito depois](../../research/outcomes/workbook.test.ts#L35-L45) lê o mesmo arquivo e compara os 19 lançamentos. Aqui, ele foi executado. Na falta da ferramenta `unzip`, o teste é ignorado.

Agora troque os nomes tanto nos compromissos quanto nos pagamentos. As duas colunas voltam a coincidir, mas o saldo de 30 a receber aparece em outro nome. Só o livro não permite saber quem recebeu o dinheiro nem quem fez a alteração.

Enquanto você tiver acesso, o [link dessa versão](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files) permite voltar e ver para que o trabalho serviu aqui. O link não comprova sua identidade nem garante o acesso daqui a dez anos.
