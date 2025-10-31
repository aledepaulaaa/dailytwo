//dailytwo/src/app/hooks/useDailyTwo.ts
import { useRef } from 'react'
import { useSnackbar } from '@/context/SnackbarContext'
import { useDailyTwoStore } from '../store/dailyTwoStore'

export function useDailyTwo() {
    const { openSnackbar } = useSnackbar()
    const prevTasksRef = useRef(useDailyTwoStore.getState().dailyTasks)

    // Seleciona os estados e ações do store
    const {
        taskDrafts,
        dailyTasks,
        loading,
        setTaskDraft,
        iniciarDia,
        alternarTarefaConcluida,
        resetarDia,
    } = useDailyTwoStore()

    const isDayCompleted = dailyTasks?.every(t => t.isDone) ?? false
    const hasActiveTasks = dailyTasks !== null

    // Handlers que adicionam a camada de notificação
    const handleStartDay = async () => {
        const result = await iniciarDia()
        if (result.success) {
            openSnackbar("Foco definido! Um excelente Dois Dias para você.", 'success')
        } else {
            openSnackbar(result.error || "Ocorreu um erro.", 'warning')
        }
    }

    const handleToggleDone = (id: string) => {
        alternarTarefaConcluida(id)
        // A lógica de notificação para esta ação já está no useEffect do DailyTwoView
    }

    const handleResetDay = () => {
        resetarDia()
        openSnackbar("Foco resetado. Defina suas novas duas tarefas.", 'info')
    }

    return {
        // Estado
        taskDrafts,
        dailyTasks,
        loading,
        isDayCompleted,
        hasActiveTasks,
        prevTasksRef,
        // Handlers
        handleTaskDraftChange: setTaskDraft, // Renomeia para manter a interface consistente
        handleStartDay,
        handleToggleDone,
        handleResetDay,
    }
}