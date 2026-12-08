@node lm_entrada
@act 1
@illustration ill_06_linha_morta half-top

Passados cinquenta metros da última lona da vila, a Linha Morta engole qualquer som humano. Não há gotejar nas paredes — a última infiltração secou antes de você aprender a andar. O que existe é o pó fino que sobe a cada passo na brita, o cheiro de ferrugem fria e a escuridão total que aperta os olhos quando você solta a manivela da lanterna.

O feixe branco do dínamo zumbe e recorta um vagão de metrô tombado de lado, bloqueando o trilho esquerdo. As janelas sem vidro parecem bocas abertas. Dentro da carcaça, pontos miúdos refletem a luz por um segundo antes de sumir: ratos. Não os camundongos de cozinha das histórias antigas, mas bichos gordos do tamanho de gatos de rua, de rabo pelado e dente amarelo. Um guincho agudo ecoa no túnel, respondido por outros dois mais adiante.

À direita, junto à parede de concreto curvo, o trilho de serviço segue livre. Uns vinte passos à frente, você distingue a silhueta baixa de um carrinho de manutenção de ferro — o chamado Trem Fantasma, que ninguém da vila tem coragem de soltar na descida há anos.

Mais abaixo, perto de uma grade de drenagem quebrada no chão, algo arranha o metal. Não é guincho de rato. É um ganido curto, abafado, seguido de um rosnado baixo que morre depressa.

? Avançar pelo corredor principal contornando o vagão tombado -> [[lm_ratos]]
? Se tiver o estilingue, espantar os ratos à distância e revistar o vagão -> [[lm_ratos_vitoria]] {requires: item:estilingue}
? Tentar destravar o carrinho de manutenção no trilho da direita -> [[lm_trem_fantasma]]
? Desviar até a grade do bueiro para ver o que está preso lá embaixo -> [[lm_bueiro_pirata]]

@node lm_ratos
@act 1

Você gira a manivela da lanterna com mais força para manter a luz firme e contorna a frente amassada do vagão. O zumbido do dínamo parece alto demais no túnel seco, ricocheteando nas paredes curvas onde não existe uma gota de umidade para amortecer o som. Os guinchos param de repente — o que, debaixo da terra, é sempre pior do que barulho.

A brita range sob as suas botas. Você prende a respiração e acompanha com o foco branco o contorno do para-brisa estilhaçado. O vidro moído brilha como sal grosso espalhado pelos dormentes. Do lado de dentro da cabine do maquinista, algo arrasta unhas finas na chapa de alumínio, num ritmo nervoso, rápido demais.

O primeiro bicho cai do teto do vagão a dois palmos do seu ombro, levantando uma nuvem de poeira cinzenta. Cheira a pano podre, gordura velha e ferro oxidado. O focinho pelado se abre num estalo e mostra dois incisivos tortos, cor de osso queimado. Atrás dele, outros dois escorregam pelas ferragens retorcidas, mas recuam com um chiado quando a luz da lanterna bate direto nos olhos deles. O maior não recua: está faminto, ou defendendo o ninho feito de espuma de banco rasgada dentro da carcaça.

Você firma o pé esquerdo no trilho frio, ergue a arma e mantém a lanterna colada ao punho para não perder o bicho de vista na escuridão total. Dar as costas e correr às cegas pela brita escura seria entregar o corpo à ninhada inteira. O rato gigante arqueia o lombo e salta com um guincho rasgado contra a sua perna no espaço apertado entre o aço e o concreto.

@combat RATO GIGANTE per=6 vig=5 dmg=1 win=[[lm_ratos_vitoria]] flee=[[morte_ratos]] fleecost=2

@node lm_ratos_vitoria
@act 1

O silêncio volta a pesar na Linha Morta — sem água pingando, sem vento, só a sua respiração curta batendo na parede de concreto e o cheiro de poeira levantada que gruda na garganta. Os ratos que espiavam pelas janelas quebradas recuaram para o fundo da carcaça, deixando apenas o arrastar distante de patas no metal oco.

