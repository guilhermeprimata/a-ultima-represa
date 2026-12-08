// Ato II · Rota do Rio Seco — Parte 2: O Pátio de Sucata, Boca-de-Ferro e Lua

@node rs_captura
@act 2

Os Cães de Lata amarram seus pulsos com fio de cobre desencapado. Dói, mas não corta. Eles conduzem você pela rampa de um trevo viário desabado onde duas dezenas de carros foram empilhados uns sobre os outros até formar uma muralha. No alto do portão de ferro, balança o símbolo deles: uma calota de caminhão serrada em dentes.

Do lado de dentro, o ar muda de repente. A poeira fina do leito seco dá lugar ao cheiro pesado de graxa queimada, óleo diesel e ozônio de maçarico. Clarões azulados de solda piscam sob tendas de lona remendada, e três motores diferentes giram em marcha lenta ao mesmo tempo, como uma música grave que vibra na sola dos pés.

Um sucateiro magro, com um dente de prata e luvas de couro rasgadas, vasculha sua mochila sem pedir licença e embolsa a primeira pilha que encontra no fundo. {{cargas -1}}

— Rato de túnel — resmunga ele, cheirando a alça da mochila. — Ainda cheira a mofo de metrô. Vamos ver se serve pra carregar bateria ou pra dar de comer pros cachorros.

O outro guarda, mais largo, empurra seu ombro na direção de um estrado feito de chassis de ônibus no centro do pátio, conferindo com desdém se você carrega algum salvo-conduto da Feira no casaco. Ao lado dele, o nó do fio de cobre no seu pulso está frouxo o bastante para você soltar uma das mãos se quiser arriscar uma briga agora mesmo.

O que você faz?

? Aceita a revista de cabeça baixa, diz que entende de filtros e motores e pede para falar com Boca-de-Ferro -> [[rs_boca_de_ferro]] {effects: rep caes -1}
? Mostra o sino de giz riscado pela Juíza no punho da jaqueta e exige tratamento de quem vem em paz da Feira -> [[rs_boca_de_ferro]] {requires: codeword:SINO} {effects: rep caes +1; cargas +1}
? Solta a mão do fio de cobre e ataca o sucateiro mais próximo para ganhar respeito na roda -> [[rs_briga_patio]]

@node rs_briga_patio
@act 2

Você torce o pulso com força, arrebenta a volta frouxa do fio de cobre e gira sobre os calcanhares antes que o sucateiro termine de rir. O estalo seco do seu cotovelo no queixo dele faz o homem recuar de costas, tropeçando numa pilha de pneus carecas e derrubando uma lata de óleo queimado no chão.

— Olha só, o rato de túnel tem dente! — berra o parceiro dele, abrindo um sorriso largo em vez de sacar a arma de fogo. Ele joga o rifle para um menino magro empoleirado na calçada e tira um cano de ferro enrolado em fita isolante do cinto. — Ninguém se mete! Fecha a roda e deixa eu testar esse bicho!

Os mecânicos em volta desligam os maçaricos, largam as chaves inglesas e formam um círculo apertado em segundos. O cheiro de graxa quente, solda fresca e suor fecha o ar sobre você. A areia misturada com óleo range sob as botas enquanto vocês se medem. Ao fundo, o motor de um caminhão continua roncando em marcha lenta, marcando o ritmo da briga como um tambor pesado.

Se você derrubar o homem diante da roda, Boca-de-Ferro vai ter que ouvir o que você veio dizer. Se perceber que não dá conta e tentar escapar, ainda há uma fresta baixa sob os carros empilhados que desce direto para a vala externa.

Lute contra o SUCATEIRO DOS CÃES.

@combat SUCATEIRO DOS CAES per=7 vig=7 dmg=2 win=[[rs_boca_de_ferro]] flee=[[rs_fuga_vala]] fleecost=2

@node rs_patio_chegada
@act 2

