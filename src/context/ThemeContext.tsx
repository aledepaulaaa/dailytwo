'use client'
//dailytwo/src/context/ThemeContext.tsx
import React from 'react'
import { createCustomTheme } from '@/theme/theme'
import { ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material'

interface ThemeContextApi {
    mode: 'light' | 'dark'
    toggleColorMode: () => void
}

export const ThemeContext = React.createContext<ThemeContextApi>({
    mode: 'dark',
    toggleColorMode: () => { },
})

export const useThemeContext = () => React.useContext(ThemeContext)

export function ThemeContextProvider({ children }: { children: React.ReactNode }) {
    const [mode, setMode] = React.useState<'light' | 'dark'>('dark')

    React.useEffect(() => {
        const storedMode = localStorage.getItem('themeMode') as 'light' | 'dark'
        if (storedMode) {
            setMode(storedMode)
        } else if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setMode('dark')
        } else {
            setMode('light')
        }
    }, [])

    const colorMode = React.useMemo(
        () => ({
            mode,
            toggleColorMode: () => {
                setMode((prevMode) => {
                    const newMode = prevMode === 'light' ? 'dark' : 'light'
                    // Salva a preferência
                    localStorage.setItem('themeMode', newMode)
                    return newMode
                })
            },
        }),
        [mode],
    )

    const theme = React.useMemo(
        () => createCustomTheme(mode),
        [mode],
    )

    return (
        <ThemeContext.Provider value={colorMode}>
            <MuiThemeProvider theme={theme}>
                {/* CssBaseline é essencial para aplicar o reset CSS e as variáveis de tema */}
                <CssBaseline />
                {children}
            </MuiThemeProvider>
        </ThemeContext.Provider>
    )
}
