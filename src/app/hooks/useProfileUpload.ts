'use client'
//dailytwo/src/app/hooks/useProfileUpload.ts
import { useState } from 'react'
import { storage } from '../database/firebase'
import { useAuthStore } from '@/app/store/authStore'
import { useProfileStore } from '@/app/store/profileStore'
import { useSnackbar } from '@/context/SnackbarContext'
import imageCompression from 'browser-image-compression'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

export function useProfileUpload() {
    const { user } = useAuthStore()
    const { fetchProfile } = useProfileStore()
    const { openSnackbar } = useSnackbar()
    const [isUploading, setIsUploading] = useState(false)

    const handleUpload = async (file: File) => {
        if (!user) {
            openSnackbar("Você precisa estar logado para fazer upload.", "error")
            return
        }

        setIsUploading(true)

        // ✅ 2. Define as opções de compressão
        const options = {
            maxSizeMB: 0.2, // Alvo: 200 KB
            maxWidthOrHeight: 1024, // Redimensiona a imagem se for maior que 1024px
            useWebWorker: true, // Usa um worker para não travar a UI principal
            initialQuality: 0.7, // Começa com 70% de qualidade e ajusta para atingir o tamanho
        }

        try {
            console.log(`Tamanho original: ${(file.size / 1024 / 1024).toFixed(2)} MB`)

            // ✅ 3. Comprime o arquivo ANTES de qualquer outra coisa
            const compressedFile = await imageCompression(file, options)
            console.log(`Tamanho comprimido: ${(compressedFile.size / 1024).toFixed(2)} KB`)

            // O resto do fluxo continua exatamente como antes, mas usando o `compressedFile`
            const storageRef = ref(storage, `profile-pictures/${user.uid}/${Date.now()}_${compressedFile.name}`)
            const snapshot = await uploadBytes(storageRef, compressedFile)
            const downloadURL = await getDownloadURL(snapshot.ref)

            const token = await user.getIdToken()
            const response = await fetch('/api/usuario/atualizar-foto', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ photoURL: downloadURL }),
            })

            if (!response.ok) throw new Error("Falha ao atualizar o perfil com a nova foto.")

            openSnackbar("Foto de perfil atualizada com sucesso!", "success")
            await fetchProfile(token)

        } catch (error) {
            console.error("Erro no upload ou compressão:", error)
            openSnackbar("Não foi possível carregar a foto. Tente novamente.", "error")
        } finally {
            setIsUploading(false)
        }
    }

    return { isUploading, handleUpload }
}