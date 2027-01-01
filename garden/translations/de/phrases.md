# Der Zug, der wie ein Programm lief

[📚 Leseweg](guide.md) · [English](../../integrations/word-check.md) · [🌐 15](../README.md)

↪ [Zwei Korrekturen, ein Zug](two.md)

**🟡 Probiere eine einzelne Änderung aus** · [繁體中文](../../integrations/火車和程式.md) · [So kannst du mitmachen](CONTRIBUTING.md)

> Ein Programm verwendet bei der Übersetzung von „der Zug fährt“ ein Verb, das sonst „eine Anweisung ausführen“ bedeutet. Korrigiere die Formulierung für den Zug. Können wir danach noch ein Programm ausführen?

Der öffentlich einsehbare [OpenCC-Patch](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) ändert eine Tabelle mit Wortgruppen für die Umwandlung chinesischer Texte. In dieser Richtung sorgt ein zusätzlicher Eintrag dafür, dass der Ausdruck für den fahrenden Zug als Ganzes behandelt wird. Probiere die erste Zeile aus und sag voraus, was in der letzten passiert.

| Eingabe | Vorher | Mit dem Eintrag |
| --- | --- | --- |
| 列车运行 · ein Zug, der fährt | 列車執行 | 列車運行 |
| 列车运行图 · ein Bildfahrplan für Züge | 列車執行圖 | 列車運行圖 |
| 列车执行任务 · ein Zug, der einen Auftrag ausführt | 列車執行任務 | 列車執行任務 |
| 运行程序 · ein Programm ausführen | 執行程式 | 執行程式 |

**Was hat sich geändert?** Lies zuerst das [frühere Wörterbuch](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786-L787), dann den [neuen Eintrag](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/data/dictionary/TWPhrases.txt#L134). In der früheren Tabelle konnte ein Teil des Ausdrucks für den fahrenden Zug als eigener Treffer gelten. Mit dem neuen Eintrag hat der längere Ausdruck Vorrang. Eine pauschale Ersetzung würde auch die dritte Zeile ändern.

## Ein Test, dreizehn Teile

Bei allen drei Durchläufen blieben [Testeingabe und erwarteter Text](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) gleich. Vergleiche die dreizehn durch Leerzeichen getrennten Teile.

| Welche Tabelle? | Übereinstimmungen | Ganze Zeile |
| --- | ---: | --- |
| Vorgängerversion | 11 von 13 | Nicht bestanden |
| Korrigierte Version | 13 von 13 | Bestanden |
| Dieselbe korrigierte Version mit im Arbeitsspeicher deaktiviertem Eintrag | 11 von 13 | Nicht bestanden |

Die ersten beiden Teile haben sich geändert. Eine lokale Installation von OpenCC 1.1.7 durchlief die üblichen Umwandlungsschritte mit der als Text bereitgestellten Tabelle für den Sprachgebrauch in Taiwan. Sie lieferte für die ganze Zeile und für die einzelnen Teile dasselbe Ergebnismuster. Das [kleine Leseprogramm](../../integrations/word-check.ts) prüft nur diesen Wortschatz und diese Umwandlungsrichtung. Für das Beispiel wandelt es zehn Zeichen um. Es wählt jeweils den längsten passenden Ausdruck und verwendet den ersten dafür aufgeführten Wert.

Dieser Test zeigt die Wirkung eines bestimmten Eintrags unter den gegebenen Bedingungen. Die Änderung im Wörterbuch für die Gegenrichtung, andere Ausdrücke und Versionen, die tatsächliche Nutzung und die Höhe einer Belohnung sind gesonderte Fragen. Dreizehn Teile eines Tests ergeben keine dreizehn eigenständigen Leistungen.

<details>
<summary>Das kleine Leseprogramm ausführen</summary>

Führe die folgenden Befehle mit Bun im Stammverzeichnis des Projekts aus. Du brauchst keine zusätzlichen Pakete. Die ersten beiden Befehle laufen offline.

```sh
bun run integrations/word-check.ts
bun test ./integrations/word-check.test.ts
```

Der folgende optionale Befehl liest nur zwei passende Versionsstände der öffentlichen Tabelle und eine Testdatei ein. Vor dem Einlesen der Daten prüft er die digitalen Fingerabdrücke der Dateien. Heruntergeladener Code wird nicht ausgeführt. Fehlt eine Datei, haben sich Daten geändert oder weicht das Ergebnis von der Erwartung ab, bricht die Prüfung ab.

```sh
bun run integrations/word-check.ts --fetch
```

</details>

❓ Kannst du einen Satz in deiner Sprache nennen, in dem ein Wort zu einer Maschine passt, aber für einen Zug seltsam klingt? Halte ein Beispiel fest, das sich ändern sollte, und ein anderes, das gleich bleiben muss.

## Wer hat die erwartete Antwort festgelegt?

[Issue #1313](https://github.com/BYVoid/OpenCC/issues/1313) wurde am 2026-06-14 eröffnet. Im aktuellen Text wird beanstandet, dass `列車運行` in `列車執行` umgewandelt wird. Die verzeichnete Aktualisierung vom 2026-11-12 liegt vor dem [Korrekturvorschlag](https://github.com/BYVoid/OpenCC/pull/1550) vom 2026-12-18. Die beiden Benutzerkonten sind verschieden. Das verrät uns weder, wer die Konten kontrollierte, noch, an welchem Tag dieser Satz geschrieben wurde. Auch bei [Taiwan Railways, März 2024, Eintrag 3604](https://tip.railway.gov.tw/tra-tip-web/tip/file/bea9bea6-4196-4fda-b04f-60012c32a06f#page=34) kommt der Ausdruck vor. Das belegt seine Verwendung in einem bestimmten Kontext.

| Was war bereits dokumentiert? | Vorher | Nachher |
| --- | ---: | ---: |
| [Die ursprünglichen zehn Teile](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json#L2196-L2202) | 10/10 | 10/10 |
| Erster neuer Teil mit der schon zuvor beanstandeten Formulierung für den Zug | 0/1 | 1/1 |
| Zwei weitere neue Teile, die zusammen mit der Korrektur eingereicht wurden | 1/2 | 2/2 |

Der alte Test erfasste den Fall mit dem Zug nicht. Der Fehlerbericht benannte das Problem. Die drei konkreten neuen Paare aus Eingabe und erwartetem Ergebnis kamen mit der Änderung hinzu. Wer die alte Version mit deaktiviertem Eintrag erneut auszählt, wiederholt denselben Vergleich. Ein Test und die erwartete Antwort können übereinstimmen, selbst wenn beide falsch sind. [Vergleiche beide Testdateien](../../integrations/key-history.ts) mit `bun run integrations/key-history.ts --fetch`. Das Programm prüft beide Tabellen und beide Testdateien als Daten.
