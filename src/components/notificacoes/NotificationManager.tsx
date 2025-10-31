//dailytwo/src/components/NotificationManager.tsx
'use client'
import { useEffect, useState } from 'react'
import { Button, Box, Typography, CircularProgress } from '@mui/material'
import { Notifications, NotificationsOff, NotificationsActive } from '@mui/icons-material'
import { useSnackbar } from '@/context/SnackbarContext'

// Função para converter a chave VAPID de base64url para um Uint8Array
function urlBase64ToUint8Array(base64String: string) {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
    const rawData = window.atob(base64)
    const outputArray = new Uint8Array(rawData.length)
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i)
    }
    return outputArray
}

export default function NotificationManager() {
    const { openSnackbar } = useSnackbar()
    const [loading, setLoading] = useState(true)
    const [isSubscribed, setIsSubscribed] = useState(false)
    const [permissionDenied, setPermissionDenied] = useState(false)

    useEffect(() => {
        // Verifica o estado inicial assim que o componente é montado
        const checkSubscription = async () => {
            if ('serviceWorker' in navigator) {
                setPermissionDenied(Notification.permission === 'denied')
                const registration = await navigator.serviceWorker.ready
                const subscription = await registration.pushManager.getSubscription()
                setIsSubscribed(!!subscription)
            }
            setLoading(false)
        }
        checkSubscription()
    }, [])

    const handleSubscribe = async () => {
        if (!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY) {
            console.error("Chave VAPID pública não configurada no .env.local")
            openSnackbar("Erro de configuração do app.", 'error')
            return
        }

        setLoading(true)

        try {
            const registration = await navigator.serviceWorker.ready
            
            // Pede permissão ao usuário
            const permission = await Notification.requestPermission()
            if (permission === 'denied') {
                setPermissionDenied(true)
                openSnackbar("Você bloqueou as notificações.", 'warning')
                setLoading(false)
                return
            }

            // Cria a inscrição
            const subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY),
            })

            // Envia a inscrição para o servidor
            const response = await fetch('/api/push/salvar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ inscricao: subscription })
            })

            const result = await response.json()

            if (response.ok && result.success) {
                setIsSubscribed(true)
                openSnackbar("Notificações ativadas com sucesso!", 'success')
            } else {
                openSnackbar(result.error || "Falha ao ativar notificações.", 'error')
            }
        } catch (error) {
            console.error("Erro ao se inscrever para notificações:", error)
            openSnackbar("Não foi possível ativar as notificações.", 'error')
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <CircularProgress size={24} />
    }

    if (isSubscribed) {
        return (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                <NotificationsActive fontSize="small" color="success" />
                <Typography variant="body2">Notificações Ativas</Typography>
            </Box>
        )
    }

    if (permissionDenied) {
        return (
             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'error.main' }}>
                <NotificationsOff fontSize="small" />
                <Typography variant="body2">Notificações bloqueadas no navegador</Typography>
            </Box>
        )
    }

    return (
        <Button
            variant="outlined"
            startIcon={<Notifications />}
            onClick={handleSubscribe}
        >
            Ativar Notificações
        </Button>
    )
}