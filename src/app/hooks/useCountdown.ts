//dailytwo/src/app/hooks/useCountdown.ts
'use client'
import React from 'react'

export function useCountdown(targetDate: Date) {
    const [timeLeft, setTimeLeft] = React.useState(targetDate.getTime() - new Date().getTime())

    React.useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(targetDate.getTime() - new Date().getTime())
        }, 1000)

        return () => clearInterval(interval)
    }, [targetDate])

    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((timeLeft / 1000 / 60) % 60)
    const seconds = Math.floor((timeLeft / 1000) % 60)

    return {
        hours,
        minutes,
        seconds,
        isTimeUp: timeLeft <= 0
    }
}