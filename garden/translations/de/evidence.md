# Was verrät eine Ernte von 12 Früchten nicht?

[📚 Leseweg](guide.md) · [English](../../research/outcomes/evidence.md) · [🌐 15](../README.md)

↪ [Geht es dem Obstgarten besser als gestern?](cycle.md)

**🟡 Rechenbeispiel** · [繁體中文](../../research/outcomes/還少什麼證據.md) · [Zwölf Früchte](harvest.md) · [Wassermodell](water.md)

> Wir haben gepflanzt, eine Leitung verlegt und Wasser herangetragen. Wir haben 12 Früchte geerntet. Wie viele wären es ohne die Leitung gewesen?

**Das haben wir nicht ausprobiert.** Versuche, die Frage allein anhand der Angaben oben zu beantworten. Vielleicht weiß es nicht einmal die Person, die das Obst angebaut hat. Mit einer Simulation kannst du verschiedene Möglichkeiten durchspielen. Um eine Aussage über einen bestimmten Obstgarten zu prüfen, suche nach vergleichbaren Aufzeichnungen, einer Parzelle für einen gefahrlosen Versuch oder einem gespeicherten Beispiel, das sich erneut durchspielen lässt. Findest du nichts davon, lass den Vergleich offen.

## Was würde helfen?

| Beobachtung | Was bleibt offen? |
| --- | --- |
| Alle drei Tätigkeiten zusammen ergaben 12 Früchte | Wie viele Früchte wären nach dem Anpflanzen mit jeder Bewässerungsmethode für sich möglich? |
| Auch mit Anpflanzen und der Leitung allein wurden 12 Früchte geerntet | Könnte auch das Herantragen von Wasser die Bewässerung sichern? |
| Im Vergleichsversuch mit ausschließlich herangetragenem Wasser wurden 6 Früchte geerntet | Würden beide Wege noch funktionieren, wenn das gemeinsame Ventil ausfiele? |

<details>
<summary>Was ist rechnerisch möglich?</summary>

🟡 Gehe davon aus, dass es ohne Anpflanzen keine Ernte gibt, dass Anpflanzen allein keine Früchte bringt und dass höchstens 12 Früchte geerntet werden können. Setze für jede der beiden Bewässerungsmethoden in Verbindung mit dem Anpflanzen einen unbekannten ganzzahligen Ertrag zwischen 0 und 12 an. Spiele die sechs möglichen Reihenfolgen durch, in denen die Tätigkeiten hinzukommen können. Berechne für jede Tätigkeit, wie viel sie im Durchschnitt zusätzlich einbringt.

| Versuche mit bekanntem Ergebnis | Mögliche Paare von Ertragswerten | Anpflanzen | Wasserleitung | Wassertragen |
| --- | ---: | ---: | ---: | ---: |
| Nur das vollständige Team | 169 | 4–8 | 0–6 | 0–6 |
| Sowohl das ganze Team als auch die Kombination aus Anpflanzen und Wasserleitung erzielen 12 Früchte | 13 | 6–8 | 2–6 | 0–2 |
| Zusätzlich ist bekannt, dass Anpflanzen und Wassertragen 6 Früchte ergeben | 1 | 7 | 4 | 1 |

Jede Spalte zeigt eine eigene Spanne. Die Höchstwerte lassen sich nicht alle zugleich beanspruchen. Jede mögliche Aufteilung ergibt insgesamt 12. Die Spannen beruhen auf den genannten Annahmen und können sich ändern, wenn du andere Annahmen triffst. Hier wird nicht vorgegeben, ob du die Mitte der Spanne, den kleinsten Wert oder den günstigsten Fall wählen sollst.

</details>

## Beziehe die Zeitangaben wieder ein

Eine andere Frage ist, ob mindestens einmal Wasser angekommen ist. In diesem Beispiel dauert eine Nacht sechs Zeiteinheiten. Jeder Zeitraum schließt seinen Anfang ein und sein Ende aus. Verwende vergleichbare, verlässliche Berichte, die sich auf denselben Wasserauslass, dieselbe Nacht und dieselbe Zeitmessung beziehen.

| Aufzeichnungen | Was lässt sich sagen? |
| --- | --- |
| Trocken von 0 bis 3 und von 4 bis 6 | Für die Zeit von 3 bis 4 fehlen Angaben. Ob Wasser ankam, ist unbekannt. |
| Trocken von 0 bis 3 und von 3 bis 6 | Die Berichte decken die ganze Nacht ab. Es kam kein Wasser an. |
| Für beide Nachthälften liegen die vollständigen Berichte von oben vor. Zusätzlich wurde zwischen 2 und 4 Wasser beobachtet. | Die Angaben widersprechen sich. Bewahre alle drei Berichte auf. |
| Trocken von 1 bis 3, Wasser beobachtet zwischen 2 und 3 und erneut zwischen 3 und 4 | Die erste Beobachtung ist strittig. Die spätere belegt weiterhin, dass Wasser angekommen ist. |

Ohne Zeitangaben kann das [ursprüngliche Modell](../../research/outcomes/orchard.ts) Teilberichte nicht zusammenführen. Das [Beispiel mit Zeitangaben](../../research/outcomes/window.ts) prüft, welchen Zeitraum sie gemeinsam abdecken. Ein Widerspruch muss auch dann untersucht werden, wenn eine andere Beobachtung weiterhin Bestand hat.

