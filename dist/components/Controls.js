import React from 'react';
import { Box, Text } from 'ink';
export const Controls = () => {
    return (React.createElement(Box, { flexDirection: "column", marginTop: 1, borderStyle: "single", borderColor: "gray", paddingX: 1 },
        React.createElement(Text, { color: "cyan", bold: true }, "Controls:"),
        React.createElement(Text, { color: "gray" }, "\u2191/W - Up    \u2193/S - Down    \u2190/A - Left    \u2192/D - Right"),
        React.createElement(Text, { color: "gray" }, "SPACE - Pause    R - Restart    Q/ESC - Quit")));
};
