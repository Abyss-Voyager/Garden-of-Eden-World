# Um único recibo pode comprovar o cumprimento de duas promessas?

[📚 Guia de leitura](guide.md) · [English](../../governance/bounties/receipt-check.md) · [🌐 15](../README.md)

↪ [Duas verificações que você pode fazer no papel](desk.md)

**🟡 Exercício de conciliação** · [繁體中文](../../社區規則/一張收據兩本帳.md) · [Recompensa](balance.md) · [Livro-razão do projeto](ledger.md)

> Quem fez o mapa tem 30 a receber do projeto e mais 30 de uma recompensa. Nos dois livros, o pagamento consta como feito. Mas quem fez o mapa só tem um recibo de 30. **Onde estão os outros 30?**

Examine três tabelas pequenas. Estes exemplos usam uma nova unidade fictícia. O livro-razão do projeto e a recompensa citados acima são exercícios à parte. Aqui não há pagamentos nem identidades reais.

| Onde consultar | Pergunta |
| --- | --- |
| [Promessas](../../governance/bounties/examples/obligations.csv) | Em qual livro e para qual cota? Qual era o acordo quanto ao fundo, à rede, ao ativo, ao destinatário e ao valor? |
| [Transferências](../../governance/bounties/examples/transfers.csv) | Qual transferência de fato chegou ao destino? Neste exemplo, cada movimentação é identificada pela rede, pela transação e pela posição dentro dela. |
| [Conciliações propostas](../../governance/bounties/examples/matches.csv) | Quanto de cada movimentação está registrado em cada livro? Confira em conjunto todas as linhas com a mesma letra. |

## 🟡 Comece pelo caso B e depois examine o C

| Caso | O que dizem os dois lançamentos | O que os recibos comprovam |
| --- | --- | --- |
| A | O projeto e a recompensa cobrem 30 cada um | Duas movimentações, cada uma com origem no fundo correto. Ao todo, 60. |
| B | Os dois livros contabilizam os mesmos 30 | Os dois apontam para um único pagamento de 30, vindo do valor bloqueado para a recompensa. Nenhum deles comprova um pagamento do projeto. |
| C | Duas tarefas do projeto usam 10 e 20 de um mesmo pagamento de 30 | A soma confere. As duas cotas têm o mesmo fundo de origem autorizado e o mesmo destinatário. Neste exemplo, supõe-se que a divisão tenha sido autorizada. |
| D | Ambos os lançamentos mostram 30, mas os destinatários foram trocados | O total geral e até o total de cada pessoa continuam batendo. Mas as duas referências de pagamento apontam para as pessoas erradas. |
| Q | O mesmo pagamento de 5 aparece duas vezes em uma cota de 10 | A soma confere. Ainda é preciso verificar por que o mesmo pagamento foi atribuído duas vezes. |

Ao conferir todos os livros em conjunto, conte cada movimentação uma única vez. Compare o total atribuído com o valor do recibo e depois confira se o valor atribuído a cada cota corresponde ao combinado. Neste exercício, reúna em um único lançamento os valores referentes ao mesmo par de movimentação e cota. Deixe claro quando o pagamento for parcial. Registre separadamente o ativo, a rede, o fundo de origem, quem deveria receber e quem de fato recebeu. A coincidência dos valores não comprova que o pagamento foi autorizado.

<details>
<summary>Experimente os casos das outras letras</summary>

- E e F mostram como distinguir duas transferências na mesma transação e como diferenciar duas redes que usam o mesmo identificador de transação.
- Em G, o resultado continua em aberto. Em H, o ativo é outro. Em I, dois recibos distintos cobrem uma única cota.
- Em J, o valor atribuído a uma cota supera o que é devido. Em K, distribui-se mais do que consta no recibo. Em L, parte de uma cota continua em aberto.
- Em M, o mesmo valor integral é atribuído duas vezes. Em N, a rede é outra. Em O, falta o recibo. Em P, o fundo de origem está errado.

- Em R, trocam-se duas recompensas que usam o mesmo ativo. A soma de cada recibo ainda confere, mas o dinheiro saiu do fundo errado. Em S, os dois fundos permanecem separados.
- Em T, uma cota de 10 é vinculada a parte de um recibo de 30. O valor da cota confere. A comparação com a lista de recibos mantida à parte revela que ainda há 20 sem explicação.
- Em U, o dinheiro de uma recompensa é atribuído duas vezes e um segundo recibo fica sem uso. Em V, tudo parece certo quando se examinam os dois relatórios separadamente. Ao reuni-los, vê-se que os mesmos 30 foram contabilizados duas vezes.

**Confira nos dois sentidos.** Comece pelas promessas. Depois, repita a conferência a partir de uma lista de transferências que cubra os mesmos casos e tenha sido obtida de forma independente. As duas verificações podem dar resultados diferentes. Qualquer sobra precisa de explicação e não autoriza uma nova recompensa.

Mesmo quando tudo confere, a conciliação só abrange as linhas apresentadas. Se alguém omitir um livro ou registrar a mesma transferência com outro identificador, compare os registros de fontes independentes antes de confiar no resultado. Se não houver um identificador confiável, deixe a conciliação em aberto.

</details>

## 🟡 Agora troque os nomes no exemplo mais antigo

Mantenha os [lançamentos originais](../../governance/developer-rewards/ledger/entries.csv) como estão. Imagine que apenas os destinatários de `L11` e `L12` troquem de lugar.

| Destinatário | Valor devido | Pagamento original | Depois da troca |
| --- | ---: | ---: | --- |
| Quem identificou o problema | 30 | 30 | Recebeu 70, ou seja, 40 a mais |
| Quem melhorou o mapa | 100 | 70 | Recebeu 30, ainda faltam 70 |

A diferença líquida continua em 30. Agora uma pessoa recebeu 70 a menos e a outra, 40 a mais. O que uma recebeu a mais não quita a dívida com a outra. Esses dois lançamentos registram pagamentos que somam 100. O [teste da ferramenta, feito à parte](bounty.md), compara duas formas de distribuir um total de 130.

As [verificações offline](../../research/outcomes/ledger.test.ts) leem as linhas fictícias e simulam a troca na memória do computador. Não comprovam que uma transferência tenha ocorrido de fato. Não usam carteira, chaves, rede nem serviço de pagamento.

```sh
bun test ./research/outcomes/ledger.test.ts
```

❓ Que registros independentes poderiam revelar a omissão de um livro sem expor a identidade das pessoas no livro-razão compartilhado?
