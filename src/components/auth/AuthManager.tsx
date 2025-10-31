//dailytwo/src/components/AuthManager.tsx
'use client'
import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { useAuthStore } from '@/app/store/authStore'
import { auth } from '@/app/database/firebase'

export default function AuthManager({ children }: { children: React.ReactNode }) {
    const { setUser, setLoading } = useAuthStore()

    useEffect(() => {
        // 'onAuthStateChanged' é um listener em tempo real.
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user) // Define o usuário como o objeto do Firebase ou null
            setLoading(false) // Termina o carregamento inicial
        })

        // Limpa o listener quando o componente é desmontado
        return () => unsubscribe()
    }, [setUser, setLoading])

    return <>{children}</>
}