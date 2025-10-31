//dailytwo/src/components/perfil/GreetingHeader.tsx
'use client'
import React from 'react'
import { useAuthStore } from '@/app/store/authStore'
import { Box, Grid, Typography, useTheme } from '@mui/material'
import { LightModeOutlined, NightlightOutlined, WbCloudyOutlined } from '@mui/icons-material'

export default function GreetingHeader() {
    const { user } = useAuthStore()
    const [greeting, setGreeting] = React.useState({ text: '', Icon: LightModeOutlined })
    const theme = useTheme()

    React.useEffect(() => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) {
            setGreeting({ text: 'Bom dia', Icon: LightModeOutlined })
        } else if (hour >= 12 && hour < 18) {
            setGreeting({ text: 'Boa tarde', Icon: WbCloudyOutlined })
        } else {
            setGreeting({ text: 'Boa noite', Icon: NightlightOutlined })
        }
    }, [])

    const displayName = user?.displayName?.split(' ')[0] || 'Usuário(a)'

    return (
        <Grid size={{ xs: 12 }} display="flex" gap={2}>
            <Box>
                <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
                    {greeting.text}, {displayName}!
                </Typography>
                <Typography color="secondary">Vamos ver seu progresso de hoje.</Typography>
            </Box>
            <greeting.Icon sx={{ fontSize: 30, color: theme.palette.mode === "dark" ? theme.palette.primary.dark : theme.palette.secondary.light }} />
        </Grid>
    )
}