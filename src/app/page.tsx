'use client'
//dailytwo/src/app/page.tsx
import React from 'react'
import { Box, Skeleton, Typography, useTheme } from '@mui/material' // Importamos useTheme
import AuthView from '@/views/AuthView'
import WelcomeScreen from '@/views/WelcomeScreen'
import { AnimatePresence } from 'framer-motion'
import { useAuthStore } from './store/authStore'
import { useDailyTwoStore } from './store/dailyTwoStore'
import MainLayout from '@/views/MainLayout'

export default function Home() {
    const [isClient, setIsClient] = React.useState(false)
    const showWelcome = useDailyTwoStore((state) => state.showWelcomeScreen)
    const { user, isLoading: isAuthLoading } = useAuthStore()
    const theme = useTheme()

    React.useEffect(() => {
        // Confirma que o código está rodando no lado do cliente
        setIsClient(true)
    }, [])

    const dynamicBackground = theme.palette.mode === 'dark'
        ? 'radial-gradient(circle, rgba(63,39,94,1) 0%, rgba(10,10,10,1) 50%)'
        : 'radial-gradient(circle, #99b6b6ef 0%, #ffffffff 50%)'

   const initialBackground = '#0a0a0a'

    // O estilo de fundo final é o fixo no SSR, e o dinâmico no cliente.
    const backgroundStyle = isClient ? dynamicBackground : initialBackground

    const renderContent = () => {
        if (!isClient) {
            return <Skeleton variant="rounded" animation="pulse" width={320} height={600} />
        }
        
        if (isAuthLoading) {
            return <Skeleton variant="rounded" width={350} height={400} />
        }

        if (!user) {
            return <AuthView />
        }

        return <MainLayout />
    }

    return (
        <Box
            sx={{
                minHeight: '100vh',
                width: "100%",
                overflow: "hidden",
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: backgroundStyle, 
            }}
        >
            <AnimatePresence>
                {showWelcome && isClient && <WelcomeScreen />}
            </AnimatePresence>
            {renderContent()}
        </Box>
    )
}
