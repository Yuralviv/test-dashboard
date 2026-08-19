'use client';

import * as React from 'react';
import Box from '@mui/material/Box';

interface HighlightTextProps {
  query: string;
  text: string;
}

export function HighlightText({ query, text }: HighlightTextProps): React.JSX.Element {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return <>{text}</>;
  }

  const lowerText = text.toLowerCase();
  const lowerQuery = trimmedQuery.toLowerCase();
  const matchIndex = lowerText.indexOf(lowerQuery);

  if (matchIndex === -1) {
    return <>{text}</>;
  }

  return (
    <>
      {text.slice(0, matchIndex)}
      <Box
        component="mark"
        sx={{
          bgcolor: 'warning.light',
          borderRadius: 0.5,
          color: 'text.primary',
          px: 0.25,
        }}
      >
        {text.slice(matchIndex, matchIndex + trimmedQuery.length)}
      </Box>
      {text.slice(matchIndex + trimmedQuery.length)}
    </>
  );
}
