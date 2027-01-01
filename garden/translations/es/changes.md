# Cuatro cambios, cuatro coincidencias perdidas

[🌱 Compost · Pendiente de revisión por el dueño del jardín](../../compost/README.md) · [🔴 A · Se reutilizó la misma prueba](../../compost/inbox/2026-12-31/review.md#a)

[📚 Guía de lectura](guide.md) · [English](../../integrations/changes.md) · [🌐 15](../README.md)

**🟡 Una comparación local** · [繁體中文](../../integrations/答對更多以後.md) · [El tren](two.md) · [Lee las filas](../../integrations/examples/changes.csv)

**Antes coincidían 65 respuestas y después coincidían 90. ¿Se conservaron todas las coincidencias anteriores?**

Aquí «antes» se refiere a `base`, la primera configuración mixta. Con la instalación sin modificar hubo 31 coincidencias. Más abajo se comparan los tres puntos de partida.

<details>
<summary>Mira las filas 3, 17, 60 y 113</summary>

Esas cuatro respuestas coincidían antes con el texto esperado y luego dejaron de coincidir. Con otras 29 ocurrió lo contrario. El total aumentó en 25. Busca los cuatro números en la primera columna, `eligible_row`. Cada fila representa un caso de prueba en esta comparación. No indica cuántas personas usan esa expresión.

| Entre los otros 116 casos | Coincide después | No coincide después |
| --- | ---: | ---: |
| Coincidía antes | 61 | 4 |
| No coincidía antes | 29 | 22 |

De los 22 casos que seguían sin coincidir, cinco dieron una respuesta distinta y los otros 17 dieron la misma respuesta que antes.

</details>

## ¿Puede el mismo cambio ayudar y perjudicar?

Toma una oración en chino. Primero decide dónde separarla en palabras (`S`). Luego busca las expresiones (`P`). Los dos pasos consultan el mismo archivo en momentos distintos. Prueba a cambiar los datos de un solo paso a la vez.

| Coincidencias entre 116 casos | Búsqueda anterior de expresiones | Búsqueda posterior de expresiones |
| --- | ---: | ---: |
| Separación anterior en palabras | 65 | 78 |
| Separación posterior en palabras | 64 | 85 |

Si solo se cambia la separación en palabras, se pierde una coincidencia. Si para buscar expresiones ya se usan los datos de la versión posterior, el mismo cambio añade siete coincidencias. En ambos casos se mantiene el sentido del efecto al variar los otros dos ajustes, la conversión de caracteres (`C`) y las variantes regionales (`V`). Con los cuatro cambios juntos hay 90 coincidencias.

🟡 Prueba todos los órdenes posibles de los cuatro cambios. En los 24 órdenes, los aportes promedio son de 3, 18, 1,5 y 2,5 coincidencias, respectivamente, en el orden `S P C V`. Si actualizas el archivo compartido en ambos pasos a la vez, quedan seis órdenes posibles. Los promedios pasan a ser 21, 1,5 y 2,5. En ambos cálculos la suma es 25. Un archivo, un paso y una persona son cosas distintas. Estas cifras no determinan cuánto se le paga a nadie ni qué puesto ocupa.

## Lo que verificamos

Usamos los 117 casos con un resultado esperado para `s2twp` entre los 323 del [archivo de pruebas de la versión elegida](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json). Dejamos aparte la pregunta sobre el tren que motivó este estudio. Su respuesta coincidió en las 16 combinaciones. Ocupa la fila 88 de los 117 casos y la fila 268 de la lista completa. En ambas listas la numeración empieza en 1.

[Vuelve a contar las observaciones guardadas](../../integrations/changes.test.ts) con `bun test ./integrations/changes.test.ts`. Así se comprueban únicamente las cifras. La configuración `base` usa los archivos anteriores en las cuatro posiciones. Cada columna siguiente indica qué cambios se aplicaron. Las etiquetas comparan el resultado con la respuesta proporcionada y con el punto de partida.

| Etiqueta | Significado |
| --- | --- |
| `pass` | Sigue coincidiendo |
| `loss` | Antes coincidía y ahora no |
| `gain` | Antes no coincidía y ahora sí |
| `miss` | El texto no cambió y sigue sin coincidir |
| `other` | El texto cambió y sigue sin coincidir |

<details>
<summary>Cómo obtuvimos los resultados</summary>

Conservamos el motor OpenCC 1.1.7 instalado y el [orden de conversión anterior](https://github.com/BYVoid/OpenCC/blob/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/config/s2twp.json). Comparamos archivos de texto de [1.1.7](https://github.com/BYVoid/OpenCC/tree/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/dictionary) y de [la versión posterior](https://github.com/BYVoid/OpenCC/tree/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary). Variamos `STPhrases` tanto al separar la oración en palabras como al buscar expresiones. En las otras posiciones variamos `STCharacters` y `TWVariants`. Siempre mantuvimos la versión posterior de `TWPhrases`, incluidas las dos entradas sobre el tren.

Para cada una de las 16 combinaciones, usa las líneas del diccionario en UTF-8. Omite las líneas en blanco y los comentarios que empiecen por `#`. Convierte todo el texto de entrada y comprueba si el resultado coincide exactamente con el texto esperado. Conserva el orden de los casos en el archivo. La [lista de entradas](../../integrations/examples/dictionary-inputs.csv) indica las versiones y las huellas digitales de los archivos. En una segunda comprobación usamos los diccionarios instalados en lugar de los archivos de texto anteriores. Los resultados de ambas configuraciones coincidieron en las 1 872 comparaciones.

Mezclamos versiones a propósito. La [configuración posterior](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/config/s2twp.json) incluye diccionarios adicionales y pasos de procesamiento distintos. No ejecutamos esa versión ni evaluamos la calidad lingüística en general. Coincidir con el texto proporcionado no demuestra que la redacción sea correcta.

</details>

❓ ¿Cuál de las cuatro coincidencias perdidas te haría cambiar de decisión? Da un ejemplo en el que sea importante conservar la redacción anterior.

## ¿Qué ocurrió al restaurar las entradas anteriores?

🟡 **Nuestra predicción falló.** Después de ver las cuatro pérdidas, guardamos un [plan](../../integrations/examples/return-plan.json) en `615dfee`. Esperábamos recuperar las cuatro sin perder ninguna de las 90 coincidencias. Usamos de nuevo las mismas preguntas.

Empieza con `SPCV`. Conserva todas las entradas de la versión posterior. Añade una sola clave ausente (`二极管`, de la fila 3) o las 713 claves ausentes del archivo anterior `STPhrases`, con sus valores anteriores. Modifica solo los pasos elegidos. Compara [las seis pruebas](../../integrations/examples/return-data.csv) con las 90 coincidencias y deja aparte el caso del tren como antes. Su respuesta siguió coincidiendo en todas las pruebas.

| Prueba | Coincidencias entre 116 casos | Filas que empezaron a coincidir | Filas que dejaron de coincidir |
| --- | ---: | --- | --- |
| `one-S` | 91 | 3 | — |
| `one-P` | 90 | — | — |
| `one-SP` | 91 | 3 | — |
| `all-S` | 92 | 3, 17 | — |
| `all-P` | 89 | 113 | 44, 45 |
| `all-SP` | 91 | 3, 17, 60, 113 | 44, 45, 57 |

La última prueba recuperó las cuatro coincidencias perdidas. También perdió tres coincidencias que se habían ganado antes. Mirar solo el total final mostraría una coincidencia más. Mirar solo los cuatro casos elegidos ocultaría las tres pérdidas.

## ¿Qué cambio protegió lo que ya funcionaba?

En las primeras 16 combinaciones, las filas 67 y 80 también dejaron de coincidir en algunos pasos intermedios. Ambas volvieron a coincidir al final. En los mismos 24 órdenes podemos seguir dos cambios por separado. La primera columna numérica sigue los 51 casos que al principio no coincidían. La segunda sigue las 65 coincidencias iniciales. Cada cifra indica cuánto varía en promedio el recuento al aplicar ese cambio.

| Cambio aplicado | Nuevas coincidencias | Coincidencias iniciales perdidas | Cambio neto |
| --- | ---: | ---: | ---: |
| `S` | 5,5 | 2,5 | 3 |
| `P` | 18,5 | 0,5 | 18 |
| `C` | 2 | 0,5 | 1,5 |
| `V` | 3 | 0,5 | 2,5 |

## ¿Fallaron esos cuatro casos en las pruebas del proyecto original?

El punto de partida importa. Con el [paquete 1.1.7 instalado](../../integrations/examples/installed.csv) y sus propios diccionarios hubo coincidencias en 31 de las 116 respuestas de la versión posterior. De las filas 3, 17, 60 y 113, solo coincidió la fila 3. La respuesta del caso del tren no coincidió. Nuestra configuración mixta de partida, con 65 coincidencias, ya usaba un diccionario regional posterior.

Para la versión posterior, la [prueba del proyecto original](https://github.com/BYVoid/OpenCC/actions/runs/52046185307/job/160926248541) registró un resultado satisfactorio para `CommandLineConvertTest.ConvertFromJson`. El [código de la prueba](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/CommandLineConvertTest.cpp#L308-L392) lee los textos esperados para cada configuración, ejecuta el conversor con `--include-tofu-risk-dictionaries`, compara cada línea y comprueba el número de líneas. El archivo incluye los cuatro casos. Esto respalda que los cuatro coincidieron en esa prueba. Solo vimos el resultado del grupo. No vimos los textos de salida individuales ni repetimos esa compilación en el equipo local.

El [proceso de compilación](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/CMakeLists.txt#L137-L157) genera un diccionario adicional a partir de expresiones regionales. La configuración posterior lo usa en ambos pasos. Como hubo varios cambios, el resultado de la prueba por sí solo no permite saber cuál hizo que una respuesta concreta coincidiera.

❓ Si una prueba conserva más usos anteriores y otra corrige más ejemplos de los que motivaron la prueba, ¿para qué usos sigue haciendo falta que un lector aporte un ejemplo?

## Un mismo resultado final y tres puntos de partida

Mantén fijo el resultado de `all-SP` en 91 coincidencias. Tapa la primera columna e intenta responder «¿Cuántas coincidencias perdimos?».

| Punto de partida | Coincidencias ganadas | Coincidencias perdidas |
| --- | ---: | ---: |
| Instalación sin modificar, 31 coincidencias | 60 | 0 |
| `base`, 65 coincidencias | 26 | 0 |
| `SPCV`, 90 coincidencias | 4 | 3 |

Por su parte, `all-S` termina con 92 coincidencias. Conserva las 31 de la instalación sin modificar y las 90 de `SPCV`. No conserva las coincidencias de las filas 60 y 113 de `base`. La prueba del proyecto original usó una opción indicada expresamente. Aún falta comprobar por separado qué ve un lector con la configuración predeterminada de una instalación posterior.
