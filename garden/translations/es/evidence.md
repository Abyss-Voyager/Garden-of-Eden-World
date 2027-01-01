# ¿Qué no nos dice una cosecha de 12 frutos?

[📚 Guía de lectura](guide.md) · [English](../../research/outcomes/evidence.md) · [🌐 15](../README.md)

↪ [¿Está mejor el huerto que ayer?](cycle.md)

**🟡 Ejercicio sobre el papel** · [繁體中文](../../research/outcomes/還少什麼證據.md) · [Doce frutos](harvest.md) · [Modelo de suministro de agua](water.md)

> Plantamos, instalamos una tubería y llevamos agua a mano. Recogimos 12 frutos. ¿Cuántos habríamos recogido sin la tubería?

**No hicimos esa prueba.** Intenta responder solo con el registro anterior. Quizá ni siquiera quien cultivó los frutos lo sepa. Un simulador permite explorar posibilidades. Para verificar una afirmación sobre un huerto concreto, busca registros comparables, una parcela donde se puedan hacer pruebas sin riesgo o un ejemplo guardado que se pueda reproducir. Si no dispones de nada de eso, deja la comparación abierta.

## ¿Qué ayudaría?

| Observación | Pregunta que queda abierta |
| --- | --- |
| Las tres acciones juntas produjeron 12 | Si, además de plantar, se usara un solo método de riego, ¿cuánto se podría cosechar con cada uno? |
| Al plantar y regar solo con la tubería también se obtuvieron 12 | ¿Serviría llevar agua a mano como segunda vía de suministro? |
| En una prueba comparable, al regar solo con agua llevada a mano se obtuvieron 6 | ¿Seguirían funcionando ambas vías si fallara la válvula que comparten? |

<details>
<summary>¿Qué se puede deducir de las cifras?</summary>

🟡 Supón que sin plantar no hay cosecha, que plantar sin regar tampoco da frutos y que el máximo es de 12. Para cada método de riego combinado con la plantación, considera que el rendimiento es un número entero desconocido entre 0 y 12. Calcula cuánto aporta en promedio cada tarea a la cosecha según los seis órdenes posibles de incorporación.

| Pruebas con resultados conocidos | Pares de rendimientos posibles | Plantación | Tubería | Acarreo de agua |
| --- | ---: | ---: | ---: | ---: |
| Solo el equipo completo | 169 | 4–8 | 0–6 | 0–6 |
| Tanto el equipo completo como quienes solo plantan y riegan por tubería obtienen 12 | 13 | 6–8 | 2–6 | 0–2 |
| Además, al plantar y llevar agua a mano se obtienen 6 | 1 | 7 | 4 | 1 |

Cada columna muestra un intervalo por separado. No se pueden reclamar todos los máximos a la vez. Cada reparto posible suma 12. Los intervalos se derivan de los supuestos indicados y podrían cambiar si cambian esos supuestos. Aquí no se prescribe usar el punto medio, el mínimo ni el caso más favorable.

</details>

## Vuelve a tener en cuenta los horarios

Otra pregunta es si llegó agua al menos una vez. Aquí, una noche dura seis unidades de tiempo. Cada intervalo incluye el instante inicial y excluye el final. Usa informes fiables y comparables sobre el mismo punto de salida de agua, la misma noche y con la misma referencia horaria.

| Registros | ¿Qué se puede decir? |
| --- | --- |
| No salió agua de 0 a 3 ni de 4 a 6 | Faltan datos de 3 a 4. No se sabe si llegó agua. |
| No salió agua de 0 a 3 ni de 3 a 6 | Los registros cubren toda la noche. No llegó agua. |
| Esas dos mitades completas más una observación de agua entre 2 y 4 | Los registros se contradicen. Conserva los tres. |
| No salió agua de 1 a 3. Se observó agua entre 2 y 3 y de nuevo entre 3 y 4. | Cuestiona la primera observación de agua. La segunda sigue siendo prueba de que llegó agua. |

Sin horarios, el [modelo original](../../research/outcomes/orchard.ts) no puede combinar informes parciales. El [ejemplo con fechas](../../research/outcomes/window.ts) comprueba qué períodos cubren en conjunto. Aunque otra observación siga siendo válida, hay que revisar la contradicción.

