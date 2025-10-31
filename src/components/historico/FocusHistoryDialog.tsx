'use client'
//dailytwo/src/components/historico/FocusHistoryDialog.tsx
import React from 'react'
import { useFocusHistory } from '@/app/hooks/useFocusHistory'
import { glassmorphismStyle } from '@/theme/effects'
import { DeleteOutline } from '@mui/icons-material'
import { CheckCircleOutline, RadioButtonUnchecked, Close } from '@mui/icons-material'
import { Dialog, DialogTitle, DialogContent, Box, Typography, useTheme, CircularProgress, List, ListItem, ListItemIcon, ListItemText, IconButton } from '@mui/material'

interface Props {
    isOpen: boolean
    onClose: () => void
}

export default function FocusHistoryDialog({ isOpen, onClose }: Props) {
    const theme = useTheme()
    const { dias, isLoading, hasMore, proximoCursor, fetchHistory, handleDelete } = useFocusHistory()
    const observer = React.useRef<IntersectionObserver | null>(null)

    const initialFetchDone = React.useRef(false)

    React.useEffect(() => {
        if (isOpen && !initialFetchDone.current) {
            fetchHistory(null)
            initialFetchDone.current = true
        }

    }, [isOpen, fetchHistory])

    const lastElementRef = React.useCallback((node: any) => {
        if (isLoading) return
        if (observer.current) observer.current.disconnect()

        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                fetchHistory(proximoCursor)
            }
        })
        if (node) observer.current.observe(node)
    }, [isLoading, hasMore, fetchHistory, proximoCursor, dias.length])

    const handleConfirmDelete = (diaId: string) => {
        if (window.confirm("Tem certeza que deseja excluir este dia de foco? Esta ação não pode ser desfeita.")) {
            handleDelete(diaId)
        }
    }

    return (
        <Dialog
            open={isOpen}
            onClose={onClose}
            slotProps={{
                root: {
                    sx: {
                        ...glassmorphismStyle(theme),
                        backgroundImage: 'none', // Remove o gradiente padrão do Paper
                        width: '90%',
                        maxWidth: '500px',
                    }
                }
            }}
        >
            <DialogTitle component="div" sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body1" fontWeight="bold">
                    Histórico de Foco
                </Typography>
                <IconButton
                    aria-label="fechar"
                    onClick={onClose}
                    sx={{ color: (theme) => theme.palette.grey[500] }}
                >
                    <Close />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <List>
                    {dias.map((dia, index) => (
                        <ListItem
                            key={dia.id}
                            ref={dias.length === index + 1 ? lastElementRef : null}
                            divider
                            secondaryAction={
                                <IconButton edge="end" aria-label="delete" onClick={() => handleConfirmDelete(dia.id)}>
                                    <DeleteOutline />
                                </IconButton>
                            }
                        >
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary">
                                    {new Date(dia.data._seconds * 1000).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}
                                </Typography>
                                {dia.tarefas.map((tarefa: any, i: number) => (
                                    <ListItemText
                                        key={i}
                                        primary={tarefa.texto}
                                        slotProps={{
                                            root: {
                                                sx: {
                                                    textDecoration: tarefa.concluida ? 'line-through' : 'none',
                                                    opacity: tarefa.concluida ? 0.7 : 1
                                                }
                                            }
                                        }}
                                        sx={{ display: 'flex', alignItems: 'center' }}
                                    >
                                        <ListItemIcon sx={{ minWidth: 32 }}>
                                            {tarefa.concluida ? <CheckCircleOutline color="secondary" fontSize="small" /> : <RadioButtonUnchecked fontSize="small" />}
                                        </ListItemIcon>
                                    </ListItemText>
                                ))}
                            </Box>
                        </ListItem>
                    ))}
                </List>
                {isLoading && <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}><CircularProgress /></Box>}
                {!hasMore && dias.length > 0 && <Typography textAlign="center" color="text.secondary" sx={{ p: 2 }}>Fim do histórico.</Typography>}
                {!isLoading && dias.length === 0 && <Typography textAlign="center" color="text.secondary" sx={{ p: 2 }}>Nenhum foco registrado ainda.</Typography>}
            </DialogContent>
        </Dialog>
    )
}