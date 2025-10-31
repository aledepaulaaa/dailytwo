//dailytwo/src/components/perfil/EditableTextField.tsx
'use client'
import { TextField, TextFieldProps } from '@mui/material'

// Usa Omit para pegar todas as props de um TextField, exceto as que vamos fornecer
type Props = Omit<TextFieldProps, 'variant' | 'margin' | 'fullWidth'>

export default function EditableTextField(props: Props) {
    return (
        <TextField
            variant="outlined"
            margin="normal"
            fullWidth
            {...props}
        />
    )
}