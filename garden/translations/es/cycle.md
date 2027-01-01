# ¿Está mejor el huerto que ayer?

[📚 Guía de lectura](guide.md) · [English](../../research/outcomes/cycle.md) · [🌐 15](../README.md)

↪ [Guarda una pista para mañana](note.md)

**🟡 Ejercicio en papel** · [繁體中文](../../research/outcomes/復水.md) · [¿Qué cuenta como resultado?](outcomes.md)

| ¿Qué salida de agua? | Ayer | Hoy | Mañana |
| --- | --- | --- | --- |
| Este | 💧 | — | 💧 |
| Oeste | — | 💧 | — |

Aquí 💧 indica que llegó agua. Un guion indica que no llegó agua en todo el período de observación. Cada una de las tres columnas suma uno. ¿Quién se quedó sin agua hoy?

<details>
<summary>Descubre la parte de la historia que falta</summary>

De ayer a hoy, la parcela del este dejó de recibir agua y la del oeste empezó a recibirla. De hoy a mañana, la del este recupera el suministro y la del oeste lo pierde. Si comparas solo la primera y la última columna, ambas interrupciones pasan inadvertidas. Si la parcela del oeste desaparece del último informe, desconocemos su estado final. Mantenla en la lista.

Hay cuatro parcelas identificadas por su nombre. Para cada una hay dos fechas de observación y en cada fecha la parcela puede estar húmeda o seca. Si se tiene en cuenta el orden de las fechas, hay 256 comparaciones posibles. En 54 de ellas, el total no cambia y al menos una parcela deja de recibir agua. Son posibilidades del modelo descrito. No se midió la frecuencia con que ocurren.

</details>

## Cambia una condición

| Afirmación | Prueba esta comparación | Límite |
| --- | --- | --- |
| La protección de la tubería funcionó. | Usa copias. Mantén iguales la tubería y las condiciones de presión. Cambia solo la protección. | Si ambas tuberías resisten, registra ese resultado. Aún no sabemos qué pasaría con una presión mayor. |
| Volver a abrir la válvula mejoró el suministro. | Incluye el período anterior al cierre de la válvula. | Registra la interrupción y el restablecimiento del suministro por separado, aunque la misma persona haya hecho ambos cambios. Desconocemos su intención. |
| Reparar una salida de agua demuestra que todo el huerto mejoró. | Conserva la lista original de parcelas. Revisa cuáles empezaron a recibir agua, cuáles dejaron de recibirla y dónde faltan mediciones. | Queda por decidir si es aceptable que unas parcelas ganen lo que otras pierden. |
| Una reparación de hace diez años sigue siendo indispensable. | Usa una copia de una versión posterior y desactiva la reparación. Haz una prueba con el tanque vacío y otra con el tanque lleno. | Un tanque lleno puede ocultar una falla de la bomba. Guarda esta comparación posterior con su propia fecha. |

[Revisa las cuatro comparaciones](../../research/outcomes/scope.test.ts) · [Protege un ejemplo que funciona](credit.md)

## ¿Y si no se sabe la hora exacta?

Por la salida no pasó agua de 0 a 3 ni de 4 a 6. Según un informe, llegó agua en algún momento de 2 a 4. Cada intervalo incluye el inicio y excluye el final. Aún es posible que haya llegado entre 3 y 4. Que alguien haya visto el agua es una observación. Un vacío en el registro por sí solo no lo es.

🟡 Compara dos interpretaciones de los datos de [las mismas dos parcelas](evidence.md). Usa solo informes fiables que tomen como referencia el mismo reloj. Mantén los demás supuestos sin cambios.

| Pruebas de una sola llegada de agua | Aceptar el informe si queda algún momento en que pudo haber llegado el agua | Pedir más pruebas si parte del intervalo indicado coincide con un período sin agua |
| --- | --- | --- |
| Primer informe de 2 a 4 | Probar con 8 para la siembra y 4 para el fondo común | Dejar el reparto pendiente |
| Primer informe de 3 a 4 | Probar con 8 y 4 | Probar con 8 y 4 |
| El intervalo inicial de 2 a 3 se amplió después de 2 a 4 | Dejar constancia de la contradicción | Dejar constancia de la contradicción |
| Nadie informó haber visto agua y faltan observaciones de 3 a 4 | Se desconoce | Se desconoce |
| Se comprobó que no hubo agua en todo el período y nadie informó haberla visto | Probar con 6 y 6 | Probar con 6 y 6 |

Para seis franjas horarias hay 64 formas de indicar en cuáles no hubo agua. También hay 21 intervalos de una o más franjas consecutivas en los que un testigo pudo haber visto agua. De esas 1 344 combinaciones, en 321 el intervalo indicado no coincide con ningún período sin agua, en 321 los registros descartan que haya llegado agua en todo ese intervalo y en 702 hay tanto momentos sin agua como momentos en que pudo llegar. Los dos métodos discrepan en esas 702 combinaciones. Al revisar las versiones de un mismo informe, la [comparación](../../research/outcomes/versions.test.ts) también deja pendientes los casos en que cambian las horas indicadas. Ningún método verifica la autenticidad de la fuente ni modifica los comprobantes.

❓ Si alguien dice que vio agua en algún momento de un intervalo amplio, ¿cómo podría otra persona verificarlo sin exigir más pruebas a quien acaba de llegar que a quien dirige el proyecto?
