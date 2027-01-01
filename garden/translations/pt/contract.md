# Um contrato inteligente central para o Jardim

[📚 Guia de leitura](guide.md) · [English](../../governance/core-contract.md) · [🌐 15](../README.md)

↪ [O que prometemos?](promise.md) · [Duas horas reservadas. Quanto desse tempo você poderia usar?](compute.md) · [Uma ferramenta. Quantos problemas ela resolveu?](one.md)

[🟡 A fórmula curta pressupõe que não há transferências com situação incerta. Veja o exemplo separado para valores em trânsito.](balance.md)

**🟡 Versão para discussão 0.1** · [繁體中文](../../社區規則/伊甸園核心智能合約草案.md) · [Recompensa](bounty.md) · [Seis árvores](matrix.md) · [Livro-razão](ledger.md)

> **Uma pessoa já recebeu 70 de 100 tokens. Quanto ainda se pode pagar a ela?** No máximo 30. Se houver uma disputa sobre esse saldo, não pague mais nada até que ela seja resolvida.

Imagine uma caixa com cadeado e um talão de recibos. A caixa consegue contar o que há dentro dela. Alguém ainda precisa verificar se a água chegou ao pomar. Este documento descreve uma possível solução. Nenhum contrato, carteira, token ou pagamento foi ativado.

## Quem faz o quê?

| Onde | Responsabilidade | O que, por si só, não pode liberar um pagamento |
| --- | --- | --- |
| GitHub | Descrever o problema, publicar os testes de aceitação e guardar a versão enviada. | Abrir issues, enviar alterações ou mesclar código. |
| Comunidade e IA | Antes do início do trabalho, a comunidade define quais evidências são suficientes, como medir o benefício e como distribuir a recompensa. A IA ajuda a comparar os resultados e a identificar objeções nas seis árvores. | Um voto, uma pontuação atribuída pela IA, a aprovação de um líder ou uma assinatura sem evidências que a sustentem. |
| Contrato central | Conferir os termos acordados, a autorização, os recursos disponíveis, a elegibilidade e as cotas ainda não pagas. Registrar as movimentações efetivas. | Uma promessa, uma segunda cópia de um recibo ou um cronômetro chegando a zero. |

