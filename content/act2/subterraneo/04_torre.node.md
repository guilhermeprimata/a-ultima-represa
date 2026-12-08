// ATO II · A TORRE DE FAÍSCA · A Espinha e a Rádio Última Hora
// Sentido dominante: vento, altura, chiado de rádio.

@node torre_inicio
@act 2

A Espinha corta a Caldeira como uma fileira de vértebras de concreto. Os antigos prédios de escritórios perderam quase todos os vidros na Virada, e o vento quente que atravessa os andares vazios produz um assobio longo, agudo, que nunca para. Quanto mais alto você olha, mais o céu parece cor de cobre. O pó fino da avenida sobe em redemoinhos baixos e entra por baixo da gola.

Preso a um poste inclinado na calçada, um alto-falante de ferro ligado a uma bateria de carro chia sem descanso. Entre rajadas de estática, uma voz jovem imita o ritmo animado de um rádio antigo: *"...você está na Última Hora, a única frequência que ainda não secou..."* O fio preto que alimenta o poste sobe esticado pela fachada de um edifício de vinte e quatro andares, onde uma antena torta brilha ao sol da tarde na cobertura.

A porta giratória do saguão está travada com cadeiras de escritório empilhadas, mas há uma passagem aberta no vidro quebrado. Lá dentro, na penumbra fresca do térreo, alguém arrasta metal no mármore — saqueadores que usam a sombra do prédio para esperar o meio-dia passar e cobrar pedágio de quem aparece. Do lado de fora, uma escada de incêndio enferrujada sobe pela lateral até o último andar, exposta ao vento aberto e a vinte andares de queda livre.

O chiado do alto-falante estala mais forte, interrompido por um bipe agudo. Alguém lá em cima está tentando transmitir alguma coisa importante.

? Entrar pelo saguão e encarar quem estiver bloqueando a escada interna -> [[torre_saguao]]
? Subir pela escada de incêndio externa, aguentando o vento e o esforço -> [[torre_cobertura]] {effects: vigor -2}
? Deixar a Torre para trás e descer por uma boca de galeria na avenida -> [[su_galeria_principal]] {effects: agua -1}
? Ignorar o transmissor e seguir pela Espinha em direção à Comporta -> [[ce_saida_centro]] {effects: vigor -1}

@node torre_saguao
@act 2

O saguão tem teto alto demais e eco de igreja vazia. Folhas de relatórios amarelados de vinte anos atrás rodopiam nos cantos, empurrados pelo vento quente que entra pelos caixilhos sem vidro e sobe pelo poço aberto dos elevadores. O cheiro é de poeira seca, couro velho e suor acumulado.

Você avança rente à parede, procurando a placa verde desbotada da escada de emergência, mas a sola da sua bota esmaga um caco de vidro com um estalo claro. Atrás do balcão de mármore rachado da recepção, um saqueador magro de jaqueta de couro ressecada se levanta devagar, sem pressa nenhuma. Tem um lenço sujo amarrado no pescoço e o rosto queimado de quem passa o dia caçando sombra na avenida.

Ele gira um cano de ferro pesado na palma da mão e aponta com o queixo para a porta corta-fogo às costas dele.

— O prédio tá ocupado — diz, com a voz calma de quem conhece o tamanho da própria vantagem. — Quem sobe pra falar com a menina do rádio paga pedágio em água. Um cantil cheio, ou deixa a mochila aqui embaixo e sobe leve.

O vento uiva mais alto pelo vão do elevador vazio, trazendo lá do vigésimo quarto andar o chiado fino de uma transmissão cortada. O saqueador dá dois passos à frente, fechando o ângulo da porta corta-fogo. Não há espaço para contorná-lo sem lutar, e a sua água já é pouca demais para virar pedágio.

@combat SAQUEADOR DA ESPINHA per=7 vig=8 dmg=2 win=[[torre_cobertura]] flee=[[torre_inicio]] fleecost=2

@node torre_cobertura
@act 2
@illustration ill_17_faisca half-top

Vinte e quatro lances de escada depois, a porta de ferro da cobertura se abre para o céu inteiro da Caldeira. O vento aqui em cima bate limpo e forte, puxando o seu cabelo e secando o suor no rosto em segundos. A cidade se espalha lá embaixo em cinza e ferrugem; ao longe, no horizonte norte, o paredão de concreto da Represa parece um dente branco cravado na terra seca.

A cobertura é um ninho de fios. Painéis solares remendados com fita isolante cercam uma cabana de madeira compensada, de onde sai um mastro de alumínio feito com varetas de guarda-chuva e arame. Dentro da cabana, uma garota de uns catorze anos, de fones enormes pendurados no pescoço, fala diante de um microfone preso a um pedestal de ventilador.

