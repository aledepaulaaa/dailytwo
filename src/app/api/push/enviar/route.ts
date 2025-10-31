//dailytwo/src/app/api/push/enviar/route.ts
import { NextResponse } from 'next/server'
import webpush from 'web-push'

// Configura o web-push com as chaves VAPID do .env.local
webpush.setVapidDetails(
    `mailto:${process.env.NEXT_PUBLIC_EMAIL}`, // Substitua pelo seu e-mail
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!
)

export async function POST(request: Request) {
    try {
        // No futuro, esta rota deve ser protegida por uma chave secreta
        // para que apenas seu servidor Express possa chamá-la.
        const { inscricao, payload } = await request.json()

        if (!inscricao || !payload) {
            return NextResponse.json({ error: 'Dados insuficientes.' }, { status: 400 })
        }

        await webpush.sendNotification(inscricao, JSON.stringify(payload))

        return NextResponse.json({ success: true, message: 'Notificação enviada.' })

    } catch (error: any) {
        console.error("Erro ao enviar notificação push:", error)
        // Remove a inscrição se ela for inválida (ex: 410 Gone)
        if (error.statusCode === 410) {
            // TODO: Adicionar lógica para remover a inscrição do Firestore
        }
        return NextResponse.json({ error: 'Falha ao enviar notificação.' }, { status: 500 })
    }
}