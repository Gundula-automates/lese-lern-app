# Lese-Lern-App für Erstklässler

Eine Web-App, mit der Kinder der 1. Klasse selbstständig Silben, Wörter und kurze Sätze lesen üben.
Sie verwendet nur Laute, die das Kind schon kennt, und wird schwerer, sobald eine Stufe sicher sitzt.

**▶ Live:** https://gundula-automates.github.io/lese-lern-app/ (für Safari auf dem iPad, Querformat)

| Start | Vorlesen (Stufe 4, Silbenhilfe) |
|---|---|
| ![Startseite](docs/start.png) | ![Vorlesen mit Silbenhilfe](docs/vorlesen.png) |
| **Echt oder Quatsch** | **Elternbereich** |
| ![Echt oder Quatsch](docs/echt-oder-quatsch.png) | ![Elternbereich mit Laut-Kacheln](docs/elternbereich.png) |

## Didaktisches Konzept

- **Nur bekannte Laute:** Ein Eintrag kommt erst dran, wenn alle seine Laute freigeschaltet sind. Mehrbuchstaben-Laute (ei, ie, au, sch, ch, st, sp …) und Umlaute gelten als eigene Laute.
- **Silbenmethode:** Silben sind abwechselnd rot und blau. In den Stufen mit Hilfe ist nur die aktuelle Silbe kräftig, die nächste blass.
- **Schulschrift:** Druckschrift mit rundem, einstöckigem a, I ohne Querstriche und a, n, u ohne Haken.
- **Ermutigend statt prüfend:** Die Spracherkennung ist eine Hilfe, kein Schiedsrichter. Die App sagt beim Vorlesen nie „falsch“. Was sie nicht versteht, zählt weder als richtig noch als falsch.
- **Adaptiv:** Aufstieg in die nächste Stufe bei 26 richtigen von den letzten 30 gewerteten Vorlese-Aufgaben. Tippübungen sind Übung, der Aufstieg verlangt lautes Lesen.

## Funktionen

| Bereich | Umfang |
|---|---|
| Vorlesen | Silben und Wörter laut lesen, die App hört über die Spracherkennung zu. Mit Silbenhilfe werden die Silben zusammengezogen („To“ → „Toma“ → „Tomate“); wird das ganze Wort flüssig gelesen, gilt es als geschafft. Die Spracherkennung startet bei jedem Schritt neu. Nach zwei Fehlversuchen oder 12 Sekunden Stille „Hör mal“ mit sehr langsamem Vorsprechen, beim zweiten Mal weiter ohne Wertung; Bestätigung durch Erwachsene möglich. Antippen des Worts liest es vor |
| Echt oder Quatsch | Wort lesen und entscheiden: gibt es das (😊) oder nicht (👾)? Ab Stufe 2 mit zweisilbigen Wörtern; zählt nicht für den Aufstieg |
| Stufen | 1: einsilbig · 2: zweisilbig mit Silbenhilfe · 3: zweisilbig ohne Hilfe · 4: dreisilbig mit Silbenhilfe · 5: dreisilbig ohne Hilfe. Ab Stufe 3 kommt etwa jede dritte Vorlese-Aufgabe zur Wiederholung mit einer Silbe weniger |
| Runde | 10 Punkte oben zeigen den Stand: gold = geschafft, hellblau mit ↻ = noch mal üben (kein Rot, die App sagt nie „falsch“). Punkt antippen oder ← zum Wechseln; → erscheint erst nach einem ersten Versuch. Blaue Punkte sind am Rundenende erneut probierbar |
| Sterne | Leiste mit 5 Sternen bis zur Spielpause 🎮, 1 Stern je Runde mit mindestens 7 goldenen Punkten (das Spiel folgt in Phase 2; Antippen der Leiste sagt, wie viele Sterne noch fehlen) |
| Stufen-Weg | Balken auf der Startseite bis zum Pokal 🏆 der nächsten Stufe |
| Pause | ⏸ hält Mikrofon, Zeit und Stimme an; automatische Pause, wenn zwei Wörter lang nichts zu hören ist oder die App in den Hintergrund geht |
| Diagnose | Elternbereich zeigt die letzten 30 erkannten Texte und die Sprachausgabe, nur im Arbeitsspeicher; kopierbar für Rückmeldungen |
| Elternbereich | gesperrt durch eine Malaufgabe (bei Fehleingabe bleibt die Aufgabe stehen); Laute freischalten, Stand ansehen, Stand als Datei sichern und einlesen |
| Datenschutz | Hinweis beim ersten Start, alle Daten bleiben auf dem Gerät |

