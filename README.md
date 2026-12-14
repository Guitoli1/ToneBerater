# Tone-Berater

Beschreib einen Sound in eigenen Worten – „rauchiger Albert-King-Ton“, „Faust auf Faust von Klaus Lage“ –
und bekomm dafür Amp-Einstellungen, eine Signalkette und Spieltipps als Startpunkt. Für Gitarre und Bass.

Die Reglerwerte werden als Amp-Frontplatte dargestellt, deren Knöpfe sich auf die empfohlenen Werte drehen.
Sounds, die passen, lassen sich speichern und später wieder aufrufen.

## Quad Cortex

Wer einen Neural DSP Quad Cortex auswählt, bekommt nur Amps und Effekte, die es dort wirklich gibt.
Die Namen stammen aus der offiziellen [Device List](https://neuraldsp.com/device-list) von Neural DSP und
sind in `src/ToneBerater.jsx` hinterlegt (97 Amp-Einträge für Gitarre und Bass).

Zwei Dinge helfen gegen falsche Empfehlungen:

* **Amp festlegen** – such in der Geräteliste nach einem Vorbild, etwa „Mark IIC+“, und wähl den Treffer aus.
  Die KI muss dann genau diesen Amp verwenden. Beispiel: Der Mesa Boogie Mark IIC+ heißt dort `CA MkCC+`
  und ist ein Neural Capture, kein Amp-Block.
* **Prüfung des Namens** – die App vergleicht jede Antwort mit der Geräteliste und weist darauf hin, wenn ein
  Name dort nicht vorkommt.

Die Liste entspricht dem Stand von CorOS 4.1. Kommen neue Geräte dazu, lassen sie sich in den Konstanten
`QC_GUITAR_AMPS`, `QC_BASS_AMPS`, `QC_GUITAR_FX` und `QC_BASS_FX` ergänzen.

## Eigene Kopie betreiben

Die Seite ist eine einzelne HTML-Datei plus ein fertig gebautes `app.js`, sie braucht keinen Server.

1. Unter **Settings → Pages** als Quelle `main` und den Ordner `/ (root)` wählen.
2. Die Seite erscheint nach ein bis zwei Minuten unter `https://<benutzername>.github.io/ToneBerater/`.
3. Beim ersten Aufruf unter **Zugang** den eigenen Anthropic-API-Schlüssel eintragen.

### Zum API-Schlüssel

Die Seite spricht die Claude-API direkt vom Browser aus an. Der Schlüssel wird ausschließlich im
`localStorage` des jeweiligen Browsers abgelegt, liegt nicht im Repository und geht an keinen anderen Server.
Jede Anfrage wird über den eigenen Anthropic-Account abgerechnet. Einen Schlüssel gibt es in der
[Claude Console](https://console.anthropic.com/). Über **Entfernen** lässt er sich wieder löschen.

Wer das Repository öffentlich stellt, teilt damit nur den Code. Jeder Besucher braucht einen eigenen Schlüssel.

## Auf den Homescreen legen

In Safari auf **Teilen → Zum Home-Bildschirm**. Die Seite startet dann mit eigenem Icon wie eine App,
der gespeicherte Schlüssel bleibt erhalten. Unter Android bietet Chrome über das Menü
**Zum Startbildschirm hinzufügen** dasselbe an.

Das Icon liegt als `icon.svg` bei; die PNG-Größen daneben sind daraus gerendert.

## Entwicklung

```bash
npm install
npm run build      # baut app.js aus src/
python3 -m http.server 8000   # danach http://localhost:8000 öffnen
```

| Datei | Inhalt |
| --- | --- |
| `src/ToneBerater.jsx` | die gesamte App: Geräteliste, Suche, Oberfläche, API-Aufruf |
| `src/main.jsx` | Einstiegspunkt, hängt die App in die Seite |
| `index.html` | Rahmen der Seite |
| `app.js` | gebaut aus `src/`, wird mit eingecheckt, damit GitHub Pages ohne Build-Schritt funktioniert |
| `icon.svg` | Icon der App, Quelle für `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.png` |
| `manifest.webmanifest` | Name, Farben und Icons für den Start vom Homescreen |

Nach jeder Änderung an `src/` einmal `npm run build` laufen lassen und `app.js` mit committen.

Dieselbe Datei `src/ToneBerater.jsx` läuft auch als Artifact in Claude. Dort wird kein API-Schlüssel
gebraucht, der Bereich „Zugang“ wird dann automatisch ausgeblendet.

## Hinweis

Die Werte sind Startpunkte, keine fertigen Presets. Raum, Lautstärke und Instrument verändern alles,
also am Ende nach Gehör einstellen.
