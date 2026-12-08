@node sup_escadaria
@act 1

Empurrar a folha de aço da saída de emergência faz um barulho de dente raspando em prato. Quando a fresta se abre, o calor do asfalto sobe em baforada seca e bate no seu rosto antes mesmo da luz. Você nasceu dois anos depois da Virada; crescer debaixo do concreto deixa o corpo desconfiado de qualquer lugar sem teto. O céu acima da avenida é uma chapa baixa cor de ferrugem e cinza de pneu, sem um fio de azul.

O sol já tombou atrás das torres mortas do centro, mas a Caldeira ainda irradia o calor do meio-dia pelas paredes. Carcaças de ônibus e carros sem pneus ocupam as faixas da avenida como ossos espalhados. Num poste inclinado, um lagarto cinzento do tamanho do seu antebraço estanca, olha para você e desaparece numa rachadura.

Seguindo a avenida para o norte, você vê a silhueta colossal do Viaduto das Almas recortada contra a névoa alaranjada, a uns três quilômetros. Pela linha reta, dá para chegar antes de o sol de amanhã fritar a rua. Mas a superfície não perdoa quem anda no meio do asfalto.

À sua direita, uma farmácia de esquina tem a porta de enrolar arrombada pela metade; um fio de poeira amarelada sai lá de dentro. Mais adiante, sob as marquises quebradas, há rastros frescos de sola de borracha na cinza.

? Seguir rente às marquises pela avenida, de olho nos rastros -> [[sup_avenida]]
? Entrar na farmácia arrombada para procurar água ou remédio antes que escureça -> [[sup_posto]]
? Voltar para o subsolo por um bueiro aberto na sarjeta -> [[lm_bueiro_pirata]]

@node sup_avenida
@act 1

Você avança de sombra em sombra, pisando devagar para não fazer o vidro moído estalar sob as solas. O vento quente do fim de tarde carrega cheiro de fuligem, ferrugem velha e plástico cozido ao sol. As vitrines quebradas devolvem o seu reflexo picado em dezenas de cacos, e a sensação de estar expost{o|a} sob aquele céu baixo e aberto deixa os seus ombros duros desde o primeiro quarteirão.

De vez em quando, uma placa de loja solta range no vento e faz você congelar rente ao muro. Na superfície, cada ruído parece alto demais para quem aprendeu a medir a vida pelo eco curto dos túneis.

Dois quarteirões adiante, você ouve vozes abafadas vindas de trás de um caminhão-baú tombado que atravessa três faixas da pista. Você se agacha atrás de uma caixa de força estourada e espia pelo vão. São três figuras magras, de pano encardido amarrado na boca e barras de ferro na mão. Saqueadores de superfície — gente que vive de esperar buscadores cansados na borda do Viaduto, quando a sede já deixou o passo lento.

Um deles está de vigia sobre o capô amassado, mascando alguma coisa seca enquanto olha para o lado oposto da avenida. Ainda não viu você. O terreno aberto à esquerda não oferece cobertura nenhuma, mas um beco estreito cheio de telhas quebradas e vergalhões tortos atrás de uma banca de jornal caída pode levar você para longe da pista, se o entulho não desabar.

? Encarar o bloqueio do caminhão e tentar negociar ou abrir passagem -> [[sup_saqueadores]]
? Atravessar o beco de entulho para contornar os saqueadores (custa fôlego e arranha as mãos) -> [[sup_noite_caldeira]] {effects: damage 2}
? Recuar até a farmácia arrombada que você viu na esquina -> [[sup_posto]]

@node sup_posto
@act 1

A porta de enrolar da farmácia cede com um chiado curto de ferrugem quando você levanta a chapa até a altura do joelho. Lá dentro, o ar está parado e pesado, sem uma fresta de vento, tomado por um cheiro químico adocicado que arranha a garganta logo na primeira respiração. Algum galão de produto de limpeza ou resíduo de Chuva Ferrugem vazou sobre o piso de cerâmica anos atrás e nunca evaporou de verdade; virou uma crosta amarelada que solta pó fino a cada passo seu.

A luz alaranjada que entra pela porta mostra gôndolas tombadas, caixas de papelão desfeitas em farelo e frascos de vidro quebrados. Quem passou por aqui nos Dias de Sal levou tudo o que estava à vista. Atrás do balcão de fórmica rachada, porém, há um pequeno depósito metálico com a tranca ainda meio fechada e uma placa descascada de remédios controlados.

