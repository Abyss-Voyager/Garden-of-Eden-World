# Wenn das erste Ergebnis eine spätere Prüfung nicht besteht

[📚 Leseweg](guide.md) · [English](../../governance/bounties/balance-check.md) · [🌐 15](../README.md)

↪ [Was haben wir zugesagt?](promise.md)

**🟡 Rechenbeispiel · 0.2** · [繁體中文](../../社區規則/尾款反例試算.md) · [Ursprünglicher Entwurf](contract.md) · [Sechs Prüfungen](matrix.md)

[Ordne die Belege zu](receipts.md) · Aus den Summen unten geht nicht hervor, ob sich der Empfänger geändert hat oder ob ein Beleg schon in einem anderen Kassenbuch verwendet wurde.

> **In der Kiste liegen noch 30. Jemand reicht eine bessere Lösung ein. Können wir noch einmal 100 zusagen?** Es fehlen 70. Die bessere Lösung bringt kein Geld in die Kiste zurück.

Diese Seite zeigt die Grenzen zweier Aussagen aus Version 0.1. Die einfache Rechnung setzt voraus, dass der Ausgang jeder Überweisung feststeht. Das Beispiel zur Rückerstattung geht davon aus, dass noch nichts ausgezahlt wurde. Beide Beispiele lassen offen, was nach einer erfolgreichen Anfechtung geschehen soll. Hier fließt kein Geld.

## 🟡 Verfolge den Weg des Geldes

Jede Zeile zeigt zu einem bestimmten Zeitpunkt **dieselben 100 Einheiten** desselben Vermögenswerts für dieselbe Prämie. Wir gehen davon aus, dass keine Gebühren anfallen und kein Geld zurückgeholt wird. Beginne mit der Zeile, in der bereits 70 ausgezahlt sind. Probiere jede Möglichkeit einzeln aus. Addiere niemals die Zeilen.

| Fall | Noch im Prämientopf | Ausgang der Überweisung unklar | Bei Einzelpersonen eingegangen | Im Gemeingut eingegangen | An Geldgeber zurückerstattet |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · 80 und 20 gehen ein | 100 | 0 | 0 | 0 | 0 |
| B · 70 erhalten | 30 | 0 | 70 | 0 | 0 |
| C · Die letzten 30 wurden gesendet. Der Status ist unklar. | 0 | 30 | 70 | 0 | 0 |
| D · Überweisung nachweislich fehlgeschlagen, 30 wieder im Topf verbucht | 30 | 0 | 70 | 0 | 0 |
| E · Eingang der letzten 30 bestätigt | 0 | 0 | 100 | 0 | 0 |
| F · Nach B wird das frühere Ergebnis verworfen | 30 | 0 | 70 | 0 | 0 |
| G · Wir beginnen bei A. Bis zum Abschluss erfüllt niemand die Voraussetzungen und es ist nichts mehr offen. | 0 | 0 | 0 | 0 | 100 |
| H · Wir beginnen bei A. Der anerkannte Anteil steht einer Person zu, die nachweislich keine Karte hat. Der Anteil ist im Gemeingut eingegangen. | 0 | 0 | 0 | 100 | 0 |

Addiere in jeder Zeile die fünf Spalten. Jede Einheit gehört in genau eine Spalte. In C bedeutet die Null, dass kein **weiteres** Geld zur Verteilung bereitsteht. Daraus geht nicht hervor, welchen Saldo die Wallet gerade anzeigt. Warte auf Belege, bevor du die Überweisung erneut versuchst oder Geld zurückerstattest. Ein fehlender Beleg allein beweist weder Erfolg noch Fehlschlag. D und E zeigen zwei mögliche Ausgänge von C.

Gleiche die Beträge für jede Kombination aus Prämie, Netzwerk und Vermögenswert getrennt ab. Selbst wenn in derselben Wallet 70 für eine andere Prämie bereitliegen, können sie diese Lücke nicht schließen. Prüfe bei jeder Überweisung Betrag und Ziel. Fließt später Geld zurück, erfasse es nach der Prüfung als eigenen Eingang und verknüpfe ihn mit der ursprünglichen Zahlung.

## 🟡 Gleiche Zahlen, andere Rechte

