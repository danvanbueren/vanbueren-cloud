'use client'

import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#050010',
      paper: 'rgba(15, 10, 26, 0.78)',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(160, 110, 255, 0.12)',
        },
      },
    },
  },
})

export default theme