O portão do Pátio de Sucata se abre com o guincho áspero de correntes puxadas por uma roldana manual. Você entra na fortaleza construída sob o trevo desabado da Marginal. As paredes são feitas de carros amassados e empilhados em três andares, soldados uns aos outros como tijolos de lata, com torres de vigia montadas sobre caçambas de caminhão.

O lugar tem cheiro forte de graxa queimada, solda fresca e combustível barato. Por toda parte, homens e mulheres de macacão cortado batem chapa, esmerilham eixos e regulam carburadores sob toldos de lona remendada. O ronco combinado de vários motores em teste faz o chão de cimento vibrar de leve sob as solas, quase como uma música grave que nunca para.

No centro do pátio, diante de um estrado feito de vigas de aço, uma fila silenciosa aguarda com canecas de lata batidas. Um homem alto e largo, com uma peça de metal escuro rebitada no lugar da mandíbula, mede a água com uma concha de alumínio. Criança, mecânico velho ou guarda armado — todo mundo recebe exatamente a mesma medida, até a última gota.

À esquerda do pátio, sob uma garagem de lona suja de óleo, duas pernas de calça jeans aparecem debaixo de um caminhão blindado pintado de ferrugem. Uma chave inglesa bate no metal em ritmo impaciente, acompanhada por assobios curtos e xingamentos bem-humorados.

Você ainda não chamou a atenção do chefe.

Para onde você vai?

? Vai direto ao estrado falar com Boca-de-Ferro -> [[rs_boca_de_ferro]]
? Aproxima-se da garagem de lona para conversar com quem está sob o caminhão -> [[rs_lua_oficina]]
? Aproveita a distração da fila e sai pela alça oeste rumo ao Centro -> [[ce_de_rio_seco]]

@node rs_boca_de_ferro
@act 2
@illustration ill_12_boca_de_ferro half-top

Sebastião Ferro não se levanta quando você chega diante do estrado — e faz um gesto seco para os vigias cortarem o fio de cobre caso seus pulsos ainda estejam presos. Ele termina de servir a última caneca da fila, fecha o tambor com cadeado e só então ergue os olhos. Tem cinquenta anos, ombros de quem segurou volante pesado a vida inteira e uma mandíbula de aço fosco rebitada com seis parafusos onde deveria haver osso.

Ele bate a unha do polegar no metal do queixo — *tique, tique* — enquanto mede você de cima a baixo. Entre os dedos da outra mão, gira uma ficha de plástico azul roubada do Consórcio.

— Vila Paraíso — diz ele. A voz sai curta, metálica, sem sobra de ar. — Cheiro de metrô. Quer a Represa.

Você confirma. Ele não pergunta o motivo; na Caldeira, todo mundo quer a mesma coisa pelo mesmo motivo.

— Comporta fecha pra quem chega a pé — continua, batendo a unha no aço. — Eu tenho o Javali. Caminhão blindado. Chapa dupla. Fura a cerca deles.

Ele aponta com o queixo para a garagem de lona onde o motor ronca grave.

— Mas diesel custa caro. E o Pátio tem sede. Dentro de poucas horas, na troca de turno, passa um caminhão-pipa do Consórcio pela alça da Marginal. Dois guardas azuis na escolta. Você ajuda meus homens a tomar o tanque. Em troca, o Javali leva você até a Comporta. Minha palavra. Nunca minto.

Os Cães em volta param de soldar para ouvir sua resposta.

O que você faz?

? Aceita o favor e combina o ataque ao caminhão-pipa -> [[rs_plano_pipa]] {effects: rep caes +1}
? Pede antes para conhecer a garagem e falar com a mecânica do Javali -> [[rs_lua_oficina]]
? Recusa roubar um comboio armado e pede passagem para ir embora -> [[rs_saida_tensa]] {effects: rep caes -1}

@node rs_lua_oficina
@act 2
@illustration ill_13_lua half-top

Sob a lona da garagem, o cheiro de óleo diesel e solda fria é tão forte que quase apaga a poeira do rio. Um caminhão monstruoso, revestido de placas de aço rebitadas sobre a cabine, ocupa metade do espaço. De baixo do eixo traseiro, desliza sobre um carrinho de madeira uma garota de dezenove anos, magra, cabelo curto preso com fio elétrico e uma mancha de graxa atravessando o nariz.