Você gira a manivela mais duas vezes e ilumina o interior do vagão antes de seguir. Os assentos de fibra encardida estão rachados e cobertos de cinza seca; no chão, panfletos antigos de propaganda que ninguém mais entende viram pó ao toque da bota. Perto da porta travada, porém, há uma caixa metálica de primeiros socorros meio arrombada e a mochila apodrecida de algum buscador que não teve a mesma sorte. As alças já foram roídas até os fios de náilon, mas o fundo da caixa escapou dos dentes. Ali dentro você encontra uma pilha recarregável intacta, ainda cheia no teste rápido nos contatos da lanterna, e uma lata pequena de sardinha amassada nas bordas, mas ainda vedada.

{{cargas +1; comida +1}}

Você limpa a poeira das mãos num pedaço de pano seco, confere a arma e guarda os achados. O túnel adiante curva devagar para a esquerda, onde o chão fica mais plano e os trilhos começam a descer em direção às galerias controladas pelos Toupeiras. A luz da lanterna pisca quando você solta a manivela. Seus ombros já pesam do ar parado e sem correnteza.

? Seguir pelo túnel principal e procurar um nicho para descansar antes do bloqueio -> [[lm_tunel_noite]]
? Desviar ainda pela galeria lateral de onde veio o ganido no bueiro -> [[lm_bueiro_pirata]]

@node lm_trem_fantasma
@act 1

O carrinho de manutenção não passa de uma plataforma de ferro sobre quatro rodas de aço, com uma gangorra de bombeamento no meio e uma alavanca lateral que serve de freio. A ferrugem comeu quase toda a tinta amarela original, mas quando você abaixa a lanterna e examina os mancais, vê graxa escura e fresca nos eixos — sinal de que algum Toupeira ou alguém da vila andou testando essa máquina não faz muito tempo.

Você empurra a trava de chão com o calcanhar. Ela resiste, range como uma porta de forno velha e enfim solta com um estalo que ecoa pelos dois lados da Linha Morta. O carrinho desliza meio metro sozinho na leve inclinação do trilho. Na escuridão total à frente, o aço canta baixo, um som fino e contínuo que avisa qualquer bicho — ou qualquer guarda — em um quilômetro.

O túnel desce em linha reta por algumas centenas de metros antes da curva fechada sob o viaduto antigo. Se conseguir manter o equilíbrio nas oscilações e dosar o freio na hora certa, você atravessa quase toda a Linha Morta em menos de uma hora — economizando um dia inteiro de caminhada no escuro e a água de um acampamento. Se uma roda travar numa pedra ou o trilho estiver rompido lá na frente, não sobra espaço nem tempo para saltar.

Você prende bem as alças da mochila, sobe na plataforma fria e segura a barra de ferro com as duas mãos. Teste sua PERÍCIA para domar o Trem Fantasma na descida.

@test skill pass=[[lm_trem_sucesso]] fail=[[morte_trem_fantasma]]

@node lm_trem_sucesso
@act 1

A descida engole o túnel num rugido de ferro contra ferro. Você bombeia a gangorra só duas vezes; depois a gravidade assume o trabalho e o vento quente — o único vento que existe debaixo da terra — bate no seu rosto com cheiro de ferrugem, poeira seca e óleo antigo.

A lanterna presa no cinto balança e joga sombras malucas nas colunas de concreto e nos cabos mortos pendurados no teto. Ratos saltam dos trilhos como pedras assustadas, seus guinchos engolidos pelo barulho das rodas. Na curva fechada, o carrinho inclina sobre o eixo direito, ameaça sair da linha e você joga todo o peso do corpo para dentro, puxando a alavanca do freio com os dois braços até as faíscas iluminarem o túnel inteiro de laranja vivo. O metal grita, o cheiro de aço queimado arde no nariz e o carrinho estanca com um tranco seco a dez passos de uma barricada feita de dormentes empilhados e grades de ferro.

