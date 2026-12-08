// ATO IV · O QUE CORRE DEBAIXO — Corrida ao Distrito Queimado

@node garganta_corrida
@act 4

O paredão da Represa do Anjo fica para trás como um dente podre na neblina quente. Atrás de você, a sirene da Guarda Azul rasga o ar parado, três toques curtos que querem dizer o mesmo de sempre: perímetro fechado, ordem de atirar. Na sua cabeça, porém, o que martela mais alto não é o alarme. É o número vermelho na régua da Casa de Máquinas — **4%** — e a certeza da **Operação Arca**: a ordem de demolição da Garganta datada para esta noite.

O último clarão cor de cobre já morreu atrás das torres do centro, a oeste, mas o asfalto ainda devolve calor pelas solas. Você corre até perder o fôlego e só para atrás de um ônibus tombado, apoiando as mãos nos joelhos. A garganta arranha como lixa. O relógio de sete dias da Vila Paraíso não parou porque você descobriu a verdade; pelo contrário, agora o relógio serve para a cidade inteira. {{agua -1}}

A leste, sobre o horizonte sujo, sobem as torres enferrujadas do Distrito Queimado. O vento traz de lá um cheiro químico doce, meio de fruta passada, meio de solvente. É onde Ruth Okada se esconde, e é debaixo daqueles galpões que corre a Garganta. Os caminhões de demolição do Capitão Cinzel vão sair da Comporta pela via expressa. Você precisa chegar antes deles.

Diante de você, a saída do anel viário se abre em três caminhos ruins. A avenida principal é reta e rápida, mas o farol de uma patrulha azul já varre o viaduto adiante. À esquerda, um corte pelos antigos dutos industriais encurta a distância, embora uma névoa amarelada escorra das tubulações rachadas. E, sob a rampa de acesso, uma grade de esgoto entreaberta lembra os túneis que só quem conhece o subsolo sabe atravessar.

? Corta pela avenida aberta, apostando na velocidade contra a patrulha -> [[ga_avenida_patrulha]]
? Enfrenta o atalho pelos dutos químicos do Distrito Queimado -> [[ga_duto_quimico]]
? Desce pela grade de serviço, guiando-se pelos códigos de drenagem industrial que aprendeu nos croquis de Damião -> [[ga_atalho_subsolo]] {requires: codeword:DAMIAO}
? Desce pela grade de serviço, seguindo as marcas de giz dos Toupeiras -> [[ga_atalho_subsolo]] {requires: codeword:MOSCA}

@node ga_avenida_patrulha
@act 4

Você dispara pelo acostamento da avenida, saltando carcaças de carros cujos vidros viraram areia há vinte anos. O concreto estala sob os pés. Dois quarteirões adiante, o ronco grosso de um motor a diesel enche a pista: um blindado da Guarda Azul dobra a alça do viaduto, com o holofote branco varrendo as fachadas mortas.

Não há tempo para recuar. O feixe de luz lambe a mureta onde você se agacha e passa um palmo acima da sua cabeça. O motorista reduz a marcha; no teto do caminhão, um guarda gira o cano da espingarda. Você ouve o estalo do rádio deles, a voz metálica repetindo a descrição da sua roupa. Se ficar parad{o|a}, o próximo varredor encontra você; se correr sem cobertura, vira alvo no asfalto limpo.

Entre o viaduto e os primeiros galpões do Distrito Queimado há um terreno baldio coberto de tambores enferrujados e vergalhões tortos. Cortando a base da alça, uma vala rasa de escoamento químico desce na sombra até o muro dos galpões, com o fundo coberto de poças roxas e borra amarela de solvente. O ar já vem carregado daquele cheiro químico doce que gruda no céu da boca, e o chão cinzento mostra manchas secas onde a chuva ferrugem acumulou. Dois corvos magros levantam voo de cima de uma cabine de caminhão quando o motor da Guarda Azul ronca mais perto. Você limpa o suor ácido da testa com o antebraço, mede a distância até a sombra do primeiro muro e decide como passar.

? Atira no holofote do blindado para abrir brecha na escuridão -> [[ga_ruth_encontro]] {requires: municao>=1} {effects: municao -1; vigor -1}
? Deixa Pirata distrair a patrulha pelo outro lado enquanto você cruza o terreno -> [[ga_ruth_encontro]] {requires: companion:pirata} {effects: vigor -1}
? Rasteja pela vala de escoamento químico sob o viaduto para passar fora do alcance do holofote -> [[ga_ruth_encontro]] {effects: vigor -2; contam +1}
? Arrisca a travessia correndo no escuro entre os vergalhões -> [[ga_avenida_teste]]

@node ga_avenida_teste
@act 4

Você se lança para fora da mureta no segundo em que o holofote vira para o lado oposto. Os pés escorregam em cacos de vidro e chapas soltas de lata. Um tambor vazio rola pela brita com um estrondo oco que denuncia a sua posição no escuro. O feixe branco volta depressa, cegando você por meio segundo, e o primeiro disparo de espingarda arranca lascas quentes de concreto ao lado do seu ombro.

O cheiro de pólvora se mistura ao bafo adocicado dos galpões à frente. Você se joga para a vala junto ao muro de tijolo, raspando os cotovelos no chão áspero enquanto o atirador no teto do blindado ajusta a mira. Resta saber se a sua perna aguenta o último arranque antes que o segundo tiro encontre o alvo. Teste a sua **PERÍCIA**.

@test skill pass=[[ga_ruth_encontro]] fail=[[morte_patrulha_queimado]]

@node ga_duto_quimico
@act 4

Você escorrega pelo barranco até a vala dos dutos antigos. Ali embaixo não há patrulha nem holofote, só uma selva de canos do diâmetro de um carro, corroídos por décadas de vazamento. O chão é manchado de cores que não existem na natureza: amarelo de enxofre, verde de cobre oxidado e poças roxas que refletem o céu cor de ferrugem como óleo fino.

