// ATO III · A REPRESA — Parte 1: A Comporta

@node comporta_chegada
@act 3
@illustration ill_20_comporta half-top
@day

O sol já baixou atrás das chaminés quando a Comporta surge no fim do asfalto rachado. Dois holofotes montados em torres de aço varrem a poeira em arcos lentos, iluminando rolos de arame farpado e uma muralha de concreto cinzento com o símbolo da gota azul pintado em tinta fresca, brilhante demais para um mundo gasto.

Na base do muro, duzentas pessoas esperam numa fila que não anda desde o meio da tarde. Cada uma segura um galão vazio contra o peito, alguns rachados e remendados com fita isolante. Um megafone preso num poste repete a mesma gravação a cada três minutos, metálica e sem pressa: *Cotas de água encerradas para não-residentes. Mantenha distância da linha amarela.* Entre um anúncio e outro, só se ouve o choro contido de uma criança no colo da mãe e o raspar de solas cansadas no cascalho.

Atrás da grade dupla, guardas de farda azul impecável fumam sem olhar para a fila. Um deles chuta uma tampinha de garrafa com a bota engraxada. A água que você veio buscar — os sete dias da Vila Paraíso, a febre de Nino — está do outro lado daquele concreto. O dia termina aqui, sob o zumbido frio dos holofotes.

Você estuda o perímetro no escuro: a guarita central de vidro blindado, o portão de carga à esquerda, a cancela de serviço à direita, onde turnos da Guarda Azul entram e saem, e o flanco leste, onde um muro de drenagem lateral desce até uma valeta seca com arame frouxo. Invadir pelo portão da frente sem cobertura é suicídio. Mas toda muralha tem uma fresta, um preço ou uma porta que se abre por dentro.

? Vestir o uniforme da Guarda Azul e entrar na fila de troca de turno -> [[cp_entrada_uniforme]] {requires: item:uniforme_azul}
? Apresentar o passe plastificado no guichê da Guarda Azul -> [[cp_entrada_passe]] {requires: item:passe_da_comporta}
? Acionar o sinal combinado para o caminhão blindado dos Cães de Lata -> [[cp_entrada_motor]] {requires: codeword:MOTOR}
? Largar a mochila na linha amarela e se entregar como prisioneir{o|a} de trabalho -> [[cp_entrada_prisioneiro]]
? Contornar o muro até o flanco leste de drenagem e tentar escalar no escuro -> [[cp_muro_drenagem]]

@node cp_entrada_uniforme
@act 3

Você veste o uniforme azul atrás de uma carcaça de ônibus tombada a cinquenta metros da fila. O tecido grosso cheira a óleo velho e suor guardado; as mangas ficam dois dedos curtas no pulso, mas o rasgo remendado às pressas no ombro esquerdo quase some sob a luz amarela da cancela de serviço. Você puxa a aba do quepe para baixo, esconde a mochila sob a jaqueta e entra na fila curta dos guardas que voltam da ronda externa.

O megafone continua repetindo a gravação sobre a fila de galões, enquanto o choro abafado vem do outro lado do alambrado. De perto, o cheiro de óleo de fuzil e graxa de coturno mistura-se ao bafo quente que ainda sobe do concreto da muralha.

Na catraca, um sargento magro confere as pranchetas com um lápis mordido na ponta. Ele marca cada nome sem erguer o rosto, até que suas botas param diante da mesa de metal. O sargento trava o grafite no meio da folha e levanta os olhos direto para o tecido gasto e empoeirado no seu ombro.

— Turno do anel sul? — pergunta, sem levantar a voz. — Não conheço essa cara. E a insígnia do setor mudou na semana passada, quando trocaram o comando da guarita.

Dois soldados atrás dele interrompem a conversa sobre rações. A mão de um deles pousa devagar no coldre de couro azul. O sargento espera, o lápis suspenso sobre a prancheta, ouvindo o silêncio entre dois anúncios do megafone. A mesa de metal leve é tudo o que separa você da passagem aberta para o pátio interno.

