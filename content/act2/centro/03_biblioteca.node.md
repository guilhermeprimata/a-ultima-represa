// ATO II · ROTA DO CENTRO — Biblioteca do Silêncio e Dona Anésia

@node ce_biblioteca_entrada
@act 2
@illustration ill_16_biblioteca half-top

Empurrar a porta da Biblioteca do Silêncio é como entrar noutro século. O barulho do vento da Espinha morre lá fora. O salão inteiro cheira a papel velho, cola seca e madeira encerada há vinte anos. Pelas janelas altas e intactas, feixes compridos de sol atravessam as estantes de ferro, levantando poeira dourada que boia devagar sem pressa de pousar.

Entre dois corredores de livros intactos, uma senhora baixinha de oitenta anos aparece segurando uma lupa grossa numa mão e uma barra de ferro curta na outra. Ela inclina o rosto para perto de você, apertando os olhos nublados, e passa o olhar pela sua mochila como quem lê uma lombada gasta.

— Ah — diz Dona Anésia, baixando a barra de ferro devagar. — Edição de bolso, capa surrada, mas ainda com todas as páginas. Pode entrar, meu bem. Só não arraste os pés. Como dizia aquele moço do sertão, viver é muito perigoso... e levantar poeira nos volumes de botânica também.

Ela caminha guiando-se com a ponta dos dedos pelas prateleiras. Quando você menciona a Represa e a falta d'água, ela para diante de uma mesa de leitura e apoia a lupa sobre um caderno de registros.

— Água não está só onde o Consórcio diz. Eu guardo no meu subsolo a **Planta 7**, o mapa técnico de um poço fundo que a engenheira Ruth Okada trouxe aqui antes da Virada. — Ela vira o rosto em sua direção, firme e delicada ao mesmo tempo. — Mas eu não dou livro importante pra quem chega de mão vazia. Meses atrás, um ladrão levou daqui um romance de capa verde, costurado com linha de pesca. Se você me trouxer o meu livro de volta, a Planta 7 é sua.

Você olha para a grade de ferro entreaberta no fundo do salão, onde uma escada desce para o subsolo escuro.

O que você faz?

? Entrega o Livro de Anésia em troca da Planta 7 -> [[ce_biblioteca_troca]] {requires: item:livro_de_anesia} {effects: item -livro_de_anesia}
? Pede abrigo para passar a noite na biblioteca e ouvir o que ela sabe -> [[ce_biblioteca_noite]]
? Espera ela virar as costas e desce sorrateiramente até o arquivo do subsolo -> [[ce_biblioteca_roubo]]
? Agradece a conversa e segue para a praça da Catedral Seca -> [[ce_catedral_entrada]]

@node ce_biblioteca_troca
@act 2

Você tira o volume de capa verde da mochila e o coloca sobre a mesa de leitura. Dona Anésia não olha primeiro: ela passa a ponta dos dedos pela costura feita com linha de pesca, depois aproxima a lupa da folha de rosto e solta um suspiro curto que quase vira riso.

— Olha só — ela murmura, ajeitando uma ponta dobrada. — Todo amassado de viagem, mas inteiro. Como dizia aquele outro moço, a gente sai pelo mundo e volta com as orelhas dobradas. Você é um livro bom, viu? Daqueles que a gente empresta sabendo que voltam.

Ela acende uma vela curta, destranca a grade do subsolo e desce os degraus de madeira sem tropeçar uma única vez. O porão é seco e fresco, cheio de rolos de plantas arquitetônicas enfileirados em tubos de papelão. Dona Anésia puxa um tubo marcado com o número sete a lápis forte e o entrega a você. Dentro há o desenho detalhado de um poço de novecentos metros sob o Distrito Queimado, com válvulas e escadas de serviço: a **Planta 7**. {{item +planta_7; codeword +PLANTA}}

— Guarde isso longe da água e longe dos olhos do Consórcio — ela pede, segurando seu pulso com a mão leve e quente. — Se encontrar a Ruth Okada, diga que a velha da biblioteca ainda não queimou nenhum capítulo. E se precisar descer pro Subterrâneo sem cruzar a praça, tem uma porta de serviço atrás das estantes de geografia.

A poeira dourada gira nos feixes de luz lá em cima, marcando o fim da tarde.

O que você faz?

? Aceita o convite dela para descansar na biblioteca até o amanhecer -> [[ce_biblioteca_noite]]
? Parte agora mesmo pela avenida rumo à Comporta -> [[ce_saida_centro]]
? Usa a porta de serviço atrás das estantes para descer ao Subterrâneo -> [[su_de_centro]]
? Sai para a Espinha seguindo o chiado de rádio rumo à Torre -> [[torre_inicio]]

@node ce_biblioteca_noite
@act 2
@day

Dona Anésia estende dois cobertores grossos entre as estantes de história, longe das janelas altas. Pela primeira vez desde que deixou a Vila Paraíso, você dorme sem o cheiro de ferrugem no nariz — só papel velho, madeira seca e o ruído baixinho de páginas sendo viradas quando ela lê sob uma lamparina de óleo com a lupa encostada no texto.

Antes de você pegar no sono, ela serve duas canecas de chá fraco de casca seca, quente o bastante para soltar os músculos das costas e acalmar o estômago. {{vigor +2}}

