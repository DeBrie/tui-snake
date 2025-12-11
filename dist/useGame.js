import { useState, useEffect, useCallback, useRef } from "react";
import { BOARD_WIDTH, BOARD_HEIGHT, INITIAL_SPEED, } from "./types.js";
const getRandomPosition = (snake) => {
    let position;
    do {
        position = {
            x: Math.floor(Math.random() * BOARD_WIDTH),
            y: Math.floor(Math.random() * BOARD_HEIGHT),
        };
    } while (snake.some((segment) => segment.x === position.x && segment.y === position.y));
    return position;
};
const getInitialState = () => {
    const initialSnake = [
        { x: Math.floor(BOARD_WIDTH / 2), y: Math.floor(BOARD_HEIGHT / 2) },
        { x: Math.floor(BOARD_WIDTH / 2) - 1, y: Math.floor(BOARD_HEIGHT / 2) },
        { x: Math.floor(BOARD_WIDTH / 2) - 2, y: Math.floor(BOARD_HEIGHT / 2) },
    ];
    return {
        snake: initialSnake,
        food: getRandomPosition(initialSnake),
        direction: "RIGHT",
        score: 0,
        gameOver: false,
        isPaused: false,
        highScore: 0,
    };
};
export const useGame = () => {
    const [gameState, setGameState] = useState(getInitialState);
    const directionRef = useRef(gameState.direction);
    const lastDirectionRef = useRef(gameState.direction);
    const changeDirection = useCallback((newDirection) => {
        const opposites = {
            UP: "DOWN",
            DOWN: "UP",
            LEFT: "RIGHT",
            RIGHT: "LEFT",
        };
        // Prevent reversing direction
        if (opposites[newDirection] !== lastDirectionRef.current) {
            directionRef.current = newDirection;
        }
    }, []);
    const resetGame = useCallback(() => {
        setGameState((prev) => ({
            ...getInitialState(),
            highScore: prev.highScore,
        }));
        directionRef.current = "RIGHT";
        lastDirectionRef.current = "RIGHT";
    }, []);
    const togglePause = useCallback(() => {
        setGameState((prev) => ({
            ...prev,
            isPaused: !prev.isPaused,
        }));
    }, []);
    const moveSnake = useCallback(() => {
        setGameState((prev) => {
            if (prev.gameOver || prev.isPaused)
                return prev;
            const direction = directionRef.current;
            lastDirectionRef.current = direction;
            const head = prev.snake[0];
            const directionDeltas = {
                UP: { x: 0, y: -1 },
                DOWN: { x: 0, y: 1 },
                LEFT: { x: -1, y: 0 },
                RIGHT: { x: 1, y: 0 },
            };
            const delta = directionDeltas[direction];
            const newHead = { x: head.x + delta.x, y: head.y + delta.y };
            // Check wall collision
            if (newHead.x < 0 ||
                newHead.x >= BOARD_WIDTH ||
                newHead.y < 0 ||
                newHead.y >= BOARD_HEIGHT) {
                return {
                    ...prev,
                    gameOver: true,
                    highScore: Math.max(prev.highScore, prev.score),
                };
            }
            // Check self collision
            if (prev.snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
                return {
                    ...prev,
                    gameOver: true,
                    highScore: Math.max(prev.highScore, prev.score),
                };
            }
            const newSnake = [newHead, ...prev.snake];
            let newFood = prev.food;
            let newScore = prev.score;
            // Check food collision
            if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
                newFood = getRandomPosition(newSnake);
                newScore = prev.score + 10;
            }
            else {
                newSnake.pop();
            }
            return {
                ...prev,
                snake: newSnake,
                food: newFood,
                score: newScore,
                direction,
            };
        });
    }, []);
    // Game loop
    useEffect(() => {
        if (gameState.gameOver || gameState.isPaused)
            return;
        const speed = Math.max(50, INITIAL_SPEED - Math.floor(gameState.score / 50) * 10);
        const interval = setInterval(moveSnake, speed);
        return () => clearInterval(interval);
    }, [gameState.gameOver, gameState.isPaused, gameState.score, moveSnake]);
    return {
        gameState,
        changeDirection,
        resetGame,
        togglePause,
    };
};
