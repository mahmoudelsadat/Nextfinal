'use client';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#D4AF37', // Premium Gold
    },
    background: {
      default: '#060700', // Deep Brand Black
      paper: '#0f1100', // Slightly lighter for cards
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#D4AF37',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, color: '#D4AF37' },
    h2: { fontWeight: 600, color: '#D4AF37' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0, // Sharp, elegant edges
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #D4AF37',
          borderRadius: '4px',
        },
      },
    },
  },
});

export default function ThemeRegistry({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}