— Na Comporta, a Guarda Azul troca o turno quando o sol bate no segundo poste — ela conta, passando a ponta do dedo pela borda lascada da caneca. — Quem tem passe entra na fila curta e passa sem apanhar. Quem não tem, ou sobe pelas passarelas velhas ou volta de mão abanando. Como dizia o poeta... bom, o poeta não conheceu a Guarda Azul, mas você entendeu. E a Ruth Okada, aquela engenheira que vinha ler aqui, sempre dizia que a Represa não durava mais que uma década. Ninguém quis ouvir.

Você acorda cedo, com a poeira dourada já flutuando nos primeiros feixes de luz da manhã. Dona Anésia deixou uma jarra vazia perto da porta e já voltou a espanar as lombadas com um pano limpo. O silêncio aqui dentro quase dá vontade de ficar, mas o relógio da Vila Paraíso não para.

Para onde você segue?

? Segue pela avenida principal rumo à Comporta -> [[ce_saida_centro]]
? Vai até a galeria tombada da Espinha procurar o livro perdido -> [[ce_espinha_galeria]] {requires: !codeword:PLANTA & !item:livro_de_anesia}
? Sobe a praça em direção à Catedral Seca -> [[ce_catedral_entrada]]
? Desce pela alça leste rumo ao Rio Seco -> [[rs_de_centro]]

@node ce_biblioteca_roubo
@act 2

Enquanto Dona Anésia entra no corredor dos dicionários para recolher um fichário, você desliza sem fazer barulho até a grade de ferro nos fundos do salão. O cheiro de papel velho e cola seca fica mais denso conforme você desce os degraus estreitos de madeira até o arquivo do subsolo, segurando o corrimão para nenhuma tábua estalar.

Lá embaixo, a luz só entra por um respiradouro estreito perto do teto, riscando o chão de cimento com uma faixa cinza de poeira. Os tubos de papelão com mapas técnicos estão empilhados sobre uma mesa comprida de ferro, e bem no meio deles você enxerga o número sete riscado a grafite grosso. A tinta azul das plantas antigas quase brilha na penumbra.

Mas, ao cruzar o batente da grade interna do arquivo, seu tornozelo roça um fio fino de arame preso a uma mola pesada de aço — a armadilha silenciosa que uma velha quase cega montou para não depender da piedade de saqueadores. O gatilho estala seco e o contrapeso despenca numa roldana escondida no canto da parede. A grade de ferro começa a descer com tudo pelo trilho enferrujado, pronta para trancar o subsolo sem janela num silêncio de túmulo. Você se joga para a frente tentando alcançar o tubo e segurar o ferro antes que a tranca automática encaixe.

@test luck pass=[[ce_biblioteca_saque]] fail=[[ce_morte_biblioteca]]

@node ce_biblioteca_saque
@act 2

Você enfia o cano de uma cadeira velha no trilho no último instante. A grade de ferro bate com um estrondo metálico que sacode a poeira dourada do teto e trava com um palmo de folga — espaço suficiente para rastejar de volta, mas o barulho ecoa pelo salão inteiro lá em cima como um tiro dentro de uma lata.

Você agarra o tubo marcado com o número sete, confere depressa o desenho técnico do poço fundo enrolado ali dentro e enfia a **Planta 7** no fundo da mochila. Da escada de madeira já vêm os passos curtos e firmes de Dona Anésia, batendo a barra de ferro no corrimão para se orientar no escuro. Sem olhar para trás, você sobe numa pilha de caixas de arquivos, empurra o vidro frouxo do respiradouro e se espreme para fora na calçada lateral, arranhando os braços no concreto quente. {{item +planta_7; codeword +PLANTA; estrela -1}}

— Ladr{ão|a} de página! — a voz dela ecoa abafada lá de dentro, mais triste do que furiosa. — Tomara que lhe falte o último capítulo!

Você bate a poeira dos joelhos, confere se a mochila fechou direito e se afasta depressa pela praça, sob o vento seco da Espinha. O papel guardado nas costas pesa mais do que devia e o silêncio da biblioteca parece seguir seus passos.

Para onde você segue?

? Segue direto pela avenida rumo à Comporta -> [[ce_saida_centro]]
? Desce pelo bueiro nos fundos da praça rumo ao Subterrâneo -> [[su_de_centro]]
? Sobe a ladeira em direção à Catedral Seca -> [[ce_catedral_entrada]]

@node ce_morte_biblioteca
@act 2
@death

A grade de ferro despenca pelo trilho antes que você consiga recuar. A tranca de mola encaixa com um estalo seco e definitivo. Você joga o ombro contra as barras, mas o ferro antigo nem treme, e o respiradouro no teto é estreito demais para passar um ombro.

Lá em cima, passos lentos descem até o meio da escada. Dona Anésia não acende a lanterna. Você só ouve o som do cadeado extra sendo passado por fora e o estalo da chave girando.

— Como dizia aquele moço — ela murmura no escuro, sem raiva na voz —, livro que morde fica na estante fechada.

Os passos sobem de volta para o salão. O cheiro de papel velho e poeira seca fecha o ar ao seu redor, e ninguém volta a abrir o subsolo naquele mês.

Sua aventura termina aqui.