**Eine Beobachtung, zwei Fassungen.** Laut Protokoll war der Auslass von 2 bis 4 trocken. In einer Fassung heißt es, dass zwischen 1 und 4 Wasser beobachtet wurde. Eine spätere Fassung setzt dieselbe Beobachtung zwischen 2 und 5 an. Jede Fassung für sich könnte stimmen. Sollen beide zutreffen, muss die Beobachtung zwischen 2 und 4 liegen, also genau dann, als der Auslass trocken war. Bei zwei verschiedenen Beobachtungen könnte die eine davor und die andere danach liegen.

🟡 Bewahre für [den Vergleich](../../research/outcomes/versions.test.ts) beide Fassungen auf. Prüfe, ob sie sich auf dasselbe Ereignis beziehen, und markiere Änderungen zur Prüfung, bevor du anhand der Beobachtung Anteile vorschlägst. Ein größeres Zeitfenster allein klärt einen früheren Streit nicht. Ohne den früheren Eintrag kann der Test nicht erkennen, ob jemand das Zeitfenster erweitert hat.

## Bewahre den alten Beleg auf

🟡 In einem anderen Beispiel bringen Anpflanzen und Wasserleitung zusammen 8 Früchte hervor. Auch für weitere 4 ist das Anpflanzen nötig. Angenommen, für diese 4 genügt es, wenn einmal Wasser ankommt. Es kann aus einem Regenwassertank oder aus der Leitung kommen. Die Person, die gepflanzt hat, besitzt eine Karte. Die für die Wasserleitung zuständige Person hat nachweislich keine. Dieselben [Belege](../../research/outcomes/fruit-receipts.csv) weisen 8 für die Person aus, die gepflanzt hat, und 4 für das Gemeingut.

| Was verrät ein Versuch unter vergleichbaren Bedingungen mit abgedrehter Leitung über die übrigen 4? | Was folgt daraus unter diesen Annahmen? |
| --- | --- |
| Wasser kommt aus dem Tank | Die vorgeschlagene Aufteilung von 8 und 4 stimmt mit beiden Belegen überein. |
| Es kommt die ganze Nacht kein Wasser | Beide Parzellen sind auf die Leitung angewiesen. Bei einer Aufteilung von 6 und 6 hätte die Person, die gepflanzt hat, 2 zu viel bekommen und dem Gemeingut würden 2 fehlen. |
| Die entscheidende Beobachtung fehlt oder ist umstritten | Lass offen, wie die Ernte aufgeteilt werden sollte. Bewahre die Belege über die tatsächlichen Eingänge auf. |

In der zweiten Zeile ändert sich die Erklärung dafür, wie die Ernte zustande kam. Eine frühere Überweisung wird dadurch nicht rückgängig gemacht. ❓ Wer trägt den Fehlbetrag, wenn später aussagekräftigere Belege auftauchen?

## Ein kleiner Lesetest ohne Lösungsschlüssel

Lies eine Variante aus [der Fragentabelle](../../research/outcomes/replay/questions.tsv). Beurteile jeden Punkt einzeln. Verwende Y für stützende Belege, N für Gegenbelege, U für unzureichende Belege und C für widersprüchliche Belege. Nimm die beschriebenen Beobachtungen als gegeben an.

<details>
<summary>Sieh nach, was passiert ist</summary>

In vier getrennten KI-Sitzungen wurden jeweils 20 Punkte ohne Lösungsschlüssel beurteilt. Variante A diente als Ausgangspunkt. Variante B tauschte Englisch und Chinesisch in traditionellen Schriftzeichen gegeneinander aus. In Variante C waren die Rollenbezeichnungen für Neuling und Projektleitung vertauscht. Variante D ließ die Rollenbezeichnungen weg. Auch die Kennungen und die Reihenfolge änderten sich.

Alle [ersten Antworten](../../research/outcomes/replay/first-responses.tsv) stimmten mit dem [vorab erstellten Lösungsschlüssel](../../research/outcomes/replay/key.tsv) überein. Die drei Aufzeichnungen, die nur das Ergebnis des gesamten Teams zeigten, ließen weiterhin offen, wie hoch der Ertrag ohne die Leitung gewesen wäre. Eine einzige zusätzlich aufgeführte Parzelle, die kein Wasser mehr bekam, widerlegte die Behauptung, alle zuvor versorgten Parzellen seien weiterhin versorgt.

In allen Sitzungen kamen Modelle derselben Familie zum Einsatz. Manche Fragen wurden bewusst mehrmals gestellt. Diese 80 Urteile sagen uns weder, wie oft sich Menschen bei der Prüfung irren, noch, ob eine Regel für Belohnungen fair ist.

Der erste Lösungsschlüssel und die Antworten wurden zusammen in Git gespeichert. Aus Git allein geht nicht hervor, was zuerst geschrieben wurde. Bei einer [zweiten Übung](sheets.md) werden die Fragen und der Lösungsschlüssel gesondert festgehalten, bevor die Antworten eingeholt werden.

</details>

[Mögliche Ernten vergleichen](../../research/outcomes/alternatives.test.ts) · [Zeitfenster prüfen](../../research/outcomes/window.test.ts) · [Die erfassten Antworten erneut überprüfen](../../research/outcomes/replay.test.ts)

```sh
bun test ./research/outcomes
```
