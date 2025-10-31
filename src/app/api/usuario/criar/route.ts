//dailytwo/src/app/api/usuario/criar/route.ts
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const serverResponse = await fetch(`${process.env.DAILYTWO_SERVER_URL}/api/usuarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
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