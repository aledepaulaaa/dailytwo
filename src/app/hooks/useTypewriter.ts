// /src/app/hooks/useTypewriter.ts
import { useState, useEffect } from 'react'

export function useTypewriter(text: string, speed: number = 50) {
    const [displayText, setDisplayText] = useState('')

    useEffect(() => {
        // Se não houver texto, simplesmente reseta e para.
        if (!text) {
            setDisplayText('')
            return
        }

        let i = 0
        // Reseta o texto exibido para começar a nova animação do zero
        setDisplayText('')

        const typingInterval = setInterval(() => {
            if (i < text.length) {
                // ✅ A MUDANÇA PRINCIPAL:
                // Em vez de adicionar um caractere, recriamos a substring do início.
                // Isso é imune a condições de corrida do estado anterior.
                setDisplayText(text.substring(0, i + 1))
                i++
            } else {
                clearInterval(typingInterval)
            }
        }, speed)

        // Limpeza do intervalo quando o texto muda ou o componente é desmontado
        return () => {
            clearInterval(typingInterval)
        }
    }, [text, speed])

    return displayText
}