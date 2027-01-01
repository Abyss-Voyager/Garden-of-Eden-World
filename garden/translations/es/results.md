# La misma pregunta, dos respuestas

[🌱 Compost · Pendiente de revisión por el dueño del jardín](../../compost/README.md) · [🔴 B · Preguntas repetidas al mismo modelo](../../compost/inbox/2026-12-31/review.md#b)

[📚 Guía de lectura](guide.md) · [English](../../research/outcomes/replay/languages/results.md) · [🌐 15](../README.md)

↪ [¿Llegaron los últimos 30?](followup.md)

**🟡 Experimento de lectura con un modelo local** · [Prueba primero los ocho casos](quiz.md) · [繁體中文](../../research/outcomes/replay/languages/結果.md)

Se enviaron los últimos 30. Nadie ha confirmado que hayan llegado. ¿Llegaron los 100?

En la hoja 154, el modelo respondió **U** (aún no se sabe). En la hoja 158 respondió **N** (no). Las dos hojas en chino tradicional eran idénticas, incluidos los códigos y el orden de las preguntas. Las pruebas siguen respaldando **U**. No se transfirió dinero.

## Qué se repitió

En la [primera prueba](sheets.md), 117 de 120 respuestas coincidieron con la clave. Elegimos las tres hojas que presentaban discrepancias y repetimos cada una ocho veces. También usamos el inglés como referencia para los desplazamientos que se describen a continuación. Mantén separados los resultados de la primera prueba.

| Hoja original sin cambios | Pregunta | Clave | Primera respuesta | Veces que se repitió la misma respuesta |
| --- | ---: | --- | --- | ---: |
| Chino tradicional | 5 | U | N | 8/8 |
| Alemán | 4 | N | Y | 8/8 |
| Tailandés | 5 | U | N | 8/8 |

Al repetir las hojas originales se registraron 24 discrepancias en esas tres preguntas y cinco más en el resto de las preguntas de esas hojas. Una respuesta puede repetirse sin ajustarse a las pruebas.

## Qué cambió

Guardamos el [plan](order.md), la [secuencia de las hojas](../../research/outcomes/replay/languages/design.ts) y el [método de recuento](../../research/outcomes/replay/languages/analysis.ts) antes de recoger las respuestas de seguimiento. Cada bloque de desplazamientos usa cuatro ediciones y ocho preguntas. En cada edición se comparan dos series. En la primera hay ocho disposiciones en las que se desplazan las preguntas junto con sus códigos. En la segunda hay ocho en las que solo cambian los códigos. Las dos series se intercalan según el plan.

| Lote | Hojas | Coincidencias | Discrepancias | Ausentes | Inválidas |
| --- | ---: | ---: | ---: | ---: | ---: |
| Hojas originales repetidas | 24 | 163 | 29 | 0 | 0 |
| Bloque de desplazamientos 1 | 64 | 478 | 34 | 0 | 0 |
| Bloque de desplazamientos 2 | 64 | 484 | 28 | 0 | 0 |
| Bloque de desplazamientos 3 | 64 | 486 | 26 | 0 | 0 |
| Todas las hojas nuevas | 216 | 1 611 | 117 | 0 | 0 |

Hubo 216 respuestas por pregunta. Para las preguntas de la 1 a la 8, las discrepancias fueron **0, 1, 0, 51, 56, 9, 0, 0**, en ese orden. La pregunta 4 comprueba cuánto recibió cada persona. La pregunta 5 trata de una transferencia pendiente de confirmación y la 6, de si la persona eligió el anonimato.

| Compara las respuestas a una misma pregunta dentro de una edición | Grupos con más de una respuesta distinta | Lo que se comparó |
| --- | ---: | --- |
| Solicitud completa idéntica | 29/504 | Cada una de las 63 solicitudes distintas contiene 8 preguntas |
| La misma hoja inicial dentro de un bloque | 1/96 | Dos copias por pregunta, edición y bloque |
| Desplazar las preguntas con sus códigos | 10/96 | Ocho posiciones por pregunta, edición y bloque |
| Desplazar solo los códigos | 12/96 | Ocho códigos por pregunta, edición y bloque |

Estos grupos se superponen. El número de ocasiones en que puede cambiar la respuesta varía de un grupo a otro. No sumes las filas ni uses las proporciones para ordenar las posibles causas. Los 29 grupos en los que hubo cambios y las 29 discrepancias al repetir las hojas originales miden cosas distintas.

La predicción de que las respuestas se mantendrían iguales no se cumplió. Con un único identificador de modelo local, Qwen3.8 Flash Next, se obtuvieron respuestas distintas incluso sin modificar la hoja. Desconocemos los ajustes de muestreo, el funcionamiento de la caché y si las respuestas son independientes. Estas observaciones no permiten saber por qué cambió una respuesta, cómo interpretarían la pregunta las personas ni quién debería recibir una recompensa.

[Las 1 728 etiquetas registradas](../../research/outcomes/replay/languages/repeated.tsv) · [Preguntas](../../research/outcomes/replay/languages/questions.tsv) · [Clave de respuestas](../../research/outcomes/replay/languages/key.tsv) · [Verificaciones](../../research/outcomes/repeated.test.ts)
