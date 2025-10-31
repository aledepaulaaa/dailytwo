//dailytwo/src/app/store/profileStore.ts
import { ProfileState } from '@/interfaces/IDailyTwo'
import { create } from 'zustand'

export const useProfileStore = create<ProfileState>((set) => ({
    profile: null,
    isLoading: true,
    fetchProfile: async (token) => {
        set({ isLoading: true })
        try {
            const response = await fetch('/api/usuario/perfil', {
                headers: { 'Authorization': `Bearer ${token}` },
            })

            // ✅ Se a resposta for 404, é um caso esperado. Apenas paramos o loading.
            if (response.status === 404) {
                set({ profile: null, isLoading: false })
                return
            }

           if (!response.ok) {
                console.error(`Falha ao buscar perfil. Status: ${response.status} ${response.statusText}`)
                // Não lançamos erro, apenas paramos o loading e mantemos o profile nulo.
                set({ isLoading: false })
                return
            }

            const data = await response.json()
            set({ profile: data, isLoading: false })
        } catch (error) {
            console.error("Erro inesperado ao buscar perfil:", error)
            set({ isLoading: false })
        }
    },
}))