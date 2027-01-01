# Was eine Summe verbergen kann

[📚 Leseweg](guide.md) · [English](../../research/conditions/cross-check.md) · [🌐 15](../README.md)

↪ [Kann sich der Anteil von jemandem ändern, wenn zwei Zeilen die Plätze tauschen?](replay.md)

[繁體中文](../../research/conditions/總數少說了什麼.md) · [Der erste Vergleich](recount.md) · [Quellen zur Studie](catalog.md)

**Ein gemeldetes Problem weniger und mehr Geld. Kann eine einzige fehlende Zeile beides erklären?**

## 1 · Zähle die gemeldeten Probleme und die Prämienangebote getrennt

In der Geldspalte werden die angebotenen Beträge addiert. „Bezahlt“ ist eine Kennzeichnung, die die Forschungsgruppe einem gemeldeten Problem (Issue) zuweist. Die Tabelle enthält keine Zahlungsbelege.

| Bountysource-Einträge | Issues | Prämien | Angebotener Betrag in USD |
| --- | ---: | ---: | ---: |
| Geschlossen und bezahlt | 1 508 | 2 402 | 218 624 |
| Bei der Prüfung offen | 1 308 | 2 125 | 146 435 |
| Geschlossen und unbezahlt | 692 | ? | 41 856 |
| Summe der drei Gruppen | 3 508 | ? | 406 915 |
| Studie, Tabelle 2 | 3 509 | 5 445 | 406 425 |

<details>
<summary>Lassen sich beide Summen in Einklang bringen?</summary>

Wir haben in der [Datendatei](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) jedes Issue nur einmal gezählt. Dazu haben wir `I_B_cnt` und `I_B_total_value` nach `Label` gruppiert. Das deckt nur die ersten beiden Zeilen ab. Die dritte beruht auf [Abbildung 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) und [Abschnitt 8.1](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12).

Zusammen ergeben die drei Gruppen gegenüber [Tabelle 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) **ein Issue weniger und 490 Dollar mehr**. Ein einziges zusätzliches Issue mit einem Betrag von null oder mehr kann beide Differenzen nicht zugleich ausgleichen. Für eine Gruppe fehlen uns die einzelnen Zeilen. Auch der Abgleich der Versionen fehlt. Zu einem Issue kann es auch eine zweite Prämie geben.

</details>

## 2 · Könnte die Differenz von 0,04 durch Rundung entstanden sein?

Die [303 angezeigten Fördervorschläge](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) ergeben zusammen 500 000,04 OP. Das [Budget](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79) beträgt 500 000 OP. In 220 Zeilen steht null, in 8 steht der Höchstbetrag von 25 000 und in 75 ein anderer positiver Betrag. Das [Verteilungsprogramm](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78) rundet standardmäßig jede Zeile auf zwei Nachkommastellen. Der [aufrufende Programmteil](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89) übernimmt diese Einstellung.

🟡 Stell dir drei verschiedene Listen mit den Beträgen unmittelbar vor der Rundung vor. Geh von den angezeigten Beträgen aus. Ändere nur die ersten paar der 75 Beträge in der Reihenfolge der Datei. Jede erfundene Liste ergibt vor der Rundung insgesamt 500 000.

| Was abzuziehen ist | Nach der Rundung | Zeilen, die von der Anzeige abweichen |
| --- | ---: | ---: |
| Je 0,001 in 40 Zeilen | 500 000,04 | 0 |
| Je 0,004 in 10 Zeilen | 500 000,04 | 0 |
| Je 0,01 in 4 Zeilen | 500 000,00 | 4 |

Zwei der erfundenen Listen ergeben nach der Rundung genau die angezeigten Werte in jeder Zeile. Das ist eine mögliche Erklärung. Aus den [Dateien für die Anzeige](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241) allein lassen sich weder die früheren Beträge noch der genaue Programmlauf, der sie erzeugt hat, noch die tatsächlich erhaltenen Zahlungen ablesen.