| Was hat sich nach B geändert? | Was können wir daraus schließen? | Was bleibt offen? |
| --- | --- | --- |
| Die Person, die das Problem gelöst hat, ist weiterhin berechtigt und das Ergebnis bleibt gültig. | Es sind noch 30 zu zahlen. Prüfe vor der Freigabe, ob der Ausgang einer Überweisung noch unklar ist. | Wer darf die Zahlung freigeben? |
| Die Belege für das erste Ergebnis halten der Prüfung nicht stand | Die 70 sind angekommen. Verknüpfe die Korrektur mit dem ursprünglichen Befund. Halte die restlichen 30 bis zur Klärung zurück. | Hat jemand Anspruch auf die 30? Wenn ja, wer? |
| Eine andere Lösung besteht die Prüfung | Ein neuer Anspruch auf 100 würde die verfügbaren 30 um 70 übersteigen. Erfasse den angemeldeten Anspruch getrennt von Prämien, für die bereits Mittel bereitstehen. | Zu klären ist, wie die bisherigen Bedingungen anzuwenden sind, ob sich Geld zurückholen lässt, wer Verluste trägt und woher gegebenenfalls neue Mittel kommen. |
| Eine Wallet ist verloren gegangen | Der Verlust des Zugangs allein beweist nicht, dass die Person keine Karte hat. Halte den Anteil zurück, solange die Berechtigung unklar ist. | Welches Datum entscheidet über die Berechtigung? Wie könnte der Zugang wiederhergestellt werden? |

**Unterscheide zwischen verfügbaren Mitteln, Ansprüchen und Entscheidungsbefugnissen.** Die Zahlung von 70 bleibt verzeichnet, selbst wenn die erste Lösung ihre Anerkennung verliert. Ein Anspruch kann auch dann bestehen, wenn die Mittel dafür fehlen. Diese Übung hebt keinen Anspruch auf, genehmigt keine zweite Zahlung, verpflichtet niemanden zur Rückzahlung und teilt die verbleibenden 30 nicht unter den Geldgebern auf. Das geschützte Gemeingut bleibt unberührt.

## 🟡 Beeinflusst jeder Einwand diese Zahlung?

Stell dir eine andere Aufgabe vor, bei der ebenfalls noch 30 ausstehen. Laut Testbedingung soll bis zum Morgengrauen Wasser ankommen, **sofern Strom vorhanden ist**. Alle können Belege vorlegen, auch Neulinge ohne Token.

| Belege | Auswirkung auf diesen Test | Aufgrund dieses Berichts zusätzlich gesperrter Betrag |
| --- | --- | ---: |
| Trotz Strom kam unter den vereinbarten Bedingungen die ganze Nacht kein Wasser an | Prüfe erneut, ob das Wasser angekommen ist. Halte den offenen Betrag bis zur Klärung zurück. | 30 |
| Während eines Stromausfalls kam kein Wasser an. Dieser Fall lag außerhalb der vereinbarten Bedingungen. | Halte als offene Frage fest, wie ausfallsicher die Versorgung ist. Der Bericht widerspricht der enger gefassten Zusage nicht. | 0 |
| Weitere Kopie eines bereits beantworteten Berichts ohne neue Belege | Verknüpfe die Kopie mit der früheren Entscheidung. Prüfe den Fall erneut, falls sich eine Bedingung oder eine Beobachtung geändert hat. | 0 |

Wird kein weiterer Betrag gesperrt, gibt das noch kein Geld frei. Frühere Sperren bleiben bestehen. Ist unklar, ob der Einwand für die Zahlung relevant ist, benenne die strittige Aussage und bitte um Prüfung. Halte fest, wer seit wann wartet, welche Belege fehlen und wann der Fall wieder geprüft wird. Der bloße Ablauf einer Wartefrist klärt die Beweislage nicht.

❓ Wer entscheidet, ob ein Einwand relevant ist? Wer kann diese Entscheidung anfechten? Bis wann muss eine Antwort vorliegen? Wie kann jemand ohne eigene Mittel während der Wartezeit mitmachen? Welche Risiken sollten die Geldgeber, die Person mit der Lösung oder andere Freiwillige tragen? Diese Fragen sind noch offen.

[Die Zahlen prüfen](../../governance/bounties/settlement-examples.csv) · [Einen weiteren Fall beisteuern](CONTRIBUTING.md)