Um [contrato na Ethereum](https://ethereum.org/en/developers/docs/smart-contracts/) precisa de uma transação para ser executado. É preciso fornecer a ele os [dados externos](https://ethereum.org/en/developers/docs/oracles/). Quem envia uma análise apresenta uma afirmação que o contrato pode conferir com base em suas regras. A assinatura identifica a origem da afirmação. As outras pessoas ainda precisam ter condições de repetir o teste.

**Cem envios de código que produzem um único resultado útil e verificado rendem um único registro de resultado.** Várias pessoas podem ter contribuído para esse resultado. Seus gastos com computação não aumentam nem diminuem o mérito de cada uma. Uma tentativa malsucedida só pode sustentar uma descoberta à parte se resolver uma questão distinta em um teste próprio.

## 🟡 Uma recompensa, dois desfechos possíveis

Um solicitante deposita 80 tokens e um apoiador deposita 20 do mesmo ativo. Suponha que não haja taxas. A tarefa é detectar um pagamento enviado ao destinatário errado em um [livro-razão de teste](bounty.md). **O valor de 130 faz parte dos dados de teste. A recompensa é de 100.**

| Etapa | O que muda | Valor ainda retido |
| --- | --- | ---: |
| Abrir `B-01` conforme `v1` | Fixe os termos e o prazo. Só chegaram 80. Registre à parte os 20 prometidos. | 80 |
| Completar o depósito | Os 20 chegam. Vincule os dois registros da transferência a esse único depósito. | 100 |
| Revisão | Três issues descrevem a mesma correção. Teste os pagamentos corretos e os incorretos. Guarde as objeções junto com as evidências. | 100 |
| A · Aceitar `O-01` | Neste exemplo, uma única pessoa elegível resolveu o problema e tem direito à recompensa integral. Registre 100 como valor devido. | 100 |
| A · Pagar uma parte | Confirme o recebimento de 70. Apresentar o mesmo comprovante de novo não altera o saldo. | 30 |
| A · Contestar o resultado | Retenha os 30 em disputa, mesmo depois do fim do prazo. Os últimos 30 só poderão ser pagos quando a contestação estiver resolvida e se o direito ao pagamento continuar válido. | 30 → 0 |
| B · Alternativa sem resultado que atenda aos critérios | Volte à etapa de revisão. O prazo termina sem resultado aceito, sem análise pendente, sem contestação em aberto e sem dúvidas sobre pagamentos. Devolva os depósitos originais de 80 ao solicitante e de 20 ao apoiador. | 100 → 0 |

A e B são alternativas. Depois que uma cota é reservada para um resultado aceito, o simples fim do prazo não pode convertê-la em reembolso. Uma transferência confirmada permanece no registro mesmo que surjam novas evidências.

## 🟡 Oito tarefas para a mesma caixa

| Tarefa | O que verificar |
| --- | --- |
| 1 · Bloquear | Identifique a recompensa, os termos, o ativo, a rede e os financiadores. Conte cada depósito efetivamente recebido uma única vez. Autorize uma única instância a fazer os pagamentos de cada fundo. |
| 2 · Verificar a elegibilidade | Recompensas individuais exigem um cartão de identidade intransferível (SBT). Se a situação ainda for incerta, mantenha a cota retida. Se for confirmado que a pessoa não tem cartão, destine a cota ao patrimônio comum protegido. O líder do projeto não pode retirá-la. |
| 3 · Manter a contabilidade | Separe compromissos, valores devidos, fundos em trânsito e recebimentos confirmados. Relacione cada transferência à sua origem e ao seu destino. |
| 4 · Distribuir as cotas | Aplique o método publicado às contribuições aceitas. A soma das cotas não pode exceder o valor do fundo. Um nome novo ou uma nova prova não dão direito a outra cota pelo mesmo trabalho. |
| 5 · Pagar | Pague apenas o saldo em aberto de uma cota autorizada e sem contestação, sempre ao destino acordado. Se a transferência falhar, o valor continua devido. Em caso de dúvida sobre o recebimento, reserve o valor e concilie os registros antes de qualquer nova tentativa. |
| 6 · Evitar pedidos de pagamento em duplicidade | Confira o saldo restante de cada cota e a autorização de uso único. Efetue o pagamento e registre-o na mesma operação. Mesmo quando o total está correto, o destinatário pode estar errado. |
| 7 · Reembolsar | Use os registros dos depósitos originais. Nunca use as mesmas unidades para um pagamento e um reembolso. Concilie cada devolução separadamente. |
| 8 · Retirar tokens de circulação em caso de troca opcional | Reserve à parte as unidades escolhidas. Queime apenas os tokens correspondentes à entrega confirmada de uma oferta financiada separadamente. O pagamento de uma recompensa apenas transfere tokens já existentes. |

**Para cada recompensa e cada ativo**, o valor recebido é igual à soma dos recursos ainda retidos, dos pagamentos individuais confirmados, das transferências para o patrimônio comum e dos reembolsos. As obrigações em aberto fazem parte do valor retido até a quitação. Confira tanto o total quanto o valor destinado a cada pessoa. Não some uma obrigação ao saldo de caixa.

<details>
<summary>O que o próximo revisor precisa conseguir reproduzir?</summary>

Guarde a versão do código-fonte, os testes, os dados de entrada, os resultados, os contraexemplos e os vínculos entre envios equivalentes. Associe a análise à recompensa, à versão e à impressão digital dos termos, ao resultado, às cotas de cada contribuição, à autoridade responsável pela análise e à situação da disputa. Confira a validade de tudo isso antes da liquidação. Uma decisão que substitua outra deve fazer referência à anterior.

Uma autorização identifica a rede, o contrato, a recompensa, os termos, o resultado, a cota, o destinatário, o ativo, o valor, o vencimento e o ID único da autorização. Um comprovante identifica a rede, a transação e a transferência específica. Duas transferências na mesma transação podem ser distintas. Duas soluções com nomes diferentes podem ser equivalentes. Para determinar essa equivalência, são necessárias evidências e uma análise fora do contrato.

Mantenha os vínculos entre identificadores e pessoas, os segredos e os comprovantes privados fora do Git e dos dados públicos da blockchain. Use identificadores fictícios aqui. Uma versão futura poderá usar uma carteira comum. A posse de uma carteira, por si só, não comprova que a pessoa tenha uma identidade única no sistema.

As [cinco integrações possíveis](components.md) descrevem outras formas de fornecer evidências ou liquidar uma recompensa. Se um fundo do Allo for escolhido para fazer o pagamento, o contrato central registra a liquidação e não pode enviar o mesmo dinheiro novamente. Nenhuma das cinco integrações é necessária para este exercício teórico.

</details>

## 🟡 O que permanece separado?

- O líder pode decidir como usar os recursos do projeto que estiverem livres de restrições. O [livro-razão do projeto](ledger.md) distingue uma doação voluntária de um valor já devido. O líder não pode se apropriar das recompensas bloqueadas nem retirar recursos do patrimônio comum.
- Emitir tokens de governança por trabalho verificado na fase inicial exigiria uma decisão à parte. Sem resultado útil, o esforço por si só não justifica a emissão. A chegada posterior de um patrocinador não gera automaticamente uma segunda recompensa.
- Depois de receber 100, quem resolveu o problema segue um [exemplo de troca](bounty.md) à parte. Guarda 50, oferece 30 em troca de 15 U e 20 em troca de duas horas de uso de GPU. Aqui, U significa USDT. Se apenas os 15 U forem entregues e o cancelamento do pedido de uso da GPU for confirmado, queime 30 e guarde 70. Se o pedido ainda estiver em aberto, mantenha os tokens correspondentes reservados. O exemplo não pressupõe preço fixo, garantia de resgate nem retirada de recursos do patrimônio comum.

## ❓ O que falta decidir antes de implementar o contrato?

Quem pode certificar os resultados e a situação do cartão, contestar uma decisão, resolver conflitos ou suspender um pagamento? Por quanto tempo os recursos podem ficar retidos? E se alguém perder a carteira ou descobrir um erro depois do pagamento? Qual blockchain a comunidade aceitaria? E quais ativos, taxas, regras de arredondamento, limites de emissão, formas de lastro e poderes para atualizar o contrato?

[Envie um contraexemplo no seu idioma](CONTRIBUTING.md)
