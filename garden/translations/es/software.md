# Pruebas sobre contribuciones y dependencias

[📚 Guía de lectura](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [Sigue el rastro de la corrección real de una palabra](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

Una tabla de contribuciones puede mostrar trabajo que pasa inadvertido si solo se cuenta el código. Un archivo de bloqueo de dependencias puede indicar qué paquetes necesita un proyecto. En una fila pueden constar varias funciones. El vínculo entre dos paquetes no revela por sí solo qué ocurrió al ejecutar el programa.

🟡 [Cinco componentes para una recompensa](components.md) · Una propuesta para Drips Wave, Drips, EAS, Allo y UMA · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## Una revisión, dos observaciones

El primer ejemplo lee tres archivos de [All Contributors CLI en la revisión 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349). El manifiesto indica la versión **7.2.2**.

| Pruebas | Qué se observó en esa revisión |
| --- | --- |
| [Tabla de reconocimientos](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | Hay 106 filas. En 81 figura `code` y en las otras 25 se omite. |
| [Dependencias obligatorias](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65) y [archivo de bloqueo de pnpm](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | Hay instantáneas de 6 dependencias directas y 26 indirectas. Si se incluye la raíz, el grafo tiene 33 nodos y 41 aristas dirigidas. |

Sigue [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147). Tanto [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) como [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) llevan a `strip-ansi@7.2.0`. El ejemplo comprueba ambas rutas y cuenta la instantánea compartida una sola vez.

## Ejecución local

Ejecuta estos comandos desde la raíz del repositorio con Bun (versión probada 1.3.14). No hace falta instalar paquetes. Los datos de prueba son sintéticos y las pruebas se ejecutan sin conexión.

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

Usa tus archivos locales en lugar de los del ejemplo o indica `-` para leer uno de los flujos de entrada. Cada comando imprime un único informe en JSON con datos agregados. El lector local no acepta direcciones URL, no escribe archivos ni ejecuta scripts de los paquetes. Mantén los datos privados fuera del control de versiones. Según el contexto, hasta los recuentos pequeños pueden revelar información.

- **All Contributors.** Lee `.all-contributorsrc` como JSON. Cuenta cada [palabra clave estándar](https://allcontributors.org/en/project/specification/emoji-key/) una sola vez por fila. Agrupa las etiquetas personalizadas en `other` y cuenta el grupo una vez por fila. En una fila pueden figurar varias funciones. La ausencia de `code` solo indica que esa mención no figura en la tabla. Si una lista de funciones tiene un formato incorrecto, se interrumpe la generación del informe.
- **pnpm.** Lee `package.json` y el [archivo de bloqueo v9](https://pnpm.io/lockfile-format). Omite el [documento de arranque](https://pnpm.io/lockfile) opcional. En el único importador raíz, coteja los nombres y especificadores de las dependencias obligatorias, comprueba las versiones resueltas y sigue solo `dependencies`. Excluye las ramas de desarrollo y las opcionales. Este lector admite instantáneas simples del registro con versiones estables de tres componentes y especificadores raíz de versión exacta, con acento circunflejo o con virgulilla. La generación del informe se interrumpe si en la ruta obligatoria falta algún destino o aparecen declaraciones incompatibles, alias, enlaces a espacios de trabajo, dependencias entre pares o paquetes incluidos en otros paquetes. Que los archivos locales coincidan no basta para demostrar que tienen un origen común.
- **Informes de grafos.** Cuenta una sola vez cada par ordenado válido. Mantén la raíz aparte. Una ruta directa tiene prioridad sobre las más largas. `roots + direct + indirect + unlinkedOrUnknown = nodes`. Si `incomplete` es verdadero, hay lagunas o contradicciones en los datos recibidos. Los recuentos siguen describiendo los vínculos observados. Estos lectores no validan todo el esquema de origen ni demuestran que los paquetes se hayan instalado o usado.

## Comprobaciones públicas opcionales

Cada comando lee en memoria únicamente los datos de sus fuentes HTTPS predefinidas, omite las credenciales, rechaza las redirecciones y verifica las cifras esperadas. No envía datos locales. Si falla la descarga o cambia el resultado, el comando termina con un código distinto de cero sin recurrir a otra versión.

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**Ejemplo independiente de CycloneDX.** La [demostración de Laravel en PHP](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json) tiene 62 componentes además de la raíz, 1 dependencia directa, 61 dependencias indirectas y 113 aristas. El [lector de JSON 1.2](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855) usa `metadata.component` como raíz, valores únicos de `bom-ref` para los enlaces y solo `dependencies` para las aristas. Una fila con solo una referencia declara un nodo hoja. Si falta la fila, se desconocen las dependencias salientes de ese nodo. Las referencias duplicadas quedan sin resolver.

**Ejemplo de una versión anterior de deps.dev.** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies) identifica los nodos por su índice, empezando por la raíz. La muestra de la versión **7.2.0** tiene 34 nodos, 33 claves distintas de sistema/nombre/versión, 6 dependencias directas, 27 indirectas y 44 aristas. Durante la comprobación, las solicitudes de las versiones 7.2.1 y 7.2.2 devolvieron HTTP 404. Google indica que este punto de acceso dejará de funcionar el 20 de mayo de 2027. Los archivos JSON v3 que se hayan guardado se pueden seguir leyendo sin conexión.
