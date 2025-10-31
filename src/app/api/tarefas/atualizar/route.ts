//dailytwo/src/app/api/tarefas/atualizar/route.ts
import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

export async function PATCH(request: Request) {
    try {
        const token = request.headers.get('Authorization')
        if (!token) {
            return NextResponse.json({ error: 'Token não fornecido.' }, { status: 401 })
        }

        const body = await request.json()

        const serverResponse = await fetch(`${process.env.DAILYTWO_SERVER_URL}/api/tarefas`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token,
            },
            body: JSON.stringify(body),
        })

        const data = await serverResponse.json()
        if (!serverResponse.ok) {
            return NextResponse.json({ error: data.error }, { status: serverResponse.status })
        }

        revalidateTag('estatisticas-semanais', 'max')
        // revalidateTag('estatisticas-mensais')
        
        return NextResponse.json(data)

    } catch (error) {
        return NextResponse.json({ error: 'Erro interno na API do Next.js' }, { status: 500 })
    }
}