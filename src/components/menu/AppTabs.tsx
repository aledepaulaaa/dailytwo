// /src/components/AppTabs.tsx
'use client'
import { TaskAlt, Person, Diamond } from '@mui/icons-material'
import { colorChange, glassmorphismStyle } from '@/theme/effects'
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined'
import { AppTabsProps } from '@/interfaces/IDailyTwo'
import { BottomNavigation, BottomNavigationAction, Box, Paper, Typography, useTheme } from '@mui/material'

export default function AppTabs({ activeTab, setActiveTab }: AppTabsProps) {
    const theme = useTheme()
    const isSubscriber = true

    const labelStyles = {
        fontWeight: 'bold',
        fontSize: { xs: '0.65rem', sm: '0.75rem' },
        mt: 0.5,
    }

    return (
        <Box
            sx={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                border: 'none',
                padding: theme.spacing(0, 1, 2),
                zIndex: 1000,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    ...glassmorphismStyle(theme),
                    borderRadius: '24px',
                }}
            >
                <BottomNavigation
                    showLabels
                    value={activeTab}
                    onChange={(event, newValue) => {
                        setActiveTab(newValue)
                    }}
                    sx={{
                        backgroundColor: 'transparent',
                        borderRadius: '24px',
                    }}
                >
                    <BottomNavigationAction
                        label={<Typography variant="caption" sx={labelStyles} fontWeight="bold">Foco</Typography>}
                        icon={<TaskAlt />}
                    />
                    <BottomNavigationAction
                        label={<Typography variant="caption" sx={labelStyles} fontWeight="bold">Perfil</Typography>}
                        icon={<Person />}
                    />
                    <BottomNavigationAction
                        label={<Typography variant="caption" sx={labelStyles} fontWeight="bold">Configs</Typography>}
                        icon={<TuneOutlinedIcon />}
                    />
                    {isSubscriber ? (
                        <BottomNavigationAction
                            label={<Typography variant="caption" sx={labelStyles} fontWeight="bold">TwoPlus</Typography>}
                            icon={<Diamond />}
                            sx={{
                                color: theme.palette.primary.dark,
                                animation: `${colorChange} 5s linear infinite`,
                            }}
                        />
                    ) : (
                        <BottomNavigationAction label="Plus" icon={<Diamond />} />
                    )}
                </BottomNavigation>
            </Paper>
        </Box>
    )
}