O cheiro químico doce fica espesso o bastante para arder nos olhos. Cada inspiração arranha o peito e deixa um gosto metálico na língua. A poucos metros, uma junta estourada solta um fio contínuo de vapor amarelado que se arrasta pelo piso e engole o caminho até a saída para os galpões dos Queimados.

O Distrito Queimado ganhou esse nome por causa desse ar. Quem atravessa sem proteção paga com a pele manchada ou com o pulmão chiando pelo resto da semana. Nas paredes de concreto dos tanques, alguém pintou com cal branca espirais tortas apontando para os galpões habitados — o aviso dos Queimados de que nem tudo ali está morto. Acima do chão envenenado, a fileira de dutos maiores forma uma passarela estreita de metal esfarelado que passa por cima da nuvem densa, mas cada chapa parece pronta para cortar a palma da mão. Você puxa a gola da camisa sobre o nariz, firma a alça da mochila nos ombros e mede o trecho coberto pela névoa: uns quarenta passos de corrida cega sobre cimento escorregadio.

? Ajusta a máscara de gás sobre o rosto e atravessa o pior da névoa com calma -> [[ga_ruth_encontro]] {requires: item:mascara_de_gas} {effects: contam +1}
? Segura o fôlego e corre pelo meio do vapor, confiando na sorte -> [[ga_duto_teste]] {effects: contam +2}
? Escala por cima dos dutos altos para evitar o vapor, raspando as mãos no metal podre -> [[ga_ruth_encontro]] {effects: vigor -3; contam +1}

@node ga_duto_teste
@act 4

Você enche os pulmões antes da borda amarela e mergulha no vapor. A névoa densa engole até a ponta dos seus dedos, apagando o muro e as tubulações num amarelo doentio. O cheiro químico doce vira vinagre quente atrás dos olhos; a cada passo largo, uma poça viscosa tenta puxar a sola da sua bota contra o cimento liso. No meio do trecho, o peito trava de vez e exige ar. Você estende as mãos para a frente tentando achar a grade de saída antes que o reflexo obrigue você a inspirar fundo. Teste a sua **ESTRELA**.

@test luck pass=[[ga_ruth_encontro]] fail=[[morte_nevoa_quimica]]

@node ga_atalho_subsolo
@act 4

Você força a grade de ferro, que geme o suficiente para assustar uma ninhada de baratas albinas, e desce para o frescor podre da galeria de escoamento. Aqui embaixo o rugido dos caminhões da Guarda Azul vira um trovão distante, filtrado por três metros de terra e concreto. O único som perto de você é o zumbido da lanterna de dínamo quando você gira a manivela.

As paredes trazem marcas antigas: setas de giz branco, números de válvulas pintados em estêncil e, perto de um desvio desabado, um círculo com uma espiral no meio — o sinal dos Queimados. O chão começa seco e termina úmido de uma lama cor de ocre, com o mesmo cheiro químico doce que anuncia a zona industrial acima.

No meio do túnel, encostada num nicho de inspeção, há uma caixa de ferramentas esquecida por alguma equipe de antes da Virada. Dentro, entre chaves enferrujadas, você encontra um frasco de selo intacto e duas pilhas ainda com carga. {{remedios +1; cargas +2}}

A subida pela escada de ferro no fim da galeria exige o resto do seu fôlego, mas quando você empurra o tampão de aço e sai entre dois galpões escuros, o Distrito Queimado já está ao seu redor — e os faróis de Cinzel ainda estão longe. {{vigor -1}}

À sua esquerda, a fresta iluminada de um galpão denuncia onde os Queimados se reúnem. À direita, atrás de uma fileira de tanques vazando cheiro doce de solvente, dá para enxergar a alça da via expressa e observar quantos caminhões a Guarda Azul está trazendo antes de entrar.

? Avança direto para o galpão iluminado onde os Queimados se reúnem -> [[ga_ruth_encontro]]
? Usa parte da água do cantil para lavar a lama química das mãos e recuperar o fôlego -> [[ga_ruth_encontro]] {requires: agua>=1} {effects: agua -1; heal 2}
? Desvia por trás dos tanques de solvente para observar a aproximação do comboio e memorizar a posição da Guarda Azul -> [[ga_ruth_encontro]] {effects: contam +1; estrela +1}

@node morte_patrulha_queimado
@act 4
@death
@illustration ill_29_mochila half-bottom

O segundo disparo acerta a coxa antes que você alcance a sombra do muro. A perna dobra sozinha e o queixo bate na brita quente. Você tenta se arrastar pelos cotovelos até os tambores, mas a luz branca do holofote já cravou em cima das suas costas.

Os passos da Guarda Azul chegam sem pressa, botas batendo no mesmo ritmo. Ninguém grita. Um deles vira você com a ponta do pé, tira o cantil do seu cinto e deixa a mochila aberta cair na poeira. O vento espalha o mapa da Vó pela sarjeta, onde a tinta azul da palavra REPRESA já começa a desbotar sob a cinza.

Sua aventura termina aqui.

@node morte_nevoa_quimica
@act 4
@death

O peito arrebenta e você inspira antes da hora. O ar amarelo entra como vidro moído, queimando da garganta até o fundo das costelas. Você tosse até perder o equilíbrio e cai de joelhos numa poça roxa que espuma devagar ao redor das suas mãos.

A grade de saída está a menos de dez passos, mas o mundo encolhe para um anel cinzento cheio de zumbido. Quando os vigias dos Queimados passam pela borda do duto ao amanhecer, só encontram o vulto encolhido e o cheiro doce que nunca sai da roupa.

Sua aventura termina aqui.
