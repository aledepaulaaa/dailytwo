//dailytwo/src/app/hooks/useFocusHistory.ts
'use client'
import React from 'react'
import { useCallback } from 'react'
import { useAuthStore } from '@/app/store/authStore'
import { useSnackbar } from '@/context/SnackbarContext'

export function useFocusHistory() {
    const [dias, setDias] = React.useState<any[]>([])
    const [isLoading, setIsLoading] = React.useState(false)
    const [proximoCursor, setProximoCursor] = React.useState<string | null>(null)
    const [hasMore, setHasMore] = React.useState(true)
    const { user } = useAuthStore()
    const { openSnackbar } = useSnackbar()

    const fetchHistory = useCallback(async (cursor: string | null) => {
        if (!user || isLoading) return
        setIsLoading(true)
        try {
            const token = await user.getIdToken()
            const response = await fetch(`/api/usuario/historico-paginado?cursor=${cursor || ''}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            const data = await response.json()
            if (response.ok) {
                setDias(prev => cursor ? [...prev, ...data.dias] : data.dias)
                setProximoCursor(data.proximoCursor)
                if (!data.proximoCursor) {
                    setHasMore(false)
                }
            }
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }, [user])

    const handleDelete = async (diaId: string) => {
        const token = await useAuthStore.getState().user?.getIdToken()
        if (!token) return

        try {
            const response = await fetch(`/api/tarefas/deletar/${diaId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            })

            if (!response.ok) {
                throw new Error("Falha ao deletar o dia de foco.")
            }

            // ✅ 2. Remove o item do estado local em vez de re-buscar.
            setDias(prevDias => prevDias.filter(dia => dia.id !== diaId))
            openSnackbar("Dia de foco excluído com sucesso.", 'success')

        } catch (error) {
            openSnackbar("Problema no servidor, tente novamente mais tarde.", 'error')
        }
    }

    return {
        dias,
        isLoading,
        hasMore,
        proximoCursor,
        fetchHistory,
        handleDelete
    }
}