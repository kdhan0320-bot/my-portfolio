import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main:         '#1E9BD7',
      light:        '#4DB8E8',
      dark:         '#1578AA',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main:         '#7F8FA4',
      light:        '#A0B0C4',
      dark:         '#5E6E82',
      contrastText: '#FFFFFF',
    },
    warning: {
      main:         '#FFB800',
      light:        '#FFC933',
      dark:         '#E6A500',
      contrastText: '#1A1A2E',
    },
    background: {
      default: '#8A9BB5',
      paper:   '#FFFFFF',
    },
    text: {
      primary:   '#1A1A2E',
      secondary: '#555555',
      disabled:  '#8A9BB5',
    },
    divider: '#E0E4EA',
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '2.125rem', fontWeight: 700 },
    h2: { fontSize: '1.75rem',  fontWeight: 600 },
    h3: { fontSize: '1.375rem', fontWeight: 600 },
    h4: { fontSize: '1.125rem', fontWeight: 500 },
    body1: { fontSize: '1rem',     fontWeight: 400 },
    body2: { fontSize: '0.875rem', fontWeight: 400 },
  },
  spacing: 8,
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(30, 155, 215, 0.18)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundColor: '#1A1A2E' },
      },
    },
  },
});

export default theme;
