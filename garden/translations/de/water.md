# Ressourcen

[📚 Leseweg](guide.md) · [English](../../trees/resources/README.md) · [🌐 15](../README.md)

[Garten](README.md) · [繁體中文](../zh-Hant/README.md) · [Philosophie](causes.md)

## Was kann ein Ergebnis verändern?

🟡 In einem fiktiven Obstgarten muss bis zum Morgengrauen Wasser am markierten Auslass ankommen. Nimm an, dass die funktionsfähige Pumpe Strom braucht. Ein voller Hochbehälter kann den Auslass allein versorgen. Beide Wege führen durch dasselbe Ventil. Ein genaues Messgerät oder eine unabhängige Person vor Ort kann Auskunft darüber geben, ob im vereinbarten Zeitfenster Wasser ankam.

Lies jede Zeile als eigenen Versuch. In diesem Modell deckt jede aktive Beobachtungsquelle das gesamte Zeitfenster ab. In jedem Versuch änderst du nur das, was in der mittleren Spalte steht.

| Feste Bedingungen | Änderung | Was können wir prüfen? |
| --- | --- | --- |
| Leerer Tank, offenes Ventil, Strom, nur Messgerät | Die Pumpe einschalten | Erst bleibt der Auslass trocken, dann kommt Wasser an. |
| Voller Tank, offenes Ventil, Strom, nur Messgerät | Die Pumpe einschalten | Beide Male kommt Wasser an. |
| Leerer Tank, offenes Ventil, kein Strom, nur Messgerät | Die Pumpe einschalten | Beide Male bleibt der Auslass trocken. |
| Voller Tank, Pumpe läuft mit Strom, nur Messgerät | Das gemeinsame Ventil schließen | Erst kommt Wasser an, dann bleibt der Auslass trocken. |
| Leerer Tank, offenes Ventil, Pumpe läuft mit Strom, niemand beobachtet den Auslass | Das Messgerät entfernen | Zuerst ist belegt, dass Wasser ankommt. Danach lässt es sich nicht mehr feststellen. |
| Leerer Tank, offenes Ventil, Pumpe läuft mit Strom, kein Messgerät | Eine unabhängige Person beobachten lassen | Jetzt lässt sich feststellen, dass Wasser ankommt. Der Wasserfluss bleibt unverändert. |

**Gesonderte Prüfung der Belege.** Außerhalb des Modells lässt eine kurze Beobachtung eines trockenen Auslasses offen, ob Wasser ankam. Eine einzige verlässliche Beobachtung von Wasser im vereinbarten Zeitraum belegt, dass mindestens einmal Wasser angekommen ist. Meldet ein anderer Bericht, dass während dieses gesamten Zeitraums kein Wasser ankam, widersprechen sich die Angaben. Die Beispiele in [den Tests](../../research/outcomes/orchard.test.ts) machen diesen Widerspruch sichtbar. Dieser zusätzliche Fall gehört nicht zu den 64 Modelleinstellungen.

🟡 [Ergänze die Zeitangaben](evidence.md), um zu sehen, wann zwei Berichte über einen trockenen Auslass zusammen die ganze Nacht abdecken.

## Das Gedankenexperiment nachstellen

Das [Modell](../../research/outcomes/orchard.ts) spielt alle 64 Einstellungen von sechs Ein-Aus-Schaltern durch. Es vergleicht jeweils zwei Fälle, die sich nur in einer Schalterstellung unterscheiden. Das ergibt 32 Vergleiche pro Schalter. Die Ergebnisse folgen aus den Annahmen. Wie oft die einzelnen Situationen in einem echten Obstgarten auftreten, bleibt offen.

Führe diese Befehle mit Bun im Projektstammverzeichnis aus. Sie lesen lokale Beispiele und brauchen keine externen Pakete.

```sh
bun run research/outcomes/orchard.ts
bun test ./research/outcomes ./integrations
```

Das [Softwarebeispiel](software.md) nutzt zwei verschiedene Ressourcen. Eine Liste der Beiträge gibt Auskunft über die erfassten Rollen. Ein Abhängigkeitsgraph zeigt Verbindungen zwischen Paketen. Um eine Verhaltensänderung zu prüfen, müssen wir die betreffende Funktion unter vergleichbaren Bedingungen ausführen.

❓ Beide Versorgungswege hängen in diesem Modell vom selben Ventil ab. Welche Beobachtung würde zeigen, dass auch die vermeintliche Ersatzlösung an derselben Stelle ausfallen kann?

[Was zählt als Ergebnis?](outcomes.md) · [繁中原稿](../../六棵樹/資源樹/README.md)
