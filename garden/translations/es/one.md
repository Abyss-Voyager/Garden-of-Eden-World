# Una herramienta. ¿Cuántos problemas resolvió?

[🌱 Compost · Pendiente de revisión por el dueño del jardín](../../compost/README.md) · [🔴 C · Falta un caso de contraste](../../compost/inbox/2026-12-31/review.md#c)

[📚 Guía de lectura](guide.md) · [English](../../research/outcomes/one.md) · [🌐 15](../README.md)

↪ [¿Puede cambiar la respuesta si falta una sola página?](missing.md)

🟡 [Prueba el reto con recompensa](bounty.md) · [Seis árboles](matrix.md) · [Revisa el borrador](contract.md)

**Tres informes describen la misma corrección. Alguien la envía una y otra vez. ¿Cuántos resultados puedes demostrar?**

<details>
<summary>Comprueba tus respuestas</summary>

Los informes por sí solos no bastan. Si se comprueba que la corrección resolvió un problema, cuenta **1** resultado. Reenviar la misma prueba añade **0** resultados.

</details>

✏️ Guarda una línea para mañana. Esperaba ＿＿. Vi ＿＿. La pista que me hizo cambiar de opinión fue ＿＿.

[Guarda una nota](note.md) · [¿Puedes gastar las 70 fichas?](reserved.md) · [🧭 Volver a la guía](guide.md)

## Dos preguntas acordadas de antemano

💰 **¿Quién recibió un monto equivocado?** [Los montos prometidos](../../governance/developer-rewards/ledger/entries.csv) son 30 y 100. Si el pago es correcto, déjalo como está. Si las dos personas reciben 60 y 70, señala tanto los 30 que una recibió de más como los 30 que la otra recibió de menos. Tanto lo prometido como lo pagado suman 130.

🧾 **¿Se registró dos veces el mismo recibo para la misma parte del reparto?** Sigue los [ejemplos en papel](receipts.md). Marca M y Q para revisarlos. Acepta C porque se autorizó dividir el monto. Acepta E y F porque en cada ejemplo hay transferencias distintas que comparten un código de transacción.

## Descubre qué se perdió

| Ensayo | 💰 | 🧾 | Resultados demostrados |
| --- | --- | --- | ---: |
| T | ❌ | ❌ | 0 |
| P | ✅ | ❌ | 1 |
| S | ✅ | ❌ | 1 |
| R | ❌ | ✅ | 1 |
| B | ✅ | ✅ | 2 |

T solo revisa el total. P también revisa cuánto recibió cada persona. S lanza una alerta cada vez que se repite un código de transacción, así que da falsas alarmas en C, E y F. R detecta si se asignó dos veces un recibo a la misma parte, pero al revisar los montos solo comprueba el total. B pasa los dos grupos de pruebas.

**Cambias P por R. ¿Conservas el primer resultado?**

<details>
<summary>Dale la vuelta para ver la respuesta</summary>

P y R demuestran un resultado cada uno. R incorpora la revisión de recibos y pierde la revisión de los montos por persona. Juntar los informes de los dos ensayos no demuestra que una sola versión haga ambas cosas. Al pasar de P a B, lo único nuevo es la revisión de recibos.

</details>

## Repite la misma corrección

Anota que un informe se repitió 100 veces. P sigue demostrando un solo resultado y T sigue en cero. Solo cambiamos una cifra en una prueba. No enviamos nada.

Oculta el resultado de uno de los ejemplos obligatorios de B. La pregunta correspondiente queda sin resolver. Si presentas observaciones contradictorias de ese ejemplo en el mismo ensayo, la respuesta sigue en disputa aunque el número de repeticiones sea muy alto. Deja visible el otro resultado.

[Haz las comprobaciones](../../research/outcomes/ledger.test.ts) · [Consulta el método de conteo](../../research/outcomes/one-result.ts)

Estos ejemplos suponen que alguien ya revisó cada informe y lo vinculó con su pregunta, su versión y su prueba. Solo abarcan estas siete comprobaciones. ❓ ¿Quién decide si una pregunta nueva es realmente distinta? Varias personas pueden contribuir a un mismo resultado. Estos conteos no determinan cuánto mérito le corresponde a cada una ni generan pagos.

```sh
bun test ./research/outcomes/ledger.test.ts
```

## Prueba con otra pregunta

Supón que la misma persona revisa primero P, luego R y por último B. Si en cada paso cuentas las preguntas distintas que han pasado la prueba al menos una vez, obtienes 1, luego 2 y luego 2. En B vuelve la revisión de los montos por persona. Que falten pruebas de lo ocurrido en una etapa no significa lo mismo que haber fallado una comprobación.

Ahora prueba en papel con otro acuerdo. Pide que se emita una alerta cada vez que se repita un código de transacción. Si mantienes las respuestas de T, P, S, R y B, sus puntajes pasan a ser 0, 1, 2, 0 y 1, en ese orden. S revisa los montos por persona igual que P. Solo se guía por el código de transacción cuando decide si debe emitir una alerta sobre un recibo.

**Hay una trampa en nuestra propia prueba.** En los cinco ejemplos de recibos se repite un código. Con la nueva pregunta, hasta una alarma que nunca se apaga pasaría la prueba. Prueba el [ejemplo I](../../governance/bounties/examples/matches.csv). Aparecen dos códigos distintos. La alarma debería permanecer en silencio.

Vuelve a la pregunta original. En Q, cambia los dos registros de 5 cada uno por uno de 6 y otro de 4. El total sigue siendo 10. Una herramienta que busca líneas idénticas ya no detecta ese par. El mismo recibo sigue asignado dos veces a la misma parte del reparto. Averigua por qué antes de sacar conclusiones. Si los dos registros fueran de 6 cada uno, además se superaría el monto acordado de 10.
