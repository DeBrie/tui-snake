# 🐍 TUI Snake

A classic Snake game built with [Ink](https://github.com/vadimdemedes/ink) - a React-based terminal UI framework.

## Features

- Classic snake gameplay
- Score tracking with high score persistence (per session)
- Speed increases as you score more points
- Colorful terminal UI with borders
- Pause/resume functionality

## Installation

```bash
npm install
```

## Running the Game

```bash
npm run dev
```

Or build and run separately:

```bash
npm run build
npm start
```

## Controls

| Key     | Action       |
| ------- | ------------ |
| ↑ / W   | Move Up      |
| ↓ / S   | Move Down    |
| ← / A   | Move Left    |
| → / D   | Move Right   |
| SPACE   | Pause/Resume |
| R       | Restart Game |
| Q / ESC | Quit         |

## How to Play

1. Use arrow keys or WASD to control the snake
2. Eat the red food (●) to grow and score points
3. Avoid hitting the walls or yourself
4. The game speeds up as your score increases

## Tech Stack

- **Ink** - React for CLIs
- **React** - UI components
- **TypeScript** - Type safety
