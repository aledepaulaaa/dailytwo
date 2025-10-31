import React from "react"
import { auth } from "../database/firebase"
import { useSnackbar } from "@/context/SnackbarContext"
import { createUserWithEmailAndPassword, getAdditionalUserInfo, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, UserCredential } from "firebase/auth"

export default function useAuthView() {
    const [loadingGoogle, setLoadingGoogle] = React.useState(false)
    const [loadingEmail, setLoadingEmail] = React.useState(false)
    const [isLoginView, setIsLoginView] = React.useState(true)
    const [showPassword, setShowPassword] = React.useState(false)
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const { openSnackbar } = useSnackbar()

    const handleNewUser = async (userCredential: UserCredential) => {
        const additionalInfo = getAdditionalUserInfo(userCredential);
        if (additionalInfo?.isNewUser) {
            const { user } = userCredential;
            await fetch('/api/usuario/criar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.uid,
                    email: user.email,
                    nome: user.displayName,
                }),
            })
        }
    }

    const handleGoogleLogin = async () => {
        setLoadingGoogle(true)
        const provider = new GoogleAuthProvider()
        try {
            const userCredential = await signInWithPopup(auth, provider)
            await handleNewUser(userCredential)
        } catch (error) {
            console.error("Erro no login com Google:", error)
            openSnackbar("Não foi possível fazer o login. Tente novamente.", "error")
        } finally {
            setLoadingGoogle(false)
        }
    }

    const handleEmailAuth = async () => {
        if (!email || !password) {
            openSnackbar("Por favor, preencha e-mail e senha.", "warning")
            return
        }
        setLoadingEmail(true)
        try {
            if (isLoginView) {
                await signInWithEmailAndPassword(auth, email, password)
                openSnackbar("Login bem-sucedido!", "success")
            } else {
                const userCredential = await createUserWithEmailAndPassword(auth, email, password)
                await handleNewUser(userCredential)
                openSnackbar("Conta criada com sucesso!", "success")
            }
        } catch (error: any) {
            const message = error.code === 'auth/wrong-password' ? 'Senha incorreta.' : 'Erro ao processar. Verifique seus dados.'
            openSnackbar(message, "error")
        } finally {
            setLoadingEmail(false)
        }
    }

    return {
        password,
        email,
        isLoginView,
        loadingEmail,
        loadingGoogle,
        showPassword,
        setEmail,
        setPassword,
        setIsLoginView,
        setLoadingEmail,
        setLoadingGoogle,
        handleNewUser,
        handleEmailAuth,
        handleGoogleLogin,
        toggleShowPassword: () => setShowPassword(p => !p),
    }
}