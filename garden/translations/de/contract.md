# Ein zentraler Smart Contract für den Garten

[📚 Leseweg](guide.md) · [English](../../governance/core-contract.md) · [🌐 15](../README.md)

↪ [Was haben wir zugesagt?](promise.md) · [Zwei Stunden gebucht. Wie viel davon konntest du nutzen?](compute.md) · [Ein Werkzeug. Wie viele Probleme hat es gelöst?](one.md)

[🟡 Die Kurzformel setzt voraus, dass der Status aller Überweisungen geklärt ist. Ein eigenes Beispiel zeigt Geld auf dem Weg zum Empfänger.](balance.md)

**🟡 Diskussionsentwurf 0.1** · [繁體中文](../../社區規則/伊甸園核心智能合約草案.md) · [Prämie](bounty.md) · [Sechs Bäume](matrix.md) · [Kassenbuch](ledger.md)

> **Jemand hat bereits 70 von 100 Token erhalten. Wie hoch darf die nächste Zahlung sein?** Höchstens 30. Ist der Restbetrag strittig, zahle nichts weiter aus, bis der Streit geklärt ist.

Stell dir eine Kiste mit einem Schloss und einem Quittungsbuch vor. Die Kiste kann ihren Inhalt zählen. Ob Wasser im Obstgarten angekommen ist, muss trotzdem jemand prüfen. Dieses Dokument beschreibt einen möglichen Entwurf. Es wurden weder ein Smart Contract noch eine Wallet oder ein Token aktiviert und auch keine Zahlung ausgelöst.

## Wer macht was?

| Wo | Verantwortung | Was eine Auszahlung für sich allein nicht auslösen kann |
| --- | --- | --- |
| GitHub | Benenne das Problem, veröffentliche die Abnahmetests und bewahre den eingereichten Code-Stand auf. | Issues eröffnen, Änderungen hochladen oder Code zusammenführen. |
| Gemeinschaft und KI | Die Gemeinschaft legt vor Arbeitsbeginn fest, welche Belege ausreichen, wie der Nutzen gemessen wird und wie die Anteile verteilt werden. Die KI hilft dabei, Ergebnisse zu vergleichen und Einwände aus allen sechs Bäumen zu erkennen. | Eine Abstimmung, eine KI-Bewertung, die Zustimmung der Projektleitung oder eine Signatur ohne stützende Belege. |
| Zentraler Smart Contract | Prüfe die vereinbarten Bedingungen, die Genehmigung, die verfügbaren Mittel, die Anspruchsberechtigung und die noch nicht ausgezahlten Anteile. Erfasse die tatsächlichen Geldbewegungen. | Eine Zusage, eine weitere Kopie eines Belegs oder ein Countdown, der null erreicht. |

