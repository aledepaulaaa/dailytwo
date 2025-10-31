//dailytwo/src/components/perfil/ProfileAvatar.tsx
'use client'
import { useRef } from 'react'
import { Edit } from '@mui/icons-material'
import { Avatar, IconButton, Badge, Skeleton, Box } from '@mui/material'

interface Props {
    src?: string | null
    isUploading: boolean
    onFileSelect: (file: File) => void
}

export default function ProfileAvatar({ src, onFileSelect, isUploading }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            onFileSelect(event.target.files[0])
        }
    }

    const handleEditClick = () => {
        fileInputRef.current?.click()
    }

    return (
        <Box sx={{ position: 'relative', display: 'inline-flex' }}>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/png, image/jpeg"
                hidden
            />
            <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                badgeContent={
                    <IconButton
                        onClick={handleEditClick}
                        sx={{
                            backgroundColor: 'background.paper',
                            '&:hover': { backgroundColor: 'background.default' }
                        }}
                    >
                        <Edit fontSize="small" />
                    </IconButton>
                }
            >
                <Avatar src={src || undefined} sx={{ width: 100, height: 100 }} />
            </Badge>
            {isUploading && (
                <Skeleton
                    variant="circular"
                    sx={{
                        width: 100,
                        height: 100,
                        position: 'absolute',
                        top: 0,
                        left: 0,
                    }}
                />
            )}
        </Box>
    )
}