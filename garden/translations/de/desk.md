# Zwei Prüfungen mit Papier und Stift

[📚 Leseweg](guide.md) · [English](../../research/outcomes/desk.md) · [🌐 15](../README.md)

↪ [Kann eine einzige fehlende Seite die Antwort ändern?](missing.md) · [Ein anderer Obstgarten, ein kurzer Ausdruck](other.md)

🟡 Fiktive Fälle · [繁體中文](../../research/outcomes/核對兩張紙.md) · [Hinterlasse eine Notiz](note.md)

## 1. Decke Liste B ab

Eine Person hat Wasser gebracht und sich damit 4 der [12 Früchte](harvest.md) verdient. In Liste A ist für diese Person keine Karte eingetragen. In Liste B hat noch niemand nachgesehen. **Dürfen die 4 Früchte schon an die Gemeinschaft gehen?**

<details>
<summary>Decke Liste B wieder auf</summary>

| Was in B für denselben Tag steht | Was wir aus den Einträgen erfahren |
| --- | --- |
| Eine gültige Karte, die zu dieser Person gehört | In A fehlte diese Karte. |
| Kein Eintrag gefunden | Die Person steht auf keiner der beiden Listen. Könnte es eine dritte geben? |
| Keine Antwort | Wir haben weiterhin nur die Angaben aus A. |

Wären A und B die einzigen Quellen und beide vollständig und aktuell, würden zwei Suchen ohne Treffer bestätigen, dass die Person an diesem Tag keine Karte hatte. Solange das unklar ist, lass in dieser Übung offen, wer die 4 Früchte bekommt. Steht fest, dass die Person keine Karte hatte, gehen die 4 Früchte laut Entwurf an die Gemeinschaft. Ob die Person anonym bleiben wollte, geht aus den Einträgen nicht hervor.

❓ Wer könnte bestätigen, was die Listen abdecken und für welchen Tag sie gelten, ohne persönliche Daten zu veröffentlichen?

</details>

## 2. Vertausche zwei Namen

Im [Beispiel für ein Kassenbuch](ledger.md) wurden einer Person 30 und einer anderen 100 zugesagt. Eingetragen sind zwei Zahlungen über 30 und 70. Stell dir vor, du vertauschst bei den beiden Zahlungen nur die eingetragenen Empfängernamen. Lass die Kartennummern an ihrem Platz. **Wem steht noch Geld zu?**

<details>
<summary>Vergleiche die beiden Lesarten</summary>

| So ordnen wir die Zahlungen zu | Wer das Problem entdeckt hat | Wer die Übersichtskarte verbessert hat |
| --- | --- | --- |
| Nach Kartennummer und zugesagtem Anteil | Genau der zugesagte Betrag | 30 zu wenig |
| Nach den vertauschten Namen | 40 zu viel | 70 zu wenig |

In beiden Fällen liegt die Summe der eingetragenen Zahlungen um 30 unter der zugesagten Summe. Namen und Kartennummern passen nicht zusammen. Hol dir eine unabhängige Bestätigung, bevor du entscheidest, auf welche Aufzeichnung du dich verlässt.

Vergleiche in der [Arbeitsmappe 0.2](../../governance/developer-rewards/伊甸園項目帳本.xlsx) die Angaben `F29` und `F31` mit `X29` und `X31`. Die Formeln prüfen, ob die Namensfelder ausgefüllt sind und die Kartennummern zu den zugesagten Anteilen passen. Vertauschst du nur die Kartennummern, schlägt die Prüfung fehl. Wir haben die Formeln gelesen und beide Varianten im Arbeitsspeicher simuliert. Wir haben weder Excel gestartet noch Geld überwiesen.

</details>

[Beispiele zu den Karten](../../research/outcomes/harvest.test.ts) · [Prüfungen in der Arbeitsmappe](../../research/outcomes/workbook.test.ts) · [So vergleichst du Belege](receipts.md)

Die [Einführung des W3C](https://www.w3.org/TR/owl2-primer/) erklärt, warum eine Aussage wahr sein kann, auch wenn sie nirgends vermerkt ist. Das [Datenmodell für Nachweise](https://www.w3.org/TR/vc-data-model-2.0/) unterscheidet die Prüfung eines Nachweises von der Prüfung der darin enthaltenen Aussagen. Die [Spezifikation für Statuslisten](https://www.w3.org/TR/vc-bitstring-status-list/) behandelt eine fehlgeschlagene Abfrage als eigenen Fall. Keines dieser Dokumente legt die Teilnahmebedingungen für den Garten fest.

## Deinen Beitrag wiederfinden

🔖 Speichere den Link zum [ursprünglichen Kassenbuch](../../governance/developer-rewards/ledger/逐筆帳.csv) mit dem Datum 2026-12-31 in Taipeh. Suche nach `A16`. Der [spätere Test](../../research/outcomes/workbook.test.ts#L35-L45) liest dieselbe Datei und gleicht alle 19 Einträge ab. Hier wurde er ausgeführt. Fehlt das Programm `unzip`, wird der Test übersprungen.

Vertausche die Namen jetzt sowohl bei den Zusagen als auch bei den Zahlungen. Beide Spalten stimmen wieder überein, doch der offene Betrag von 30 steht nun bei einem anderen Namen. Das Kassenbuch allein verrät weder, wer das Geld erhalten hat, noch wer den Eintrag geändert hat.

Solange du Zugriff hast, findest du deinen Beitrag über den [Link zu dieser Version](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files) wieder und siehst, wofür er hier genutzt wurde. Der Link belegt deine Identität nicht und garantiert keinen Zugriff in zehn Jahren.
