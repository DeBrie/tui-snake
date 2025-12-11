import React from 'react';
import { Box, Text, useApp, useInput } from 'ink';
import { Board, GameInfo, Controls } from './components/index.js';
import { useGame } from './useGame.js';
import { Direction } from './types.js';

export const App: React.FC = () => {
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
        if (gameState.gameOver || gameState.isPaused) return;

        // Direction controls
        let newDirection: Direction | null = null;

        if (key.upArrow || input === 'w' || input === 'W') {
            newDirection = 'UP';
        } else if (key.downArrow || input === 's' || input === 'S') {
            newDirection = 'DOWN';
        } else if (key.leftArrow || input === 'a' || input === 'A') {
            newDirection = 'LEFT';
        } else if (key.rightArrow || input === 'd' || input === 'D') {
            newDirection = 'RIGHT';
        }

        if (newDirection) {
            changeDirection(newDirection);
        }
    });

    return (
        <Box flexDirection="column" padding={1}>
            <Box marginBottom={1}>
                <Text color="green" bold>
                    🐍 SNAKE GAME
                </Text>
            </Box>

            <Board snake={gameState.snake} food={gameState.food} />

            <GameInfo
                score={gameState.score}
                highScore={gameState.highScore}
                isPaused={gameState.isPaused}
                gameOver={gameState.gameOver}
            />

            <Controls />
        </Box>
    );
};
