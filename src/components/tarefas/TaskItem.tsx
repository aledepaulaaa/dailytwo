import { ITaskItem, ANIMATION_DURATION } from "@/interfaces/IDailyTwo"
import { CheckCircle } from "@mui/icons-material"
import { Box, Typography, useTheme } from "@mui/material"
import { motion } from "framer-motion"

export default function TaskItem({ task, onToggleDone, isDayCompleted }: ITaskItem) {
    const theme = useTheme()

    // Variações para a animação da tarefa
    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
    }

    return (
        <motion.div
            key={task.id}
            layout
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: ANIMATION_DURATION }}
            onClick={() => onToggleDone(task.id)}
            style={{
                cursor: isDayCompleted ? 'default' : 'pointer',
                width: '100%',
                padding: theme.spacing(2.5),
                marginBottom: theme.spacing(1.5),
                borderRadius: 12,
                // Estilo Glassmorphism light (usando o Paper para dark)
                backgroundColor: task.isDone
                    ? theme.palette.mode === 'dark' ? 'rgba(3, 218, 198, 0.15)' : 'rgba(1, 135, 134, 0.1)'
                    : theme.palette.background.paper,
                border: `1px solid ${task.isDone ? theme.palette.secondary.main : theme.palette.divider}`,
                position: 'relative',
                overflow: 'hidden',
                transition: 'background-color 0.3s, border 0.3s',
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        color: task.isDone ? theme.palette.secondary.main : theme.palette.text.primary,
                        transition: 'color 0.3s',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        flexGrow: 1,
                    }}
                >
                    {task.text}
                </Typography>
                {task.isDone && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                        <CheckCircle color="secondary" sx={{ ml: 1 }} />
                    </motion.div>
                )}
            </Box>
            {/* Linha de Conclusão (Strikethrough) */}
            {task.isDone && (
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '90%' }} // Usa 90% para não tocar nas bordas
                    transition={{ duration: 0.4 }}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '5%', // Centraliza a linha
                        height: 3,
                        backgroundColor: theme.palette.secondary.main,
                        opacity: 0.7,
                        transform: 'translateY(-50%)',
                        borderRadius: 2,
                    }}
                />
            )}
        </motion.div>
    )
}