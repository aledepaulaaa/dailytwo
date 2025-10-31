'use client'
//dailytwo/src/components/perfil/UserStats.tsx
import { glassmorphismStyle } from '@/theme/effects'
import { useProfileStore } from '@/app/store/profileStore'
import { StarBorderOutlined, LocalFireDepartmentOutlined, EventAvailableOutlined } from '@mui/icons-material'
import { Box, Grid, Skeleton, Typography, useTheme } from '@mui/material'

const StatCard = ({ icon, value, label }: any) => {
    const theme = useTheme()

    return (
        <Box sx={{ ...glassmorphismStyle(theme), p: 1.5, textAlign: 'center' , height: 170, width: "100%" }}>
            {icon}
            <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mt: 1 }}>{value}</Typography>
            <Typography variant="body2" textAlign="center" color="primary">{label}</Typography>
        </Box>
    )
}

export default function UserStats() {
    const { profile, isLoading } = useProfileStore()

    if (isLoading) {
        return <Skeleton variant="rounded" height={80} />
    }

    const stats = {
        points: profile?.pontos || 0,
        streak: profile?.streak || 0,
        daysCompleted: 12
    }

    return (
        <Box>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>Suas Conquistas</Typography>
            <Grid container spacing={2} alignItems="center">
                <Grid size={{ xs: 4 }}>
                    <StatCard icon={<StarBorderOutlined color="primary" />} value={stats.points} label="Pontos Totais" />
                </Grid>
                <Grid size={{ xs: 4 }}>
                    <StatCard icon={<LocalFireDepartmentOutlined color="primary" />} value={`${stats.streak} dias`} label="Em Foco" />
                </Grid>
                <Grid size={{ xs: 4 }}>
                    <StatCard icon={<EventAvailableOutlined color="primary" />} value={stats.daysCompleted} label="Dias Concluídos" />
                </Grid>
            </Grid>
        </Box>
    )
}