// ATO III · A REPRESA — Parte 4: Casa de Máquinas e Fuga pela Crista

@node cm_duto_manutencao
@act 3

O duto de manutenção corre por dentro da parede espessa de concreto da barragem, estreito a ponto de raspar seus ombros e a alça da mochila a cada curva. O ar ali dentro é quente, seco e parado, cheirando a borracha velha de isolamento. O zumbido elétrico das linhas de alta tensão reverbera na chapa sob os seus joelhos. Quando você solta a respiração forte, o som volta duplicado pelo eco gigantesco das galerias vazias logo abaixo.

A cada dez metros há uma escotilha redonda de inspeção fechada com vidro grosso. Por uma delas você enxerga o corredor inferior das turbinas: dois guardas azuis fazem a ronda lá embaixo em passo lento, varrendo com lanternas as máquinas cobertas de poeira fina. Um deles tosse e o som sobe pelo concreto como se estivesse ao seu lado. Passar por cima poupou sangue e munição.

No fim do duto, uma grade solta dá direto sobre a passarela metálica superior da Casa de Máquinas, bem abaixo dos exaustores quentes que jogam um bafo abafado contra o rosto. Ao lado da grade, um armário de manutenção esquecido com a porta entreaberta guarda um rolo de gaze limpa e um frasco de antisséptico lacrado.

{{remedios +1}}

Parafusada ao corrimão próximo há também uma caixa metálica de emergência com o trinco emperrado — pelo peso, guarda pilhas de reserva, mas forçá-la exige braço e arranca lascas na pele. Você empurra a grade devagar com a ponta da bota, segurando o ferro frio com as duas mãos para não deixá-lo bater no concreto, e olha para o salão iluminado da Casa de Máquinas logo abaixo.

? Descer imediatamente para o piso da Casa de Máquinas, poupando o corpo antes da próxima ronda -> [[cm_casa_de_maquinas]]
? Suportar o bafo sufocante dos exaustores na passarela para decorar as saídas e o passo das rondas -> [[cm_casa_de_maquinas]] {effects: vigor -2; estrela +1}
? Forçar o trinco emperrado da caixa de emergência para catar pilhas de reserva -> [[cm_casa_de_maquinas]] {effects: vigor -1; cargas +2}

@node cm_corredor_turbinas
@act 3

Você desce três lances de escada metálica até o ventre fundo da barragem. O eco gigantesco multiplica cada passo seu como se houvesse cinco pessoas correndo juntas dentro do concreto. O zumbido elétrico vibra no corrimão de ferro, sobe pelos pulsos e faz o maxilar doer devagar. O ar aqui embaixo é mais frio do que lá fora, mas carrega um cheiro pesado de óleo parado e cobre aquecido.

O salão das turbinas parece uma catedral industrial abandonada depois de um incêndio que nunca aconteceu. Quatro geradores do tamanho de casas ocupam o centro da galeria, pintados de cinza-azulado; três deles estão completamente mortos, cobertos por uma película espessa de poeira e teias secas. Apenas o último ronca num ritmo fraco e irregular, mantendo vivas as luzes da Cidade Limpa, os aspersores e o ar-condicionado da Torre.

Na passarela de ferro à frente, um vigia da guarda interna armado com cassetete de aço, revólver no coldre e rádio de cintura caminha devagar entre as válvulas vermelhas, parando sob uma lâmpada amarela para acender um cigarro com isqueiro de gasolina. A fumaça cinzenta sobe reta no ar parado do salão e se mistura ao cheiro de óleo velho. A porta dupla pesada da Casa de Máquinas fica logo atrás dele, entreaberta, deixando escapar o brilho claro de uma luminária de controle e o zumbido mais forte dos painéis.

? Esgueirar-se por baixo dos canos de óleo quente para contornar o vigia em silêncio -> [[cm_casa_de_maquinas]] {effects: vigor -1}
? Surpreender o vigia pelas costas antes que use o rádio e tirar munição do coldre dele -> [[cm_casa_de_maquinas]] {effects: vigor -2; municao +2}

@node cm_casa_de_maquinas
@act 3
@illustration ill_24_casa_de_maquinas half-top

A Casa de Máquinas é uma caverna de concreto armado de teto altíssimo, onde o eco gigantesco engole qualquer sussurro e devolve apenas o zumbido elétrico contínuo dos painéis de controle. As paredes têm marcas antigas de umidade que secaram anos atrás, deixando faixas brancas de sal. No centro da parede principal, protegida por um vidro grosso e riscado, ergue-se a régua hidrométrica da Represa do Anjo.

