//dailytwo/src/views/FocusTimerView.tsx
'use client'
import { Box, Typography, Button, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useDailyTwoStore } from '@/app/store/dailyTwoStore'
import { glassmorphismStyle } from '@/theme/effects'
import { pulsingFocus } from '@/theme/calendarStyles' // Reutiliza a animação de pulso
import { useCountdown } from '@/app/hooks/useCountdown'

// Simulação de prazo - no app real, viria do `dailyTasks`
const prazoTarefa1 = new Date(new Date().getTime() + 12 * 60 * 60 * 1000)

export default function FocusTimerView() {
    const theme = useTheme()
    const { dailyTasks, alternarTarefaConcluida } = useDailyTwoStore()
    const { hours, minutes, seconds, isTimeUp } = useCountdown(prazoTarefa1)

    if (!dailyTasks) return null

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
            {dailyTasks.map((task, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <Box sx={{ ...glassmorphismStyle(theme), p: 3, width: '100%', maxWidth: 480 }}>
                        <Typography variant="h5">{task.text}</Typography>
                        {/* Lógica do Timer - simplificada por enquanto */}
                        <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
                            <Box
                                sx={{
                                    position: 'absolute', width: 80, height: 80, borderRadius: '50%',
                                    '--pulse-color': `${theme.palette.secondary.main}80`,
                                    animation: `${pulsingFocus} 2s infinite ease-out`,
                                }}
                            />
                            <Typography variant="h4">
                                {`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}
                            </Typography>
                        </Box>
                        <Button
                            variant="contained"
                            onClick={() => alternarTarefaConcluida(task.id)}
                            disabled={task.isDone}
                            sx={{ mt: 2 }}
                        >
                            {task.isDone ? 'Concluída!' : 'Concluir Foco'}
                        </Button>
                    </Box>
                </motion.div>
            ))}
        </Box>
    )
}