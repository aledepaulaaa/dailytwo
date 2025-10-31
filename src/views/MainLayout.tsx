'use client'
//dailytwo/src/views/MainLayout.tsx
import React from 'react'
import { Box, Fab } from '@mui/material'
import DailyTwoView from './DailyTwoView'
import AppTabs from '@/components/menu/AppTabs'
import { History } from '@mui/icons-material'
import ProfileView from './perfil/ProfileView'
import { useAuthStore } from '@/app/store/authStore'
import { useProfileStore } from '@/app/store/profileStore'
import FocusHistoryDialog from '@/components/historico/FocusHistoryDialog'
import SettingsView from './configuracoes/SettingsView'
import PlusView from './plus/PlusView'

export default function MainLayout() {
    const [activeTab, setActiveTab] = React.useState(0)
    const [isHistoryOpen, setIsHistoryOpen] = React.useState(false)
    const { user } = useAuthStore()
    const { fetchProfile } = useProfileStore()

    React.useEffect(() => {
        const loadProfile = async () => {
            if (user) {
                const token = await user.getIdToken()
                fetchProfile(token)
            }
        }
        loadProfile()
    }, [user, fetchProfile])

    const renderActiveView = () => {
        switch (activeTab) {
            case 0:
                return <DailyTwoView />
            case 1:
                return <ProfileView />
            case 2:
                return <SettingsView />
            case 3:
                return <PlusView />
            default:
                return <DailyTwoView />
        }
    }

    return (
        <Box sx={{ width: '100%', pb: '72px', display: 'flex', justifyContent: 'center' }}>
            {renderActiveView()}
            <AppTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <Fab
                aria-label="ver histórico"
                onClick={() => setIsHistoryOpen(true)}
                size='medium'
                sx={{
                    position: 'fixed',
                    bottom: 150,
                    right: 24,
                }}
            >
                <History />
            </Fab>
            {/* ✅ Dialog do Histórico */}
            <FocusHistoryDialog isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />
        </Box>
    )
}