Você olha para o tubo de vidro e não entende de imediato. Aproxima-se dois passos, limpa a poeira do visor com a manga da camisa, e então entende — e o estômago afunda.

A coluna d'água dentro da régua quase não existe. A marcação vermelha pisca num visor digital rachado no pé da escala: **4%**.

Pela escotilha estreita de observação ao lado da régua, você olha para o reservatório que deveria sustentar a cidade inteira. Não há lago. Há um abismo cinzento de lama seca rachada em placas enormes e, no fundo remoto, uma lâmina miserável de água escura que não dura dois meses sob o sol da Caldeira. Tudo o que o Consórcio vendeu, prometeu e usou como ameaça por vinte anos acabou.

Sobre a mesa de controle central, sob uma luminária de braço articulado, pilhas de pastas datilografadas foram deixadas abertas na pressa da evacuação, bem abaixo de um quadro de ordens de serviço. O carimbo azul no alto salta aos olhos mesmo à distância: *OPERAÇÃO ARCA — EVACUAÇÃO D-3 (14 CAMINHÕES-PIPA)*. Logo abaixo, sublinhada em vermelho: *DEMOLIÇÃO DO POÇO G-09 ("A GARGANTA") / DISTRITO QUEIMADO — EQUIPE CAP. SARAIVA — 24H. ENG. RUTH OKADA.* Na parede oposta, um painel vermelho lacrado com fio de chumbo leva o aviso em letras pretas: *CARGAS DE CONTINGÊNCIA — COMPORTAS DE FUNDO*.

? Ler o memorando completo sobre a mesa de controle para conhecer toda a extensão do plano -> [[cm_documentos_arca]]
? Examinar o painel vermelho das cargas de demolição no paredão -> [[cm_sabotagem_barragem]]
? Ignorar o resto da sala e subir imediatamente pela escada da crista antes que o alarme dispare -> [[cm_crista_cinzel]]

@node cm_documentos_arca
@act 3
@style typewriter

RELATÓRIO TÉCNICO RESERVADO — DIRETORIA DO CONSÓRCIO
REF.: REPRESA DO ANJO / OPERAÇÃO ARCA / POÇO G-09 ("A GARGANTA")

1. RESERVATÓRIO: Nível atual em 4,1% da capacidade útil. Esgotamento irreversível previsto em 70 dias sob taxa atual de evaporação. Manter sigilo absoluto junto aos residentes da Cidade Limpa e à guarda externa até a partida do comboio.

2. OPERAÇÃO ARCA: Evacuação integral confirmada para D-3. Seleção de 2.000 ativos humanos, 14 caminhões-pipa blindados e toda a reserva líquida remanescente. Destino final: Base Litoral. Nenhum residente não listado será admitido no perímetro de embarque.

3. CONTENÇÃO DE CONCORRÊNCIA: A contaminação química controlada dos poços rasos do Distrito Queimado cumpriu o cronograma previsto. A doença local impediu a organização de reservas autônomas e reduziu o comércio paralelo de água na Feira do Viaduto.

4. ORDEM DE DEMOLIÇÃO: O poço profundo G-09 ("A Garganta"), perfurado sob o Distrito Queimado pouco antes da Virada, atinge aquífero ativo de grande volume. Sua abertura anularia o controle do Consórcio. Equipe de demolição do Capitão Bruno Saraiva autorizada a dinamitar o acesso nas próximas 24 horas. Única engenheira sobrevivente capaz de operar a válvula-mestra: RUTH OKADA (foragida no Distrito Queimado).

FIM DO MEMORANDO.

{{codeword +ARCA}}

Você larga a folha ao lado do telefone interno preto sobre a mesa de metal. Suas mãos não tremem, mas o ar dentro da sala parece ter ficado fino demais. A missão mudou inteira em quinze linhas de máquina de escrever. Não se trata mais de comprar sete dias de água para a Vila Paraíso. Se a Garganta for dinamitada amanhã, ninguém na Caldeira sobrevive ao verão.

