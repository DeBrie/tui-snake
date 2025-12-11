import React from 'react';
import { Box, Text } from 'ink';
import { BOARD_WIDTH, BOARD_HEIGHT } from '../types.js';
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
export const Board = ({ snake, food }) => {
    const renderCell = (x, y) => {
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
    const rows = [];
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
    return (React.createElement(Box, { flexDirection: "column" }, rows.map((row, index) => (React.createElement(Text, { key: index }, row.split('').map((char, charIndex) => {
        if (char === SNAKE_HEAD) {
            return React.createElement(Text, { key: charIndex, color: "green", bold: true }, char);
        }
        if (char === SNAKE_BODY) {
            return React.createElement(Text, { key: charIndex, color: "greenBright" }, char);
        }
        if (char === FOOD) {
            return React.createElement(Text, { key: charIndex, color: "red" }, char);
        }
        if ([BORDER_H, BORDER_V, CORNER_TL, CORNER_TR, CORNER_BL, CORNER_BR].includes(char)) {
            return React.createElement(Text, { key: charIndex, color: "cyan" }, char);
        }
        return React.createElement(Text, { key: charIndex }, char);
    }))))));
};
