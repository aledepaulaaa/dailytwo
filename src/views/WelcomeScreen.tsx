'use client'
//dailytwo/src/views/WelcomeScreen.tsx
import { Box, Typography, Button, useTheme, Stack } from '@mui/material'
import { motion } from 'framer-motion'
import { ArrowForward } from '@mui/icons-material'
import { useDailyTwoStore } from '@/app/store/dailyTwoStore'
import LogoDailyTwo from '@/components/LogoDailyTwo'

// Adicionamos o motion.div no container principal para a animação de saída (exit)
export default function WelcomeScreen() {
    const hideWelcomeScreen = useDailyTwoStore((state) => state.hideWelcomeScreen)
    const theme = useTheme()

    // Configuração para a animação de saída (quando a tela é 'escondida')
    const exitAnimation: any = {
        opacity: 0,
        scale: 1.05,
        transition: {
            duration: 0.5,
            ease: 'easeInOut',
        },
    }

    return (
        <motion.div // Usando motion.div no root para controlar a saída
            initial={{ opacity: 1 }}
            exit={exitAnimation}
            // Não é necessário o 'animate' aqui, pois é uma tela fixa que só desaparece
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: '#0a0a0a',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
                overflow: 'hidden',
                color: 'white',
                textAlign: 'center',
                padding: theme.spacing(3),
            }}
        >
            {/* ✅ 1. Camada de Fundo Dinâmico (Aceleração da Rotação) */}
            <motion.div
                style={{
                    position: 'absolute',
                    width: '200%',
                    height: '200%',
                    // Um "holofote" de luz roxa que se move
                    background: `radial-gradient(circle at center, ${theme.palette.primary.dark}33 0%, transparent 40%)`,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} 
            />
            <motion.div
                style={{
                    position: 'absolute',
                    width: '150%',
                    height: '150%',
                    // Um segundo "holofote" de luz ciano que se move mais rápido
                    background: `radial-gradient(circle at center, ${theme.palette.secondary.dark}22 0%, transparent 35%)`,
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }} 
            />
            {/* ✅ 2. SVGs Rotativos e com Movimento na Tela (AJUSTADO PARA VISIBILIDADE EM TODAS AS TELAS) */}
            <motion.img
                src="/svg/circle-1.svg"
                alt="decorative circle"
                // Ajuste: Reduzido o offset negativo e usando 'vmax' para garantir um tamanho grande e visível
                style={{ 
                    position: 'absolute', 
                    top: '-15%', // Mais próximo do canto
                    left: '-15%', // Mais próximo do canto
                    opacity: 0.2, 
                    zIndex: 1, 
                    width: '60vmax', // Usa o maior entre viewport width/height
                    maxWidth: '900px' 
                }}
                // Adicionamos animação de movimento (x e y) com keyframes
                animate={{
                    x: ['0%', '15%', '-5%', '0%'], 
                    y: ['0%', '-5%', '10%', '0%'], 
                    rotate: 360,
                }}
                transition={{
                    duration: 20, 
                    repeat: Infinity,
                    ease: 'easeInOut',
                    times: [0, 0.5, 0.7, 1], 
                }}
            />
            <motion.img
                src="/svg/circle-2.svg"
                alt="decorative circle"
                // Ajuste: Reduzido o offset negativo e usando 'vmax' para garantir um tamanho grande e visível
                style={{ 
                    position: 'absolute', 
                    bottom: '-20%', // Mais próximo do canto
                    right: '-20%', // Mais próximo do canto
                    opacity: 0.2, 
                    zIndex: 1, 
                    width: '80vmax', // Usa o maior entre viewport width/height
                    maxWidth: '1100px' 
                }}
                // Adicionamos animação de movimento (x e y) com keyframes
                animate={{
                    x: ['0%', '-10%', '10%', '0%'],
                    y: ['0%', '10%', '-5%', '0%'],
                    rotate: -360,
                }}
                transition={{
                    duration: 10, 
                    repeat: Infinity,
                    ease: 'easeInOut',
                    times: [0, 0.25, 0.75, 1],
                }}
            />
            {/* Conteúdo de Texto e Botão (ficam por cima de tudo) */}
            <Box sx={{ zIndex: 2, position: 'relative', maxWidth: 400 }}>
                {/* Animação de entrada do Daily Two */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}>
                    <Stack alignItems="center" direction="row">
                        <LogoDailyTwo size={150} />
                    </Stack>
                    <Typography
                        variant="h2"
                        component="h1"
                        sx={{
                            fontWeight: 'bold',
                            mt: 2,
                            mb: 4,
                            fontSize: { xs: '2.5rem', sm: '3.75rem' },
                            lineHeight: 1.2,
                            // ✅ 3. Estilo para o Texto em Gradiente
                            background: `linear-gradient(45deg, ${theme.palette.primary.light}, ${theme.palette.secondary.main})`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            textAlign: 'left',
                        }}
                    >
                        Foque e <br/> Complete<br />Duas Tarefas
                    </Typography>
                </motion.div>
                {/* Animação de entrada do Botão */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.6, ease: 'backOut' }}>
                    <Button
                        onClick={hideWelcomeScreen}
                        sx={{
                            color: 'white', 
                            bgcolor: theme.palette.secondary.main, 
                            '&:hover': {
                                bgcolor: theme.palette.primary.dark,
                            },
                            borderRadius: 999, 
                            width: '100%', 
                            boxShadow: `0 4px 15px ${theme.palette.primary.main}50`, 
                            '& .MuiButton-endIcon': {
                                backgroundColor: theme.palette.secondary.dark,
                                borderRadius: '50%',
                                width: 48,
                                height: 48,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                ml: 2,
                                transition: 'transform 0.5s ease, background-color 0.3s ease',
                            },
                            '&:hover .MuiButton-endIcon': {
                                transform: 'scale(1.1) rotate(360deg)', 
                                backgroundColor: theme.palette.secondary.light,
                            },
                        }}
                        endIcon={<ArrowForward sx={{ color: '#0a0a0a' }} />}
                    >
                        Vamos iniciar
                    </Button>
                </motion.div>
            </Box>
        </motion.div>
    )
}
