# Stimmt die Zahlung und ist der Restbetrag null?

[🌱 Kompost · Prüfung durch den Gartenbesitzer steht aus](../../compost/README.md) · [🟠 D · Nur ausgewählte Fälle](../../compost/inbox/2026-12-31/review.md#d)

[📚 Leseweg](guide.md) · [English](../../research/conditions/recount.md) · [🌐 15](../README.md)

**🟡 Rechne die Beispiele nach** · [繁體中文](../../research/conditions/重算.md) · [Hauptstudie](study.md) · [Quellen](catalog.md)

Eine Rate von 5 geht ein. Zugesagt waren 10. Die richtige Person hat die richtige Rate erhalten. Noch sind 5 offen. Welche Frage beantwortet die prüfende Person?

## Decke alle Spalten bis auf eine ab

Decke in den [acht kleinen Beispielen](../../research/conditions/eight.csv) alles außer den Spalten für den Fall und die Transaktion ab. Markiere innerhalb eines Falls jede mehrfach vorkommende Transaktionskennung, selbst wenn die beiden Zeilen unterschiedliche Geldbewegungen betreffen. Decke die übrige Tabelle wieder auf, bevor du beurteilst, wie gut diese einfache Methode funktioniert. Jeder Fall steht für sich und betrifft genau ein Netzwerk und eine Einheit. Beide Zuordnungen in S1 sind genehmigt. Steht derselbe eingegangene Betrag mehrfach da, handelt es sich um dieselbe Geldbewegung, wenn Transaktion und Position übereinstimmen.

| Beispiel | Was ist passiert? | Kennung mehrfach vergeben? |
| --- | --- | --- |
| S1 | Eine Person erhält 30, wie genehmigt aufgeteilt in 10 und 20 | Ja |
| S2 | Zwei Geldbewegungen in einer Transaktion | Ja |
| S3 | Zwei unabhängige Zahlungen | Nein |
| S4 | Die ersten 5 von 10 erhalten | Nein |
| S5 | In zwei Kassenbüchern werden jeweils die vollen 30 angerechnet | Ja |
| S6 | Dieselbe Zuordnung von 5 steht zweimal im Kassenbuch | Ja |
| S7 | Empfänger bei zwei verschiedenen Kennungen vertauscht | Nein |
| S8 | Falscher Geldtopf | Nein |

| Fragestellung | Fehlalarme unter den korrekten Fällen | Übersehene Fälle unter allen Fällen mit Prüfbedarf |
| --- | ---: | ---: |
| S1–S8 · Ist diese Rate korrekt erfasst? | 2/4 | 2/4 |
| Dieselben Einträge · Muss der Anteil noch geprüft werden, etwa weil zu wenig gezahlt wurde? | 2/3 | 3/5 |
| [Frühere Fälle A–V](../../governance/bounties/examples/matches.csv) · Nutze die vorhandenen Markierungen für Übereinstimmungen | 3/7 | 8/15 |

Zwischen den ersten beiden Zeilen wechselt nur S4 die Kategorie. Im [älteren Test](../../research/outcomes/ledger.test.ts) gilt der noch nicht vollständig ausgezahlte Anteil in L als offen. In D sind die Empfänger unter derselben Kennung vertauscht, in S7 unter zwei verschiedenen. Bei T stimmen die Angaben überein, doch von einem belegten Zahlungseingang sind noch 20 nicht zugeordnet. Prüfe solche Restbeträge gesondert. Die Beispiele wurden gezielt ausgewählt. Aus den hier berechneten Anteilen lassen sich keine tatsächlichen Fehlerquoten ableiten.

## Was die Zahlen belegen können

| Prüfung | Ergebnis | Grenze |
| --- | --- | --- |
| Dieselben 100 Parzellen, drei Tests, je 95 Parzellen bestehen den jeweiligen Test | Zwischen 85 und 95 Parzellen bestehen alle drei Tests. Höchstens 15 verschiedene Parzellen fallen bei mindestens einem Test durch. | Eine Liste der jeweils durchgefallenen Parzellen zeigt, welcher Fall vorliegt. |
| [Vertrag von 1957, Art. 148(2)](https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX%3A11957E%2FTXT#page=126) | Bei Stimmgewichten von 2, 4, 4, 4, 1, 2 und einer Schwelle von 12 gibt die Stimme mit dem geringsten Gewicht in 0 von 720 möglichen Reihenfolgen den Ausschlag. Müssen zusätzlich vier Mitglieder zustimmen, sind es 12 von 720. | Das sind historische Abstimmungsregeln. |
| [Indien, Tabelle 6](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=54) | Alle 35 angegebenen Mindestwerte stimmen. In 6 Zeilen ist der Wert für die Regelmäßigkeit am niedrigsten, in 19 der für die Qualität und in 10 der für die Menge. Es gibt keine Gleichstände. | Die Zeile für das ganze Land ist mitgezählt. [Aus den Messwerten](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=52) geht nicht hervor, welche Haushalte alle drei Bedingungen erfüllen. |
| [Optimism, 303 Vorschläge](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) | Ohne Verknüpfungen zu Softwarepaketen haben 37 Vorschläge einen positiven Förderbetrag und 210 den Wert null. Mit Verknüpfungen sind es 46 mit positivem Wert und 10 mit dem Wert null. Die Summe von 500 000,04 steht einem [Budget von 500 000](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml) gegenüber. | Es liegen keine Zahlungsbelege vor. Die Differenz von 0,04 ist ungeklärt. |
| [Kennzeichnungen für Prämien](https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) | 1 508 + 1 308 = 2 816 verschiedene IDs. Mit den [692 aus Abbildung 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) kommst du auf 3 508. | [Tabelle 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) nennt 3 509. Aus der Differenz allein lässt sich weder die Ursache ablesen noch die fehlende ID bestimmen. |

<details>
<summary>So kannst du die Zahlen nachrechnen</summary>

Führe die Befehle mit Bun im Stammverzeichnis des Repositorys aus. Der erste Befehl verwendet lokale Beispiele. Der zweite prüft die Kopien der beiden Optimism-Dateien und der Issue-Tabelle auf den festgelegten Versionsstand, bevor er sie als Daten einliest. Er führt keinen heruntergeladenen Code aus.

```sh
bun test ./research/conditions ./research/outcomes/ledger.test.ts
bun run research/conditions/recount.ts --fetch
```

Speichere für die Tabelle zur Wasserversorgung den verlinkten Landesbericht als `report.pdf` und nutze das Programm von Poppler zum Auslesen von Text. Lies Seite 54 der PDF-Datei, in der Druckfassung Seite 38. Das [Leseprogramm](../../research/conditions/recount.ts) prüft die vier Zahlenspalten in ihrer ursprünglichen Reihenfolge. Vergleiche bei abweichendem Layout die Angaben mit der Quelle.

```sh
pdftotext -f 54 -l 54 -layout report.pdf - | bun run research/conditions/recount.ts --table6
```

</details>

❓ Wo könnte trotz eines korrekten Schritts noch ein Teil der ursprünglichen Zusage offen sein?

## Prüfe den Beleg, bevor du einen Restbetrag als unbezahlt einstufst

🟡 In beiden Beispielen sind 10 zugesagt und im Kassenbuch sind 5 zugeordnet. Zieh zum Vergleich ein zweites Blatt heran.

| Bestätigter Zahlungseingang | Zugesagter Betrag minus zugeordneter Betrag | Belegter Eingang minus zugeordneter Betrag |
| ---: | ---: | ---: |
| 5 | 5 | 0 |
| 10 | 5 | 5 |

Im Kassenbuch ist die Lücke beide Male gleich groß. Im zweiten Beispiel kämen nach einer weiteren Überweisung von 5 insgesamt 15 zusammen. Frag nach, zu welchem Anspruch die noch nicht zugeordneten 5 gehören. Allein aus einem Teileintrag lässt sich nicht ablesen, wie viel noch zu überweisen ist.

Auf dem [zweiten Blatt](../../research/conditions/receipts.csv) stehen für jedes der acht Beispiele die Geldbewegung, der Stand der Bestätigung und die erlaubten Verwendungszwecke. Die [Tests](../../research/conditions/receipts.test.ts) vergleichen die Blätter und ändern dann eine einzelne Angabe. Zählst du in S6 beide identischen Zeilen, bleibt auf keiner Seite ein Restbetrag. Die Warnung vor einer Doppelzählung bleibt aber bestehen. Zählst du nur eine Zeile, bleiben auf jeder Seite 5 übrig. Bei beiden Lesarten muss noch etwas geklärt werden. Keine von beiden gibt eine Zahlung frei.

Beim gesonderten Vergleich der früheren Fälle A–V bleiben G und O ungeklärt, weil die Bestätigung oder der Beleg fehlt. Gilt L als korrekte Teilzahlung, löst dieselbe einfache Methode 3 Fehlalarme unter 8 korrekten Fällen aus und übersieht 5 von 12 prüfbedürftigen Fällen. Beide Tabellen sind erfunden und stammen von derselben Person. Fehlt eine Zeile in beiden Tabellen, kann sie völlig unbemerkt bleiben. Bei einer echten Prüfung müsste eine unabhängige Quelle die Zahlungseingänge für denselben Bereich belegen.

[Prüfe eine weitere Spalte.](compare.md) Könnte ein einziges fehlendes Issue den Unterschied zwischen den beiden Summen erklären? Können unterschiedliche Listen zur selben Anzeige führen? Hat derselbe Haushalt alle Bedingungen erfüllt?
