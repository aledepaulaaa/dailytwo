** NOVAS IMPLEMENTAÇÕES E MELHORIAS - CONTINUIDADE DO FLUXO **

## STRIPE ##

-- para implementarmos a stripe, irei usar o código do servidor do meu outro app "Me Lembra", onde criei todo o fluxo, (pagamentos, webhooks, geração do checkout na stripe) disparo de atualização no servidor que libera no frontend as funcionalidades premium utilizando no nosso caso, o gerenciador de estado Zustand que é mais robusto ainda do que o redux, para trabalharmos com uma aplicação "realtime", usando os listeners do firebase se for preciso no firebase client no app nextjs, para liberação instantanea, com a UI altamente reativa.

-- preciso ajustar a UI para adicionar um novo componente de "Timer", para quando as tarefas/focos forem definidos, o usuário(a) irá ter sua tela principal de foco alterada para exibir o timer até a conclusão de suas tarefas que serão 12hrs para cada tarefa definida ou seja, 24hrs para finalizar seus dois focos do dia.
Este processo visa trabalhar na gamificação/interação do usuário com o app para que ele de fato, cumpra seus focos/tarefas definidos.

## GAMIFICAÇÃO / NOVAS IMPLEMENTAÇÕES NA UI ##

** Como isso entra no processo de gamificação? **

-- quando o usuário definir suas tarefas, teremos todo o fluxo de UI exibindo corretamente, de forma estilizada como esta. O FocusHistoryDialog pode ser inclusive aberto, carregando seus focos definidos, exibindo seus focos criados. O timmer pode ser exibido também dentro deste Focus Dialog, que pode ser o mesmo componente compartilhado que irá ficar no lugar do principal que o usuário define os focos (DailyTwoView.tsx). Iremos exibir o Timmer bem bonito, estilizado com pulsos pequenos (já defini os pulsos animados e melhorados em "DailyProgressCircle.tsx" que vem de "calendarStyles.ts", irei compartilhar também) onde o usuário verá o nome de cada foco definido e o Timer para concluir seu foco que estará contando após o usuário(a) ter definido eles, a UI irá atualizar e irá exibir tudo isso. 

-- quando a usuária(o) definir seus focos como concluído e então iremos exibir cada mensagem personalizada já dialogado antes na central de notificações do app (iremos criar ainda um sino de notificações, "Fab fluaunte com ícone de sino", que ao clicar, irá subir um dialog ocupando a tela, com o botão de fechar a cima e exibir as notificações todas do app). As mensagens personalizadas sobre o progresso irão ser enviadas no whatsapp e por notificações push durante os horários do job programados no servidor

as mensagens serão de acordo com cada período de cada tarefa, como cada uma tem 12 hrs para ser concluída, dentro destas 24hrs, o usuário(a) irá receber as notificações por push e whatsapp que serão algo como:

--  mensagem específica personalizada perguntando como esta o progresso de completude
--  mensagem específica personalizada se já quer marcar no app como concluído
--  mensagem específica personalizada se concluiu

A medida que aproximar das horas finais de cada tarefa, enviar mensagens do tipo:

-- mensagem específica personalizada sobre o fim dentro do horário de cada tarefa
-- mensagem específica personalizada caso o usuário não finalizar e passar do horário e sobre a missão de completar ter falhado e a importância de não deixar suas tarefas de foco de lado e tentar finalizar
-- mensagem específica personalizada perguntando qual motivo que impediu o usuário de finalizar e o que gostaria de fazer diferente sugerindo colocar como foco, realizar a melhoria no hábito, situação para não permitir que suas tarefas/focos sejam cancelados

E em caso de finalização, conclusão dentro do horário ou antes mesmo do prazo, 
-- mensagem específica personalizada sobre como foi tão ráopido concluir e que foi surpreendente
-- mensagem específica personalizada falando sobre sua conquista inicial e incentivar ir a próxima tarefa concluir
-- mensagem específica personalizada para caso complete a segunda também no horário sobre parabenização e comemorar esta grande vitória, explicando a importância do foco e o que isso trás de produtividade para o dia a dia, o seu acumulo de pontos ganhos e sugerir visitar o app para continuar

## PROCESSO DE VENDA / PLANOS / ESTRATEGI ##

