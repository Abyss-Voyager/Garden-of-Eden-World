# Ein Zugfahrplan und ein Computerprogramm

[📚 Leseweg](guide.md) · [English](../../integrations/packed.md) · [🌐 15](../README.md)

🟡 [Die drei Einträge C, D und E](other.md) · [Acht gespeicherte Beobachtungen](../../integrations/engine-words.csv)

Wie sollte der Ausdruck `运行时间` enden? [Ein Dokument der Bahn](https://tip.railway.gov.tw/tra-tip-web/tip/file/2047d45a-bc59-4ae4-b30a-2e6c99e1811c#page=1) verwendet `運行時間` für eine Fahrt, die im Fahrplan steht. [Ein Lehrbuch zum Programmieren](https://jmj.cmgsh.tp.edu.tw/files/AP325_v1.4.pdf#page=19) verwendet `執行時間` für die Zeit, die ein Programm bis zum Ende seiner Ausführung braucht. Beide Beispiele zeigen, wie die Ausdrücke verwendet werden. Man kann sie nicht als Stimmen für ein Wörterbuch zählen.

## Ändere eine Antwort und lass alle Ausgaben unverändert

Bei Teil 14 fehlt der Satz, in dem der Ausdruck steht. In der rechten Spalte probieren wir anstelle der Antwort von OpenCC die Formulierung der Bahn aus. So haben wir selbst eine zweite Musterlösung erstellt.

| Sichtbare Einträge | OpenCC | Formulierung der Bahn für Teil 14 |
| --- | ---: | ---: |
| — | 14 | 13 |
| C | 24 | 23 |
| D | 14 | 15 |
| CD | 23 | 24 |
| E | 13 | 13 |
| CE | 23 | 23 |
| DE | 14 | 15 |
| CDE | 23 | 24 |

Lies beide Spalten von oben nach unten. Links bekommst du mit C allein alle 24 Treffer. Rechts bekommst du sowohl mit CD als auch mit CDE alle 24 Treffer. Das Programm hat für beide Spalten genau denselben Text ausgegeben. Wir haben nur die Frage geändert, die wir zu diesem Text gestellt haben.

Dann haben wir aus den Beispielen oben zwei weitere Eingaben abgeleitet und ausprobiert, `列车在同区间排定之运行时间` und `程式的运行时间`. Wir haben jeweils nur das Ende geprüft. Bei vier von acht Einstellungen stimmte es mit der Formulierung der Bahn überein, bei zweien mit der aus dem Lehrbuch. Keine Einstellung passte zu beiden. Diese beiden Prüfungen zählen wir getrennt von den 24 vorigen.

## Welche Kopie haben wir geprüft?

Wir sind dem Programmablauf vom [Standardkonstruktor](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/opencc.rs#L109-L116) bis zum [Modul für das Laden der Daten](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/dictionary_lib/dictionary_maxlength.rs#L188-L225) gefolgt. In der mitgelieferten Tabelle mit Ausdrücken aus Taiwan stimmten alle 1 277 Suchschlüssel und der jeweils erste Umwandlungsvorschlag mit der Textdatei überein. [Ein anderer Test](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_dictionay_maxlength_roundtrip.rs#L106-L111) verweist auf eine andere Datei mit demselben Namen. Ihre Tabelle enthält 849 Schlüssel und keinen der drei Einträge.

❓ In den 11 Rust-Dateien direkt im Ordner [tests](https://github.com/laisuk/opencc-fmmseg/tree/7c1af3cafd3092a27328337191ae475e012b2824/tests) haben wir nach Beispielen zu Zügen oder Zeitangaben gesucht. Die genauen Zeichenfolgen `車運行` und `運行時間` haben wir weder in vereinfachter noch in traditioneller chinesischer Schrift gefunden. [Zwei Tests in diesem Ordner](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_opencc_fmmseg.rs#L63-L79) prüfen andere Wörter. Wir können feststellen, welche Einträge mit dieser Version des Quellcodes geliefert werden. Ob eine bestimmte Person sie beim Lesen genutzt oder davon profitiert hat, bleibt offen.

Die [gespeicherten Zeilen](../../integrations/engine-words.csv) stammen aus OpenCC `1.1.7+ds1-1ubuntu0.1` auf unserem Rechner. Wir haben in `s2twp` nur die Tabelle mit Ausdrücken aus Taiwan geändert. Die Teile stehen in der ursprünglichen Reihenfolge. Jedes Y kennzeichnet einen Treffer. Den Anfang jeder Eingabe haben wir separat umgewandelt. Die beiden letzten Spalten enthalten jeweils das Ende, das auf diesen umgewandelten Anfang folgt. Die [Offline-Tests](../../integrations/packed.test.ts) lesen diese Beobachtungen ein. Der [optionale Vergleich](../../integrations/packed.ts) liest vier vorab festgelegte öffentliche Datendateien ein und prüft die 24 Teile mit unserem kleinen Vergleichsprogramm. Keiner der beiden Befehle führt die lokale Umwandlungssoftware oder das Programm des anderen Projekts erneut aus.

```sh
bun test ./integrations/packed.test.ts
bun integrations/packed.ts --fetch
```
