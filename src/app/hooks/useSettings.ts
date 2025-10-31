//dailytwo/src/app/hooks/useSettings.ts
'use client'
import React from 'react'
import { useProfileStore } from '@/app/store/profileStore'
import { useAuthStore } from '@/app/store/authStore'
import { useSnackbar } from '@/context/SnackbarContext'

export function useSettings() {
    const { profile, fetchProfile } = useProfileStore()
    const { user } = useAuthStore()
    const { openSnackbar } = useSnackbar()

    // Estados locais para os campos do formulário
    const [nome, setNome] = React.useState('')
    const [apelido, setApelido] = React.useState('')
    const [telefone, setTelefone] = React.useState('')
    const [isSaving, setIsSaving] = React.useState(false)

    // Efeito para popular o formulário com dados do store quando eles carregam
    React.useEffect(() => {
        if (profile) {
            setNome(profile.nome || '')
            setApelido(profile.apelido || '')
            setTelefone(profile.telefone || '') // Descomente quando o campo existir
        }
    }, [profile])

    const handleSaveChanges = async () => {
        if (!user) return
        setIsSaving(true)
        try {
            const token = await user.getIdToken()
            const response = await fetch('/api/usuario/atualizar', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ nome, apelido, telefone }),
            })
            if (!response.ok) throw new Error("Falha ao salvar alterações.")

            openSnackbar("Perfil atualizado com sucesso!", "success")
            // Força a atualização dos dados do perfil no store global
            await fetchProfile(token)
        } catch (error) {
            openSnackbar("Não foi possível salvar as alterações.", "error")
        } finally {
            setIsSaving(false)
        }
    }

    return {
        profile,
        isLoading: useProfileStore((state) => state.isLoading),
        isSaving,
        formData: { nome, apelido, telefone },
        setters: { setNome, setApelido, setTelefone },
        handleSaveChanges,
    }
}