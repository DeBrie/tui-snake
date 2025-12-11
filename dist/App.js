import React from 'react';
import { Box, Text, useApp, useInput } from 'ink';
import { Board, GameInfo, Controls } from './components/index.js';
import { useGame } from './useGame.js';
export const App = () => {
    const { exit } = useApp();
    const { gameState, changeDirection, resetGame, togglePause } = useGame();
    useInput((input, key) => {
        // Quit
        if (input === 'q' || key.escape) {
            exit();
            return;
        }
        // Restart
        if (input === 'r' || input === 'R') {
            resetGame();
            return;
        }
        // Pause
        if (input === ' ') {
            togglePause();
            return;
        }
        // Don't process movement if game is over or paused
        if (gameState.gameOver || gameState.isPaused)
            return;
        // Direction controls
        let newDirection = null;
        if (key.upArrow || input === 'w' || input === 'W') {
            newDirection = 'UP';
        }
        else if (key.downArrow || input === 's' || input === 'S') {
            newDirection = 'DOWN';
        }
        else if (key.leftArrow || input === 'a' || input === 'A') {
            newDirection = 'LEFT';
        }
        else if (key.rightArrow || input === 'd' || input === 'D') {
            newDirection = 'RIGHT';
        }
        if (newDirection) {
            changeDirection(newDirection);
        }
    });
    return (React.createElement(Box, { flexDirection: "column", padding: 1 },
        React.createElement(Box, { marginBottom: 1 },
            React.createElement(Text, { color: "green", bold: true }, "\uD83D\uDC0D SNAKE GAME")),
        React.createElement(Board, { snake: gameState.snake, food: gameState.food }),
        React.createElement(GameInfo, { score: gameState.score, highScore: gameState.highScore, isPaused: gameState.isPaused, gameOver: gameState.gameOver }),
        React.createElement(Controls, null)));
};
