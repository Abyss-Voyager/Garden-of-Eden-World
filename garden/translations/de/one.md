# Ein Werkzeug. Wie viele Probleme hat es gelöst?

[🌱 Kompost · Prüfung durch den Gartenbesitzer steht aus](../../compost/README.md) · [🔴 C · Ein Gegenbeispiel fehlt](../../compost/inbox/2026-12-31/review.md#c)

[📚 Leseweg](guide.md) · [English](../../research/outcomes/one.md) · [🌐 15](../README.md)

↪ [Kann eine einzige fehlende Seite die Antwort ändern?](missing.md)

🟡 [Versuch dich an der Aufgabe mit Belohnung](bounty.md) · [Sechs Bäume](matrix.md) · [Prüfe den Entwurf](contract.md)

**Drei Berichte beschreiben dieselbe Korrektur. Jemand schickt sie immer wieder ein. Wie viele Ergebnisse kannst du belegen?**

<details>
<summary>Prüfe deine Antworten</summary>

Die Berichte allein reichen nicht aus. Wenn du nachweisen kannst, dass die Korrektur ein Problem gelöst hat, zählt das als **1** Ergebnis. Derselbe Beleg bringt bei erneuter Einsendung **0** weitere Ergebnisse.

</details>

✏️ Heb eine Zeile für morgen auf. Ich hatte ＿＿ erwartet. Ich habe ＿＿ gesehen. Der Hinweis, der mich umgestimmt hat, war ＿＿.

[Notiz aufbewahren](note.md) · [Kannst du alle 70 Marken ausgeben?](reserved.md) · [🧭 Zurück zum Leitfaden](guide.md)

## Zwei vorab vereinbarte Fragen

💰 **Wer hat den falschen Betrag erhalten?** [Die beiden zugesagten Beträge](../../governance/developer-rewards/ledger/entries.csv) sind 30 und 100. Lass eine korrekte Zahlung unverändert. Wenn die beiden Personen 60 und 70 erhalten, zeige beides auf. Die erste Person hat 30 zu viel erhalten, die zweite 30 zu wenig. Die zugesagten und die ausgezahlten Beträge ergeben jeweils 130.

🧾 **Wurde derselbe Beleg zweimal demselben Anteil zugeordnet?** Folge den [Beispielen auf dem Papier](receipts.md). Markiere M und Q zur Nachprüfung. Akzeptiere C, denn die Aufteilung war genehmigt. Akzeptiere E und F, denn es sind getrennte Überweisungen mit derselben Transaktionskennung.

## Finde heraus, was verloren ging

| Versuch | 💰 | 🧾 | Belegte Ergebnisse |
| --- | --- | --- | ---: |
| T | ❌ | ❌ | 0 |
| P | ✅ | ❌ | 1 |
| S | ✅ | ❌ | 1 |
| R | ❌ | ✅ | 1 |
| B | ✅ | ✅ | 2 |

T prüft nur die Summe. P prüft auch den Betrag pro Person. S schlägt bei jeder wiederholten Transaktionskennung Alarm und löst daher bei C, E und F Fehlalarme aus. R erkennt, wenn ein Beleg demselben Anteil zweimal zugeordnet wurde, prüft bei den Beträgen aber nur die Summe. B besteht beide Testreihen.

**Du ersetzt P durch R. Bleibt dir das erste Ergebnis erhalten?**

<details>
<summary>Umdrehen und Antwort ansehen</summary>

P und R belegen jeweils ein Ergebnis. Bei R kommt die Belegprüfung hinzu und die Prüfung der Beträge pro Person fällt weg. Wenn du die Berichte aus beiden Versuchen zusammenlegst, belegt das noch nicht, dass eine einzige Version beides kann. Beim Wechsel von P zu B kommt nur die Belegprüfung hinzu.

</details>

## Wiederhole dieselbe Korrektur

Trage für einen Bericht 100 Wiederholungen ein. P belegt weiterhin ein Ergebnis und T bleibt bei null. Wir haben in einem Test nur die Anzahl der Wiederholungen geändert. Verschickt haben wir nichts.

Verdecke bei B das Ergebnis eines vorgeschriebenen Beispiels. Die zugehörige Frage bleibt offen. Zeigst du im selben Versuch widersprüchliche Beobachtungen zu diesem Beispiel, bleibt die Antwort umstritten, selbst bei sehr vielen Wiederholungen. Lass das andere Ergebnis sichtbar.

[Probiere die Prüfungen aus](../../research/outcomes/ledger.test.ts) · [Sieh dir die Zählweise an](../../research/outcomes/one-result.ts)

Wir gehen in diesen Beispielen davon aus, dass eine prüfende Person jeden Bericht bereits einer Frage, einer Version und einem Test zugeordnet hat. Die Beispiele decken nur diese sieben Prüfungen ab. ❓ Wer stimmt zu, dass eine neue Frage tatsächlich eine andere ist? Mehrere Personen können zu einem Ergebnis beitragen. Die Zahlen legen weder fest, wem wie viel Anerkennung gebührt, noch lösen sie Zahlungen aus.

```sh
bun test ./research/outcomes/ledger.test.ts
```

## Versuch es mit einer anderen Frage

Nimm an, dieselbe Person prüft zuerst P, dann R und dann B. Zählst du nach jedem Schritt die verschiedenen Fragen, deren Prüfung bis dahin mindestens einmal bestanden wurde, kommst du auf 1, dann 2, dann 2. Bei B wird der Betrag pro Person wieder geprüft. Wenn zwischendurch Nachweise fehlen, hat das eine andere Bedeutung als eine nicht bestandene Prüfung.

Ändere nun versuchsweise die Vereinbarung auf dem Papier. Verlange jedes Mal eine Warnung, wenn sich eine Transaktionskennung wiederholt. Lass die Ausgaben von T, P, S, R und B unverändert. Ihre Punktzahlen sind jetzt der Reihe nach 0, 1, 2, 0 und 1. S prüft die Beträge pro Person genauso wie P. Nur die Warnung zu Belegen hängt allein von der Transaktionskennung ab.

**Unser eigener Test hat einen Haken.** In allen fünf Beispielen mit Belegen wiederholt sich eine Kennung. Bei der neuen Frage würde sogar eine Alarmanlage, die ständig ertönt, den Test bestehen. Probiere [Beispiel I](../../governance/bounties/examples/matches.csv) aus. Hier kommen zwei verschiedene Kennungen vor. Der Alarm sollte stumm bleiben.

Kehre zur ursprünglichen Frage zurück. Ändere in Q die beiden Einträge von jeweils 5 auf 6 und 4. Die Summe bleibt 10. Ein Werkzeug, das nach identischen Zeilen sucht, übersieht dieses Paar jetzt. Derselbe Beleg ist weiterhin zweimal demselben Anteil zugeordnet. Finde den Grund heraus, bevor du Schlüsse ziehst. Zwei Einträge von jeweils 6 würden zudem den vereinbarten Betrag von 10 überschreiten.
