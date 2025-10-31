//dailytwo/src/app/layout.tsx
import ClientLayout from '@/components/providers/ClientLayout'

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="pt-BR">
            <body>
                <ClientLayout>
                    {children}
                </ClientLayout>
            </body>
        </html>
    )
}