Ein [Smart Contract auf Ethereum](https://ethereum.org/en/developers/docs/smart-contracts/) braucht eine Transaktion, damit er ausgeführt wird. [Externe Daten](https://ethereum.org/en/developers/docs/oracles/) müssen ihm zugeführt werden. Wer einen Prüfbericht einreicht, stellt eine Behauptung auf, die der Smart Contract anhand seiner Regeln prüfen kann. Die Signatur zeigt, von wem die Behauptung stammt. Andere müssen den Test weiterhin wiederholen können.

**Führen hundert Pushes zu einem einzigen überprüften, nützlichen Ergebnis, gibt es dafür einen einzigen Ergebniseintrag.** Mehrere Personen können dazu beigetragen haben. Die Höhe ihrer Rechenkosten ändert nichts daran, wie viel ihnen angerechnet wird. Ein gescheiterter Versuch kann nur dann eine eigenständige Erkenntnis stützen, wenn er in einem eigenen Test eine andere Frage klärt.

## 🟡 Eine Prämie, zwei mögliche Ausgänge

Wer die Aufgabe stellt, zahlt 80 Token ein. Eine weitere Person zahlt 20 Token derselben Art ein. Wir gehen davon aus, dass keine Gebühren anfallen. Die Aufgabe besteht darin, in einem [Testkassenbuch](bounty.md) eine Zahlung an die falsche Person zu erkennen. **Die 130 gehören zu den Testdaten. Die Prämie beträgt 100.**

| Schritt | Was sich ändert | Noch im Prämientopf |
| --- | --- | ---: |
| `B-01` zu den Bedingungen `v1` eröffnen | Lege die Bedingungen und die Frist fest. Erst 80 sind eingegangen. Die zugesagten 20 werden gesondert erfasst. | 80 |
| Aufstocken | Die 20 gehen ein. Ordne beide Überweisungsbelege dieser einen Einzahlung zu. | 100 |
| Prüfung | Drei Issues beschreiben dieselbe Korrektur. Teste sowohl die richtigen als auch die fehlerhaften Zahlungen. Bewahre Einwände zusammen mit den Belegen auf. | 100 |
| A · `O-01` annehmen | In diesem Beispiel steht einer einzigen berechtigten Person für ihre Lösung der volle Anteil zu. Erfasse 100 als geschuldeten Betrag. | 100 |
| A · Teilbetrag auszahlen | Bestätige den Eingang von 70. Geht derselbe Beleg erneut ein, ändert sich nichts. | 30 |
| A · Ergebnis anfechten | Halte die strittigen 30 auch über die Frist hinaus zurück. Erst wenn die Anfechtung geklärt ist und der Anspruch weiterhin besteht, dürfen die letzten 30 ausgezahlt werden. | 30 → 0 |
| B · Alternativ erfüllt kein Ergebnis die Anforderungen | Gehe wieder von der Zeile zur Prüfung aus. Die Frist läuft ab, ohne dass ein Ergebnis angenommen wurde. Es steht keine Prüfung aus, keine Anfechtung ist offen und bei keiner Zahlung ist der Verbleib unklar. Erstatte den ursprünglichen Geldgebern ihre jeweiligen Einzahlungen von 80 und 20. | 100 → 0 |

A und B sind Alternativen. Sobald ein Anteil für ein angenommenes Ergebnis reserviert ist, darf er nicht allein wegen des Fristablaufs zurückerstattet werden. Eine bestätigte Überweisung bleibt im Kassenbuch verzeichnet, auch wenn später neue Belege hinzukommen.

## 🟡 Acht Aufgaben für dieselbe Kiste

| Aufgabe | Was zu prüfen ist |
| --- | --- |
| 1 · Token sperren | Bestimme Prämie, Bedingungen, Vermögenswert, Netzwerk und Geldgeber. Zähle jede tatsächlich eingegangene Einzahlung nur einmal. Lege für jeden Prämientopf genau eine Stelle fest, die auszahlen darf. |
| 2 · Berechtigung prüfen | Für persönliche Belohnungen ist eine nicht übertragbare Identitätskarte (SBT) erforderlich. Halte den Anteil zurück, solange der Kartenstatus ungeklärt ist. Steht fest, dass die betreffende Person keine Karte hat, fließt ihr Anteil ins geschützte Gemeingut. Die Projektleitung darf ihn dort nicht entnehmen. |
| 3 · Buch führen | Erfasse Zusagen, geschuldete Beträge, Geld auf dem Überweisungsweg und bestätigte Zahlungseingänge getrennt. Ordne jeder Überweisung ihre Herkunft und ihr Ziel zu. |
| 4 · Anteile zuweisen | Wende das veröffentlichte Verfahren auf die anerkannten Beiträge an. Die Summe aller Anteile darf den Inhalt des Prämientopfs nicht übersteigen. Ein anderer Name oder ein neuer Beleg begründet keinen weiteren Anteil für dieselbe Arbeit. |
| 5 · Auszahlen | Zahle nur genehmigte, unstrittige und noch offene Anteile an das jeweils vereinbarte Ziel aus. Schlägt eine Überweisung fehl, bleibt der Betrag geschuldet. Ist der Eingang ungewiss, reserviere den Betrag und gleiche die Belege vor jedem erneuten Versuch ab. |
| 6 · Doppelte Inanspruchnahme verhindern | Prüfe den Restbetrag jedes Anteils und die nur einmal gültige Genehmigung. Führe die Zahlung und ihre Erfassung in einem einzigen Vorgang aus. Auch bei korrekter Gesamtsumme kann eine Zahlung an die falsche Person gegangen sein. |
| 7 · Zurückerstatten | Nutze die ursprünglichen Einzahlungsbelege. Dieselben Einheiten dürfen niemals sowohl ausgezahlt als auch zurückerstattet werden. Gleiche jede Rückerstattung einzeln ab. |
| 8 · Token beim freiwilligen Umtausch aus dem Verkehr ziehen | Reserviere die ausgewählten Einheiten gesondert. Verbrenne sie nur für bestätigte Lieferungen im Rahmen eines separat finanzierten Angebots. Bei einer Prämienzahlung wechseln vorhandene Token lediglich den Besitzer. |

**Für jede Prämie und jeden Vermögenswert** entspricht der eingegangene Betrag der Summe aus den noch im Topf liegenden Mitteln, den bestätigten persönlichen Auszahlungen, den Überweisungen ins Gemeingut und den Rückerstattungen. Offene Verpflichtungen sind bis zur Begleichung in den zurückgehaltenen Mitteln enthalten. Prüfe neben der Gesamtsumme auch jeden einzelnen Empfänger. Addiere keine Verpflichtung zum Kassenbestand.

<details>
<summary>Was muss die nächste Person bei der Prüfung reproduzieren können?</summary>

Bewahre den Stand des Quellcodes, die Tests, Eingaben, Ergebnisse, Gegenbeispiele und Verknüpfungen zwischen gleichwertigen Einreichungen auf. Verknüpfe die Prüfung mit der Prämie, der Version und dem digitalen Fingerabdruck der Bedingungen, dem Ergebnis, den Beitragsanteilen, der Prüfbefugnis und dem Stand etwaiger Streitfälle. Prüfe vor der Abrechnung, ob die Entscheidung noch gültig ist. Eine neue Entscheidung verweist auf diejenige, die sie ersetzt.

Eine Genehmigung nennt Netzwerk, Smart Contract, Prämie, Bedingungen, Ergebnis, Anteil, Empfänger, Vermögenswert, Betrag, Ablaufzeitpunkt und eindeutige Genehmigungs-ID. Ein Beleg nennt das Netzwerk, die Transaktion und die einzelne Überweisung. Zwei Überweisungen innerhalb einer Transaktion können unterschiedliche Vorgänge sein. Zwei unterschiedlich benannte Lösungen können gleichwertig sein. Um das zu klären, braucht es Belege und eine Prüfung außerhalb des Smart Contracts.

Speichere Zuordnungen zu realen Personen, geheime Daten und private Belege weder in Git noch auf öffentlichen Blockchains. Verwende hier fiktive Kennungen. Ein künftiger Entwurf könnte eine gewöhnliche Wallet vorsehen. Der Besitz einer Wallet allein belegt nicht eindeutig die Identität eines Menschen.

[Fünf mögliche Integrationen](components.md) zeigen weitere Wege, Belege bereitzustellen oder eine Prämie abzurechnen. Übernimmt ein Allo-Pool die Auszahlung, erfasst der zentrale Smart Contract diese Abrechnung und kann dasselbe Geld nicht noch einmal überweisen. Für dieses Gedankenspiel ist keine der fünf Integrationen erforderlich.

</details>

## 🟡 Was bleibt getrennt?

- Die Projektleitung kann über frei verfügbare Projektmittel entscheiden. Das [Kassenbuch des Projekts](ledger.md) unterscheidet eine freiwillige Schenkung von einem bereits geschuldeten Betrag. Die Projektleitung darf weder gesperrte Prämien an sich nehmen noch dem Gemeingut etwas entnehmen.
- Ob für überprüfte Beiträge aus der Anfangsphase Governance-Token ausgegeben werden sollen, müsste gesondert entschieden werden. Ohne nützliches Ergebnis gibt es für den Aufwand allein keine Token. Eine spätere Förderung begründet nicht automatisch eine zweite Belohnung.
- Nachdem du für deine Lösung 100 erhalten hast, behältst du im gesonderten [Umtauschbeispiel](bounty.md) 50 und bietest 30 für 15 U sowie 20 für zwei Stunden GPU-Nutzung an. U steht hier für USDT. Treffen nur die 15 U ein und ist die Stornierung der Gerätebuchung bestätigt, verbrenne 30 und behalte 70. Solange der Auftrag ungeklärt ist, bleiben die dafür vorgesehenen Token reserviert. Das Beispiel setzt weder einen festen Preis noch eine garantierte Einlösung oder eine Entnahme aus dem Gemeingut voraus.

## ❓ Was vor einer Umsetzung zu klären wäre

Wer darf Ergebnisse und Kartenstatus bestätigen, Entscheidungen anfechten, Konflikte lösen oder eine Zahlung aussetzen? Wie lange dürfen Mittel gesperrt bleiben? Was geschieht, wenn eine Wallet verloren geht oder nach der Zahlung ein Fehler auffällt? Welche Blockchain, Vermögenswerte, Gebühren, Rundungsregeln, Ausgabegrenzen, Sicherheiten und Befugnisse für spätere Änderungen würde die Gemeinschaft akzeptieren?

[Reiche ein Gegenbeispiel in deiner Sprache ein](CONTRIBUTING.md)
