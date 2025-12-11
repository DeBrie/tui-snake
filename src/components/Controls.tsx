import React from 'react';
import { Box, Text } from 'ink';

export const Controls: React.FC = () => {
    return (
        <Box flexDirection="column" marginTop={1} borderStyle="single" borderColor="gray" paddingX={1}>
            <Text color="cyan" bold>Controls:</Text>
            <Text color="gray">↑/W - Up    ↓/S - Down    ←/A - Left    →/D - Right</Text>
            <Text color="gray">SPACE - Pause    R - Restart    Q/ESC - Quit</Text>
        </Box>
    );
};
