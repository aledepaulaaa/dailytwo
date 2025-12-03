// /src/views/PlusView.tsx
'use client'
import useAssinatura from '@/app/hooks/useAssinatura'
import { CheckCircleOutline } from '@mui/icons-material'
import { PlanCardProps } from '@/interfaces/IDailyTwo'
import { Box, Typography, Grid, Card, CardContent,
Button, List, ListItem, ListItemIcon, ListItemText, CircularProgress } from '@mui/material'

const PlanCard = ({
    title,
    price,
    description,
    features,
    priceId,
    isFeatured = false,
    isCurrentPlan = false,
    isLoading,
    onSubscribe
}: PlanCardProps) => (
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
            <Button
                fullWidth
                color="primary"
                variant={isFeatured ? 'contained' : 'outlined'}
                disabled={isCurrentPlan || (isFeatured && isLoading)}
                onClick={() => priceId && onSubscribe(priceId)}
            >
                {isCurrentPlan
                    ? 'Seu plano atual'
                    : isFeatured && isLoading
                        ? <CircularProgress size={24} color="inherit" />
                        : `Assinar ${title}`
                }
            </Button>
        </Box>
    </Card>
)

export default function PlusView() {
    const { isLoading, handleSubscribe } = useAssinatura()
    const currentUserPlan: any = 'free'

    return (
        <Box sx={{ p: 4, maxWidth: 1200, margin: 'auto' }}>
            <Typography variant="h3" component="h1" sx={{ textAlign: 'center', mb: 2, fontWeight: 'bold' }}>
                Faça upgrade do seu plano
            </Typography>
            <Grid container spacing={4} alignItems="stretch">
                <Grid >
                    <PlanCard
                        title="Grátis"
                        price="0"
                        description="Inteligência para tarefas do dia a dia"
                        features={['2 focos por dia', 'Gamificação básica', 'Histórico de 7 dias']}
                        isLoading={isLoading}
                        isCurrentPlan={currentUserPlan === 'free'}
                        onSubscribe={() => { }}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <PlanCard
                        title="Plus"
                        price="20"
                        priceId={process.env.NEXT_PUBLIC_STRIPE_PLUS_PLAN_PRICE_ID}
                        description="Mais acesso à inteligência avançada"
                        features={['Até 5 focos por dia', 'Acesso a profissionais', '2 dicas por mês']}
                        isFeatured
                        isLoading={isLoading}
                        isCurrentPlan={currentUserPlan === 'plus'}
                        onSubscribe={handleSubscribe}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <PlanCard
                        title="Premium"
                        price="-"
                        priceId={process.env.NEXT_PUBLIC_STRIPE_PREMIUM_PLAN_PRICE_ID}
                        description="Acesso completo ao melhor do DailyTwo"
                        features={['Até 10 focos por dia', 'Contato direto com profissionais', 'Rede social interna']}
                        isLoading={isLoading}
                        isCurrentPlan={currentUserPlan === 'premium'}
                        onSubscribe={handleSubscribe}
                    />
                </Grid>
            </Grid>
        </Box>
    )
}