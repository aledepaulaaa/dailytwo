// /src/views/PlusView.tsx
'use client'
import {
    Box, Typography, Grid, Card, CardContent, Button, List,
    ListItem, ListItemIcon, ListItemText, ToggleButtonGroup, ToggleButton
} from '@mui/material'
import { CheckCircleOutline } from '@mui/icons-material'
import { useState } from 'react'

const PlanCard = ({ title, price, description, features, isFeatured = false }: any) => (
    <Card variant="outlined"
        sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            borderColor: isFeatured ? 'primary.main' : 'divider',
            borderWidth: isFeatured ? 2 : 1
        }}
    >
        <CardContent sx={{ flexGrow: 1 }}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>{title}</Typography>
            <Typography variant="h3" sx={{ my: 2 }}>
                ${price} <Typography component="span" color="text.secondary">/mês</Typography>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{description}</Typography>
            <List dense>
                {features.map((feature: string) => (
                    <ListItem key={feature} disableGutters>
                        <ListItemIcon sx={{ minWidth: 32 }}><CheckCircleOutline fontSize="small" /></ListItemIcon>
                        <ListItemText primary={feature} />
                    </ListItem>
                ))}
            </List>
        </CardContent>
        <Box sx={{ p: 2 }}>
            <Button fullWidth variant={isFeatured ? 'contained' : 'outlined'} color="primary">
                {isFeatured ? 'Assinar Plus' : 'Seu plano atual'}
            </Button>
        </Box>
    </Card>
)

export default function PlusView() {
    const [planType, setPlanType] = useState('personal');

    return (
        <Box sx={{ p: 4, maxWidth: 1200, margin: 'auto' }}>
            <Typography variant="h3" component="h1" sx={{ textAlign: 'center', mb: 2, fontWeight: 'bold' }}>
                Faça upgrade do seu plano
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                <ToggleButtonGroup
                    color="primary"
                    value={planType}
                    exclusive
                    onChange={(e, newValue) => setPlanType(newValue)}
                >
                    <ToggleButton value="personal">Pessoal</ToggleButton>
                    <ToggleButton value="business">Business</ToggleButton>
                </ToggleButtonGroup>
            </Box>
            <Grid container spacing={4} alignItems="stretch">
                <Grid >
                    <PlanCard
                        title="Grátis"
                        price="0"
                        description="Inteligência para tarefas do dia a dia"
                        features={['Acessar as GPT-3', 'Carregamento de arquivos limitado', 'Geração de imagens com marca dágua']}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <PlanCard
                        title="Plus"
                        price="20"
                        description="Mais acesso à inteligência avançada"
                        features={['Acesso a GPT-4 com reflexão avançada', 'Mensagens e carregamentos ilimitados', 'Criação de imagens com maior velocidade']}
                        isFeatured
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <PlanCard
                        title="Pro"
                        price="-"
                        description="Acesso completo ao melhor do DailyTwo"
                        features={['GPT-4 com reflexão Pro', 'Mensagens em carregamentos ilimitados', 'Criação de imagens otimizada e mais rápida']}
                    />
                </Grid>
            </Grid>
        </Box>
    )
}