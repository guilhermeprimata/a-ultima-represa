@node feira_entrada
@act 1
@illustration ill_09_feira half-top

A sombra do Viaduto das Almas tem dez metros de altura e o tamanho de um bairro inteiro. Depois da escuridão muda dos túneis ou do calor vazio da avenida, o barulho da Feira bate no peito como uma parede: gritaria de pregão, martelo em chapa de lata, fritura chiando em óleo reaproveitado há semanas.

Entre os pilares colossais de concreto, lonas cinzentas e remendadas e toldos de caminhão cobrem fileiras de barracas montadas em carrinhos de supermercado. Trocam-se pilhas, parafusos, sapatos sem par, sal grosso, remédio vencido e notícia. Bem no centro, pendurado por correntes grossas sob o arco mais alto, balança um sino de bronze esverdeado. Embaixo dele, num tablado feito de estrados de madeira, senta-se a Juíza do Sino.

Ninguém saca arma aqui dentro. Quem puxa ferro ou dispara sob o Viaduto ouve o sino — e nunca gosta do que vem depois da badalada.

Logo na entrada, o cheiro de gordura quente puxa você para a barraca de Tia Rosa, cercada de gente comendo em pé. Mais ao fundo, perto dos pilares de ferro, sai cheiro de enxofre e fumaça fina da banca de Zé Pólvora, o armeiro. E no centro, a fila diante da Juíza anda devagar.

Você veio até aqui para descobrir como chegar à Represa do Anjo e quanto o Consórcio anda cobrando por galão.

? Parar na barraca de Tia Rosa para comprar suprimentos ou ouvir notícias -> [[feira_tia_rosa]]
? Ir até a banca de Zé Pólvora ver armas e munição -> [[feira_ze_polvora]]
? Aproximar-se do tablado da Juíza do Sino -> [[feira_juiza]]
? Ignorar o comércio e procurar direto quem tenha vindo da Represa recentemente -> [[feira_revelacao]]

@node feira_tia_rosa
@act 1

A barraca de Tia Rosa é um fogareiro de tambor cortado, uma grelha preta de gordura e uma fila que nunca encurta. Ela tem os braços grossos, lenço amarrado no cabelo grisalho e um sorriso largo que não esconde os olhos atentos de quem calcula o peso de uma mochila em dois segundos.

— Chega mais, criatura — chama ela, virando os espetos com uma pinça de arame. — Espetinho de gato, digo, de frango, quentinho! Uma carga o espeto, duas cargas o cantil de água fervida duas vezes. Sem pilha no bolso? Carrega dois sacos de carvão da carroça ali atrás pra mim que eu te arrumo um espeto no suor. E notícia fresca da Comporta vai de brinde, porque cliente morto de surpresa não volta pra comprar.

A gritaria de pregão ao redor quase abafa o chiado da chapa, mas quando Tia Rosa baixa a voz e se inclina sobre a fumaça, você escuta cada sílaba. Ela olha para o seu rosto seco de poeira e balança a cabeça devagar.

— Tá procurando o Consórcio, né? — murmura ela, sem parar de abanar a brasa. — Antes de gastar sola até lá em cima, passa no tablado da Juíza ou pergunta na roda da praça. Chegou um sujeito ontem da Comporta sem cantil e sem sapato. Não trouxe boa notícia, não.

Você conta as pilhas no bolso e sente o peso nas pernas. Cada carga gasta aqui faz falta na estrada, mas barriga vazia e cantil seco matam mais depressa do que qualquer guarda.

? Comprar 1 comida (1 carga) e seguir até a banca de Zé Pólvora -> [[feira_ze_polvora]] {requires: cargas>=1} {effects: cargas -1; comida +1}
? Comprar 1 água fervida (2 cargas) e seguir até o tablado da Juíza -> [[feira_juiza]] {requires: cargas>=2} {effects: cargas -2; agua +1}
? Carregar os sacos de carvão de Tia Rosa em troca de 1 comida e ir até a Juíza -> [[feira_juiza]] {effects: vigor -2; comida +1}
? Poupar cargas e fôlego, agradecer o aviso e seguir para a banca de Zé Pólvora -> [[feira_ze_polvora]]

@node feira_ze_polvora
@act 1

A banca de Zé Pólvora fica encostada num pilar rachado, longe dos fogareiros de Tia Rosa por motivos que o cheiro de pólvora úmida e enxofre explica sozinho. Ele trabalha com um pano encardido estendido sobre tábuas de obra, recarregando cartuchos à mão com uma calma de relojoeiro. O olho esquerdo é de vidro, levemente desalinhado e parado demais; as mãos têm dez dedos, todos marcados de queimadura fina e calos de chumbo.

