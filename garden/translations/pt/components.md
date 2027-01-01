# Como cinco projetos de código aberto poderiam apoiar uma única recompensa?

[📚 Guia de leitura](guide.md) · [English](../../governance/bounties/integrations.md) · [🌐 15](../README.md)

[繁體中文](../../社區規則/懸賞整合討論.md) · [Recompensas e tokens de governança](bounty.md) · [Governança das seis árvores](matrix.md) · [Livro-razão de exemplo](ledger.md)

[Contrato central](contract.md) · Uma única instância autorizada a pagar cada recompensa.

**🟡 Proposta de integração 0.1** · Os links apontam para arquivos de código-fonte públicos revisados. Nenhum serviço está conectado, nenhuma carteira foi habilitada e nenhuma recompensa foi paga.

> Um solicitante oferece 80 tokens. Um apoiador acrescenta 20. No máximo 100 tokens podem ser distribuídos, mesmo que todos os sistemas registrem o depósito.

## Dê a cada componente uma única função

| Componente | O que ele poderia fornecer? | O que ainda cabe ao Jardim fazer? |
| --- | --- | --- |
| 🎯 [Drips Wave · Tarefas](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/src/lib/utils/wave/types/issue.ts#L51-L81) | Repositório, número da issue, link do pull request e status de conclusão | Vincular as issues relacionadas ao mesmo resultado. Por si só, fechar uma issue ou ganhar pontos na plataforma não dá direito a reconhecimento no Jardim. |
| 💧 [Drips · Financiamento e distribuição](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L464-L560) | Origem, ativo, valor recebido e comprovante de uma contribuição | Rastrear a entrada efetiva dos recursos no fundo da recompensa. Registrar à parte as promessas e os valores ainda em trânsito. |
| 📜 [EAS · Atestados](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/IEAS.sol#L7-L18) | Uma declaração assinada sobre uma versão específica, com referências a declarações anteriores | Preservar evidências, condições e contraexemplos. Uma assinatura identifica quem assinou. O resultado ainda precisa de verificação. |
| ⚖️ [UMA · Contestações](https://github.com/UMAprotocol/protocol/blob/7e3bf5f39f09148e99a41280e78a6b14938c1a29/packages/core/contracts/optimistic-oracle-v3/interfaces/OptimisticOracleV3Interface.sol#L41-L128) | Uma afirmação precisa, um prazo para contestá-la e uma decisão | Decidir quais afirmações podem ser submetidas a uma decisão externa. A ausência de contestações no prazo não comprova a validade científica. Manter um canal para a comunidade apresentar evidências em contrário. |
| 🍎 [Allo · Fundo de recursos](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IAllo.sol#L221-L252) | Depósitos, cadastro de destinatários, alocações e pagamentos | Usar a [interface da estratégia](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IStrategy.sol#L148-L161) para definir a custódia em garantia, os reembolsos, as retenções e os controles contra pagamentos em duplicidade. Neste exemplo, só esse fundo paga a quem resolve o problema. |

Os [programas oficiais do Wave](https://docs.drips.network/wave/maintainers/participating-in-a-wave/) exigem a inscrição de um repositório público e têm seus próprios pontos e recompensas. O [guia de desenvolvimento](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/docs/WAVE_SERVICE_SETUP.md#L106-L125) também descreve um serviço que exige permissão de acesso. Comece com testes privados e issues fictícias. Mais tarde, um leitor com autorização de acesso ao GitHub poderia fornecer os registros. Para conectar os componentes, é preciso definir explicitamente como relacionar os dados, conceder permissões e conciliar os registros.

**Verifique primeiro o ativo.** [O Drips exclui tokens](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L457-L464) que restringem a posse ou a transferência, cobram taxas sobre transferências ou reajustam os saldos automaticamente. 🟡 Use o cartão intransferível apenas para verificar a elegibilidade. Se o token de governança também restringir transferências, limite essa forma de financiamento à simulação e não use o Drips na transferência.

## 🟡 Simule o caso de um pagamento que ficou faltando

1. **Publique.** A recompensa `B-01` segue os termos `v1`. Em cada caso de teste, os pagamentos somam 130. A ferramenta deve distinguir os pagamentos corretos do caso em que uma pessoa recebeu 30 a mais e outra recebeu 30 a menos. O valor de 130 faz parte dos dados de teste. A recompensa é de 100 tokens.
2. **Financie.** O fundo recebe 80 tokens do solicitante. O Drips informa uma contribuição de 20. Espere até que o mesmo ativo chegue ao fundo. Vincule os dois comprovantes e conte os 20 apenas uma vez. Suponha que não haja taxas.
3. **Envie.** Três issues se referem à mesma correção. Um teste reproduzível sustenta um único resultado, `O-01`. Registre no EAS a versão do teste, o resultado e quem assinou. Apenas mudar um título, trocar de conta ou acrescentar uma assinatura não cria outro resultado.
4. **Revise.** Um revisor relata um falso alarme em pagamentos corretos. Preserve a objeção, retenha a cota afetada e repita o teste original. Se necessário, encaminhe à UMA apenas disputas que possam ser decididas com critérios claros. Mantenha pendentes os conflitos sem solução.
5. **Liquide.** Suponha que o único beneficiário aprovado tenha um cartão intransferível que atenda aos critérios e tenha direito a 100 tokens. Um pagamento confirmado de 70 deixa 30 em aberto. Se o mesmo comprovante de 70 chegar de novo, continuam faltando 30. Se houver dúvida sobre um pagamento, concilie os registros antes de decidir se deve tentar novamente.

🟡 Concilie as issues e os resultados pelo ID da recompensa e pela versão dos termos. Vincule o direito de cada pessoa a um resultado e ao ID de uma cota. Anexe comprovantes distintos para depósitos, pagamentos, devoluções e resgates. Se uma transação contiver várias transferências, identifique tanto a rede quanto a transferência específica.

## 🟡 Onde a criptografia pode ajudar

| Etapa | O que pode dar errado? | Proteção proposta |
| --- | --- | --- |
| Identidade | Um impostor reivindica a recompensa | Vincule uma conta autenticada do GitHub a um [login com carteira](https://eips.ethereum.org/EIPS/eip-4361). Confira o desafio de uso único, o domínio e o prazo de validade. Ofereça suporte ao padrão [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271) para carteiras inteligentes. O controle de uma carteira, por si só, não prova que haja apenas um cartão por pessoa. |
| Oferta | Os termos mudam depois que o trabalho começa | Fixe o ID da recompensa, os testes, o prazo, o ativo e o valor prometido. [Padronize o formato dos dados](https://www.rfc-editor.org/rfc/rfc8785), calcule uma impressão digital e peça a assinatura de quem financia a recompensa. Ao publicar uma nova versão, preserve o acordo original. |
| Envio | Avisos forjados ou dados de teste substituídos | Verifique [as assinaturas de webhooks do GitHub](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) e processe cada entrega uma única vez. Preserve impressões digitais da revisão, das entradas, do procedimento de teste e das saídas para que outra pessoa possa repetir o teste. |
| Revisão e disputas | Revisões forjadas ou contraexemplos ausentes | Peça aos revisores que assinem suas próprias conclusões. Vincule as novas evidências, revogações e contraexemplos ao registro original. Além das assinaturas, confira a autoridade de quem assinou, a validade e a existência de disputas em aberto. |
| Pedidos de pagamento | Uma autorização reutilizada ou um beneficiário substituído | Use [assinaturas de dados tipados conforme o EIP-712](https://eips.ethereum.org/EIPS/eip-712) para especificar a rede, o contrato, a recompensa, o resultado, o ID da cota, o beneficiário, o ativo, o valor e o vencimento. Confira separadamente o ID da autorização de uso único e os pagamentos acumulados. Registre o uso da autorização e efetue o pagamento em uma única operação indivisível. |
| Resgate | Usar o mesmo token para obter U e capacidade de processamento | Vincule cada resgate à reserva, ao comprovante de entrega e ao registro de queima correspondentes. Faça a liquidação uma única vez, após confirmar a entrega. Para confirmar a prestação efetiva do serviço de computação, ainda é preciso ter registros de uso verificáveis. |

**Dois tipos de duplicidade exigem verificações diferentes.** Um identificador e um livro-razão podem revelar que o mesmo comprovante apareceu duas vezes. Para detectar uma solução apresentada com outro nome, é preciso comparar os problemas, as correções e seus efeitos. Mesmo com impressões digitais diferentes, dois registros podem descrever a mesma contribuição.

Mantenha os dados pessoais, os vínculos entre identificadores e pessoas, as chaves e os recibos originais fora do repositório e das blockchains públicas. Só considere divulgar dados que tenham publicação autorizada e não identifiquem ninguém.

## ❓ Antes de conectar qualquer coisa

- Quem pode reconhecer resultados equivalentes e autorizar pagamentos? Como devemos lidar com conflitos de interesse e carteiras perdidas?
- Quais disputas podem ser encaminhadas à UMA? Quem arca com as cauções e as taxas? Como alguém que acaba de chegar e não tem tokens pode apresentar um contraexemplo?
- Quais redes, ativos e permissões funcionam entre os componentes? Como verificamos versões, taxas, licenças de código-fonte, reembolsos e falhas parciais?

## 🟡 Quatro casos fictícios para testar antes de conectar os serviços

| Caso | Resultado esperado |
| --- | --- |
| Alguém altera `v1` para `v2` depois que o trabalho começa | A assinatura original cobre os termos originais. A alteração não pode substituir o acordo sem aviso. |
| O mesmo recibo de 70 chega duas vezes | Conte os 70 apenas uma vez. O saldo em aberto é de 30. |
| O prazo termina com um contraexemplo ainda em aberto | Mantenha o valor em disputa retido. Impeda o pagamento e o reembolso simultâneos. |
| Dos 100 tokens recebidos, a pessoa que resolveu o problema troca 30 por 15 U, mas o serviço de computação reservado em troca de 20 nunca é prestado | Queime apenas 30 tokens. Quem resolveu o problema fica com 70. |
