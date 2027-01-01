# Zwei Stunden gebucht. Wie viel davon konntest du nutzen?

[📚 Leseweg](guide.md) · [English](../../governance/bounties/compute.md) · [🌐 15](../README.md)

**🟡 Eine Übung auf dem Papier** · [繁體中文](../../社區規則/算力借到了嗎.md) · [Prämie](bounty.md) · [Grundentwurf](contract.md)

> In diesen Beispielen gibt erst eine bestätigte Stornierung die ungenutzten Token wieder frei. Sind 15 U eingegangen und ist der Auftrag für die Gerätenutzung noch ungeklärt, sind 50 Token verfügbar, 20 reserviert und 30 verbrannt.

Die Person, die das Problem gelöst hat, erhielt bereits 100 Token für ein geprüftes Ergebnis. Hier setzen wir nach dieser Auszahlung an. Behalte 50. Reserviere 30 für 15 U und 20 für 120 Minuten auf einem bestimmten Grafikprozessor (GPU). U steht hier für USDT. Anbieter und Sponsor bieten die Ressourcen getrennt an. Keine der beiden Ressourcen stammt aus dem geschützten Gemeingut. In dieser Übung werden weder Token ausgegeben noch Aufträge erteilt, Preise festgesetzt oder Garantien gegeben.

## Gleicher Bestand, unterschiedliche Möglichkeiten

| Fall | Was ist passiert? | Verfügbar | Reserviert | Verbrannt |
| --- | --- | ---: | ---: | ---: |
| A | Beide Aufträge erfüllt | 50 | 0 | 50 |
| B | Die Zahlung in U ist eingegangen. Der Auftrag für die GPU-Nutzung wurde storniert. | 70 | 0 | 30 |
| C | Die Zahlung in U ist eingegangen. Der Auftrag für die GPU-Nutzung ist noch offen. | 50 | 20 | 30 |
| D | Die Zahlung in U ist eingegangen. Bei einem einzigen Auftrag liegen Beobachtungen nur für 60 von 120 Minuten vor. | 50 | 20 | 30 |
| E | Die Zahlung in U ist eingegangen. Von zwei getrennt gebuchten Stunden ist die erste bestätigt. Die zweite ist noch offen. | 50 | 10 | 40 |
| F | Wie in E, die zweite Stunde wurde jedoch storniert | 60 | 0 | 40 |
| G | Beide Aufträge storniert | 100 | 0 | 0 |
| H | Beide Aufträge offen | 50 | 50 | 0 |
| I | Die Zahlung in U ist eingegangen. Die Prüfung der gemeldeten 120 Minuten steht noch aus. | 50 | 20 | 30 |

**Könntest du für ein neues Problem 70 anbieten?** Vergleiche B und C. In beiden Fällen sind noch 70 Token vorhanden. Wenn du in C alle 70 anbietest, sagst du dieselben 20 zweimal zu.

🟡 Gehe die [Auftragseinträge](../../governance/bounties/examples/resource-orders.csv) für jeden Buchstaben einzeln durch. Bei D und E gelten von Anfang an unterschiedliche Bedingungen. Bei D gibt es einen Auftrag über 120 Minuten. Bei E und F sind es zwei unabhängige Aufträge über je 60 Minuten. Solange ein Auftrag offen ist, bleibt in diesem Beispiel der volle Betrag reserviert. Eine Stornierung bedeutet hier, dass die Freigabe bestätigt wurde und für diesen Auftrag nichts geliefert wurde. Bei einer bestätigten Lieferung wurden in dieser Übung auch die entsprechenden Token bereits verbrannt.

Bei den [Offline-Prüfungen](../../research/outcomes/resource-orders.test.ts) ergeben verfügbare, reservierte und verbrannte Token zusammen immer 100 Token. Ein Fragezeichen bedeutet, dass kein Messwert vorliegt. Ein Strich bedeutet, dass ein Beleg fehlt. Jeder Fall steht für sich. Die Prüfungen gehen von einem Beleg je abgeschlossenem Auftrag aus. Sie belegen keine tatsächliche Nutzung und klären nicht, wer eine Lieferung bestätigen darf.

## Was war die Aufgabe?

🟡 **Vergleiche für dieselbe Stunde die Angaben zum Gerät und zur Übungsaufgabe.** Ein Neuling konnte ohne Gerät nicht mit einer Übungsaufgabe beginnen. Nun zeigt das Geräteprotokoll 60 Minuten an. Decke die letzte Spalte ab und versuche, die drei Fälle zu unterscheiden.

| Geräteprotokoll | Was wurde zugesagt? | Was hat die lernende Person festgehalten? |
| --- | --- | --- |
| 60 Minuten | Die erste Übung abschließen | Dieselbe Übung läuft jetzt bis zum Ende und die Ausgabe besteht die vereinbarte Prüfung. |
| 60 Minuten | Die erste Übung abschließen | Die Übung bricht weiterhin beim selben Schritt ab. |
| 60 Minuten | Die erste Übung abschließen | Es wurde kein Ergebnis erfasst. |

Die drei Beobachtungen lassen unterschiedliche Schlüsse über die Aufgabe zu. In allen drei Fällen könnte der Geräteanbieter eine gesonderte Zusage über den Zugang erfüllt haben. Verknüpfe die beiden Einträge. Schütze die persönlichen Angaben der lernenden Person. Zähle eine erfolgreich abgeschlossene Übung nur einmal.

| Zusage | Was würde uns die Prüfung erleichtern? |
| --- | --- |
| Ein Problem beheben | Wiederhole den zuvor fehlgeschlagenen Test. Mehr Rechenzeit erhöht den angerechneten Beitrag nicht. |
| Ein Gerät für eine Stunde zur alleinigen Nutzung bereitstellen | Prüfe Gerät, Zeitraum, Zugang und weitere Buchungen. Eine zweite Buchung zur alleinigen Nutzung desselben Geräts in derselben Stunde widerspricht der ersten. |
| Eine vereinbarte Aufgabe abschließen | Prüfe die vorgegebene Ausgabe. Die Zeitangabe allein reicht dafür nicht aus. |

Nach Vereinbarung können sich mehrere Personen ein Gerät teilen. Zwei Kennungen für dasselbe Gerät belegen keine zwei Stunden alleiniger Nutzung. [NVIDIA](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html) erklärt, warum zusätzliche Anfragen bei zeitlich geteilter Nutzung keine proportional höhere Rechenleistung garantieren. [Slurm](https://slurm.schedmd.com/gres.html) beschreibt eine Konfiguration, in der die GPU-Auslastung von MIG-Geräten nicht aufgezeichnet wird. Fehlt ein Messwert, kann die Nutzung ungeklärt bleiben. [Akash](https://akash.network/docs/learn/core-concepts/deployments/) unterscheidet zwischen dem Abschluss eines Mietvertrags, der Übermittlung der Aufgabenbeschreibung und dem Start der Container. Hier war keiner dieser Dienste angebunden.

❓ Galt die Zusage dem Zugang, der tatsächlichen Nutzung oder einer abgeschlossenen Aufgabe? Was würde zählen, wenn die Arbeit auf halbem Weg abbricht? Wer darf eine Reservierung wann freigeben? [Probiere die gemeinsame Werkstatt aus.](access.md)
