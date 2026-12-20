# Changelog

Alle nennenswerten Änderungen an der Lese-Lern-App. Neueste Version oben.

## [2.0] – 2026-12-20 – Phase 2: Stufen 3–5

### Neu
- Stufen 3 bis 5: zweisilbig ohne Hilfe, dreisilbig mit Silbenhilfe, dreisilbig ohne Hilfe. Ab Stufe 3 kommt etwa jede dritte Vorlese-Aufgabe zur Wiederholung aus Wörtern mit einer Silbe weniger.
- Wortliste: 28 dreisilbige Wörter und 8 dreisilbige Sätze, nur aus Startlauten (die Sätze werden ab Version 2.1 genutzt). Dreisilbige Quatschwörter gibt es bewusst nicht; „Echt oder Quatsch“ nutzt ab Stufe 2 zweisilbige Wörter.
- Stufen-Weg endet mit einem Pokal 🏆 und der nächsten Stufe.
- Elternbereich: Stufen 1–5 zum Testen wählbar, verfügbare Aufgaben je Stufe.

### Geändert
- Für den Aufstieg zählt nur noch das Vorlesen. „Echt oder Quatsch“ ist reine Übung. Ein gespeicherter Stand wird beim ersten Öffnen angepasst: Einträge „falsch“ (konnten nur aus „Echt oder Quatsch“ stammen) werden entfernt.

### Erkennung
- Erste Silbe: Alle Endkonsonanten müssen aus derselben Lautgruppe da sein („Sand“ ≠ „Zahn“, „Ham“ = „Hand“ bleibt).
- Weiches R am Anfang: Bei Silben mit R-Anlaut zählt auch der Vokal allein („Oh“ für „Ro“), aber nur in der Silbenhilfe bei der ersten Silbe (danach muss das ganze Wort mit R kommen) und bei Einzelsilben erst nach „Hör mal“. Andere Anlaute („No“, „So“) bleiben abgelehnt.
- Regressionstest um 20 Fälle erweitert (74 Fälle), Testablauf gegen Zeitgeber früherer Fälle abgesichert.

## [1.9] – 2026-12-20 – Abschluss Phase 1

Auf dem iPad getestet und als Phase 1 abgenommen.

### Erkennung
- Abgleich nach Klang statt nach Schreibung: Gehörtes und Ziel werden vor dem Vergleich lautgetreu umgeschrieben (th → t, ph → f, ck → k, tz → ts, chs/x → ks, qu → kw, äu/eu → oi, ä → e). Gleich klingende Wörter gelten damit als richtig gelesen („Matte“ = „Mathe“).
- Regressionstest um die Fälle aus dem v1.8-Test erweitert (54 Fälle).

## [1.8] – 2026-12-20

### Behoben
- „Hör mal“ blieb auf dem iPad stumm. Ursache: iOS lässt eine Webseite erst von selbst sprechen, wenn die Sprachausgabe einmal durch Antippen ausgelöst wurde.
  - Beim Antippen von „Vorlesen“ bzw. „Echt oder Quatsch“ sagt die App „Los geht's!“ und schaltet damit die Sprachausgabe frei.
  - Startet die Stimme nicht innerhalb von 1,5 Sekunden, versucht die App es ein zweites Mal.
  - Bleibt sie stumm, wird der Knopf zu 🔊 „Tippe hier“; Antippen liest das Wort vor.
  - Längere Pause nach dem Beenden des Zuhörens, bevor die App spricht.

### Erkennung
- Wörter bis fünf Buchstaben: Es darf kein Buchstabe fehlen oder dazukommen, erlaubt ist nur der Tausch ähnlicher Laute („Torte“ ≠ „Tore“).
- Regressionstest um die Fälle aus dem v1.7-Test erweitert (49 Fälle).

## [1.7] – 2026-12-20

### Erkennung (genauer, geprüft gegen alle bisherigen Diagnose-Protokolle)
- Kurze Ziele und die neue Silbe beim Zusammenziehen zählen nur noch bei genauem Treffer, nicht mehr, wenn sie irgendwo im Gehörten stecken („Torte“ ≠ „Tochter“, „eine“ ≠ „Nein“, „Tinte“ ≠ „Test“).
- Erste Silbe: Hat sie einen Endkonsonanten, muss der gehörte aus derselben Lautgruppe stammen („Ham“ = „Hand“, „Tin“ ≠ „Tief“).
- Wörter bis fünf Buchstaben dürfen nur noch in einem Laut abweichen („Ernte“ ≠ „Ende“), und der Anlaut muss stimmen („Tasse“ ≠ „Passe“).
- Aufgaben aus einem Buchstaben zählen nur bei genau diesem Laut („O“ ≠ „So“).

