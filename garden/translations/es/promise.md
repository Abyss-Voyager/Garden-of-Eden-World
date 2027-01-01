# ¿Qué prometimos?

[📚 Guía de lectura](guide.md) · [English](../../governance/bounties/promise.md) · [🌐 15](../README.md)

**🟡 Dos ejercicios en papel** · [繁體中文](../../社區規則/當初答應多少.md) · [Borrador principal](contract.md) · [Ocho desenlaces](balance.md)

## El libro contable indica 5. El comprobante también indica 5.

Abre la [fila original](../../research/conditions/eight.csv#L8) de `S4`. Tapa el importe que se debía pagar. El comprobante indica que se recibieron 5. El libro contable asigna 5 a este trabajo. ¿Se pagó todo lo acordado?

| Lo que dice la versión anterior | Importe que se debe pagar según la copia | Importe recibido y asignado | Diferencia en la copia | Diferencia con respecto a la versión anterior |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10 | 5 | 5 | 5 |
| 10 | 5 | 5 | 0 | 5 |

En la última fila solo cambia una celda. El comprobante sigue coincidiendo con el pago. Lo que cambió fue la promesa.

[Las trece partes asignadas anteriormente](../../research/conditions/agreed-shares.csv) proceden de los ocho ejemplos de esa versión guardada. La [comparación](../../research/conditions/receipts.test.ts) revisa la lista original, incluidas las partes omitidas en las dos hojas posteriores. También puede detectar si alguien cambia el destinatario del pago o el origen de los fondos en ambas copias. La tabla anterior ya era un ejemplo resuelto. Copiar sus seis primeras columnas no demuestra que alguien haya dado su consentimiento, que se haya transferido dinero ni que se haya autorizado un cambio.

## Hay 30 en la caja. ¿Quién tiene derecho a cobrarlos?

Empieza otro ejercicio con un fondo de 100. Elige una letra. Busca el mismo número de orden en las [instrucciones](../../governance/bounties/examples/orders.csv), los [movimientos](../../governance/bounties/examples/movements.csv) y el [estado de ese caso](../../governance/bounties/examples/snapshots.csv). Comprueba la fila correspondiente en el [resumen](../../governance/bounties/settlement-examples.csv). Consulta siempre el estado antes de dar por recibido un importe.

| Caso | Importe retenido | Importe cuya entrega es incierta | Importe confirmado como recibido por quien resolvió el problema | ¿Qué más importa? |
| --- | ---: | ---: | ---: | --- |
| B | 30 | 0 | 70 | No hay registro del envío de los últimos 30. |
| C | 0 | 30 | 70 | Todavía necesitamos un registro de entrega. |
| D | 30 | 0 | 70 | El último intento falló. Los 30 vuelven a figurar en el saldo del fondo. |
| F | 30 | 0 | 70 | Se revocó la decisión anterior. El comprobante original sigue siendo válido. |

B, D y F tienen los mismos totales. Solo el [historial del caso](balance.md) indica qué decisión cambió. Si se omite el último movimiento de un caso ya completado, también se pueden obtener las cifras de B.

La [verificación en papel](../../research/outcomes/box.test.ts) abarca los ocho casos. Compara la versión de las condiciones, la red, el activo, el origen, el destino, el importe, la autoridad y el identificador del movimiento. En las devoluciones, rastrea los 80 y los 20 hasta sus depósitos de origen. En este ejemplo solo el fondo realiza pagos. Otro componente puede consultar el registro de ese pago sin repetirlo.

## ¿Qué falta todavía?

En ambos ejercicios, todos los registros son ficticios y se crearon juntos. La tabla nueva describe instrucciones posibles. No contiene firmas ni pruebas de consentimiento. Para hacer una comparación real harían falta el acuerdo original guardado antes de empezar el trabajo, sus revisiones y aprobaciones, una evaluación con fecha del resultado y de quién cumple los requisitos, y un registro independiente que abarque todos los movimientos del mismo conjunto de casos. Mantén los registros privados fuera de Git.

❓ Si dos versiones se contradicen, ¿quién puede demostrar cuál estaba vigente en esa fecha? Mientras se aclara la duda, ¿con qué ayuda puede contar la persona que espera? [Prueba el ejercicio sobre el fondo común.](access.md)

## 🟡 Dos relojes y dos escalas

**¿Cuándo cambiaron las pruebas disponibles?** En una secuencia, coloca el comprobante antes de la revisión. En la otra, coloca el mismo comprobante después. En cada fila se llega a un total de 100 recibidos.

| Orden de los hechos | Lo que demuestra el comprobante | Lo que cambia tras la revisión |
| --- | --- | --- |
| Llegaron 70, luego 30 y después se anuló el resultado | Llegaron 100 | La decisión cambió después. Conserva ambas fechas. |
| Llegaron 70, se anuló el resultado y luego llegaron 30 | Llegaron 100 | En este ejemplo se enviaron los últimos 30 a pesar del cambio de decisión. Conserva también ese comprobante. |

Aquí se supone que el pago y el comprobante corresponden al mismo momento. Si solo se retrasó el comprobante, antes de llegar a la misma conclusión hay que saber cuándo se autorizó el pago y cuándo se envió. Una objeción posterior no permite determinar qué información tenía entonces quien envió el dinero.

**¿Hasta dónde llegó el dinero?** Una persona que apoya el proyecto envía 20 a un intermediario. Este envía 20 al fondo. Solo se suma a los 80 originales lo que llega al fondo, que ahora tiene 100. Para atribuir el aporte a esa persona también hacen falta pruebas que vinculen los dos movimientos. Que los importes coincidan no basta para establecer ese vínculo.

| Lo que se registró en el fondo | Total recibido por el fondo | Qué verificar |
| --- | ---: | --- |
| No se confirmó ningún ingreso después de los primeros 80 | 80 | ¿Envió el dinero el intermediario? |
| Dos copias del comprobante de un mismo ingreso confirmado de 20 | 100 | Cuenta el movimiento una sola vez. |
| Dos ingresos distintos y confirmados de 20 cada uno | 120 | Conserva ambos. ¿Qué importe corresponde a este acuerdo? |

Las [verificaciones adicionales](../../research/outcomes/box.test.ts) cotejan los historiales ficticios de revisión, los permisos de un solo uso y el límite original de 100 con los registros de caja. Señalan una propuesta de pago basada en una decisión ya revocada y un permiso repetido. Comprueban por separado los dos tramos de la transferencia. En estos ejercicios hay un solo fondo, una sola parte por cobrar y ninguna comisión. No permiten verificar el origen de un registro, mostrar cómo funciona un servicio real ni decidir qué hacer con un depósito adicional.