Você salta da plataforma com as pernas tremendo e o coração batendo na garganta, mas inteir{o|a}. Economizou horas de caminhada no escuro e chegou antes mesmo de o dia virar — sem gastar água nem comida no caminho.

Do outro lado da barricada, duas lanternas fortes ligadas a baterias acendem direto no seu rosto, cegando você por um segundo.

— Olha só quem chegou de expresso — diz uma voz rouca atrás da luz. — Desliga essa manivela e mostra as mãos, espertinh{o|a}.

? Levantar as mãos e avançar até a barreira dos Toupeiras -> [[lm_toupeiras]]
? Dar meia-volta no escuro antes que eles pulem a barricada -> [[lm_tunel_noite]] {effects: vigor -1}

@node lm_bueiro_pirata
@act 1
@illustration ill_07_pirata_bueiro half-top

Na galeria de drenagem que liga o bueiro da avenida aos trilhos da Linha Morta, uma grade de ferro arrancada pela metade tombou de atravessado sobre o fosso seco. Quando você gira a manivela da lanterna e aponta o foco para baixo, dois olhos diferentes devolvem o brilho no escuro: um castanho quente, outro quase branco, leitoso.

É um vira-lata caramelo, magro de aparecerem todas as costelas sob o pelo sujo de cinza, com a orelha esquerda cortada quase rente à cabeça. A pata traseira dele ficou presa entre duas barras tortas da grade pesada. Ele não late — na Linha Morta, bicho que late não dura uma semana. Só rosna baixo, um som curto de garganta seca, tentando puxar a perna sem força enquanto observa cada movimento seu.

Você se agacha na borda do fosso. O ar ali cheira a ferro velho e poeira de cimento, sem uma gota de água no fundo da calha onde antigamente corria chuva. A grade pesa uns quarenta quilos; levantá-la sozinh{o|a} vai exigir alavanca, tempo e paciência. Acalmar um cachorro machucado e desconfiado no escuro exige comida ou disposição para levar uma mordida.

Ao longe, guinchos agudos de ratos ecoam pelo túnel principal. Se você dividir uma ração ou forçar a grade à mão, vai atrasar a travessia e chegar cansad{o|a} ao trecho dos Toupeiras. Se deixá-lo ali, os ratos encontram o fosso antes do amanhecer.

? Jogar parte da sua comida para acalmá-lo e levantar a grade com cuidado -> [[lm_pirata_salvo]] {requires: comida>=1} {effects: comida -1}
? Forçar a grade sem comida, arriscando uma mordida -> [[lm_pirata_salvo]] {effects: damage 2}
? Apagar a lanterna e seguir viagem sem gastar tempo nem comida -> [[lm_tunel_noite]]

@node lm_pirata_salvo
@act 1

Quando a barra cede com um estalo seco de ferrugem, o cachorro salta para fora do fosso num pulo torto e cai sobre as patas dianteiras, levantando poeira fina no concreto. Se você jogou comida, ele engole o pedaço sem mastigar e ainda lambe o chão onde a migalha caiu. Se forçou a grade sem oferecer nada, os dentes dele ainda rasgam a sua manga e arranham o seu antebraço antes de ele perceber que a pata está livre; depois recua dois passos e abaixa a única orelha inteira.

Ele sacode o pó do pelo caramelo, fareja o ar parado da Linha Morta e solta um rosnado curto na direção da escuridão adiante, como se já estivesse medindo o cheiro do que vem pela frente. Não lambe sua palma nem abana o rabo como os cães das histórias antigas; apenas encosta o flanco quente na sua perna por um segundo e toma a dianteira nos trilhos, mancando de leve no começo e parando a cada dez passos para conferir se você vem atrás.

— Pirata — você murmura, olhando a orelha cortada e o olho de cada cor. — Nome honesto.

{{companion +pirata; codeword +PIRATA}}

O tempo gasto no bueiro pesou nas pernas e no relógio. O ar do túnel fica mais parado à medida que a noite cai lá em cima na Caldeira, e o cansaço começa a cobrar o preço nos ombros.

