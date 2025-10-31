'use client'
//dailytwo/src/app/hooks/useFocusCalendar.ts
import React from "react"
import { useAuthStore } from "../store/authStore"
import { HistoricoDia } from "@/interfaces/IDailyTwo"

export default function useFocusCalendar() {
    const [activeDate, setActiveDate] = React.useState(new Date())
    const [historico, setHistorico] = React.useState<HistoricoDia[]>([])
    const { user } = useAuthStore()

    const fetchHistorico = async () => {
        if (!user) return
        const token = await user.getIdToken()
        const ano = activeDate.getFullYear()
        const mes = activeDate.getMonth() + 1

        try {
            const response = await fetch(`/api/usuario/historico?ano=${ano}&mes=${mes}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            const data = await response.json()
            if (response.ok) {
                setHistorico(data)
            }
        } catch (error) {
            console.error("Erro ao buscar histórico do calendário:", error)
        }
    }

    return {
        activeDate,
        setActiveDate,
        historico,
        fetchHistorico
    }
}