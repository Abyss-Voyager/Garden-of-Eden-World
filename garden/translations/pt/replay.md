# Trocar duas linhas de lugar pode mudar a parcela de alguém?

[📚 Guia de leitura](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [Pergunta anterior sobre arredondamento](compare.md) · [Deixe uma anotação](note.md)

Os projetos, os meses registrados e as ações continuam iguais. Duas linhas trocam de lugar. Antes de abrir a resposta, anote seu palpite. **Quantos dos 303 valores vão mudar?**

<details>
<summary>Confira seu palpite</summary>

**75 valores mudaram.** Neste teste, 2 aumentaram e 73 diminuíram. A maior variação foi de 21,63 OP. A única mudança foi trocar de lugar dois registros do mesmo desenvolvedor e da mesma ferramenta. Os registros eram de meses diferentes.

Guarde tanto seu palpite quanto o que você observou. Se outra pessoa vir só a segunda anotação, não terá como saber se você mudou de ideia.

Quanto os valores mudaram? Após o arredondamento dos 75 valores que mudaram, os aumentos somam 21,93 OP e as reduções, 21,99 OP. Quando lemos o arquivo de atividades inteiro de trás para a frente, também mudam 75 valores. Os aumentos somam 3 117,33 OP e as reduções, 3 117,39 OP. Nas duas comparações, continuam iguais os mesmos 220 valores zerados e os mesmos 8 que já tinham atingido o limite.

As duas linhas só diferem na coluna do mês. Se você trocar apenas os meses entre si, vai obter exatamente o mesmo arquivo que obteria ao trocar as linhas inteiras de lugar. Isso conta como uma única observação. Lemos o código do projeto original e usamos nosso próprio [segundo método de cálculo](../../research/conditions/second-approach.ts) para refazer as contas com as linhas na ordem original e depois na ordem inversa.

</details>

## De onde vieram os 0,04 a mais?

Neste exemplo, OP é a unidade usada para contar os tokens. Para uma rodada da Optimism dedicada a ferramentas de desenvolvimento, usamos [cinco tabelas de entrada](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data) e [as configurações](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). Ao comparar os projetos pelo identificador, nosso cálculo bateu com [os valores exibidos](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) em **303 de 303** projetos, incluindo 220 com valor zero. Antes do arredondamento, o total calculado foi de 500 000 OP com um erro inferior a um milionésimo de OP. Ao arredondar cada linha para duas casas decimais, 44 valores aumentaram e 31 diminuíram. A soma chegou a 500 000,04 OP.

Assim, conseguimos reproduzir a diferença no nosso cálculo. O [arquivo publicado](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217) serve para exibir os resultados. Ele não comprova qual execução do cálculo o gerou nem se alguém recebeu algum pagamento.

## Os mesmos registros em outra ordem

| Teste | Aumentaram | Diminuíram | Sem alteração | Soma em OP |
| --- | ---: | ---: | ---: | ---: |
| Ordem original | 0 | 0 | 303 | 500 000,04 |
| Trocar de lugar apenas as duas linhas mencionadas acima | 2 | 73 | 228 | 499 999,98 |
| Inverter a ordem de todas as linhas de atividade | 39 | 36 | 228 | 499 999,98 |
| Ordenar por mês, do mais antigo para o mais recente | 42 | 33 | 228 | 500 000,02 |
| Inverter a ordem apenas dentro de cada bloco de linhas consecutivas do mesmo mês | 0 | 0 | 303 | 500 000,04 |
| Inverter apenas a ordem das linhas de pacotes de software | 0 | 0 | 303 | 500 000,04 |

Compare cada linha com a da ordem original. Dois testes dão o mesmo total de 499 999,98. Ao inverter toda a sequência, a maior variação é de 459,11 OP. Em todos esses testes, os mesmos projetos continuam atendendo aos requisitos.

**Por que a ordem importa neste caso?** Imagine um cano que se divide em dois. O lado oeste tem peso 1. Para o lado leste, há duas leituras, 1 e 3. Fique com a última. Agora a proporção entre os pesos é de 3 para 1. Se você ler as mesmas anotações na ordem inversa, a proporção passa a ser de 1 para 1.

O [cálculo](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135) usa o [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563). Quando uma conexão entre os mesmos pontos aparece de novo no mesmo sentido, o [grafo](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html) atualiza o peso dela. Só entram no grafo pesos positivos. Um registro lido mais adiante no arquivo pode corresponder a uma data anterior. Como a [etapa de distribuição](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74) divide um orçamento fixo, uma mudança pode afetar outros projetos.

## O que mudaria a conclusão?

Depois de inverter toda a sequência, fizemos um teste com apenas dois registros. Seguindo a ordem do arquivo, escolhemos a primeira combinação de desenvolvedor e ferramenta em que o primeiro e o último registro com peso positivo eram de meses diferentes. Trocamos de lugar apenas esses dois registros. Em outro teste, mudamos apenas a [tolerância usada para encerrar o cálculo](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html) de `1e-8` para `1e-12`. Nesse último teste, 6 valores variaram em 0,01 OP cada um.

Dois programas distintos chegaram aos mesmos resultados tanto para os valores originais quanto para a inversão de todas as linhas de atividade. Ambos se basearam no mesmo método de origem. O teste com apenas dois registros foi feito depois. Esses testes não revelam as intenções de ninguém nem qual ordem a comunidade prefere.

❓ Qual ordem faz diferença para a tarefa? Experimente inverter a ordem das páginas de um registro sem mexer nas datas. Depois, tente mudar as próprias datas. [Veja o que acontece se faltar uma página](missing.md).

[Exemplos sem conexão com a internet](../../research/conditions/replay.test.ts) · [Repetir o cálculo, se quiser](../../research/conditions/replay.ts) · [Como as pontuações chegam ao sistema de distribuição](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

Na pasta raiz do projeto, `bun test ./research/conditions/replay.test.ts` usa dados fictícios. Com o Bun 1.3.14, `bun run research/conditions/replay.ts --fetch` baixa 7 arquivos de dados públicos definidos de antemão, verifica suas impressões digitais e exibe os totais e as contagens. Nos campos com nomes terminados em `Cents`, os valores estão em centésimos de OP.