? Dobrar o relatório no bolso e subir à crista da barragem para fugir rumo ao Distrito Queimado -> [[cm_crista_cinzel]]
? Ir ao painel de demolição no paredão e explodir a barragem agora para impedir a Arca -> [[cm_sabotagem_barragem]]
? Usar o telefone interno da mesa para ligar à Diretoria e trocar seu silêncio por uma vaga na Operação Arca -> [[final_arca]]

@node cm_sabotagem_barragem
@act 3

Você rompe o lacre de chumbo com a ponta da faca e abre a caixa pesada de ferro chumbada na parede. O eco do trinco ressoa pelo salão vazio das turbinas. Lá dentro há seis chaves de acionamento vermelhas ligadas por cabos grossos às comportas de fundo e aos pilares centrais do paredão. O próprio Consórcio instalou as cargas anos atrás, para não deixar nada utilizável de pé se um dia perdesse o controle da represa para os bairros de fora.

Você olha para o esquema impresso na tampa interna da caixa. Se você fechar o circuito e disparar o temporizador agora, a base da parede cede em cadeia. Os quatro por cento restantes de água e milhões de toneladas de lama acumulada vão descer de uma vez sobre a Cidade Limpa, varrendo os gramados, a Torre Administrativa e os quatorze caminhões-pipa alinhados para a Operação Arca. O Consórcio acaba em três minutos.

Mas toda aquela água também se perde na poeira seca do vale em poucos minutos, evaporando sem matar a sede de ninguém na Vila Paraíso nem na Feira. Ninguém vai bebê-la. E a explosão pode levar você junto dentro do concreto antes de conseguir alcançar a escada externa.

O zumbido elétrico do painel esquenta a palma da sua mão enquanto o silêncio da sala espera a sua escolha.

? Armar o temporizador das cargas e disparar a demolição da barragem -> [[cm_sabotagem_teste]]
? Fechar a caixa de ferro e subir à crista para salvar a Garganta -> [[cm_crista_cinzel]]

@node cm_sabotagem_teste
@act 3

Os fios do detonador foram desconectados em dois pontos por segurança, para evitar que uma queda de energia ou um técnico descuidado disparasse a demolição antes da hora. Você apoia a lanterna sob o queixo para iluminar o esquema rasgado na tampa de ferro. Há três pares de cabos: vermelho para o relógio de contagem, amarelo para as comportas de fundo e azul para o disparo imediato sem atraso.

Você puxa a faca, decapa o plástico duro com os dentes e sente o gosto seco de borracha na língua. Suor escorre pela têmpora enquanto você aproxima os filamentos finos de cobre do borne central. Uma luz amarela começa a piscar no painel, indicando que as cargas no concreto estão recebendo corrente.

O zumbido elétrico da caixa sobe de tom até virar um guincho agudo que faz o vidro da régua hidrométrica vibrar atrás de você. O cheiro de ozônio e metal aquecido enche o espaço ao redor do painel. Se fechar o circuito errado, o temporizador de dois minutos não entra e a barragem inteira estoura antes que você consiga dar um único passo para trás. Você firma os dedos suados, prende a respiração no peito e encosta os fios de cobre desencapados no borne central.

Teste a sua **PERÍCIA** para armar o temporizador sem detonar a carga antes da hora.

@test skill pass=[[final_diluvio]] fail=[[morte_cm_explosao]]

@node morte_cm_explosao
@act 3
@death

O fio azul encosta no borne errado e solta uma faísca branca do tamanho de um punho.

Não há tempo para correr, nem sequer para soltar o cabo. O zumbido elétrico vira um estrondo seco que estoura os vidros da régua hidrométrica antes que o som chegue aos seus ouvidos. A parede de concreto se parte de dentro para fora e a sala inteira desaparece num clarão quente de poeira e aço.

Lá em cima, na Cidade Limpa, os aspersores param de girar no mesmo segundo.

Sua aventura termina aqui.

@node cm_crista_cinzel
@act 3
@illustration ill_23_cinzel half-top

Você empurra a escotilha pesada do topo e sai para o ar aberto da crista da barragem. O vento quente da noite bate no rosto como bafo de forno, secando o suor na testa num segundo. À sua direita abre-se o vazio de oitenta metros até a lama seca do reservatório; à esquerda, muito abaixo, as luzes limpas da cidade murada brilham sob o céu cor de ferrugem.

Sirenes começam a uivar na Torre Administrativa. O zumbido elétrico da barragem se mistura ao som de botas correndo na passarela estreita atrás de você.

