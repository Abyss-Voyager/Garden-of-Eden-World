# Dos comprobaciones que puedes hacer en papel

[📚 Guía de lectura](guide.md) · [English](../../research/outcomes/desk.md) · [🌐 15](../README.md)

↪ [¿Puede cambiar la respuesta si falta una sola página?](missing.md) · [Otro huerto, una frase breve](other.md)

🟡 Casos ficticios · [繁體中文](../../research/outcomes/核對兩張紙.md) · [Deja una nota](note.md)

## 1. Tapa la lista B

Por traer agua, una persona se ganó 4 de los [12 frutos](harvest.md). En la lista A no figura ninguna tarjeta a su nombre. Nadie ha consultado la lista B. **¿Ya se pueden destinar esos 4 frutos al fondo común?**

<details>
<summary>Destapa la lista B</summary>

| Lo que muestra B para ese mismo día | Qué nos dicen los registros |
| --- | --- |
| Una tarjeta válida que corresponde a esa persona | Esa tarjeta no figuraba en A. |
| No se encontró ningún registro | La persona no figura en ninguna de las dos listas. ¿Podría haber una tercera? |
| No hubo respuesta | Seguimos contando solo con A. |

Si A y B fueran las únicas fuentes y ambas estuvieran completas y al día, dos búsquedas sin resultados confirmarían que la persona no tenía tarjeta ese día. Sin esa garantía, deja pendiente el destino de los 4 frutos en este ejercicio. Si se confirma que la persona no tenía tarjeta, el borrador asigna los 4 frutos al fondo común. Los registros no indican si quería mantener el anonimato.

❓ ¿Quién podría confirmar qué abarcan las listas y a qué fecha corresponden sin divulgar datos personales?

</details>

## 2. Intercambia dos nombres

En el [libro de ejemplo](ledger.md) se prometió pagar 30 a una persona y 100 a otra. Los pagos registrados son de 30 y 70. Imagina que intercambias solo los nombres de los destinatarios en los dos registros de pago. Deja los números de tarjeta donde están. **¿Quién tiene aún dinero por cobrar?**

<details>
<summary>Compara las dos maneras de leer los registros</summary>

| Criterio | Quien detectó el problema | Quien mejoró el mapa |
| --- | --- | --- |
| Número de tarjeta y parte prometida | Recibió justo lo prometido | Le faltan 30 |
| Nombres intercambiados | Recibió 40 de más | Le faltan 70 |

En ambas lecturas, el total de los pagos registrados queda 30 por debajo del total prometido. Los nombres y los números de tarjeta no coinciden. Pide una confirmación independiente antes de decidir en qué registro confiar.

En el [libro de trabajo 0.2](../../governance/developer-rewards/伊甸園項目帳本.xlsx), compara `F29` y `F31` con `X29` y `X31`. Las fórmulas comprueban que se hayan rellenado los campos de nombre y que los números de tarjeta correspondan a las partes prometidas. Si intercambias solo los números de tarjeta, la comprobación falla. Leímos las fórmulas y simulamos los intercambios en la memoria del equipo. No abrimos Excel ni movimos dinero.

</details>

[Casos con tarjetas](../../research/outcomes/harvest.test.ts) · [Comprobaciones del libro de trabajo](../../research/outcomes/workbook.test.ts) · [Cómo comparar comprobantes](receipts.md)

La [guía introductoria del W3C](https://www.w3.org/TR/owl2-primer/) explica por qué una afirmación puede ser cierta aunque no figure en los registros. Su [modelo de credenciales](https://www.w3.org/TR/vc-data-model-2.0/) distingue entre verificar una credencial y comprobar lo que afirma. La [especificación de la lista de estados](https://www.w3.org/TR/vc-bitstring-status-list/) trata por separado los casos en que falla la consulta. Ninguno de estos documentos establece los requisitos para participar en el Jardín.

## Vuelve a encontrar tu trabajo

🔖 Guarda el enlace al [libro original](../../governance/developer-rewards/ledger/逐筆帳.csv) del 2026-12-31, según la fecha en Taipéi. Busca `A16`. La [prueba posterior](../../research/outcomes/workbook.test.ts#L35-L45) lee el mismo archivo y compara los 19 registros. Aquí se ejecutó. Si falta la herramienta `unzip`, se omite esta prueba.

Ahora intercambia los nombres tanto en los compromisos como en los pagos. Las dos columnas vuelven a coincidir, pero el saldo pendiente de 30 figura a nombre de otra persona. El libro por sí solo no permite saber quién recibió el dinero ni quién hizo el cambio.

Mientras tengas acceso, el [enlace a esa versión](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files) te permite volver y ver cómo se aprovechó aquí tu trabajo. El enlace no acredita tu identidad ni garantiza el acceso dentro de diez años.
