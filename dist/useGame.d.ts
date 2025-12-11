import { Direction, GameState } from "./types.js";
export declare const useGame: () => {
    gameState: GameState;
    changeDirection: (newDirection: Direction) => void;
    resetGame: () => void;
    togglePause: () => void;
};
