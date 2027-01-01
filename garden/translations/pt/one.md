# Uma ferramenta. Quantos problemas ela resolveu?

[🌱 Compostagem · Aguarda revisão do dono do jardim](../../compost/README.md) · [🔴 C · Falta um caso de contraste](../../compost/inbox/2026-12-31/review.md#c)

[📚 Guia de leitura](guide.md) · [English](../../research/outcomes/one.md) · [🌐 15](../README.md)

↪ [Será que a falta de uma única página pode mudar a resposta?](missing.md)

🟡 [Experimente o desafio com recompensa](bounty.md) · [Seis árvores](matrix.md) · [Confira o rascunho](contract.md)

**Três relatórios descrevem a mesma correção. Alguém envia essa correção várias vezes. Quantos resultados você consegue comprovar?**

<details>
<summary>Confira suas respostas</summary>

Só os relatórios não bastam. Se ficar comprovado que a correção resolveu um problema, conte **1** resultado. Reenviar a mesma evidência acrescenta **0** resultados.

</details>

✏️ Guarde uma linha para amanhã. Eu esperava ＿＿. Eu vi ＿＿. A pista que me fez mudar de ideia foi ＿＿.

[Guarde uma anotação](note.md) · [Você pode gastar todas as 70 fichas?](reserved.md) · [🧭 Voltar ao guia](guide.md)

## Duas perguntas combinadas de antemão

💰 **Quem recebeu o valor errado?** [Os dois valores prometidos](../../governance/developer-rewards/ledger/entries.csv) são 30 e 100. Se o pagamento estiver correto, deixe como está. Se as duas pessoas receberem 60 e 70, aponte tanto os 30 que uma recebeu a mais quanto os 30 que a outra recebeu a menos. O total prometido e o total pago são iguais a 130.

🧾 **O mesmo recibo foi lançado duas vezes na mesma cota?** Siga os [exemplos no papel](receipts.md). Marque M e Q para revisão. Aceite C, pois a divisão foi autorizada. Aceite E e F, pois em cada exemplo há transferências distintas com o mesmo código de transação.

## Descubra o que se perdeu

| Rodada de teste | 💰 | 🧾 | Resultados comprovados |
| --- | --- | --- | ---: |
| T | ❌ | ❌ | 0 |
| P | ✅ | ❌ | 1 |
| S | ✅ | ❌ | 1 |
| R | ❌ | ✅ | 1 |
| B | ✅ | ✅ | 2 |

T confere apenas o total. P também confere o valor recebido por cada pessoa. S emite um alerta sempre que um código de transação se repete, o que gera alarmes falsos em C, E e F. R detecta quando o mesmo recibo é lançado duas vezes na mesma cota, mas só confere o total dos valores. B passa nos dois grupos de testes.

**Você troca P por R. O primeiro resultado foi mantido?**

<details>
<summary>Vire para ver a resposta</summary>

P e R comprovam um resultado cada. R ganha a verificação dos recibos e perde a dos valores por pessoa. Juntar os relatórios das duas rodadas de teste não comprova que uma única versão faz as duas coisas. Na troca de P por B, a única novidade é a verificação dos recibos.

</details>

## Repita a correção

Registre que um relatório foi repetido 100 vezes. P continua com um único resultado comprovado e T continua com zero. Só mudamos o número de repetições em um teste. Não enviamos nada.

Oculte o resultado de um dos exemplos obrigatórios de B. A pergunta correspondente fica em aberto. Se você apresentar observações contraditórias sobre esse exemplo na mesma rodada de teste, a resposta continua em disputa, por maior que seja o número de repetições. Deixe o outro resultado visível.

[Experimente as verificações](../../research/outcomes/ledger.test.ts) · [Veja como fazer a contagem](../../research/outcomes/one-result.ts)

Nestes exemplos, supomos que a pessoa responsável pela revisão já associou cada relatório a uma pergunta, uma versão e um teste. Os exemplos cobrem apenas essas sete verificações. ❓ Quem concorda que uma pergunta nova é realmente diferente? Várias pessoas podem contribuir para um mesmo resultado. Essas contagens não definem quanto mérito cabe a cada pessoa nem geram pagamentos.

```sh
bun test ./research/outcomes/ledger.test.ts
```

## Experimente mudar a pergunta

Imagine que a mesma pessoa avalie primeiro P, depois R e por fim B. A cada etapa, conte as perguntas diferentes que já passaram no teste pelo menos uma vez. A contagem vai de 1 para 2 e depois fica em 2. Em B, volta a verificação dos valores por pessoa. Uma etapa sem evidências tem um significado diferente de uma reprovação no teste.

Agora experimente outro acordo no papel. Peça um alerta sempre que um código de transação se repetir. Mantenha as respostas de T, P, S, R e B. As pontuações passam a ser 0, 1, 2, 0 e 1, nessa ordem. S confere os valores por pessoa da mesma forma que P. Só o alerta sobre recibos depende exclusivamente do código de transação.

**Há uma armadilha no nosso próprio teste.** Nos cinco exemplos de recibos, há um código que se repete. Com a nova pergunta, até um alarme que nunca para de tocar passaria no teste. Experimente o [exemplo I](../../governance/bounties/examples/matches.csv). Aparecem dois códigos diferentes. O alarme deve ficar em silêncio.

Volte à pergunta original. Em Q, troque os dois lançamentos de 5 cada por um de 6 e outro de 4. O total continua sendo 10. Uma ferramenta que procura linhas idênticas agora deixa esse par passar. O mesmo recibo continua lançado duas vezes na mesma cota. Procure entender o motivo antes de tirar conclusões. Dois lançamentos de 6 cada também ultrapassariam o valor combinado de 10.
