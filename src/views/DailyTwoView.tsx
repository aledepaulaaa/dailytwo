'use client'
//dailytwo/src/views/DailyTwoView.tsx
import React from 'react'
import { useSnackbar } from '@/context/SnackbarContext'
import ActiveStateView from '@/components/tarefas/ActiveStateView'
import { useDailyTwoStore } from '@/app/store/dailyTwoStore'
import { DailyTask } from '@/interfaces/IDailyTwo'
import ConversationalFormView from '@/components/ConversationalFormView'
import FocusTimerView from '@/views/FocusTimerView'
import { useAuthStore } from '@/app/store/authStore'
import { motion, AnimatePresence } from 'framer-motion'
import { Box, Skeleton, Typography } from '@mui/material'

export default function DailyTwoView() {
    const { openSnackbar } = useSnackbar()
    const { user } = useAuthStore()

    const { dailyTasks, loading, iniciarDia, alternarTarefaConcluida, resetarDia } = useDailyTwoStore()

    const hasActiveTasks = dailyTasks !== null
    const isDayCompleted = dailyTasks?.every(t => t.isDone) ?? false

    const prevTasksRef = React.useRef<DailyTask[] | null>(null)

    React.useEffect(() => {
        if (!dailyTasks) return

        const prevTasks = prevTasksRef.current
        const wasDayCompletedBefore = prevTasks?.every(t => t.isDone) ?? false

        if (isDayCompleted && !wasDayCompletedBefore) {
            openSnackbar("Dia concluído! Você dominou o Dois Dias! 🏆", 'success')
        }

        else if (!isDayCompleted) {
            const justCompletedTask = dailyTasks.find(currentTask => {
                const prevTaskState = prevTasks?.find(p => p.id === currentTask.id)
                return currentTask.isDone && prevTaskState && !prevTaskState.isDone
            })

            if (justCompletedTask) {
                openSnackbar("Tarefa essencial concluída!", 'info')
            }
        }

        prevTasksRef.current = dailyTasks

    }, [dailyTasks, isDayCompleted, openSnackbar])

    const handleResetDay = () => {
        resetarDia()
        openSnackbar("Foco resetado. Defina suas novas duas tarefas.", 'info')
    }

    const handleStartDayWithTasks = async (task1: string, task2: string) => {
        useDailyTwoStore.getState().setTaskDraft('task1', task1)
        useDailyTwoStore.getState().setTaskDraft('task2', task2)

        const result = await iniciarDia()
        if (result.success) {
            openSnackbar("Foco definido! Um excelente Dois Dias para você.", 'success')
        } else {
            openSnackbar(result.error || "Ocorreu um erro.", 'warning')
        }
    }

    const userName = user?.displayName?.split(' ')[0] || ''

    return (
        <Box
            sx={{
                p: { xs: 2, sm: 4 },
                width: '100%',
                maxWidth: 480,
                display: 'flex',
                flexDirection: 'column',
                border: 'none',
                boxShadow: 'none'
            }}
        >
            <Typography
                variant="h4"
                component={motion.h1}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                sx={{ fontWeight: 900, mb: 4, color: 'primary.main', textAlign: 'center' }}
            >
                DailyTwo
            </Typography>
            <AnimatePresence mode="wait">
                {!hasActiveTasks ? (
                    !userName ? (
                        <Skeleton variant="text" width="80%" height={80} />
                    ) : (
                        <ConversationalFormView
                            onTasksDefined={handleStartDayWithTasks}
                            isLoading={loading}
                            userName={userName}
                        />
                    )
                ) : (
                    <FocusTimerView />
                    // <ActiveStateView
                    //     tasks={dailyTasks!}
                    //     isDayCompleted={isDayCompleted}
                    //     onToggleDone={alternarTarefaConcluida}
                    //     onResetDay={handleResetDay}
                    // />
                )}
            </AnimatePresence>
        </Box>
    )
}