## Phasenplan

| Phase | Inhalt | Stand |
|---|---|---|
| 0 | Wortliste mit Silbentrennung, Lauten und Emojis | ✅ fertig |
| 1 | Grundversion: Stufen 1–2, Vorlesen mit Silbenhilfe, Echt oder Quatsch, Laute freischalten, Fortschrittspunkte, Sterne, Pause, Speichern mit Export, Elternsperre, Datenschutzhinweis | ✅ abgeschlossen (v1.9) |
| 2 | Ausbau Lesen: Stufen 3–5, Sätze, Wort zu Emoji, Satz zu Emoji, Spiel (Memory), Maskottchen | 🚧 in Arbeit (v2.0: Stufen 3–5) |
| 3 | Schreiben und Eltern: Buchstabenkacheln, Nachspuren in Lineatur 1, Lernwörter, Übersicht, alle Einstellungen | geplant |
| 4 | bei Bedarf: eigene Laut-Aufnahmen | optional |

Jede Phase wird auf dem iPad getestet, bevor die nächste beginnt.

## Technik

- **Eine HTML-Datei** ohne Framework, ohne externe Ressourcen. Schrift und Wortliste sind eingebettet.
- **Web Speech API** (de-DE): `SpeechRecognition` zum Zuhören, `speechSynthesis` zum Vorsprechen. Der Abgleich erfolgt nach Klang: gleich klingende Schreibungen (Mathe/Matte, ai/ei, Dehnungs-h) und ähnlich klingende Konsonanten (d/t, b/p, g/k …) gelten als gleich; andere Wörter mit anderem Anlaut oder fehlenden Lauten nicht.
- **Speicher:** `localStorage` plus Export und Import als JSON-Datei. Safari kann Website-Daten nach längerer Nichtnutzung löschen, deshalb erinnert der Elternbereich ans Sichern.
- **Hosting:** GitHub Pages (https ist für das Mikrofon in Safari Pflicht).

### Hinweise für das iPad

- Die Spracherkennung funktioniert nur im normalen Safari-Fenster, nicht als Home-Bildschirm-Web-App ([WebKit-Bug 225298](https://bugs.webkit.org/show_bug.cgi?id=225298)). Unter iPadOS 26 beim „Zum Home-Bildschirm“ den Schalter **„Als Web-App öffnen“ ausschalten**.
- Siri muss eingeschaltet sein.

### Projektstruktur

```
index.html                  ausgelieferte App (wird gebaut)
build.py                    baut index.html aus den Quellen
src/index.template.html     Quelltext der App (HTML, CSS, JavaScript)
src/daten/wortliste.json    Wortliste und Laut-Tabelle
src/schrift/                Schrift, auf die benötigten Zeichen reduziert
docs/                       Screenshots
OFL.txt                     Lizenz der Schrift
CHANGELOG.md                Änderungen je Version
tests/erkennung.test.js     Regressionstest der Erkennung (echte Verhörer aus iPad-Tests)
```

Bauen: `python3 build.py "2.0 (2026-12-20)"` · Test: `node tests/erkennung.test.js`

## Versionen

| Phase | Version | Stand |
|---|---|---|
| 1 | 1.9 | ✅ abgeschlossen, auf dem iPad abgenommen am 2026-12-20 ([Release](https://github.com/Gundula-automates/lese-lern-app/releases/tag/v1.9)) |
| 2 | 2.0 | 🚧 in Arbeit: Stufen 3–5 |

Alle Änderungen je Version stehen im [CHANGELOG](CHANGELOG.md).

## Datenschutz

Keine Konten, kein eigener Server, keine Kamera, keine Aufnahmen, keine Tracker. Der Übungsstand liegt nur im Browser des Geräts.
Die Spracherkennung von Safari schickt die Sprache in der Regel zur Auswertung an Apple. Darauf weist die App beim ersten Start hin.

## Lizenzen

- Schrift: „Schulschrift“, ein auf die benötigten Zeichen reduzierter Ableger von [ABeeZee](https://github.com/googlefonts/abeezee), © 2011 The ABeeZee Project Authors, SIL Open Font License 1.1 (`OFL.txt`). Wegen des reservierten Schriftnamens trägt der Ableger einen eigenen Namen.
- Emojis: Systemschrift des Geräts.

## Entstehung

Konzept, Anforderungen (Lastenheft) und Abnahme: Gundula-automates. Umsetzung mit Claude (Anthropic) als KI-Entwicklungspartner, Phase für Phase nach Lastenheft.