? Procurar um recuo seco no túnel para passar a noite com Pirata de vigia -> [[lm_tunel_noite]]
? Forçar o passo sem dormir para tentar alcançar a barreira dos Toupeiras -> [[lm_toupeiras]] {effects: vigor -2}

@node lm_tunel_noite
@act 1

A escuridão da Linha Morta não muda entre o dia e a noite, mas o seu corpo sabe quando o relógio vira. Os joelhos doem da brita irregular e a garganta raspa de tanto respirar pó de concreto fino. Você encontra uma antiga sala de sinalização abandonada ao lado dos trilhos, com a porta de ferro ainda nos gonzos, e escora a folha por dentro com um pedaço pesado de dormente.

Sem vento e sem água pingando em lugar nenhum, o silêncio ali dentro é tão denso que você ouve o sangue bater no próprio ouvido e o estalo seco do plástico da mochila quando você se ajeita no chão. Você gira a manivela da lanterna uma última vez só para medir o nível do cantil e repartir a ração seca. A água desce morna, com gosto de plástico velho, mas devolve a língua ao lugar e alivia a dor atrás dos olhos.

{{endday}}

Quando você acorda, não há sol para avisar que amanheceu — só um cheiro conhecido de óleo queimado, suor e tabaco ruim vindo do túnel adiante. O posto avançado dos Toupeiras não está longe.

Você recolhe a mochila, confere a arma no cinto e volta aos trilhos. Cem metros adiante, uma barricada de grades e chapas de aço fecha a galeria de parede a parede, iluminada por duas lâmpadas ligadas a baterias de caminhão. À esquerda, um duto estreito de esgoto seco contorna a barreira por baixo, exalando um cheiro azedo de lodo químico.

? Aproximar-se da barricada com as mãos visíveis -> [[lm_toupeiras]]
? Rastejar pelo duto de esgoto seco para contornar os guardas -> [[lm_mosca]] {effects: contam +1}

@node lm_toupeiras
@act 1

A barricada dos Toupeiras corta o túnel de parede a parede como uma dentadura de ferro torto, feita de grades de bueiro soldadas, dormentes empilhados e chapas de carroceria. Dois guardas de capacete de obra rachado e lenço sujo no pescoço seguram bastões de vergalhão e uma espingarda velha de cano serrado. O ar ali cheira a suor velho, graxa de bateria de caminhão e querosene barato.

— Vila Paraíso? — pergunta o mais alto, batendo a ponta do vergalhão na chapa de ferro para fazer o som correr pelo túnel. — O cheiro de vela entrega vocês de longe. Quer passar pro Viaduto, paga o pedágio: duas cargas por cabeça. Sem choro, sem fiado, sem história triste de racionamento.

Atrás deles, sentado sobre um caixote de plástico virado sob a luz amarela da lâmpada, um sujeito magro demais gira um molho enorme de chaves no dedo indicador. As chaves tinem sem parar, num ritmo nervoso que irrita até os guardas. Ele espia você por cima do ombro, avalia suas botas e dá um sorriso torto, sem metade dos molares.

— Ei, calma lá, chefe — interrompe o magro, levantando-se com um salto miúdo. — Se ess{e|a} aí veio da Paraíso, eu conheço a trilha deles e sei quem paga direito. Deixa comigo que eu acerto a taxa e ainda guio até a escada da Feira sem dar trabalho.

O guarda mais alto cospe no chão seco, ajeita o vergalhão na palma da mão e olha para você, esperando a resposta.

? Pagar o pedágio de 2 cargas e subir direto para o Viaduto -> [[feira_entrada]] {requires: cargas>=2} {effects: cargas -2; rep toupeiras +1}
? Aceitar conversar com o magro do molho de chaves -> [[lm_mosca]]
? Recusar o pedágio e tentar furar o bloqueio na força -> [[lm_toupeiras_luta]]

@node lm_toupeiras_luta
@act 1

