// ATO II · ROTA SUBTERRÂNEA · Distrito Queimado e Ruth Okada
// Sentido dominante: cheiro químico doce, chão manchado de cores.

@node morte_su_enchente
@act 2
@death

Você alcança a grade no fim da Vala Baixa com a água cor de tijolo batendo nos joelhos. Empurra com o ombro, depois com as duas mãos, mas a ferrugem soldou o ferro no concreto há anos. A lanterna escapa da sua boca e gira na correnteza, iluminando por um segundo as paredes escuras antes de apagar.

O barulho atrás de você vira uma parede de água quente e ácida. Em poucos segundos, o cano de um metro enche até o teto. A primeira gota que entra pela sua garganta tem gosto de moeda queimada e cinza industrial. A Caldeira guardou toda a chuva do ano para derramar neste tubo estreito, e você não tinha para onde subir.

Sua aventura termina aqui.

@node su_queimado_contato
@act 2

O Distrito Queimado recebe você sob um céu baixo e leitoso, no coração da zona industrial a leste. Assim que você deixa o último trecho de concreto para trás, o cheiro químico doce cola na língua antes mesmo do primeiro passo: lembra calda queimada misturada a solvente de tinta. O chão de asfalto rachado está coberto por manchas secas de laranja, verde-pálido e violeta, escorridas de tanques metálicos furados há duas décadas.

Entre os galpões de zinco, uma espiral pintada em giz branco marca a entrada do território dos Queimados. Antes que você alcance a sombra do primeiro muro, três pessoas saem de trás de tambores enferrujados. Usam lenços molhados amarrados no rosto e roupas de manga comprida; nos pescoços e nos dorsos das mãos, a pele exibe manchas acinzentadas e descamadas. Dois seguram canos de aço; o da frente aponta um revólver sem tambor completo, mas com o cão puxado.

— Parou aí — diz o homem do revólver, com a voz raspada de quem respira poeira química todo dia. — Gente de fora só vem aqui por dois motivos: roubar sucata ou olhar pro Consórcio. Qual dos dois é você? Ou larga a mochila pra revista e vem na pancada até o galpão central, ou dá meia-volta antes que eu puxe esse gatilho.

Mais à direita, uma fenda na cerca leva ao pátio aberto dos tanques químicos rachados, onde uma névoa amarelada sobe devagar do chão. É um caminho que ninguém vigia — porque ninguém gosta de respirar ali.

? Mostrar as ampolas de antibiótico e dizer que trouxe remédio -> [[su_queimado_ruth]] {requires: codeword:ANTIBIOTICO} {effects: rep queimados +2}
? Largar a mochila no chão, oferecer uma porção de água e pedir para falar com quem lidera os galpões -> [[su_queimado_ruth]] {requires: agua>=1} {effects: agua -1; rep queimados +1}
? Colocar a máscara de gás e cortar pelo pátio dos tanques em direção à Espinha -> [[torre_inicio]] {requires: item:mascara_de_gas}
? Erguer as mãos vazias, aceitar a revista dura dos vigias e ir até quem comanda os galpões -> [[su_queimado_ruth]] {effects: vigor -2}
? Virar de repente e correr pelo pátio dos tanques rachados sem máscara -> [[su_queimado_tanques]]

@node su_queimado_tanques
@act 2

Você salta pela fenda da cerca de arame antes que o homem do revólver decida se vale a pena gastar uma bala. O grito dele morre abafado atrás da fileira de tambores enferrujados. Ninguém segue você para dentro do pátio.

Aqui o chão manchado de cores estala sob as suas botas como casca de açúcar queimado, levantando um pó fino de ferrugem e enxofre a cada pisada. Tanques cilíndricos de três metros de altura erguem-se tortos sobre bases de concreto rachadas, com placas de aviso comidas pelo ácido há duas décadas. O ar fica pesado, quente e doce demais, colando no fundo do palato como xarope estragado.

Uma fumaça baixa e amarelada escorre devagar de uma válvula partida a dez metros. A cada respiração curta, a garganta arde como se você tivesse engolido pimenta seca, e os olhos começam a lacrimejar sem parar. O cheiro doce entra no peito e pesa nos ombros.