Ela gira uma chave inglesa no indicador e mede você com um sorriso torto.

— Escuta só — dispara, rápido como motor fora de ponto. — Ou você é do Consórcio, e tá mal vestid{o|a} demais pra isso, ou é o rato novo que veio pedir carona pro meu pai. Eu sou a Lua. E esse aqui é o Javali. Olha o barulho da marcha lenta: fino, né?

Ela se levanta, limpa as mãos num estopão encardido e olha de relance para o estrado de Boca-de-Ferro. O deboche some por meio segundo.

— Meu pai oferece sempre o mesmo trato pra quem quer a Represa: ajudar o Pátio a tomar um caminhão-pipa do Consórcio na Marginal, em troca do Javali até a Comporta. Só que ele não contou a outra metade do negócio, contou? — pergunta baixo. — Amanhã à noite chega o Tito Brasa, chefe dos sucateiros do Rodoanel. Traz dez tambores de diesel. E o velho prometeu me entregar pra ele como esposa. Moeda de troca, igual pneu recauchutado.

Ela encosta a chave inglesa no ombro e sustenta o seu olhar.

— Eu não vou casar com aquele porco. Quero sair dessa vala seca, quero ver o mar antes de morrer. Sei abrir cada trava elétrica dos blindados do Consórcio, e sei dirigir melhor que qualquer um aqui. Se você me tirar desse pátio, eu vou com você até a Represa.

O que você decide?

? Promete ajudar Lua e decide encarar Boca-de-Ferro agora mesmo -> [[rs_noiva_confronto]] {effects: codeword +LUA}
? Topa fugir com Lua na moto dela esta noite, antes que o acordo do Rodoanel feche -> [[rs_noiva_fuga]] {effects: rep caes -2}
? Diz que primeiro precisa do caminhão-pipa e chama Lua para o assalto -> [[rs_plano_pipa]] {effects: codeword +LUA; companion +lua}
? Recusa se meter em assunto de família e vai até o estrado falar com Boca-de-Ferro -> [[rs_boca_de_ferro]]

@node rs_noiva_confronto
@act 2

Você atravessa o pátio ao lado de Lua até o estrado de vigas de aço. Quando ela para diante do pai com a chave inglesa na mão direita e a mochila surrada já pronta nas costas, o barulho das marretas, dos esmeris e dos maçaricos morre em cadeia. Só o motor do Javali continua pulsando no fundo da garagem, e o cheiro de graxa quente fica parado no ar.

Boca-de-Ferro olha primeiro para a filha, depois para você. A unha do polegar bate duas vezes na mandíbula de aço rebitado. *Tique. Tique.*

— Acordo é acordo — diz ele, seco, sem levantar a voz. — Dez tambores de diesel. O Pátio precisa rodar. Sem combustível, a gente vira comida de Guarda Azul antes do fim do mês.

— Eu não sou tambor de diesel, pai — rebate Lua, a voz firme apesar do queixo erguido demais. — Escuta só: se eu for pro Rodoanel amanhã, quem vai manter o Javali rodando? O Tito Brasa? Aquele idiota não sabe nem trocar vela sem quebrar o bloco.

Três homens armados dos Cães de Lata descem das pilhas de carros e dão um passo à frente, fechando o arco atrás das suas costas. O cheiro de óleo velho e suor aperta o círculo. Boca-de-Ferro ergue a mão esquerda para segurá-los, os olhos duros cravados nos seus.

— E você? — pergunta, metálico. — Que direito tem de dar palpite na minha casa e na minha palavra?

O que você faz?

? Lembra que ele divide a água igual pra todos e diz que gente não se vende -> [[rs_plano_pipa]] {requires: rep:caes>=1} {effects: companion +lua; rep caes +1; agua +1}
? Propõe uma troca: você e Lua tomam o caminhão-pipa inteiro para pagar a multa a Tito Brasa -> [[rs_plano_pipa]] {effects: companion +lua}
? Saca sua arma diante dos quarenta Cães de Lata para abrir caminho à força -> [[rs_morte_boca]]

