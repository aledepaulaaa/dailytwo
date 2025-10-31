//dailytwo/src/app/api/tarefas/deletar/[diaId]/route.ts
import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'

export async function DELETE(request: Request, { params }: { params: { diaId: string } }) {
    try {
        const token = request.headers.get('Authorization')
        if (!token) return NextResponse.json({ error: 'Token não fornecido.' }, { status: 401 })

        const { diaId } = params

        const serverResponse = await fetch(`${process.env.DAILYTWO_SERVER_URL}/api/tarefas/${diaId}`, {
            method: 'DELETE',
            headers: { 'Authorization': token },
        })

        const data = await serverResponse.json()
        if (!serverResponse.ok) return NextResponse.json({ error: data.error }, { status: serverResponse.status })

        // Invalida os caches relevantes após a exclusão
        revalidateTag('estatisticas-semanais', 'max')
        // Você também pode querer invalidar o cache do histórico aqui, se adicionar um.

        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json({ error: 'Erro interno na API do Next.js' }, { status: 500 })
    }
}