? Citar o antigo protocolo de Ezequiel e o código do setor de válvulas -> [[cl_chegada]] {requires: codeword:EZEQUIEL} {effects: codeword +UNIFORME; agua +1}
? Deslizar três cargas sob a prancheta para encerrar a conferência -> [[cl_chegada]] {requires: cargas>=3} {effects: cargas -3; codeword +UNIFORME; rep consorcio -1}
? Inventar uma transferência de emergência e confiar na sorte durante a revista -> [[cp_uniforme_teste]]
? Virar a mesa de metal sobre o sargento e disparar pelo corredor antes que os guardas saquem -> [[cp_recuo_vala]] {effects: vigor -2; rep consorcio -1}

@node cp_uniforme_teste
@act 3

Você mantém os ombros retos e diz que veio rendid{o|a} da guarita do viaduto sul, transferid{o|a} às pressas depois de um alarme falso nos trilhos, sem receber a insígnia nova porque o malote da diretoria atrasou. Sua voz sai firme e seca, embora a garganta esteja áspera como papel de lixa e o suor já escorra entre as omoplatas sob o tecido pesado da farda.

O sargento não se mexe por três segundos compridos. Ele estreita os olhos, larga o lápis sobre a prancheta e ergue uma lanterna de mão até a altura do seu queixo. O facho branco e duro revela a poeira vermelha da Caldeira presa na linha do cabelo, nas dobras do colarinho e sob as unhas. A farda dos guardas dali não tem poeira nenhuma; eles lavam até a sola das botas antes de cruzar a catraca.

— Tira o quepe — ordena ele, sem alterar o tom. — Devagar. Com a mão esquerda.

O megafone lá fora recomeça a gravação metálica sobre cotas encerradas, cobrindo quase por inteiro o clique seco de um cão de revólver sendo armado atrás da guarita. Um dos soldados dá meio passo para o lado para cortar sua linha de recuo até a grade. Você solta o ar devagar pelo nariz, mantém o rosto imóvel sob a luz fria e leva os dedos à aba do quepe, apostando tudo na frieza da mentira.

Teste a sua **ESTRELA** para ver se o sargento engole a história.

@test luck pass=[[cl_chegada]] fail=[[cp_descoberto_guarda]]

@node cp_entrada_passe
@act 3

Você contorna a fila imóvel de galões vazios e caminha direto até o guichê de vidro blindado, onde a tinta azul da gota brilha sob uma lâmpada fluorescente. Uma mulher magra com um bebê dormindo no ombro olha para o papel plastificado na sua mão e fecha os olhos por um segundo, como se o brilho do plástico doesse mais do que o holofote. Lá atrás, o megafone repete o aviso de cotas encerradas e alguém tosse seco no escuro.

O escrivão atrás do vidro grosso nem olha para o seu rosto. Puxa o passe pela gaveta metálica de correr e o desliza sob uma lâmpada roxa pequena. A gota azul no centro do cartão acende num brilho limpo, sem borrões. Ele carimba uma ficha de trânsito sem pressa, registra o horário numa planilha pautada e devolve o documento pelo mesmo vão.

{{codeword +PASSE; rep consorcio +1}}

— Visitante autorizado — diz ele pelo interfone chiado, a voz arranhada pela estática. — A circulação no perímetro residencial é restrita a moradores cadastrados. Você segue direto com a escolta até a Torre Administrativa, onde a Superintendente recebe externos, ou paga a taxa de trânsito interno para andar sem guia.

A catraca de aço destrava com um estalo pesado e ecoa pelo corredor de concreto. Do outro lado, dois guardas aguardam de fuzil pendurado no ombro e olhar entediado, enquanto um caminhão-tanque manobra devagar no pátio interno levantando cheiro de diesel limpo.

? Aceitar a escolta direta até o gabinete da Superintendente -> [[rp_antesala_helena]]
? Pagar duas cargas de taxa para circular livremente pela Cidade Limpa -> [[cl_chegada]] {requires: cargas>=2} {effects: cargas -2}
? Fingir que acompanha a escolta e sumir entre os caminhões de entrega no primeiro cruzamento -> [[cl_chegada]] {effects: vigor -1}

