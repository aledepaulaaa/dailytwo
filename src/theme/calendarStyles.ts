import { Theme } from '@mui/material/styles'
import { keyframes, SxProps } from '@mui/system'

export const pulsingFocus = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 0 0 var(--pulse-color, #8c52ff40); }
  50% { transform: scale(1.02); box-shadow: 0 0 30px 12px transparent; }
  100% { transform: scale(1); box-shadow: 0 0 0 0 transparent; }
`

export const getCalendarStyles = (theme: Theme): SxProps<Theme> => ({
    '.react-calendar': {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: 'none',
        background: 'transparent',
    },

    '.react-calendar__navigation': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing(0, 1),
        marginBottom: theme.spacing(1),
    },

    '.react-calendar__navigation button': {
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: theme.palette.text.primary,
        borderRadius: '50%',
        width: 36,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background-color 0.15s ease',
        '&:hover': {
            backgroundColor: `${theme.palette.primary.main}18`,
        },
        // garante que o svg das setas fique visível e dimensionado
        '& svg': {
            width: 18,
            height: 18,
            color: 'inherit',
        },
    },

    '.react-calendar__navigation__label': {
        fontWeight: 'bold !important',
        fontSize: '1.05rem !important',
        flexGrow: '0 !important',
    },

    '.react-calendar__month-view': {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
    },

    '.react-calendar__month-view__weekdays': {
        display: 'flex',
        gap: theme.spacing(0.5),
        marginBottom: theme.spacing(0.5),
    },
    '.react-calendar__month-view__weekdays__weekday': {
        flex: '1 1 0',
        textAlign: 'center',
        color: theme.palette.text.secondary,
    },

    '.react-calendar__month-view__weeks': {
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gridAutoRows: '1fr',
        gap: theme.spacing(1),
        flex: '1 1 auto',
        minHeight: 0,
        maxHeight: '100%',
    },

    '.react-calendar__month-view__week': {
        display: 'contents',
    },

    '.react-calendar__tile': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        aspectRatio: '1 / 1',
        width: '100%',
        padding: 0,
        borderRadius: '50%',
        background: 'transparent',
        border: 'none',
        color: theme.palette.text.primary,
        minWidth: 0,
        minHeight: 0,
        transition: 'background-color 0.12s ease',
        position: 'relative',   // permitido posicionar pseudo-elementos
        overflow: 'visible',    // importante para mostrar o pulso fora do tile
        '& abbr': {
            position: 'relative',
            zIndex: 2, // o número do dia fica acima do pulso
            transform: 'none',
        },
    },

    '.react-calendar__tile:enabled:hover, .react-calendar__tile:enabled:focus': {
        background: `${theme.palette.primary.main}20`,
    },

    '.react-calendar__month-view__days__day--neighboringMonth': {
        color: theme.palette.text.disabled,
    },

    // HOJE - ajustar o pseudo-elemento para um pulso completo e circular
    '.react-calendar__tile--now': {
        // visual do próprio tile (leve fundo e borda)
        background: `${theme.palette.primary.main}18`,
        fontWeight: 'bold',
        border: `1px solid ${theme.palette.primary.main}`,
        position: 'relative',
        overflow: 'visible', // permite que o pseudo-elemento ultrapasse o tile
        zIndex: 1,

        // pulso atrás do tile (pseudo-elemento ::after)
        '&::after': {
            content: '""',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            // Tamanho maior que o tile — começa alinhado à borda e expande com box-shadow
            width: '200%',      // você pode ajustar: 180% | 200% | 220%
            height: '200%',
            borderRadius: '50%',
            // cor do pulso via variável, igual ao DailyProgressCircle
            '--pulse-color': `${theme.palette.secondary.main}80`,
            background: 'transparent',
            // animação que simula pulso (usa box-shadow e transform)
            animation: `${pulsingFocus} 2s infinite ease-out`,
            // um box-shadow inicial para dar presença (opcional)
            boxShadow: `0 0 30px 12px var(--pulse-color)`,
            zIndex: 0,
            pointerEvents: 'none',
            // evita que browsers cortem a sombra (mas o ancestor também precisa permitir overflow)
        },
    },
})
