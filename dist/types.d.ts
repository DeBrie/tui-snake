export interface Position {
    x: number;
    y: number;
}
export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
export interface GameState {
    snake: Position[];
    food: Position;
    direction: Direction;
    score: number;
    gameOver: boolean;
    isPaused: boolean;
    highScore: number;
}
export declare const BOARD_WIDTH = 30;
export declare const BOARD_HEIGHT = 15;
export declare const INITIAL_SPEED = 150;
