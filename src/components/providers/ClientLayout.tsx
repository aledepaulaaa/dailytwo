//dailytwo/src/components/providers/ClientLayout.tsx
import { SnackbarProvider } from "@/context/SnackbarContext"
import { ThemeContextProvider } from "@/context/ThemeContext"
import AuthManager from "../auth/AuthManager"
import ThemeToggleButton from "../../views/ThemeToggleButton"
import EmotionCacheProvider from "./EmotionCacheProvider"


// O componente `ClientLayout` agora só é responsável por criar os Providers.
export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <EmotionCacheProvider>
            <AuthManager>
                <ThemeContextProvider>
                    <SnackbarProvider>
                        {children}
                        <ThemeToggleButton />
                    </SnackbarProvider>
                </ThemeContextProvider>
            </AuthManager>
        </EmotionCacheProvider>
    )
}