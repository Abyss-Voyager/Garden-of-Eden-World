# Was haben wir zugesagt?

[📚 Leseweg](guide.md) · [English](../../governance/bounties/promise.md) · [🌐 15](../README.md)

**🟡 Zwei Übungen auf dem Papier** · [繁體中文](../../社區規則/當初答應多少.md) · [Grundentwurf](contract.md) · [Acht mögliche Ausgänge](balance.md)

## Im Kassenbuch steht 5. Auf dem Beleg steht 5.

Öffne die [ursprüngliche Zeile](../../research/conditions/eight.csv#L8) zu `S4`. Decke den geschuldeten Betrag ab. Laut Beleg sind 5 eingegangen. Das Kassenbuch ordnet diesem Auftrag 5 zu. Ist der Auftrag vollständig bezahlt?

| Angabe in der früheren Fassung | Geschuldeter Betrag in der Kopie | Eingegangen und zugeordnet | Differenz in der Kopie | Differenz zur früheren Fassung |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10 | 5 | 5 | 5 |
| 10 | 5 | 5 | 0 | 5 |

In der letzten Zeile wurde eine einzige Zelle geändert. Der Beleg stimmt weiterhin mit der Zahlung überein. Geändert hat sich die Zusage.

Die [dreizehn früheren Anteile](../../research/conditions/agreed-shares.csv) stammen aus den acht Beispielen der gespeicherten Fassung. Der [Vergleich](../../research/conditions/receipts.test.ts) prüft die ursprüngliche Liste einschließlich der Anteile, die auf beiden späteren Blättern fehlen. Er kann auch erkennen, wenn jemand den Empfänger oder die Herkunft des Geldes in beiden Kopien ändert. Schon die alte Tabelle war nur ein Rechenbeispiel. Eine Kopie ihrer ersten sechs Spalten belegt weder eine Zustimmung noch einen Geldfluss oder die Genehmigung einer Änderung.

## In der Kasse liegen 30. Wer hat Anspruch darauf?

Beginne eine eigene Übung mit einem Pool von 100. Wähle einen Buchstaben. Suche dieselbe Auftragsnummer in den [Anweisungen](../../governance/bounties/examples/orders.csv), bei den [Geldbewegungen](../../governance/bounties/examples/movements.csv) und beim [Status für diesen Fall](../../governance/bounties/examples/snapshots.csv). Prüfe die zugehörige Zeile in der [Übersicht](../../governance/bounties/settlement-examples.csv). Lies immer erst den Status, bevor du eine Zahlung als eingegangen wertest.

| Fall | Zurückgehalten | Zahlungseingang ungewiss | Bestätigter Eingang bei der Person, die das Problem gelöst hat | Was ist noch wichtig? |
| --- | ---: | ---: | ---: | --- |
| B | 30 | 0 | 70 | Es gibt keinen Eintrag darüber, dass die letzten 30 überwiesen wurden. |
| C | 0 | 30 | 70 | Wir brauchen noch einen Beleg für den Zahlungseingang. |
| D | 30 | 0 | 70 | Der letzte Versuch ist fehlgeschlagen. Die 30 sind hier wieder verbucht. |
| F | 30 | 0 | 70 | Die frühere Entscheidung wurde aufgehoben. Der ursprüngliche Beleg bleibt gültig. |

Bei B, D und F sind die Summen gleich. Nur im [Fallverlauf](balance.md) steht, welche Entscheidung sich geändert hat. Fehlt bei einem abgeschlossenen Fall die letzte Geldbewegung, können ebenfalls die Zahlen von B herauskommen.

Die [Prüfung auf dem Papier](../../research/outcomes/box.test.ts) erfasst alle acht Fälle. Sie vergleicht die Version der Bedingungen, das Netzwerk, den Vermögenswert, die Herkunft, das Ziel, den Betrag, die Befugnis und die Kennung der Geldbewegung. Bei Rückerstattungen führt sie die 80 und die 20 jeweils auf die zugehörige Einzahlung zurück. In diesem Beispiel zahlt nur der Pool aus. Eine andere Komponente kann die Zahlung auslesen, ohne erneut auszuzahlen.

## Was fehlt noch?

Beide Übungen nutzen gemeinsam erstellte fiktive Einträge. Die neue Tabelle beschreibt mögliche Anweisungen. Sie enthält weder Unterschriften noch Nachweise der Zustimmung. Für einen echten Vergleich bräuchte man die vor Arbeitsbeginn gespeicherte ursprüngliche Vereinbarung samt Änderungen und Genehmigungen, eine datierte Prüfung des Ergebnisses und der Anspruchsberechtigung sowie einen gesonderten Nachweis aller Geldbewegungen im selben Bereich. Speichere private Unterlagen nicht in Git.

❓ Wenn sich zwei Fassungen widersprechen, wer kann dann zeigen, welche an diesem Tag galt? Welche Hilfe kann die wartende Person in der Zwischenzeit in Anspruch nehmen? [Probiere die Übung zum Gemeingut aus.](access.md)

## 🟡 Zwei Uhren und zwei Stationen

**Wann hat sich die Beleglage geändert?** Ordne denselben Beleg einmal vor und einmal nach einer Prüfung ein. Am Ende jeder Zeile sind 100 eingegangen.

| Reihenfolge der Ereignisse | Was der Beleg nachweist | Was die Prüfung ändert |
| --- | --- | --- |
| Erst gingen 70 ein, dann 30. Danach wurde das Ergebnis aufgehoben. | 100 sind eingegangen | Die Entscheidung änderte sich später. Halte beide Datumsangaben fest. |
| Erst gingen 70 ein, dann wurde das Ergebnis aufgehoben. Danach gingen 30 ein. | 100 sind eingegangen | In diesem Beispiel wurden die letzten 30 trotz der geänderten Entscheidung überwiesen. Bewahre auch diesen Beleg auf. |

Hier nehmen wir an, dass Zahlung und Beleg in denselben Schritt fallen. Kam nur der Beleg verspätet an, brauchen wir für denselben Schluss die Zeitpunkte der Freigabe und der Übermittlung des Zahlungsauftrags. Aus einem späteren Einspruch geht nicht hervor, was die absendende Person zuvor wusste.

**Wo ist das Geld angekommen?** Ein Unterstützer überweist 20 an eine Zwischenstelle. Diese überweist 20 an den Pool. Nur der Eingang im Pool kommt zu den ursprünglichen 80 hinzu. Damit enthält der Pool 100. Um den Beitrag dem Unterstützer anzurechnen, brauchen wir zusätzlich Belege, die beide Geldbewegungen miteinander verknüpfen. Gleiche Beträge allein reichen dafür nicht aus.

| Was der Pool tatsächlich verzeichnet hat | Gesamteingang im Pool | Was zu prüfen ist |
| --- | ---: | --- |
| Kein bestätigter Eingang nach den ersten 80 | 80 | Hat die Zwischenstelle das Geld überwiesen? |
| Zwei Kopien des Belegs für denselben bestätigten Eingang von 20 | 100 | Zähle die Geldbewegung nur einmal. |
| Zwei getrennte bestätigte Eingänge von je 20 | 120 | Bewahre beide auf. Wie viel davon gehört zu dieser Vereinbarung? |

Die [zusätzlichen Prüfungen](../../research/outcomes/box.test.ts) gleichen fiktive Prüfverläufe, einmalig nutzbare Genehmigungen und die ursprüngliche Obergrenze von 100 mit den Einträgen im Kassenbuch ab. Sie markieren eine vorgeschlagene Zahlung auf Grundlage einer aufgehobenen Entscheidung und eine mehrfach verwendete Genehmigung. Sie prüfen die beiden Teilstrecken der Überweisung getrennt. In den Übungen gibt es nur einen Pool, einen Anteil und keine Gebühren. Die Übungen bestätigen weder die Herkunft eines Eintrags noch zeigen sie, wie sich ein echter Dienst verhält. Auch der Umgang mit einer zusätzlichen Einzahlung bleibt offen.
