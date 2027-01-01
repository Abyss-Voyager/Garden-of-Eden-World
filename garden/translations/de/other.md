# Ein anderer Obstgarten, ein kurzer Ausdruck

[📚 Leseweg](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [Ein Zugfahrplan und ein Computerprogramm](packed.md)

🟡 [Die beiden Einträge über Züge](two.md) · [Finde den ursprünglichen Beleg](desk.md)

Einen kurzen Ausdruck, den wir in einem Wörterbuch als Ersatz ausprobiert haben, gibt es tatsächlich in [einem anderen Wörterbuch](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). Können wir nachvollziehen, was sich für die Leserinnen und Leser geändert hat?

## Decke zwei Zeilen mit dem Finger ab

Verwende jedes Mal dieselben [24 Teile eines Tests von OpenCC](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202). Ändere in einer Kopie des anderen Wörterbuchs nur, welche der drei Einträge sichtbar sind. C lässt [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199) unverändert. D lässt `運行時間` unverändert. E ersetzt `運行時` durch `執行時期`. [Die letzten beiden Einträge überschneiden sich](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128).

| Sichtbare Einträge | Treffer von 24 | Ergebnis für Teil 14 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

Beginne mit CDE. Blende nur D aus. Die Zahl der Treffer bleibt bei 23, aber das Ergebnis ändert sich. Fang noch einmal an und blende nur E aus. Das Ergebnis bleibt gleich. Wenn du beide ausblendest, stimmt das Ergebnis für Teil 14 mit der Musterlösung `執行時間` überein. Damit erreichst du 24 Treffer.

Beginne diesmal mit drei ausgeblendeten Einträgen. Blende nur D ein. Bei Teil 5, in dem es um einen Zug geht (`火车运行时间`), stimmt das Ergebnis jetzt mit der Musterlösung überein. Bei Teil 14 (`运行时间`) stimmt es nicht mehr. Die Zahl der Treffer bleibt bei 14. Welchen Satz brauchte die Person, die den Text las?

## Was können wir nachvollziehen?

Alle Daten beziehen sich auf Dezember 2026 und sind in UTC angegeben. Am 20. taucht der Eintrag `列車運行` in [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) auf, später auch in [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170). Am 26. wurde bei OpenCC [ein Vorschlag zu Zügen](https://github.com/BYVoid/OpenCC/pull/1564) eingereicht. Später am selben Tag [ersetzte opencc-fmmseg den längeren Eintrag](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824) durch C und fügte D hinzu. Am 27. [übernahm OpenCC einen anderen Eintrag](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536), `火車運行`.

Die Daten allein verraten uns nicht, wer die Idee von wem übernommen hat. Eine [zweite Prüfung eines Protokolls](desk.md) belegt, wie die Idee hier genutzt wurde. Um zu zeigen, dass eine andere Gruppe davon profitiert hat, finde heraus, welche Aufgabe sie hatte, was vorher und nachher geschah und was sich sonst noch geändert hat. ❓ Für diese Leserinnen und Leser fehlen uns solche Belege noch.

[Unser kleiner Vergleich](../../integrations/other-garden.ts) und eine lokale Prüfung mit OpenCC 1.1.7 lieferten in allen acht Zeilen dieselben Ergebnisse. Bei der lokalen Prüfung behielten wir die bei der Installation vorgegebenen Einstellungen für `s2twp` bei und tauschten nur die Tabelle mit Ausdrücken aus Taiwan aus. Die Software des anderen Projekts haben wir nicht ausgeführt. Der Test misst die Übereinstimmung mit einer einzigen Musterlösung. Mit einer anderen Musterlösung kann der Vergleich umgekehrt ausfallen.

[Offline-Beispiele](../../integrations/other-garden.test.ts) · [Prüfe die beiden öffentlichen Datendateien](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
