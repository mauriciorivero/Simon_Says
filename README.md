# SIMON // SAYS — SEQUENCE PROTOCOL

A cyberpunk-themed Simon Says memory game built with vanilla HTML, CSS, and JavaScript. No dependencies, no build step — just open and play.

## How to Play

1. Click **Iniciar Juego** to start
2. Watch the tiles flash in a sequence
3. Repeat the sequence by clicking the tiles in the same order
4. Each level adds one more step — how far can you go?
5. Click **Reiniciar** at any time to reset

## Features

- 4 neon-colored tiles: verde (green), rojo (red/magenta), azul (blue), amarillo (yellow)
- Procedurally generated tones via Web Audio API — no audio files needed
- Cyberpunk visual design with scanline overlays, glowing neon borders, and animated grid background
- Level counter and in-game status messages

## Running

Just open `index.html` in any modern browser. No server or installation required.

> Sound requires Web Audio API support (all modern browsers).

## Project Structure

```
Simon_Says/
├── index.html        # App shell and markup
├── css/
│   └── styles.css    # Cyberpunk design system (neon glows, animations, layout)
└── js/
    └── logic.js      # All game logic and Web Audio sound generation
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, clip-path, keyframe animations) |
| Logic | Vanilla JavaScript (Web Audio API) |
| Fonts | Orbitron & Share Tech Mono (Google Fonts) |
| Icons | Material Icons Round (Google) |
