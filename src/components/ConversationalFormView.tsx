'use client'
//dailytwo/src/components/ConversationalFormView.tsx
import React from 'react'
import { motion } from 'framer-motion'
import { useTypewriter } from '@/app/hooks/useTypewriter'
import { TextField, Button, Typography, Stack } from '@mui/material'

interface Props {
     userName: string
    onTasksDefined: (task1: string, task2: string) => void
    isLoading: boolean
}

export default function ConversationalFormView({ userName, onTasksDefined, isLoading }: Props) {
    const [step, setStep] = React.useState(0) // 0: Task1, 1: Task2, 2: Confirm
    const [task1, setTask1] = React.useState('')
    const [task2, setTask2] = React.useState('')

    const questions = [
        `Olá ${userName} qual seu primeiro foco de hoje?`,
        `Perfeito, ${userName}! E qual seria seu segundo foco?`,
        `Entendido. Vamos focar em "${task1}" e "${task2}", correto?`,
    ]

    const animatedQuestion = useTypewriter(questions[step])

    const handleNextStep = () => {
        if (step < 2) {
            setStep(step + 1)
        } else {
            onTasksDefined(task1, task2)
        }
    }

    return (
        <Stack spacing={3}>
            <Typography variant="h5" sx={{ minHeight: 80 }}>
                {animatedQuestion}
            </Typography>
            {step === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <TextField
                        fullWidth
                        label="Primeira tarefa"
                        placeholder="Ex: Exercícios de braço na academia.."
                        value={task1}
                        onChange={(e) => setTask1(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && task1 && handleNextStep()}
                    />
                </motion.div>
            )}
            {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <TextField
                        fullWidth
                        label="Segunda tarefa"
                        placeholder="Ex: Organizar festa com amigos(a).."
                        value={task2} onChange={(e) => setTask2(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && task2 && handleNextStep()}
                    />
                </motion.div>
            )}
            {step === 2 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={handleNextStep}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Salvando...' : 'Sim, Começar o Foco'}
                    </Button>
                </motion.div>
            ) : (
                <Button onClick={handleNextStep} disabled={step === 0 ? !task1 : !task2}>
                    Próximo
                </Button>
            )}
        </Stack>
    )
}