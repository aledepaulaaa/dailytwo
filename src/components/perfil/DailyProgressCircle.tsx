'use client'
//dailytwo/src/components/perfil/DailyProgressCircle.tsx
import { motion } from 'framer-motion'
import { useDailyTwoStore } from '@/app/store/dailyTwoStore'
// Importamos rotatingBorder e pulsingFocus
import { pulsingFocus } from '@/theme/calendarStyles'
import { Box, Typography, CircularProgress, useTheme } from '@mui/material'

export default function DailyProgressCircle() {
    const theme = useTheme()
    const { dailyTasks } = useDailyTwoStore()

    const tasksDone = dailyTasks?.filter(task => task.isDone).length || 0
    const totalTasks = dailyTasks?.length || 2
    const progress = totalTasks > 0 ? (tasksDone / totalTasks) * 100 : 0

    const circleSize = 180 // Tamanho do CircularProgress
    const pulseWrapperSize = circleSize + 20 // Tamanho do wrapper do pulso (para começar alinhado à borda)
    
    // Cor de base para o pulso (usando a cor secundária do tema)
    const pulseColor = theme.palette.secondary.main

    return (
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            {/* NOVO: Elemento que aplica o efeito de Pulso/Foco */}
            <Box
                sx={{
                    position: 'absolute',
                    width: pulseWrapperSize,
                    height: pulseWrapperSize,
                    borderRadius: '50%',
                    // O pulso é gerado pela sombra animada
                    '--pulse-color': `${pulseColor}80`, // Define a cor do pulso usando a variável CSS
                    animation: `${pulsingFocus} 2s infinite ease-out`,
                    zIndex: -1, // Fica atrás do círculo de progresso
                }}
            />
            
            {/* O elemento anterior que usava rotatingBorder foi removido ou substituído pelo pulso acima */}

            {/* Círculo de fundo */}
            <CircularProgress
                variant="determinate"
                value={100}
                size={circleSize}
                thickness={2}
                sx={{
                    position: 'absolute',
                    color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                }}
            />
            {/* Círculo de progresso animado */}
            <Box
                initial={{ rotate: -90 }}
                // Usamos o progresso para determinar o quanto o círculo deve girar (progress * 3.6 = degrees)
                animate={{ rotate: -90 + (progress * 3.6) }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                component={motion.div}
                sx={{
                    position: 'absolute',
                    width: circleSize,
                    height: circleSize,
                    borderRadius: '50%',
                    // Gradiente de cor para a borda do progresso
                    background: `conic-gradient(${theme.palette.primary.main} 0deg, ${theme.palette.secondary.main} 360deg)`,
                    // O mask-image cria o efeito de anel, deixando o centro transparente
                    maskImage: 'radial-gradient(transparent 85px, black 86px)', // Ajustado para 180px de tamanho (90px de raio)
                    WebkitMaskImage: 'radial-gradient(transparent 85px, black 86px)',
                    // Adiciona um pequeno toque de sombra para profundidade
                    boxShadow: `0 0 10px ${theme.palette.primary.main}50`,
                }}
            />
            {/* Conteúdo central */}
            <Box sx={{ textAlign: 'center', position: 'relative' }}>
                <Typography variant="h3" component="div" sx={{ fontWeight: 'bold' }}>
                    {tasksDone}
                    <Typography component="span" variant="h5">/{totalTasks}</Typography>
                </Typography>
                <Typography>
                    Tarefas Concluídas
                </Typography>
            </Box>
        </Box>
    )
}
