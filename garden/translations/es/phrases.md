# El tren que se ejecutaba como un programa

[📚 Guía de lectura](guide.md) · [English](../../integrations/word-check.md) · [🌐 15](../README.md)

↪ [Dos correcciones, un tren](two.md)

**🟡 Prueba a cambiar una sola cosa** · [繁體中文](../../integrations/火車和程式.md) · [Cómo contribuir](CONTRIBUTING.md)

> Para decir «el tren circula», una herramienta de traducción usa el verbo «ejecutar», como cuando se ejecuta una instrucción. Corrige la frase del tren. ¿Podemos seguir ejecutando un programa?

El [parche público de OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) modifica una tabla de expresiones que se usa para convertir textos entre variantes del chino. En este sentido de conversión, basta añadir una entrada para que la expresión del tren se reconozca como un todo. Prueba la primera fila e intenta prever qué pasará con la última.

| Entrada | Antes | Con la entrada |
| --- | --- | --- |
| 列车运行 · un tren en marcha | 列車執行 | 列車運行 |
| 列车运行图 · un diagrama de circulación de trenes | 列車執行圖 | 列車運行圖 |
| 列车执行任务 · un tren que ejecuta una tarea | 列車執行任務 | 列車執行任務 |
| 运行程序 · ejecutar un programa | 執行程式 | 執行程式 |

**¿Qué cambió?** Consulta el [diccionario anterior](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786-L787) y luego la [nueva entrada](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/data/dictionary/TWPhrases.txt#L134). La tabla anterior permitía reconocer solo una parte de la expresión del tren. Al añadir la entrada, tiene prioridad la expresión más larga. Una sustitución indiscriminada también cambiaría la tercera fila.

## Una prueba, trece partes

En las tres ejecuciones usamos [los mismos datos de entrada y el mismo texto esperado](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202). Compara las trece partes separadas por espacios.

| ¿Qué tabla? | Coincidencias | Línea completa |
| --- | ---: | --- |
| Versión inmediatamente anterior | 11 de 13 | No supera la prueba |
| Versión corregida | 13 de 13 | Supera la prueba |
| La misma versión corregida con esa entrada desactivada en memoria | 11 de 13 | No supera la prueba |

Cambiaron las dos primeras partes. Al ejecutar OpenCC 1.1.7 en un equipo local con sus etapas de conversión habituales y la tabla de expresiones de Taiwán en formato de texto, obtuvimos el mismo patrón de resultados tanto para la línea completa como para cada una de sus partes. El [lector sencillo](../../integrations/word-check.ts) solo comprueba este vocabulario y este sentido de conversión. Para esta muestra convierte diez caracteres, elige la expresión coincidente más larga y usa el primer valor de la lista.

Así se comprueba el efecto de una entrada concreta en una sola prueba. Quedan por evaluar por separado el cambio en el diccionario de conversión inversa, otras expresiones y versiones, la adopción real y el valor de una recompensa. Las trece partes de una prueba no cuentan como trece logros distintos.

<details>
<summary>Ejecuta el lector sencillo</summary>

Ejecuta los siguientes comandos con Bun desde la raíz del proyecto. No hacen falta paquetes adicionales. Los dos primeros funcionan sin conexión.

```sh
bun run integrations/word-check.ts
bun test ./integrations/word-check.test.ts
```

El siguiente comando es opcional. Solo lee las dos revisiones correspondientes de la tabla pública y un archivo de prueba. Antes de leer los datos, comprueba las huellas digitales de los archivos. No ejecuta código descargado. Si falta un archivo, cambian los datos o aparece un resultado inesperado, la comprobación se detiene.

```sh
bun run integrations/word-check.ts --fetch
```

</details>

❓ ¿Se te ocurre una frase en tu idioma en la que una palabra suene natural al hablar de una máquina y extraña al hablar de un tren? Conserva un ejemplo que deba cambiar y otro que deba quedar igual.

## ¿Quién decidió cuál era la respuesta correcta?

La [incidencia #1313](https://github.com/BYVoid/OpenCC/issues/1313) se abrió el 2026-06-14. En su redacción actual se objeta que `列車運行` se convierta en `列車執行`. La actualización registrada el 2026-11-12 es anterior a [la corrección propuesta](https://github.com/BYVoid/OpenCC/pull/1550) el 2026-12-18. Se usaron dos cuentas distintas. Eso no demuestra quién las controlaba ni qué día se escribió esa frase. La expresión también aparece en [Ferrocarriles de Taiwán, marzo de 2024, punto 3604](https://tip.railway.gov.tw/tra-tip-web/tip/file/bea9bea6-4196-4fda-b04f-60012c32a06f#page=34). Esto demuestra su uso en un contexto concreto.

| ¿Qué constaba ya en el registro? | Antes | Después |
| --- | ---: | ---: |
| [Las diez partes originales](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json#L2196-L2202) | 10/10 | 10/10 |
| Primera parte nueva, con la expresión sobre el tren que ya se había señalado | 0/1 | 1/1 |
| Otras dos partes nuevas incluidas con la corrección | 1/2 | 2/2 |

La prueba anterior no incluía el caso del tren. El informe identificó el problema y con la corrección llegaron los tres nuevos pares exactos de entrada y resultado esperado. Si al desactivar la entrada vuelves a contar el resultado de la versión anterior, repites la misma comparación. Una prueba y su respuesta pueden coincidir aunque ambas sean erróneas. [Compara los dos archivos de prueba](../../integrations/key-history.ts) con `bun run integrations/key-history.ts --fetch`. Esta herramienta comprueba las dos tablas y los dos archivos de prueba como datos.
