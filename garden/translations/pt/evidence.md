# O que uma colheita de 12 frutos não revela?

[📚 Guia de leitura](guide.md) · [English](../../research/outcomes/evidence.md) · [🌐 15](../README.md)

↪ [O pomar está melhor do que ontem?](cycle.md)

**🟡 Exercício teórico** · [繁體中文](../../research/outcomes/還少什麼證據.md) · [Doze frutos](harvest.md) · [Modelo de abastecimento de água](water.md)

> Plantamos, instalamos uma tubulação e carregamos água. Colhemos 12 frutos. Quantos teríamos colhido sem a tubulação?

**Não fizemos esse teste.** Tente responder apenas com o registro acima. Talvez nem quem cultivou os frutos saiba dizer. Um simulador permite explorar possibilidades. Para verificar uma afirmação sobre um pomar específico, procure registros comparáveis, um talhão onde seja seguro fazer testes ou um exemplo salvo que possa ser reproduzido. Se não houver nada disso, deixe a comparação em aberto.

## O que ajudaria?

| Observação | Questão que permanece em aberto |
| --- | --- |
| As três ações juntas produziram 12 | Depois do plantio, quantos frutos poderíamos colher usando apenas uma das formas de abastecimento de cada vez? |
| Com o plantio e apenas a água da tubulação, também se colheram 12 frutos | Carregar água à mão seria outra forma viável de abastecer o pomar? |
| Em um teste comparativo, com água trazida apenas à mão, colheram-se 6 frutos | As duas formas de abastecimento ainda funcionariam se a válvula que têm em comum falhasse? |

<details>
<summary>Que possibilidades as contas admitem?</summary>

🟡 Suponha que não haja colheita sem plantio, que só plantar não dê frutos e que a colheita máxima seja de 12 frutos. Para cada forma de abastecimento combinada com o plantio, considere uma produção desconhecida de um número inteiro de frutos entre 0 e 12. Calcule quanto cada ação acrescenta à colheita, em média, nas seis ordens possíveis de participação.

| Testes com resultados conhecidos | Pares de valores possíveis para a produção | Plantio | Tubulação | Transporte manual |
| --- | ---: | ---: | ---: | ---: |
| Só foi testada a equipe completa | 169 | 4–8 | 0–6 | 0–6 |
| Tanto a equipe completa quanto o plantio só com a tubulação rendem 12 frutos | 13 | 6–8 | 2–6 | 0–2 |
| Além disso, o plantio só com água carregada à mão rende 6 frutos | 1 | 7 | 4 | 1 |

Cada coluna mostra um intervalo próprio. Não é possível atribuir a todos o valor máximo ao mesmo tempo. Cada divisão soma 12. Esses intervalos dependem das hipóteses adotadas e podem mudar se elas mudarem. O exercício não determina que se use o ponto médio, o mínimo ou o cenário mais generoso.

</details>

## Volte a considerar os horários

Agora a pergunta é outra. A água chegou pelo menos uma vez? Aqui, uma noite dura seis unidades de tempo. Cada intervalo inclui o instante inicial e exclui o final. Use registros confiáveis e comparáveis, referentes ao mesmo ponto de saída de água, à mesma noite e ao mesmo relógio.

| Registros | O que se pode afirmar? |
| --- | --- |
| Sem água de 0 a 3 e de 4 a 6 | Faltam registros de 3 a 4. Não se sabe se a água chegou. |
| Sem água de 0 a 3 e de 3 a 6 | Os registros cobrem a noite inteira. A água não chegou. |
| As duas metades da noite sem água, como acima, mais um relato de que houve água entre 2 e 4 | Os registros se contradizem. Guarde os três. |
| Sem água de 1 a 3, um relato de que houve água entre 2 e 3 e outro entre 3 e 4 | Questione o primeiro relato de presença de água. O segundo ainda sustenta a conclusão de que a água chegou. |

Sem os horários, o [modelo original](../../research/outcomes/orchard.ts) não consegue combinar registros parciais. O [exemplo com datas](../../research/outcomes/window.ts) verifica que parte da noite os registros cobrem em conjunto. Mesmo que outro relato continue válido, a contradição ainda precisa ser analisada.

