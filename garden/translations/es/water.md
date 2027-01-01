# Recursos

[📚 Guía de lectura](guide.md) · [English](../../trees/resources/README.md) · [🌐 15](../README.md)

[Jardín](README.md) · [繁體中文](../zh-Hant/README.md) · [Filosofía](causes.md)

## ¿Qué puede cambiar un resultado?

🟡 En un huerto ficticio se necesita agua en el punto de salida señalado a más tardar al amanecer. Supón que una bomba en buen estado necesita electricidad para funcionar. Un depósito elevado lleno puede abastecer por sí solo ese mismo punto. Ambas vías comparten una válvula. Un medidor preciso o un testigo independiente pueden indicar si llegó agua dentro del plazo.

Considera cada fila como una prueba independiente. En este modelo, cada observador activo cubre todo el intervalo. Dentro de cada prueba solo cambia lo que se indica en la columna central.

| Condiciones fijas | Cambio | ¿Qué podemos verificar? |
| --- | --- | --- |
| Depósito vacío, válvula abierta, con electricidad, solo hay medidor | Enciende la bomba | Antes no llegaba agua y ahora sí. |
| Depósito lleno, válvula abierta, con electricidad, solo hay medidor | Enciende la bomba | Llega agua en ambos casos. |
| Depósito vacío, válvula abierta, sin electricidad, solo hay medidor | Enciende la bomba | No llega agua en ninguno de los dos casos. |
| Depósito lleno, bomba en marcha con suministro eléctrico, solo hay medidor | Cierra la válvula compartida | Antes llegaba agua y ahora no. |
| Depósito vacío, válvula abierta, bomba en marcha con suministro eléctrico, sin testigo | Quita el medidor | Antes se podía confirmar que llegaba agua. Ahora los observadores no pueden saber si llega. |
| Depósito vacío, válvula abierta, bomba en marcha con suministro eléctrico, sin medidor | Añade un testigo | Antes no se sabía si llegaba agua. Ahora se confirma que llega, sin que haya cambiado el caudal. |

**Evaluación de las pruebas por separado.** Fuera del modelo, que no salga agua en el breve momento en que miramos no nos dice si llegó en otro momento del intervalo. Una observación fiable de agua en ese período demuestra que llegó al menos una vez. Si otro informe afirma que no llegó agua en todo ese mismo intervalo, los dos se contradicen. Los ejemplos de [las pruebas](../../research/outcomes/orchard.test.ts) dejan constancia de esa contradicción. Este caso adicional queda fuera de las 64 configuraciones del modelo.

🟡 [Añade los horarios](evidence.md) para ver cuándo dos registros de ausencia de agua pueden cubrir toda la noche.

## Reproduce el experimento mental

El [modelo](../../research/outcomes/orchard.ts) explora las 64 configuraciones posibles de seis interruptores de dos posiciones. Forma parejas de casos que solo difieren en la posición de un interruptor, lo que permite hacer 32 comparaciones por interruptor. Los resultados se derivan de los supuestos. Seguimos sin saber con qué frecuencia se da cada situación en un huerto real.

Con Bun, ejecuta estos comandos en la raíz del proyecto. Leen ejemplos locales y no necesitan paquetes externos.

```sh
bun run research/outcomes/orchard.ts
bun test ./research/outcomes ./integrations
```

El [ejemplo de software](software.md) usa dos recursos distintos. Una lista de contribuciones permite saber qué funciones quedaron registradas. Un grafo de dependencias muestra las relaciones entre paquetes. Para verificar un cambio de comportamiento hay que ejecutar la función en cuestión en condiciones comparables.

❓ En este modelo, ambas vías dependen de la misma válvula. ¿Qué observación mostraría que una vía que parece servir de respaldo comparte con la principal un punto de fallo?

[¿Qué cuenta como resultado?](outcomes.md) · [繁中原稿](../../六棵樹/資源樹/README.md)