@node cp_entrada_motor
@act 3

Você se agacha atrás do muro baixo de contenção, espera o holofote da torre norte completar a curva sobre a fila e risca o sinalizador verde que os Cães de Lata deixaram na sua mão. A fumaça sobe ácida, cheirando a enxofre e fósforo queimado. Três segundos depois, o asfalto treme sob os seus joelhos.

O Javali surge da escuridão sem faróis, com o aríete de trilho de trem soldado no para-choque, grades nos vidros e o motor berrando como uma serra elétrica. O megafone da Comporta corta no meio de uma frase. Os holofotes giram tarde demais, varrendo o vazio enquanto a fila de galões se espalha gritando para os lados da avenida.

O caminhão blindado arrebenta a cancela de carga num estalo de ferro retorcido e avança cinquenta metros para dentro do pátio, espalhando fumaça preta de diesel e fagulhas de aço raspado. A Guarda Azul inteira corre para cercar a caçamba enquanto a metralhadora improvisada no teto dispara uma rajada para o alto, só para segurar as cabeças abaixadas e comprar os segundos que Boca-de-Ferro prometeu.

{{rep consorcio -2; rep caes +1}}

Você aproveita a brecha e salta pela fenda aberta no alambrado retorcido. O cheiro de pólvora toma o pátio. Uma rajada de resposta dos guardas da torre varre o concreto a dois palmos das suas botas, levantando lascas quentes. Você precisa atravessar o pátio de carga correndo baixo antes que o segundo pelotão feche o corredor lateral.

Teste a sua **PERÍCIA** para cruzar a zona de fogo sem ser cercad{o|a}.

@test skill pass=[[cl_chegada]] fail=[[cp_descoberto_guarda]]

@node cp_entrada_prisioneiro
@act 3

Você deposita a mochila exatamente sobre a linha amarela pintada no asfalto e levanta as duas mãos acima da cabeça. Na fila de galões vazios, ninguém comenta e ninguém tenta impedir você. Quem já viu alguém fazer isso sabe que o Consórcio nunca recusa braços de graça para carregar sacos de cloro, desentupir filtros e varrer concreto sob o sol. O megafone continua repetindo a gravação, indiferente.

Dois guardas avançam com o passo ensaiado de quem faz isso toda semana. Um revira sua mochila sem cuidado, joga no chão o que não interessa e devolve o resto com um pontapé; o outro torce seus braços para trás e prende seus pulsos com uma abraçadeira plástica que morde a pele. Um golpe seco de coronha nas costelas garante que você entre dobrad{o|a} pelo portão lateral, sem fôlego para responder.

{{vigor -2}}

Eles empurram você para o pátio de triagem, cercado de tela metálica dupla e cheirando forte a água sanitária, cal e suor azedo. Três dezenas de prisioneiros empilham sacos brancos em silêncio sob o olho fixo de um holofote giratório; ninguém conversa, porque a sede tira até a vontade de reclamar. Um guarda na guarita anota números de registro numa prancheta amassada. Do outro lado da tela, além das árvores podadas e das ruas iluminadas, ouve-se o zumbido grave e constante das bombas da barragem.

? Esperar a troca de turno e tentar fugir pela vala de drenagem -> [[cp_fuga_triagem]]
? Oferecer informações dos túneis ao guarda da guarita em troca de ser levad{o|a} solt{o|a} à Superintendente -> [[rp_antesala_helena]] {effects: rep consorcio +1}
? Alistar-se para carregar peças na oficina de bombas — eles cortam a abraçadeira para você trabalhar e vigiam menos -> [[cl_oficina_damiao]] {effects: vigor -1}

@node cp_muro_drenagem
@act 3

Você se afasta da fila de galões vazios e caminha rente às carcaças enferrujadas até alcançar o flanco leste da muralha. Aqui a gravação do megafone chega abafada pelo vento quente, misturada ao chiado distante das bombas internas. O concreto cinzento desce até uma valeta rasa de drenagem onde a água da chuva ferrugem deixou estrias alaranjadas nas paredes e roeu metade dos suportes de aço.

