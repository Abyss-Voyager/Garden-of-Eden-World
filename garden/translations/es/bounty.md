# Recompensas y usos del token de gobernanza

[📚 Guía de lectura](guide.md) · [English](../../governance/bounties/README.md) · [🌐 15](../README.md)

↪ [Reservaste dos horas. ¿Cuánto tiempo pudiste usar el equipo?](compute.md) · [Una herramienta. ¿Cuántos problemas resolvió?](one.md)

**Borrador para el debate 0.1** · [繁體中文](../../社區規則/懸賞機制與治理代幣草案.md) · [Gobernanza de los seis árboles](matrix.md) · [Recompensas para desarrolladores](work.md) · [Ejemplo de libro contable](ledger.md)

🟡 Propuesta de la IA o ejemplo ficticio · ❓ Pregunta abierta. Este borrador no emite tokens, no despliega contratos ni autoriza pagos.

[Cómo podrían colaborar Drips Wave, Drips, EAS, Allo y UMA](components.md) · Incluye verificaciones de firmas y pagos.

[Contrato central](contract.md) · Prueba el pago final y la alternativa del reembolso.

> **Puedo ofrecer mis propios tokens de gobernanza como recompensa por resolver un problema que no sé solucionar. Si lo resuelves, puedes ofrecer esos tokens como recompensa por tu próxima pregunta.**

## 🎯 ¿Cuándo se considera resuelto un problema?

La comunidad debate primero en público los criterios de aceptación, la forma de medir el valor y el reparto de las recompensas. **Cien envíos de cambios que producen un único resultado verificable dan lugar a una sola entrada en el registro de contribuciones.** La actividad por sí sola no genera tokens. Quienes resuelven el problema gestionan sus propios costos de cómputo. Gastar más o menos no suma ni resta mérito.

🟡 Toma dos importes acordados del [ejemplo de libro contable](ledger.md). Modifica los pagos en una copia para comprobar si una herramienta puede detectar un error.

| Prueba | A quien detectó el problema le corresponden 30 | A quien mejoró el mapa le corresponden 100 | ¿Qué debería informar la herramienta? |
| --- | ---: | ---: | --- |
| Pagos correctos | Recibió 30 | Recibió 100 | Total de 130. Cada persona recibió su parte. |
| Pagos mal asignados | Recibió 60 | Recibió 70 | De nuevo, un total de 130. Una persona recibió 30 de más y a la otra todavía se le deben 30. |

Si solo se comprueba el total, el error del segundo caso pasa inadvertido. La herramienta debería detectar ambas discrepancias sin dar una falsa alarma en el primer caso. Tres incidencias que describen la misma corrección siguen contando como un solo resultado. Para afirmar que la herramienta también detecta un pago registrado dos veces, hace falta otra prueba.

## 🟡 Cómo funciona una recompensa

| Etapa | ¿Qué ocurre con los tokens y las pruebas? |
| --- | --- |
| 📣 Publicar | Abre una incidencia en GitHub con la descripción del problema, ejemplos de lo que se aceptará, la versión de las reglas, el plazo y la recompensa. Quien plantea el problema bloquea sus propios tokens. Otras personas pueden aumentar la recompensa. Registra cada depósito por separado. |
| 🧩 Intentar | Cualquiera puede aceptar el reto. Presenta una comparación del antes y el después, pruebas reproducibles y un registro del trabajo de cada persona. Quienes resuelven el problema no tienen que financiar la recompensa que ofrece el solicitante. |
| 🔬 Revisar | Repite las pruebas en las condiciones publicadas al inicio del trabajo. Verifica el resultado, busca solicitudes duplicadas, identifica a quienes contribuyeron y comprueba qué parte le corresponde a cada persona y si cumple los requisitos. Cualquiera puede presentar un contraejemplo. La mera integración del código no libera tokens. |
| ⚖️ Impugnar | Conserva las pruebas contradictorias y retén el importe afectado durante la revisión. Mientras haya una reclamación pendiente, el vencimiento del plazo no puede activar un reembolso. |
| 🍎 Aceptar | Reparte la recompensa bloqueada según lo que haya aportado cada persona. Quienes resolvieron juntos un problema comparten esa recompensa. Registra cuánto le corresponde a cada persona, cuánto ha cobrado y cuánto queda pendiente. Si hay un pago posterior, abona solo el saldo pendiente. |
| 🔓 Vencimiento | Si al vencer el plazo no hay ningún resultado aceptado, ninguna revisión pendiente ni ninguna disputa abierta, devuelve a cada persona el importe no utilizado de su depósito. |

