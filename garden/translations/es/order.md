# Cuando cambia el orden de las preguntas o el código

[📚 Guía de lectura](guide.md) · [English](../../research/outcomes/replay/languages/order-plan.md) · [🌐 15](../README.md)

↪ [La misma pregunta, dos respuestas](results.md)

**🟡 Prueba de seguimiento elegida después de [la primera prueba](sheets.md)** · [Hoja de preguntas](../../research/outcomes/replay/languages/questions.tsv)

En la primera prueba, las respuestas del modelo no coincidieron con la clave en dos tipos de preguntas. Las discrepancias se repartieron entre tres ediciones. El texto, el código, la posición y las preguntas cercanas variaron al mismo tiempo. Examina por separado dos de esos cambios. Esto no permite aislar el efecto de todo un idioma.

## Diseño definido antes de recoger las respuestas de seguimiento

Usa las mismas ocho preguntas de cada edición sin modificar su texto, las mismas instrucciones en inglés que se indican a continuación y el mismo identificador de modelo local, Qwen3.8 Flash Next. Las tres ediciones se eligieron después de observar las discrepancias en sus respuestas. El inglés sirve de referencia. Sigue el orden en, zh-Hant, de, th. No mezcles estas respuestas con las de la primera prueba.

> Clasifica cada pregunta ficticia basándote solo en las pruebas que se presentan en ella. Trata cada pregunta como un caso independiente. Responde Y si las pruebas respaldan la afirmación de la pregunta, N si la contradicen, U si no bastan para saber qué ocurrió y C si los registros de un mismo hecho se contradicen entre sí. No des por supuesto ningún dato que no se haya indicado. Devuelve un objeto JSON. Usa únicamente los códigos de las preguntas como claves. El valor de cada clave debe ser una cadena de texto con la etiqueta de una sola letra. No incluyas explicaciones ni bloques de código.

1. Asigna a las preguntas del 1 al 8 los códigos `B4 G2 W8 D5 Z1 K7 P9 S3`, en ese orden. Forma pares con el código y el texto de cada pregunta. La disposición sin desplazamiento sirve de referencia.
2. **Solo cambia el orden**. Desplaza los ocho pares hacia la izquierda de 0 a 7 posiciones. Los que salen por la izquierda vuelven a entrar por la derecha. Cada pregunta conserva su código y pasa por todas las posiciones.
3. **Solo cambian los códigos**. Mantén las preguntas en su orden original. Desplaza la lista de códigos hacia la izquierda de 0 a 7 posiciones, pasando al final los que salgan por la izquierda. Cada pregunta conserva su posición y recibe todos los códigos por turno.
4. Para cada desplazamiento, prueba primero el cambio de orden y luego el cambio de códigos. En cada paso recorre las cuatro ediciones. Los dos desplazamientos de cero posiciones repiten a propósito la misma solicitud una vez por edición. Ahí puede haber diferencias incluso sin cambiar el orden ni los códigos. En total hay 64 solicitudes y 512 etiquetas. En cada edición, las dos pruebas de referencia cuentan como dos observaciones de una misma entrada.
5. Envía una solicitud por hoja. Incluye las instrucciones, un salto de línea y un objeto JSON compacto con las claves en el orden indicado. No añadas archivos, etiquetas de la clave de respuestas ni respuestas anteriores. Conserva la primera respuesta a cada solicitud. Si falta una etiqueta, regístrala como ausente. Marca como inválidas las respuestas que no puedan procesarse y las etiquetas de formato incorrecto. Muestra las pruebas incompletas. Nunca las sustituyas por un nuevo intento.

**Predicciones.** Para cada pregunta, compara las respuestas con la clave existente y entre sí. Señala las discrepancias por pregunta, las etiquetas ausentes o inválidas, los cambios al variar solo el orden o solo los códigos y las diferencias entre las pruebas de referencia repetidas. Si estos detalles no influyen, cabe esperar la misma respuesta en todos los desplazamientos. Cualquier cambio merece atención. Si no hay diferencias, quedan por examinar la redacción y otras posibles causas. Ocho preguntas y un solo modelo no bastan para clasificar idiomas ni para decidir quién merece una recompensa.

## Añadido antes de recibir la primera respuesta de seguimiento

En las primeras 15 ediciones se usaron ocho distribuciones distintas. Una misma pregunta podía ocupar la misma posición y tener el mismo código en dos ediciones y aun así recibir respuestas distintas. Primero volveremos a enviar las hojas originales que presentaron alguna discrepancia, sin modificarlas. Después haremos la comparación de 64 hojas tres veces en total. Conserva el plan original y presenta por separado los resultados del primer bloque.

| Lote | Hojas | Etiquetas | ¿Qué se mantiene igual? |
| --- | ---: | ---: | --- |
| Solicitudes originales, ocho rondas de zh-Hant, de, th | 24 | 192 | El texto, las instrucciones, el código y la posición de cada pregunta original |
| Comparación inicial con las 64 hojas anteriores | 64 | 512 | Un factor a la vez |
| Dos repeticiones adicionales de esa comparación | 128 | 1 024 | Solicitudes idénticas a las del primer bloque |

[El orden exacto y las etiquetas especificadas](../../research/outcomes/replay/languages/design.ts) definen 216 solicitudes nuevas y 1 728 espacios para etiquetas. Una respuesta en blanco cuenta como ausente. Si el JSON tiene errores de formato o contiene una clave duplicada, se invalida toda la hoja. En una hoja bien formada, si falta un código, la respuesta correspondiente cuenta como ausente. Si la etiqueta tiene un formato incorrecto, cuenta como inválida. Informa de cada caso por separado. Solo una etiqueta legible puede contar como discrepancia. Compara las respuestas a una misma pregunta dentro de cada edición e incluye dos veces la prueba de referencia. Registra por separado las variaciones entre respuestas a solicitudes idénticas y las que aparecen al cambiar las solicitudes. No cuentes las entradas idénticas ni las consultas repetidas a un mismo modelo como si fueran personas distintas.

La interfaz local indica el identificador del modelo. No hemos verificado la temperatura de muestreo, la semilla aleatoria ni el funcionamiento de la caché. Tampoco hay garantía de que las respuestas sean independientes. Una respuesta distinta después de un desplazamiento no demuestra que este haya causado la diferencia. Informa de las diferencias aunque refuten la predicción. Conserva intactas las tres discrepancias originales. Los resultados no se usarán para tomar decisiones sobre personas ni sobre dinero.

**Qué significa «primero».** En la prueba inicial se registró un solo intento del agente local por cada una de las 15 hojas. Guardamos el JSON que devolvió la interfaz local. No disponemos del texto que quedó fuera del JSON extraído. Para la nueva comparación, acepta un solo intento con el mismo identificador del agente local. Si la interfaz no puede proporcionar la respuesta por un error, registra el error por separado. Cuenta como inválida una respuesta ilegible y como ausente una respuesta vacía sin error indicado. Si la prueba se interrumpe, conserva todas las hojas disponibles.
