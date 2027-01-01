# Belege für Beiträge und Abhängigkeiten

[📚 Leseweg](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [Einer tatsächlichen Wortkorrektur nachgehen](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

Eine Beitragstabelle kann Arbeit sichtbar machen, die beim Zählen reiner Codebeiträge untergeht. Eine Lockdatei kann zeigen, welche Pakete ein Projekt benötigt. Eine Tabellenzeile kann mehrere Rollen umfassen. Die Verbindung zwischen zwei Paketen lässt offen, was beim Ausführen der Software geschah.

🟡 [Fünf Komponenten für eine Prämie](components.md) · Ein Vorschlag für Drips Wave, Drips, EAS, Allo und UMA · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## Ein Versionsstand, zwei Beobachtungen

Das erste Beispiel liest drei Dateien aus [All Contributors CLI im Stand 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349). Im Manifest steht die Version **7.2.2**.

| Nachweise | In diesem Versionsstand beobachtet |
| --- | --- |
| [Tabelle der anerkannten Beiträge](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | Von 106 Zeilen nennen 81 den Eintrag `code`. In den übrigen 25 fehlt er. |
| [Erforderliche Abhängigkeiten](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65) und [pnpm-Lockdatei](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | Es gibt 6 Momentaufnahmen direkter und 26 Momentaufnahmen indirekter Abhängigkeiten. Zusammen mit dem Wurzelknoten ergeben sich 33 Knoten und 41 gerichtete Kanten. |

Folge [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147). Sowohl [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) als auch [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) führen zu `strip-ansi@7.2.0`. Das Beispiel prüft beide Pfade und zählt die gemeinsame Momentaufnahme nur einmal.

## Lokal ausführen

Führe die Befehle mit Bun im Stammverzeichnis des Repositorys aus (getestet mit 1.3.14). Du brauchst keine Pakete zu installieren. Die Testdaten sind künstlich erzeugt. Die Tests laufen offline.

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

Gib eigene lokale Dateien an oder verwende `-` für einen einzelnen Eingabestrom. Jeder Befehl gibt einen zusammenfassenden JSON-Bericht aus. Das lokale Leseprogramm akzeptiert keine URLs, schreibt keine Dateien und führt nie Paketskripte aus. Halte private Eingaben aus der Versionsverwaltung heraus. Auch kleine Fallzahlen können im jeweiligen Kontext Rückschlüsse zulassen.

- **All Contributors.** Lies `.all-contributorsrc` als JSON ein. Zähle jedes [Standardschlüsselwort](https://allcontributors.org/en/project/specification/emoji-key/) einmal pro Zeile. Fasse eigene Bezeichnungen unter `other` zusammen und zähle diese Gruppe nur einmal pro Zeile. Eine Zeile kann mehrere Rollen nennen. Fehlt `code`, sagt das nur etwas über den Inhalt der Tabelle aus. Bei fehlerhaft formatierten Rollenlisten bricht die Berichtserstellung ab.
- **pnpm.** Lies `package.json` und die [Lockdatei v9](https://pnpm.io/lockfile-format) ein. Überspringe das optionale [Startdokument](https://pnpm.io/lockfile). Gleiche im einzigen Root-Importer die Namen und Versionsvorgaben der erforderlichen Pakete ab, prüfe die aufgelösten Versionen und folge ausschließlich `dependencies`. Lass Entwicklungszweige und optionale Zweige aus. Das Leseprogramm unterstützt einfache Registry-Snapshots mit stabilen dreiteiligen Versionsnummern. Im Stammprojekt sind exakte Versionsangaben sowie Angaben mit Zirkumflex oder Tilde zulässig. Fehlen auf einem erforderlichen Pfad Ziele oder gibt es dort widersprüchliche Angaben, Aliase, Workspace-Verknüpfungen, Peer-Abhängigkeiten oder gebündelte Pakete, bricht die Berichtserstellung ab. Übereinstimmende lokale Dateien allein belegen keine gemeinsame Herkunft.
- **Berichte zu Graphen.** Zähle jedes gültige gerichtete Knotenpaar einmal. Erfasse den Wurzelknoten gesondert. Ein direkter Pfad hat Vorrang vor längeren Pfaden. `roots + direct + indirect + unlinkedOrUnknown = nodes`. Ist `incomplete` wahr, weist das auf Lücken oder Widersprüche in den bereitgestellten Daten hin. Die Zahlen beschreiben weiterhin die beobachteten Verbindungen. Die Leseprogramme prüfen das Schema der Quelldaten nur teilweise und belegen weder Installation noch Nutzung.

## Optionale Prüfungen mit öffentlichen Quellen

Jeder Befehl liest nur die vorgegebenen HTTPS-Quellen in den Arbeitsspeicher ein, verwendet keine Zugangsdaten, lehnt Weiterleitungen ab und prüft die erwarteten Zahlen. Lokale Eingaben werden nicht versendet. Scheitert der Abruf oder weicht das Ergebnis ab, endet der Befehl mit einem Rückgabewert ungleich null. Es wird keine andere Version eingesetzt.

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**Eigenständiges CycloneDX-Beispiel.** Die [Laravel-PHP-Demo](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json) umfasst neben dem Wurzelknoten 62 Komponenten, 1 direkte Abhängigkeit, 61 indirekte Abhängigkeiten und 113 Kanten. Das [JSON-Leseprogramm für Version 1.2](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855) verwendet `metadata.component` als Wurzel, eindeutige Werte von `bom-ref` für Verweise und ausschließlich `dependencies` für Kanten. Eine Zeile, die nur einen Verweis enthält, kennzeichnet einen Blattknoten. Fehlt eine Zeile, bleibt offen, welche ausgehenden Abhängigkeiten es gibt. Doppelte Verweise bleiben ungeklärt.

**Älteres Beispiel für deps.dev.** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies) bestimmt die Knoten anhand ihres Index, beginnend mit der Wurzel. Das Beispiel für **7.2.0** umfasst 34 Knoten, 33 unterschiedliche Schlüssel aus System, Name und Version, 6 direkte Abhängigkeiten, 27 indirekte Abhängigkeiten und 44 Kanten. Anfragen zu 7.2.1 und 7.2.2 ergaben bei der Prüfung HTTP 404. Google nennt den 20. Mai 2027 als Abschalttermin des Endpunkts. Gespeicherte JSON-Daten aus v3 lassen sich weiterhin offline lesen.