— Dez dedos ainda, por enquanto — diz ele sem levantar o rosto, prensando uma espoleta com um alicate gasto. — Se veio comprar ferro ou chumbo, fala baixo. A velha do Sino tem ouvido de morcego e mão pesada naquela corda.

Sobre o pano há um facão de aço grosso recém-amolado, punhados de cartuchos recarregados separados por calibre e, embrulhado num trapo engordurado atrás da caixa de latão, um revólver curto de tambor gasto. Zé Pólvora acompanha o seu olhar até o revólver e dá uma risada seca que parece papel amassado.

— Esse aí não tá em carga — avisa, batendo o cabo do alicate na tábua. — Tá em dívida. Um Toupeira safado chamado Bico me deve quatro cargas há duas semanas e tá ali no beco dos fundos rindo da minha cara, jogando dado. Se eu sair da banca, limpam minhas peças em dois minutos. Se você for lá cobrar pra mim — sem puxar ferro debaixo do Viaduto, pelo amor de Deus —, o revólver com quatro balas é seu.

O metal batendo nas barracas vizinhas e a gritaria do pregão lembram que o Sino de bronze está a menos de cinquenta passos.

? Comprar o facão (2 cargas) e ir até o tablado da Juíza -> [[feira_juiza]] {requires: cargas>=2} {effects: cargas -2; weapon facao}
? Comprar 2 munições (2 cargas) e seguir para a praça -> [[feira_revelacao]] {requires: cargas>=2} {effects: cargas -2; municao +2}
? Aceitar cobrar a dívida do Toupeira no beco dos fundos -> [[feira_divida_toupeira]]
? Recusar tudo e seguir para o tablado da Juíza do Sino -> [[feira_juiza]]

@node feira_divida_toupeira
@act 1

O beco dos fundos fica espremido entre duas pilhas altas de pneus queimados e a mureta lateral do Viaduto das Almas. O cheiro de fritura e a gritaria do pregão ainda chegam até ali, misturados ao odor azedo de borracha velha e ferrugem. Não há barracas nem clientes, só sucata empilhada e a sombra pesada do concreto acima.

Bico está encostado na mureta, jogando dados lascados contra a parede com dois sujeitos de colete cinzento. Tem o rosto fino de quem vive nos túneis, os dedos manchados de graxa e um sorriso preguiçoso que não muda quando você para na frente dele. Quando você menciona o nome de Zé Pólvora e as quatro cargas atrasadas, ele cospe no chão seco e limpa a boca com o dorso da mão.

— O caolho mandou cobrador? — debocha Bico, levantando-se devagar enquanto os dedos descem para o cabo de uma chave de roda enfiada no cinto. — Diz pra ele que pilha de quem recarrega bala torta não vale nem metade do que ele cobra. E olha bem onde você tá pisando, superfície: se você encostar a mão em mim aqui debaixo do arco, eu grito até a Juíza tocar aquele sino na sua cabeça.

Você mede a distância entre vocês dois e olha para o vão dos pneus. Se usar força bruta aqui, o barulho pode chamar os vigias da Feira — e ouvir o Sino nunca acaba bem. Por outro lado, se você conhece alguém respeitado entre os Toupeiras, talvez consiga dobrar Bico sem levantar um dedo.

? Se tiver a palavra-chave MOSCA, usar o nome dele para pressionar Bico -> [[feira_divida_resolvida]] {requires: codeword:MOSCA}
? Arriscar sacar a arma e obrigar Bico a pagar na marra -> [[feira_divida_luta]] {effects: rep toupeiras -1}
? Desistir da cobrança antes que o Sino toque e seguir para a Juíza -> [[feira_juiza]]

@node feira_divida_luta
@act 1

Você não dá tempo para Bico abrir a boca e gritar pelos vigias da Feira. Dá um passo curto para dentro da guarda dele antes que a chave de roda saia inteira do cinto, tentando encerrar a conversa no espaço apertado entre os pneus empilhados e a mureta de concreto.

Os dois sujeitos que jogavam dados com ele recuam na mesma hora, erguendo as mãos para mostrar que não fazem parte da briga — ninguém quer ser pego pelos guardas do Sino por causa da dívida de outro. Mas um deles já está olhando para a boca do beco, pronto para correr e avisar o tablado se o barulho crescer demais.

Bico solta um xingamento abafado, consegue arrancar a chave de roda do cinto e golpeia de baixo para cima, raspando o ferro contra a mureta. O som metálico ecoa perigosamente sob o arco do Viaduto das Almas, cortando por meio segundo a gritaria distante do pregão. Ele é rápido e sujo de briga, acostumado a espaços apertados onde não dá para recuar.

