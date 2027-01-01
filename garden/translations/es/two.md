# Dos correcciones, un tren

[📚 Guía de lectura](guide.md) · [English](../../integrations/two-entries.md) · [🌐 15](../README.md)

↪ [Otro huerto, una frase breve](other.md)

**🟡 Aplica los mismos cambios a dos pruebas distintas** · [繁體中文](../../integrations/兩行詞.md) · [La primera corrección](phrases.md) · [¿Quién escribió la prueba?](credit.md)

Las dos palabras chinas se refieren a trenes. El [primer cambio](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) protege `列車運行` (A). El [cambio posterior](https://github.com/BYVoid/OpenCC/commit/a5180266ceec7881fa10e487d4c49f513ba80d9f) protege `火車運行` (B). ¿Qué ocurre si evaluamos ambos cambios con la prueba anterior?

| Entradas activas en una copia | [13 partes de la prueba anterior](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) | [24 partes de la prueba posterior](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) | ¿Es correcta la oración completa de la prueba posterior? |
| --- | ---: | ---: | --- |
| Ninguna | 11 | 14 | ❌ |
| Solo A | 13 | 16 | ❌ |
| Solo B | 11 | 22 | ❌ |
| Ambas | 13 | 24 | ✅ |

La prueba anterior no comprueba B. En la prueba más larga, solo A corrige las partes 1 y 2. Solo B corrige las partes de la 4 a la 11. Las otras 14 ya eran correctas. Un pequeño cambio en la prueba modifica lo que podemos observar del trabajo realizado.

## ¿Qué contamos?

Prueba a añadir primero A y luego B. Vuelve a empezar e invierte el orden. Calcula el aporte promedio de cada entrada en los dos órdenes.

| Pregunta | A aporta en promedio | B aporta en promedio |
| --- | ---: | ---: |
| ¿Cuántas partes correctas se añaden en la prueba anterior? | 2 | 0 |
| ¿Cuántas se añaden en la prueba posterior? | 2 | 8 |
| ¿Es correcta toda la oración de la prueba posterior? Cuenta un acierto como 1. | 1/2 | 1/2 |

En la última fila, la segunda entrada completa la oración en cualquiera de los dos órdenes. Cada entrada ocupa el segundo lugar una vez. Contar más ejemplos de la misma expresión puede aumentar su peso aparente. Estas cifras muestran los efectos en una prueba concreta bajo las condiciones indicadas. No permiten determinar qué parte le corresponde a una persona, a cuántas personas se ayudó ni cuántos resultados distintos se lograron.

## Qué muestran las versiones anteriores

Siempre con las mismas 24 partes, [un diccionario de octubre](https://github.com/BYVoid/OpenCC/blob/bcf847cf3fbd79c74779567f9a491ea8ab878183/data/dictionary/TWPhrases.txt#L734) obtuvo 14 aciertos. Justo [antes de A](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786) hubo 14, después de A hubo 16, [antes de B](https://github.com/BYVoid/OpenCC/blob/7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2/data/dictionary/TWPhrases.txt#L138) hubo 16 y después de B hubo 24. En las dos pruebas con 14 aciertos fallaron las mismas partes. Lo mismo ocurrió al comparar las dos pruebas con 16 aciertos. Entre las dos correcciones cambiaron otras entradas. Estas versiones no demuestran que las expresiones nunca hubieran funcionado antes.

La tabla de arriba usa únicamente el [diccionario posterior a B](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536). Se omitieron algunas entradas en la copia cargada en memoria. La combinación con solo B es hipotética. También procesamos las 24 partes con una instalación de OpenCC 1.1.7 y los mismos diccionarios de texto. Los aciertos y los errores fueron los mismos. El motor y la [comparación breve](../../integrations/two-entries.ts) usan la misma prueba y el mismo texto esperado.

<details>
<summary>Repite la comparación</summary>

El primer comando usa casos de control ficticios guardados localmente. El segundo verifica siete archivos de datos públicos en versiones específicas. Solo reproduce este caso en un sentido de conversión. No instala ni ejecuta el proyecto original.

```sh
bun test ./integrations/two-entries.test.ts
bun run integrations/two-entries.ts --fetch
```

</details>

❓ Antes de que empiece el trabajo, ¿qué necesita leer correctamente la persona que pide ayuda? ¿Qué debería seguir funcionando después del cambio?

## 🟡 ¿Y si otra entrada puede hacer las dos correcciones?

Solo en una copia, añade una entrada más corta, C, con el texto `車運行`. No figuraba en el diccionario que probamos. Se trata de una alternativa ficticia. No estamos proponiendo que el proyecto la adopte.

| Con la prueba posterior | A | B | C |
| --- | ---: | ---: | ---: |
| Empieza con las tres entradas. ¿Cuántas partes dejan de ser correctas al quitar una entrada? | 0 | 0 | 0 |
| Promedio de partes correctas que se añaden en los seis órdenes de incorporación | 1 | 4 | 5 |
| Mejora promedio cuando solo cuenta la oración completa | 1/6 | 1/6 | 4/6 |

Con C sola, las 24 partes son correctas. Con A y B juntas también. De los seis órdenes posibles, C completa la oración en cuatro. A y B la completan una vez cada una. Cambiar las alternativas disponibles modifica estas cifras aunque la oración final sea la misma. C no formaba parte del trabajo original. Inventarla después no permite atribuirle mérito por lo que se hizo entonces.

De los 323 casos del [archivo posterior](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json), 117 incluyen una respuesta para este sentido de conversión. Ninguno de los otros 116 textos de entrada contiene la expresión más corta, ni en chino tradicional ni en chino simplificado. Para cada uno de esos 116 textos, el motor local produjo el mismo resultado en las ocho combinaciones. Solo 65 de esos resultados coincidieron con las respuestas proporcionadas. Usamos un motor local 1.1.7 con un diccionario regional posterior y mantuvimos sin cambios los demás pasos. No hemos identificado la causa de las otras 51 diferencias.

Ejecuta `bun run integrations/substitute.ts --fetch` para probar [las ocho combinaciones y la búsqueda literal](../../integrations/substitute.ts). Este comando usa la comparación breve y dos archivos públicos. La prueba con el motor completo se hizo por separado en el equipo local. El [último ejercicio](../../integrations/two-entries.test.ts) muestra por qué cada ejemplo nuevo necesita pruebas que respalden su propia respuesta esperada.

[¿Qué respuestas cambiaron al sustituir otros diccionarios?](changes.md) En una comparación con los mismos 116 textos de entrada, 29 resultados empezaron a coincidir con la respuesta esperada y cuatro dejaron de coincidir.
