'use client'
//dailytwo/src/views/SettingsView.tsx
import { useSettings } from '@/app/hooks/useSettings'
import ProfileAvatar from '@/components/perfil/ProfileAvatar'
import EditableTextField from '@/components/perfil/EditableTextField'
import { useProfileUpload } from '@/app/hooks/useProfileUpload'
import { Notifications, WhatsApp, AccessTime } from '@mui/icons-material'
import { Box, Typography, List, ListItem, ListItemText, ListItemIcon, Switch, Divider, Button, CircularProgress, Skeleton } from '@mui/material'

export default function SettingsView() {
    const {
        profile,
        isLoading,
        isSaving,
        formData, setters,
        handleSaveChanges,
    } = useSettings()

    const { isUploading, handleUpload } = useProfileUpload()

    if (isLoading) {
        return (
            <Box sx={{ p: { xs: 2, md: 4 } }}>
                <Skeleton variant="text" width={200} height={40} />
                <Skeleton variant="circular" width={100} height={100} sx={{ mt: 2 }} />
                <Skeleton variant="rounded" height={56} sx={{ mt: 2 }} />
                <Skeleton variant="rounded" height={56} sx={{ mt: 1 }} />
            </Box>
        )
    }

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 600, margin: '0 auto' }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>
                Configurações
            </Typography>
            {/* Seção de Perfil */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
                <ProfileAvatar
                    src={profile?.photoURL}
                    onFileSelect={handleUpload}
                    isUploading={isUploading}
                />
            </Box>
            <EditableTextField
                label="Nome"
                placeholder='Seu nome'
                value={formData.nome}
                onChange={(e) => setters.setNome(e.target.value)}
            />
            <EditableTextField
                label="Apelido"
                placeholder='apelido preferido'
                value={formData.apelido}
                onChange={(e) => setters.setApelido(e.target.value)}
            />
            <EditableTextField
                label="Nº WhatsApp"
                placeholder='553183347898'
                value={formData.telefone}
                onChange={(e) => setters.setTelefone(e.target.value)}
            />
            <Box sx={{ mt: 2, mb: 4 }}>
                <Button variant="contained" onClick={handleSaveChanges} disabled={isSaving}>
                    {isSaving ? <CircularProgress size={24} /> : 'Salvar Alterações'}
                </Button>
            </Box>
            {/* Seção de Notificações */}
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>Notificações</Typography>
            <List>
                <ListItem>
                    <ListItemIcon><Notifications /></ListItemIcon>
                    <ListItemText primary="Notificações Push" secondary="Lembretes de foco via app" />
                    <Switch defaultChecked />
                </ListItem>
                <ListItem>
                    <ListItemIcon><WhatsApp /></ListItemIcon>
                    <ListItemText primary="Mensagens no WhatsApp" secondary="Motivação e acompanhamento" />
                    <Switch />
                </ListItem>
                <ListItem sx={{ opacity: profile?.isPlus ? 1 : 0.5, mt: 2 }}>
                    <ListItemIcon><AccessTime /></ListItemIcon>
                    <ListItemText
                        primary="Horários Personalizados"
                        secondary={profile?.isPlus ? "Defina quando ser notificado" : "Recurso exclusivo para assinantes Plus"}
                    />
                    <Button disabled={!profile?.isPlus}>Editar</Button>
                </ListItem>
            </List>
        </Box>
    )
}