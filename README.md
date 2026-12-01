# Demo-Simulation

Demo-Simulation ist eine Windows-App für Präsentationen mit vorab aufgenommenen Videos. Du kannst mehrere MP4- oder WebM-Clips zu einer Demo verbinden, Pausen setzen und Moderationsnotizen hinterlegen. Die App hält an den gewählten Stellen an, bis du mit der Präsentation fortfährst. Projektdateien mit der Endung `.demosim` enthalten Videos, Reihenfolge, Pausen und Notizen. Die Wiedergabe läuft lokal und stumm.

Dieses Projekt basiert auf [DemoSimulator von Mark Russinovich](https://github.com/markrussinovich/DemoSimulator). Die englische [Originalanleitung](README.upstream.md) dokumentiert den Funktionsumfang und die Releases des Originals.

## Starten unter Windows

Du brauchst Windows, Git und Node.js 24 mit npm.

```powershell
git clone https://github.com/Bansahome/Demo-Simulation.git
Set-Location Demo-Simulation
npm ci
npm run build
npm start
```

Die Installation der Abhängigkeiten benötigt Internetzugang. Die gebaute App läuft offline.

## Beispiel öffnen

1. Starte die App und wähle **Open project**. Öffne [`examples/Beispiel.demosim`](examples/Beispiel.demosim?raw=true) aus deinem Checkout oder lade die Datei herunter.
2. Wähle **Presenter notes**, um die Notizen zu sehen, und dann **Play project**, um zu präsentieren.
3. Drücke die **Leertaste**, um Clip 1 zu starten. Nach drei Sekunden hält er automatisch an. Drücke erneut die **Leertaste**, um fortzufahren. Am Ende startet ein weiterer Tastendruck Clip 2.
4. Drücke **Esc**, um zum Editor zurückzukehren.

Das Projekt enthält zwei synthetische, je acht Sekunden lange Clips mit jeweils einer Moderationspause.

## Eigene Demo erstellen

1. Wähle **New project** (`Strg+N`), vergib einen Namen und importiere deine Videos über **Add video**.
2. Sortiere die Videos per Drag-and-drop oder mit **Move up** und **Move down**.
3. Wähle die gewünschte Stelle auf der Zeitleiste und klicke **Add pause point**. Ein Doppelklick auf die Zeitleiste setzt ebenfalls einen Marker. Wähle den Marker, um Namen und Zeit zu bearbeiten. `←` und `→` verschieben ihn um 33 ms, mit `Umschalt` um eine Sekunde.
4. Öffne **Presenter notes**. Du kannst Notizen pro Video und pro Pause hinterlegen.
5. Speichere das Projekt mit **Save** (`Strg+S`). **Save as...** (`Strg+Umschalt+S`) legt eine separate Kopie an. **Open project** (`Strg+O`) öffnet eine vorhandene Datei. Die importierten Originalvideos bleiben erhalten.

## Präsentieren

Wähle **Play project** für alle Clips oder **Play this video** für den aktuellen Clip. Unter **Presentation display** kannst du einen zweiten Monitor auswählen. Verwende in Windows den Anzeigemodus **Erweitern** (`Win+P`). Auf dem Publikumsmonitor läuft das Video im Vollbild, während du Wiedergabe und Notizen im Hauptfenster bedienst.

| Eingabe | Aktion |
| --- | --- |
| Leertaste | Starten, pausieren oder fortsetzen |
| Enter oder Klick ins Video | Starten oder nach einer Pause fortsetzen |
| Leertaste oder Enter am Clipende | Nächsten Clip laden und starten |
| Klick am Clipende | Zum ersten Bild des nächsten Clips wechseln |
| Strg+Leertaste | Wiedergabe pausieren und die Zeitleiste ein- oder ausblenden |
| Maus 0,5 s am unteren oder rechten Rand | Zeitleiste beziehungsweise Moderationsnotizen einblenden |
| Esc | Präsentation beenden |

Beim Wechsel zu einer anderen Anwendung pausiert die Wiedergabe. Eingeblendete Notizen im Einzelbildschirmmodus sind für das Publikum sichtbar. Verwende bei Bedarf eine Aufnahme ohne eingebrannten Mauszeiger.

## Oberfläche

Die Theme-Auswahl oben rechts bietet **System**, **Light** (hellgrau) und **Dark** (dunkel). Die App merkt sich deine Auswahl auf diesem Gerät. Die Videofläche hat in beiden Varianten schwarze Ränder.

## Windows-Paket erstellen

```powershell
npm run package
& '.\Demo Simulator.cmd'
```

Das Paketverzeichnis `release\` enthält eine direkt startbare App, ein ZIP und einen Installer. Entpacke beim ZIP den gesamten Inhalt in einen Ordner und starte darin `Demo Simulator.exe`. Lokal gebaute Pakete sind unsigniert.

## Automatische Tests

Der Workflow [Windows tests](.github/workflows/windows-tests.yml) startet bei Pushs und Pull Requests für `main` sowie manuell. Er prüft Lint, Unit-Tests, den Build und die End-to-End-Abläufe unter Windows. Er baut die Testvideos mit FFmpeg.

Für denselben Testlauf lokal unter Windows brauchst du `ffmpeg` im PATH oder den vollständigen Pfad zur EXE in `DEMOSIM_FFMPEG`.

```powershell
npm ci
npm run lint
npm test
node scripts/generate-test-videos.cjs
npm run test:e2e
```

Nach `npm run package` kannst du auch `npm run test:packaged` ausführen. Die generierten Testvideos liegen in `Samples/`.

## Lizenz

[MIT](LICENSE). Der ursprüngliche Copyright-Hinweis und die Lizenzbedingungen gelten weiterhin. Die Abhängigkeiten haben ihre eigenen Lizenzen.
