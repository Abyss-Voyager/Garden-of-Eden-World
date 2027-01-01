# ¿Podría cambiar la parte que le corresponde a alguien si intercambiamos dos filas?

[📚 Guía de lectura](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [Pregunta anterior sobre el redondeo](compare.md) · [Deja una nota](note.md)

Los proyectos, los meses registrados y las acciones siguen siendo los mismos. Solo dos filas intercambian sus posiciones. Antes de ver la respuesta, anota tu predicción. **¿Cuántos de los 303 importes cambiarán?**

<details>
<summary>Comprueba tu predicción</summary>

**Cambiaron 75 importes.** En esta prueba, 2 subieron y 73 bajaron. El mayor cambio fue de 21,63 OP. Lo único que hicimos fue intercambiar las posiciones de dos registros del mismo desarrollador y la misma herramienta. Los registros correspondían a meses distintos.

Guarda tanto tu predicción como lo que observaste. Si solo queda la segunda nota, otra persona no podrá saber si cambiaste de opinión.

¿Cuánto cambiaron los importes? Una vez redondeados los 75 importes que cambiaron, los aumentos suman 21,93 OP y las reducciones, 21,99 OP. Si leemos todo el archivo de actividad en orden inverso, también cambian 75 importes. Los aumentos suman 3 117,33 OP y las reducciones, 3 117,39 OP. En ambas comparaciones se mantienen sin cambios los mismos 220 importes en cero y los mismos 8 que ya habían alcanzado el límite.

Las dos filas solo se diferencian en la columna del mes. Si intercambias solo los meses, obtienes exactamente el mismo archivo que si intercambias las filas completas. Cuenta esto como una sola observación. Leímos el código del proyecto original y usamos nuestro propio [segundo método de cálculo](../../research/conditions/second-approach.ts) tanto con las filas en el orden original como con todas las filas en orden inverso.

</details>

## ¿De dónde salieron los 0,04 de más?

En este ejemplo, OP es la unidad en la que se cuentan los tokens. Para una ronda de Optimism dedicada a las herramientas de desarrollo, usamos [cinco tablas de datos de entrada](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data) y [la configuración](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). Al comparar los proyectos por su identificador, nuestro cálculo coincidió con [los importes mostrados](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) en **303 de 303** proyectos, incluidos 220 con importe cero. Antes de redondear, el total calculado fue de 500 000 OP con un error inferior a una millonésima de OP. Al redondear cada fila a dos decimales, 44 importes subieron y 31 bajaron. La suma fue de 500 000,04 OP.

Así reprodujimos la diferencia en nuestro cálculo. El [archivo publicado](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217) sirve para mostrar los resultados. No permite demostrar qué ejecución del cálculo lo generó ni si alguien recibió un pago.

## Los mismos registros en otro orden

| Prueba | Subieron | Bajaron | Sin cambios | Suma en OP |
| --- | ---: | ---: | ---: | ---: |
| Orden original | 0 | 0 | 303 | 500 000,04 |
| Intercambiar solo las dos filas mencionadas | 2 | 73 | 228 | 499 999,98 |
| Invertir el orden de todas las filas de actividad | 39 | 36 | 228 | 499 999,98 |
| Ordenar por mes, empezando por el más antiguo | 42 | 33 | 228 | 500 000,02 |
| Invertir el orden solo dentro de cada bloque de filas consecutivas del mismo mes | 0 | 0 | 303 | 500 000,04 |
| Invertir el orden solo de las filas de paquetes | 0 | 0 | 303 | 500 000,04 |

Compara cada fila con la original. Dos pruebas dan el mismo total de 499 999,98. Al invertir todo el orden, el mayor cambio es de 459,11 OP. En todas estas pruebas, los mismos proyectos siguen cumpliendo los requisitos.

**¿Por qué importa el orden en este caso?** Imagina una tubería que se bifurca. El ramal oeste tiene un peso de 1. Para el ramal este hay dos valores anotados, 1 y 3. Quédate con el último. Ahora la proporción entre los pesos es de 3 a 1. Si lees las mismas anotaciones en orden inverso, la proporción pasa a ser de 1 a 1.

El [cálculo](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135) usa [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563). Cuando vuelve a aparecer una conexión entre los mismos puntos y en el mismo sentido, el [grafo](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html) actualiza su peso. Solo se incorporan al grafo los pesos positivos. Un registro que se lee más adelante en el archivo puede corresponder a una fecha anterior. En [la etapa de asignación](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74) se reparte un presupuesto fijo, así que un cambio puede afectar a otros proyectos.

## ¿Qué haría cambiar la conclusión?

Después de invertir todo el orden, probamos con solo dos registros. Siguiendo el orden del archivo, buscamos la primera combinación de desarrollador y herramienta en la que el primer y el último registro con peso positivo correspondían a meses distintos. Intercambiamos únicamente las posiciones de esos dos registros. En otra prueba, solo cambiamos el [margen de tolerancia para detener el cálculo](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html) de `1e-8` a `1e-12`. En esta última prueba, 6 importes variaron en 0,01 OP cada uno.

Dos implementaciones distintas dieron los mismos resultados tanto para los importes originales como al invertir el orden de todas las filas de actividad. Ambas se basaron en el mismo método de origen. La prueba con solo dos registros se hizo después. Estas pruebas no revelan las intenciones de nadie ni qué orden prefiere la comunidad.

❓ ¿Qué orden importa para esta tarea? Prueba a invertir el orden de las páginas de un registro sin tocar las fechas. Luego prueba a cambiar las propias fechas. [Prueba qué pasa si falta una página](missing.md).

[Ejemplos sin conexión](../../research/conditions/replay.test.ts) · [Repetir el cálculo si quieres](../../research/conditions/replay.ts) · [Cómo llegan las puntuaciones al sistema de asignación](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

Desde la carpeta raíz del proyecto, `bun test ./research/conditions/replay.test.ts` usa datos ficticios. Con Bun 1.3.14, `bun run research/conditions/replay.ts --fetch` descarga 7 archivos de datos públicos fijados de antemano, verifica sus huellas digitales y muestra los totales y los recuentos. En los campos cuyo nombre termina en `Cents`, los importes se expresan en centésimas de OP.
