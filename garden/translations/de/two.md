# Zwei Korrekturen, ein Zug

[📚 Leseweg](guide.md) · [English](../../integrations/two-entries.md) · [🌐 15](../README.md)

↪ [Ein anderer Obstgarten, ein kurzer Ausdruck](other.md)

**🟡 Prüfe dieselben Änderungen mit zwei verschiedenen Tests** · [繁體中文](../../integrations/兩行詞.md) · [Die erste Korrektur](phrases.md) · [Wer hat den Test geschrieben?](credit.md)

Beide chinesischen Wörter bezeichnen Züge. Die [erste Änderung](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) schützt `列車運行` (A), die [spätere Änderung](https://github.com/BYVoid/OpenCC/commit/a5180266ceec7881fa10e487d4c49f513ba80d9f) schützt `火車運行` (B). Was passiert, wenn wir beide anhand des früheren Tests beurteilen?

| Aktive Einträge in einer Kopie | [Früherer Test mit 13 Teilen](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) | [Späterer Test mit 24 Teilen](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) | Ist der gesamte spätere Satz korrekt? |
| --- | ---: | ---: | --- |
| Keiner von beiden | 11 | 14 | ❌ |
| Nur A | 13 | 16 | ❌ |
| Nur B | 11 | 22 | ❌ |
| Beide | 13 | 24 | ✅ |

Im früheren Test kommt B gar nicht vor. Im längeren Test korrigiert nur A die Teile 1 und 2. Nur B korrigiert die Teile 4 bis 11. Die übrigen 14 waren schon richtig. Schon ein kleiner Unterschied im Test verändert, welche Arbeit wir erkennen können.

## Was zählen wir?

Füge zuerst A und dann B hinzu. Fang noch einmal von vorn an und kehre die Reihenfolge um. Berechne für jeden Eintrag, wie viel er in diesen beiden Reihenfolgen durchschnittlich beiträgt.

| Frage | Durchschnittlicher Beitrag von A | Durchschnittlicher Beitrag von B |
| --- | ---: | ---: |
| Wie viele zusätzliche Teile sind im früheren Test richtig? | 2 | 0 |
| Wie viele zusätzliche Teile sind im späteren Test richtig? | 2 | 8 |
| Ist der spätere Satz vollständig richtig? Zähle dafür 1 Punkt. | 1/2 | 1/2 |

In der letzten Zeile sorgt in beiden Reihenfolgen erst der zweite Eintrag dafür, dass der ganze Satz stimmt. Jeder Eintrag kommt einmal als zweiter an die Reihe. Zählst du weitere Beispiele derselben Wendung mit, kann sie dadurch wichtiger erscheinen. Diese Zahlen zeigen die Wirkung in einem einzelnen Test unter den genannten Bedingungen. Aus ihnen ergibt sich weder der Anteil einer Person noch die Zahl der Menschen, denen geholfen wurde, noch die Zahl eigenständiger Ergebnisse.

## Weiter zurückblicken

Wir haben jedes Mal dieselben 24 Teile geprüft. Mit [einem Wörterbuch vom Oktober](https://github.com/BYVoid/OpenCC/blob/bcf847cf3fbd79c74779567f9a491ea8ab878183/data/dictionary/TWPhrases.txt#L734) waren 14 richtig. Unmittelbar [vor A](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786) waren es 14, nach A waren es 16, [vor B](https://github.com/BYVoid/OpenCC/blob/7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2/data/dictionary/TWPhrases.txt#L138) ebenfalls 16 und nach B schließlich 24. Bei den beiden Durchgängen mit 14 richtigen Teilen waren jeweils dieselben Teile falsch. Das galt auch für die beiden Durchgänge mit 16 richtigen Teilen. Zwischen den Korrekturen änderten sich noch andere Einträge. Aus diesen Momentaufnahmen lässt sich nicht schließen, dass die Wendungen früher nie richtig umgewandelt wurden.

Die obere Tabelle beruht ausschließlich auf dem [Wörterbuch nach B](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536). Einzelne Einträge wurden nur im Arbeitsspeicher weggelassen. Die Variante mit B allein ist rein hypothetisch. Außerdem haben wir die 24 Teile mit einer installierten Version von OpenCC 1.1.7 und denselben Wörterbüchern im Textformat geprüft. Treffer und Fehler stimmten überein. Das Programm und der kleine [Vergleich](../../integrations/two-entries.ts) verwenden denselben Test und denselben erwarteten Text.

<details>
<summary>Den Vergleich wiederholen</summary>

Der erste Befehl verwendet erfundene lokale Kontrollfälle. Der zweite prüft sieben öffentliche Datendateien in festgelegten Versionen. Er stellt nur diesen Fall in einer Umwandlungsrichtung nach. Das Originalprojekt wird dabei weder installiert noch ausgeführt.

```sh
bun test ./integrations/two-entries.test.ts
bun run integrations/two-entries.ts --fetch
```

</details>

❓ Kläre vor Arbeitsbeginn, was die Person, die um Hilfe bittet, richtig lesen können muss. Was soll nach der Änderung weiterhin funktionieren?

## 🟡 Was ist, wenn eine andere Zeile beide Aufgaben erledigen kann?

Füge nur in einer Kopie den kürzeren Eintrag C hinzu, `車運行`. Im geprüften Wörterbuch kam er nicht vor. Das ist eine erfundene Alternative, aus der sich keine Empfehlung für das Projekt ableitet.

| Mit dem späteren Test | A | B | C |
| --- | ---: | ---: | ---: |
| Beginne mit allen drei Einträgen. Wie viele Teile sind nicht mehr richtig, wenn du einen Eintrag weglässt? | 0 | 0 | 0 |
| Durchschnittliche Zahl zusätzlicher richtiger Teile in allen sechs möglichen Reihenfolgen | 1 | 4 | 5 |
| Durchschnittlicher Zuwachs, wenn nur ein vollständig richtiger Satz zählt | 1/6 | 1/6 | 4/6 |

Mit C allein sind alle 24 Teile richtig. Dasselbe gilt für A und B zusammen. In den sechs möglichen Reihenfolgen sorgt C viermal dafür, dass der ganze Satz stimmt. A und B gelingt das je einmal. Je nach verfügbaren Alternativen ändern sich diese Zahlen, obwohl der fertige Satz gleich bleibt. C kam in der ursprünglichen Arbeit nicht vor. Für eine erst später erfundene Alternative kann niemand einen Beitrag zur damaligen Arbeit beanspruchen.

Von den 323 Fällen in der [späteren Datei](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json) geben 117 eine Lösung für diese Umwandlungsrichtung an. Keine der übrigen 116 Eingaben enthält die kürzere Wendung in einer der beiden Schriftvarianten. Für jede dieser 116 Eingaben lieferte das lokale Programm in allen acht Kombinationen jeweils denselben Text. Nur 65 dieser Texte stimmten mit den vorgegebenen Lösungen überein. Wir verwendeten lokal die Programmversion 1.1.7 mit einem neueren regionalen Wörterbuch und ließen die übrigen Verarbeitungsschritte unverändert. Die Ursache der anderen 51 Abweichungen ist ungeklärt.

Führe `bun run integrations/substitute.ts --fetch` aus, um [die acht Kombinationen zu prüfen und nach dem genauen Wortlaut zu suchen](../../integrations/substitute.ts). Dazu dienen der kleine Vergleich und zwei öffentliche Dateien. Den Test mit dem vollständigen Programm haben wir gesondert vor Ort durchgeführt. Die [letzte Übung](../../integrations/two-entries.test.ts) zeigt, warum jedes neue Beispiel einen eigenen Beleg für die erwartete Antwort braucht.

[Welche Antworten änderten sich beim Austausch anderer Wörterbücher?](changes.md) Bei einem Vergleich derselben 116 Eingaben kamen 29 Übereinstimmungen hinzu und vier frühere gingen verloren.
