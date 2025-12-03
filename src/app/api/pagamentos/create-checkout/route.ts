//dailytwo/src/app/api/pagamentos/create-checkout/route.ts
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const token = request.headers.get('Authorization')
        const body = await request.json()

        const serverResponse = await fetch(`${process.env.DAILYTWO_SERVER_URL}/api/stripe/create-checkout`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token!,
            },
            body: JSON.stringify(body),
        })

        const data = await serverResponse.json()
        if (!serverResponse.ok) throw new Error(data.error)

        return NextResponse.json(data)
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}