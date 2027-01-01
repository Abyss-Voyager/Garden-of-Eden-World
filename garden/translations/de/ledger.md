# 🪄 Großzügigkeit in der Projektleitung beginnt mit offenen Büchern

[📚 Leseweg](guide.md) · [English](../../governance/developer-rewards/ledger/README.md) · [🌐 15](../README.md)

↪ [Was haben wir zugesagt?](promise.md)

[🟡 Wann kann ein Beleg zwei Buchungen abdecken?](receipts.md)

[繁體中文](../../governance/developer-rewards/ledger/帳本.md) · [Einträge ansehen](../../governance/developer-rewards/ledger/entries.csv) · [Arbeitsmappe mit traditionellen chinesischen Schriftzeichen ausprobieren](../../governance/developer-rewards/伊甸園項目帳本.xlsx) · [Entwurf zu Prämien für Entwicklungsarbeit](work.md)

Die Projektleitung kontrolliert die Wallet und legt freiwillig offen, wohin das Geld geflossen ist. Auf derselben Seite siehst du, wie viel die Projektleitung selbst entnommen hat und auf welchen Betrag eine Person, die mitgearbeitet hat, noch wartet.

**🟡 Rechenbeispiel · Karte für den Einstieg · November 2026** · Fiktive Einheiten. Anfangssaldo von null.

| Eingegangen | Ausgegeben | Wallet-Guthaben | Noch an Mitwirkende zu zahlen |
| ---: | ---: | ---: | ---: |
| **1 000** | **400** | **600** | **30** |

## Wohin sind die 1 000 geflossen?

Ein Sponsor hat 600 überwiesen (L01), Wartungsarbeiten haben 400 eingebracht (L08). Weitere 300 wurden zugesagt (L02), sind aber noch nicht eingegangen.

| Verbleib | Betrag | Eintrag |
| --- | ---: | --- |
| 🍎 Zwei Personen, die ein Problem gefunden und behoben haben | 30 + 70 | L11, L12 |
| 🪄 Projektleitung | 40 | L16 |
| 🌳 Gemeingut | 120 | L14 |
| 🛠️ Tests für die nächste Veröffentlichung | 50 | L13 |
| Testdienst und Zahlungsgebühr | 80 + 10 | L07, L09 |
| Noch in der Wallet | **600** | Wie hoch der Gewinn ist, bleibt offen |

## Wie kann der Saldo mit der Wallet übereinstimmen, obwohl jemandem noch 30 zustehen?

Öffne die [Einträge](../../governance/developer-rewards/ledger/entries.csv) und gib `A16` in das [Suchfeld über der Tabelle](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files#searching-data) ein. Zwei Zeilen bleiben sichtbar. In der einen steht die Vereinbarung, in der anderen die Zahlung.

| Beitrag | Vereinbarter Anteil | Erfasste Zahlung | Offen |
| --- | ---: | ---: | ---: |
| Das Problem gefunden | 30 (A15) | 30 (L11) | 0 |
| Die Karte verbessert | 100 (A16) | 70 (L12) | **30** |

Warum es diese Differenz gibt, lässt das Kassenbuch offen. Die 120, die ins Gemeingut geflossen sind, können die fehlenden 30 nicht ausgleichen. Gibt die Projektleitung freiwillig Geld ab, das sie hätte behalten dürfen, erfasse diese Schenkung gesondert. Im Beispiel ist für diesen Monat keine solche Schenkung verzeichnet.

**Wer hat vom Gemeingut profitiert?** Laut L15 hat ein Testteam einen Satz gemeinsam verfügbarer Materialien genutzt. Aus den Belegen geht nicht hervor, ob diese Materialien mit den 120 aus L14 bezahlt wurden.

## 🟡 Wo eine Blockchain helfen könnte

Stell dir vor, du prüfst dieselbe Zahlung von 70 in L12 aus drei Perspektiven.

| Wer prüft? | Was lässt sich überprüfen? |
| --- | --- |
| 📖 Wer das Kassenbuch liest | In A16 steht die Vereinbarung, für die Verbesserung der Karte 100 zu zahlen. L12 verzeichnet dazu eine Zahlung von 70. |
| 🔗 Wer das Netzwerk beobachtet | Prüfe bei einer Zahlung auf der Blockchain anhand des Netzwerks und der Transaktions-ID den [Status der Überweisung](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/), den Vermögenswert, den Betrag und die Empfangsadresse. Enthält die Transaktion mehrere Überweisungen, bestimme genau, um welche es geht. |
| 🙋 Wer die Zahlung erhält | Die empfangende Person soll unabhängig bestätigen, dass die 70 zu dieser Vereinbarung gehören, oder eine Abweichung melden. Lass die Bestätigung offen, bis sie antwortet. |

Zähle die Zahlung über alle drei Nachweise hinweg nur einmal. Eine Zahlung außerhalb der Blockchain lässt sich anhand eines Belegs prüfen. Eine Überweisung allein kann weder eine faire Verteilung belegen noch alle nicht gemeldeten Einnahmen aufdecken.

🟡 Beginne bei einer künftigen öffentlichen Ansicht mit Summen und Verweisen, die zur Veröffentlichung freigegeben sind. Bewahre personenbezogene Daten, Originalbelege und Zuordnungen zu Identitäten außerhalb des Repositorys auf. Ergänze Korrekturen als neue Einträge mit Verweisen auf die ursprünglichen Einträge.

❓ Welche Angaben dürfen alle sehen? Welche sollten nur die Beteiligten prüfen?

Diese Seite und die Tabelle fassen 19 fiktive Einträge aus der Arbeitsmappe 0.2 zusammen. Änderungen an einer heruntergeladenen Kopie wirken sich nicht auf diese Seite aus. Es ist keine Wallet verbunden. Auf der Blockchain wurde nichts eingetragen und es wurden keine Zahlungen ausgeführt.
