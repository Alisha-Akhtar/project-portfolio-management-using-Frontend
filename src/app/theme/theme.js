import { createTheme } from '@mui/material/styles';

/**
 * ============================================================
 * GLOBAL THEME CONFIGURATION
 * ============================================================
 * Single source of truth for all colors, typography, spacing,
 * and component styling across the entire application.
 *
 * RULE: Never hardcode a color anywhere else in the app.
 * Always reference theme.palette.* so that changing a value
 * here propagates automatically across every screen.
 * ============================================================
 */

// Design tokens — the only place raw color values are allowed to live.
const tokens = {
  indigo: {
    50: '#EEF0FD',
    100: '#D9DDFA',
    300: '#8B92EF',
    400: '#6A6FE8',
    500: '#4B4FDB',
    600: '#3B3FC4',
    700: '#2F32A0',
    900: '#1D1F63',
  },
  amber: {
    300: '#FFCC66',
    500: '#F5A623',
    700: '#B9770E',
  },
  slate: {
    50: '#F7F8FA',
    100: '#EEF0F3',
    200: '#E2E5EA',
    300: '#C7CCD4',
    500: '#7C8593',
    700: '#4A5568',
    800: '#2D3340',
    900: '#171A21',
  },
  emerald: { light: '#4CAF7D', main: '#2E8B57', dark: '#1F6140' },
  ruby: { light: '#E57373', main: '#D64545', dark: '#A93232' },
  gold: { light: '#FFD180', main: '#E8A33D', dark: '#B87914' },
  sky: { light: '#64B5F6', main: '#2F80C8', dark: '#1D5A94' },
};

const createAppTheme = (mode = 'light') => {
  const isLight = mode === 'light';

  return createTheme({
    palette: {
      mode,
      primary: {
        light: tokens.indigo[300],
        main: tokens.indigo[500],
        dark: tokens.indigo[700],
        contrastText: '#FFFFFF',
      },
      secondary: {
        light: tokens.amber[300],
        main: tokens.amber[500],
        dark: tokens.amber[700],
        contrastText: '#1A1300',
      },
      success: tokens.emerald,
      error: tokens.ruby,
      warning: tokens.gold,
      info: tokens.sky,
      background: {
        default: isLight ? tokens.slate[50] : tokens.slate[900],
        paper: isLight ? '#FFFFFF' : tokens.slate[800],
      },
      text: {
        primary: isLight ? tokens.slate[900] : tokens.slate[50],
        secondary: isLight ? tokens.slate[500] : tokens.slate[300],
      },
      divider: isLight ? tokens.slate[200] : tokens.slate[700],
      grey: {
        50: tokens.slate[50],
        100: tokens.slate[100],
        200: tokens.slate[200],
        300: tokens.slate[300],
        500: tokens.slate[500],
        700: tokens.slate[700],
        800: tokens.slate[800],
        900: tokens.slate[900],
      },
    },

    shape: {
      borderRadius: 10,
    },

    spacing: 8,

    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontWeight: 700, fontSize: '2.5rem', letterSpacing: '-0.02em' },
      h2: { fontWeight: 700, fontSize: '2rem', letterSpacing: '-0.015em' },
      h3: { fontWeight: 700, fontSize: '1.625rem', letterSpacing: '-0.01em' },
      h4: { fontWeight: 600, fontSize: '1.375rem' },
      h5: { fontWeight: 600, fontSize: '1.125rem' },
      h6: { fontWeight: 600, fontSize: '1rem' },
      subtitle1: { fontWeight: 500 },
      subtitle2: { fontWeight: 500, fontSize: '0.8125rem' },
      body1: { fontSize: '0.9375rem' },
      body2: { fontSize: '0.8125rem' },
      button: { fontWeight: 600, textTransform: 'none' },
      overline: { fontWeight: 700, letterSpacing: '0.08em' },
      caption: { fontSize: '0.75rem' },
    },

    shadows: [
      'none',
      '0px 1px 2px rgba(23, 26, 33, 0.06)',
      '0px 2px 6px rgba(23, 26, 33, 0.07)',
      '0px 4px 10px rgba(23, 26, 33, 0.08)',
      '0px 6px 14px rgba(23, 26, 33, 0.09)',
      '0px 8px 18px rgba(23, 26, 33, 0.10)',
      ...Array(19).fill('0px 10px 24px rgba(23, 26, 33, 0.12)'),
    ],

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarColor: `${tokens.slate[300]} transparent`,
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: theme.shape.borderRadius,
            paddingInline: theme.spacing(2.5),
            paddingBlock: theme.spacing(1),
          }),
          containedPrimary: ({ theme }) => ({
            '&:hover': {
              backgroundColor: theme.palette.primary.dark,
            },
          }),
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: theme.shape.borderRadius * 1.4,
            border: `1px solid ${theme.palette.divider}`,
          }),
        },
      },
      MuiChip: {
        styleOverrides: {
          root: ({ theme }) => ({
            fontWeight: 600,
            borderRadius: theme.shape.borderRadius / 1.4,
          }),
        },
      },
      MuiTextField: {
        defaultProps: { size: 'small' },
      },
      MuiAppBar: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.text.primary,
            boxShadow: theme.shadows[1],
          }),
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: ({ theme }) => ({
            backgroundColor: theme.palette.background.paper,
            borderRight: `1px solid ${theme.palette.divider}`,
          }),
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderColor: theme.palette.divider,
          }),
        },
      },
    },
  });
};

export default createAppTheme;