A vinte metros à frente, bloqueando a única escada externa que desce para fora do perímetro, está um homem sozinho. Farda azul sem um único vinco, ombros largos, um olho cego leitoso refletindo o holofote da guarita. **Capitão Bruno "Cinzel" Saraiva**, chefe da Guarda Azul. Ele gira um bastão de aço reforçado na mão direita e segura um revólver pesado na esquerda, o cano apontado para o chão.

— Invasor{|a} da Linha Morta — diz ele, a voz seca como quem lê uma ordem de serviço. — Larga a mochila no chão. De joelhos. Mãos atrás da cabeça. Sem barulho.

Atrás dele, a dez passos, o portão de grade da escada externa de descida espera aberto para a escuridão seca da Caldeira e para a estrada que leva ao Distrito Queimado.

? Encarar o Capitão Cinzel corpo a corpo na crista da barragem -> [[cm_combate_cinzel]]
? Seguir Damião pela passarela estreita de manutenção sob a crista para contornar Cinzel -> [[casa_maquinas_fuga]] {requires: companion:damiao}
? Disparar contra o holofote atrás dele e correr pela beirada no escuro -> [[cm_perseguicao_crista]] {requires: municao>=1} {effects: municao -1}
? Jogar-se numa corrida desesperada pela passarela estreita sob fogo -> [[cm_perseguicao_crista]] {effects: vigor -2}

@node cm_combate_cinzel
@act 3

Você não se ajoelha e não larga o que carrega. Firma os pés no concreto rachado da crista, aperta a arma na mão e avança contra o vento quente que corta o paredão.

Cinzel não muda a expressão. Guarda o revólver pesado no coldre com um movimento curto e ensaiado — não gosta de gastar bala nem de fazer mais barulho do que o necessário quando pode quebrar ossos de perto — e acerta a posição das botas engraxadas. O olho bom dele não pisca sob o reflexo do holofote. Ele segura o bastão de aço reforçado com as duas mãos e gira o pulso, cortando o ar noturno com um assobio baixo e pesado.

— Você escolheu o jeito mais demorado — diz ele, seco, sem pressa alguma na voz. — Melhor assim. Fazia tempo que ninguém me dava trabalho nesta crista.

Entre vocês dois, a passarela de concreto tem menos de três metros de largura. À direita, a mureta baixa dá direto para o abismo seco e escuro do reservatório; à esquerda, a grade de ferro retorcida treme sob as rajadas quentes do vento. Cada passo em falso aproxima você da borda rachada. Lá atrás, as sirenes da Torre continuam uivando e botas descem pela rampa, mas Cinzel faz questão de encerrar o serviço sozinho, sem dividir o crédito com ninguém da guarda.

@combat CAPITAO CINZEL per=11 vig=18 dmg=2 win=[[cm_cinzel_derrotado]] flee=[[cm_perseguicao_crista]] fleecost=2

@node cm_cinzel_derrotado
@act 3

Seu último golpe vence a guarda pesada do bastão de aço e acerta em cheio o ombro e o joelho de Cinzel. O som seco do impacto corta o vento quente da crista. O Capitão dobra a perna de uma vez e cai de joelhos sobre o concreto rachado; o bastão escapa dos dedos dele e desliza até bater contra a mureta baixa do reservatório. Uma mancha escura espalha-se devagar pela farda azul impecável — a primeira da noite inteira.

Ele não grita nem pede trégua. O olho bom trava no seu, duro e sem pressa, enquanto a mão esquerda arrasta-se pelo quadril à procura do coldre. Você derrubou o chefe da Guarda Azul, mas não o matou — e o tempo acabou.

Dois holofotes das torres vizinhas fecham juntos sobre a passarela, cegando a noite num clarão branco e seco. Meia dúzia de guardas azuis irrompe pela escotilha atrás de você em corrida fechada, fuzis erguidos, berrando o nome do Capitão. O portão da escada externa espera aberto a dez passos, pronto para engolir você na escuridão da Caldeira antes que o cerco se feche.

{{codeword +CINZEL_FERIDO}}

No concreto quente ao lado do joelho ferido de Cinzel, a presilha da cartucheira arrebentou no choque, deixando cartuchos pesados reluzindo sob a luz dos holofotes — a um braço de distância se você tiver coragem de parar um segundo sob a mira dos reforços.

