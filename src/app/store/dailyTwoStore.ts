//dailytwo/src/app/store/dailyTwoStore.ts
import { create } from 'zustand'
import { DailyTask } from '@/interfaces/IDailyTwo'
import { useAuthStore } from './authStore'

// Define a "forma" do nosso estado
interface DailyTwoState {
    taskDrafts: { task1: string, task2: string }
    dailyTasks: DailyTask[] | null
    loading: boolean
    showWelcomeScreen: boolean
}

// Define as ações que podem modificar o estado
interface DailyTwoActions {
    setTaskDraft: (field: 'task1' | 'task2', value: string) => void
    iniciarDia: () => Promise<{ success: boolean, error?: string }>
    alternarTarefaConcluida: (id: string) => void
    resetarDia: () => void
    hideWelcomeScreen: () => void
}

// Estado inicial do nosso store
const estadoInicial: DailyTwoState = {
    taskDrafts: { task1: '', task2: '' },
    dailyTasks: null,
    loading: false,
    showWelcomeScreen: true
}

export const useDailyTwoStore = create<DailyTwoState & DailyTwoActions>((set, get) => ({
    ...estadoInicial,
    setTaskDraft: (field, value) => {
        set(state => ({
            taskDrafts: { ...state.taskDrafts, [field]: value }
        }))
    },
    iniciarDia: async () => {
        const { taskDrafts } = get()
        const { user } = useAuthStore.getState()

        if (!user) {
            return { success: false, error: "Você precisa estar logado para iniciar o dia." }
        }

        if (!taskDrafts.task1 || !taskDrafts.task2) {
            return { success: false, error: "Defina as duas tarefas essenciais para começar." }
        }

        set({ loading: true })

        const token = await user.getIdToken()

        const response = await fetch('/api/tarefas/criar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                tarefa1Texto: taskDrafts.task1,
                tarefa2Texto: taskDrafts.task2,
            })
        })

        const result = await response.json()

        if (response.ok) {
            set({ dailyTasks: result, loading: false })
            return { success: true }
        } else {
            set({ loading: false })
            return { success: false, error: result.error || "Falha ao iniciar o dia." }
        }
    },
    alternarTarefaConcluida: (id) => {
        const estadoOriginal = get().dailyTasks
        const { user } = useAuthStore.getState()

        if (!user) {
            console.error("Tentativa de atualizar tarefa sem usuário logado.")
            return;
        }

        const isDayCompleted = estadoOriginal?.every(t => t.isDone) ?? false
        if (isDayCompleted) return

        // Atualização Otimista
        set(state => ({
            dailyTasks: state.dailyTasks?.map(task =>
                task.id === id ? { ...task, isDone: !task.isDone } : task
            ) || null
        }))

        // Sincronização com Servidor
        const partesId = id.split('-')
        const idDoDia = partesId.slice(0, 3).join('-')
        const indiceTarefa = parseInt(partesId[3], 10)
        const tarefaAlterada = get().dailyTasks?.find(t => t.id === id)

        if (tarefaAlterada) {
            (async () => {
                const token = await user.getIdToken();
                const response = await fetch('/api/tarefas/atualizar', {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        idDoDia,
                        indiceTarefa,
                        novoStatus: tarefaAlterada.isDone,
                    })
                })

                if (!response.ok) {
                    // Reverte em caso de falha
                    console.error("Falha ao sincronizar atualização da tarefa.")
                    set({ dailyTasks: estadoOriginal })
                }
            })()
        }
    },
    hideWelcomeScreen: () => set({ showWelcomeScreen: false }),
    resetarDia: () => {
        set(estadoInicial) // Reseta para o estado inicial
    },
}))