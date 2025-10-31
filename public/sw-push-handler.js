//dailytwo/public/sw-push-handler.js
// Evento 'push': Acionado quando uma notificação é recebida do servidor.
self.addEventListener('push', function (event) {
    if (event.data) {
        const data = event.data.json() // Converte os dados da notificação (string JSON) para um objeto
        const options = {
            body: data.body,
            icon: data.icon || '/icons/icon-192x192.png', // Ícone padrão
            badge: '/icons/badge-72x72.png', // Ícone pequeno para a barra de status (opcional)
            vibrate: [100, 50, 100], // Padrão de vibração
        }
        // Pede ao navegador para mostrar a notificação com o título e as opções definidas.
        event.waitUntil(self.registration.showNotification(data.title, options))
    }
})

// Evento 'notificationclick': Acionado quando o usuário clica na notificação.
self.addEventListener('notificationclick', function (event) {
    console.log('Clique na notificação recebido.')
    event.notification.close() // Fecha a notificação

    // Abre a página principal do aplicativo ou uma URL específica.
    event.waitUntil(clients.openWindow('/'))
})