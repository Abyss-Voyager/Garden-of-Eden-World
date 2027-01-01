# Dieselbe Frage, zwei Antworten

[🌱 Kompost · Prüfung durch den Gartenbesitzer steht aus](../../compost/README.md) · [🔴 B · Wiederholte Fragen an dasselbe Modell](../../compost/inbox/2026-12-31/review.md#b)

[📚 Leseweg](guide.md) · [English](../../research/outcomes/replay/languages/results.md) · [🌐 15](../README.md)

↪ [Sind die letzten 30 angekommen?](followup.md)

**🟡 Lokaler Versuch zum Leseverständnis** · [Probiere zuerst acht Fälle aus](quiz.md) · [繁體中文](../../research/outcomes/replay/languages/結果.md)

Die letzten 30 wurden abgeschickt. Niemand hat den Eingang bestätigt. Sind alle 100 angekommen?

Auf Bogen 154 antwortete das Modell mit **U** (ungeklärt), auf Bogen 158 mit **N** (nein). Beide Bögen auf Chinesisch mit traditionellen Schriftzeichen waren bis hin zu den Fragecodes und der Reihenfolge identisch. Die Belege sprechen weiterhin für **U**. Es ist kein Geld geflossen.

## Was sich wiederholte

Im [ersten Durchgang](sheets.md) stimmten 117 von 120 Antworten mit dem Lösungsschlüssel überein. Wir wählten die drei Bögen mit einer Abweichung aus und legten jeden achtmal erneut vor. Für die unten beschriebenen Verschiebungen diente zusätzlich Englisch als Vergleich. Werte den ersten Durchgang getrennt aus.

| Unveränderter Originalbogen | Frage | Lösung | Erste Antwort | Erneut dieselbe Antwort |
| --- | ---: | --- | --- | ---: |
| Chinesisch mit traditionellen Schriftzeichen | 5 | U | N | 8/8 |
| Deutsch | 4 | N | Y | 8/8 |
| Thailändisch | 5 | U | N | 8/8 |

Bei den Wiederholungen der Originalbögen entfielen 24 Abweichungen auf diese drei Fragen. Fünf weitere gab es an anderen Stellen derselben Bögen. Selbst wenn die Antwort immer gleich bleibt, kann sie an den Belegen vorbeigehen.

## Was sich änderte

Vor der Folgeprüfung speicherten wir den [Plan](order.md), die [Reihenfolge der Bögen](../../research/outcomes/replay/languages/design.ts) und die [Zählweise](../../research/outcomes/replay/languages/analysis.ts). Jeder Block mit Verschiebungen umfasst vier Sprachfassungen und acht Fragen. Für jede Fassung gibt es acht Anordnungen, bei denen die Fragen zusammen mit ihren Codes verschoben werden, und zum Vergleich acht, bei denen nur die Codes wechseln. Die beiden Varianten wechseln sich wie im Plan vorgesehen ab.

| Block | Bögen | Mit der Lösung übereinstimmend | Von der Lösung abweichend | Fehlend | Ungültig |
| --- | ---: | ---: | ---: | ---: | ---: |
| Wiederholte Originalbögen | 24 | 163 | 29 | 0 | 0 |
| Verschiebungen, Block 1 | 64 | 478 | 34 | 0 | 0 |
| Verschiebungen, Block 2 | 64 | 484 | 28 | 0 | 0 |
| Verschiebungen, Block 3 | 64 | 486 | 26 | 0 | 0 |
| Alle neuen Bögen | 216 | 1 611 | 117 | 0 | 0 |

Bei jeweils 216 Antworten pro Frage gab es für die Fragen 1 bis 8 der Reihe nach **0, 1, 0, 51, 56, 9, 0, 0** Abweichungen. Bei Frage 4 geht es darum, wer wie viel erhalten hat. Frage 5 betrifft eine ungeklärte Überweisung. Frage 6 fragt, ob sich die Person selbst für Anonymität entschieden hat.

| Vergleiche die Antworten auf dieselbe Frage innerhalb einer Sprachfassung | Gruppen mit unterschiedlichen Antworten | Was wurde verglichen? |
| --- | ---: | --- |
| Vollständig identische Eingabe | 29/504 | Jede der 63 unterschiedlichen Eingaben enthält 8 Aufgaben |
| Derselbe Ausgangsbogen innerhalb eines Blocks | 1/96 | Zwei Kopien je Aufgabe, Sprachfassung und Block |
| Reihenfolge verschieben | 10/96 | Acht Positionen je Aufgabe, Sprachfassung und Block |
| Fragecodes verschieben | 12/96 | Acht Codes je Aufgabe, Sprachfassung und Block |

Die Gruppen überschneiden sich. Je nach Gruppe gibt es unterschiedlich viele Gelegenheiten, bei denen die Antwort wechseln kann. Addiere die Zeilen nicht und leite aus den Anteilen keine Rangfolge möglicher Ursachen ab. Die 29 Gruppen mit wechselnden Antworten sind etwas anderes als die 29 Abweichungen vom Lösungsschlüssel bei den wiederholten Originalbögen.

Die Vorhersage, dass die Antworten gleich bleiben würden, traf nicht zu. Unter derselben lokalen Modellbezeichnung Qwen3.8 Flash Next gab es sogar bei unverändertem Bogen unterschiedliche Antworten. Die Einstellungen für die zufällige Auswahl und das Verhalten des Zwischenspeichers sind unbekannt. Auch ob die Antworten unabhängig voneinander sind, ist ungeklärt. Aus diesen Beobachtungen lässt sich weder ableiten, warum eine Antwort wechselte, noch wie Menschen die Frage verstehen würden oder wer eine Belohnung erhalten sollte.

[Alle 1 728 erfassten Antwortkürzel](../../research/outcomes/replay/languages/repeated.tsv) · [Fragen](../../research/outcomes/replay/languages/questions.tsv) · [Lösungsschlüssel](../../research/outcomes/replay/languages/key.tsv) · [Prüfungen](../../research/outcomes/repeated.test.ts)
