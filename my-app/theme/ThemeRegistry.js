'use client';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const etherealTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00F0FF', // Bioluminescent Cyan
      light: '#A3D9FF', // Soft ethereal blue
    },
    secondary: {
      main: '#B4AEE8', // Calming Lavender
    },
    background: {
      default: '#050914', // Deep, quiet midnight void
      paper: 'rgba(15, 23, 42, 0.4)', // Frosted glass baseline
    },
    text: {
      primary: '#F8FAFC',
      secondary: '#94A3B8', // Soft muted text for low eye strain
    },
  },
  typography: {
    fontFamily: '"Space Grotesk", "Inter", "Helvetica", sans-serif',
    h1: { fontWeight: 300, letterSpacing: '-0.02em', color: '#FFFFFF' },
    h2: { fontWeight: 400, letterSpacing: '-0.01em', color: '#F8FAFC' },
    h5: { fontWeight: 300, letterSpacing: '0.05em', color: '#A3D9FF' },
    button: { textTransform: 'none', fontWeight: 500, letterSpacing: '0.05em' },
  },
  shape: {
    borderRadius: 24, // Highly fluid, pill-like shapes
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: 'radial-gradient(circle at 50% 0%, #0D1B2A 0%, #050914 100%)',
          backgroundAttachment: 'fixed',
          transition: 'all 0.5s ease-in-out',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(5, 9, 20, 0.6) !important', // Glassmorphism nav
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '50px',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 10px 25px -5px rgba(0, 240, 255, 0.3)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.8) 0%, rgba(180, 174, 232, 0.8) 100%)',
          color: '#000',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
          transition: 'all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)',
          '&:hover': {
            transform: 'translateY(-10px)',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 20px 40px 0 rgba(0, 240, 255, 0.15)',
          },
        },
      },
    },
  },
});

export default function ThemeRegistry({ children }) {
  return (
    <ThemeProvider theme={etherealTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}