Se você derrubar Bico depressa, resolve a dívida antes que alguém do tablado escute o barulho do ferro batendo. Se perder o controle da luta ou tentar fugir para fora do beco no meio da confusão, os vigias da Juíza do Sino fecham a saída em segundos.

@combat TOUPEIRA CALOTEIRO per=7 vig=7 dmg=2 win=[[feira_divida_resolvida]] flee=[[morte_sino]] fleecost=2

@node feira_divida_resolvida
@act 1

Bico percebe rápido que não vai sair ganhando dali — nem no grito, nem no ferro. Com um resmungo azedo e o maxilar travado, ele limpa o canto da boca, enfia a mão no bolso interno do colete e arranca quatro pilhas presas num elástico velho, jogando tudo contra o seu peito. Antes que algum vigia do Sino apareça na boca do beco, ele recua depressa pelo vão estreito entre os pneus queimados, seguido de perto pelos outros dois. O cheiro de fritura e a gritaria do pregão voltam a engolir o beco como se nada tivesse acontecido.

De volta à banca perto do pilar rachado, Zé Pólvora pega o maço de pilhas, encosta cada uma num voltímetro remendado com fita crepe e acompanha o ponteiro subir com o olho bom. Ele assente devagar, guarda as cargas numa lata de biscoito enferrujada e empurra o embrulho engordurado pelo balcão na sua direção.

Quando você desenrola o pano, o revólver é pesado, frio e tem o tambor riscado de anos de uso, mas o mecanismo gira limpo e seco no primeiro teste. Junto dele, dentro de um saquinho de pano, vêm quatro cartuchos brilhando em latão polido — um luxo raro na Caldeira.

— Feito — diz o armeiro, sorrindo sem mostrar os dentes. — Guarda isso fundo na mochila até sair debaixo do Viaduto. E lembra de uma coisa: disparo aqui fora resolve briga rápido, mas chama tudo que tem ouvido num quilômetro.

{{weapon revolver; municao +4}}

Com o peso novo guardado no fundo da mochila, você sente menos frio na barriga ao pensar na estrada — mas ainda precisa descobrir o que está acontecendo lá em cima na Represa.

? Passar pelo tablado da Juíza do Sino antes de decidir a rota -> [[feira_juiza]]
? Ir direto para a praça central ouvir as notícias da Comporta -> [[feira_revelacao]]

@node feira_juiza
@act 1
@illustration ill_10_juiza_sino half-top

Dona Marta, a Juíza do Sino, tem sessenta anos, costas retas como ferro de trilho e uma corda grossa amarrada ao braço da cadeira, subindo direto até o badalo do sino de bronze acima dela. Quando ela levanta o queixo, a gritaria do pregão ao redor baixa meio tom sozinha.

Ela observa você por um tempo longo demais antes de falar. A voz dela é lenta, solene e cortada por um humor ácido que ninguém ousa responder com riso.

— Olhos de quem cresceu sem sol — diz ela, medindo sua poeira e o mapa dobrado que aparece na borda do bolso. — Vila Paraíso, certo? Ou a memória da velha Benedita falhou, ou o filtro de vocês finalmente foi descansar.

Você confirma sem dar detalhes demais. Dona Marta apoia as mãos secas nos joelhos.

— Se está aqui comprando coragem para subir até a Represa do Anjo, guarda o troco. — Ela aponta com o queixo para a roda de gente calada perto do pilar leste. — A lei aqui é simples: quem respeita o Sino, sai vivo e sabe o que corre lá fora. E o que corre lá fora hoje não vai te agradar.

Ela puxa um pedaço de giz do avental e risca um pequeno sino no punho da sua jaqueta — sinal de passagem limpa pela Feira.

{{codeword +SINO; rep feira +1}}

— Vai lá ouvir o homem que voltou da Comporta — conclui ela, encostando os nós dos dedos na corda grossa do sino. — Ou, se quiser perguntar o que aconteceu com os últimos buscadores que subiram à Represa e o preço real das rotas lá fora, senta na fila de audiência. Meu tempo sob o Viaduto custa suor ou pilha, mas sai mais barato do que morrer por ignorância.

? Agradecer a marca do Sino e ir direto ao pilar leste ouvir o sobrevivente da Comporta -> [[feira_revelacao]]
? Esperar na fila de audiência para perguntar à Juíza sobre os últimos buscadores e as rotas -> [[feira_juiza_audiencia]] {effects: vigor -1}
? Pagar 1 carga para falar em particular com a Juíza sem esperar na fila -> [[feira_juiza_audiencia]] {requires: cargas>=1} {effects: cargas -1}

@node feira_juiza_audiencia
@act 1

