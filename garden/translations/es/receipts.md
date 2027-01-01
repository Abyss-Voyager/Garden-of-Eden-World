# ¿Puede un solo comprobante dar por cumplidas dos promesas de pago?

[📚 Guía de lectura](guide.md) · [English](../../governance/bounties/receipt-check.md) · [🌐 15](../README.md)

↪ [Dos comprobaciones que puedes hacer en papel](desk.md)

**🟡 Ejercicio de conciliación** · [繁體中文](../../社區規則/一張收據兩本帳.md) · [Recompensa](balance.md) · [Libro contable del proyecto](ledger.md)

> A quien elaboró el mapa le deben 30 por un proyecto y otros 30 por una recompensa. En ambos libros contables, el pago aparece marcado como realizado. La persona solo tiene un comprobante de 30. **¿Dónde están los otros 30?**

Lee estas tres tablas breves. Los ejemplos usan una nueva unidad ficticia. El libro contable del proyecto y la recompensa de los enlaces anteriores son ejercicios independientes. Aquí no figuran pagos ni identidades reales.

| Dónde mirar | Pregunta |
| --- | --- |
| [Promesas](../../governance/bounties/examples/obligations.csv) | ¿A qué libro contable y a qué parte del reparto corresponde la promesa? ¿Qué fondo, red, activo, destinatario e importe se acordaron? |
| [Transferencias](../../governance/bounties/examples/transfers.csv) | ¿Qué transferencia llegó realmente a destino? En este ejemplo, cada movimiento se identifica por la red, la transacción y la posición que ocupa dentro de ella. |
| [Asignaciones propuestas](../../governance/bounties/examples/matches.csv) | ¿Qué importe de cada movimiento contabiliza cada libro? Revisa en conjunto todas las filas que lleven la misma letra. |

## 🟡 Empieza por B y luego prueba con C

| Caso | Qué indican los dos asientos | Qué acreditan los comprobantes |
| --- | --- | --- |
| A | El proyecto y la recompensa cubren 30 cada uno | Dos movimientos, cada uno procedente del fondo correcto. En total, 60. |
| B | Los dos libros se atribuyen los mismos 30 | Ambos remiten a los únicos 30 que salieron de la recompensa bloqueada. Ninguno acredita un pago del proyecto. |
| C | Se asignan 10 a una tarea del proyecto y 20 a otra, con cargo al mismo pago de 30 | La suma cuadra. Las dos partes tienen el mismo fondo autorizado y el mismo destinatario. El ejemplo da por supuesto que se autorizó el reparto. |
| D | Ambos asientos indican 30, pero se intercambiaron los destinatarios | Siguen cuadrando tanto el total general como el de cada persona. Las dos referencias de pago remiten a destinatarios equivocados. |
| Q | Los mismos 5 se imputan dos veces a una parte de 10 | La suma cuadra. Aun así, hay que revisar la asignación duplicada. |

Cuenta cada movimiento una sola vez en el conjunto de los libros. Compara el total asignado con el importe del comprobante y luego contrasta lo asignado a cada parte con lo acordado. En este ejercicio, reúne en un solo asiento todo lo que corresponda a la misma combinación de movimiento y parte del reparto. Deja constancia de los pagos parciales. Distingue el activo, la red, el fondo de origen, el destinatario previsto y quien recibió realmente el dinero. Que los importes coincidan no demuestra que se haya autorizado el pago.

<details>
<summary>Prueba con las otras letras</summary>

- E y F muestran cómo distinguir dos transferencias dentro de una misma transacción y cómo distinguir dos redes que usan la misma etiqueta de transacción.
- G sigue sin resolverse. H usa otro activo. I usa dos comprobantes distintos para una misma parte del reparto.
- En J se asigna a una parte más de lo acordado. En K se asigna más de lo que acredita un comprobante. En L queda pendiente una fracción del importe debido.
- M repite una asignación completa. N usa otra red. En O falta un comprobante. P usa el fondo equivocado.

- R intercambia dos recompensas que usan el mismo activo. Las cuentas de cada comprobante siguen cuadrando, pero el dinero salió del fondo equivocado. S mantiene separados los dos fondos.
- T asigna a una parte de 10 una fracción de un pago de 30. El importe de esa parte cuadra. Al consultar la lista independiente de comprobantes, se ve que quedan 20 sin explicar.
- U asigna dos veces el dinero de una recompensa y deja sin usar un segundo comprobante. En V, los dos informes parecen correctos por separado. Al juntarlos, se ve que ambos se atribuyen los mismos 30.

**Comprueba las cuentas en ambos sentidos.** Empieza por las promesas de pago. Luego repite la comprobación a partir de una lista de transferencias obtenida de forma independiente que cubra las mismas operaciones. Los resultados pueden diferir. Si queda un saldo sin asignar, hay que explicar por qué. Ese saldo no autoriza una nueva recompensa.

Aunque todo cuadre, la comprobación solo abarca las filas presentadas. Si alguien omite un libro o registra la misma transferencia con otro identificador, contrasta los datos con registros independientes antes de dar por bueno el resultado. Si no hay un identificador fiable, deja la conciliación pendiente.

</details>

## 🟡 Ahora intercambia los nombres en el ejemplo anterior

Conserva los [asientos originales](../../governance/developer-rewards/ledger/entries.csv) sin cambios. Imagina que intercambias únicamente los destinatarios de `L11` y `L12`.

| Destinatario | Importe acordado | Pago original | Después del cambio |
| --- | ---: | ---: | --- |
| Quien detectó el problema | 30 | 30 | Recibió 70, es decir, 40 de más |
| Quien mejoró el mapa | 100 | 70 | Recibió 30 y aún se le deben 70 |

La diferencia neta sigue siendo de 30. Ahora a una persona le faltan 70 y la otra recibió 40 de más. Lo que se pagó de más a una persona no salda la deuda con la otra. Estos dos asientos registran pagos por un total de 100. La [prueba independiente de una herramienta](bounty.md) compara dos repartos que suman 130 cada uno.

Las [comprobaciones sin conexión](../../research/outcomes/ledger.test.ts) leen las filas ficticias y simulan el intercambio en memoria. No pueden demostrar que una transferencia haya ocurrido en la realidad. No intervienen billeteras, claves, redes ni servicios de pago.

```sh
bun test ./research/outcomes/ledger.test.ts
```

❓ ¿Qué registros independientes permitirían detectar si se omitió un libro contable sin revelar identidades privadas en el libro compartido?