🟡 **Was wäre, wenn die Summe vor der Rundung anders gewesen wäre?** In den ersten drei Versuchen ziehen wir bewusst insgesamt 0,04 ab. Erhöhe oder senke nun jeden der 75 Beträge in Tausendstelschritten um höchstens 0,004. Lass alle anderen Zeilen unverändert. Zur selben Anzeige passen **601 verschiedene Summen** von 499 999,740 bis 500 000,340. Addierst du zum Beispiel jeweils 0,004 zu 10 der 75 Beträge, ergibt sich vor der Rundung eine Summe von 500 000,08. Wir haben jede Summe in diesem begrenzten Bereich geprüft. Welche Listen das Verteilungsverfahren tatsächlich erzeugen könnte, bleibt offen.

## 3 · Erfüllte derselbe Haushalt alle drei Bedingungen?

🟡 In einem zweiten Obstgarten werden Zugang, Zeitpunkt und Qualität der Wasserversorgung geprüft. Im Osten und im Westen gibt es gleich viele Parzellen.

| Ort | Zugang | Zeitpunkt | Qualität | Niedrigster Wert in dieser Zeile |
| --- | ---: | ---: | ---: | ---: |
| Osten | 90% | 60% | 90% | 60% |
| Westen | 60% | 90% | 90% | 60% |
| Zuerst den Durchschnitt je Spalte gebildet | 75% | 75% | 90% | 75% |

Nimm zuerst den niedrigsten Wert jeder Zeile und bilde dann den Durchschnitt der beiden Werte. Du erhältst **60%**. Bilde zuerst den Durchschnitt jeder Spalte und nimm dann den niedrigsten dieser Werte. Du erhältst **75%**. Keines der beiden Ergebnisse verrät, welche Parzellen alle drei Bedingungen erfüllt haben.

Laut [Tabelle 2 einer weiteren Trinkwasserstudie](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/) machten 25 von 27 Erhebungen Angaben zu allen drei Kriterien. Bei zwei fehlten Angaben zur Verfügbarkeit. In jeder dieser 25 Zeilen lag der niedrigste landesweite Wert über dem Schätzwert auf Haushaltsebene. Die veröffentlichten Schätzwerte unterschieden sich um 0,9 bis 20 Prozentpunkte. In 9 Zeilen waren sogar die Stichproben für die beiden Schätzungen unterschiedlich groß.

Wir haben die veröffentlichten Werte verglichen. Die [Studie](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/) gewichtet die Umfragedaten. Wir haben weder die zusammengefassten Schätzwerte neu berechnet noch die statistische Signifikanz geprüft oder daraus abgeleitet, wer in [der gesonderten indischen Erhebung](recount.md) Zugang zu Trinkwasser hatte.

## So prüfst du die Zahlen selbst

Im Code des Verteilungsprogramms ist zu sehen, an welcher Stelle gerundet wird. Die folgende Prüfung mit öffentlichen Daten verwendet die veröffentlichten Ergebnisse und Einstellungen. Sie führt das Verteilungsprogramm nicht aus. Die Offline-Tests verwenden erfundene Zeilen und aus der Studie übernommene Zahlen.

Führe im Stammverzeichnis des Projekts `bun test ./research/conditions/cross-check.test.ts` für die [Offline-Beispiele](../../research/conditions/cross-check.test.ts) aus. Die optionale [Prüfung mit öffentlichen Daten](../../research/conditions/cross-check.ts) liest vier Dateien über das Netzwerk ein. Sie prüft die drei Eingabedateien in den festgelegten Versionen und die ausgewählten Zahlen aus der Erhebungstabelle. Die zitierten Zahlen aus der Prämienstudie müssen noch auf der jeweiligen Originalseite überprüft werden.

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ Wenn du einen weiteren Nachweis anfordern könntest, würdest du die Liste der Issues, die Beträge vor der Rundung oder die Beobachtungen für jede einzelne Parzelle wählen? Welche Frage würde dieser Nachweis klären?
