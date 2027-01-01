# Un contrato inteligente central para el Jardín del Edén

[📚 Guía de lectura](guide.md) · [English](../../governance/core-contract.md) · [🌐 15](../README.md)

↪ [¿Qué prometimos?](promise.md) · [Reservaste dos horas. ¿Cuánto tiempo pudiste usar el equipo?](compute.md) · [Una herramienta. ¿Cuántos problemas resolvió?](one.md)

[🟡 La fórmula breve supone que no hay transferencias por confirmar. El ejemplo aparte trata el dinero en tránsito.](balance.md)

**🟡 Borrador para el debate 0.1** · [繁體中文](../../社區規則/伊甸園核心智能合約草案.md) · [Recompensa](bounty.md) · [Seis árboles](matrix.md) · [Libro contable](ledger.md)

> **Alguien ya recibió 70 de los 100 tokens que le corresponden. ¿De cuánto puede ser el siguiente pago?** Como máximo, de 30. Si el saldo está en disputa, no se paga nada más hasta que se resuelva.

Imagina una caja con un candado y un talonario de recibos. La caja puede contar lo que contiene. Alguien aún tiene que comprobar si llegó agua al huerto. Este documento describe un diseño posible. No se ha activado ningún contrato, billetera, token ni pago.

## ¿Quién hace qué?

| Dónde | Responsabilidad | Lo que por sí solo no puede activar un pago |
| --- | --- | --- |
| GitHub | Plantear el problema, publicar las pruebas de aceptación y conservar la revisión presentada. | Abrir incidencias, enviar cambios o fusionar código. |
| Comunidad e IA | Antes de que empiece el trabajo, la comunidad determina qué pruebas bastan, cómo medir el beneficio y cómo repartir la recompensa. La IA ayuda a comparar los resultados y a identificar las objeciones que surjan en los seis árboles. | Una votación, una puntuación de la IA, la aprobación de un líder o una firma sin pruebas que la respalden. |
| Contrato central | Comprobar las condiciones acordadas, la autorización, los fondos disponibles, el cumplimiento de los requisitos y las partes pendientes de pago. Registrar los movimientos efectivos. | Una promesa de aporte, una segunda copia de un comprobante o un temporizador que llega a cero. |