Remexer ali no escuro sem proteção é respirar aquela poeira química até o peito chiar, os olhos arderem e a garganta fechar de tosse; com uma máscara de gás bem ajustada sobre o rosto, o risco desaparece.

O sol lá fora já sumiu por completo atrás dos prédios mortos. Em poucos minutos vai ficar escuro demais para andar na avenida sem lanterna — e acender luz na superfície chama gente pior do que rato.

? Se tiver a máscara de gás, vesti-la e revistar o depósito com calma -> [[sup_posto_achado]] {requires: item:mascara_de_gas}
? Cobrir o nariz com a camisa e revistar o depósito mesmo respirando o pó -> [[sup_posto_achado]] {effects: contam +1}
? Sair antes de piorar o peito e seguir pela avenida -> [[sup_avenida]]

@node sup_posto_achado
@act 1

Você força a portinhola do depósito metálico até a trava ceder num estalo seco. A poeira amarelada sobe em nuvem lenta sob a luz baixa que vem da rua, assentando nos seus ombros e nas alças da mochila. No fundo da prateleira inferior, escondido atrás de duas caixas de papelão desmanchadas em pó cinzento, você encontra um estojo rígido de plástico grosso que resistiu ao calor e aos saques.

Quando abre os fechos, o cheiro ali dentro é limpo, quase esquecido — álcool velho e borracha selada. Você encontra um frasco intacto de analgésico forte, uma garrafa pequena de água destilada de laboratório — morna, mas transparente como você nunca viu fora dos galões da vila — e uma pilha recarregável esquecida num aparelho de pressão que ainda segura carga quando você encosta no visor da lanterna.

{{agua +1; remedios +1; cargas +1}}

Você fecha a mochila sem fazer barulho, passa sob a porta de enrolar e escorrega de volta para a calçada. O céu escureceu para um roxo sujo, sem estrelas visíveis por causa da névoa de cinza que nunca baixa de todo sobre a Caldeira. A rua ficou vazia de repente, e o calor do asfalto começa enfim a ceder num silêncio vigilante.

Lá adiante, a sombra longa de um caminhão tombado corta a avenida. Você pode arriscar passar por ele agora ou procurar abrigo alto até o primeiro clarão do dia.

? Subir numa marquise de concreto para acampar até o amanhecer -> [[sup_noite_caldeira]]
? Aproveitar o escuro para cruzar o trecho do caminhão tombado -> [[sup_saqueadores]]

@node sup_saqueadores
@act 1

Um assobio seco corta a avenida antes de você dar o terceiro passo para fora da sombra da marquise. O vigia salta do capô do caminhão com um baque metálico e dois outros saem de trás da carroceria tombada, fechando a calçada inteira com barras de ferro e um facão enferrujado. O vidro quebrado no asfalto range debaixo das botas deles enquanto se espalham em meia-lua.

O mais velho — um homem de pele curtida de sol, barba dura de poeira e um lenço vermelho desbotado amarrado na testa — dá dois passos à frente e bate a ponta da barra de ferro no asfalto rachado.

— Olha só — diz ele, com a voz rascante de quem respira cinza o dia inteiro. — Rato de metrô tentando pegar cor lá fora. Tá indo pra Feira do Viaduto, né? A rua aqui tem pedágio, bonit{o|a}. Deixa duas cargas ou uma ração no chão e pode seguir seu caminho sem perder sangue. Se quiser ficar com tudo, a gente tira da sua mochila depois que você deitar.

Eles mantêm distância suficiente para cercar você se tentar correr em linha reta pela pista aberta, mas os dois de trás olham para os lados o tempo todo, cansados, tensos e magros demais para aguentar uma briga longa se você derrubar quem manda ali. À sua esquerda, a vitrine estilhaçada de uma antiga loja de calçados ainda guarda um vão estreito de vidro moído e ferro torto que dá para os fundos do quarteirão.

? Jogar 1 comida no asfalto e recuar devagar pela outra calçada -> [[sup_noite_caldeira]] {requires: comida>=1} {effects: comida -1}
? Pagar 2 cargas para evitar briga -> [[sup_noite_caldeira]] {requires: cargas>=2} {effects: cargas -2}
? Sacar a arma e avançar contra o líder antes que fechem o cerco -> [[sup_saqueadores_luta]]
? Girar a lanterna nos olhos do líder e saltar pela vitrine estilhaçada para fugir pelos fundos -> [[sup_noite_caldeira]] {effects: damage 3}

@node sup_saqueadores_luta
@act 1

