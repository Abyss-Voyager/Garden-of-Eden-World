# Wenn sich die Reihenfolge oder der Fragecode ändert

[📚 Leseweg](guide.md) · [English](../../research/outcomes/replay/languages/order-plan.md) · [🌐 15](../README.md)

↪ [Dieselbe Frage, zwei Antworten](results.md)

**🟡 Nach [dem ersten Durchgang](sheets.md) ausgewählte Folgeprüfung** · [Fragebogen](../../research/outcomes/replay/languages/questions.tsv)

Im ersten Durchgang wichen die Antworten des Modells in drei Sprachfassungen vom Lösungsschlüssel ab. Die Abweichungen verteilten sich insgesamt auf zwei Fragetypen. Wortlaut, Fragecode, Position und die benachbarten Fragen änderten sich gleichzeitig. Untersuche zwei dieser Änderungen getrennt. Damit lässt sich der Einfluss einer Sprache als Ganzes nicht isolieren.

## Vor der Erhebung der neuen Antworten festgelegtes Vorgehen

Verwende in jeder Sprachfassung genau die ursprünglichen acht Fragen, die unten stehende englische Anleitung und dieselbe lokale Modellbezeichnung Qwen3.8 Flash Next. Die drei Fassungen mit Abweichungen wurden erst ausgewählt, nachdem die Abweichungen bekannt waren. Englisch dient als Vergleich. Halte die Reihenfolge en, zh-Hant, de, th ein. Werte keine dieser Antworten zusammen mit denen des ersten Durchgangs aus.

> Beurteile jede fiktive Frage allein anhand der dort genannten Belege. Behandle jeden Eintrag als eigenen Fall. Antworte mit Y, wenn die Belege die Behauptung in der Frage stützen, mit N, wenn sie ihr widersprechen, mit U, wenn sie nicht ausreichen, um zu erkennen, was passiert ist, und mit C, wenn sich die Einträge zum selben Ereignis widersprechen. Setze nie etwas voraus, das nicht angegeben ist. Gib nur ein JSON-Objekt zurück. Verwende als Schlüssel ausschließlich die Fragecodes und als Werte jeweils einen einzelnen Buchstaben in Form einer Zeichenkette. Keine Erklärungen und keine Codeblöcke.

1. Weise den Aufgaben 1 bis 8 der Reihe nach die Codes `B4 G2 W8 D5 Z1 K7 P9 S3` zu. Bilde für jede Aufgabe ein Paar aus Code und Fragetext. Ohne Verschiebung ist dies die Ausgangsvariante.
2. **Nur die Reihenfolge ändern.** Verschiebe die acht Paare um 0 bis 7 Stellen nach links. Was links herausfällt, hängst du rechts wieder an. Jede Frage behält ihren Code und steht einmal an jeder Position.
3. **Nur die Codes ändern.** Lass die Fragen in ihrer ursprünglichen Reihenfolge. Verschiebe die Codeliste um 0 bis 7 Stellen nach links und hänge die vorne wegfallenden Codes hinten wieder an. So erhält jede Frage einmal jeden Code und bleibt an derselben Position.
4. Prüfe für jede Verschiebung zuerst die Reihenfolge und dann die Codes. Gehe bei jedem Schritt alle vier Sprachfassungen durch. Bei den beiden Verschiebungen um null wird dieselbe Eingabe je Fassung absichtlich einmal wiederholt. Hier kann ein Unterschied auch ohne jede Änderung auftreten. Insgesamt gibt es 64 Anfragen und 512 Antwortkürzel. Pro Fassung zählen die beiden Durchgänge ohne Verschiebung als zwei Beobachtungen derselben Eingabe.
5. Sende je Bogen eine Anfrage mit der Anleitung, einem Zeilenumbruch und einem kompakten JSON-Objekt in der vorgegebenen Reihenfolge der Schlüssel. Lass Dateien, Lösungen und frühere Antworten weg. Bewahre zu jeder Anfrage die erste Antwort auf. Ein fehlendes Kürzel zählt als fehlend. Kennzeichne nicht auswertbare Antworten und ungültige Kürzel als ungültig. Zeige auch unvollständige Durchgänge. Ersetze sie nie durch einen weiteren Versuch.