Acima da valeta, o muro tem quase quatro metros de altura, coroado por uma espiral de arame farpado. O holofote da torre mais próxima só lambe aquele trecho na ponta externa do arco — cinco segundos de escuro completo, dois segundos de luz branca varrendo o topo. Preso à quina do concreto, um cano grosso de escoamento pluvial sobe até a borda e parece aguentar o peso de um corpo ágil, embora as abraçadeiras estejam comidas de ferrugem.

Mais embaixo, quase escondido por um monte de entulho e latas amassadas, há um vão estreito de arame caído junto a uma grade de drenagem antiga. Passar por ali na marra rasga roupa e carne nos dentes enferrujados, mas evita o holofote e leva direto para uma viela escura atrás das casas do perímetro interno.

Você confere o ritmo da luz lá em cima, limpa o suor das palmas na calça e mede o preço de cada passagem.

? Procurar o bueiro antigo no flanco leste que Ruth indicou e rastejar por baixo da grade -> [[cl_chegada]] {requires: codeword:RUTH} {effects: vigor -1}
? Escalar o cano de escoamento entre dois giros do holofote, apostando na agilidade -> [[cp_muro_teste]]
? Rasgar caminho pelo arame farpado frouxo da valeta e saltar direto para a viela interna -> [[cl_chegada]] {effects: vigor -3}

@node cp_muro_teste
@act 3

Você espera a borda branca do holofote deslizar pelo muro e agarra o cano de escoamento com as duas mãos. O metal ainda guarda o calor seco do dia e solta placas finas de ferrugem que ardem nas palmas e grudam no suor dos dedos. Lá embaixo, o megafone recomeça a gravação metálica sobre as cotas encerradas, cobrindo o raspar das suas botas contra o concreto. Você firma a ponta dos pés nas abraçadeiras presas à parede e sobe em silêncio, contando os segundos pelo pulso batendo forte no pescoço: um, dois, três.

A meio metro do topo, a última abraçadeira range fundo e cede dois dedos para fora do muro. Poeira e cascalho caem na valeta lá embaixo com um chiado seco que parece alto demais na noite quieta. No mesmo instante, o zumbido elétrico da torre muda de direção — o holofote está voltando mais rápido do que parecia lá do chão, e vozes de ronda passam perto da cerca interna.

Falta apenas passar a perna por cima do trecho sem arame e descer para a sombra do outro lado antes que o facho branco recorte a sua silhueta contra o paredão. Você firma o calcanhar na junta de concreto, trava o fôlego e puxa o resto do corpo para cima.

Teste a sua **PERÍCIA** para vencer o topo do muro antes que o holofote e a ronda alcancem o setor.

@test skill pass=[[cl_chegada]] fail=[[cp_descoberto_guarda]]

@node cp_descoberto_guarda
@act 3

— Invasor{|a} no perímetro! Fecha o portão interno agora! — berra um sargento da Guarda Azul, cravando o facho de uma lanterna direto no seu rosto.

Uma sirene aguda dispara acima da guarita, fazendo os dentes doerem e afogando qualquer outro som no pátio. Antes que você consiga recuar para o escuro atrás dos caminhões estacionados, um guarda azul larga o fuzil na bandoleira, segura firme o cabo emborrachado e fecha a passagem estreita entre dois contêineres de metal, o cassetete de aço já erguido na altura do seu rosto.

O cheiro de óleo de fuzil, ferrugem e suor enche o beco apertado. Não há espaço para rodeios nem para sacar nada com calma entre as chapas amassadas dos contêineres. O guarda avança com o ombro baixo, o queixo protegido e os joelhos flexionados, treinado para quebrar costelas e derrubar invasores sem sujar a farda azul nem desperdiçar munição. A luz do holofote bate na viseira do capacete dele e reflete nos seus olhos, cegando por um instante o espaço entre vocês dois. Lá atrás, botas de reforço já batem no asfalto em corrida sincronizada, aproximando-se da curva. Se você derrubar esse homem depressa, ainda consegue atravessar a viela dos fundos, pular a mureta baixa e sumir pelas ruas da Cidade Limpa antes que fechem o setor inteiro.

