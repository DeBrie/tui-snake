import React from 'react';
import { Position } from '../types.js';
interface BoardProps {
    snake: Position[];
    food: Position;
}
export declare const Board: React.FC<BoardProps>;
export {};
