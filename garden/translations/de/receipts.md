# Kann ein einziger Beleg zeigen, dass zwei Zusagen erfüllt wurden?

[📚 Leseweg](guide.md) · [English](../../governance/bounties/receipt-check.md) · [🌐 15](../README.md)

↪ [Zwei Prüfungen mit Papier und Stift](desk.md)

**🟡 Übung zum Zahlungsabgleich** · [繁體中文](../../社區規則/一張收據兩本帳.md) · [Prämie](balance.md) · [Kassenbuch des Projekts](ledger.md)

> Einer Kartografin stehen 30 aus einem Projekt und weitere 30 aus einer Prämie zu. In beiden Kassenbüchern steht ein Häkchen. Die Kartografin hat einen einzigen Beleg über 30. **Wo sind die anderen 30?**

Schau dir die drei kleinen Tabellen an. Die Beispiele verwenden eine neue, fiktive Einheit. Das oben verlinkte Kassenbuch und die Prämie sind eigenständige Übungen. Alle Zahlungen und Identitäten hier sind erfunden.

| Schau hier nach | Frage |
| --- | --- |
| [Zusagen](../../governance/bounties/examples/obligations.csv) | Um welches Kassenbuch und welchen Anteil geht es? Welcher Topf, welches Netzwerk, welcher Vermögenswert, welche Person und welcher Betrag wurden vereinbart? |
| [Überweisungen](../../governance/bounties/examples/transfers.csv) | Welche Zahlung ist tatsächlich angekommen? In diesem Beispiel lässt sich jede Überweisung anhand des Netzwerks, der Transaktion und ihrer Position innerhalb der Transaktion bestimmen. |
| [Vorgeschlagene Zuordnungen](../../governance/bounties/examples/matches.csv) | Wie viel von jeder Überweisung wird in welchem Kassenbuch angerechnet? Prüfe alle Zeilen mit demselben Buchstaben zusammen. |

## 🟡 Beginne mit B und probiere dann C aus

| Fall | Was in den beiden Einträgen steht | Was sich belegen lässt |
| --- | --- | --- |
| A | Das Projekt und der Prämientopf zahlen jeweils 30 | Zwei Überweisungen, jeweils aus dem richtigen Topf. Insgesamt 60. |
| B | Beide Kassenbücher rechnen dieselben 30 an | Beide Einträge verweisen auf dieselbe Zahlung von 30 aus der gesperrten Prämie. Keiner belegt eine Zahlung aus dem Projekt. |
| C | Auf zwei Projektaufgaben entfallen 10 und 20 aus derselben Zahlung von 30 | Die Summe stimmt. Für beide Anteile sind derselbe Topf und derselbe Empfänger vorgesehen. Das Beispiel setzt voraus, dass die Aufteilung genehmigt ist. |
| D | Beide Einträge zeigen 30, aber die Empfänger wurden vertauscht | Sowohl die Gesamtsumme als auch die Summe für jede einzelne Person stimmen weiterhin. Die beiden Zahlungsverweise führen zu den falschen Personen. |
| Q | Dieselben 5 werden zweimal auf einen Anteil von 10 angerechnet | Die Summe passt. Die doppelte Zuordnung muss trotzdem überprüft werden. |

Zähle jede Überweisung über alle Kassenbücher hinweg nur einmal. Vergleiche zunächst die Summe der zugeordneten Beträge mit dem tatsächlichen Zahlungseingang. Gleiche dann den Betrag für jeden Anteil mit der jeweiligen Vereinbarung ab. Fasse in dieser Übung alle Beträge für dieselbe Kombination aus Überweisung und Anteil in einem Eintrag zusammen. Teilzahlungen müssen erkennbar bleiben. Erfasse Vermögenswert, Netzwerk, Herkunft der Mittel sowie vorgesehenen und tatsächlichen Empfänger getrennt. Übereinstimmende Beträge belegen keine Genehmigung.

<details>
<summary>Probiere die übrigen Fälle aus</summary>

