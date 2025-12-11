import React from 'react';
interface GameInfoProps {
    score: number;
    highScore: number;
    isPaused: boolean;
    gameOver: boolean;
}
export declare const GameInfo: React.FC<GameInfoProps>;
export {};