**Vorhersagen.** Vergleiche für jede Aufgabe die Antworten untereinander und mit dem bestehenden Lösungsschlüssel. Markiere je Aufgabe die Abweichungen von der Lösung, fehlende und ungültige Kürzel, jede Änderung bei alleiniger Verschiebung der Reihenfolge oder der Codes sowie alle Unterschiede zwischen den wiederholten Ausgangsvarianten. Wenn diese Einzelheiten keine Rolle spielen, ist bei jeder Verschiebung dieselbe Antwort zu erwarten. Eine Änderung sollte untersucht werden. Bleibt alles gleich, kommen der Wortlaut und andere ungeprüfte Ursachen weiterhin infrage. Acht Aufgaben und ein einziges Modell reichen weder für eine Rangfolge der Sprachen noch für eine Entscheidung darüber, wer eine Belohnung verdient.

## Ergänzt, bevor die ersten Antworten der Folgeprüfung vorlagen

Die ersten 15 Sprachfassungen verwendeten acht unterschiedliche Anordnungen. Eine Aufgabe konnte in zwei Fassungen an derselben Position stehen und denselben Code haben und dennoch unterschiedlich beantwortet werden. Zuerst legen wir die ursprünglichen Bögen mit Abweichungen noch einmal unverändert vor. Dann führen wir den Vergleich mit den 64 Bögen insgesamt dreimal durch. Behalte den ursprünglichen Plan bei und berichte gesondert über den ersten Block.

| Block | Bögen | Antwortkürzel | Was bleibt unverändert? |
| --- | ---: | ---: | --- |
| Ursprüngliche Eingaben, acht Runden mit jeweils zh-Hant, de, th | 24 | 192 | Wortlaut, Anleitung, Code und Position jeder ursprünglichen Frage |
| Erster Vergleich mit den 64 oben beschriebenen Bögen | 64 | 512 | Jeweils nur ein Faktor wird verändert |
| Zwei weitere Wiederholungen dieses Vergleichs | 128 | 1 024 | Dieselben Anfragen wie im ersten Block |

[Die genaue Reihenfolge und die Kürzel](../../research/outcomes/replay/languages/design.ts) legen 216 neue Anfragen mit 1 728 Antwortfeldern fest. Eine leere Antwort gilt als fehlend. Ist das JSON fehlerhaft oder ein Schlüssel doppelt vorhanden, ist der gesamte Bogen ungültig. Bei einem korrekt aufgebauten Bogen zählt ein fehlender Fragecode als fehlende Antwort und ein falsch formatiertes Antwortkürzel als ungültig. Weise beides getrennt aus. Nur ein lesbares Kürzel kann als Abweichung von der Lösung zählen. Vergleiche innerhalb jeder Fassung die Antworten auf dieselbe Aufgabe und beziehe die Ausgangsvariante zweimal ein. Erfasse Unterschiede bei identischen Eingaben getrennt von Unterschieden bei verschiedenen Eingaben. Zähle identische Eingaben oder wiederholte Anfragen an dasselbe Modell nicht als voneinander unabhängige Personen.

Die lokale Schnittstelle meldet eine Modellbezeichnung. Die Einstellung der Zufälligkeit (Temperatur), der Startwert des Zufallsgenerators und das Verhalten des Zwischenspeichers sind ungeprüft. Die Unabhängigkeit der Antworten ist nicht garantiert. Eine andere Antwort nach einer Verschiebung belegt nicht, dass die Verschiebung die Ursache war. Berichte auch Unterschiede, die die Vorhersage widerlegen. Lass die drei ursprünglichen Abweichungen unverändert stehen. Daraus folgen keine Entscheidungen über Menschen oder Geld.

**Was „erste Antwort“ bedeutet.** Im ersten Durchgang wurde für jeden der 15 Bögen ein Versuch des lokalen Ausführungsprogramms erfasst. Wir haben das JSON gespeichert, das die lokale Schnittstelle zurückgab. Text außerhalb des herausgelösten JSON liegt nicht vor. Lass für den neuen Vergleich nur dieselbe Programmkennung und jeweils einen einzigen Versuch zu. Erfasse einen Schnittstellenfehler gesondert, wenn die Schnittstelle keine Antwort liefern kann. Zähle eine unlesbare Antwort als ungültig und eine leere Antwort ohne Fehlermeldung als fehlend. Bewahre bei einem Abbruch alle vorliegenden Bögen auf.
