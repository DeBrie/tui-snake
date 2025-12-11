import React from 'react';
import { Box, Text } from 'ink';
import { Position, BOARD_WIDTH, BOARD_HEIGHT } from '../types.js';

interface BoardProps {
    snake: Position[];
    food: Position;
}

const SNAKE_HEAD = '█';
const SNAKE_BODY = '▓';
const FOOD = '●';
const EMPTY = ' ';
const BORDER_H = '─';
const BORDER_V = '│';
const CORNER_TL = '┌';
const CORNER_TR = '┐';
const CORNER_BL = '└';
const CORNER_BR = '┘';

export const Board: React.FC<BoardProps> = ({ snake, food }) => {
    const renderCell = (x: number, y: number): string => {
        // Check if this position is the snake head
        if (snake[0].x === x && snake[0].y === y) {
            return SNAKE_HEAD;
        }

        // Check if this position is part of the snake body
        for (let i = 1; i < snake.length; i++) {
            if (snake[i].x === x && snake[i].y === y) {
                return SNAKE_BODY;
            }
        }

        // Check if this position is food
        if (food.x === x && food.y === y) {
            return FOOD;
        }

        return EMPTY;
    };

    const rows: string[] = [];

    // Top border
    rows.push(CORNER_TL + BORDER_H.repeat(BOARD_WIDTH) + CORNER_TR);

    // Game rows
    for (let y = 0; y < BOARD_HEIGHT; y++) {
        let row = BORDER_V;
        for (let x = 0; x < BOARD_WIDTH; x++) {
            row += renderCell(x, y);
        }
        row += BORDER_V;
        rows.push(row);
    }

    // Bottom border
    rows.push(CORNER_BL + BORDER_H.repeat(BOARD_WIDTH) + CORNER_BR);

    return (
        <Box flexDirection="column">
            {rows.map((row, index) => (
                <Text key={index}>
                    {row.split('').map((char, charIndex) => {
                        if (char === SNAKE_HEAD) {
                            return <Text key={charIndex} color="green" bold>{char}</Text>;
                        }
                        if (char === SNAKE_BODY) {
                            return <Text key={charIndex} color="greenBright">{char}</Text>;
                        }
                        if (char === FOOD) {
                            return <Text key={charIndex} color="red">{char}</Text>;
                        }
                        if ([BORDER_H, BORDER_V, CORNER_TL, CORNER_TR, CORNER_BL, CORNER_BR].includes(char)) {
                            return <Text key={charIndex} color="cyan">{char}</Text>;
                        }
                        return <Text key={charIndex}>{char}</Text>;
                    })}
                </Text>
            ))}
        </Box>
    );
};