? Arriscar um segundo sob os holofotes para arrancar munição da cartucheira caída antes de correr -> [[casa_maquinas_fuga]] {effects: municao +2; vigor -2}
? Não dar chance aos reforços e descer imediatamente pela escada externa, poupando o fôlego -> [[casa_maquinas_fuga]]

@node cm_perseguicao_crista
@act 3

Você abaixa os ombros e corre colad{o|a} à mureta baixa de concreto enquanto o primeiro tiro de Cinzel arranca lascas de pedra a um palmo da sua orelha. O cheiro de pólvora se perde no vento quente, que uiva nos cabos de aço dos postes e abafa os gritos dos guardas que sobem a escada atrás de você.

Você arrisca um olhar rápido por cima do ombro. Cinzel não corre desesperado como os soldados comuns; ele avança em passadas longas e certas, encurtando a distância com a calma mecânica de quem conhece cada rachadura daquela barragem. O revólver dele já está erguido de novo, acompanhando a linha das suas costas entre os lampejos dos holofotes das torres vizinhas.

À sua frente, a grade metálica da passarela foi arrancada num acidente antigo, deixando um vão aberto de dois metros sobre o abismo escuro da represa. Do outro lado começa a escada externa de ferro que desce até a estrada de terra rumo ao Distrito Queimado.

Não há tempo para desacelerar nem espaço para desviar do vão quebrado. O vento bate contra o seu peito tentando empurrá-l{o|a} para trás. Você junta o resto de fôlego, firma o pé na borda rachada do concreto quente e salta sobre o vazio.

Teste a sua **ESTRELA** para alcançar o corrimão do outro lado sob os tiros de Cinzel.

@test luck pass=[[casa_maquinas_fuga]] fail=[[morte_cm_queda]]

@node morte_cm_queda
@act 3
@death

Suas mãos chegam a raspar o ferro quente do corrimão do outro lado, mas o segundo tiro de Cinzel estilhaça a ponta da mureta onde seu pé tomou impulso.

O concreto cede em pedaços cinzentos. Por um instante você fica suspens{o|a} no vento quente, vendo as luzes da Cidade Limpa virarem riscos borrados à sua esquerda e a lama seca do reservatório subir depressa demais lá embaixo.

Não dá tempo de ouvir o próximo disparo. O paredão da Represa do Anjo é a última coisa que passa pelos seus olhos.

Sua aventura termina aqui.

@node casa_maquinas_fuga
@act 3
@day

Você desce a escada metálica externa de dois em dois degraus, com a palma das mãos queimando no ferro aquecido e o coração batendo forte na garganta. Lá em cima, na crista da barragem, os holofotes varrem o paredão em círculos furiosos e a sirene da Guarda Azul rasga a noite inteira. Seja qual for o estrago que ficou para trás, Cinzel não conseguiu impedir você de sair viv{o|a} do perímetro.

Quando suas botas tocam a terra seca do lado de fora da muralha, o cheiro de grama molhada já sumiu por completo. Voltou o cheiro conhecido de poeira vermelha, ferrugem e ar quente parado da Caldeira. Você para por três segundos atrás de uma pilha de manilhas quebradas e vira o rosto uma última vez para o paredão gigante da Represa do Anjo: um monumento oco de concreto guardando quatro por cento de lama e uma mentira de vinte anos.

A noite avança depressa, e o relógio dos sete dias da Vila Paraíso continua correndo sem esperar ninguém. Mais grave agora: você sabe que a equipe de demolição do Consórcio já está se preparando para explodir a Garganta sob o Distrito Queimado. Você precisa chegar até Ruth Okada antes da dinamite.

O dia se encerra aqui, sob o zumbido distante da represa. À frente, a estrada de cascalho para leste exige pernas firmes e fôlego cheio; paralela a ela, uma vala rasa de escoamento industrial corta caminho pela sombra dos muros, coberta por uma crosta seca amarelada que já traz o cheiro químico doce do Distrito Queimado.

? Partir imediatamente em marcha forçada pela estrada de cascalho rumo ao Distrito Queimado -> [[garganta_corrida]] {effects: vigor -1}
? Cortar caminho pela vala de escoamento industrial para poupar as pernas do esforço -> [[garganta_corrida]] {effects: contam +1}
? Parar cinco minutos atrás das manilhas para beber um gole e ajustar o equipamento antes de correr -> [[garganta_corrida]] {requires: agua>=1} {effects: agua -1; heal 2}
