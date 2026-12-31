import { createTheme } from '@mui/material/styles'
import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'
import '@fontsource/roboto/latin-700.css'

export default createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#a9cffd', dark: '#3f93fb', contrastText: '#0b1a2e' },
    background: { default: '#090d12', paper: '#14181d' },
    text: { primary: '#ffffff', secondary: '#bec8d6' },
    divider: '#2b333c',
  },
  typography: {
    h1: {
      fontSize: 'clamp(2.5rem,5vw,4rem)',
      letterSpacing: '-.04em',
      fontWeight: 500,
    },
    h2: { fontSize: 'clamp(1.65rem,3vw,2.15rem)', letterSpacing: '-.025em' },
    h3: { fontSize: '1.25rem', fontWeight: 500 },
    button: { textTransform: 'none' },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: {
      styleOverrides: { root: { borderRadius: 100, paddingInline: 20 } },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollPaddingTop: 88 },
        body: { overflowWrap: 'anywhere' },
        '::selection': { backgroundColor: '#153e71' },
      },
    },
    MuiCardContent: { styleOverrides: { root: { padding: 24 } } },
  },
})
