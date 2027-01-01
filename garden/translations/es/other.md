# Otro huerto, una frase breve

[📚 Guía de lectura](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [Un horario de trenes y un programa de computadora](packed.md)

🟡 [Las dos entradas sobre trenes](two.md) · [Busca el registro original](desk.md)

En un diccionario probamos una frase breve como sustituto. Esa misma frase aparece en [otro diccionario](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). ¿Podemos averiguar qué cambió para quien lee el texto?

## Tapa dos filas con el dedo

Usa siempre las mismas [24 partes de una prueba de OpenCC](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202). En una copia del otro diccionario, elige cuáles de las tres entradas se ven y no cambies nada más. C conserva [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). D conserva `運行時間`. E cambia `運行時` por `執行時期`. [Las dos últimas se superponen](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128).

| Entradas visibles | Coincidencias de 24 | Resultado de la parte 14 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

Empieza con CDE. Oculta solo D. El total sigue en 23, pero el resultado cambia. Vuelve a empezar y oculta solo E. El resultado no cambia. Si ocultas ambas, el resultado de la parte 14 coincide con la respuesta de referencia `執行時間`. El total llega a 24.

Ahora empieza con las tres entradas ocultas. Muestra solo D. La parte 5, la del tren (`火车运行时间`), ahora coincide con la respuesta de referencia. La parte 14 (`运行时间`) deja de coincidir. El total sigue en 14. ¿Qué oración necesitaba quien leía el texto?

## ¿Qué podemos rastrear?

Todas las fechas corresponden a diciembre de 2026, en horario UTC. El día 20, la entrada `列車運行` aparece en [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) y más tarde en [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170). El día 26 se presentó en OpenCC [una propuesta sobre trenes](https://github.com/BYVoid/OpenCC/pull/1564). Más tarde ese mismo día, [opencc-fmmseg reemplazó la entrada más larga](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824) por C y agregó D. El día 27, OpenCC [incorporó otra entrada](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536), `火車運行`.

Las fechas por sí solas no nos dicen quién tomó la idea de quién. Una [segunda revisión de un registro](desk.md) documenta cómo se usó aquí. Para demostrar que otro grupo se benefició, averigua qué tarea tenía ese grupo, qué pasó antes y después y qué más cambió. ❓ Aún nos faltan esas pruebas para estos lectores.

[Nuestra pequeña comparación](../../integrations/other-garden.ts) y una prueba local con OpenCC 1.1.7 dieron los mismos resultados en las ocho filas. En la prueba local conservamos la configuración de `s2twp` tal como se instaló y solo reemplazamos la tabla de frases de Taiwán. No ejecutamos el programa del otro proyecto. Esta prueba mide las coincidencias con un solo conjunto de respuestas de referencia. Con otras respuestas de referencia, el resultado de la comparación podría invertirse.

[Ejemplos sin conexión](../../integrations/other-garden.test.ts) · [Revisa los dos archivos de datos públicos](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
