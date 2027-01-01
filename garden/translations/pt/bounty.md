# Recompensas e usos do token de governança

[📚 Guia de leitura](guide.md) · [English](../../governance/bounties/README.md) · [🌐 15](../README.md)

↪ [Duas horas reservadas. Quanto desse tempo você poderia usar?](compute.md) · [Uma ferramenta. Quantos problemas ela resolveu?](one.md)

**Versão para discussão 0.1** · [繁體中文](../../社區規則/懸賞機制與治理代幣草案.md) · [Governança das seis árvores](matrix.md) · [Recompensas para desenvolvedores](work.md) · [Livro-razão de exemplo](ledger.md)

🟡 Proposta da IA ou exemplo fictício · ❓ Pergunta em aberto. Esta proposta não emite tokens, não implanta contratos nem autoriza pagamentos.

[Como Drips Wave, Drips, EAS, Allo e UMA poderiam funcionar juntos](components.md) · Inclui verificações de assinatura e de pagamento.

[Contrato central](contract.md) · Simule o último pagamento e a alternativa de reembolso.

> **Posso oferecer meus próprios tokens de governança como recompensa pela solução de um problema que não consigo resolver. Se você o resolver, poderá oferecer esses tokens como recompensa pela resposta à sua próxima pergunta.**

## 🎯 O que é preciso para considerar um problema resolvido?

Primeiro, a comunidade discute publicamente os critérios de aceitação, como medir o valor e como distribuir as recompensas. **Cem envios de código que produzem um único resultado verificável rendem um único registro no histórico de contribuições.** A atividade por si só não rende tokens. Quem resolve o problema administra seus próprios custos de computação. Gastar mais ou menos não altera o mérito da contribuição.

🟡 Escolha duas cotas acordadas no [livro-razão de exemplo](ledger.md). Altere os pagamentos em uma cópia para testar se uma ferramenta consegue detectar um erro.

| Teste | Quem identificou o problema tem 30 a receber | Quem melhorou o mapa tem 100 a receber | O que a ferramenta deve informar? |
| --- | ---: | ---: | --- |
| Pagamentos corretos | Recebeu 30 | Recebeu 100 | O total é 130. Cada pessoa recebeu a cota que lhe cabia. |
| Pagamentos distribuídos incorretamente | Recebeu 60 | Recebeu 70 | O total continua sendo 130. Uma pessoa recebeu 30 a mais e a outra ainda tem 30 a receber. |

Conferir apenas o total deixa passar o erro do segundo caso. A ferramenta deve apontar as duas divergências e não emitir alerta no primeiro caso. Mesmo que três issues descrevam essa correção, o resultado é um só. Para afirmar que a ferramenta também detecta pagamentos registrados em duplicidade, é preciso um teste específico.

## 🟡 Como funciona uma recompensa

| Etapa | O que acontece com os tokens e as evidências? |
| --- | --- |
| 📣 Publicar | Abra uma issue no GitHub com a descrição do problema, exemplos de aceitação, a versão das regras, o prazo e a recompensa. O solicitante bloqueia seus próprios tokens. Outras pessoas podem aumentar a recompensa. Registre cada depósito separadamente. |
| 🧩 Tentar | Qualquer pessoa pode aceitar o desafio. Envie uma comparação entre o antes e o depois, evidências reproduzíveis e um registro do trabalho de cada pessoa. Quem resolve o problema não precisa financiar a recompensa oferecida pelo solicitante. |
| 🔬 Revisar | Repita o teste nas condições publicadas no início do trabalho. Verifique o resultado, procure pedidos de recompensa em duplicidade, identifique os colaboradores e confira as cotas e a elegibilidade. Qualquer pessoa pode apresentar um contraexemplo. Integrar o código, por si só, não libera tokens. |
| ⚖️ Contestar | Preserve as evidências conflitantes e retenha o valor em questão durante a análise. O fim do prazo não pode levar a um reembolso enquanto houver uma reivindicação pendente. |
| 🍎 Aceitar | Divida a recompensa bloqueada de acordo com a contribuição de cada pessoa. Quem resolveu o mesmo problema em conjunto divide a mesma recompensa. Registre quanto é devido a cada pessoa, quanto já foi pago e quanto falta pagar. Em um pagamento complementar, pague apenas o saldo restante. |
| 🔓 Expirar | Se o prazo terminar sem resultado aceito, sem análise pendente e sem disputa em aberto, devolva os depósitos não utilizados a quem fez cada um deles. |

