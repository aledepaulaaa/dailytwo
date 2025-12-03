//dailytwo/src/app/hooks/useAssinatura.ts
import React from "react"
import { useAuthStore } from "../store/authStore"
import { useSnackbar } from "@/context/SnackbarContext"

export default function useAssinatura() {
    const [isLoading, setIsLoading] = React.useState(false)
    const { user } = useAuthStore()
    const { openSnackbar } = useSnackbar()

    const handleSubscribe = async (priceId: string) => {
        if (!user) {
            openSnackbar("Você precisa estar logado para assinar.", "warning")
            return
        }
        setIsLoading(true)
        try {
            const token = await user.getIdToken()
            const response = await fetch('/api/pagamentos/create-checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ priceId }),
            })
            const { url, error } = await response.json()
            if (error) throw new Error(error)

            // Redireciona o usuário para a página de pagamento da Stripe
            window.location.href = url

        } catch (error: any) {
            openSnackbar(error.message, "error")
        } finally {
            setIsLoading(false)
        }
    }

    return {
        isLoading,
        handleSubscribe
    }
}