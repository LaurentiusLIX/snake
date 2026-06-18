# Snake Spiel — Design Spec
*Datum: 2026-06-18*

## Überblick

Old-school Snake als Browser-Spiel. Einzelne HTML-Datei mit JS-Logik und CSS-Styling. Kein Framework, kein Build-Step — einfach öffnen und spielen.

## Technologie

- HTML5 Canvas für das Spielfeld
- Vanilla JavaScript für die Spiellogik
- CSS für Layout und UI

## Spielfeld

- 20×20 Felder (konfigurierbar via Konstante `GRID_SIZE` in snake.js)
- Jedes Feld: 20px × 20px → Canvas: 400×400px
- Schwarzer Hintergrund, grüne Snake, roter Apfel

## Spielregeln

1. Snake startet in der Mitte des Feldes, bewegt sich nach rechts
2. Steuerung mit Pfeiltasten; 180°-Umkehr ist nicht erlaubt
3. Ein Apfel erscheint zufällig auf einem freien Feld
4. Apfel fressen → Snake wächst um 1 Segment, +1 Punkt
5. Wand berühren → Game Over
6. Eigenen Körper berühren → Game Over
7. Geschwindigkeit: konstant (150ms pro Schritt)

## Punkte & Highscore

- Score = Anzahl gefressener Äpfel
- Highscore wird in `localStorage` gespeichert und bleibt über Sessions erhalten

## Game Over Screen

- Zeigt: "Game Over", aktuellen Score, Highscore
- Restart-Button startet das Spiel neu (kein Page-Reload nötig)

## Dateistruktur

```
index.html   — Canvas, Score-Anzeige, Game Over UI
snake.js     — Spiellogik (Snake, Apfel, Kollision, Loop)
style.css    — Layout, Farben, Game Over Screen
```

## Konfigurierbare Konstanten (snake.js)

| Konstante | Standardwert | Beschreibung |
|-----------|-------------|--------------|
| `GRID_SIZE` | 20 | Anzahl Felder pro Seite |
| `CELL_SIZE` | 20 | Pixel pro Feld |
| `SPEED` | 150 | Millisekunden pro Schritt |