Un [contrato de Ethereum](https://ethereum.org/en/developers/docs/smart-contracts/) necesita una transacción para ejecutarse. Hay que proporcionarle los [datos externos](https://ethereum.org/en/developers/docs/oracles/). Quien presenta una revisión aporta una afirmación que el contrato puede contrastar con sus reglas. La firma identifica el origen de la afirmación. Los demás deben poder repetir la prueba.

**Si cien envíos de cambios producen un único resultado útil y verificado, se registra un solo resultado.** Varias personas pueden haber contribuido a él. Sus costos de cómputo no suman ni restan mérito. Un intento fallido solo puede respaldar un hallazgo aparte si resuelve una cuestión distinta mediante una prueba propia.

## 🟡 Una recompensa, dos finales posibles

Quien plantea el problema deposita 80 tokens y otra persona deposita 20 del mismo activo. Supongamos que no hay comisiones. La tarea consiste en detectar un pago enviado a la persona equivocada en un [libro contable de prueba](bounty.md). **130 es un dato de prueba. La recompensa es de 100.**

| Paso | Qué cambia | Importe aún retenido |
| --- | --- | ---: |
| Abrir `B-01` según las condiciones de `v1` | Fijar las condiciones y el plazo. Solo se han recibido 80. Los 20 prometidos se anotan por separado. | 80 |
| Completar el depósito | Llegan los 20. Vincular ambos registros de transferencia con ese único depósito. | 100 |
| Revisión | Tres incidencias describen una misma corrección. Probar tanto el caso de los pagos correctos como el de los incorrectos. Conservar las objeciones junto con las pruebas. | 100 |
| A · Aceptar `O-01` | En este ejemplo, la única persona que resolvió el problema y cumple los requisitos tiene derecho a la recompensa completa. Registrar que le corresponden 100. | 100 |
| A · Pagar una parte | Confirmar que la persona recibió 70. Volver a presentar el mismo comprobante no cambia nada. | 30 |
| A · Impugnar el resultado | Retener los 30 en disputa incluso después de vencer el plazo. Solo se pueden pagar los últimos 30 una vez resuelta la impugnación y siempre que el derecho de cobro siga vigente. | 30 → 0 |
| B · Como alternativa, ningún resultado cumple los requisitos | Volvemos a la fila de revisión. Vence el plazo sin resultados aceptados, revisiones pendientes, impugnaciones abiertas ni pagos de estado incierto. Devolver 80 a quien planteó el problema y 20 a la otra persona que aportó fondos. | 100 → 0 |

A y B son alternativas. Una vez reservada una parte para un resultado aceptado, el mero vencimiento del plazo no puede convertirla en un reembolso. Una transferencia confirmada se conserva en el registro aunque más adelante aparezcan nuevas pruebas.

## 🟡 Ocho tareas para la misma caja

| Tarea | Qué revisar |
| --- | --- |
| 1 · Bloquear | Identificar la recompensa, las condiciones, el activo, la red y quienes aportaron los fondos. Contar cada depósito efectivo una sola vez. Asignar a cada fondo una sola entidad autorizada para pagar. |
| 2 · Verificar los requisitos | Las recompensas individuales requieren una tarjeta de identidad intransferible (SBT). Si aún no se sabe si una persona cumple los requisitos, retener su parte. Si se confirma que no tiene tarjeta, su parte pasa al fondo común protegido. Quien dirige el proyecto no puede retirarla. |
| 3 · Llevar las cuentas | Distinguir los compromisos, los importes que corresponde pagar, los fondos en tránsito y los ingresos efectivamente confirmados. Vincular cada transferencia con su origen y su destino. |
| 4 · Asignar | Aplicar el método publicado a las contribuciones aceptadas. La suma de las partes no puede superar el saldo del fondo. Un nuevo nombre o una nueva prueba no dan derecho a otra parte por el mismo trabajo. |
| 5 · Pagar | Pagar en el destino acordado solo la parte pendiente que esté autorizada y libre de disputa. Si la transferencia falla, la deuda sigue pendiente. Si no se sabe si llegó el pago, reservar el importe y conciliar los registros antes de volver a intentarlo. |
| 6 · Evitar cobros duplicados | Comprobar el saldo pendiente de cada parte y la autorización de un solo uso. Efectuar el pago y registrarlo en una misma operación. Un total correcto puede ocultar un pago a la persona equivocada. |
| 7 · Reembolsar | Usar los registros de depósito originales. Nunca pagar y reembolsar las mismas unidades. Conciliar cada devolución por separado. |
| 8 · Retirar tokens de circulación en un canje opcional | Reservar por separado las unidades elegidas. Quemar tokens solo por entregas confirmadas de una oferta financiada por separado. El pago de una recompensa solo transfiere tokens ya existentes. |

**Para cada recompensa y cada activo**, el importe recibido equivale a la suma de los fondos aún retenidos, los pagos individuales confirmados, las transferencias al fondo común y los reembolsos. Las obligaciones pendientes forman parte del importe retenido hasta que se salden. Verificar tanto lo que recibe cada persona como el total. No sumar las obligaciones al saldo en efectivo.

<details>
<summary>¿Qué debe poder reproducir el próximo revisor?</summary>

Conservar la versión del código fuente, las pruebas, los datos de entrada, los resultados, los contraejemplos y los vínculos entre propuestas equivalentes. Vincular la revisión con la recompensa, la versión de las condiciones y su huella digital, el resultado, el reparto por contribución, la autoridad revisora y el estado de la disputa. Comprobar la vigencia antes de liquidar. Toda decisión que sustituya a otra debe remitir a la anterior.

Una autorización identifica la red, el contrato, la recompensa, las condiciones, el resultado, la parte que corresponde cobrar, el destinatario, el activo, el importe, el vencimiento y el ID único de autorización. Un comprobante identifica la red, la transacción y la transferencia individual. Dos transferencias de una misma transacción pueden ser distintas. Dos soluciones con nombres diferentes pueden ser equivalentes. Para determinar esto último hacen falta pruebas y una revisión fuera del contrato.

Mantén las correspondencias entre alias e identidades, los secretos y los comprobantes privados fuera de Git y de los datos públicos de la cadena de bloques. Usa aquí identificadores ficticios. Un futuro diseño podría utilizar una billetera convencional. Poseer una billetera no basta para demostrar que corresponde a una persona única.

Las [cinco integraciones posibles](components.md) describen otras formas de aportar pruebas o liquidar una recompensa. Si se elige un fondo de Allo para pagar, el contrato central registra la liquidación y no puede volver a enviar ese dinero. Ninguna de las cinco es necesaria para este ejercicio teórico.

</details>

## 🟡 ¿Qué se mantiene separado?

- Quien dirige un proyecto puede decidir el destino de los fondos del proyecto que estén libres de restricciones. El [libro contable del proyecto](ledger.md) distingue una donación voluntaria de un importe que ya se debía. Quien dirige el proyecto no puede retirar las recompensas bloqueadas ni los recursos del fondo común.
- Emitir tokens de gobernanza por el trabajo inicial verificado requeriría una decisión aparte. Sin un resultado útil, el esfuerzo por sí solo no da lugar a una emisión. La llegada posterior de un patrocinador no genera automáticamente una segunda recompensa.
- Quien resolvió el problema recibe 100. En otro [ejemplo de canje](bounty.md), conserva 50 y ofrece 30 por 15 U y 20 por dos horas de uso de GPU. Aquí U significa USDT. Si solo llegan los 15 U y se confirma la cancelación de la reserva de uso del equipo, se queman 30 y se conservan 70. Mientras el pedido esté pendiente, los tokens correspondientes siguen reservados. Este ejemplo no fija un precio, no garantiza el canje ni implica retirar recursos del fondo común.

## ❓ Antes de plantearse su implementación

¿Quién podría certificar los resultados y el estado de las tarjetas, impugnar decisiones, resolver conflictos o suspender pagos? ¿Cuánto tiempo podrían permanecer retenidos los fondos? ¿Qué pasaría si se pierde una billetera o se descubre un error después del pago? ¿Qué cadena de bloques, activos, comisiones, reglas de redondeo, límites de emisión, respaldo y facultades de actualización aceptaría la comunidad?

[Envía un contraejemplo en tu idioma](CONTRIBUTING.md)
