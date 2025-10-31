//dailytwo/src/app/api/usuario/historico/route.ts
import { NextResponse, NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
    try {
        const token = request.headers.get('Authorization')
        if (!token) {
            return NextResponse.json({ error: 'Token não fornecido.' }, { status: 401 })
        }

        // Repassa os query parameters (ano e mes) para o servidor
        const { searchParams } = new URL(request.url)
        const ano = searchParams.get('ano')
        const mes = searchParams.get('mes')

        const serverResponse = await fetch(`${process.env.DAILYTWO_SERVER_URL}/api/usuarios/historico?ano=${ano}&mes=${mes}`, {
            method: 'GET',
            headers: { 'Authorization': token },
            // cacheamento de dados por 1 hora
            next: { revalidate: 3600 }
        })

        const data = await serverResponse.json()
        if (!serverResponse.ok) {
            return NextResponse.json({ error: data.error }, { status: serverResponse.status })
        }
        return NextResponse.json(data)

    } catch (error) {
        return NextResponse.json({ error: 'Erro interno na API do Next.js' }, { status: 500 })
    }
}