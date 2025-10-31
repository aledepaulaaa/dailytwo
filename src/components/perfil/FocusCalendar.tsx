'use client'
//dailytwo/src/components/perfil/FocusCalendar.tsx
import React from 'react'
import Calendar from 'react-calendar'
import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import { Typography } from '@mui/material'
import { useAuthStore } from '@/app/store/authStore'
import StyledCalendarWrapper from './StyledCalendarWrapper'
import useFocusCalendar from '@/app/hooks/useFocusCalendar'

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export default function FocusCalendar() {
    const { activeDate, historico, fetchHistorico, setActiveDate } = useFocusCalendar()
    const { user } = useAuthStore()

    React.useEffect(() => {
        fetchHistorico()
    }, [activeDate, user])

    const tileClassName = ({ date, view }: { date: Date, view: string }) => {
        if (view === 'month') {
            const dateString = date.toISOString().split('T')[0]
            const diaNoHistorico = historico.find(h => h.dia === dateString)
            if (diaNoHistorico && diaNoHistorico.concluido) {
                return 'day-completed'
            }
        }
        return null
    }

    return (
        <StyledCalendarWrapper>
            <Calendar
                onActiveStartDateChange={({ activeStartDate }) => setActiveDate(activeStartDate || new Date())}
                value={activeDate}
                tileClassName={tileClassName}
                showNeighboringMonth={false}
                // Traduz os nomes dos meses e dias se necessário
                formatShortWeekday={(locale, date) => ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'][date.getDay()]}
                navigationLabel={({ date }) => (
                    <Typography variant="body1" component="div" sx={{ fontWeight: 'bold' }}>
                        {capitalize(date.toLocaleString('pt-BR', { month: 'long', year: 'numeric' }))}
                    </Typography>
                )}
                prevLabel={<ChevronLeft />}
                nextLabel={<ChevronRight />}
                prev2Label={null} // Esconde os botões de navegação rápida de ano
                next2Label={null}
            />
        </StyledCalendarWrapper>
    )
}