# Prämien und Einsatzmöglichkeiten für den Governance-Token

[📚 Leseweg](guide.md) · [English](../../governance/bounties/README.md) · [🌐 15](../README.md)

↪ [Zwei Stunden gebucht. Wie viel davon konntest du nutzen?](compute.md) · [Ein Werkzeug. Wie viele Probleme hat es gelöst?](one.md)

**Diskussionsentwurf 0.1** · [繁體中文](../../社區規則/懸賞機制與治理代幣草案.md) · [Mitbestimmung mit sechs Bäumen](matrix.md) · [Prämien für Entwicklungsarbeit](work.md) · [Beispiel für ein Kassenbuch](ledger.md)

🟡 KI-Vorschlag oder fiktives Beispiel · ❓ Offene Frage. Mit diesem Entwurf werden keine Token ausgegeben, keine Smart Contracts bereitgestellt und keine Zahlungen genehmigt.

[Wie Drips Wave, Drips, EAS, Allo und UMA zusammenarbeiten könnten](components.md) · Mit Prüfungen für Signaturen und Zahlungen.

[Zentraler Smart Contract](contract.md) · Spiele die letzte Zahlung und die alternative Rückerstattung durch.

> **Ich kann meine eigenen Governance-Token als Prämie für die Lösung eines Problems ausloben, das ich selbst nicht lösen kann. Wenn du es löst, kannst du diese Token für deine nächste Frage ausloben.**

## 🎯 Wann gilt ein Problem als gelöst?

Die Gemeinschaft bespricht zunächst öffentlich, welche Kriterien für die Abnahme gelten, wie der Wert gemessen wird und wie die Prämien verteilt werden. **Wenn hundert Pushes ein einziges überprüfbares Ergebnis liefern, gibt es dafür einen einzigen Eintrag im Beitragsnachweis.** Für Aktivität allein gibt es keine Token. Wer eine Lösung erarbeitet, kümmert sich selbst um die eigenen Rechenkosten. Höhere oder niedrigere Ausgaben ändern nichts daran, wie viel der Person angerechnet wird.

🟡 Nimm zwei vereinbarte Anteile aus dem [Beispiel für ein Kassenbuch](ledger.md). Ändere die Zahlungen in einer Kopie und teste, ob ein Prüfprogramm den Fehler erkennt.

| Test | Für das Finden des Problems stehen der Person 30 zu | Für die Verbesserung der Karte stehen der Person 100 zu | Was sollte das Prüfprogramm melden? |
| --- | ---: | ---: | --- |
| Korrekte Zahlungen | 30 erhalten | 100 erhalten | Insgesamt 130. Beide haben ihren Anteil erhalten. |
| Falsch verteilte Zahlungen | 60 erhalten | 70 erhalten | Wieder insgesamt 130. Eine Person hat 30 zu viel erhalten, der anderen stehen noch 30 zu. |

Wer nur die Summe prüft, übersieht den Fehler im zweiten Fall. Das Prüfprogramm soll beide Abweichungen erkennen und im ersten Fall keinen Alarm auslösen. Drei Issues, die dieselbe Korrektur beschreiben, ergeben nach wie vor nur ein Ergebnis. Ob das Programm auch doppelt erfasste Zahlungen erkennt, muss ein eigener Test zeigen.

## 🟡 So funktioniert eine Prämie

| Phase | Was geschieht mit den Token und den Belegen? |
| --- | --- |
| 📣 Veröffentlichen | Erstelle ein GitHub-Issue mit der Problembeschreibung, Beispielen für die Abnahme, der Version des Regelwerks, der Frist und der Prämie. Wer die Aufgabe stellt, sperrt dafür eigene Token. Andere können die Prämie aufstocken. Erfasse jede Einzahlung einzeln. |
| 🧩 Ausprobieren | Alle können sich der Herausforderung stellen. Reiche einen Vorher-Nachher-Vergleich, Belege für einen reproduzierbaren Test und eine Aufstellung der Beiträge aller Beteiligten ein. Wer an einer Lösung arbeitet, muss die ausgelobte Prämie nicht mitfinanzieren. |
| 🔬 Prüfen | Wiederhole den Test zu den bei Arbeitsbeginn veröffentlichten Bedingungen. Prüfe das Ergebnis und achte auf doppelte Ansprüche. Stelle fest, wer mitgewirkt hat, und prüfe die Anteile und die Berechtigung. Alle können ein Gegenbeispiel einreichen. Das Zusammenführen von Code allein gibt keine Token frei. |
| ⚖️ Anfechten | Bewahre widersprüchliche Belege auf und halte den betroffenen Betrag während der Prüfung zurück. Solange über einen Anspruch noch nicht entschieden ist, darf der Fristablauf keine Rückerstattung auslösen. |
| 🍎 Akzeptieren | Verteile die gesperrte Prämie nach dem jeweiligen Beitrag. Alle, die das Problem gemeinsam gelöst haben, teilen sich diese Prämie. Halte für jede Person fest, wie viel ihr zusteht, wie viel sie erhalten hat und wie viel noch offen ist. Zahle bei einer Nachzahlung nur den Restbetrag aus. |
| 🔓 Fristablauf | Ist die Frist abgelaufen, ohne dass ein Ergebnis angenommen wurde, eine Prüfung aussteht oder ein Streitfall offen ist, erstatte die ungenutzten Einzahlungen den Personen, die sie jeweils geleistet haben. |

