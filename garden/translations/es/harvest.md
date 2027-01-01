# Doce frutos y un nombre que podríamos perder

[📚 Guía de lectura](guide.md) · [English](../../research/outcomes/harvest.md) · [🌐 15](../README.md)

↪ [Dos comprobaciones que puedes hacer en papel](desk.md)

**🟡 Ejercicio sobre el papel** · [繁體中文](../../research/outcomes/十二顆果實.md) · [Lee el prefacio](preface.md) · [Matemáticas](mathematics.md) · [Economía](economy.md)

🟡 [¿Y si solo conociéramos la cosecha del equipo completo?](evidence.md) Deja abiertas las posibilidades que aún no se han probado.

> Dentro de diez años aún podremos señalar la reparación. ¿Podremos encontrar a quien la hizo?

## Empieza con el agua

En este primer ejemplo, las tres personas tienen tarjeta. Una de ellas planta, otra lleva agua por tubería y la tercera la lleva a mano. Siempre hace falta plantar. La pregunta es cuánto podría producir cada combinación de tareas. Usa los mismos 12 frutos en cada alternativa.

| Agua disponible después de plantar | Plantación | Tubería | Acarreo de agua |
| --- | ---: | ---: | ---: |
| Solo funciona la tubería | 6 | 6 | 0 |
| Cualquiera de los dos métodos puede abastecer todo el huerto | 8 | 2 | 2 |
| Hacen falta ambos métodos para obtener siquiera un fruto | 4 | 4 | 4 |
| Basta con la tubería. Si solo se lleva agua a mano, se pueden obtener 6 frutos. | 7 | 4 | 1 |

Probamos los seis órdenes posibles de las tareas y calculamos el promedio de lo que aportaba cada una. En la última fila, llevar agua a mano solo aporta 6 en un caso. Primero se planta, luego se lleva agua a mano y al final se conecta la tubería. El aporte medio del acarreo es 1. Este [ejercicio sobre el valor de Shapley](mathematics.md) da por supuesto que las alternativas funcionan en la práctica. Ni una cuenta adicional ni un mayor gasto en cómputo demuestran que haya otra alternativa viable.

❓ En la segunda fila, quien aporta el método de reserva recibe 2. Quienes plantan y llevan agua por tubería podrían producir juntos los 12 frutos. ¿Podrían también llevarse toda la cosecha a otro lugar? Una cosa es producir los frutos y otra tener derecho a reclamarlos.

## Ahora usa dos parcelas distintas

En una parcela, con plantar y recibir agua de lluvia se obtienen 4 frutos. Allí solo se reconoce el aporte de quien planta. En la otra, quienes plantan y llevan agua por tubería producen juntos 8 y se los reparten por igual. Toda el agua que se lleva a mano se pierde por el camino. Como son dos parcelas distintas, se pueden sumar sus cosechas. En total corresponden 8 a quien planta, 4 a quien aporta la tubería y 0 a quien lleva el agua a mano.

| ¿Qué hechos se pueden verificar? | Partes individuales | Fondo común | Se desconoce si tiene tarjeta | Autoría por determinar |
| --- | ---: | ---: | ---: | ---: |
| Se sabe a quién atribuir la cosecha de cada parcela y las dos personas cumplen los requisitos | 12 | 0 | 0 | 0 |
| Se ha confirmado que quien aportó la tubería no tiene tarjeta | 8 | 4 | 0 | 0 |
| Se sabe quién aportó la tubería, pero no si tiene tarjeta | 8 | 0 | 4 | 0 |
| Solo se sabe a quién atribuir la cosecha de la parcela regada por la lluvia | 4 | 0 | 0 | 8 |

En todas las filas, quien plantó en la parcela regada por la lluvia tiene una tarjeta verificada. Cada fila suma 12. **Estos son los destinos propuestos.** Si las personas ya recibieron 8 y los 4 destinados al fondo común siguen en camino, al fondo le corresponden 4, se ha confirmado la recepción de 0 y hay 4 pendientes de confirmación. Cuenta cada fruto una sola vez. Compara [tres entregas](../../research/outcomes/fruit-receipts.csv). Si los otros 4 van a quien plantó, el total sigue siendo 12. Quien plantó recibe 4 de más y al fondo común le faltan 4. [Sigue el rastro del comprobante](receipts.md).

## Diez años después

| ¿Qué se conserva? | ¿Qué se puede demostrar todavía? |
| --- | --- |
| Una prueba fechada y una referencia a una revisión concreta | Qué se logró con la reparación en esas condiciones. Comprueba por separado si se siguió usando después. |
| Solo el nombre de la tarea y una declaración de que quien la realizó no tenía tarjeta | Tal vez podamos localizar el trabajo. Con eso solo no podemos identificar a quien lo hizo ni afirmar que eligió el anonimato. |
| Más adelante, alguien se atribuye la autoría | Deja constancia de esa afirmación. Comprueba qué pruebas independientes existen y qué desea hacer público la persona que contribuyó. |

Cuando se confirma que alguien no tiene tarjeta, el Jardín considera su parte una contribución al fondo común. Esto solo indica adónde va esa parte. Para afirmar que quiso renunciar al reconocimiento hacen falta pruebas independientes. Si falta una cuenta o se pierde una billetera, quedan dudas por resolver. Reclamar la autoría más tarde no retira automáticamente del fondo común la parte que ya se le asignó.

🟡 Prueba a conservar una referencia pública al trabajo y a la prueba realizada, sin datos personales de contacto ni comprobantes privados. Si no se puede determinar la autoría, indícalo. Si publicar el enlace permitiría identificar a alguien que desea mantener su privacidad, omítelo de la versión pública. Conservar una referencia no garantiza que las pruebas sigan disponibles.

❓ ¿Qué permitiría a alguien volver por voluntad propia dentro de diez años, demostrar su aporte y permanecer fuera de una clasificación pública? ¿Debería alguien conservar las pruebas necesarias? ¿Quién?

[Repite los cálculos](../../research/outcomes/harvest.test.ts) · [¿Qué cuenta como resultado?](outcomes.md)

```sh
bun test ./research/outcomes/harvest.test.ts
```
