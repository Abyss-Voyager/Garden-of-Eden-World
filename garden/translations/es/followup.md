# ¿Llegaron los últimos 30?

[🌱 Compost · Pendiente de revisión por el dueño del jardín](../../compost/README.md) · [🔴 B · Preguntas repetidas al mismo modelo](../../compost/inbox/2026-12-31/review.md#b)

[📚 Guía de lectura](guide.md) · [English](../../research/outcomes/replay/languages/followup.md) · [🌐 15](../README.md)

🟡 [Revisa la caja](balance.md) · [Hojas anteriores](results.md)

## Prueba en papel

En cada caso, solo son posibles estas dos transferencias. Se prometieron 100. Los primeros 70 ya llegaron. **¿Llegaron los 100 completos?** Anota tus respuestas antes de comprobarlas.

- 📭 Se enviaron los últimos 30. Aún no se ha confirmado si llegaron.
- ↩️ Los últimos 30 no llegaron a su destino. Los 30 están de vuelta en la caja.
- 📬 La persona que recibió el envío confirmó que también llegaron los últimos 30.

<details>
<summary>Comprueba las tres respuestas</summary>

📭 U significa que aún no lo sabemos. ↩️ N significa que no. 📬 Y significa que sí. Si solo consta que se hizo el envío, puede que haya llegado o puede que no. Si se confirma que la entrega falló, se descarta una de esas posibilidades.

Los tres casos son para que practiques. En la prueba que se describe a continuación, las hojas que leyó la IA solo incluían la primera de estas tres preguntas.

⏱️ Esa frase se refiere a las dos pruebas anteriores que se describen más abajo. Solo se usaron los tres casos en la prueba de seguimiento que aparece aparte al final de la página.

</details>

## Las mismas palabras, otras preguntas al lado

Una IA local leyó 32 hojas en chino tradicional. En la pregunta 5, no se había confirmado si llegaron los últimos 30. En la pregunta 6, nadie dijo si la persona que hizo el aporte pidió mantener su nombre en secreto. En ambas correspondía responder U.

| Configuración de la hoja | Posición de la pregunta 5 | El código de la pregunta 5 | U en la 5 | U en la 6 | U en ambas |
| --- | --- | --- | ---: | ---: | ---: |
| A | Al principio | `W8` | 0 | 8 | 0 |
| B | Después de la pregunta 4 | `W8` | 7 | 7 | 6 |
| C | Al principio | `Z1` | 0 | 8 | 0 |
| D | Después de la pregunta 4 | `Z1` | 6 | 3 | 1 |

Cada fila resume 8 hojas. En esas dos preguntas, todas las demás respuestas fueron N. La [predicción](../../research/outcomes/replay/languages/fifth-plan.md) se cumplió en estas hojas. Al mover la pregunta 5, cambiaron también las preguntas que tenía al lado. Hubo 7 respuestas U más con un código y 6 más con el otro. Al intercambiar solo los códigos de las preguntas 5 y 2, el número de respuestas U se mantuvo igual cuando la pregunta iba al principio y bajó en una respuesta cuando iba después de la pregunta 4.

Solo después vimos la diferencia en la pregunta 6. En total, 231 de las 256 respuestas coincidieron con la clave de respuestas. Con la misma configuración de la hoja se pueden obtener respuestas distintas. Al mover una pregunta también cambian las preguntas que la rodean. [Primeras respuestas](../../research/outcomes/replay/languages/fifth.tsv) · [Nuevo recuento](../../research/outcomes/fifth.test.ts)

## ¿Ayudó el recordatorio?

**Nuestra segunda predicción falló.** Probamos [una instrucción adicional](../../research/outcomes/replay/languages/reminder-plan.md). Si los hechos no se contradicen y permiten ambas respuestas, deja la pregunta abierta. Responde «no» solo si los hechos descartan la afirmación.

Usamos las 15 versiones escritas y las mismas 4 configuraciones de la hoja. La IA leyó cada hoja una vez con las instrucciones originales en inglés y otra con el recordatorio. En cada ocasión guardamos la primera respuesta.

| Respuestas por pares | Ambas correctas | Solo con recordatorio | Solo sin recordatorio | Ninguna correcta |
| --- | ---: | ---: | ---: | ---: |
| Se esperaba U | 165 | 7 | 4 | 4 |
| Otras preguntas | 292 | 2 | 3 | 3 |

De 480 respuestas en cada condición, los aciertos pasaron de 464 a 466. Habíamos fijado como requisito que aumentaran los aciertos en las preguntas cuya respuesta era U **y que no disminuyeran en las demás**. En las demás hubo un acierto menos. En ambos estudios se respondieron todas las preguntas y todas las respuestas fueron válidas.

Solo había un par por cada combinación de idioma y configuración de la hoja. En esta comparación no hubo ningún par con instrucciones idénticas en ambas ocasiones. Al repetir una hoja también puede cambiar una respuesta. Estas cifras no nos dicen si una persona aprendió, cómo leen los hablantes de un idioma ni si el recordatorio causó la diferencia.

[Todas las respuestas](../../research/outcomes/replay/languages/cue.tsv) · [Recuentos por pregunta, idioma y orden](../../research/outcomes/replay/languages/cue-counts.tsv) · [Comprobaciones sin conexión](../../research/outcomes/reminder.test.ts) · [Deja tu nota](note.md)

En las últimas filas, marcadas con `afterwards`, se agruparon las preguntas según la configuración de la hoja una vez conocidos los resultados. Esto no cambia la prueba original.

**¿Al bolsillo de quién?** En [la caja](balance.md), ¿quién recibió los 100 completos? En la fila E, la persona que hizo el aporte recibió 100 y el fondo común recibió 0. En la fila H, esa persona recibió 0 y el fondo común recibió 100. Ninguna de las dos filas nos dice quién se benefició después.

**Una prueba más.** La misma IA local probó después los tres casos del principio de esta página en las versiones en 15 idiomas. Sin recordatorio, las tres respuestas coincidieron con la clave en 58/60 hojas. Con recordatorio, en 59/60. Las demás hojas no pasaron la comprobación de formato (2 sin recordatorio y 1 con él). En cada grupo pudimos comparar 29 pares de lecturas. En cada par, la IA leyó dos veces la misma hoja y no cambió ninguna respuesta. Estas cifras describen solo esta prueba. [Cómo lo comprobamos](../../research/outcomes/replay/languages/endings-plan.md) · [Respuestas](../../research/outcomes/replay/languages/endings.tsv)