Atrás do tablado, onde a gritaria do pregão chega abafada pelo concreto e o cheiro de gordura quente se mistura ao de latão velho, Dona Marta serve um dedo de chá ralo de casca seca em duas canecas amassadas e não oferece açúcar. Um vigia de braços cruzados guarda a mesa de câmbio da Feira, coberta por balanças tortas, pilhas numeradas e dois galões trancados com corrente.

— Nos últimos três meses, quatro duplas passaram por baixo deste Sino com galão vazio e carga no bolso — diz a Juíza, sem mudar o tom lento e solene. — Uma delas era da sua linha de metrô, mas de outra estação. Nenhuma voltou. O Consórcio não tá apenas caro; tá calado. E quando gente de uniforme azul fica calada, é porque tá preparando mudança.

Ela apoia a caneca sobre o joelho e levanta três dedos nodosos, medindo a sua atenção.

— Se ainda insistir em subir, escolhe bem o veneno. Pelo Rio Seco, Boca-de-Ferro e os Cães de Lata são brutos, mas ele nunca mente e tem motor blindado. Pelo Centro, o Pastor Abdias prega a sede como virtude, embora corra boato de que na Catedral falta menos água do que no sermão — e uma velha na Biblioteca ainda guarda plantas da cidade inteira. Por baixo, os Toupeiras vendem passagem até o Hospital São Lázaro — único lugar onde ainda existe antibiótico de verdade, se você tiver estômago pro preço do doutor.

Ela aponta para a mesa atrás do vigia e para o movimento junto à barreira leste, onde dois homens prendem correntes novas num portão de grade.

— Aqui a paz custa caro, mas ninguém sai de mão abanando se souber negociar. O homem da Comporta ainda tá falando perto do pilar leste; quando terminar aqui, vai ouvir da boca dele o que sobrou da fila lá em cima.

? Agradecer o conselho e seguir descansad{o|a} para o pilar leste -> [[feira_revelacao]]
? Comprar 1 água limpa da reserva do Sino (2 cargas) antes de seguir para a praça -> [[feira_revelacao]] {requires: cargas>=2} {effects: cargas -2; agua +1}
? Trocar 1 comida por 2 cargas na mesa de câmbio do Sino e ir ao pilar leste -> [[feira_revelacao]] {requires: comida>=1} {effects: comida -1; cargas +2}
? Ajudar os vigias do Sino a reforçar as correntes da barreira leste em troca de 1 carga e respeito -> [[feira_revelacao]] {effects: vigor -1; cargas +1; rep feira +1}

@node feira_revelacao
@act 1

Perto do pilar leste, o barulho da Feira perde a pressa. Uma dúzia de feirantes cerca um homem de joelhos esfolados e lábios partidos em carne viva, segurando uma caneca de lata vazia. A fritura distante e o metal batendo continuam lá atrás, mas aqui ninguém grita preço.

— Não tem fila de venda nenhuma — diz o homem, com a voz raspando como lixa. — O Consórcio fechou o comércio de água faz três meses. Quando a gente chegou na Comporta com carga e galão, a Guarda Azul nem abriu o portão. Só disse no megafone que o abastecimento externo foi "suspenso por racionamento".

Uma mulher na roda murmura que um comboio dos Cães de Lata tentou comprar água semana passada e levou tiro de aviso. O homem da Comporta balança a cabeça, o olhar vazio.

— Pior não é isso. Quem insiste em ficar na grade esperando audiência, eles puxam pra dentro da Cidade Limpa e ninguém vê voltar. Dizem que a Represa tá baixando. Dizem que eles tão preparando alguma coisa lá atrás do muro.

Você sente o peso dos três galões azuis da Vila Paraíso como se estivesse carregando-os nas costas. Sete dias. Nino com febre. E não há água à venda no fim do mapa de Vó Benedita.

Se quiser tirar água da Represa do Anjo, você vai ter de entrar lá sem convite — com disfarce, passe, força ou brecha. Daqui do Viaduto, três caminhos cortam a Terra de Ninguém até a Comporta:

Pelo norte, o leito rachado do **Rio Seco**, território dos Cães de Lata e de seus motores blindados. Pelo centro, a avenida morta que passa pela **Catedral Seca** e pela **Biblioteca do Silêncio**, onde dizem existir mapas antigos da cidade. Ou por baixo, descendo de novo pelas galerias pluviais da **Rota Subterrânea**, passando perto do Hospital São Lázaro — o único lugar onde ainda se fala em antibiótico.

Você dobra o mapa da Vó com o círculo azul na palma da mão e escolhe por onde seguir.

? Descer para o leito rachado do Rio Seco -> [[rio_seco_inicio]]
? Atravessar o Centro rumo à Catedral Seca e à Biblioteca -> [[centro_inicio]]
? Entrar nas galerias pluviais pela Rota Subterrânea -> [[subterraneo_inicio]]