@node rs_noiva_fuga
@act 2

Vocês esperam a troca de guarda das duas da manhã, quando os geradores grandes apagam e só restam as brasas vermelhas nos tambores de vigia. Lua empurra uma moto leve de chassi pelado pela rampa de serviço, desviando das poças de óleo até alcançar a beira do leito seco.

— Sobe e segura firme na minha cintura — sussurra ela, chutando o pedal de partida. O motor pega num estalo seco que corta a noite inteira. — Olha o barulho! Agora não tem volta, buscad{or|ora}.

Um holofote acende no alto da muralha de carros e varre a poeira. Gritos explodem atrás de vocês e dois tiros de escopeta levantam faísca no concreto da rampa. Lua joga a moto para dentro do leito do Rio Seco sem ligar o farol, guiando só pelo brilho opaco da lua filtrada pela fumaça. O vento quente chicoteia seu rosto enquanto os faróis dos perseguidores ficam pequenos e perdidos lá atrás.

Só ao amanhecer ela corta o motor sob um viaduto rachado, já perto das cercas externas da Comporta. O calor volta devagar. Vocês dividem o que têm no silêncio da poeira que assenta. Um chiado fino escapa do radinho amassado preso no cinto dela — a frequência da Torre lá na Espinha. {{codeword +LUA; companion +lua; endday}}

— Meu pai nunca vai perdoar isso — diz Lua, limpando o óleo da testa com o dorso da mão e sorrindo de canto. — Mas eu tô livre. E conheço os pontos cegos da Guarda Azul. Pra onde a gente vai?

O que você faz?

? Segue direto com Lua até os muros e filas da Comporta -> [[comporta_chegada]]
? Desce por uma galeria pluvial próxima para evitar os batedores dos Cães -> [[su_de_rio_seco]]
? Sobe a avenida dos arranha-céus atrás do sinal de rádio que chia no cinto de Lua -> [[torre_inicio]]

@node rs_saida_tensa
@act 2

Boca-de-Ferro não altera a expressão quando você recusa. Fica em silêncio por alguns segundos, o olhar fixo no seu, bate a unha uma única vez no aço do queixo e faz um gesto seco para os guardas abaixarem os canos.

— Nunca seguro quem não quer briga — diz ele, metálico. — E nunca minto pra quem tá de saída. Sem o Javali, a Comporta vai moer você na fila antes mesmo do meio-dia. Mas ninguém entra e sai do Pátio de Sucata de graça. Se ainda assim quiser tentar a sorte a pé, paga a passagem e some da minha poeira.

Dois sucateiros armados com chaves de roda acompanham você por entre as tendas de solda até o portão lateral de correntes. O cheiro de graxa queimada, o zumbido dos esmeris e o ronco grave dos motores ainda ficam presos na sua roupa, mas do lado de fora o vento seco do rio já chama de volta. Ali a estrada de terra se divide: à esquerda, a alça alta de concreto sobe rumo às torres do Centro; à direita, uma grade torta escancara a boca escura das galerias subterrâneas.

Um dos vigias estende a mão encardida de óleo, esperando o pagamento em silêncio. Você ainda pode mudar de ideia antes que as correntes pesadas se fechem atrás das suas costas.

O que você faz?

? Entrega 1 porção de água pelo salvo-conduto e sobe a alça rumo ao Centro -> [[ce_de_rio_seco]] {requires: agua>=1} {effects: agua -1}
? Paga 2 cargas aos vigias para sair direto pela galeria subterrânea -> [[su_de_rio_seco]] {requires: cargas>=2} {effects: cargas -2}
? Empurra o guarda da tranca e dispara pela alça do Centro debaixo de pedradas e tiros de aviso -> [[ce_de_rio_seco]] {effects: vigor -2; rep caes -1}
? Volta atrás e aceita ajudar os Cães de Lata no assalto ao caminhão-pipa -> [[rs_plano_pipa]]
