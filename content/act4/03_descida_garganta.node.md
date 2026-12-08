// ATO IV · O QUE CORRE DEBAIXO — A descida da Garganta

@node ga_descida_espiral
@act 4
@illustration ill_26_garganta half-top

A escada em espiral abraça a parede interna do poço como uma vértebra de ferro que não termina nunca. Aos cem metros de profundidade, o cheiro químico doce do Distrito Queimado desaparece. Aos duzentos, a sua respiração começa a soltar fumaça branca na luz da lanterna. É frio — um frio limpo, úmido, que você nunca sentiu em vinte anos de Caldeira.

Gotas de condensação escorrem pelos corrimãos e pingam no abismo, demorando segundos inteiros antes de devolver um estalo seco lá embaixo. E, bem no fundo do silêncio, há um som grave e contínuo que vibra nas solas das botas: água correndo livre na rocha viva.

No patamar dos quatrocentos metros, o feixe da lanterna revela um problema. A umidade de duas décadas comeu os parafusos de um lance inteiro da escada; três degraus sumiram no escuro, deixando um vão de dois metros sobre o nada, com pontas de ferro retorcidas apontando para baixo como costelas quebradas. Quando você chuta uma pedrinha solta para medir a queda, o som dela batendo lá embaixo demora tanto para voltar que o estômago encolhe. Pela lateral do poço corre um anel externo de manutenção — uma passagem longa, estreita e abafada que contorna o buraco sem exigir salto, mas que dobra o esforço da descida. Lá embaixo, muito abaixo, brilham lanternas de trabalho azuladas: a equipe de demolição da Guarda Azul já está instalando cargas nos anéis de concreto.

? Toma impulso no patamar molhado e salta o vão até o lance firme -> [[ga_salto_ferrugem]]
? Desce devagar agarrad{o|a} ao tubo lateral de aço, cortando as mãos na ferrugem -> [[ga_patamar_escuro]] {effects: vigor -3}
? Contorna o vão pelo anel externo de manutenção e bebe um gole do cantil para vencer o desvio mais longo -> [[ga_patamar_escuro]] {requires: agua>=1} {effects: agua -1}

@node ga_salto_ferrugem
@act 4

Você firma a bota na grade escorregadia, mede o vazio iluminado só pelo zumbido da lanterna e salta. O ar gelado corta o rosto por um segundo que parece comprido demais; abaixo dos seus pés, o rugido da água corre no escuro como um aviso. Seus dedos buscam o corrimão oposto enquanto a grade de chegada geme sob o impacto do seu peso, ameaçando ceder sob a ferrugem antiga. Teste a sua **PERÍCIA**.

@test skill pass=[[ga_patamar_escuro]] fail=[[morte_queda_garganta]]

@node ga_patamar_escuro
@act 4

Aos setecentos metros, o frio entra pelos ossos e o barulho da água lá embaixo já lembra um trem passando atrás de uma parede grossa. A descida desemboca numa passarela circular de concreto molhado que rodeia o tubo central da Garganta.

Três lanternas brancas cortam a escuridão do outro lado do anel. Dois homens de uniforme azul impecável prendem blocos pardos de dinamite nos pilares de sustentação, ligando fios vermelhos e azuis a uma caixa de relógio presa no corrimão. Um deles confere o mostrador sob a luz fria e murmura que o Capitão Cinzel já desceu até a válvula-mestra.

Se você deixar essas cargas intactas, o poço inteiro desaba em minutos e enterra o aquífero sob mil toneladas de concreto. O vapor frio da sua respiração se mistura ao cheiro de graxa de detonador e borracha queimada. Um dos guardas estala os dedos para espantar o frio, encostando o bastão de aço no corrimão molhado. Pela borda externa da passarela, quase fora do facho das lanternas, há um corredor estreito de sombra molhada que leva direto ao pilar do detonador — curto o bastante para tentar um bote desesperado à queima-roupa, embora impossível de atravessar sem levar pancada. Você mede a distância, o piso liso e o que carrega antes de dar o primeiro passo.

? Aproveita o ângulo do duto lateral dos Toupeiras para derrubar o guarda da caixa antes que reaja -> [[ga_fios_dinamite]] {requires: codeword:TUNEL_LATERAL} {effects: vigor -1}
? Deixa Pirata avançar no escuro sobre o sapador mais próximo enquanto você corta o caminho do outro -> [[ga_fios_dinamite]] {requires: companion:pirata} {effects: vigor -1}
? Dispara contra a lanterna da bancada para cegar os dois e avançar na confusão -> [[ga_fios_dinamite]] {requires: municao>=1} {effects: municao -1; vigor -2}
? Avança pela passarela molhada com a arma em punho para enfrentar o sapador de frente -> [[ga_emboscada_demolicao]]
? Corre rente ao corrimão externo e se joga direto sobre a caixa de detonação, aguentando uma pancada de bastão antes de empurrar o sapador para o escuro -> [[ga_fios_dinamite]] {effects: vigor -4}

@node ga_emboscada_demolicao
@act 4

