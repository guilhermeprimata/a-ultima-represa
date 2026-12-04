@node v_damiao_oficina
@act 1

A oficina de Damião fica no antigo banheiro masculino da estação, onde os azulejos quebrados seguram um cheiro antigo de vela e graxa fria. As vozes baixas das plataformas chegam ali como água correndo longe — um engano que faz a garganta secar só de lembrar.

Damião está agachado sobre o filtro aberto. A membrana de osmose parece uma tripa de plástico cinzento rasgada de ponta a ponta. Ele tem os olhos vermelhos de quem não dormiu e as unhas pretas de óleo. Ao lado dele, meio escondida atrás de um latão de ferramentas, uma mochila já está estufada e fechada.

— Não vem me olhar com essa cara — diz ele antes mesmo de você abrir a boca, girando uma chave de fenda entre os dedos. — Pressão residual, entendeu? A bomba deu golpe de aríete, a borracha tinha vinte anos, não existe solda pra polímero ressecado. Eu fiz o que dava.

Ele enxuga o suor da testa com o dorso do punho e desvia o olhar para a mochila atrás do latão. Há um cano de ferro achatado na bancada, enrolado com fita isolante no cabo, e um caderno aberto com croquis dos túneis de serviço.

— Você vai mesmo subir pra Represa? — pergunta, a voz baixando um tom, mais defensiva. — Se descer pela Linha Morta, os trilhos da direita têm um carrinho de manutenção travado perto da curva do viaduto velho. Se a alavanca não tiver apodrecido, poupa quase um dia inteiro de caminhada.

Ele hesita, morde o lábio rachado e empurra o cano de ferro na sua direção. — Toma. Sua faca serve pra descascar fio, não pra rato daquele tamanho.

{{weapon facao}}

Você olha para a mochila pronta atrás do latão. Ele não está arrumando a oficina; está se preparando para sumir quando a vila dormir.

? Confrontar Damião sobre a mochila escondida -> [[v_vo_despedida]] {effects: cargas +1}
? Deixar passar e ir ver Nino na plataforma antes de sair -> [[v_nino_plataforma]]
? Agradecer pelo aviso dos trilhos e ir ao guichê pegar o equipamento extra -> [[v_vo_despedida]]

@node v_nino_plataforma
@act 1
@illustration ill_05_nino half-top

Na plataforma norte, as lonas esticadas entre os pilares criam quartos sem parede, iluminados por tocos de vela que deixam o ar espesso de cera. O eco das vozes baixas da vila morre perto da cortina xadrez que separa o canto de vocês do resto da estação.

Nino está deitado sobre o colchão fino, com um pano úmido na testa que já esquentou. A respiração dele assobia de leve. Na parede de concreto ao lado do colchão, coberta de rabiscos de carvão, há uma frota inteira de foguetes apontando para o teto soterrado. Ele desenhou mais um ontem à noite, maior que os outros, com uma janela redonda e duas figuras pequenas dentro.

Quando você se agacha, ele abre os olhos turvos de febre. Os lábios estão brancos nas bordas.

— Você vai buscar água azul? — sussurra.

Você acena. Ele enfia a mão fina debaixo do travesseiro e puxa uma folha dobrada em quatro, arrancada de um velho caderno de contabilidade. Na dobra, um foguete riscado com o último resto de caneta azul que Vó Benedita deu a ele no inverno.

— Leva. Pra lembrar do caminho de volta. — Ele segura o seu pulso com dedos quentes demais. — Promete que volta antes do meu desenho acabar?

O médico da vila morreu há três anos. Você sabe que febre assim não espera sete dias sem remédio, mas mentir para uma criança com sede pesa diferente de mentir para um adulto. Você guarda a folha dobrada no bolso da mochila.

? Prometer de verdade, olhando nos olhos dele -> [[v_vo_despedida]] {effects: codeword +PROMESSA}
? Deixar um dos seus remédios escondido com ele e sair sem prometer nada -> [[v_vo_despedida]] {requires: remedios>=1} {effects: remedios -1; estrela +1}
? Dizer apenas que vai tentar e correr para o armário de Seu Ezequiel -> [[v_armario_ezequiel]]

@node v_armario_ezequiel
@act 1

O armário de Seu Ezequiel fica no fundo da sala de máquinas desativada, onde o cheiro de vela não chega e o ar tem gosto de ferrugem antiga. Ninguém abriu aquele cadeado desde que o velho morreu de tosse seca no inverno passado. Diziam que ele falava sozinho à noite, repetindo códigos de portão e nomes de reservatório.

Você enfia a ponta da faca na trava enferrujada e faz alavanca. O metal geme alto demais no silêncio do corredor; o eco corre pelos azulejos e morre longe. No segundo empurrão, o ferrolho cede com um estalo seco.