Os **tokens bloqueados** continuam existindo e aguardam análise, liberação ou devolução. Os **tokens queimados** saem de circulação. O pagamento da recompensa transfere tokens existentes de quem a financiou para quem resolveu o problema, sem emitir uma nova recompensa pelo mesmo trabalho.

Para receber uma recompensa individual, é preciso ter um cartão de identidade intransferível (SBT). Se for confirmado que um colaborador não tem cartão, a cota dele vai para o [patrimônio comum](shade.md). Nem mesmo o líder do projeto pode retirar recursos desse patrimônio. 🟡 Se a elegibilidade ainda não estiver esclarecida, deixe a cota pendente. Registre separadamente os pagamentos, o reconhecimento e os recursos compartilhados.

## 🪙 O que mais o token de governança poderia fazer?

A ideia do token de governança nasceu do patrimônio comum. Os primeiros colaboradores poderiam ganhar tokens por resultados verificados antes mesmo da chegada de um patrocinador. Cada pessoa decide se quer ficar com eles. Se os tokens mudarem de mãos, o trabalho continuará registrado em nome de quem o realizou. Pode não haver comprador para um token. A receita do projeto não garante nenhum pagamento individual.

| 🟡 Uso | O que poderíamos tentar? |
| --- | --- |
| Recompensas | Ofereça tokens como recompensa pela solução de um problema ou junte-se a outras pessoas que já apoiam a mesma questão. |
| Revisão científica | Encomende a reprodução de um estudo, uma avaliação do valor de um conjunto de dados ou uma busca por contraexemplos. Refutar uma afirmação pode resolver uma questão. Reproduzir um resultado já estabelecido acrescenta evidências ao registro existente. |
| Governança | Proponha o que a comunidade deve apoiar a seguir. O saldo de tokens não prova que uma afirmação seja verdadeira. Mesmo quem acabou de chegar e não tem tokens pode contestá-la. |
| Vínculo com um cartão intransferível | Vincule os resultados reproduzíveis, seu alcance e seus efeitos posteriores a quem contribuiu para eles. Explore como isso poderia ajudar na escolha de revisores. Comprar um token não transfere o conhecimento de outra pessoa ao comprador. |
| Troca por U ou capacidade de processamento | Se alguém se comprometer, à parte, a fornecer dinheiro ou tempo de uso de máquinas, quem tiver tokens poderá guardá-los ou trocar parte deles pelos recursos oferecidos. |

## 🟡 Experimente com 100 tokens

Suponha que uma pessoa com cartão receba 100 tokens por resolver um problema. Um patrocinador reserva, à parte, uma quantia em U (USDT neste exemplo). Um provedor oferece tempo de uso de um modelo específico de GPU. Ambos os recursos vêm de fora do patrimônio comum. Os números a seguir são ilustrativos. Não há garantia das taxas de troca nem da disponibilidade dos recursos.

| Opção | Tokens alocados | O que recebe quem resolveu o problema |
| --- | ---: | --- |
| Guardar ou oferecer outra recompensa | 50 | Guardar 50 tokens |
| Trocar 10 tokens por 5 U | 30 | Receber 15 U |
| Trocar 10 tokens por 1 hora de GPU | 20 | Usar 2 horas de GPU |

> Nestes exemplos, só a confirmação do cancelamento libera os tokens não utilizados. Se os 15 U chegaram e o pedido de acesso ao equipamento ainda está pendente, há 50 tokens disponíveis, 20 reservados e 30 queimados.

**Guarde 50 tokens e queime 50 após a entrega.** Cada token só pode ser usado uma vez. Se a pessoa receber 15 U, mas não receber o tempo de computação em GPU, queime apenas 30 e guarde 70. Se nenhum dos recursos for entregue, guarde todos os 100. Registre separadamente no livro-razão os tokens, os valores em U, as especificações do equipamento e o uso efetivo.

## ❓ Questões em aberto

- Quais evidências são suficientes? Como a comunidade deve reconhecer o mérito de soluções concorrentes, da identificação do problema e da verificação independente? Quem pode resolver uma disputa sem avaliar o próprio trabalho?
- Quem pode emitir tokens e em que quantidade? Como os direitos de governança são adquiridos, transferidos e extintos? Depois de uma transferência, que peso devem ter as contribuições anteriores, a posse de tokens ou outras condições nas recompensas futuras?
- Quem fornecerá U e capacidade de processamento? Como a comunidade deve definir as condições, lidar com entregas parciais e verificar se os mesmos recursos foram prometidos mais de uma vez?

[Jardim do Éden](README.md) · [Como enviar um contraexemplo](CONTRIBUTING.md)