Sua bota escorrega numa poça de condensação e o eco metálico entrega a sua chegada. Um dos sapadores joga a chave de fenda no chão e saca o bastão de aço da Guarda Azul, bloqueando o acesso à caixa de detonação enquanto o outro corre escada abaixo gritando pelo Capitão.

A passarela tem menos de dois metros de largura e o corrimão atrás de você está solto. O frio transforma cada golpe numa pancada seca que reverbera pelo poço inteiro. Atrás do ombro do guarda, o ponteiro da caixa de relógio segue avançando em estalos curtos. Se a briga apertar, ainda dá para mergulhar por baixo do braço armado dele, levando uma pancada nas costas para alcançar a caixa antes do zero — mas sem um segundo sequer para estudar os fios com calma.

@combat SAPADOR DA GUARDA AZUL per=8 vig=9 dmg=2 win=[[ga_fios_dinamite]] flee=[[ga_desarme_risco]] fleecost=3

@node ga_fios_dinamite
@act 4

Com o caminho aberto até o pilar — o sapador derrubado contra a grade ou perdido na escuridão do anel —, você corre até a caixa de detonação presa ao concreto molhado. O tique-taque mecânico é seco, regular, quase educado no meio do rugido abafado da água lá embaixo. Quatro bananas de dinamite estão coladas em anel ao redor do duto principal, ligadas por dois fios — um vermelho, um azul — que suam gotículas geladas.

O ponteiro de latão está a menos de duas marcas do zero. A cada estalo da engrenagem, o eco devolve o som como se houvesse um segundo relógio escondido nas paredes molhadas do poço. Se você arrancar a caixa com as cargas ainda coladas aos pilares de sustentação, o pino de segurança fecha e sela a Garganta para sempre, esmagando você junto com a água. No escuro, restam duas saídas sem mapa nem instrução: cortar o fio certo antes do zero ou desprender as bananas da pedra úmida e jogar o feixe inteiro no duto de escoamento lateral antes que exploda — aguentando o clarão e o deslocamento de ar na passarela. Lá embaixo, dos últimos duzentos metros de escada, sobe o som abafado de passos pesados: Cinzel já sabe que alguém entrou no poço. Você segura a lâmina junto aos fios e sente os dedos duros de frio.

? Segue a instrução técnica de Ruth sobre o aterramento dos pilares para neutralizar o circuito -> [[ga_camara_valvula]] {requires: codeword:CONFIANCA_RUTH} {effects: codeword +BOMBAS_DESARMADAS}
? Confere na Planta 7 a fiação de aterramento dos pilares do poço para isolar o fio neutro -> [[ga_camara_valvula]] {requires: codeword:PLANTA} {effects: codeword +BOMBAS_DESARMADAS}
? Aplica o truque de curto em relé do Consórcio que aprendeu observando a oficina de Damião -> [[ga_camara_valvula]] {requires: codeword:DAMIAO} {effects: codeword +BOMBAS_DESARMADAS}
? Corta o fio azul do temporizador à mão livre, confiando na firmeza dos dedos -> [[ga_desarme_risco]]
? Arranca as bananas de dinamite da pedra úmida e arremessa o feixe inteiro no duto de escoamento lateral antes do zero, aguentando o clarão e os estilhaços -> [[ga_camara_valvula]] {effects: vigor -4; estrela -1}

@node ga_desarme_risco
@act 4

Diante da caixa de detonação presa ao pilar, não sobra tempo para plano nem cálculo: o mostrador mecânico está a duas marcas do zero, entre um fio vermelho e um azul que suam gotículas geladas. Você encosta o gume no fio azul, onde a capa plástica parece mais tensa. A gota de suor que escorre da sua testa queima como brasa no ar frio do poço. O ponteiro de latão dá mais um estalo seco. Você prende a respiração e fecha a mão sobre a lâmina. Teste a sua **PERÍCIA**.

@test skill pass=[[ga_camara_valvula]] fail=[[morte_dinamite]]

@node morte_queda_garganta
@act 4
@death

A sola da bota encontra a grade de chegada, mas o ferro podre de vinte anos de umidade cede com um estalo seco. Seus dedos ainda raspam o corrimão molhado, arrancando duas unhas na ferrugem, antes de o corpo escorregar para o centro do poço.

A queda de quinhentos metros no escuro gelado é silenciosa demais. Só o vento frio sobe contra o seu rosto e, no último instante, o som limpo da água correndo lá embaixo fica alto como um trovão que você nunca vai beber.

Sua aventura termina aqui.

@node morte_dinamite
@act 4
@death

O fio parte com um estalo leve — o fio errado. O ponteiro de latão não volta; salta direto para o zero e fecha o circuito com uma faísca azulada.

A explosão não tem espaço para fugir no túnel estreito. A onda de choque dobra a passarela de ferro contra a parede e derruba mil toneladas de concreto sobre o poço. A Garganta fecha para sempre, e o último som que o aquífero ouve é o silêncio voltando à pedra.

Sua aventura termina aqui.
