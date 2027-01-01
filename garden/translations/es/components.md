# ¿Cómo podrían colaborar cinco proyectos de código abierto para gestionar una recompensa?

[📚 Guía de lectura](guide.md) · [English](../../governance/bounties/integrations.md) · [🌐 15](../README.md)

[繁體中文](../../社區規則/懸賞整合討論.md) · [Recompensas y tokens de gobernanza](bounty.md) · [Gobernanza de los seis árboles](matrix.md) · [Ejemplo de libro contable](ledger.md)

[Contrato central](contract.md) · Una sola entidad autorizada para pagar cada recompensa.

**🟡 Propuesta de integración 0.1** · Los enlaces llevan a archivos públicos de código fuente que ya se revisaron. No hay ningún servicio conectado, no se ha habilitado ninguna billetera ni se ha pagado recompensa alguna.

> Quien plantea el problema aporta 80 tokens. Otra persona añade 20. Como máximo se pueden repartir 100 tokens, aunque todos los sistemas registren el depósito.

## Asignar una sola función a cada componente

| Componente | ¿Qué podría aportar? | ¿Qué debe seguir gestionando el Jardín? |
| --- | --- | --- |
| 🎯 [Drips Wave · Tareas](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/src/lib/utils/wave/types/issue.ts#L51-L81) | Repositorio, número de incidencia, enlace a la solicitud de incorporación de cambios y estado de la tarea | Vincular las incidencias relacionadas con un mismo resultado. Cerrar una incidencia o ganar puntos en la plataforma no basta para que el Jardín reconozca una contribución. |
| 💧 [Drips · Financiación y reparto](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L464-L560) | Origen, activo, importe recibido y comprobante de la aportación | Seguir la transferencia hasta comprobar que los recursos llegaron al fondo de la recompensa. Registrar por separado las promesas y los fondos aún en tránsito. |
| 📜 [EAS · Declaraciones firmadas](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/IEAS.sol#L7-L18) | Una declaración firmada sobre una versión en particular, con referencias a declaraciones anteriores | Conservar las pruebas, las condiciones y los contraejemplos. Una firma identifica al firmante. Aún hay que verificar el resultado. |
| ⚖️ [UMA · Impugnaciones](https://github.com/UMAprotocol/protocol/blob/7e3bf5f39f09148e99a41280e78a6b14938c1a29/packages/core/contracts/optimistic-oracle-v3/interfaces/OptimisticOracleV3Interface.sol#L41-L128) | Una afirmación precisa, un plazo para impugnarla y una resolución | Decidir qué afirmaciones conviene someter a una resolución externa. La falta de objeciones durante el plazo de impugnación no demuestra la validez científica. Mantener un canal comunitario para aportar pruebas en contra. |
| 🍎 [Allo · Fondo de financiación](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IAllo.sol#L221-L252) | Depósitos, registro de destinatarios, asignaciones y pagos | Diseñar el depósito en garantía, los reembolsos, las retenciones y los controles de pagos duplicados a partir de la [interfaz de estrategia](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IStrategy.sol#L148-L161). En este ejemplo, solo este fondo paga a quienes resuelven el problema. |

Los [programas oficiales de Wave](https://docs.drips.network/wave/maintainers/participating-in-a-wave/) exigen presentar una solicitud para un repositorio público y tienen sus propios puntos y recompensas. La [guía de desarrollo](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/docs/WAVE_SERVICE_SETUP.md#L106-L125) también describe un servicio que requiere permisos de acceso. Inicia las pruebas privadas con incidencias ficticias. Más adelante, un lector autorizado de GitHub podría proporcionar registros. Para conectar los componentes hay que definir las correspondencias entre sus datos, gestionar los permisos y conciliar los registros.

**Comprueba primero el activo.** [Drips excluye los tokens](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L457-L464) que restringen la tenencia o las transferencias, aplican un gravamen a las transferencias o reajustan los saldos. 🟡 Usa la tarjeta de identidad intransferible solo para verificar si se cumplen los requisitos. Si el token de gobernanza también restringe las transferencias, limita esa vía de financiación a la simulación y deja a Drips fuera de la transferencia.

## 🟡 Un caso de pago incompleto, paso a paso

1. **Publicar.** La recompensa `B-01` se rige por las condiciones `v1`. Los dos casos de prueba suman 130 cada uno. La herramienta debe distinguir los pagos correctos del caso en que una persona recibió 30 de más y a otra le faltan 30. Los 130 forman parte de los datos de prueba. La recompensa es de 100 tokens.
2. **Financiar.** El fondo recibe 80 tokens del solicitante. Drips informa de una aportación de 20. Espera a que esa aportación llegue al fondo en el mismo activo. Vincula ambos comprobantes y cuenta los 20 una sola vez. Supongamos que no hay comisiones.
3. **Presentar.** Tres incidencias se refieren a la misma corrección. Una prueba reproducible respalda un solo resultado, `O-01`. Registra en EAS la versión de la prueba, el resultado y el firmante. Para que haya otro resultado no basta con modificar el título, cambiar de cuenta o añadir una firma.
4. **Revisar.** Un revisor señala una falsa alarma en pagos correctos. Conserva la objeción, retén la parte afectada y repite la prueba original. Si hace falta, remite a UMA solo las disputas que puedan resolverse con criterios claros. Deja pendientes los conflictos sin resolver.
5. **Liquidar.** Supongamos que la única persona autorizada para cobrar tiene una tarjeta de identidad intransferible válida y le corresponden 100 tokens. Un pago confirmado de 70 deja 30 pendientes. Si vuelve a llegar el mismo comprobante de 70, siguen pendientes 30. Si hay dudas sobre un pago, concilia los registros antes de decidir si lo vuelves a intentar.

🟡 Coteja las incidencias y los resultados por ID de recompensa y versión de las condiciones. Vincula el derecho de cobro de cada persona a un resultado y al ID de la parte que le corresponde. Adjunta comprobantes separados para los depósitos, los pagos, las devoluciones y los canjes. Si una transacción incluye varias transferencias, identifica tanto la red como la transferencia concreta.

## 🟡 Dónde puede ayudar la criptografía

| Etapa | ¿Qué podría salir mal? | Salvaguardia propuesta |
| --- | --- | --- |
| Identidad | Un impostor reclama la recompensa | Vincula una cuenta de GitHub autenticada con un [inicio de sesión mediante billetera](https://eips.ethereum.org/EIPS/eip-4361). Comprueba el desafío de un solo uso, el dominio y el período de validez. Admite [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271) para billeteras inteligentes. Controlar una billetera no basta para demostrar que solo haya una tarjeta por persona. |
| Oferta | Las condiciones cambian después de que empieza el trabajo | Fija el ID de la recompensa, las pruebas, el plazo, el activo y el importe comprometido. [Estandariza el formato de los datos](https://www.rfc-editor.org/rfc/rfc8785), calcula una huella digital y pide la firma de quien aporta los fondos. Conserva el acuerdo original cuando publiques una nueva versión. |
| Envío | Avisos falsificados o datos de prueba sustituidos | Verifica las [firmas de los webhooks de GitHub](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) y procesa cada entrega una sola vez. Conserva las huellas digitales de la versión del código, los datos de entrada, el procedimiento de prueba y los resultados para que otra persona pueda repetir la prueba. |
| Revisión y disputas | Revisiones falsificadas o contraejemplos ausentes | Pide a cada revisor que firme sus propias conclusiones. Vincula las nuevas pruebas, las revocaciones y los contraejemplos al registro original. Además de las firmas, comprueba las facultades del firmante, la vigencia y las disputas pendientes. |
| Solicitudes de cobro | Una autorización reutilizada o un beneficiario sustituido | Usa [firmas de datos tipados EIP-712](https://eips.ethereum.org/EIPS/eip-712) para especificar la red, el contrato, la recompensa, el resultado, el ID de la parte que corresponde cobrar, el destinatario, el activo, el importe y el vencimiento. Comprueba por separado el ID de autorización de un solo uso y los pagos acumulados. Registra el uso de la autorización y efectúa el pago en una sola operación indivisible. |
| Canje | Usar el mismo token para obtener U y capacidad de cómputo | Vincula cada canje con su reserva, el comprobante de entrega y el registro de quema. Liquídalo una sola vez después de verificar la entrega. Para comprobar que el servicio de cómputo se prestó realmente, siguen haciendo falta datos de uso verificables. |

**Dos tipos de duplicación requieren controles distintos.** Un identificador y un libro contable permiten detectar si se presenta dos veces el mismo comprobante. Para detectar una solución presentada con otro nombre hay que comparar los problemas, las correcciones y los efectos. Dos huellas digitales distintas pueden corresponder a la misma contribución.

Mantén los datos personales, las correspondencias entre alias e identidades, las claves y los comprobantes originales fuera del repositorio y de las cadenas de bloques públicas. Considera publicar únicamente los datos cuya divulgación esté autorizada y que no identifiquen a nadie.

## ❓ Antes de conectar nada

- ¿Quién puede reconocer resultados equivalentes y autorizar pagos? ¿Cómo debemos manejar los conflictos de interés y las billeteras perdidas?
- ¿Qué disputas conviene remitir a UMA? ¿Quién cubre las garantías y las comisiones? ¿Cómo puede presentar un contraejemplo alguien que acaba de llegar y no tiene tokens?
- ¿Qué redes, activos y permisos son compatibles entre los componentes? ¿Cómo verificamos las versiones, las comisiones, las licencias del código fuente, los reembolsos y las fallas parciales?

## 🟡 Cuatro casos ficticios para probar antes de conectar los servicios

| Caso | Resultado esperado |
| --- | --- |
| Alguien cambia `v1` por `v2` una vez iniciado el trabajo | La firma original cubre las condiciones iniciales. El cambio no puede sustituir el acuerdo sin que se advierta. |
| El mismo comprobante de 70 llega dos veces | Contar los 70 una sola vez. El saldo pendiente es de 30. |
| Un contraejemplo queda sin resolver al vencer el plazo | Retener el importe en disputa. Impedir que se pague y se reembolse a la vez. |
| De los 100 tokens, quien resolvió el problema canjea 30 por 15 U, pero nunca recibe el servicio de cómputo reservado a cambio de 20 | Quemar solo 30 tokens. Quien resolvió el problema conserva 70. |
