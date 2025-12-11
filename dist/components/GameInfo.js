import React from 'react';
import { Box, Text } from 'ink';
export const GameInfo = ({ score, highScore, isPaused, gameOver }) => {
    return (React.createElement(Box, { flexDirection: "column", marginTop: 1 },
        React.createElement(Box, null,
            React.createElement(Text, { color: "yellow", bold: true }, "Score: "),
            React.createElement(Text, { color: "white" }, score),
            React.createElement(Text, null, "  "),
            React.createElement(Text, { color: "magenta", bold: true }, "High Score: "),
            React.createElement(Text, { color: "white" }, highScore)),
        isPaused && !gameOver && (React.createElement(Box, { marginTop: 1 },
            React.createElement(Text, { color: "yellow", bold: true }, "\u23F8 PAUSED - Press SPACE to resume"))),
        gameOver && (React.createElement(Box, { flexDirection: "column", marginTop: 1 },
            React.createElement(Text, { color: "red", bold: true }, "\uD83D\uDC80 GAME OVER!"),
            React.createElement(Text, { color: "gray" }, "Press R to restart")))));
};
