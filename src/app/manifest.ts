//dailytwo/src/app/manifest.ts
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'DailyTwo',
        short_name: 'DailyTwo',
        description: 'Conclua suas duas tarefas mais importantes do dia. Foco e produtividade minimalista.',
        start_url: '/',
        display: 'standalone',
        background_color: '#0a0a0a', // Cor de fundo para o modo escuro
        theme_color: '#BB86FC',      // Cor da barra de status no modo escuro
        icons: [
            {
                src: '/icons/icon-192x192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icons/icon-512x512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    }
}