'use client'
//dailytwo/src/components/DraftStateView.tsx
import { Typography, TextField, Button, CircularProgress, useTheme } from '@mui/material'
import { ArrowRightAlt } from '@mui/icons-material'
import { motion } from 'framer-motion'
import { ANIMATION_DURATION, DraftStateViewProps } from '@/interfaces/IDailyTwo'

export default function DraftStateView({ task1, task2, onTaskChange, onStartDay, isLoading }: DraftStateViewProps) {
    const theme = useTheme()

    return (
        <motion.div
            key="inputs"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: ANIMATION_DURATION }}
            style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: theme.spacing(3) }}
        >
            <Typography variant="h6" fontWeight="bold" color="textSecondary" sx={{ textAlign: 'center' }}>
                Quais são as **2** tarefas que *vão* acontecer hoje?
            </Typography>
            <motion.div whileFocus={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}>
                <TextField
                    fullWidth
                    label="Tarefa Essencial #1"
                    value={task1}
                    onChange={(e) => onTaskChange('task1', e.target.value)}
                    autoFocus
                />
            </motion.div>
            <motion.div whileFocus={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}>
                <TextField
                    fullWidth
                    label="Tarefa Essencial #2"
                    value={task2}
                    onChange={(e) => onTaskChange('task2', e.target.value)}
                />
            </motion.div>
            <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={onStartDay}
                disabled={isLoading || !task1 || !task2}
                endIcon={isLoading ? null : <ArrowRightAlt />}
                sx={{ borderRadius: 10, mt: 2 }}
            >
                {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Começar o Foco'}
            </Button>
        </motion.div>
    )
}