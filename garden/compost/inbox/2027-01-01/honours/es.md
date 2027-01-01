# 🌳 Una tarjeta por persona y un sello de tiempo por anillo

[🌐 15](README.md#languages) · [English](README.md) · [繁體中文](zh-Hant.md) · [🌱](../../../README.md)

🟡 Borrador para debatir. No se han emitido tarjetas ni se han registrado operaciones o pagos. Como en un álbum de graduación, cada persona puede volver a su página.

![100 reconocimientos, un libro firmado y un sello de tiempo](stamp.png)

👣 Quien tiene el cetro fija el ciclo. Las pruebas quedan en GitHub. Al cierre, el algoritmo compara resultados, los jardineros buscan omisiones y quien tiene el cetro explica su decisión y firma el registro.

🕰️ Primero se envía solo la huella digital del libro firmado. Con los servidores compartidos gratuitos de [OpenTimestamps](https://opentimestamps.org/), el jardín paga 0 comisiones de red. Tras la confirmación en Bitcoin, se verifica y se guarda la prueba .ots completa junto con el original firmado.

🌳 Registrar cada entrada por separado costaría 100 transacciones. Para que un contrato verifique una entrada, primero se ensayaría en una red de prueba. Registrar la raíz de un árbol de [Merkle](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md) requiere 1 transacción por anillo. Cada persona guarda su entrada y su ruta de prueba. La verificación puede tener un coste aparte.

🪪 Una misma tarjeta vinculada a la cuenta (SBT) permite consultar varios anillos. Impedir transferencias no garantiza una sola tarjeta por persona. Usamos alias ficticios y dejamos los datos personales y las claves fuera de Git y de la cadena pública.

🍎 El reconocimiento no activa pagos. Solo se habla de reparto al final del ciclo, una vez comprobados el impacto social, la productividad suficiente y los beneficios reales.

**[A1 · A2 · A3](../contribution-ledger/pr-ledger.md#actions) · A1 detectó la fuga, A2 reparó la válvula y A3 comprobó el resultado. Si falta A1 en el libro, ¿puede ser válido el sello?**

<details>
<summary>🔍 Ver la respuesta</summary>

Sí. El sello acredita que esa versión ya existía. No acredita que el registro esté completo ni que la decisión sea justa. Si se confirma la omisión, proponemos añadir A1 en el siguiente anillo con un enlace al aviso inicial y conservar el original. Repetir el mismo informe 100 veces sigue dando un solo resultado.

Si A1 figuraba en el original y alguien lo borró después de sellarlo, el archivo modificado ya no coincide con el sello original.

</details>

[💬 Reconocimientos · Un sello de tiempo por anillo](https://github.com/Abyss-Voyager/Garden-of-Eden-World/issues) · [📖 English](README.md#proof) · [📖 繁體中文](zh-Hant.md#proof)
