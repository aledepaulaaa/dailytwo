//dailytwo/src/theme/theme.ts
import { createTheme, Theme, ThemeOptions } from '@mui/material/styles'
import { Gabarito } from "next/font/google"

export const gabarito = Gabarito({
    weight: ['400', '500', '700', '900'],
    subsets: ['latin'],
    display: 'swap',
})

/**
 * Cria o tema customizado do MUI para o modo light ou dark.
 * @param mode 'light' ou 'dark'
 * @returns Objeto Theme
 */
export const createCustomTheme = (mode: 'light' | 'dark'): Theme => {
    const isDark = mode === 'dark'

    // Opções base do tema
    const themeOptions: ThemeOptions = {
        palette: {
            mode,
            primary: {
                main: isDark ? '#BB86FC' : '#41b8d6ff', // Roxo (usado para destaque)
                light: isDark ? '#CFB2FF' : '#9D46FF',
                dark: isDark ? '#7E57C2' : '#3700B3',
            },
            secondary: {
                main: isDark ? '#03DAC6' : '#018786', // Ciano (usado para sucesso/conclusão)
                light: isDark ? '#36F4E6' : '#4DB6AC',
                dark: isDark ? '#00A89C' : '#005B5C',
            },
            background: {
                default: isDark ? '#0a0a0a' : '#f5f5f5', // Fundo principal da tela
                paper: isDark ? '#ffffff0d' : '#ffffff', // Fundo de Cards/Boxes
            },
            text: {
                primary: isDark ? '#EDEDED' : '#171717',
                secondary: isDark ? '#A0A0A0' : '#5C5C5C',
            },
        },
        typography: {
            fontFamily: gabarito.style.fontFamily,
        },
        components: {
            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        // Aplica o raio de borda desejado no container principal do input
                        borderRadius: 12, 
                    },
                    // Para garantir que o NotchedOutline (a borda real) também receba
                    notchedOutline: { 
                        borderRadius: 12,
                    }
                },
            },
             // Adicione também para FilledInput se estiver usando essa variante:
             MuiFilledInput: {
                styleOverrides: {
                    root: {
                        borderRadius: 8,
                        overflow: 'hidden', // Importante para o filled
                        '&:before, &:after': {
                            borderBottom: 'none !important', // Remove o underline
                        },
                    },
                },
             },
            // Estilos aplicados globalmente ao HTML e Body
            MuiCssBaseline: {
                styleOverrides: {
                    body: {
                        // Garante que o fundo use a cor do tema
                        backgroundColor: isDark ? '#0a0a0a' : '#f5f5f5',
                        transition: 'background-color 0.3s ease',
                    },
                },
            },
            // Estilos para componentes Paper (Glassmorphism/Card)
            MuiPaper: {
                styleOverrides: {
                    root: {
                        borderRadius: '24px', // Um pouco mais arredondado para o efeito de vidro
                        // Estilos baseados no modo (claro/escuro)
                        ...(isDark
                            ? { // Estilos para Dark Mode
                                backgroundColor: 'rgba(30, 30, 30, 0.7)', // Fundo escuro semitransparente
                                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))', // Adiciona um leve brilho
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }
                            : { // Estilos para Light Mode
                                backgroundColor: 'rgba(255, 255, 255, 0.6)', // Fundo claro semitransparente
                                border: '1px solid rgba(0, 0, 0, 0.1)',
                            }
                        ),
                        // Propriedades comuns para ambos os modos
                        backdropFilter: 'blur(16px) saturate(180%)',
                        WebkitBackdropFilter: 'blur(16px) saturate(180%)', // Para compatibilidade com Safari
                        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
                    },
                },
            },
            MuiButton: {
                styleOverrides: {
                    root: {
                        fontWeight: 700,
                        borderRadius: "24px",
                    },
                },
            },
        },
    }

    return createTheme(themeOptions)
}
