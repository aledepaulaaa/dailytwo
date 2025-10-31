//dailytwo/src/app/hooks/useStatsChart.ts
'use client'
import React from 'react'
import { useAuthStore } from '@/app/store/authStore'

export function useStatsChart() {
    const [data, setData] = React.useState([])
    const [isLoading, setIsLoading] = React.useState(true)
    const { user } = useAuthStore()

    const fetchStats = React.useCallback(async () => {
        if (!user) return
        setIsLoading(true)
        try {
            const token = await user.getIdToken()
            const response = await fetch('/api/usuario/estatisticas', {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            if (!response.ok) throw new Error("Falha ao buscar estatísticas.")
            const statsData = await response.json()
            setData(statsData)
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }, [user])

    return { data, isLoading, fetchStats, user }
}