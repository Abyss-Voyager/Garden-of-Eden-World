# Recursos

[📚 Guia de leitura](guide.md) · [English](../../trees/resources/README.md) · [🌐 15](../README.md)

[Jardim](README.md) · [繁體中文](../zh-Hant/README.md) · [Filosofia](causes.md)

## O que pode mudar um resultado?

🟡 Em um pomar fictício, a água precisa chegar ao ponto de saída indicado até o amanhecer. Suponha que a bomba precise de energia elétrica para funcionar. Um reservatório elevado cheio pode abastecer a saída por conta própria. Os dois caminhos passam pela mesma válvula. Um medidor preciso ou uma testemunha independente pode informar se a água chegou dentro do prazo.

Considere cada linha um teste à parte. Neste modelo, cada meio de observação ativo acompanha o período inteiro. Em cada teste, só muda o que está indicado na coluna do meio.

| Condições fixas | Mudança | O que podemos verificar? |
| --- | --- | --- |
| Reservatório vazio, válvula aberta, com energia e apenas o medidor para observar | Ligue a bomba | Antes não chegava água. Agora chega. |
| Reservatório cheio, válvula aberta, com energia e apenas o medidor para observar | Ligue a bomba | A água chega nas duas situações. |
| Reservatório vazio, válvula aberta, sem energia e apenas o medidor para observar | Ligue a bomba | A água não chega em nenhuma das duas situações. |
| Reservatório cheio, bomba ligada à energia e funcionando, apenas o medidor para observar | Feche a válvula compartilhada | Antes chegava água. Agora não chega. |
| Reservatório vazio, válvula aberta, bomba ligada à energia e funcionando, sem testemunha | Remova o medidor | Antes era possível confirmar a chegada da água. Agora não dá para saber se ela chega. |
| Reservatório vazio, válvula aberta, bomba ligada à energia e funcionando, sem medidor | Inclua uma testemunha | Antes não se sabia se a água chegava. Agora é possível confirmar que chega, sem nenhuma mudança na vazão. |

**Uma verificação das evidências à parte.** Fora do modelo, ver a saída seca por um instante não permite concluir se a água chegou. Uma observação confiável da presença de água no período comprova que ela chegou pelo menos uma vez. Se outro relato afirma que não houve água em todo esse mesmo período, os dois relatos se contradizem. Os exemplos [dos testes](../../research/outcomes/orchard.test.ts) deixam essa contradição visível. Esse caso adicional não faz parte das 64 configurações do modelo.

🟡 [Acrescente os horários](evidence.md) para ver quando dois registros de falta de água podem cobrir a noite inteira.

## Reproduza o experimento mental

O [modelo](../../research/outcomes/orchard.ts) explora as 64 configurações de seis interruptores, cada um ligado ou desligado. Ele agrupa em pares os casos que diferem na posição de um único interruptor, o que permite 32 comparações por interruptor. Os resultados decorrem das hipóteses adotadas. Ainda não sabemos com que frequência cada situação ocorre em um pomar real.

Com o Bun, execute estes comandos na raiz do projeto. Eles leem exemplos locais e dispensam pacotes externos.

```sh
bun run research/outcomes/orchard.ts
bun test ./research/outcomes ./integrations
```

O [exemplo de software](software.md) usa dois recursos diferentes. Uma lista de contribuições responde a perguntas sobre as funções registradas. Um grafo de dependências responde a perguntas sobre as conexões entre pacotes. Para verificar se determinado comportamento mudou, precisamos executar a função em questão em condições comparáveis.

❓ Neste modelo, as duas formas de abastecimento dependem da mesma válvula. Que observação mostraria que a alternativa de reserva está sujeita ao mesmo ponto de falha?

[O que conta como resultado?](outcomes.md) · [繁中原稿](../../六棵樹/資源樹/README.md)
