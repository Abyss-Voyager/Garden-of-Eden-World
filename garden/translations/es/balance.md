# Si el primer resultado no supera una prueba posterior

[📚 Guía de lectura](guide.md) · [English](../../governance/bounties/balance-check.md) · [🌐 15](../README.md)

↪ [¿Qué prometimos?](promise.md)

**🟡 Ejercicio sobre el papel · 0.2** · [繁體中文](../../社區規則/尾款反例試算.md) · [Borrador original](contract.md) · [Seis comprobaciones](matrix.md)

[Intenta vincular cada comprobante con el pago correspondiente](receipts.md) · Los totales que aparecen a continuación no permiten detectar un cambio de destinatario ni el uso de un mismo comprobante en otro libro contable.

> **Quedan 30 en la caja. Alguien propone una solución mejor. ¿Podemos prometer otros 100?** Faltan 70. Encontrar una solución mejor no repone el dinero de la caja.

Esta página precisa en qué condiciones se cumplen dos afirmaciones de la versión 0.1. El cálculo sencillo del saldo supone que se conoce el desenlace de todas las transferencias. El ejemplo de reembolso supone que aún no se ha pagado nada. Ninguno de los ejemplos determina qué hacer si prospera una impugnación. Aquí no se mueven fondos.

## 🟡 Sigue el dinero

Cada fila muestra en qué situación se encuentran **los mismos 100** en un momento dado, en un solo activo y para una sola recompensa. No hay comisiones ni fondos recuperados. Empieza por la fila en la que ya se han pagado 70. Prueba cada alternativa por separado. Nunca sumes las filas.

| Caso | Fondos que quedan aquí | Transferencia pendiente de confirmación | Importe recibido por particulares | Importe recibido por el fondo común | Importe devuelto a quienes financiaron la recompensa |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · Llegan 80 y 20 | 100 | 0 | 0 | 0 | 0 |
| B · 70 recibidos | 30 | 0 | 70 | 0 | 0 |
| C · Se enviaron los últimos 30 y aún no se sabe si llegaron | 0 | 30 | 70 | 0 | 0 |
| D · Se confirma que la transferencia falló y los 30 vuelven a figurar aquí | 30 | 0 | 70 | 0 | 0 |
| E · Se confirma la recepción de los últimos 30 | 0 | 0 | 100 | 0 | 0 |
| F · Después de B, se invalida el resultado anterior | 30 | 0 | 70 | 0 | 0 |
| G · A partir de A, nadie cumple los requisitos antes del cierre y no queda nada pendiente | 0 | 0 | 0 | 0 | 100 |
| H · A partir de A, se confirma que quien aportó el trabajo no tiene tarjeta y el fondo común recibe la parte aprobada que le correspondía | 0 | 0 | 0 | 100 | 0 |

Suma las cinco columnas. Cada unidad debe figurar en una sola columna. En C, el cero indica que no hay **más** dinero para repartir. No indica qué saldo muestra la billetera en este momento. Antes de reintentar el envío o hacer un reembolso, espera a tener pruebas. La falta de un comprobante por sí sola no demuestra que la transferencia haya fallado ni que haya llegado a destino. D y E son dos posibles desenlaces de C.

Cuadra las cuentas por separado para cada combinación de recompensa, red y activo. Aunque haya 70 reservados para otra recompensa en la misma billetera, no pueden cubrir lo que falta aquí. Verifica tanto el importe como el destino de cada transferencia. Si más adelante se recuperan fondos, regístralos como una entrada independiente y verificada, vinculada al pago original.

## 🟡 Mismas cifras, distintos derechos

| ¿Qué cambió después de B? | ¿Qué podemos concluir? | ¿Qué queda por decidir? |
| --- | --- | --- |
| Quien resolvió el problema sigue cumpliendo los requisitos y el resultado sigue siendo válido | Quedan 30 por pagar. Antes de autorizar el pago, comprueba si hay alguna transferencia pendiente de confirmación. | ¿Quién puede liberar los fondos? |
| Las pruebas que respaldaban el primer resultado pierden validez | Ya se recibieron los 70. Mantén la corrección vinculada a la conclusión original. Retén los 30 restantes hasta que se revise el caso. | ¿Hay alguien con derecho a los 30? ¿Quién? |
| Otra solución supera la prueba | Si se reclamaran otros 100 y solo quedaran 30 en la caja, faltarían 70. Registra esta posible reclamación por separado de las recompensas que ya cuentan con fondos. | Hay que decidir cómo aplicar las condiciones originales, si es posible recuperar el dinero, quién asume las pérdidas y cómo se financiaría un nuevo pago. |
| Se perdió una billetera | Perder el acceso a la billetera no demuestra por sí solo que la persona no tenga tarjeta. Si hay dudas sobre su derecho a cobrar, deja su parte pendiente. | ¿Qué fecha se toma como referencia para decidir si cumple los requisitos? ¿Cómo podría recuperar el acceso? |

**Distingue el dinero disponible, los derechos de cobro y la facultad de decidir.** Los 70 siguen registrados aunque se retire el reconocimiento a la primera solución. Un derecho de cobro puede ser válido aunque falten fondos. Este ejercicio no anula ninguna reclamación, no autoriza un segundo pago, no obliga a devolver dinero ni reparte los 30 restantes entre quienes financiaron la recompensa. El fondo común protegido queda intacto.

## 🟡 ¿Afectan todas las objeciones a este pago?

Imagina otra tarea en la que también quedan 30 por pagar. El compromiso que se va a comprobar es que el agua llegue a más tardar al amanecer **si hay electricidad**. Cualquiera puede aportar pruebas, incluso alguien que acaba de llegar y no tiene tokens.

| Pruebas | Efecto en esta prueba | Importe adicional que se retiene a raíz de este informe |
| --- | --- | ---: |
| No llegó agua en toda la noche, aunque había electricidad y se cumplían las condiciones acordadas | Vuelve a evaluar si se cumplió la entrega. Mantén en revisión la parte pendiente de pago. | 30 |
| No llegó agua durante un corte eléctrico que quedaba fuera de las condiciones acordadas | Anota que queda por comprobar si el sistema resiste un corte. Lo ocurrido no contradice el compromiso, que tiene un alcance más limitado. | 0 |
| Otra copia de un informe que ya recibió respuesta, sin pruebas nuevas | Vincúlala a la decisión anterior. Si cambió alguna condición u observación, vuelve a examinar el caso. | 0 |

Que no se retenga ningún importe adicional no libera fondos. Las retenciones anteriores siguen vigentes. Si hay dudas sobre la pertinencia de la objeción, identifica la afirmación en disputa y solicita una revisión. Anota quién espera, desde cuándo, qué pruebas faltan y cuándo volverá a examinarse el caso. El mero paso del tiempo no resuelve las dudas sobre las pruebas.

❓ ¿Quién decide si la objeción es pertinente? ¿Quién puede impugnar esa decisión y en qué plazo debe recibir respuesta? ¿Cómo puede participar durante la espera alguien que carece de recursos? ¿Qué riesgos debe asumir quien patrocina la tarea, quien la resuelve u otra persona dispuesta a asumirlos? Estas cuestiones siguen abiertas.

[Comprueba las cifras](../../governance/bounties/settlement-examples.csv) · [Aporta otro caso](CONTRIBUTING.md)