Los **tokens bloqueados** siguen existiendo a la espera de revisión, liberación o devolución. Los **tokens quemados** salen de circulación. El pago de la recompensa transfiere tokens existentes de quienes la financiaron a quienes resolvieron el problema, sin emitir nuevos tokens para recompensar otra vez el mismo trabajo.

Para recibir una recompensa individual se requiere una tarjeta de identidad intransferible (SBT). Si se confirma que una persona que contribuyó no tiene tarjeta, su parte pasa al [fondo común](shade.md). Ni siquiera quien dirige el proyecto puede retirar recursos de ese fondo. 🟡 Si aún no se sabe si la persona cumple los requisitos, deja su parte pendiente. Registra por separado los pagos, el reconocimiento y los recursos compartidos.

## 🪙 ¿Para qué más podría servir el token de gobernanza?

La idea del token de gobernanza surgió del fondo común. Quienes contribuyan desde el principio podrían recibir tokens por resultados verificados antes de que llegue un patrocinador. Cada persona decide si los conserva. Si los tokens cambian de manos, quien hizo el trabajo conserva el registro de su contribución. Es posible que un token no encuentre comprador. Los ingresos del proyecto no garantizan un pago individual.

| 🟡 Uso | ¿Qué podríamos intentar? |
| --- | --- |
| Recompensas | Ofrece tokens por resolver un problema o súmate a quienes ya respaldan la misma pregunta. |
| Revisión científica | Encarga una réplica de un estudio, una evaluación del valor de un conjunto de datos o una búsqueda de contraejemplos. Refutar una afirmación puede resolver una duda. Reproducir un resultado ya establecido añade pruebas al mismo registro. |
| Gobernanza | Propón qué debería apoyar la comunidad a continuación. El saldo de tokens no demuestra que una afirmación sea verdadera. Quien acaba de llegar puede cuestionarla aunque no tenga tokens. |
| Vínculo con una tarjeta de identidad intransferible | Vincula los resultados reproducibles, su alcance y sus efectos posteriores con la persona que contribuyó a ellos. Explora cómo podría ayudar esto a seleccionar revisores. Comprar un token no transfiere la experiencia de otra persona. |
| Canje por U o capacidad de cómputo | Cuando alguien se comprometa por separado a aportar fondos o tiempo de uso de equipos, quienes tengan tokens podrían conservarlos o canjear algunos por los recursos ofrecidos. |

## 🟡 Pruébalo con 100 tokens

Supongamos que una persona con tarjeta resuelve el problema y recibe 100 tokens. Un patrocinador reserva por separado una cantidad de U (USDT en este ejemplo). Un proveedor ofrece tiempo de uso de un modelo concreto de GPU. Ambos recursos provienen de fuera del fondo común. Las cifras siguientes son ilustrativas. No se garantizan las tasas de canje ni la disponibilidad de los recursos.

| Opción | Tokens asignados | Qué recibe quien resolvió el problema |
| --- | ---: | --- |
| Conservar los tokens u ofrecer otra recompensa | 50 | Conserva 50 tokens |
| Canjea 10 tokens por 5 U | 30 | Recibe 15 U |
| Canjea 10 tokens por 1 hora de GPU | 20 | Usa 2 horas de GPU |

> En estos ejemplos, solo una cancelación confirmada libera los tokens que no se usaron. Si llegaron los 15 U y el pedido de uso del equipo sigue pendiente de resolución, hay 50 tokens disponibles, 20 reservados y 30 quemados.

**Conserva 50 tokens y quema 50 después de la entrega.** Cada token solo puede usarse una vez. Si quien resolvió el problema recibe 15 U pero no recibe el servicio de cómputo, quema solo 30 y conserva 70. Si no recibe ninguno de los dos recursos, conserva los 100. Registra por separado en el libro contable los tokens, las cantidades de U, las especificaciones del equipo y el uso efectivo.

## ❓ Preguntas abiertas

- ¿Qué pruebas bastan? ¿Cómo debería la comunidad reconocer los méritos de las soluciones que compiten entre sí, de quien detectó el problema y de quien lo verificó de forma independiente? ¿Quién puede resolver una disputa sin revisar su propio trabajo?
- ¿Quién puede emitir tokens y cuántos? ¿Cómo se adquieren, se transfieren y se extinguen los derechos de gobernanza? Tras una transferencia, ¿qué peso deberían tener las contribuciones anteriores, la propiedad de los tokens u otras condiciones en las recompensas futuras?
- ¿Quién proporcionará U y capacidad de cómputo? ¿Cómo debería la comunidad fijar las condiciones, gestionar las entregas parciales y comprobar que los mismos recursos no se hayan prometido dos veces?

[Jardín del Edén](README.md) · [Cómo enviar un contraejemplo](CONTRIBUTING.md)
