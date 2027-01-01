# Kann sich der Anteil von jemandem ändern, wenn zwei Zeilen die Plätze tauschen?

[📚 Leseweg](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [Frühere Frage zum Runden](compare.md) · [Eine Notiz hinterlassen](note.md)

Die Projekte, die erfassten Monate und die Aktionen bleiben gleich. Zwei Zeilen tauschen die Plätze. Schreib deine Schätzung auf, bevor du die Antwort öffnest. **Wie viele der 303 Beträge werden sich ändern?**

<details>
<summary>Schätzung überprüfen</summary>

**75 Beträge haben sich geändert.** In diesem Versuch stiegen 2 Beträge und 73 sanken. Die größte Änderung betrug 21,63 OP. Wir haben lediglich zwei Einträge für denselben Entwickler und dasselbe Werkzeug miteinander vertauscht. Die Einträge stammten aus verschiedenen Monaten.

Halte sowohl deine Schätzung als auch deine Beobachtung fest. Wer nur die zweite Notiz sieht, kann nicht erkennen, ob du deine Meinung geändert hast.

Wie stark haben sich die Beträge geändert? Nach dem Runden der 75 geänderten Beträge ergeben die Erhöhungen zusammen 21,93 OP und die Senkungen 21,99 OP. Lesen wir die gesamte Aktivitätsdatei von hinten nach vorn, ändern sich ebenfalls 75 Beträge. Die Erhöhungen summieren sich dann auf 3 117,33 OP und die Senkungen auf 3 117,39 OP. Bei beiden Vergleichen bleiben dieselben 220 Nullbeträge und dieselben 8 Beträge unverändert, die schon die Obergrenze erreicht hatten.

Die beiden Zeilen unterscheiden sich nur in der Monatsspalte. Wenn du nur die Monate vertauschst, erhältst du exakt dieselbe Datei wie beim Vertauschen der ganzen Zeilen. Das zählt als eine einzige Beobachtung. Wir haben den Code des ursprünglichen Projekts gelesen und mit unserer eigenen [zweiten Rechenmethode](../../research/conditions/second-approach.ts) alles nachgerechnet, einmal in der ursprünglichen und einmal in der komplett umgekehrten Reihenfolge.

</details>

## Woher kommen die zusätzlichen 0,04?

In diesem Beispiel werden die Token in OP gezählt. Für eine Runde von Optimism zu Entwicklerwerkzeugen haben wir [fünf Eingabetabellen](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data) und [die Einstellungen](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml) verwendet. Beim Vergleich anhand der Projekt-IDs stimmten unsere Ergebnisse mit den [angezeigten Beträgen](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) überein, und zwar bei **303 von 303** Projekten. Darunter waren 220 Nullbeträge. Vor dem Runden lag die Summe bei 500 000 OP. Die Abweichung betrug weniger als ein Millionstel OP. Durch das Runden jeder Zeile auf zwei Nachkommastellen stiegen 44 Beträge und 31 sanken. Die Summe lag bei 500 000,04 OP.

So konnten wir die Differenz in unserer Rechnung nachvollziehen. Die [veröffentlichte Datei](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217) dient zur Anzeige der Ergebnisse. Sie belegt weder, bei welchem Rechenlauf sie entstanden ist, noch ob jemand eine Zahlung erhalten hat.

## Dieselben Einträge in anderer Reihenfolge

| Versuch | Höher | Niedriger | Unverändert | Summe in OP |
| --- | ---: | ---: | ---: | ---: |
| Ursprüngliche Reihenfolge | 0 | 0 | 303 | 500 000,04 |
| Nur die beiden oben genannten Zeilen vertauschen | 2 | 73 | 228 | 499 999,98 |
| Die Reihenfolge aller Aktivitätszeilen umkehren | 39 | 36 | 228 | 499 999,98 |
| Nach Monat sortieren, den ältesten zuerst | 42 | 33 | 228 | 500 000,02 |
| Die Reihenfolge nur innerhalb jedes Blocks aufeinanderfolgender Zeilen desselben Monats umkehren | 0 | 0 | 303 | 500 000,04 |
| Nur die Reihenfolge der Zeilen zu Softwarepaketen umkehren | 0 | 0 | 303 | 500 000,04 |

Vergleiche jede Zeile mit der Zeile für die ursprüngliche Reihenfolge. Zwei Versuche ergeben dieselbe Summe von 499 999,98. Bei vollständiger Umkehr beträgt die größte Änderung 459,11 OP. In allen Versuchen erfüllen dieselben Projekte die Voraussetzungen.

**Warum spielt die Reihenfolge hier eine Rolle?** Stell dir ein Rohr vor, das sich verzweigt. Der westliche Zweig hat das Gewicht 1. Für den östlichen Zweig gibt es zwei Messwerte, 1 und 3. Behalte den letzten Wert. Die Gewichte stehen jetzt im Verhältnis 3 zu 1. Liest du dieselben Notizen rückwärts, ergibt sich ein Verhältnis von 1 zu 1.

Die [Berechnung](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135) verwendet [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563). Taucht eine Verbindung zwischen denselben Punkten in derselben Richtung erneut auf, aktualisiert der [Graph](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html) ihr Gewicht. Nur positive Gewichte gehen in den Graphen ein. Ein Eintrag, den man weiter hinten in der Datei liest, kann zeitlich früher liegen. Bei der [Zuteilung](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74) wird ein festes Budget verteilt. Daher kann sich eine Änderung auch auf andere Projekte auswirken.

## Was würde die Schlussfolgerung ändern?

Nach der vollständigen Umkehr haben wir einen Versuch mit nur zwei Einträgen gemacht. Wir haben die Datei der Reihe nach durchgesehen und die erste Kombination aus Entwickler und Werkzeug ausgewählt, bei der der erste und der letzte Eintrag mit positivem Gewicht aus verschiedenen Monaten stammten. Nur diese beiden Einträge tauschten die Plätze. In einem separaten Versuch haben wir nur die [Toleranz für das Beenden der Berechnung](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html) von `1e-8` auf `1e-12` geändert. Dadurch änderten sich 6 Beträge um jeweils 0,01 OP.

Zwei getrennte Programme lieferten sowohl für die ursprünglichen Beträge als auch bei umgekehrter Reihenfolge aller Aktivitätszeilen übereinstimmende Ergebnisse. Beide stützten sich auf dieselbe Ausgangsmethode. Den Versuch mit zwei Einträgen haben wir erst danach gemacht. Diese Tests sagen nichts darüber aus, welche Absichten jemand hatte oder welche Reihenfolge die Gemeinschaft bevorzugt.

❓ Welche Reihenfolge ist für die Aufgabe wichtig? Kehre probeweise die Reihenfolge der Seiten eines Protokolls um und behalte die Datumsangaben bei. Ändere dann versuchsweise die Datumsangaben selbst. [Probiere aus, was bei einer fehlenden Seite passiert](missing.md).

[Offline-Beispiele](../../research/conditions/replay.test.ts) · [Berechnung auf Wunsch wiederholen](../../research/conditions/replay.ts) · [Wie das Verteilungsprogramm die Punktzahlen erhält](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

Im Stammverzeichnis des Projekts arbeitet `bun test ./research/conditions/replay.test.ts` mit erfundenen Daten. Mit Bun 1.3.14 lädt `bun run research/conditions/replay.ts --fetch` genau 7 vorab festgelegte öffentliche Datendateien herunter, prüft ihre digitalen Fingerabdrücke und gibt Summen und Anzahlen aus. In Feldern, deren Namen auf `Cents` enden, sind die Beträge in Hundertsteln eines OP angegeben.
