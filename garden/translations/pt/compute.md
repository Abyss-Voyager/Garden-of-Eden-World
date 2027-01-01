# Duas horas reservadas. Quanto desse tempo você poderia usar?

[📚 Guia de leitura](guide.md) · [English](../../governance/bounties/compute.md) · [🌐 15](../README.md)

**🟡 Um exercício no papel** · [繁體中文](../../社區規則/算力借到了嗎.md) · [Recompensa](bounty.md) · [Versão preliminar do texto principal](contract.md)

> Nestes exemplos, só a confirmação do cancelamento libera os tokens não utilizados. Se os 15 U chegaram e o pedido de acesso ao equipamento ainda está pendente, há 50 tokens disponíveis, 20 reservados e 30 queimados.

Quem resolveu o problema já recebeu 100 tokens por um resultado verificado. O exercício começa depois desse pagamento. Guarde 50. Reserve 30 para receber 15 U e 20 para ter 120 minutos de acesso a uma GPU específica. Aqui, U significa USDT. O provedor e o patrocinador oferecem os recursos separadamente. Nenhum dos dois recursos vem do patrimônio comum protegido. Este exercício não cria tokens, não faz pedidos, não define preços nem oferece garantias.

## Mesmo saldo, escolhas diferentes

| Caso | O que aconteceu? | Disponíveis | Reservados | Queimados |
| --- | --- | ---: | ---: | ---: |
| A | Os dois pedidos foram concluídos. | 50 | 0 | 50 |
| B | O valor em U chegou. O pedido de acesso à GPU foi cancelado. | 70 | 0 | 30 |
| C | O valor em U chegou. O pedido de acesso à GPU continua pendente. | 50 | 20 | 30 |
| D | O valor em U chegou. Em um único pedido, foi possível observar apenas 60 dos 120 minutos. | 50 | 20 | 30 |
| E | O valor em U chegou. Das duas horas pedidas separadamente, a entrega da primeira foi confirmada. A segunda continua pendente. | 50 | 10 | 40 |
| F | Como no caso E, mas a segunda hora foi cancelada. | 60 | 0 | 40 |
| G | Os dois pedidos foram cancelados. | 100 | 0 | 0 |
| H | Os dois pedidos estão pendentes. | 50 | 50 | 0 |
| I | O valor em U chegou. Os 120 minutos informados ainda precisam ser verificados. | 50 | 20 | 30 |

**Você poderia oferecer 70 para resolver um novo problema?** Compare B e C. Nos dois casos, os mesmos 70 tokens continuam existindo. Em C, usar os 70 significaria prometer os mesmos 20 duas vezes.

🟡 Leia os [registros dos pedidos](../../governance/bounties/examples/resource-orders.csv) uma letra de cada vez. As condições de D e E são diferentes desde o início. Em D, há um só pedido de 120 minutos. Em E e F, há dois pedidos independentes de 60 minutos cada. Neste exemplo, enquanto um pedido estiver pendente, seu valor integral continua reservado. Cancelamento significa que a liberação dos tokens foi confirmada e nada foi entregue naquele pedido. Neste exercício, a confirmação da entrega inclui a conclusão da queima dos tokens correspondentes.

Nas [verificações sem conexão](../../research/outcomes/resource-orders.test.ts), a soma dos tokens disponíveis, reservados e queimados é sempre 100. Um ponto de interrogação indica que falta uma leitura. Um traço indica que não há recibo. Cada caso é independente. As verificações pressupõem um recibo por pedido concluído. Elas não comprovam o uso efetivo nem identificam quem pode confirmar a entrega.

## Qual era a tarefa?

🟡 **Veja o que aconteceu no início e no fim de uma hora.** Uma pessoa que acabava de chegar não conseguia iniciar um exercício por falta de equipamento. Agora o registro do equipamento mostra 60 minutos. Cubra a última coluna e tente distinguir os três casos.

| Registro do equipamento | O que foi prometido? | O que mostra o registro de quem está aprendendo? |
| --- | --- | --- |
| 60 minutos | Concluir o primeiro exercício | Agora o mesmo exercício chega ao fim e o resultado passa na verificação combinada. |
| 60 minutos | Concluir o primeiro exercício | O exercício continua parando na mesma etapa. |
| 60 minutos | Concluir o primeiro exercício | Nenhum resultado foi registrado. |

Os três registros permitem tirar conclusões diferentes sobre a tarefa. Em qualquer um dos casos, o provedor do equipamento pode ter cumprido uma promessa separada de dar acesso. Vincule os dois registros. Mantenha em sigilo os dados de quem está aprendendo. Conte uma única vez cada exercício concluído com sucesso.

| Promessa | O que nos ajudaria a verificar? |
| --- | --- |
| Resolver um problema | Repita o teste que falhou. Passar mais tempo usando uma máquina não aumenta o mérito da contribuição. |
| Oferecer uma hora de uso exclusivo | Confira o equipamento, o horário, o acesso e as outras reservas. Uma segunda reserva de uso exclusivo para o mesmo equipamento no mesmo horário entra em conflito com a primeira. |
| Concluir uma tarefa acordada | Confira o resultado especificado. O tempo, por si só, não responde à pergunta. |

Também é possível compartilhar um equipamento se houver acordo. Dois rótulos para o mesmo equipamento não comprovam duas horas de uso exclusivo. A [NVIDIA](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html) explica por que fazer mais solicitações de uso em tempo compartilhado não garante um aumento proporcional da capacidade de processamento. O [Slurm](https://slurm.schedmd.com/gres.html) descreve uma configuração em que não há registros de uso da GPU para dispositivos MIG. Sem a leitura, pode ser impossível saber quanto a GPU foi usada. A [Akash](https://akash.network/docs/learn/core-concepts/deployments/) distingue a contratação do recurso, o envio da especificação da tarefa e a inicialização dos contêineres. Não nos conectamos a nenhum desses serviços.

❓ A promessa era dar acesso, oferecer tempo de uso efetivo ou concluir uma tarefa? O que contaria se o trabalho parasse na metade? Quem pode liberar uma reserva e quando? [Experimente a oficina compartilhada.](access.md)