Em casos do usuário conseguir finalizar seus dois focos diários, ele terá pontos ganhos, neste caso, como temos um timmer definido, iremos verificar se ele fez isso imediatamente, por isso é importante termos o horário que a tarefa foi criada com timestamp para pegarmos exatamente o período e ver se isso foi muito breve, mesmo que iremos exibir suceso e comemorar com o usuário, enviar mensagens, no servidor iremos tratar isso de forma séria, pois se o usuário esta simplesmente finalizando sem realmente querer ter isso como algo importante, iremos fazer as seguintes verificações:

-- usuário terminou muito brevemente? então iremos verificar o período em que foi finalizado e liberar poucos pontos, considerar pelo menos um período de tempo para finalizar uma tarefa minina como por exemplo, no minimo um tempo X em minutos, tipo 30min

-- se o usuário terminou dentro do tempo delimitado como comum para realizar uma tarefa básica do dia a dia, então liberaremos os pontos reais que se não me engano são 2 pontos por dia, necessário verificar o que será ideal.

Agora iremos entrar no processo de bloqueio do usuário para realizar mais tarefas sendo usuário do plano free, ele só poderá realizar duas tarefas por dia, sendo que, se ele definir estas duas tarefas, independentemente do tempo, ele irá ganhar seus pontos de acordo com sua produtividade que entra na lógica de delimitação temporal, podemos extender para mais tempos como (30min ? então foi um progresso X, 10min, progresso Y, 5min, progresso Z, 1min progresso C, 1hora progresso D, e por ai vai) dentro do seu tempo de 24hrs temos que fazer uma avaliação minuciosa.

Mas independentemente, ele ficará nas próximas 24hrs bloqueado/bloqueada de realizar mais tarefas, e iremos exibir um bloqueio bem estiloso com o botão de (Assinar um plano) e iremos levar o usuário a aba do AppTabs de planos.

Após ele assinar, iremos fazer todo o fluxo de pagamento com a stripe, e após retornar já terá seu plano liberado e ele será um TwoPlus ou o outro plano e iremos definir cada plano com seus devidos beneficios.

## BENEFICIOS DO PLUS OU OUTROS PLANOS ##

-- A UI que construimos de plano foi um exemplo pegando o que tinha do ChatGPT para ilustrar, mas na verdade não teremos bussines ou enterprise, teremos apenas os três iniciais 

OBS: as assinaturas serão apenas mensais por enquanto

## 1 "Free pessoa já usa, não tem como assinar, só mostrar os beneficios atuais que ela tem", ## 
## 2 "Two Plus" a pessoa terá os seguintes beneficios:

** BENEFICIOS TWO PLUS **
** 1: 500 pontos mensais (observação, o usuário não ganhará pontos nos planos pagos pois ele esta adquirindo pontos ao comprar)
** 2: Definir até 5 focos por dia / (criar a lógica de bloquear definir mais do que 5 focos para o TwoPlus)
** 3: Acesso a profissionais de saúde mental qualificados: O usuário(a) irá poder receber dicas destes profissionais para organização e produtividade em seus focos/tarefas e como reaproveitar melhor o tempo para completar seus focos (isso irá consumir os pontos, cada dica valerá  uma proporção que o usuário tenha que usar seus pontos com cuidado para não gastar tudo no mês)
** 4: Acesso a 2 dicas no plano Two Plus de profissionais de saúde mental sobre o bom uso do tempo e como tirar o máximo de proveito do tempo definido para suas tarefas e para o seu dia

## 3 Two Premium" a pessoa terá os seguitnes beneficios:
** BENEFICIOS TWO PREMIUM **
** 1: 1000 pontos mensais (observação, o usuário não ganhará pontos nos planos pagos pois ele esta adquirindo pontos ao comprar)
** 2: Definir até 10 focos por dia / (criar a lógica de bloquear definir mais do que 10 focos para o Two Premium)
** 3: Acesso a profissionais de saúde mental qualificados: O usuário(a) irá poder receber dicas destes profissionais para organização e produtividade em seus focos/tarefas e como reaproveitar melhor o tempo para completar seus focos (isso irá consumir os pontos, cada dica valerá  uma proporção que o usuário tenha que usar seus pontos com cuidado para não gastar tudo no mês)
** 4: Acesso a 5 dicas no plano Two Premium de profissionais de saúde mental sobre o bom uso do tempo e como tirar o máximo de proveito do tempo definido para suas tarefas e para o seu dia
** 5: Contato direto dos profissionais de saúde mental para possíveis consultas externas, contactar o profissional para um tipo de agendamento particular
** 6: Ser membro ativo com selo de verificado na plataforma (em breve vamos criar uma rede no app) para que usuários compartilhem suas ideias de produtividade com outros usuários , podendo compartilhar suas conquistas