O guarda mais alto não espera você terminar o gesto. Antes que a sua mão chegue ao cinto, ele grita um aviso curto para o companheiro, que recua dois passos para proteger a bateria das lâmpadas e destravar a espingarda velha. O sujeito do molho de chaves some atrás de uma pilha de caixotes com um assobio assustado, fazendo o ferro das chaves tinir no escuro.

O primeiro guarda salta por cima da chapa baixa da barricada com o vergalhão erguido acima do ombro. O túnel seco devolve cada passo dele em eco duplo, confundindo a distância por meio segundo. A luz dura das lâmpadas de caminhão cria sombras compridas demais no chão de brita solta e faz o suor na testa dele brilhar como óleo.

Ele desce o vergalhão mirando a sua clavícula. Você inclina o corpo para o lado, sente o vento do ferro passar rente à orelha e o cheiro de ferrugem e tabaco ruim invadir o ar entre vocês dois. O guarda da espingarda não tem ângulo limpo sem arriscar acertar o próprio parceiro — o que significa que a sua única chance é derrubar o da frente depressa, antes que o outro encontre espaço para mirar.

Se você tentar recuar de costas pelo corredor estreito, vira alvo fácil no meio da luz. Você firma as botas na brita e entra na briga.

@combat GUARDA TOUPEIRA per=7 vig=8 dmg=2 win=[[lm_mosca]] flee=[[morte_toupeiras]] fleecost=2

@node lm_mosca
@act 1
@illustration ill_08_mosca half-top

Antes que os guardas da barricada fechem o corredor — ou antes que o segundo turno apareça no túnel —, um sujeito magro demais, girando um molho enorme de chaves no dedo indicador, surge da sombra atrás das chapas de aço e puxa você pela manga para um desvio lateral. Ele anda depressa, ombros curvados, fazendo o ferro das chaves bater sem pausa: *tlim-tlim-tlim*.

— Calma, calma, respira — dispara ele sem perder o passo, espiando para trás. — Seja lá como você passou por aqueles dois cabeças-duras, ficar parad{o|a} ali perto da grade é pedir chumbo grosso. Mosca, prazer, seu guia de luxo pro buraco mais fundo da Caldeira. Não olha assim pras chaves: nenhuma abre cofre do Consórcio, mas uma hora alguma porta serve. Ô, tu tá com cara de quem subiu atrás de água, acertei? Todo mundo da Paraíso anda com essa cara seca ultimamente.

Ele para diante de uma porta trancada pintada com um rato segurando uma chave — o símbolo dos Toupeiras — e bate o molho três vezes no cano ao lado, pausa, três vezes de novo. — Nosso toque nas galerias, caso um dia precise chamar a gente. — Atrás da porta sobe a escada de serviço para o Viaduto, de onde já desce um rumor abafado de vozes e cheiro de fritura. Ao lado, um poço estreito de ventilação com degraus de ferro corroídos sobe no escuro até a mesma boca.

— Seguinte: essa escada limpa te bota na boca do Viaduto das Almas sem pegar fila nem saqueador. De graça? Ô, nem a chuva cai de graça, e quando cai ainda queima. Me dá uma carga ou uma ração, ou me deve um favor nas galerias lá pra frente. Se não quiser trato nenhum, boa sorte ralando o couro naquele poço podre ali do lado.

{{codeword +MOSCA}}

Você sabe que gente como Mosca vende informação para quem paga melhor — inclusive para quem veste azul. Mas também sabe que ele conhece cada bueiro debaixo dessa cidade.

? Pagar 1 carga a Mosca e subir pela escada de serviço até a Feira -> [[feira_entrada]] {requires: cargas>=1} {effects: cargas -1; rep toupeiras +1}
? Dar 1 comida a Mosca pela passagem até a Feira -> [[feira_entrada]] {requires: comida>=1} {effects: comida -1; rep toupeiras +1}
? Aceitar ficar devendo um favor a Mosca e subir pela escada -> [[feira_entrada]] {effects: rep toupeiras -1}
? Recusar o acordo e escalar sozinh{o|a} o poço de ventilação enferrujado até o Viaduto -> [[feira_entrada]] {effects: vigor -2}
