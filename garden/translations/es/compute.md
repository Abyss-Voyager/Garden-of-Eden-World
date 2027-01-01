# Reservaste dos horas. ¿Cuánto tiempo pudiste usar el equipo?

[📚 Guía de lectura](guide.md) · [English](../../governance/bounties/compute.md) · [🌐 15](../README.md)

**🟡 Ejercicio en papel** · [繁體中文](../../社區規則/算力借到了嗎.md) · [Recompensa](bounty.md) · [Borrador principal](contract.md)

> En estos ejemplos, solo una cancelación confirmada libera los tokens que no se usaron. Si llegaron los 15 U y el pedido de uso del equipo sigue pendiente de resolución, hay 50 tokens disponibles, 20 reservados y 30 quemados.

Quien resolvió el problema ya recibió 100 tokens por un resultado verificado. Este ejercicio empieza después de ese pago. Conserva 50. Reserva 30 para obtener 15 U y 20 para usar una GPU específica durante 120 minutos. Aquí U significa USDT. El proveedor y el patrocinador ofrecen los recursos por separado. Ninguno de los dos recursos procede del fondo común protegido. Este ejercicio no crea tokens ni pedidos, no fija precios ni ofrece garantías.

## Mismo saldo, distintas opciones

| Caso | ¿Qué ocurrió? | Disponibles | Reservados | Quemados |
| --- | --- | ---: | ---: | ---: |
| A | Se completaron ambos pedidos | 50 | 0 | 50 |
| B | Se recibió el importe en U. Se canceló el pedido de uso de la GPU. | 70 | 0 | 30 |
| C | Se recibió el importe en U. El pedido de uso de la GPU sigue pendiente. | 50 | 20 | 30 |
| D | Se recibió el importe en U. Solo se observaron 60 de los 120 minutos de un único pedido. | 50 | 20 | 30 |
| E | Se recibió el importe en U. De las dos horas reservadas por separado, se confirmó la entrega de la primera. La segunda sigue pendiente. | 50 | 10 | 40 |
| F | Igual que en E, con la segunda hora cancelada | 60 | 0 | 40 |
| G | Se cancelaron ambos pedidos | 100 | 0 | 0 |
| H | Ambos pedidos siguen pendientes | 50 | 50 | 0 |
| I | Se recibió el importe en U. Los 120 minutos declarados siguen pendientes de revisión. | 50 | 20 | 30 |

**¿Podrías ofrecer 70 por resolver un nuevo problema?** Compara B y C. En ambos casos aún quedan los mismos 70 tokens. En C, utilizar los 70 supondría comprometer dos veces los mismos 20.

🟡 Lee los [registros de pedidos](../../governance/bounties/examples/resource-orders.csv) letra por letra. Las condiciones de D y E son distintas desde el principio. En D hay un solo pedido de 120 minutos. En E y F hay dos pedidos independientes de 60 minutos cada uno. En este ejemplo se mantiene reservado el importe completo de cada pedido pendiente. Una cancelación significa que se ha confirmado la liberación de los tokens y que no se entregó nada de ese pedido. En este ejercicio, una entrega confirmada implica que también se completó la quema de los tokens correspondientes.

En las [verificaciones sin conexión](../../research/outcomes/resource-orders.test.ts), la suma de los tokens disponibles, reservados y quemados siempre es de 100. Un signo de interrogación indica que no hay lectura. Un guion indica que no hay comprobante. Cada caso es independiente. Las verificaciones suponen que hay un comprobante por pedido completado. No comprueban el uso real del equipo ni determinan quién puede confirmar una entrega.

## ¿Cuál era la tarea?

🟡 **Compara lo que muestran ambos registros para una misma hora.** Una persona que acababa de llegar no podía iniciar una tarea de práctica porque no tenía equipo. Ahora el registro del equipo indica 60 minutos. Tapa la última columna e intenta distinguir los tres casos.

| Registro del equipo | ¿Qué se prometió? | ¿Qué muestra el registro de quien aprende? |
| --- | --- | --- |
| 60 minutos | Completar el primer ejercicio | Ahora se completa el mismo ejercicio y el resultado supera la prueba acordada. |
| 60 minutos | Completar el primer ejercicio | Sigue deteniéndose en el mismo paso. |
| 60 minutos | Completar el primer ejercicio | No se registró ningún resultado. |

Los tres registros permiten sacar conclusiones distintas sobre la tarea. En cualquiera de los tres casos, el proveedor del equipo podría haber cumplido su propia promesa de dar acceso. Vincula los dos registros. Mantén en privado los datos de quien aprende. Cada ejercicio completado con éxito cuenta una sola vez.

| Promesa | ¿Qué nos ayudaría a verificarlo? |
| --- | --- |
| Resolver un problema | Repite la prueba que falló. Usar el equipo durante más tiempo no suma mérito. |
| Ofrecer una hora de uso exclusivo | Comprueba el equipo, la hora, el acceso y las demás reservas. Una segunda reserva de uso exclusivo para el mismo equipo a la misma hora entra en conflicto con la primera. |
| Completar una tarea acordada | Comprueba si se obtuvo el resultado especificado. El tiempo empleado por sí solo no permite determinarlo. |

También se puede compartir un mismo equipo de común acuerdo. Dos etiquetas en ese equipo no demuestran que se hayan prestado dos horas de uso exclusivo. [NVIDIA](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html) explica por qué solicitar más turnos de uso compartido no garantiza un aumento proporcional de la capacidad de cómputo. [Slurm](https://slurm.schedmd.com/gres.html) describe una configuración en la que no se registra el uso de GPU de los dispositivos MIG. Si falta una lectura, el uso puede quedar sin determinar. [Akash](https://akash.network/docs/learn/core-concepts/deployments/) distingue entre contratar el alquiler, enviar las especificaciones de la carga de trabajo e iniciar los contenedores. Aquí no se conectó ninguno de esos servicios.

❓ ¿Se prometió acceso al equipo, uso efectivo o una tarea terminada? ¿Qué contaría si el trabajo quedara a medias? ¿Quién puede liberar una reserva y cuándo? [Prueba el taller compartido.](access.md)
