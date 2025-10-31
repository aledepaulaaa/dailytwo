//dailytwo/src/store/notificationStore.ts
import { create } from 'zustand'
import { NotificationState } from '@/interfaces/IDailyTwo'

export const useNotificationStore = create<NotificationState>((set) => ({
    notifications: [],
    unreadCount: 0,
    addNotification: (message) => set((state) => ({
        notifications: [{ id: Date.now(), message, read: false }, ...state.notifications],
        unreadCount: state.unreadCount + 1,
    })),
    markAllAsRead: () => set((state) => ({
        notifications: state.notifications.map(n => ({ ...n, read: true })),
        unreadCount: 0,
    })),
}))