— ...e essa foi a previsão do tempo pra quem ainda olha pro céu, ouvintes da Caldeira! — Ela baixa o botão da mesa e gira na cadeira de rodinhas ao ver você na porta. Não parece assustada; parece atrasada. — Se veio quebrar meu transmissor, entra na fila. Sou a Faísca. E você chegou na hora exata de segurar um alicate.

Ela aponta para o mastro torto na beirada da laje, sem parapeito. O chiado do rádio enche a cabana.

— Peguei uma frequência fechada do Consórcio meia hora atrás — diz ela, falando rápido como locutora em intervalo comercial. — Falaram de um comboio e de uma palavra que eu nunca tinha ouvido: Arca. Só que o vento entortou o dipolo lá fora e a gravação tá saindo picotada. Se você firmar o mastro na beirada, ou me arrumar duas cargas pro amplificador reserva, eu limpo o áudio agora e ainda te dou um rádio de bolso sintonizado na Última Hora.

? Ir até a beirada da laje firmar a antena sob o vento -> [[torre_antena]]
? Entregar duas cargas para o amplificador reserva de Faísca -> [[torre_radio_arca]] {requires: cargas>=2} {effects: cargas -2}
? Recusar o risco da beirada, dividir um gole do cantil e ficar para ouvir o boletim ao vivo dela -> [[torre_radio_ultima_hora]] {effects: agua -1}

@node torre_antena
@act 2

Você sai da cabana segurando o alicate de cabo gasto e sente o piso vibrar com a força do ar. Na beirada da cobertura, não existe guarda-corpo: apenas uma mureta baixa de vinte centímetros separando a sua bota de oitenta metros de vazio até o asfalto rachado da Espinha. Lá embaixo, os ônibus enferrujados parecem caixas de fósforo largadas na poeira.

O vento aqui no topo não sopra em linha reta; ele gira entre os esqueletos dos prédios vizinhos e empurra o seu peito ora para dentro da laje, ora para o abismo. Você se agacha junto à mureta, agarra o mastro de alumínio frio com a mão esquerda e encaixa o alicate na porca enferrujada que prende a haste principal da antena. O metal treme como uma corda esticada demais.

Da porta da cabana, Faísca aparece com os fones apertados contra as orelhas e grita com as mãos em concha, a voz quase engolida pelo vento:

— Mais dois dedos pra esquerda! Tá limpando! Segura firme que o sinal entrou!

O chiado agudo do alto-falante dentro da cabana diminui de repente e vira uma voz humana metálica, nítida, falando códigos rápidos. Você força o alicate mais meia volta para travar a haste. No mesmo instante, uma rajada quente e seca atinge a cobertura de lado, sacudindo o mastro com violência. A sola da sua bota escorrega na poeira fina acumulada na borda do concreto.

@test luck pass=[[torre_radio_arca]] fail=[[morte_torre_queda]]

@node morte_torre_queda
@act 2
@death

A rajada torce o mastro de alumínio nas suas mãos. O alicate escapa primeiro, gira no ar e some sem fazer barulho. Seu pé esquerdo perde o apoio na poeira solta da mureta, e a tentativa de agarrar o arame da antena só rasga a palma da sua mão antes de o fio arrebentar.

Por um segundo que parece longo demais, você vê Faísca correndo para a borda com os fones balançando no pescoço e o céu cor de ferrugem girando acima das vértebras de concreto da Espinha. O vento enche os seus ouvidos, mais alto que qualquer rádio, enquanto a avenida sobe depressa ao seu encontro.

Sua aventura termina aqui.

@node torre_radio_arca
@act 2
@style typewriter

[FREQUENCIA 148.620 MHz · CANAL ENCRIPTADO CONSORCIO · GRAVACAO RECUPERADA]

...estatica... ...aqui e Torre Azul-Um, confirme recebimento, cambio...

...estatica... ...confirmado, Azul-Um. Diretoria fechou cronograma. OPERACAO ARCA PARTE EM TRES DIAS. Repito: tres dias a partir do fechamento do turno de hoje. Comboio de evacuacao sai pelo acesso sul rumo ao litoral com prioridade de agua, combustivel e carga medica...

...estatica... ...e quanto ao perimetro da Comporta? A fila esta crescendo desde ontem e ja houve empurra-empurra perto da grade...

...mantenha protocolo de contencao. Nenhuma venda autorizada. Equipe de demolicao ja recebeu ordem para o Poco Leste antes da partida da Arca. Ninguem fica com a chave depois que sairmos. Repito: silencio total no canal aberto. Cambio e desligo...

