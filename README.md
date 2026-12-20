# Guesopardyble – das Bibel-Quiz im Show-Format

Ein Quiz im Stil einer TV-Quizshow mit Fragen, die sich **eindeutig aus dem Bibeltext belegen lassen** –
ohne konfessionelle Streitfragen (keine Endzeit-Chronologie, Taufform, Geistesgaben usw.).
Zu jeder Antwort wird die Bibelstelle angezeigt.

## Spielmodi

| Modus | Geräte | Ablauf |
|---|---|---|
| **Duell** | 1 oder 2 Handys, 2 Spieler | Abwechselnd 6 Kategorien wählen, dann 6 kurze Runden mit je 3 Fragen (100/200/300 Punkte, 20 Sekunden pro Frage). Beide beantworten dieselben Fragen; bei Punktgleichstand entscheidet die Zeit für die richtigen Antworten. Dauer ca. 10 Minuten |
| **Allein spielen** | 1 Handy | Feld wählen, antworten, Rekord knacken |
| **Ein Handy für alle** | 1 Handy, 2–6 Spieler | Handy wird weitergereicht, im Finale mit „Gib das Handy an …“-Bildschirm |
| **Raum erstellen / beitreten** | bis zu 6 Handys | Ein Handy öffnet den Raum (Code + QR), die anderen treten bei, jeder hat seinen eigenen Buzzer. Optional ist das Host-Gerät nur Spielbrett (TV/Laptop) |

Spielbrett-Regeln: 6 Kategorien × 5 Fragen (100–500 Punkte), „Doppelt oder nichts“-Felder mit eigenem Einsatz,
Finalrunde mit geheimen Einsätzen. Antworten per Multiple Choice, also automatisch gewertet.
Minuspunkte, Anzahl der Kategorien und das Finale lassen sich einstellen.

## 💞 Herzensfragen – für Ehepaare

Ein Frage-Antwort-Kartenspiel für zwei, auf **einem Handy** (zum Antworten kurz weitergeben) oder **zwei Handys** (Raum mit Code/QR).

- Beide beantworten dieselbe Karte für sich selbst und tippen dann, was der Partner geantwortet hat. Danach wird gemeinsam aufgedeckt.
- Auswahlkarten (4 Möglichkeiten) werden automatisch gewertet. Bei Freitext-Karten entscheidet die Person, um deren Antwort es geht: 💞 Volltreffer (2), 🙂 fast (1), 🙈 daneben (0).
- Ihr spielt als **Team**: Am Ende zeigt ein Herz, wie gut ihr euch kennt (in Prozent).
- 140 Karten in 7 Themen: Glaube & Gebet, Bibel ganz persönlich, Ehe & Alltag, Erinnerungen, Träume & Zukunft, Gemeinde & Dienst, Lustiges.
- Tiefe wählbar: locker, Tiefgang oder gemischt. Spiellänge 8, 12 oder 16 Karten.
- Viele Karten haben einen Gesprächsimpuls und einen Bibelvers (Luther 1912). Die Verse prüft `npm run check` ebenfalls wörtlich.
- Die Karten stehen in `src/herz/cards.ts` und die Spiellogik in `src/herz/engine.ts`.

## Fragen

- 350 Fragen in 14 Kategorien (je 5 pro Schwierigkeitsstufe), Dateien in `src/data/q-*.ts`
- wörtliche Zitate nur aus **gemeinfreien** Übersetzungen: Luther 1912 und Elberfelder 1905
- `npm run check` prüft den ganzen Katalog:
  - Struktur (4 verschiedene Antworten, alle Stufen vorhanden, eindeutige IDs)
  - jedes Zitat und jeder Lückentext Wort für Wort gegen den Bibeltext
  - dass Antwort bzw. Suchwort (`kw`) in der angegebenen Stelle vorkommt (mit deutscher Verszählung)

  Beim ersten Aufruf werden die Bibeltexte nach `.cache/` geladen.

**Neue Fragen** am Ende der jeweiligen Liste anhängen (die IDs ergeben sich aus der Position), danach
`npm run check` ausführen.

## Technik

- React + TypeScript + Vite, Animationen mit Framer Motion, Töne per WebAudio
- Mehrspieler ohne eigenen Server: WebRTC über [PeerJS](https://peerjs.com). Der öffentliche PeerJS-Server
  vermittelt nur den Verbindungsaufbau, danach laufen die Daten direkt zwischen den Handys.
  Das Host-Handy hält den Spielstand und entscheidet, wer zuerst gebuzzert hat.
- Spiellogik als reine Funktionen in `src/game/engine.ts` und `src/herz/engine.ts` (getestet mit Vitest)
- läuft komplett statisch → Deployment auf **Vercel** ohne weitere Konfiguration (Framework: Vite)

```bash
npm install
npm run dev      # Entwicklungsserver
npm test         # Tests der Spiellogik
npm run check    # Fragenkatalog prüfen
npm run build    # Produktions-Build nach dist/
```

### Bekannte Grenzen

- Für den Raum-Modus brauchen alle Geräte Internet. In sehr restriktiven Netzen (manche Firmen- oder
  Mobilfunknetze) kann eine direkte WebRTC-Verbindung scheitern; dafür bräuchte es später einen TURN-Server.
- Beim Buzzern hat das Host-Handy keine Netzwerkverzögerung, die anderen Handys haben einige Millisekunden.