- E und F zeigen, wie sich zwei Überweisungen innerhalb einer Transaktion und zwei Netzwerke mit derselben Transaktionskennung unterscheiden lassen.
- G ist noch ungeklärt. H verwendet einen anderen Vermögenswert. Bei I gibt es für einen Anteil zwei getrennte Belege.
- Bei J wird einem Anteil zu viel zugerechnet. Bei K wird mehr zugeordnet, als der Beleg ausweist. Bei L bleibt ein Teil des Anteils offen.
- Bei M wird eine vollständige Zuordnung wiederholt. N verwendet ein anderes Netzwerk. Bei O fehlt ein Beleg. Bei P stammt das Geld aus dem falschen Topf.

- Bei R sind zwei Prämien vertauscht, die denselben Vermögenswert verwenden. Die Rechnung geht für jeden Beleg auf, doch das Geld kommt aus dem falschen Topf. S hält beide Töpfe auseinander.
- Bei T wird einem Anteil von 10 ein Teil eines Belegs über 30 zugeordnet. Der Anteil ist damit gedeckt. Erst der Abgleich mit der gesonderten Belegliste zeigt, dass der Verbleib von 20 noch ungeklärt ist.
- Bei U wird das Geld einer Prämie zweimal angerechnet, während ein zweiter Beleg unberücksichtigt bleibt. In V sehen beide Berichte für sich genommen korrekt aus. Erst zusammen zeigen sie, dass dieselben 30 zweimal beansprucht wurden.

**Prüfe in beide Richtungen.** Beginne einmal bei den Zusagen und einmal bei einer unabhängig beschafften Überweisungsliste, die denselben Bereich abdeckt. Die beiden Prüfungen können zu unterschiedlichen Ergebnissen kommen. Bleibt ein Restbetrag übrig, braucht es dafür eine Erklärung. Eine neue Prämie ist damit noch nicht genehmigt.

Selbst wenn alles übereinstimmt, gilt das Ergebnis nur für die vorgelegten Zeilen. Fehlt ein Kassenbuch oder führt jemand dieselbe Überweisung unter einer zweiten Kennung auf, vergleiche unabhängige Aufzeichnungen, bevor du dich auf das Ergebnis verlässt. Fehlt eine verlässliche Kennung, lass die Zuordnung offen.

</details>

## 🟡 Vertausche jetzt die Namen im älteren Beispiel

Lass die [ursprünglichen Einträge](../../governance/developer-rewards/ledger/entries.csv) unverändert. Stell dir vor, du vertauschst nur die Empfänger in `L11` und `L12`.

| Empfänger | Anspruch | Ursprüngliche Zahlung | Nach dem Tausch |
| --- | ---: | ---: | --- |
| Person, die das Problem gefunden hat | 30 | 30 | 70 erhalten, 40 zu viel |
| Person, die die Karte verbessert hat | 100 | 70 | 30 erhalten, 70 zu wenig |

Unter dem Strich fehlen weiterhin 30. Eine Person hat jetzt 70 zu wenig erhalten, die andere 40 zu viel. Die Überzahlung an die eine Person gleicht den Fehlbetrag der anderen nicht aus. Die beiden Einträge dokumentieren Zahlungen von insgesamt 100. Der [gesonderte Test für ein Prüfprogramm](bounty.md) vergleicht zwei Verteilungen mit einer Gesamtsumme von jeweils 130.

Die [Offline-Prüfungen](../../research/outcomes/ledger.test.ts) lesen die fiktiven Zeilen ein und spielen den Tausch im Arbeitsspeicher durch. Sie können nicht belegen, dass eine Überweisung tatsächlich stattgefunden hat. Dafür werden weder Wallets noch Schlüssel, Netzwerke oder Zahlungsdienste verwendet.

```sh
bun test ./research/outcomes/ledger.test.ts
```

❓ Welche unabhängigen Aufzeichnungen könnten ein fehlendes Kassenbuch aufdecken, ohne dass im gemeinsamen Kassenbuch die Identität der Beteiligten offengelegt wird?
