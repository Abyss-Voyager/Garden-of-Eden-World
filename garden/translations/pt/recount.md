# O pagamento está correto? O saldo está zerado?

[🌱 Compostagem · Aguarda revisão do dono do jardim](../../compost/README.md) · [🟠 D · Apenas casos selecionados](../../compost/inbox/2026-12-31/review.md#d)

[📚 Guia de leitura](guide.md) · [English](../../research/conditions/recount.md) · [🌐 15](../README.md)

**🟡 Confira os exemplos de novo** · [繁體中文](../../research/conditions/重算.md) · [Estudo principal](study.md) · [Fontes](catalog.md)

Chegou uma parcela de 5 de um total prometido de 10. A pessoa certa recebeu a parcela certa. Ainda faltam 5. Ao conferir os registros, a qual das duas perguntas você está respondendo?

## Cubra todas as colunas, menos uma

Nos [oito exemplos simples](../../research/conditions/eight.csv), deixe à vista só as colunas de caso e de transação. Em cada caso, marque os rótulos de transação que se repetem, mesmo que as duas linhas indiquem movimentações diferentes. Revele o restante da tabela antes de avaliar esse atalho. Cada caso é independente e usa uma única rede e uma única unidade. As duas alocações de S1 foram autorizadas. Se a transação e a posição coincidirem, as repetições do valor do recibo se referem à mesma movimentação.

| Exemplo | O que aconteceu? | Rótulo repetido? |
| --- | --- | --- |
| S1 | Um destinatário, divisão autorizada de 30 em 10 e 20 | Sim |
| S2 | Duas movimentações na mesma transação | Sim |
| S3 | Dois pagamentos independentes | Não |
| S4 | Já chegaram os primeiros 5 de um total de 10 | Não |
| S5 | Dois livros-razão usam, cada um, o valor integral de 30 | Sim |
| S6 | A mesma alocação de 5 aparece duas vezes | Sim |
| S7 | Destinatários trocados em registros com dois rótulos diferentes | Não |
| S8 | Fundo errado | Não |

| Pergunta feita | Falsos alarmes entre casos aceitáveis | Casos que precisavam de revisão e passaram despercebidos |
| --- | ---: | ---: |
| S1–S8 · Esta parcela está registrada corretamente? | 2/4 | 2/4 |
| Mesmos registros · Ainda há algo a conferir nessa cota, como um valor pago abaixo do devido? | 2/3 | 3/5 |
| [Casos anteriores A–V](../../governance/bounties/examples/matches.csv) · Use as marcações já existentes que indicam se os dados conferem | 3/7 | 8/15 |

Ao comparar as duas primeiras linhas, só S4 muda de categoria. No [teste anterior](../../research/outcomes/ledger.test.ts), a cota paga em parte no caso L fica em aberto. Em D, a troca de destinatários ocorre sob um único rótulo. Em S7, envolve dois rótulos. Em T, os dados conferem, mas ainda sobram 20 sem alocação em um recibo. Confira esses saldos à parte. Escolhemos os exemplos a dedo. As proporções encontradas aqui não servem para estimar as taxas reais de erro.

## O que os números permitem concluir

| Verificação | Resultado | Limite |
| --- | --- | --- |
| Nos mesmos 100 talhões de terra, cada um dos três testes aprova 95 | De 85 a 95 talhões passam nos três testes. No máximo 15 talhões diferentes falham em algum teste. | A lista dos talhões reprovados permite distinguir os casos. |
| [Tratado de 1957, art. 148(2)](https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX%3A11957E%2FTXT#page=126) | Com pesos de 2, 4, 4, 4, 1, 2 e um mínimo de 12, o voto de menor peso é decisivo em 0 das 720 ordens possíveis de entrada no grupo. Se também forem necessários quatro membros, ele passa a ser decisivo em 12 de 720. | Essas regras de votação são históricas. |
| [Índia, tabela 6](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=54) | Os 35 valores mínimos publicados conferem. A regularidade tem o menor valor em 6 linhas, a qualidade em 19 e a quantidade em 10. Não há empates. | A contagem inclui a linha com os dados nacionais. [As medições](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=52) não permitem saber quais domicílios atendem aos três critérios ao mesmo tempo. |
| [Optimism, 303 propostas](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) | Entre as propostas sem vínculos com pacotes, 37 têm valor positivo e 210 têm valor zero. Entre as que têm vínculos, 46 têm valor positivo e 10 têm valor zero. A soma é de 500 000,04 para um [orçamento de 500 000](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). | Não há recibos. A diferença de 0,04 continua sem explicação. |
| [Rótulos de recompensas](https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) | 1 508 + 1 308 = 2 816 IDs distintos. Some os [692 da figura 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) para obter 3 508. | A [tabela 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) indica 3 509. A diferença, por si só, não revela a causa nem qual ID estaria faltando. |

<details>
<summary>Refaça as contagens</summary>

Execute os comandos com o Bun na pasta principal do repositório. O primeiro usa exemplos locais. Antes de ler os dados, o segundo confere se as cópias dos dois arquivos do Optimism e da tabela de problemas registrados (issues) correspondem às versões especificadas. Ele não executa o código baixado.

```sh
bun test ./research/conditions ./research/outcomes/ledger.test.ts
bun run research/conditions/recount.ts --fetch
```

Para conferir a tabela sobre o abastecimento de água, salve o relatório nacional indicado no link como `report.pdf` e use o leitor de texto do Poppler. Vá à página 54 do PDF, que corresponde à página 38 da versão impressa. O [leitor](../../research/conditions/recount.ts) verifica as quatro colunas numéricas na ordem original. Se a disposição das colunas for diferente, consulte a fonte.

```sh
pdftotext -f 54 -l 54 -layout report.pdf - | bun run research/conditions/recount.ts --table6
```

</details>

❓ Em que outra situação uma etapa pode estar correta e a promessa original continuar sem ser cumprida por inteiro?

## Confira o recibo antes de concluir que ainda falta pagar

🟡 Nos dois exemplos, o valor prometido é 10 e o livro-razão aloca 5. Compare esses dados com os de uma segunda planilha.

| Recibo confirmado | Valor prometido menos valor alocado | Valor do recibo menos valor alocado |
| ---: | ---: | ---: |
| 5 | 5 | 0 |
| 10 | 5 | 5 |

O livro-razão mostra a mesma diferença nos dois casos. No segundo, outra transferência de 5 elevaria o total recebido para 15. Pergunte a qual pedido de pagamento se referem os 5 ainda sem alocação. Um lançamento parcial, por si só, não indica quanto enviar.

Para cada um dos oito exemplos, a [segunda planilha](../../research/conditions/receipts.csv) identifica uma movimentação, informa se houve confirmação e indica os usos permitidos. As [verificações](../../research/conditions/receipts.test.ts) comparam as planilhas e depois alteram um dado de cada vez. Em S6, contar as duas linhas idênticas zera os dois saldos, mas mantém o alerta de duplicidade. Contar só uma delas deixa 5 de cada lado. Nas duas interpretações, ainda há algo a conferir. Nenhuma delas autoriza um pagamento.

Em uma comparação separada dos casos anteriores A–V, G e O ficam sem conclusão porque falta a confirmação ou o recibo. Se a parcela de L for considerada aceitável, o mesmo atalho gera 3 falsos alarmes entre 8 casos aceitáveis e deixa passar 5 dos 12 casos que exigem revisão. As duas tabelas são fictícias e foram criadas pela mesma pessoa. Se uma linha for excluída das duas, a omissão pode passar despercebida. Em uma revisão real, o registro do que chegou teria de vir de uma fonte independente que cobrisse os mesmos casos.

[Confira mais uma coluna.](compare.md) A ausência de uma única issue poderia explicar os dois totais? Listas diferentes podem produzir o mesmo resultado na tela? O mesmo domicílio atendeu a todas as condições?