O líder dos saqueadores não esperava que você desse o primeiro passo em direção a ele. O sorriso torto morre antes mesmo de você terminar de sacar a arma. Ele ergue a barra de ferro com um grito curto e seco, enquanto os outros dois hesitam meio segundo no asfalto cheio de cacos de para-brisa, trocando um olhar incerto.

Esse meio segundo é tudo o que você precisa para transformar uma emboscada num duelo de um contra um. Você avança rente à lataria do caminhão tombado para impedir que o segundo saqueador pegue as suas costas. O cheiro de suor ácido e ferrugem quente enche o espaço curto entre vocês dois quando o ferro desce raspando no ar.

O mais velho é magro, mas tem a força nervosa de quem briga por comida há anos na superfície. Ele gira a barra baixo, tentando acertar o seu joelho para derrubar você no vidro moído, depois puxa de volta rápido para proteger o peito. Atrás dele, os companheiros gritam xingamentos sem se aproximar — sabem que, se o chefe cair, não vale a pena morrer por uma mochila que pode estar vazia.

Se você tentar dar as costas e correr pela faixa aberta, eles fecham a calçada em três passadas. É derrubar o líder agora ou ficar estendid{o|a} no asfalto quente até o amanhecer.

@combat SAQUEADOR DA CALDEIRA per=7 vig=8 dmg=2 win=[[sup_noite_caldeira]] flee=[[morte_saqueadores]] fleecost=2

@node sup_noite_caldeira
@act 1

Depois de deixar a avenida aberta para trás, você encontra uma marquise de concreto no segundo andar de uma antiga loja de móveis, acessível por uma escada de incêndio torta cujos degraus gemem baixo a cada passo. Lá de cima, a avenida inteira parece um rio seco de metal retorcido, carcaças de carros e postes quebrados. O vento noturno traz um fio de frescor que só dura até o primeiro clarão do dia, mas que alivia o ardor no rosto.

Você encosta as costas na parede morna, bebe do cantil devagar, contando os goles para não desperdiçar nada, e mastiga a ração seca no escuro para não chamar atenção com a lanterna. Longe, para o norte, sob o arco imenso do Viaduto das Almas, pontinhos laranja de fogareiros piscam na névoa como brasas vivas. O mapa dobrado de Vó Benedita range no bolso quando você muda de posição, e você pensa nos foguetes de carvão que Nino rabisca na parede da plataforma.

{{endday}}

Quando a névoa da madrugada começa a clarear num amarelo doentio, você desce da marquise antes que o sol suba demais. Quem fica na superfície perto do meio-dia não atravessa a avenida; cai no asfalto e cozinha.

Se apertar o passo agora, alcança a sombra fresca do Viaduto antes que o calor aperte de verdade. A cem metros daqui, porém, um furgão de entregas tombado de lado ainda tem a porta traseira trancada — sinal raro de que ninguém abriu aquela caixa desde a Virada.

? Apertar o passo direto para a sombra do Viaduto das Almas -> [[feira_entrada]]
? Parar por dez minutos para arrombar o furgão tombado antes do meio-dia -> [[sup_furgao_risco]]

@node sup_furgao_risco
@act 1

Você corre agachad{o|a} até a traseira do furgão de entregas, onde a tinta branca já descascou inteira até virar chapa cinzenta. A trava de ferro está emperrada de ferrugem e exige três golpes fortes com o peso do ombro antes de estalar e abrir de vez. O cheiro lá dentro é de papelão cozido e borracha derretida, mas o sol não chegou ao fundo da carroceria.

Sob duas lonas podres que se desfazem em tiras quando você puxa, há uma caixa plástica de ferramentas ainda vedada. Dentro, você encontra duas pilhas recarregáveis limpas e uma garrafa de água mineral empoeirada, com o lacre de plástico intacto. Você enfia tudo na mochila com as mãos tremendo de pressa.

{{cargas +2; agua +1}}

Quando sai para o asfalto de volta, percebe tarde demais o preço daqueles dez minutos. O sol já subiu dois palmos acima dos prédios mortos e a luz branca bate no concreto sem nenhuma nuvem para segurar o calor. O ar sobre a pista treme como vidro derretido. A sombra escura do Viaduto das Almas fica a quatrocentos metros de avenida aberta, sem uma única marquise inteira no meio do caminho. A tontura quente começa a subir da nuca e o suor já seca antes de escorrer pela testa.

Teste sua ESTRELA para alcançar a sombra do Viaduto antes que o meio-dia derrube você.

@test luck pass=[[feira_entrada]] fail=[[morte_caldeira_sol]]
