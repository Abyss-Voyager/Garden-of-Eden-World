# Vier Änderungen, vier verlorene Treffer

[🌱 Kompost · Prüfung durch den Gartenbesitzer steht aus](../../compost/README.md) · [🔴 A · Derselbe Test wurde erneut verwendet](../../compost/inbox/2026-12-31/review.md#a)

[📚 Leseweg](guide.md) · [English](../../integrations/changes.md) · [🌐 15](../README.md)

**🟡 Ein lokaler Vergleich** · [繁體中文](../../integrations/答對更多以後.md) · [Der Zug](two.md) · [Zeilen lesen](../../integrations/examples/changes.csv)

**Vorher stimmten 65 Antworten mit der Vorgabe überein, danach 90. Blieben alle früheren Treffer erhalten?**

Mit „vorher“ ist hier `base` gemeint, die erste Kombination verschiedener Versionen. Bei der unveränderten Installation gab es 31 Treffer. Weiter unten vergleichen wir alle drei Ausgangspunkte.

<details>
<summary>Sieh dir die Zeilen 3, 17, 60 und 113 an</summary>

Alle vier Antworten stimmten vorher mit der Vorgabe überein, danach nicht mehr. Bei 29 anderen war es umgekehrt. Insgesamt kamen 25 Treffer hinzu. Suche in der ersten Spalte `eligible_row` nach den vier Zeilennummern. Jede Zeile steht in diesem Vergleich für einen Testfall. Sie sagt nichts darüber aus, wie viele Menschen die jeweilige Wendung verwenden.

| Unter den übrigen 116 Fällen | Danach ein Treffer | Danach kein Treffer |
| --- | ---: | ---: |
| Vorher ein Treffer | 61 | 4 |
| Vorher kein Treffer | 29 | 22 |

Bei 22 Fällen stimmte die Antwort weiterhin nicht mit der Vorgabe überein. Fünf davon lieferten nun eine andere Antwort, die übrigen 17 dieselbe wie zuvor.

</details>

## Kann dieselbe Änderung helfen und schaden?

Nimm einen chinesischen Satz. Lege zuerst fest, wo die Wortgrenzen liegen (`S`). Schlage dann die Wendungen nach (`P`). Beide Schritte greifen an unterschiedlichen Stellen im Ablauf auf dieselbe Datei zu. Ändere probeweise die Daten für jeweils nur einen Schritt.

| Treffer von 116 | Ältere Daten zum Nachschlagen von Wendungen | Neuere Daten zum Nachschlagen von Wendungen |
| --- | ---: | ---: |
| Ältere Daten zu den Wortgrenzen | 65 | 78 |
| Neuere Daten zu den Wortgrenzen | 64 | 85 |

Änderst du nur den Schritt, der die Wortgrenzen bestimmt, geht ein Treffer verloren. Mit den neueren Daten zum Nachschlagen von Wendungen bringt dieselbe Änderung sieben Treffer hinzu. Die Richtung der beiden Effekte bleibt auch dann gleich, wenn wir die übrigen Einstellungen für die Zeichenumwandlung (`C`) und die regionalen Varianten (`V`) ändern. Mit allen vier Änderungen zusammen kommen wir auf 90 Treffer.

🟡 Probiere alle Reihenfolgen aus, in denen du die vier Schalter einschalten kannst. Über die 24 Reihenfolgen hinweg verändern die Schalter die Trefferzahl im Durchschnitt um 3, 18, 1,5 und 2,5, aufgelistet in der Reihenfolge `S P C V`. Änderst du die gemeinsame Datei nur einmal für beide Schritte zugleich, gibt es sechs mögliche Reihenfolgen. Die Mittelwerte sind dann 21, 1,5 und 2,5. Beide Rechnungen ergeben hier insgesamt 25. Unterscheide zwischen einer Datei, einem Arbeitsschritt und einer Person. Die Zahlen begründen für niemanden eine Zahlung oder einen Rang.

## Was wir geprüft haben

Wir haben die 117 Fälle mit einer vorgegebenen `s2twp`-Ausgabe aus den insgesamt 323 Fällen der [Testdatei in der festgelegten Version](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json) verwendet. Die Frage zum Zug, die uns zu diesem Vergleich geführt hat, haben wir gesondert betrachtet. Sie ergab in allen 16 Kombinationen einen Treffer. Sie steht in Zeile 88 der 117 Fälle und in Zeile 268 der vollständigen Liste. Beide Zählungen beginnen bei 1.

[Zähle die gespeicherten Beobachtungen nach](../../integrations/changes.test.ts). Verwende dazu `bun test ./integrations/changes.test.ts`. Damit prüfst du nur die Zahlen. Bei `base` kommen an allen vier Stellen die früheren Dateien zum Einsatz. Jede weitere Spalte nennt die eingeschalteten Schalter. Die Kennzeichnungen zeigen, wie die Ausgabe im Vergleich zur vorgegebenen Antwort und zur Ausgangsvariante abschneidet.

| Kennzeichnung | Bedeutung |
| --- | --- |
| `pass` | Weiterhin ein Treffer |
| `loss` | Früher ein Treffer, jetzt keiner mehr |
| `gain` | Früher kein Treffer, jetzt ein Treffer |
| `miss` | Unveränderter Text, weiterhin kein Treffer |
| `other` | Geänderter Text, weiterhin kein Treffer |

<details>
<summary>Wie wir die Ergebnisse ermittelt haben</summary>

Wir behielten die installierte Programmversion OpenCC 1.1.7 und die [frühere Reihenfolge der Umwandlungsschritte](https://github.com/BYVoid/OpenCC/blob/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/config/s2twp.json) bei. Wir verglichen Textdateien aus [1.1.7](https://github.com/BYVoid/OpenCC/tree/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/dictionary) und [der späteren Fassung](https://github.com/BYVoid/OpenCC/tree/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary). Sowohl beim Bestimmen der Wortgrenzen als auch beim Nachschlagen von Wendungen wechselten wir die Version von `STPhrases`. An den anderen Stellen variierten wir `STCharacters` und `TWVariants`. Bei `TWPhrases` verwendeten wir durchgehend die spätere Fassung mit beiden Einträgen für Züge.

Lies für jede der 16 Kombinationen die Wörterbuchzeilen im Format UTF-8 ein. Überspringe leere Zeilen und Kommentare, die mit `#` beginnen. Wandle die gesamte Eingabe um und vergleiche die Ausgabe Zeichen für Zeichen mit der erwarteten Zeichenkette. Behalte die Reihenfolge der Fälle in der Datei bei. Die [Liste der Eingabedaten](../../integrations/examples/dictionary-inputs.csv) nennt die Versionen und die digitalen Fingerabdrücke der Dateien. In einer zweiten Prüfung verwendeten wir anstelle der früheren Textdateien die installierten Wörterbücher. Bei allen 1 872 Vergleichen lieferten beide Konfigurationen dieselbe Ausgabe.

Hier kombinieren wir bewusst verschiedene Versionen. Die [spätere Konfiguration](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/config/s2twp.json) hat zusätzliche Wörterbücher und andere Verarbeitungsschritte. Wir haben diese Version weder ausgeführt noch die Sprachqualität im Allgemeinen gemessen. Die Übereinstimmung mit dem vorgegebenen Text belegt nicht, dass die Formulierung richtig ist.

</details>

❓ Welcher der vier verlorenen Treffer würde deine Entscheidung ändern? Nenne ein Beispiel, bei dem die frühere Formulierung wichtig ist.

## Was geschah, als wir die alten Einträge wieder einfügten?

🟡 **Unsere Vorhersage traf nicht zu.** Nachdem wir die vier verlorenen Treffer gesehen hatten, speicherten wir einen [Plan](../../integrations/examples/return-plan.json) in `615dfee`. Wir erwarteten, alle vier zurückzugewinnen, ohne einen der 90 Treffer zu verlieren. Wir verwendeten erneut dieselben Fragen.

Beginne bei `SPCV`. Behalte alle neueren Einträge bei. Ergänze entweder einen fehlenden Schlüssel (`二极管` aus Zeile 3) oder alle 713 fehlenden Schlüssel aus der früheren Datei `STPhrases`, jeweils mit ihren früheren Werten. Ändere nur die ausgewählten Schritte. Vergleiche [die sechs Versuche](../../integrations/examples/return-data.csv) mit den 90 Treffern. Betrachte den Satz über den Zug wie zuvor getrennt. Er stimmte weiterhin in jedem Versuch mit der Vorgabe überein.

| Versuch | Treffer von 116 | Zeilen mit neuen Treffern | Zeilen mit verlorenen Treffern |
| --- | ---: | --- | --- |
| `one-S` | 91 | 3 | — |
| `one-P` | 90 | — | — |
| `one-SP` | 91 | 3 | — |
| `all-S` | 92 | 3, 17 | — |
| `all-P` | 89 | 113 | 44, 45 |
| `all-SP` | 91 | 3, 17, 60, 113 | 44, 45, 57 |

Im letzten Versuch kamen alle vier Treffer zurück. Allerdings gingen auch drei der zuvor hinzugewonnenen Treffer wieder verloren. Wer nur die Endsumme betrachtet, sieht einen zusätzlichen Treffer. Wer nur die vier ausgewählten Fälle prüft, übersieht alle drei Verluste.

## Welche Änderung hat geschützt, was bereits funktionierte?

Bei den ersten 16 Kombinationen ging in einigen Zwischenschritten auch in den Zeilen 67 und 80 je ein Treffer verloren. Am Ende stimmten beide Antworten wieder mit der Vorgabe überein. Über dieselben 24 Reihenfolgen hinweg können wir zwei Veränderungen getrennt verfolgen. Die erste Zahlenspalte bezieht sich auf die 51 Fälle, die anfangs keine Treffer waren. Die zweite bezieht sich auf die 65 anfänglichen Treffer. Jede Zahl gibt an, wie stark sich die jeweilige Anzahl beim Einschalten dieses Schalters im Durchschnitt ändert.

| Schalter | Neue Treffer | Verlorene Treffer aus der Ausgangsvariante | Nettoänderung |
| --- | ---: | ---: | ---: |
| `S` | 5,5 | 2,5 | 3 |
| `P` | 18,5 | 0,5 | 18 |
| `C` | 2 | 0,5 | 1,5 |
| `V` | 3 | 0,5 | 2,5 |

## Fielen die vier Fälle auch im Originalprojekt durch?

Der Ausgangspunkt ist wichtig. Das [installierte Paket 1.1.7](../../integrations/examples/installed.csv) mit seinen eigenen Wörterbüchern lieferte bei 31 der 116 später vorgegebenen Antworten einen Treffer. Von den Zeilen 3, 17, 60 und 113 traf das nur auf Zeile 3 zu. Der Satz über den Zug ergab keinen Treffer. Unsere gemischte Ausgangsvariante mit 65 Treffern verwendete bereits ein neueres regionales Wörterbuch.

Für die spätere Fassung meldete der [Testlauf im Originalprojekt](https://github.com/BYVoid/OpenCC/actions/runs/52046185307/job/160926248541), dass `CommandLineConvertTest.ConvertFromJson` den Test bestanden hatte. Der [Testcode](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/CommandLineConvertTest.cpp#L308-L392) liest je nach Konfiguration die erwarteten Zeichenketten ein, führt das Umwandlungsprogramm mit `--include-tofu-risk-dictionaries` aus, vergleicht jede Zeile und prüft die Zeilenzahl. Die Datei enthält alle vier Fälle. Das spricht für vier Treffer in diesem Testlauf. Wir sahen nur das Gesamtergebnis der Gruppe. Die einzelnen Ausgaben lagen uns nicht vor und wir haben diese Programmfassung nicht lokal erneut getestet.

Beim [Erstellen des Programms](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/CMakeLists.txt#L137-L157) entsteht aus regionalen Wendungen ein zusätzliches Wörterbuch. Die spätere Konfiguration nutzt es in beiden Schritten. Es hat sich also mehr als eine Sache geändert. Aus dem Testergebnis allein lässt sich nicht ablesen, welche Änderung bei einer bestimmten Antwort zum Treffer geführt hat.

❓ Stell dir vor, ein Versuch bewahrt mehr bisherige Verwendungen und ein anderer korrigiert mehr der Beispiele, die Anlass für den Test waren. Für welche Verwendungen fehlt dann noch ein Beispiel aus der Leserschaft?

## Ein Endergebnis, drei Ausgangspunkte

Halte das Ergebnis von `all-SP` bei 91 fest. Decke die erste Spalte ab und versuche, die Frage „Wie viele Treffer haben wir verloren?“ zu beantworten.

| Ausgangspunkt | Gewonnen | Verloren |
| --- | ---: | ---: |
| Unveränderte Installation, 31 Treffer | 60 | 0 |
| `base`, 65 Treffer | 26 | 0 |
| `SPCV`, 90 Treffer | 4 | 3 |

Mit `all-S` kommen wir am Ende auf 92 Treffer. Dabei bleiben alle 31 Treffer der ursprünglichen Installation und alle 90 aus `SPCV` erhalten. In den Zeilen 60 und 113 gehen jedoch Treffer aus `base` verloren. Im Testlauf des Originalprojekts wurde eine Option ausdrücklich gesetzt. Was die Lesenden mit den Standardeinstellungen einer neueren Installation sehen, muss noch gesondert geprüft werden.