@combat GUARDA AZUL per=8 vig=9 dmg=2 win=[[cl_chegada]] flee=[[cp_recuo_vala]] fleecost=2

@node cp_recuo_vala
@act 3

Você chuta um tambor metálico contra as pernas da patrulha, aguenta o impacto seco de um golpe de raspão no ombro e rompe pelo corredor estreito atrás dos caminhões estacionados. A sirene da Comporta corta o ar parado enquanto vozes gritam ordens de cerco pelo rádio. Botas pesadas dobram a esquina a menos de trinta passos atrás de você.

O beco de serviço termina numa cerca interna de tela dupla, mal iluminada pelo reflexo indireto dos holofotes. Não há tempo para voltar nem para encarar meia dúzia de fuzis apontados na sua direção. Na sombra junto à base do muro, duas saídas ruins se abrem no escuro.

Aos seus pés, uma vala rasa de escoamento passa por baixo do alambrado, coberta por uma grade solta e carregada de espuma esbranquiçada de cloro e resíduo de lavagem dos filtros. Rastejar por ali queima a pele e embrulha o estômago, mas leva direto aos fundos silenciosos da Cidade Limpa. À esquerda, uma passarela estreita de manutenção acompanha o paredão cinzento de concreto até uma porta de aço entreaberta de onde sobe o zumbido constante das bombas — uma corrida aberta, raspando o corpo entre canos quentes e arame, longe o bastante para cansar até os ossos antes de alcançar abrigo.

O feixe branco de uma lanterna varre a boca do beco atrás de você.

? Mergulhar na vala de cloro sob o alambrado para sair nas ruas da Cidade Limpa -> [[cl_chegada]] {effects: contam +1; vigor -1}
? Correr rente ao paredão de concreto até alcançar a porta dos fundos da oficina de bombas -> [[cl_oficina_damiao]] {effects: vigor -2}

@node cp_fuga_triagem
@act 3

Quando a sirene curta da troca de turno toca no fim da madrugada, os dois guardas da cerca interna caminham juntos até o portão de ferro para assinar o livro de ponto e trocar cigarros com a turma que chega. Você se agacha atrás de uma pilha de sacos de cloro e esfrega a abraçadeira plástica na quina enferrujada de um tambor metálico. O plástico resiste, esquenta e finalmente cede num estalo seco. Seus pulsos ardem em carne viva, mas os dedos voltam a obedecer.

A vala de drenagem passa por baixo do alambrado interno, a vinte passos de distância, coberta apenas por uma grade solta de ferro. Entre você e a vala, o chão é de cascalho claro e o holofote da torre varre o pátio num ritmo regular que você contou três vezes: quatro segundos de sombra, dois segundos de luz branca direta. O atirador na plataforma de cima não usa megafone; o fuzil dele aponta para baixo o tempo todo, imóvel como o cano de uma bica.

Um erro de meio segundo basta para deixar você expost{o|a} no meio das pedras claras, sem abrigo nenhum. O cheiro forte de água sanitária arde no nariz enquanto você firma as solas no cascalho, espera a borda brilhante do facho passar pelas suas botas e corre agachad{o|a} em direção à grade de ferro da vala.

Teste a sua **ESTRELA** para atravessar antes que o holofote volte.

@test luck pass=[[cl_chegada]] fail=[[morte_cp_holofote]]

@node morte_cp_holofote
@act 3
@death

Seu pé escorrega numa poça de cloro derramado a três metros da vala. O joelho bate no concreto com um estalo alto demais para o silêncio do pátio.

O holofote trava em cima de você. A luz é tão branca que apaga o muro, a grade e o céu. Por um segundo, você só vê a própria sombra esticada no cascalho, comprida e quieta.

O tiro vem da torre, único e limpo, sem aviso no megafone. O ar sai do seu peito de uma vez. Enquanto o chão gira devagar, a gravação lá fora recomeça, informando que as cotas de água estão encerradas.

Sua aventura termina aqui.
