// dailytwo/src/views/ProfileView.tsx
'use client'
import { glassmorphismStyle } from '@/theme/effects'
import GreetingHeader from '@/components/perfil/GreetingHeader'
import DailyProgressCircle from '@/components/perfil/DailyProgressCircle'
import UserStats from '@/components/perfil/UserStats'
import FocusCalendar from '@/components/perfil/FocusCalendar'
import { Box, Grid, Paper, Typography, useTheme } from '@mui/material'
import StatsChart from '@/components/perfil/StatsChart'
import { motion } from 'framer-motion'

const GlassCard = ({ children, sx = {} }: any) => {
    const theme = useTheme()
    return (
        <Paper
            elevation={0}
            sx={{
                ...glassmorphismStyle(theme),
                p: { xs: 2, sm: 3 },
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                justifyContent: 'flex-start',
                border: 'none',
                backgroundColor: 'transparent',
                minWidth: 0,
                ...sx,
            }}
        >
            {children}
        </Paper>
    )
}

export default function ProfileView() {
    return (
        <Box sx={{ p: { xs: 2, md: 3 }, margin: '0 auto', maxWidth: 1200 }}>
            <GreetingHeader />
            <Grid container spacing={3} sx={{ mt: 1 }}>
                <Grid size={{ xs: 12, sm: 12, md: 5 }}>
                    <GlassCard sx={{ minHeight: { xs: 280, sm: 320, md: 360 } }}>
                        <DailyProgressCircle />
                    </GlassCard>
                </Grid>

                <Grid size={{ xs: 12, sm: 12, md: 7 }}>
                    <Grid container spacing={2} alignItems="stretch">
                        <Grid size={{ xs: 12 }}>
                            <GlassCard sx={{ p: { xs: 1.5, sm: 2 } }}>
                                <UserStats />
                            </GlassCard>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column' }}>
                            <GlassCard
                                sx={{
                                    minHeight: { xs: 240, sm: 300, md: 340 },
                                    maxHeight: { xs: 'auto', sm: 380, md: 380 }, // <<< LIMITA ALTURA para evitar esticar demais
                                    height: '100%',
                                    p: 2,
                                    overflow: 'visible',
                                    pb: { xs: 1.5, sm: 2 }
                                }}
                            >
                                <Typography variant="h6" color="primary" textAlign="center" sx={{ fontWeight: 'bold', mb: 1 }}>
                                    Calendário de Foco
                                </Typography>

                                {/* Wrapper que garante que o calendar ocupe o espaço interno sem esticar além do maxHeight */}
                                <Box sx={{ flex: 1, height: '100%', minHeight: 0, overflow: 'hidden' }}>
                                    <FocusCalendar />
                                </Box>
                            </GlassCard>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column' }}>
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} style={{ width: '100%' }}>
                                <GlassCard sx={{ minHeight: { xs: 240, sm: 320, md: 340 }, height: '100%', p: 2 }}>
                                    <Box sx={{ flex: 1, height: '100%', minHeight: 0 }}>
                                        <StatsChart />
                                    </Box>
                                </GlassCard>
                            </motion.div>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    )
}
