// dailytwo/src/components/providers/EmotionCacheProvider.tsx
'use client'
import * as React from 'react'
import { CacheProvider } from '@emotion/react'
// ✅ Importe o createCache do pacote correto
import createCache from '@emotion/cache'
import { useServerInsertedHTML } from 'next/navigation'

// Chave padrão para o emotion (pode ser 'mui' ou 'css')
const KEY = 'mui'

// Este componente lida com a injeção do CSS do Emotion no SSR
export default function EmotionCacheProvider({ children }: { children: React.ReactNode }) {

    // Usa useMemo para criar a instância do cache APENAS UMA VEZ no cliente.
    const cache = React.useMemo(() => {
        const newCache = createCache({ key: KEY, prepend: true })
        newCache.compat = true
        return newCache
    }, [])


    // Hook do Next.js para injetar conteúdo no <head> durante o SSR
    useServerInsertedHTML(() => {
        // Coleta o CSS gerado pelo Emotion durante o SSR
        const serialized = cache.key + ' ' + Object.keys(cache.inserted).join(' ')
        // Previne XSS
        const __html = Object.values(cache.inserted).join('')

        if (__html.length === 0) {
            return null
        }

        return (
            // Injeta o <style> com o CSS. É isso que o cliente compara!
            <style
                data-emotion={serialized}
                dangerouslySetInnerHTML={{ __html }}
            />
        )
    })

    return <CacheProvider value={cache}>{children}</CacheProvider>
}