//dailytwo/src/components/NotificationCenter.tsx
'use client'
import React from 'react'
import { useNotificationStore } from '@/app/store/notificationStore'
import { NotificationsOutlined } from '@mui/icons-material'
import { IconButton, Badge, Drawer, List, ListItem, ListItemText, Typography, Box } from '@mui/material'

export default function NotificationCenter() {
    const [isOpen, setIsOpen] = React.useState(false)
    const { notifications, unreadCount, markAllAsRead, addNotification } = useNotificationStore()

    // Mock para adicionar uma notificação de boas-vindas na primeira vez
    React.useEffect(() => {
        if (notifications.length === 0) {
            addNotification("Bem-vindo(a) ao DailyTwo! Vamos focar juntos.")
        }
    }, [])

    const handleOpen = () => {
        setIsOpen(true)
        markAllAsRead()
    }

    return (
        <>
            <IconButton onClick={handleOpen} sx={{ position: 'fixed', top: 16, right: 16, zIndex: 1200 }}>
                <Badge badgeContent={unreadCount} color="primary">
                    <NotificationsOutlined />
                </Badge>
            </IconButton>
            <Drawer anchor="right" open={isOpen} onClose={() => setIsOpen(false)}>
                <Box sx={{ width: 320, p: 2 }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Notificações</Typography>
                    <List>
                        {notifications.map((notif: any) => (
                            <ListItem key={notif.id} sx={{ opacity: notif.read ? 0.6 : 1 }}>
                                <ListItemText primary={notif.message} />
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    )
}