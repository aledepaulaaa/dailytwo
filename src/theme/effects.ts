//dailytwo/src/theme/effects.ts
import { keyframes, SxProps, Theme } from '@mui/material/styles'

export const glassmorphismStyle = (theme: Theme): SxProps<Theme> => ({
    backgroundColor: theme.palette.mode === 'dark'
        ? '#28282899' // Um pouco mais claro que o fundo para destacar
        : '#ffffff80',
    backdropFilter: 'blur(12px)',
    border: '1px solid',
    borderColor: theme.palette.mode === 'dark'
        ? '#ffffff1a'
        : '#c8c8c866',
    borderRadius: '16px',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
})

// Animação para o ícone do Plus
export const colorChange = keyframes`
  0% { color: #9D46FF }
  50% { color: #00beeeff }
  100% { color: #005B5C }
`

// Animação para o fundo do dialog
export const animatedGradient = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`