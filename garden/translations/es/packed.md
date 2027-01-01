# Un horario de trenes y un programa de computadora

[📚 Guía de lectura](guide.md) · [English](../../integrations/packed.md) · [🌐 15](../README.md)

🟡 [Las tres entradas C, D y E](other.md) · [Ocho observaciones guardadas](../../integrations/engine-words.csv)

¿Cómo debería terminar la expresión `运行时间`? [Un documento ferroviario](https://tip.railway.gov.tw/tra-tip-web/tip/file/2047d45a-bc59-4ae4-b30a-2e6c99e1811c#page=1) usa `運行時間` para hablar de un viaje programado. [Un libro de programación](https://jmj.cmgsh.tp.edu.tw/files/AP325_v1.4.pdf#page=19) usa `執行時間` para indicar cuánto tarda en ejecutarse un programa. Estos ejemplos muestran cómo se usan las palabras. No son votos a favor de un diccionario.

## Cambia una respuesta y deja intactos todos los resultados

En la parte 14 no tenemos la oración completa para saber en qué contexto se usa la expresión. En la columna de la derecha probamos la expresión del documento ferroviario en lugar de la respuesta de OpenCC. Así preparamos por nuestra cuenta un segundo conjunto de respuestas de referencia.

| Entradas visibles | OpenCC | Expresión ferroviaria en la parte 14 |
| --- | ---: | ---: |
| — | 14 | 13 |
| C | 24 | 23 |
| D | 14 | 15 |
| CD | 23 | 24 |
| E | 13 | 13 |
| CE | 23 | 23 |
| DE | 14 | 15 |
| CDE | 23 | 24 |

Lee las dos columnas de arriba abajo. A la izquierda, con solo C coinciden las 24 partes. A la derecha, tanto con CD como con CDE coinciden las 24. El programa produjo exactamente el mismo texto para ambas columnas. Lo que cambiamos fue la pregunta que hicimos sobre ese texto.

Después probamos dos textos más, `列车在同区间排定之运行时间` y `程式的运行时间`, que adaptamos de los ejemplos anteriores. Solo revisamos el final. De las ocho configuraciones, cuatro dieron el mismo final que el documento ferroviario y dos el mismo que el libro de programación. Ninguna coincidió con ambos. Estas dos verificaciones se cuentan aparte de las 24 anteriores.

## ¿Qué copia revisamos?

Seguimos el recorrido desde [el constructor predeterminado](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/opencc.rs#L109-L116) hasta [el código que carga los datos](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/dictionary_lib/dictionary_maxlength.rs#L188-L225). En la tabla de frases de Taiwán que se distribuye con el programa, las 1 277 claves de búsqueda y la primera opción de cada una coincidieron con el archivo de texto. [Otra prueba](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_dictionay_maxlength_roundtrip.rs#L106-L111) hace referencia a un archivo distinto con el mismo nombre. Su tabla tiene 849 claves y no contiene ninguna de las tres entradas.

❓ Buscamos ejemplos sobre trenes o sobre el tiempo en los 11 archivos de Rust que están directamente en la carpeta [tests](https://github.com/laisuk/opencc-fmmseg/tree/7c1af3cafd3092a27328337191ae475e012b2824/tests). No encontramos el texto exacto de `車運行` ni de `運行時間`, ni en chino simplificado ni en chino tradicional. [Dos pruebas de esa carpeta](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_opencc_fmmseg.rs#L63-L79) revisan otras palabras. Podemos confirmar qué entradas incluye esta versión del código fuente. Aún no sabemos si un lector en particular las usó o si le sirvieron.

Obtuvimos las [filas guardadas](../../integrations/engine-words.csv) con OpenCC `1.1.7+ds1-1ubuntu0.1` en nuestra computadora. Solo cambiamos la tabla de frases de Taiwán en `s2twp`. Las partes siguen en su orden original y cada Y indica una coincidencia con la respuesta de referencia. Convertimos por separado el inicio de cada texto. En las dos últimas columnas guardamos el fragmento final que aparece después del inicio convertido. Las [pruebas sin conexión](../../integrations/packed.test.ts) leen esos registros. La [comparación opcional](../../integrations/packed.ts) lee cuatro archivos de datos públicos elegidos de antemano y revisa las 24 partes con un pequeño programa de comparación que creamos. Ninguno de los dos comandos vuelve a ejecutar el motor de conversión local ni el programa del otro proyecto.

```sh
bun test ./integrations/packed.test.ts
bun integrations/packed.ts --fetch
```
