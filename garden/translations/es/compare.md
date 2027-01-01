# Lo que puede ocultar un total

[📚 Guía de lectura](guide.md) · [English](../../research/conditions/cross-check.md) · [🌐 15](../README.md)

↪ [¿Podría cambiar la parte que le corresponde a alguien si intercambiamos dos filas?](replay.md)

[繁體中文](../../research/conditions/總數少說了什麼.md) · [La primera comparación](recount.md) · [Fuentes para el estudio](catalog.md)

**Un problema menos y más dinero. ¿Puede una sola fila faltante explicar ambas cosas?**

## 1 · Cuenta por separado los problemas y las ofertas

La columna de importes suma las ofertas. «Pagada» es la etiqueta que el equipo de investigación asigna a una incidencia. Esta tabla no contiene comprobantes de pago.

| Registros de Bountysource | Incidencias | Recompensas | Importe ofrecido en USD |
| --- | ---: | ---: | ---: |
| Cerradas y pagadas | 1 508 | 2 402 | 218 624 |
| Abiertas al hacer la verificación | 1 308 | 2 125 | 146 435 |
| Cerradas y sin pagar | 692 | ? | 41 856 |
| Suma de los tres grupos | 3 508 | ? | 406 915 |
| Artículo, tabla 2 | 3 509 | 5 445 | 406 425 |

<details>
<summary>¿Podemos hacer que coincidan los dos totales?</summary>

Contamos las incidencias distintas del [archivo de datos](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) agrupando `I_B_cnt` y `I_B_total_value` por `Label`. Este recuento solo abarca las dos primeras filas. La tercera procede de [la figura 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) y de [la sección 8.1](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12).

En comparación con [la tabla 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5), los tres grupos suman **una incidencia menos y 490 dólares más**. Añadir una sola incidencia por un importe igual o superior a cero no puede corregir ambos totales. Nos faltan las filas del grupo ausente y la conciliación entre versiones. Una misma incidencia puede tener una segunda recompensa.

</details>

## 2 · ¿Podría el redondeo explicar los 0,04 de más?

Las [303 propuestas publicadas](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) suman 500 000,04 OP. El [presupuesto](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79) es de 500 000 OP. Hay 220 importes de cero, 8 que alcanzan el límite de 25 000 y otros 75 importes positivos. El [programa de asignación](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78) redondea por defecto cada fila a dos decimales. El [código que lo llama](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89) mantiene ese ajuste.

🟡 Imagina tres listas distintas justo antes del redondeo. Parte de los importes publicados. Modifica solo algunos de los primeros importes de esos 75, siguiendo el orden del archivo. Cada lista ficticia suma 500 000 antes de redondear.

| Qué restar | Después del redondeo | Filas que difieren de las publicadas |
| --- | ---: | ---: |
| 0,001 a cada uno de 40 importes | 500 000,04 | 0 |
| 0,004 a cada uno de 10 importes | 500 000,04 | 0 |
| 0,01 a cada uno de 4 importes | 500 000,00 | 4 |

Dos de las listas ficticias reproducen todas las filas publicadas. Es una explicación posible. Los [archivos con los resultados publicados](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241) por sí solos no permiten conocer los importes anteriores al redondeo, la ejecución exacta que generó los resultados ni cuánto recibió cada persona.

🟡 **¿Y si el total era distinto antes del redondeo?** En las tres primeras pruebas restamos a propósito un total de 0,04. Ahora permite que cada uno de los 75 importes aumente o disminuya hasta 0,004, de milésima en milésima. Mantén fijas las demás filas. El mismo resultado publicado es compatible con **601 totales distintos**, desde 499 999,740 hasta 500 000,340. Por ejemplo, sumar 0,004 a 10 de los 75 importes da un total de 500 000,08 antes de redondear. Comprobamos todos los totales de este intervalo limitado. Esto no indica qué listas podría generar en la práctica el proceso de asignación.

## 3 · ¿Se cumplieron las tres condiciones en el mismo hogar?

🟡 En otro huerto se comprueban el acceso al agua, el momento en que llega y su calidad. Hay tantas parcelas en el este como en el oeste.

| Lugar | Acceso | Momento de llegada | Calidad | Mínimo de esta fila |
| --- | ---: | ---: | ---: | ---: |
| Este | 90% | 60% | 90% | 60% |
| Oeste | 60% | 90% | 90% | 60% |
| Promedios calculados primero por columna | 75% | 75% | 90% | 75% |

Toma primero el número más bajo de cada fila y luego promedia los dos resultados. Obtienes **60%**. Promedia cada columna primero y toma el resultado más bajo. Obtienes **75%**. Ninguna de las dos respuestas nos dice qué parcelas cumplieron los tres criterios.

En la [tabla 2 de otro estudio sobre agua potable](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/), 25 de 27 encuestas incluyeron los tres criterios. Dos omitieron la disponibilidad. En cada una de esas 25 filas, el mínimo nacional superó la estimación calculada por hogar. Las diferencias entre las estimaciones publicadas fueron de 0,9 a 20 puntos porcentuales. En 9 filas incluso diferían los tamaños de las muestras utilizadas para las dos estimaciones.

Comparamos los valores publicados. El [estudio](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/) usa ponderaciones de encuesta. No recalculamos las estimaciones combinadas ni evaluamos la significación estadística. Tampoco dedujimos quién tenía acceso al agua en [otra encuesta realizada en la India](recount.md).

## Haz las comprobaciones

Leer el código del programa de asignación permite saber en qué paso se redondean los importes. La verificación pública que se muestra a continuación usa los resultados y ajustes publicados. No ejecuta el programa de asignación. Las pruebas sin conexión usan filas ficticias y cifras transcritas del artículo.

Desde la raíz del proyecto, ejecuta `bun test ./research/conditions/cross-check.test.ts` para probar los [ejemplos sin conexión](../../research/conditions/cross-check.test.ts). La [verificación pública](../../research/conditions/cross-check.ts) opcional lee cuatro archivos a través de la red. Comprueba las versiones especificadas de las tres entradas y las cifras seleccionadas de la tabla de la encuesta. Las cifras citadas del artículo sobre recompensas aún deben cotejarse con la página correspondiente.

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ Si pudieras pedir un registro más, ¿preferirías la lista de incidencias, los importes anteriores al redondeo o las observaciones de cada parcela? ¿Qué duda resolvería ese registro?
