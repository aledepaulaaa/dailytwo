//dailytwo/src/app/api/usuario/estatisticas/route.ts
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
    try {
        const token = request.headers.get('Authorization')
        if (!token) return NextResponse.json({ error: 'Token não fornecido.' }, { status: 401 })

        const serverResponse = await fetch(`${process.env.DAILYTWO_SERVER_URL}/api/usuarios/estatisticas`, {
            method: 'GET',
            headers: { 'Authorization': token },
            next: {
                tags: ['estatisticas-semanais', 'estatisticas-mensais'],
            }
        })

        const data = await serverResponse.json()
        if (!serverResponse.ok) return NextResponse.json({ error: data.error }, { status: serverResponse.status })

        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json({ error: 'Erro interno na API do Next.js' }, { status: 500 })
    }
}