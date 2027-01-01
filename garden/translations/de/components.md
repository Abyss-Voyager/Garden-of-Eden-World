# Wie könnten fünf Open-Source-Projekte gemeinsam eine Prämie ermöglichen?

[📚 Leseweg](guide.md) · [English](../../governance/bounties/integrations.md) · [🌐 15](../README.md)

[繁體中文](../../社區規則/懸賞整合討論.md) · [Prämien und Governance-Token](bounty.md) · [Mitbestimmung mit sechs Bäumen](matrix.md) · [Beispiel für ein Kassenbuch](ledger.md)

[Zentraler Smart Contract](contract.md) · Pro Prämie darf nur eine Stelle auszahlen.

**🟡 Integrationsvorschlag 0.1** · Die Links führen zu geprüften, öffentlich zugänglichen Quellcodedateien. Es ist kein Dienst angebunden, keine Wallet wurde aktiviert und keine Prämie ausgezahlt.

> Wer die Aufgabe stellt, gibt 80 Token. Eine weitere Person steuert 20 bei. Selbst wenn jedes System die Einzahlung erfasst, können höchstens 100 Token verteilt werden.

## Gib jeder Komponente genau eine Aufgabe

| Komponente | Was könnte sie liefern? | Was muss der Garten noch selbst übernehmen? |
| --- | --- | --- |
| 🎯 [Drips Wave · Aufgaben](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/src/lib/utils/wave/types/issue.ts#L51-L81) | Repository, Issue-Nummer, Pull-Request-Link und Abschlussstatus | Ordne zusammengehörige Issues demselben Ergebnis zu. Wer nur ein Issue schließt oder Plattformpunkte sammelt, bekommt dafür im Garten noch keinen Beitrag angerechnet. |
| 💧 [Drips · Finanzierung und Verteilung](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L464-L560) | Herkunft, Vermögenswert, tatsächlich eingegangener Betrag und Beleg für einen Beitrag | Verfolge die tatsächliche Überweisung in den Prämientopf nach. Erfasse Zusagen und Beträge, die noch unterwegs sind, getrennt. |
| 📜 [EAS · Bescheinigungen](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/IEAS.sol#L7-L18) | Eine signierte Aussage zu einer bestimmten Version mit Verweisen auf frühere Aussagen | Bewahre Belege, Bedingungen und Gegenbeispiele auf. Die Signatur zeigt, wer unterschrieben hat. Das Ergebnis muss weiterhin überprüft werden. |
| ⚖️ [UMA · Anfechtungen](https://github.com/UMAprotocol/protocol/blob/7e3bf5f39f09148e99a41280e78a6b14938c1a29/packages/core/contracts/optimistic-oracle-v3/interfaces/OptimisticOracleV3Interface.sol#L41-L128) | Eine präzise Behauptung, eine Frist für Einwände und eine Entscheidung | Entscheide, über welche Behauptungen eine externe Stelle urteilen kann. Bleiben Einwände während der Frist aus, ist das kein Beweis für die wissenschaftliche Gültigkeit. Halte in der Gemeinschaft einen Kanal für Gegenbelege offen. |
| 🍎 [Allo · Finanzierungspool](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IAllo.sol#L221-L252) | Einzahlungen, Empfängerregistrierung, Zuweisungen und Zahlungen | Plane anhand der [Strategieschnittstelle](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IStrategy.sol#L148-L161) die treuhänderische Verwahrung, Rückerstattungen, Zahlungssperren und Prüfungen auf Doppelzahlungen. Im Beispiel zahlt nur dieser Pool diejenigen aus, die das Problem gelöst haben. |

Für die [offiziellen Wave-Programme](https://docs.drips.network/wave/maintainers/participating-in-a-wave/) musst du dich mit einem öffentlichen Repository bewerben. Sie haben eigene Punkte und Belohnungen. Der [Leitfaden für die Entwicklung](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/docs/WAVE_SERVICE_SETUP.md#L106-L125) beschreibt auch einen Dienst, für den du eine Zugangsberechtigung brauchst. Beginne private Tests mit fiktiven Issues. Später könnte ein Dienst mit Leseberechtigung für GitHub die Einträge liefern. Um die Komponenten zu verbinden, musst du Datenfelder eindeutig zuordnen, Berechtigungen festlegen und die Daten abgleichen.

**Prüfe zuerst den Vermögenswert.** [Drips schließt Token aus](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L457-L464), die den Besitz oder die Übertragung einschränken, bei Übertragungen Abgaben erheben oder Guthaben automatisch neu skalieren. 🟡 Nutze die nicht übertragbare Karte nur zur Prüfung der Berechtigung. Falls auch der Governance-Token Übertragungen einschränkt, belasse es für diesen Finanzierungsweg bei der Simulation und beziehe Drips nicht in die Übertragung ein.

## 🟡 Eine fehlende Zahlung durchspielen

1. **Ausschreiben.** Für die Prämie `B-01` gelten die Bedingungen `v1`. In beiden Testfällen beträgt die Summe jeweils 130. Das Prüfprogramm muss korrekte Zahlungen von einem Fall unterscheiden, in dem eine Person 30 zu viel erhalten hat und der anderen noch 30 zustehen. Die 130 gehören zu den Testdaten. Die Prämie beträgt 100 Token.
2. **Finanzieren.** Der Pool erhält 80 Token von der Person, die die Aufgabe stellt. Drips meldet einen Beitrag von 20. Warte, bis dieser Betrag im selben Vermögenswert im Pool eingeht. Verknüpfe beide Belege und zähle die 20 nur einmal. Nimm an, dass keine Gebühren anfallen.
3. **Einreichen.** Drei Issues beziehen sich auf dieselbe Korrektur. Ein wiederholbarer Test stützt genau ein Ergebnis, `O-01`. Erfasse in EAS die Testversion, das Ergebnis und die Person, die es signiert hat. Allein durch eine Titeländerung, einen Kontowechsel oder eine zusätzliche Signatur entsteht kein weiteres Ergebnis.
4. **Prüfen.** Bei der Prüfung meldet jemand einen Fehlalarm bei korrekten Zahlungen. Halte den Einwand fest, sperre den betroffenen Anteil vorläufig und wiederhole den ursprünglichen Test. Leite bei Bedarf nur Streitfälle an UMA weiter, die sich eindeutig entscheiden lassen. Lass ungeklärte Fälle offen.
5. **Abrechnen.** Angenommen, die einzige zugelassene Empfängerin hat eine gültige, nicht übertragbare Karte und ihr stehen 100 Token zu. Nach einer bestätigten Zahlung von 70 sind noch 30 offen. Geht derselbe Beleg über 70 erneut ein, bleiben weiterhin 30 offen. Ist der Zahlungseingang ungewiss, gleiche die Belege ab, bevor du über einen erneuten Versuch entscheidest.

🟡 Gleiche Issues und Ergebnisse anhand der Prämien-ID und der Version der Bedingungen ab. Verknüpfe den Anspruch jeder Person mit einem Ergebnis und einer Anteils-ID. Füge für Einzahlungen, Auszahlungen, Rückerstattungen und Einlösungen jeweils eigene Belege hinzu. Bei mehreren Überweisungen in einer Transaktion gib sowohl das Netzwerk als auch die konkrete Überweisung an.

## 🟡 Wo Kryptografie helfen kann

| Phase | Was könnte schiefgehen? | Vorgeschlagene Schutzmaßnahme |
| --- | --- | --- |
| Identität | Jemand gibt sich als eine andere Person aus und beansprucht die Prämie | Verknüpfe ein authentifiziertes GitHub-Konto mit einer [Wallet-Anmeldung](https://eips.ethereum.org/EIPS/eip-4361). Prüfe die einmalige Anmeldeanforderung, die Domain und die Gültigkeitsdauer. Unterstütze [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271) für Smart Wallets. Die Kontrolle über eine Wallet allein belegt nicht, dass jede Person nur eine Karte hat. |
| Angebot | Bedingungen ändern sich, nachdem die Arbeit begonnen hat | Lege Prämien-ID, Tests, Frist, Vermögenswert und zugesagten Betrag fest. [Standardisiere das Datenformat](https://www.rfc-editor.org/rfc/rfc8785), berechne einen digitalen Fingerabdruck und lass ihn von der Person signieren, die das Geld bereitstellt. Bewahre die ursprüngliche Vereinbarung auf, wenn du eine neue Version veröffentlichst. |
| Einreichung | Gefälschte Meldungen oder ausgetauschte Testdaten | Prüfe die [Signaturen der GitHub-Webhooks](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) und verarbeite jede Zustellung nur einmal. Bewahre die digitalen Fingerabdrücke des Code-Stands, der Eingaben, des Testverfahrens und der Ausgaben auf, damit jemand anderes den Test wiederholen kann. |
| Prüfung und Streitfälle | Gefälschte Prüfberichte oder fehlende Gegenbeispiele | Lass die Prüfenden ihre eigenen Feststellungen signieren. Verknüpfe neue Belege, Widerrufe und Gegenbeispiele mit dem ursprünglichen Eintrag. Prüfe neben den Signaturen auch die Befugnis der Unterzeichnenden, die Gültigkeit und etwaige offene Streitfälle. |
| Ansprüche | Eine Genehmigung wird erneut verwendet oder der Zahlungsempfänger ausgetauscht | Lege mit [Signaturen für typisierte Daten nach EIP-712](https://eips.ethereum.org/EIPS/eip-712) Netzwerk, Smart Contract, Prämie, Ergebnis, Anteils-ID, Zahlungsempfänger, Vermögenswert, Betrag und Ablaufzeitpunkt fest. Prüfe die nur einmal verwendbare Genehmigungs-ID und die Summe der bisherigen Zahlungen gesondert. Erfasse die Nutzung der Genehmigung und die Zahlung in einem einzigen unteilbaren Vorgang. |
| Einlösung | Derselbe Token wird für U und Rechenleistung ausgegeben | Verknüpfe jede Einlösung mit der Reservierung, dem Liefernachweis und dem Nachweis über die Verbrennung der Token. Rechne nach bestätigter Lieferung genau einmal ab. Ob die Rechenleistung tatsächlich erbracht wurde, lässt sich weiterhin nur anhand überprüfbarer Nutzungsbelege feststellen. |

**Zwei Arten von Doppelzählung erfordern unterschiedliche Prüfungen.** Anhand einer Kennung und des Kassenbuchs lässt sich erkennen, wenn derselbe Beleg zweimal eingeht. Bei einer umbenannten Lösung musst du Probleme, Korrekturen und Auswirkungen vergleichen. Auch unterschiedliche digitale Fingerabdrücke können zum selben Beitrag gehören.

Speichere personenbezogene Daten, Zuordnungen zu Identitäten, Schlüssel und Originalbelege weder im Repository noch auf öffentlichen Blockchains. Ziehe eine Veröffentlichung nur für freigegebene Daten in Betracht, die keine Rückschlüsse auf einzelne Personen zulassen.

## ❓ Bevor du etwas anbindest

- Wer darf feststellen, ob Ergebnisse gleichwertig sind, und Zahlungen genehmigen? Wie sollten wir mit Interessenkonflikten und verlorenen Wallets umgehen?
- Welche Streitfälle eignen sich für UMA? Wer hinterlegt die Sicherheiten und trägt die Gebühren? Wie kann jemand, der neu ist und keine Token hat, ein Gegenbeispiel einreichen?
- Welche Netzwerke, Vermögenswerte und Berechtigungen lassen sich über alle Komponenten hinweg nutzen? Wie prüfen wir Versionen, Gebühren, Quellcodelizenzen, Rückerstattungen und Teilausfälle?

## 🟡 Vier fiktive Fälle zum Ausprobieren, bevor du Dienste anbindest

| Fall | Erwartetes Ergebnis |
| --- | --- |
| Jemand ändert nach Arbeitsbeginn `v1` in `v2` | Die ursprüngliche Signatur erfasst die ursprünglichen Bedingungen. Die Änderung kann die Vereinbarung nicht stillschweigend ersetzen. |
| Derselbe Beleg über 70 geht zweimal ein | Zähle die 70 nur einmal. Es bleiben 30 offen. |
| Bei Fristablauf ist ein Gegenbeispiel noch ungeklärt | Halte den strittigen Betrag zurück. Verhindere, dass er gleichzeitig ausgezahlt und erstattet wird. |
| Von den 100 Token für deine Lösung tauschst du 30 gegen 15 U ein. Die für 20 reservierte Rechenleistung wird nie bereitgestellt | Verbrenne nur 30 Token. Du behältst 70. |
