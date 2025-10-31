// dailytwo/src/components/perfil/StatsChart.tsx
'use client'
import React from 'react'
import { Box, Skeleton, Typography, useTheme } from '@mui/material'
import { ResponsiveContainer, BarChart, XAxis, YAxis, Tooltip, Bar, CartesianGrid } from 'recharts'
import { glassmorphismStyle } from '@/theme/effects'
import { useStatsChart } from '@/app/hooks/useStatsChart'

// Tooltip custom
const CustomTooltip = ({ active, payload, label }: any) => {
    const theme = useTheme()
    if (active && payload && payload.length) {
        return (
            <Box sx={{ ...glassmorphismStyle(theme), p: 2 }}>
                <Typography variant="body2">{`${label}: ${payload[0].value} pontos`}</Typography>
            </Box>
        )
    }
    return null
}

export default function StatsChart() {
    const theme = useTheme()
    const { data, isLoading, user, fetchStats } = useStatsChart()

    React.useEffect(() => {
        if (user) fetchStats()
    }, [user, fetchStats])

    // IMPORTANTE: este componente agora espera que o pai defina a altura.
    if (isLoading) {
        return <Skeleton variant="rounded" sx={{ width: '100%', height: '100%' }} />
    }

    if (!data || data.length === 0) {
        return (
            <Box sx={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: 0 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>Pontos da Semana</Typography>
                <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ p: 2 }}>
                    Ainda não temos dados, complete suas tarefas!
                </Typography>
            </Box>
        )
    }

    return (
        <Box sx={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold', mb: 1 }}>Pontos da Semana</Typography>
            {/* Container que ocupa o espaço restante para o gráfico */}
            <Box sx={{ flex: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 5, right: 30, left: 0, bottom: 20 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
                        <XAxis dataKey="day" tick={{ fill: theme.palette.text.secondary }} tickLine={false} axisLine={false} />
                        <YAxis tick={{ fill: theme.palette.text.secondary }} tickLine={false} axisLine={false} />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                        <Bar dataKey="points" fill={theme.palette.primary.main} radius={[10, 10, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    )
}