Lá dentro não há comida nem água. Há uma escova de dentes sem cerdas, uma foto desbotada de um muro alto demais para ser verdade e, dobrado com cuidado militar no fundo, um uniforme completo da Guarda Azul do Consórcio. O tecido está rasgado no ombro esquerdo e manchado de óleo na barra, mas o azul ainda grita no meio da poeira cinzenta. No bolso do peito, costurada pelo avesso, há uma etiqueta com um número de matrícula e uma palavra escrita a caneta: **EZEQUIEL**.

Você sente o peso do pano entre os dedos. Vestir isso perto de quem odeia o Consórcio é pedir uma facada nas costas; vestir isso perto da Comporta pode ser a diferença entre passar pelo portão ou virar alvo.

{{item +uniforme_azul; codeword +EZEQUIEL}}

Passos arrastados param na porta da sala. Uma lamparina recorta a sombra curva de Vó Benedita contra a parede.

— Achei que ia demorar mais pra alguém ter estômago de mexer nas coisas do velho — diz ela, sem entrar. — Fecha isso e vem ao guichê. Você não vai sair daqui só com coragem e um mapa.

? Seguir Vó Benedita até o guichê -> [[v_vo_despedida]]
? Guardar o uniforme na mochila e descer direto para a Linha Morta sem olhar para trás -> [[lm_entrada]]

@node v_vo_despedida
@act 1
@illustration ill_04_vo_benedita half-top

No guichê de bilhetes, o vidro rachado divide o rosto de Vó Benedita em duas metades que nunca se alinham direito. A lamparina chia baixinho sobre o balcão, e o cheiro de querosene se mistura ao de vela derretida que toma a estação inteira. Os três galões azuis continuam lá atrás, no chão, como três bichos mansos que todo mundo finge não contar.

— Antes que você banque o herói ou a mártir — diz ela, empurrando uma caixa de papelão pardo pelo vão do guichê —, escolhe uma coisa. Só uma. A mochila não aguenta peso de quem quer salvar o mundo inteiro, e a vila precisa do resto se você não voltar.

Dentro da caixa há três objetos limpos demais para o lugar onde vocês vivem. Uma máscara de gás com filtro trocado há pouco tempo, boa para o ar podre das galerias e para a Chuva Ferrugem. Uma bolsinha de lona com duas doses extras de remédio e gaze limpa. E um estilingue de borracha cirúrgica amarrado a um saco com dez pedras lisas de trilho — arma de quem prefere derrubar antes de ser ouvido.

Vó Benedita apoia os cotovelos no balcão. As rugas ao redor dos olhos não amolecem.

— Não faz negócio com quem oferece água de graça. Água de graça ou tem veneno ou tem dono. E se ouvir o Sino lá no Viaduto, abaixa a mão antes de pensar.

Ela apaga a lamparina com um sopro curto, deixando só a luz pálida das velas da plataforma.

? Pegar a máscara de gás -> [[v_saida_vila]] {effects: item +mascara_de_gas}
? Pegar o kit médico com duas doses extras de remédio -> [[v_saida_vila]] {effects: item +kit_medico; remedios +2}
? Pegar o estilingue com dez pedras -> [[v_saida_vila]] {effects: item +estilingue}

@node v_saida_vila
@act 1

Você ajusta as alças da mochila até os ombros reclamarem o mesmo de sempre. Na plataforma, algumas pessoas fingem remendar lona ou mexer em panela vazia para não olhar na sua direção. Despedida longa dá azar, e a Vila Paraíso já gastou a sorte dela toda quando o teto da estação aguentou os Dias de Sal.

O silêncio debaixo da terra tem peso próprio: eco de vozes baixas, um chiado distante de vela morrendo, o arrastar de uma sandália no concreto. Lá em cima, pelas frestas da saída de emergência bloqueada por vigas, a luz começou a perder o branco cego do meio-dia e ganhou o laranja sujo do entardecer. A Caldeira está esfriando o suficiente para não fritar quem anda a céu aberto.

Diante de você existem dois caminhos para alcançar o Viaduto das Almas, onde fica a Feira e onde ainda chegam notícias da Represa.

O túnel da Linha Morta desce para o norte, engolido pela escuridão total. Você conhece o chão de brita e os dormentes podres desde criança, mas ninguém atravessa aquele trecho sem encontrar os ratos grandes ou o pedágio dos Toupeiras. A outra saída é a escadaria de concreto que leva à avenida lá em cima: menos claustrofobia e caminho mais curto em linha reta, mas o céu aberto não esconde ninguém de saqueadores nem do tempo virando.

Você prende a lanterna de dínamo no cinto e sente o mapa da Vó dobrado contra o peito.

? Descer pelos trilhos escuros da Linha Morta -> [[lm_entrada]]
? Subir pela escadaria de emergência para a superfície ao entardecer -> [[sup_escadaria]]
