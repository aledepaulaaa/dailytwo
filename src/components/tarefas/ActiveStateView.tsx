'use client'
//dailytwo/src/components/ActiveStateView.tsx
import { ActiveStateViewProps, ANIMATION_DURATION } from '@/interfaces/IDailyTwo'
import { Box, Typography, Button, useTheme } from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'
import TaskItem from './TaskItem'

export default function ActiveStateView({ tasks, isDayCompleted, onToggleDone, onResetDay }: ActiveStateViewProps) {
    const theme = useTheme()

    return (
        <motion.div
            key="tasks"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: ANIMATION_DURATION }}
            style={{ width: '100%' }}
        >
            <Typography
                variant="h5"
                sx={{ mb: 2, textAlign: 'center', fontWeight: 700, color: isDayCompleted ? theme.palette.secondary.main : theme.palette.text.primary }}
            >
                {isDayCompleted ? "Dia Concluído! 🥳" : "Seu Foco de Hoje"}
            </Typography>
            <AnimatePresence>
                {tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onToggleDone={onToggleDone}
                        isDayCompleted={isDayCompleted}
                    />
                ))}
            </AnimatePresence>
            <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Button
                    onClick={onResetDay}
                    variant="text"
                    color="primary"
                    sx={{
                        opacity: isDayCompleted ? 1 : 0.7,
                        fontWeight: isDayCompleted ? 900 : 700
                    }}
                >
                    {isDayCompleted ? "Definir o Foco de Amanhã" : "Mudar Foco / Recomeçar"}
                </Button>
            </Box>
        </motion.div>
    )
}