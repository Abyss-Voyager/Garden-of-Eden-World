# ¿El pago es correcto y el saldo es cero?

[🌱 Compost · Pendiente de revisión por el dueño del jardín](../../compost/README.md) · [🟠 D · Solo casos seleccionados](../../compost/inbox/2026-12-31/review.md#d)

[📚 Guía de lectura](guide.md) · [English](../../research/conditions/recount.md) · [🌐 15](../README.md)

**🟡 Revisa los ejemplos** · [繁體中文](../../research/conditions/重算.md) · [Estudio principal](study.md) · [Fuentes](catalog.md)

Se recibe una cuota de 5 sobre un total prometido de 10. La persona indicada recibió la cuota correcta. Aún quedan 5 por pagar. ¿A qué pregunta responde quien revisa el pago?

## Tapa todas las columnas menos una

En estos [ocho ejemplos breves](../../research/conditions/eight.csv), tapa todas las columnas salvo las de caso y transacción. En cada caso, marca las etiquetas de transacción que se repitan, aunque las dos filas correspondan a movimientos distintos. Destapa el resto de la tabla antes de evaluar este atajo. Cada caso es independiente y utiliza una sola red y una sola unidad. Las dos asignaciones de S1 están autorizadas. Si se repite el importe de un comprobante y coinciden tanto la transacción como la posición, se trata del mismo movimiento.

| Ejemplo | ¿Qué pasó? | ¿Etiqueta repetida? |
| --- | --- | --- |
| S1 | Un destinatario y un reparto autorizado de 30 en 10 y 20 | Sí |
| S2 | Dos movimientos en una transacción | Sí |
| S3 | Dos pagos independientes | No |
| S4 | Se recibieron los primeros 5 de un total de 10 | No |
| S5 | Dos libros contables asignan cada uno la totalidad de los 30 | Sí |
| S6 | La misma asignación de 5 aparece dos veces | Sí |
| S7 | Los destinatarios se intercambiaron entre dos etiquetas | No |
| S8 | Fondo equivocado | No |

| Pregunta planteada | Falsas alarmas entre los casos aceptables | Casos no detectados entre los que necesitan revisión |
| --- | ---: | ---: |
| S1–S8 · ¿Está registrada correctamente esta cuota? | 2/4 | 2/4 |
| Mismos registros · ¿Hay que revisar la parte que le corresponde a la persona, por ejemplo, porque recibió menos de lo debido? | 2/3 | 3/5 |
| [Casos anteriores A–V](../../governance/bounties/examples/matches.csv) · Usa las marcas de coincidencia ya registradas | 3/7 | 8/15 |

Al comparar las dos primeras filas, solo S4 cambia de categoría. En la [prueba anterior](../../research/outcomes/ledger.test.ts), se considera pendiente la parte de L que aún no se ha pagado por completo. En D se intercambiaron los destinatarios bajo una misma etiqueta y en S7 se usaron dos etiquetas. En T los datos coinciden, pero aún quedan 20 sin asignar en un comprobante. Revisa esos saldos por separado. Elegimos estos ejemplos uno por uno. Sus proporciones no permiten estimar las tasas reales de error.

## Qué se puede demostrar con las cifras

| Verificación | Resultado | Límite |
| --- | --- | --- |
| Se realizan tres pruebas en las mismas 100 parcelas. En cada prueba, 95 parcelas cumplen el criterio. | Entre 85 y 95 parcelas superan las tres pruebas. A lo sumo, 15 parcelas distintas fallan en alguna prueba. | Con la lista de parcelas que fallan en cada prueba se pueden distinguir los casos. |
| [Tratado de 1957, art. 148(2)](https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX%3A11957E%2FTXT#page=126) | Con pesos de 2, 4, 4, 4, 1, 2 y un umbral de 12, el miembro con un solo voto resulta decisivo en 0 de los 720 órdenes posibles de votación. Si además se exige el apoyo de cuatro miembros, resulta decisivo en 12 de los 720. | Esas reglas de votación corresponden a una época concreta. |
| [India, tabla 6](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=54) | Los 35 mínimos publicados coinciden con el cálculo. El valor más bajo corresponde a la regularidad en 6 filas, a la calidad en 19 y a la cantidad en 10. No hay empates. | Se incluye la fila del total nacional. [Las mediciones](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=52) no permiten identificar qué hogares cumplen las tres condiciones a la vez. |
| [Optimism, 303 propuestas](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) | Entre las propuestas sin vínculos con paquetes, 37 tienen un importe positivo y 210, un importe de cero. Entre las que sí tienen vínculos, son 46 y 10, respectivamente. El total es de 500 000,04 frente a un [presupuesto de 500 000](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). | No hay comprobantes. Se desconoce a qué se debe la diferencia de 0,04. |
| [Etiquetas de recompensa](https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) | 1 508 + 1 308 = 2 816 identificadores distintos. Suma [los 692 de la figura 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) para obtener 3 508. | [La tabla 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) indica 3 509. La diferencia por sí sola no permite saber a qué se debe ni qué identificador falta. |

<details>
<summary>Cómo reproducir los recuentos</summary>

Ejecuta los comandos con Bun desde la raíz del repositorio. El primero usa ejemplos locales. El segundo comprueba que las copias de los dos archivos de Optimism y de la tabla de incidencias correspondan a las versiones especificadas antes de leerlas como datos. No ejecuta el código descargado.

```sh
bun test ./research/conditions ./research/outcomes/ledger.test.ts
bun run research/conditions/recount.ts --fetch
```

Para comprobar la tabla sobre el agua, guarda el informe nacional del enlace como `report.pdf` y usa el lector de texto de Poppler. Consulta la página 54 del PDF, que corresponde a la página 38 impresa. El [lector](../../research/conditions/recount.ts) comprueba las cuatro columnas numéricas en su orden original. Si cambia la disposición de la tabla, consulta la fuente.

```sh
pdftotext -f 54 -l 54 -layout report.pdf - | bun run research/conditions/recount.ts --table6
```

</details>

❓ ¿En qué otros casos podría quedar pendiente parte de la promesa original aunque un paso se haya realizado correctamente?

## Revisa el comprobante antes de dar por hecho que queda un saldo por pagar

🟡 En ambos ejemplos se prometieron 10 y el libro contable asigna 5. Compara los datos con los de una segunda hoja.

| Comprobante confirmado | Importe prometido menos importe asignado | Importe del comprobante menos importe asignado |
| ---: | ---: | ---: |
| 5 | 5 | 0 |
| 10 | 5 | 5 |

El libro contable muestra la misma diferencia en ambos casos. En el segundo, otra transferencia de 5 elevaría el total recibido a 15. Averigua a qué derecho de cobro corresponden los 5 que quedan sin asignar. Un asiento parcial por sí solo no indica cuánto hay que enviar.

La [segunda hoja](../../research/conditions/receipts.csv) indica el movimiento, el estado de confirmación y los usos permitidos en cada uno de los ocho ejemplos. Las [verificaciones](../../research/conditions/receipts.test.ts) comparan las hojas y luego cambian un solo dato. En S6, si se cuentan las dos filas idénticas, ambos saldos quedan en cero, pero se mantiene la alerta de duplicación. Si se cuenta solo una, quedan 5 en cada lado. Ambas interpretaciones dejan una duda por resolver. Ninguna autoriza un pago.

En otra comparación de los casos anteriores A–V, G y O quedan sin resolver porque falta la confirmación o el comprobante. Si la cuota de L se considera aceptable, el mismo atajo genera 3 falsas alarmas entre 8 casos aceptables y pasa por alto 5 de los 12 casos que requieren revisión. Las dos tablas de este ejemplo son ficticias y las elaboró la misma persona. Si se elimina una fila de ambas, su ausencia puede pasar inadvertida. En una revisión real, el registro de lo recibido tendría que proceder de una fuente independiente que abarcara los mismos casos.

[Revisa una columna más.](compare.md) ¿Bastaría una sola incidencia omitida para explicar ambos totales? ¿Pueden dos listas distintas mostrar el mismo resultado? ¿Cumplió el mismo hogar todas las condiciones?