[FIM DA GRAVACAO · SINAL PERDIDO]

A fita para com um clique seco. Dentro da cabana, só fica o vento batendo no compensado e o zumbido fraco do painel solar. Faísca olha para o gravador por dois segundos inteiros sem fazer voz de locutora. Depois, pega um pequeno aparelho preto com antena retrátil na prateleira e entrega na sua mão.

— Fica com isso — diz ela, mais séria do que parecia possível para catorze anos. — Rádio de bolso. Já deixei travado na Última Hora. Se eles vão fugir em três dias e explodir o que tem no leste, a cidade inteira precisa saber antes de secar. Eu vou colocar um aviso no ar agora.

{{codeword +FAISCA; codeword +ARCA; item +radio_de_bolso}}

? Ficar mais um minuto para ouvir o boletim ao vivo de Faísca -> [[torre_radio_ultima_hora]]
? Guardar o rádio de bolso e descer logo da Torre rumo à Comporta -> [[torre_fim]]

@node torre_radio_ultima_hora
@act 2
@style typewriter

[RADIO ULTIMA HORA · TRANSMISSAO AO VIVO · COBERTURA DA ESPINHA]

...chiado... ...boa tarde, ouvintes da Caldeira! Aqui e a Faisca, direto do andar vinte e quatro, onde o vento ainda nao cobra pedagio e o sol se poe sem pedir autorizacao...

...para quem ta na estrada hoje: nuvem cor de tijolo se formando a oeste, entao procure teto de concreto antes de escurecer. E um recado de utilidade publica pra quem ta na fila da Comporta com galao vazio desde cedo: o Consorcio nao ta vendendo nada faz semanas. Caminhao-pipa entrando cheio e saindo fechado nao e abastecimento, gente. E mudanca de casa...

...nao sei quem ainda tem pilha boa pra ouvir isso, mas se voce e buscador, se ainda tem perna pra andar e cabeca pra nao engolir conversa bonita, fica na escuta. Quem procura agua nessa cidade precisa olhar pra baixo, nao pra cima do muro. A Ultima Hora volta ao cair da noite. Nao desliga, Caldeira...

[CLIQUE DE MICROFONE · ESTATICA SUAVE]

Faísca baixa a alavanca da mesa de som, puxa o fone para fora de uma orelha e solta o ar devagar. Pela janela estreita da cabana, o vento traz o cheiro seco do fim da tarde enquanto os primeiros holofotes da Represa acendem ao norte, cortando a poeira.

— Pronto — diz ela, com um sorriso curto. — Agora é com quem escutou.

? Agradecer e descer a Espinha em direção à Comporta -> [[torre_fim]]
? Descer pela lateral leste do prédio e seguir para o Distrito Queimado -> [[su_queimado_contato]] {effects: vigor -1}

@node torre_fim
@act 2

Você se despede de Faísca na porta de ferro da cobertura. Ela acena com o fone pendurado no pescoço e já volta para a mesa de som antes de você pisar no primeiro degrau. Você desce os vinte e quatro andares enquanto o sol cai por trás dos arranha-céus, pintando a Espinha de laranja velho e comprido. O vento agudo vai diminuindo conforme você perde altura, substituído pelo calor parado que o concreto devolve à noite.

Do alto da última passarela externa, antes de tocar o asfalto rachado da avenida, você para um instante e olha para o norte. Além dos bairros apagados, a linha branca e fria dos holofotes da Comporta corta a neblina seca. Dá quase para imaginar o zumbido dos geradores do Consórcio e o barulho de galões vazios batendo uns nos outros.

O caminho a partir daqui é reto, mas nada perto da Guarda Azul é barato. Pela avenida principal, a caminhada é limpa e livre de entulho, levando você até a guarita avançada que fecha a saída do Centro. Pelos fundos dos galpões desabados que ladeiam a antiga linha férrea, você contorna o bloqueio externo direto até os muros da Comporta, mas o chão é um emaranhado escuro de arame farpado, vidro quebrado e ferro retorcido. E, se tiver um rádio sintonizado na frequência certa, dá para acompanhar a troca de ronda e escorregar pela avenida sem encarar a guarita.

Você ajeita as alças da mochila nos ombros e escolhe por onde chegar à Comporta.

? Seguir pela avenida principal até a guarita avançada do Centro -> [[ce_saida_centro]]
? Cortar direto pelos fundos dos galpões desabados até os muros da Comporta -> [[comporta_chegada]] {effects: vigor -2}
? Sintonizar o rádio de bolso na troca de turno da Guarda e chegar aos muros da Comporta sem arranhões -> [[comporta_chegada]] {requires: item:radio_de_bolso}