### Behoben
- „Hör mal“ blieb manchmal stumm: Die App beendet jetzt das Zuhören, bevor sie spricht, und leert eine hängende Sprachwarteschlange.

### Elternbereich
- Regressionstest `tests/erkennung.test.js` mit 43 echten Fällen aus den iPad-Tests.
- Diagnose zeigt die letzten 30 Einträge in einem scrollbaren Feld, inklusive Protokoll der Sprachausgabe (🔊 gesprochen/stumm).
- Knopf „Diagnose kopieren“ legt den Text in die Zwischenablage. Gespeichert wird nichts.

## [1.6] – 2026-12-20

### Geändert
- „Hör mal“ startet nicht mehr nach fester Zeit, sondern erst nach 12 Sekunden Stille. Solange das Kind liest, wird es nicht unterbrochen. Zwei Fehlversuche lösen die Hilfe weiterhin aus.
- Während die App vorspricht, zeigt der Knopf 🔊 „Hör gut zu“ statt des grünen Mikrofons.

### Erkennung
- Silben, die mit einem Vokal beginnen, akzeptieren ein gehörtes „h“ davor („Hei“ für „Ei“).
- Liste bekannter Verhörer von Safari: „Hi“ und „High“ gelten für „Ei“.

### Dokumentation
- Versionsdetails aus der README in dieses Changelog verlegt.

## [1.5] – 2026-12-20

### Geändert
- Silbenhilfe zieht Silben zusammen („To“ → „Toma“ → „Tomate“). Die neue Silbe allein zählt auch.
- Die erste Silbe zählt, wenn Anlaut und Vokal passen (Safari macht aus Silben oft Wörter).
- Die Spracherkennung startet bei jedem Schritt neu.
- Ruhige Mikrofon-Anzeige: grüner Ring mit „Ich höre zu“ statt rotem Pulsieren.
- Elternbereich: oben und unten ein Knopf „Elternbereich schließen“.

### Behoben
- m und n werden bei kurzen Silben nicht mehr verwechselt („Mi“ zählte für „Nie“).
- Leere Hörvarianten zählen nicht als Versuch.

## [1.4] – 2026-12-20

### Neu
- Pause-Knopf ⏸ und automatische Pause (zwei Wörter ohne Ton oder App im Hintergrund).
- Sprechblase an der Sterne-Leiste: „Das Spiel kommt bald.“

### Geändert
- Mikrofon nur antippbar, wenn es nicht zuhört (grau mit „Tippe hier“).
- 🎮 hüpft einmal und bleibt dann ruhig mit Goldrand.
- Elternsperre behält bei Fehleingabe dieselbe Aufgabe, größere Ziffern.
- „ei“ in Silben wird richtig gesprochen.

## [1.3] – 2026-12-20

### Geändert
- Flüssiges Lesen des ganzen Worts zählt als geschafft.
- Pfeil → erscheint erst nach dem ersten „Hör mal“, bei Echt oder Quatsch nie.
- Stern erst ab 7 von 10 goldenen Punkten.

### Behoben
- Leere Wiederholungen von Safari zählten als Fehlversuch.
- Eine einzelne Silbe zählt nicht mehr als ganzes Wort.
- Überlappung im Elternbereich.

## [1.2] – 2026-12-20

### Neu
- Zehn farbige, antippbare Fortschrittspunkte je Runde (gold, blau ↻, offen).
- Pfeile ← →, Sterne-Leiste mit Spiel-Ziel, Stufen-Weg, Diagnose im Elternbereich.

## [1.1] – 2026-12-20

### Geändert
- Schrift ohne Haken an a, n, u.
- Wort antippen liest es vor, „Hör mal“ sehr langsam.
- Sterne-Anzeige oben rechts.

## [1.0] – 2026-12-20

- Grundversion (Phase 1): Stufen 1–2, Vorlesen, Echt oder Quatsch, Laute freischalten, Speichern mit Export, Elternsperre, Datenschutzhinweis.
