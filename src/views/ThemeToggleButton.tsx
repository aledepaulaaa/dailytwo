'use client'
//dailytwo/src/components/ThemeToggleButton.tsx
import { motion } from 'framer-motion'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import NightlightOutlinedIcon from '@mui/icons-material/NightlightOutlined'
import { useThemeContext } from '@/context/ThemeContext'
import { IconButton, Box, useTheme } from '@mui/material'

export default function ThemeToggleButton() {
    const theme = useTheme()
    const { mode, toggleColorMode } = useThemeContext()

    return (
        <Box sx={{ position: 'fixed', bottom: 80, right: 24, zIndex: 1000 }}>
            <motion.div
                whileTap={{ scale: 0.85, rotate: 360 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
                <IconButton
                    onClick={toggleColorMode}
                    color="primary"
                    sx={{
                        backgroundColor: theme.palette.background.paper,
                        boxShadow: 6,
                        p: 1.5,
                        '&:hover': {
                            backgroundColor: theme.palette.action.hover,
                        }
                    }}
                >
                    {mode === 'dark' ? (
                        <LightModeOutlinedIcon sx={{ color: theme.palette.secondary.main }} /> // Sol (quando está no Dark Mode)
                    ) : (
                        <NightlightOutlinedIcon sx={{ color: theme.palette.primary.main }} /> // Lua (quando está no Light Mode)
                    )}
                </IconButton>
            </motion.div>
        </Box>
    )
}