{{contam +1}}

Pela fresta entre dois reservatórios tombados, você enxerga o muro dos fundos de um galpão habitado a trinta metros, onde o vento parece mais limpo e uma lona azul-desbotada bate contra o zinco. O pátio é um labirinto de canos baixos, registros quebrados e poças iridescentes. Se você tropeçar aqui dentro e cair de rosto no vapor, ninguém vai entrar para puxar você de volta.

Você prende o ar nos pulmões, abaixa a cabeça e corre entre os tanques.

@test skill pass=[[su_queimado_ruth]] fail=[[morte_su_queimado_tanque]]

@node morte_su_queimado_tanque
@act 2
@death

Seu pé escorrega numa crosta oleosa verde-claro e o joelho bate seco contra um cano de ferro. O impacto arranca o resto do ar dos seus pulmões. Por reflexo, você inspira fundo bem acima de uma poça que solta vapor doce e amarelado.

A garganta fecha de imediato. Você tenta engatinhar na direção do galpão, mas as manchas coloridas no chão se misturam num borrão quente e o céu da Caldeira escurece antes da hora. O cheiro de calda queimada é a última coisa que resta no ar, e o silêncio do pátio químico engole a sua tosse.

Sua aventura termina aqui.

@node su_queimado_ruth
@act 2

Os galpões dos Queimados têm cheiro de roupa fervida tentando vencer o doce químico da rua. Sob o teto alto de zinco, fileiras de colchonetes dividem espaço com caixotes, fogareiros de lata e pessoas tossindo baixo. Ninguém olha para você com simpatia, mas aqui dentro ninguém mais levanta cano nem encosta na sua mochila.

No fundo do galpão, diante de uma mesa de madeira coberta por mapas hidráulicos amarelados e tubos de ensaio, está Ruth Okada. Ela tem quase sessenta anos, cabelos curtos grisalhos e manchas arroxeadas subindo do punho esquerdo até a gola da camisa. Quando levanta os olhos, o cansaço dela parece antigo, mas a voz sai precisa.

— Se veio procurar água limpa aqui, errou o endereço em quatro quilômetros — diz ela, sem largar o compasso de metal. — Os nossos dois poços deram positivo para metal pesado há quatorze meses. Não foi azar geológico. Foi despejo calculado. O Consórcio sabe a vazão de cada lençol desta cidade.

Você fala da Vila Paraíso, do filtro rompido e dos sete dias. Ruth ouve em silêncio, anotando um número no canto de um papel rasgado, como se calculasse pressão de tubulação. Quando você termina, ela pousa o compasso e olha para o seu rosto de um jeito diferente — duro, mas atento.

— Seiscentas e cinquenta pessoas morrem por mês de sede nesta cidade — diz ela, mais baixo. — E lá em cima eles ainda regam grama. Você vai precisar entrar na Comporta se quiser descobrir o que estão escondendo. Eu trabalhei naquela obra. Existe um bueiro de drenagem no flanco leste que a Guarda Azul só inspeciona às terças. Se sobreviver lá dentro e voltar viv{o|a}, procure por mim de novo. Eu não esqueço quem olha nos nossos olhos sem recuar.

A conversa se estende enquanto a luz morre sobre as chaminés do Distrito Queimado. Você consome suas provisões num canto limpo do galpão, ouvindo o chiado baixo dos doentes até a madrugada clarear. {{codeword +RUTH; rep queimados +1; endday}}

Antes de você partir, ela desenha um rabisco rápido no verso do seu mapa: uma rota de drenagem até a Comporta e, marcado a lápis mais ao norte, o prédio alto de onde desce um sinal de rádio intermitente.

? Seguir a rota de drenagem de Ruth até a Comporta -> [[comporta_chegada]]
? Subir até a avenida dos arranha-céus atrás do sinal de rádio -> [[torre_inicio]] {effects: vigor -1}
? Voltar às galerias dos Toupeiras para tentar outra saída -> [[su_encruzilhada]] {effects: agua -1}
