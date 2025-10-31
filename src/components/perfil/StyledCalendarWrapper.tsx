'use client'
///src/components/perfil/StyledCalendarWrapper.tsx
import { GlobalStyles, useTheme } from '@mui/material'
import { getCalendarStyles } from '@/theme/calendarStyles'

// Este componente aplica os estilos globais e renderiza seus filhos
export default function StyledCalendarWrapper({ children }: { children: React.ReactNode }) {
    const theme = useTheme()
    return (
        <>
            <GlobalStyles styles={getCalendarStyles(theme) as any} />
            {children}
        </>
    )
}