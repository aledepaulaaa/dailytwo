'use client'
//dailytwo/src/views/AuthView.tsx
import { Google } from '@mui/icons-material'
import useAuthView from '@/app/hooks/useAuthView'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { Box, Button, Typography, CircularProgress, Divider, TextField, InputAdornment, IconButton } from '@mui/material'

export default function AuthView() {
    const {
        email,
        password,
        showPassword,
        isLoginView,
        loadingEmail,
        loadingGoogle,
        setEmail,
        setPassword,
        setIsLoginView,
        handleGoogleLogin,
        handleEmailAuth,
        toggleShowPassword
    } = useAuthView()

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, p: 3, maxWidth: 400, width: '100%' }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {isLoginView ? 'Bem-vindo(a) de volta!' : 'Crie sua conta'}
            </Typography>
            <Typography color="text.secondary" sx={{ textAlign: 'center', mb: 2 }}>
                {isLoginView ? 'Acesse para continuar seu foco.' : 'Comece hoje a focar no que realmente importa.'}
            </Typography>
            <Button
                fullWidth
                variant="outlined"
                size="large"
                startIcon={<Google />}
                onClick={handleGoogleLogin}
                disabled={loadingGoogle}
            >
                {loadingGoogle ? <CircularProgress size={24} /> : 'Continuar com Google'}
            </Button>
            <Divider sx={{ width: '100%', my: 1 }}>ou</Divider>
            <TextField
                fullWidth
                label="E-mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
                fullWidth
                label="Senha"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                slotProps={{
                    input: {
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={toggleShowPassword} edge="end">
                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    }
                }}
            />
            <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleEmailAuth}
                disabled={loadingEmail}
                sx={{ mt: 1 }}
            >
                {loadingEmail ? <CircularProgress size={24} color="inherit" /> : (isLoginView ? 'Entrar' : 'Criar Conta')}
            </Button>
            <Button onClick={() => setIsLoginView(!isLoginView)}>
                {isLoginView ? 'Não tem uma conta? Cadastre-se' : 'Já tem uma conta? Entre'}
            </Button>
        </Box>
    )
}