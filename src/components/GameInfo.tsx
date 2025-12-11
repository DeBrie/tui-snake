import React from 'react';
import { Box, Text } from 'ink';

interface GameInfoProps {
    score: number;
    highScore: number;
    isPaused: boolean;
    gameOver: boolean;
}

export const GameInfo: React.FC<GameInfoProps> = ({ score, highScore, isPaused, gameOver }) => {
    return (
        <Box flexDirection="column" marginTop={1}>
            <Box>
                <Text color="yellow" bold>Score: </Text>
                <Text color="white">{score}</Text>
                <Text>  </Text>
                <Text color="magenta" bold>High Score: </Text>
                <Text color="white">{highScore}</Text>
            </Box>

            {isPaused && !gameOver && (
                <Box marginTop={1}>
                    <Text color="yellow" bold>⏸ PAUSED - Press SPACE to resume</Text>
                </Box>
            )}

            {gameOver && (
                <Box flexDirection="column" marginTop={1}>
                    <Text color="red" bold>💀 GAME OVER!</Text>
                    <Text color="gray">Press R to restart</Text>
                </Box>
            )}
        </Box>
    );
};
