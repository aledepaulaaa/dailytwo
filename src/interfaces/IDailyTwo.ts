//dailytwo/src/interfaces/IDailyTwo.ts
export interface DraftStateViewProps {
    task1: string
    task2: string
    onTaskChange: (field: 'task1' | 'task2', value: string) => void
    onStartDay: () => void
    isLoading: boolean
}

export interface DailyTask {
    id: string
    text: string
    isDone: boolean
}

export interface ActiveStateViewProps {
    tasks: DailyTask[]
    isDayCompleted: boolean
    onToggleDone: (id: string) => void
    onResetDay: () => void
}

export interface ITaskItem {
    task: DailyTask
    onToggleDone: (id: string) => void
    isDayCompleted: boolean
}

export interface AppTabsProps {
    activeTab: number
    setActiveTab: (newValue: number) => void
}

export interface Notification {
    id: number
    message: string
    read: boolean
}

export interface NotificationState {
    notifications: Notification[]
    unreadCount: number
    addNotification: (message: string) => void
    markAllAsRead: () => void
}

export interface ProfileData {
    nome: string
    email: string
    apelido: string
    pontos: number
    streak: number
    telefone?: string
    photoURL?: string
    isPlus: boolean
}

export interface ProfileState {
    profile: ProfileData | null
    isLoading: boolean
    fetchProfile: (token: string) => Promise<void>
}

export type HistoricoDia = { dia: string, concluido: boolean }

export const ANIMATION_DURATION = 0.5

export interface PlanCardProps {
    title: string
    price: string
    description: string
    features: string[]
    priceId?: string // ID do preço da Stripe (opcional para o plano grátis)
    isFeatured?: boolean
    isCurrentPlan?: boolean // Para saber se é o plano atual do usuário
    isLoading: boolean
    onSubscribe: (priceId: string) => void // A função que será chamada no clique
}