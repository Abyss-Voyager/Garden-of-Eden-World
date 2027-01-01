# 🪄 La generosidad de quien lidera un proyecto empieza por mostrar las cuentas

[📚 Guía de lectura](guide.md) · [English](../../governance/developer-rewards/ledger/README.md) · [🌐 15](../README.md)

↪ [¿Qué prometimos?](promise.md)

[🟡 ¿Cuándo puede un comprobante respaldar dos asientos?](receipts.md)

[繁體中文](../../governance/developer-rewards/ledger/帳本.md) · [Consultar los asientos](../../governance/developer-rewards/ledger/entries.csv) · [Probar el libro de cálculo en chino tradicional](../../governance/developer-rewards/伊甸園項目帳本.xlsx) · [Borrador sobre recompensas para desarrolladores](work.md)

Quien dirige el proyecto controla la billetera y decide mostrar adónde fue el dinero. En la misma página figuran tanto la cantidad que tomó como la que todavía espera cobrar una persona que colaboró en el proyecto.

**🟡 Ejemplo resuelto · Mapa para recién llegados · noviembre de 2026** · Unidades ficticias. Saldo inicial de cero.

| Total recibido | Total gastado | Saldo de la billetera | Pendiente de pago a quienes contribuyeron |
| ---: | ---: | ---: | ---: |
| **1 000** | **400** | **600** | **30** |

## ¿Adónde fueron a parar los 1 000?

Un patrocinador envió 600 (L01) y el trabajo de mantenimiento generó ingresos de 400 (L08). Se prometieron otros 300 (L02) que aún no se han recibido.

| Destino | Importe | Asiento |
| --- | ---: | --- |
| 🍎 Dos personas que identificaron y resolvieron un problema | 30 + 70 | L11, L12 |
| 🪄 Líder del proyecto | 40 | L16 |
| 🌳 Fondo común | 120 | L14 |
| 🛠️ Pruebas para la próxima versión | 50 | L13 |
| Servicio de pruebas y comisión de pago | 80 + 10 | L07, L09 |
| Aún en la billetera | **600** | Todavía se desconoce la ganancia |

## ¿Cómo pueden cuadrar las cuentas de la billetera si todavía se le deben 30 a alguien?

Abre los [asientos](../../governance/developer-rewards/ledger/entries.csv) y escribe `A16` en el [cuadro de búsqueda situado encima de la tabla](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files#searching-data). Solo quedarán dos filas. Una registra el acuerdo y la otra, el pago.

| Contribución | Parte acordada | Pago registrado | Pendiente de pago |
| --- | ---: | ---: | ---: |
| Encontró el problema | 30 (A15) | 30 (L11) | 0 |
| Mejoró el mapa | 100 (A16) | 70 (L12) | **30** |

El libro contable no aclara el motivo de la diferencia. Los 120 enviados al fondo común no pueden cubrir los 30 pendientes. Si quien dirige el proyecto comparte dinero que habría podido conservar, registra esa donación por separado. En el ejemplo no se registró ninguna donación de ese tipo este mes.

**¿Quién se benefició del fondo común?** Según L15, un equipo de pruebas utilizó un juego de materiales compartidos. Las pruebas disponibles no demuestran que los 120 de L14 se usaran para pagar esos materiales.

## 🟡 En qué podría ayudar una cadena de bloques

Imagina que examinas desde tres perspectivas el mismo pago de 70 registrado en L12.

| ¿Quién revisa? | ¿Qué puede verificar? |
| --- | --- |
| 📖 Un lector | A16 registra el acuerdo de pagar 100 por mejorar el mapa. L12 registra un pago de 70 a cuenta de ese importe. |
| 🔗 Un observador de la red | Para verificar un pago en la cadena de bloques, usa la red y el ID de la transacción para consultar el [estado de la transferencia](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/), el activo, el importe y la dirección de destino. Si la transacción incluye varias transferencias, identifica la que corresponde a ese pago. |
| 🙋 La persona destinataria | Puede confirmar por su cuenta que los 70 corresponden a este acuerdo o señalar una discrepancia. Deja la confirmación pendiente hasta que responda. |

Cuenta el pago una sola vez entre los tres registros. Un pago realizado fuera de la cadena se puede verificar con un comprobante. Una transferencia por sí sola no demuestra que el reparto sea justo ni revela todos los ingresos no declarados.

🟡 Para una futura versión pública, empieza por los totales y las referencias cuya divulgación esté autorizada. Mantén fuera del repositorio los datos personales, los comprobantes originales y las correspondencias entre alias e identidades. Añade las correcciones con referencias a los asientos originales.

❓ ¿Qué detalles puede ver todo el mundo? ¿Cuáles deberían revisar solo las partes?

Esta página y la tabla resumen 19 asientos ficticios del libro de cálculo 0.2. Editar una copia descargada no actualiza esta página. No hay ninguna billetera conectada, no se grabaron datos en la cadena de bloques ni se realizaron pagos.