**Gesperrte Token** sind noch vorhanden und warten auf Prüfung, Freigabe oder Rückgabe. **Verbrannte Token** sind dauerhaft aus dem Umlauf genommen. Bei der Auszahlung der Prämie gehen vorhandene Token von den Geldgebern an diejenigen, die das Problem gelöst haben. Für dieselbe Arbeit werden keine zusätzlichen Token geprägt.

Für eine persönliche Belohnung brauchst du eine nicht übertragbare Identitätskarte (SBT). Steht fest, dass die Person, der ein Anteil zusteht, keine Karte hat, fließt dieser Anteil ins [Gemeingut](shade.md). Auch die Projektleitung darf dem Gemeingut nichts entnehmen. 🟡 Solange die Berechtigung ungeklärt ist, halte den Anteil zurück. Erfasse Zahlungen, Anerkennung und gemeinsam genutzte Ressourcen getrennt.

## 🪙 Wozu könnte der Governance-Token noch dienen?

Die Idee für den Governance-Token entstand aus dem Gedanken des Gemeinguts. Wer früh mitwirkt, könnte schon vor der ersten Förderung Token für überprüfte Ergebnisse erhalten. Jede Person entscheidet selbst, ob sie ihre Token behält. Wechseln Token den Besitzer, bleibt der Arbeitsnachweis bei der Person, die die Arbeit geleistet hat. Für einen Token findet sich womöglich kein Käufer. Projekteinnahmen garantieren keine persönliche Auszahlung.

| 🟡 Verwendungszweck | Was könnten wir versuchen? |
| --- | --- |
| Prämien | Lobe Token für die Lösung eines Problems aus oder beteilige dich mit anderen an einer Prämie für dieselbe Frage. |
| Wissenschaftliche Prüfung | Gib eine Wiederholungsstudie, eine Prüfung des Werts eines Datensatzes oder die Suche nach Gegenbeispielen in Auftrag. Die Widerlegung einer Behauptung kann eine Frage klären. Die Wiederholung eines bereits gesicherten Ergebnisses ergänzt die vorhandenen Belege. |
| Mitbestimmung | Schlage vor, was die Gemeinschaft als Nächstes unterstützen sollte. Token-Guthaben beweisen nicht, dass eine Behauptung stimmt. Auch wer neu ist und keine Token hat, kann sie infrage stellen. |
| Verknüpfung mit einer nicht übertragbaren Karte | Ordne reproduzierbare Ergebnisse, ihren Geltungsbereich und ihre späteren Auswirkungen der Person zu, die dazu beigetragen hat. Erkunde, wie das bei der Auswahl der Prüfenden helfen könnte. Mit einem Token kauft man nicht das Fachwissen anderer. |
| Gegen U oder Rechenleistung einlösen | Wenn jemand gesondert Geld oder Rechenzeit zusagt, könnten die Inhaber ihre Token behalten oder einen Teil davon gegen die angebotenen Ressourcen eintauschen. |

## 🟡 Spiel es mit 100 Token durch

Angenommen, du hast eine Karte und bekommst für deine Lösung 100 Token. Ein Sponsor stellt gesondert U bereit (in diesem Beispiel USDT). Ein Anbieter stellt Rechenzeit auf einem bestimmten GPU-Modell in Aussicht. Beide Ressourcen stammen aus Quellen außerhalb des Gemeinguts. Die folgenden Zahlen dienen nur als Beispiel. Weder die Umtauschkurse noch die Verfügbarkeit sind garantiert.

| Wahl | Dafür vorgesehene Token | Was du für deine Lösung erhältst |
| --- | ---: | --- |
| Behalten oder eine weitere Prämie ausloben | 50 | 50 Token behalten |
| 10 Token gegen 5 U eintauschen | 30 | 15 U erhalten |
| 10 Token gegen 1 GPU-Stunde eintauschen | 20 | 2 GPU-Stunden nutzen |

> In diesen Beispielen gibt erst eine bestätigte Stornierung die ungenutzten Token wieder frei. Sind 15 U eingegangen und ist der Auftrag für die Gerätenutzung noch ungeklärt, sind 50 Token verfügbar, 20 reserviert und 30 verbrannt.

**Behalte 50 Token und verbrenne 50 erst nach der Lieferung.** Jeder Token kann nur einmal eingesetzt werden. Bekommst du 15 U, aber keine Rechenleistung, verbrenne nur 30 und behalte 70. Bekommst du weder das eine noch das andere, behalte alle 100. Erfasse Token, U, technische Daten der Hardware und tatsächliche Nutzung getrennt im Kassenbuch.

## ❓ Offene Fragen

- Welche Belege reichen aus? Wie sollte die Gemeinschaft konkurrierende Lösungen, das Aufdecken eines Problems und die unabhängige Überprüfung würdigen? Wer kann einen Streitfall entscheiden, ohne die eigene Arbeit zu prüfen?
- Wer darf wie viele Token ausgeben? Wie entstehen Mitbestimmungsrechte, wie lassen sie sich übertragen und wann erlöschen sie? Welche Rolle sollten frühere Beiträge, der Besitz von Token oder andere Bedingungen nach einer Übertragung bei künftigen Belohnungen spielen?
- Wer stellt U und Rechenleistung bereit? Wie sollte die Gemeinschaft die Bedingungen festlegen, Teillieferungen handhaben und überprüfen, dass dieselben Ressourcen nicht doppelt versprochen wurden?

[Garten Eden](README.md) · [So reichst du ein Gegenbeispiel ein](CONTRIBUTING.md)