**Una observación, dos versiones.** Supón que, según los registros, no salió agua de 2 a 4. Una versión sitúa la observación de agua entre 1 y 4. Otra posterior sitúa la misma observación entre 2 y 5. Cada versión por separado podría ser compatible con los registros. Para que ambas fueran ciertas, el hecho tendría que haber ocurrido entre 2 y 4, justo cuando no salió agua. Si fueran dos observaciones distintas, una podría haber ocurrido antes y la otra después.

🟡 En [la comparación](../../research/outcomes/versions.test.ts), conserva ambas versiones. Comprueba que se refieran al mismo hecho y marca los cambios para que se revisen antes de usar la observación para proponer un reparto. Ampliar un intervalo no resuelve por sí solo una disputa anterior. Sin el registro previo, la prueba no permite saber si se amplió el intervalo.

## Conserva el comprobante original

🟡 En otro ejemplo, la plantación y el riego por tubería producen juntos 8 frutos. Para obtener otros 4 también hace falta plantar. Supón que para esos 4 basta con que llegue agua una vez, ya sea de un depósito de agua de lluvia o de la tubería. Quien plantó tiene tarjeta. Se ha confirmado que quien aportó la tubería no la tiene. Los mismos [comprobantes](../../research/outcomes/fruit-receipts.csv) registran 8 para quien plantó y 4 para el fondo común.

| Al cerrar el paso de agua por la tubería y mantener las demás condiciones, ¿qué averiguamos sobre los otros 4 frutos? | ¿Qué se deduce de estos supuestos? |
| --- | --- |
| Llega agua del depósito | El reparto propuesto de 8 y 4 coincide con los dos comprobantes. |
| No llega agua en toda la noche | Ambas parcelas necesitan la tubería. Si el reparto correcto fuera de 6 y 6, quien plantó habría recibido 2 de más y al fondo común le faltarían 2. |
| Falta la observación decisiva o se discute su validez | Deja pendiente la propuesta de reparto. Conserva los comprobantes de lo que se recibió realmente. |

La segunda fila cambia la explicación de la cosecha. No revierte una transferencia anterior. ❓ Si más adelante aparecen pruebas más sólidas, ¿quién cubre lo que falta?

## Un breve ejercicio de lectura a ciegas

Lee uno de los formularios de [la tabla de preguntas](../../research/outcomes/replay/questions.tsv). Evalúa cada punto por separado. Usa Y si las pruebas respaldan la afirmación, N si la refutan, U si son insuficientes y C si se contradicen. Da por válidas las observaciones indicadas.

<details>
<summary>Consulta los resultados</summary>

En cuatro sesiones distintas, la IA leyó 20 preguntas por sesión sin conocer las respuestas correctas. Se tomó como base el formulario A. En el B se cambió el idioma de cada pregunta del inglés al chino tradicional o viceversa. En el C se intercambiaron las etiquetas de «persona recién llegada» y «responsable del proyecto». En el D se omitieron las etiquetas. También se modificaron los códigos y el orden.

Todas las [respuestas iniciales](../../research/outcomes/replay/first-responses.tsv) coincidieron con la [clave de respuestas preparada de antemano](../../research/outcomes/replay/key.tsv). Las tres fichas que solo mostraban los resultados del equipo completo seguían sin permitir saber cuánto se habría cosechado sin la tubería. Bastó con añadir una sola parcela que se quedó sin agua para refutar que todas las parcelas anteriores hubieran conservado el suministro.

En todas las sesiones se usaron modelos de la misma familia. Algunas preguntas se repitieron a propósito. Estas 80 evaluaciones no nos dicen con qué frecuencia se equivocan los revisores reales ni si una política de recompensas es justa.

La primera clave de respuestas y las respuestas obtenidas se incorporaron juntas a Git. Por sí solo, Git no permite saber qué se escribió primero. En un [segundo ejercicio](sheets.md), las preguntas y la clave se registran por separado antes de recopilar las respuestas.

</details>

[Compara las cosechas posibles](../../research/outcomes/alternatives.test.ts) · [Comprueba los intervalos de tiempo](../../research/outcomes/window.test.ts) · [Revisa las respuestas registradas](../../research/outcomes/replay.test.ts)

```sh
bun test ./research/outcomes
```