**Uma observação, duas versões.** Suponha que os registros indiquem falta de água de 2 a 4. Segundo uma versão, alguém viu água entre 1 e 4. Uma versão posterior situa a mesma observação entre 2 e 5. Cada versão, isoladamente, poderia ser compatível com os registros. Para que ambas fossem verdadeiras, a observação teria de ocorrer entre 2 e 4, justamente quando não havia água na saída. Se fossem duas observações distintas, uma poderia ter ocorrido antes e a outra depois.

🟡 Na [comparação](../../research/outcomes/versions.test.ts), mantenha as duas versões. Confirme se ambas se referem ao mesmo evento e sinalize as mudanças para revisão antes de usar a observação para propor uma divisão das cotas. Ampliar o intervalo, por si só, não resolve uma contestação anterior. Sem o registro anterior, o teste não consegue detectar se houve ampliação do intervalo.

## Guarde o recibo antigo

🟡 Em outro exemplo, o plantio e a tubulação juntos rendem 8 frutos. Outros 4 também dependem do plantio. Suponha que, para colher esses 4, baste que a água chegue uma vez. Ela pode vir de um reservatório de água da chuva ou da tubulação. Quem plantou tem cartão. Confirmou-se que quem instalou a tubulação não tem cartão. Os mesmos [recibos](../../research/outcomes/fruit-receipts.csv) registram 8 para quem plantou e 4 para o patrimônio comum.

| O que um teste nas mesmas condições, mas com a tubulação fechada, revela sobre os outros 4 frutos? | O que se pode concluir com essas hipóteses? |
| --- | --- |
| A água chega do reservatório | A divisão proposta de 8 e 4 corresponde aos dois recibos. |
| A água não chega em nenhum momento da noite | Os dois talhões dependem da tubulação. Se a divisão correta fosse de 6 e 6, quem plantou teria recebido 2 a mais e o patrimônio comum, 2 a menos. |
| Falta a observação decisiva ou há dúvidas sobre sua validade | Deixe a proposta de divisão em aberto. Guarde os recibos do que foi efetivamente recebido. |

A segunda linha muda a explicação da colheita. Ela não desfaz uma transferência anterior. ❓ Quem arca com a diferença se surgirem evidências mais fortes depois?

## Um breve teste de leitura às cegas

Leia uma das versões na [tabela de perguntas](../../research/outcomes/replay/questions.tsv). Avalie cada item separadamente. Use Y quando as evidências sustentarem a afirmação, N quando a contradisserem, U quando forem insuficientes e C quando houver conflito entre elas. Considere as observações apresentadas como dados do exercício.

<details>
<summary>Veja o que aconteceu</summary>

Em quatro sessões separadas, a IA leu 20 itens por sessão, sem acesso ao gabarito. Tomando a versão A como referência, a versão B trocou o inglês pelo chinês tradicional e vice-versa. A versão C trocou entre si as identificações de iniciante e líder do projeto. A versão D omitiu essas identificações. Os códigos e a ordem dos itens também mudaram.

Todas as [respostas iniciais](../../research/outcomes/replay/first-responses.tsv) coincidiram com o [gabarito preparado de antemão](../../research/outcomes/replay/key.tsv). As três fichas que mostravam apenas o resultado da equipe completa ainda não permitiam saber quanto se colheria sem a tubulação. Bastou acrescentar um único talhão que ficou sem água para refutar a afirmação de que todos os talhões antes atendidos continuavam abastecidos.

As sessões usaram modelos da mesma família. Alguns itens repetiam de propósito uma mesma pergunta. Essas 80 avaliações não permitem estimar com que frequência os avaliadores reais erram nem dizer se uma política de recompensas é justa.

O primeiro gabarito e as respostas foram registrados juntos no Git. Só com o histórico do Git, não dá para saber o que foi escrito primeiro. Um [segundo exercício](sheets.md) registra as perguntas e o gabarito à parte, antes de coletar as respostas.

</details>

[Compare as colheitas possíveis](../../research/outcomes/alternatives.test.ts) · [Confira os intervalos de tempo](../../research/outcomes/window.test.ts) · [Confira de novo as respostas registradas](../../research/outcomes/replay.test.ts)

```sh
bun test ./research/outcomes
```
