//dailytwo/src/app/api/usuario/historico-paginado/route.ts
import { NextResponse, NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
    try {
        const token = request.headers.get('Authorization')
        if (!token) return NextResponse.json({ error: 'Token não fornecido.' }, { status: 401 })
        const { searchParams } = new URL(request.url)
        const limit = searchParams.get('limit') || '10'
        const cursor = searchParams.get('cursor') || ''

        const url = `${process.env.DAILYTWO_SERVER_URL}/api/usuarios/historico-paginado?limit=${limit}&cursor=${cursor}`
        const serverResponse = await fetch(url, {
            method: 'GET',
            headers: { 'Authorization': token },
        })

        const data = await serverResponse.json()
        if (!serverResponse.ok) return NextResponse.json({ error: data.error }, { status: serverResponse.status })

        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json({ error: 'Erro interno na API do Next.js' }, { status: 500 })
    }
}