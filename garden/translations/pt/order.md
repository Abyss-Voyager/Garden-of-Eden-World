# Quando muda a ordem das perguntas ou o código de cada uma

[📚 Guia de leitura](guide.md) · [English](../../research/outcomes/replay/languages/order-plan.md) · [🌐 15](../README.md)

↪ [A mesma pergunta, duas respostas](results.md)

**🟡 Novo teste escolhido após [a primeira rodada](sheets.md)** · [Folha de perguntas](../../research/outcomes/replay/languages/questions.tsv)

Na primeira rodada, as respostas do modelo divergiram do gabarito em três edições. As divergências se concentraram nos mesmos dois tipos de pergunta. O texto, o código, a posição e as perguntas ao redor mudaram ao mesmo tempo. Vamos examinar duas dessas mudanças separadamente. Isso não permite isolar o efeito do idioma como um todo.

## Plano definido antes da coleta de respostas para o novo teste

Use exatamente as oito perguntas de cada edição, as mesmas instruções em inglês apresentadas abaixo e o mesmo identificador de modelo local, Qwen3.8 Flash Next. Escolhemos as três edições com divergências depois de observar os resultados. O inglês serve de referência. Siga a ordem en, zh-Hant, de, th. Mantenha as respostas deste teste separadas das da primeira rodada.

> Classifique cada pergunta fictícia com base apenas nas evidências apresentadas nela. Trate cada item como um caso independente. Responda Y se as evidências sustentarem a afirmação da pergunta, N se a contradisserem, U se forem insuficientes para saber o que aconteceu e C se os registros sobre o mesmo evento forem conflitantes. Nunca presuma fatos que não tenham sido mencionados. Devolva apenas um objeto JSON que tenha como chaves os códigos dos itens e como valores os rótulos de uma única letra em formato de texto. Não inclua explicações nem blocos de código.

1. Atribua aos itens de 1 a 8 os códigos `B4 G2 W8 D5 Z1 K7 P9 S3`, nessa ordem. Forme pares com o código e o texto de cada pergunta. Sem deslocamento, essa é a configuração de referência.
2. **Só a ordem das perguntas**. Desloque os oito pares de 0 a 7 posições para a esquerda. Os pares que saem do início passam para o fim. Cada item mantém seu código e passa por todas as posições.
3. **Só os códigos**. Mantenha as perguntas na ordem dos itens. Desloque a lista de códigos de 0 a 7 posições para a esquerda, passando os primeiros para o fim. Cada item recebe todos os códigos, um por vez, sem mudar de posição.
4. Para cada deslocamento, teste primeiro a ordem e depois os códigos. Passe pelas quatro edições em cada etapa. Quando o deslocamento é zero, os dois testes usam de propósito a mesma instrução com as mesmas perguntas em cada edição. As respostas podem diferir mesmo sem nenhuma mudança. São 64 solicitações e 512 rótulos. Em cada edição, as duas repetições de referência contam como duas observações de uma única entrada.
5. Faça uma solicitação por folha. Inclua as instruções, uma quebra de linha e um objeto JSON compacto com as chaves na ordem indicada. Não envie arquivos, o gabarito nem respostas anteriores. Guarde a primeira resposta de cada solicitação. Marque como ausente todo rótulo que faltar. Classifique como inválidos os rótulos fora do formato e as respostas que não puderem ser interpretadas. Mostre as rodadas incompletas. Nunca as substitua por novas tentativas.

**Previsões.** Compare a resposta de cada item com o gabarito existente e com as outras respostas ao mesmo item. Marque as divergências por item, os rótulos ausentes ou inválidos, as mudanças quando só a ordem ou os códigos variam e as diferenças entre as repetições de referência. Se esses detalhes não fizerem diferença, esperamos a mesma resposta em todos os deslocamentos. Qualquer mudança merece investigação. Mesmo que nada mude, o texto das perguntas e outras possíveis causas ainda não testadas continuarão em aberto. Oito itens e um único modelo não bastam para classificar idiomas ou decidir quem merece uma recompensa.

## Acréscimo feito antes de receber qualquer resposta do novo teste

Nas primeiras 15 edições, houve oito combinações distintas de ordem e códigos. Um item podia ocupar a mesma posição e ter o mesmo código em duas edições e ainda assim receber respostas diferentes. Primeiro, vamos reenviar sem alterações as folhas originais em que houve divergência. Depois, faremos a comparação das 64 folhas três vezes ao todo. Mantenha o plano original e apresente os resultados do primeiro bloco à parte.

| Lote | Folhas | Rótulos | O que permanece igual? |
| --- | ---: | ---: | --- |
| Instruções e perguntas originais, oito rodadas de zh-Hant, de, th | 24 | 192 | O texto, as instruções, o código e a posição de cada item original |
| Comparação inicial com as 64 folhas acima | 64 | 512 | Um fator por vez |
| Duas repetições adicionais dessa comparação | 128 | 1 024 | Solicitações idênticas às do primeiro bloco |

[A ordem e os rótulos exatos](../../research/outcomes/replay/languages/design.ts) definem 216 novas solicitações com 1 728 campos de resposta. Uma resposta em branco conta como ausente. Se o JSON estiver malformado ou tiver uma chave repetida, a folha inteira é inválida. Em uma folha bem formada, se faltar um código, a resposta correspondente conta como ausente. Se o formato do rótulo estiver errado, a resposta é inválida. Informe cada categoria separadamente. Só há divergência se o rótulo for legível. Compare as respostas ao mesmo item dentro de cada edição e inclua as duas repetições de referência. Registre separadamente as variações entre solicitações idênticas e as que ocorrem entre solicitações diferentes. Não conte entradas idênticas ou chamadas repetidas ao mesmo modelo como se fossem respostas de pessoas diferentes.

A interface local informa o nome do modelo. Não verificamos a temperatura de amostragem, a semente aleatória nem o funcionamento do cache. Também não há garantia de que as respostas sejam independentes. Se a resposta mudar após um deslocamento, isso não prova que o deslocamento causou a mudança. Relate as diferenças mesmo que contrariem a previsão. Preserve as três divergências originais. Esses resultados não servem para tomar decisões sobre pessoas ou pagamentos.

**O que significa “primeira resposta”.** Na rodada inicial, registramos uma tentativa do agente local em cada uma das 15 folhas. Salvamos o JSON devolvido pela interface local. O texto que ficou fora do JSON extraído não está disponível. Na nova comparação, aceite apenas uma tentativa do agente local com o mesmo identificador. Se a interface não conseguir fornecer a resposta, registre o erro à parte. Uma resposta ilegível é inválida. Uma resposta vazia sem indicação de erro conta como ausente. Se a execução for interrompida, guarde todas as folhas disponíveis.
