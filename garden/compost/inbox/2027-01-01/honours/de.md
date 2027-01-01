# 🌳 Eine Karte pro Person, ein Zeitstempel pro Jahresring

[🌐 15](README.md#languages) · [English](README.md) · [繁體中文](zh-Hant.md) · [🌱](../../../README.md)

🟡 Diskussionsentwurf. Es wurden keine Karten ausgegeben, Einträge auf der Blockchain gespeichert oder Zahlungen ausgeführt. Wie in einem Jahrbuch findet jeder seine Seite wieder.

![100 anerkannte Beiträge, ein unterschriebenes Verzeichnis und ein Zeitstempel](stamp.png)

👣 Wer das Zepter hält, legt den Zeitraum fest. GitHub bewahrt die Belege auf. Am Stichtag vergleicht der Algorithmus die Ergebnisse. Die Gärtner prüfen, wer fehlt. Wer das Zepter hält, begründet die Auswahl und unterschreibt das Verzeichnis.

🕰️ Zunächst wird nur der digitale Fingerabdruck des unterschriebenen Verzeichnisses übermittelt. Mit den kostenlosen Sammeldiensten von [OpenTimestamps](https://opentimestamps.org/) zahlt der Garten 0 Transaktionsgebühren. Nach der Bestätigung durch Bitcoin wird der vollständige .ots-Nachweis geprüft und zusammen mit dem unterschriebenen Original gesichert.

🌳 Einzelne Einträge würden 100 Transaktionen kosten. Soll ein Smart Contract später einzelne Einträge prüfen, beginnt man im Testnetz. Für die Wurzel eines [Merkle](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md)-Baums genügt 1 Transaktion pro Jahresring. Jeder behält seinen Eintrag und den zugehörigen Prüfpfad. Für die Prüfung können weitere Kosten anfallen.

🪪 Dieselbe kontogebundene Karte (SBT) verweist auf mehrere Ringe. Eine Transfersperre garantiert keine eindeutige Person. Wir verwenden fiktive Kennungen. Persönliche Daten und private Schlüssel bleiben außerhalb von Git und der öffentlichen Blockchain.

🍎 Eine Auszeichnung löst keine Zahlung aus. Über die Verteilung wird erst nach Ablauf des Zyklus gesprochen, wenn gesellschaftliche Wirkung, ausreichende Produktivität und tatsächliche Erträge belegt sind.

**[A1 · A2 · A3](../contribution-ledger/pr-ledger.md#actions) · A1 meldete das Leck, A2 reparierte das Ventil und A3 prüfte den Erfolg. Kann der Zeitstempel gültig sein, obwohl A1 im Verzeichnis fehlt?**

<details>
<summary>🔍 Antwort anzeigen</summary>

Ja. Er belegt, dass diese Fassung damals schon existierte. Vollständigkeit und Fairness bleiben offen. Bei einer bestätigten Lücke könnte man A1 im nächsten Ring mit Verweis auf die ursprüngliche Meldung nachtragen und die alte Fassung behalten. Auch 100 Wiederholungen desselben Berichts ergeben weiterhin ein einziges Ergebnis.

Stand A1 ursprünglich im Buch und wurde die Zeile erst nach dem Zeitstempel entfernt, passt die geänderte Datei nicht mehr zum ursprünglichen Nachweis.

</details>

[💬 Anerkennung · Ein Zeitstempel pro Jahresring](https://github.com/Abyss-Voyager/Garden-of-Eden-World/issues) · [📖 English](README.md#proof) · [📖 繁體中文](zh-Hant.md#proof)
