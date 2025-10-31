//dailytwo/src/app/api/tarefas/criar/route.ts
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        // No futuro, o userId virá de uma sessão de autenticação do Next.js
        const userId = "usuario_mock_123" 

        const response = await fetch(`${process.env.DAILYTWO_SERVER_URL}/api/tarefas`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...body, userId }),
        })

        if (!response.ok) {
            const errorData = await response.json()
            return NextResponse.json({ error: errorData.error || 'Erro no servidor DailyTwo' }, { status: response.status })
        }

        const data = await response.json()
        return NextResponse.json(data)

    } catch (error) {
        return NextResponse.json({ error: 'Erro interno na API do Next.js' }, { status: 500 })
    }
}