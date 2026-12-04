// ATO IV · O QUE CORRE DEBAIXO — Ruth Okada e a reunião dos aliados

@node ga_ruth_encontro
@act 4
@day
@illustration ill_25_ruth half-top

O Distrito Queimado dorme de olhos abertos. Sob as vigas de um galpão de tinta descascada, quarenta pessoas se amontoam em colchonetes de espuma cinza, tossindo baixo. O chão de cimento é manchado de amarelo e roxo onde a água suja secou, e o ar carrega aquele cheiro químico doce que parece nunca sair da roupa. A noite fechou lá fora; o dia terminou na corrida. {{endday}}

Dois vigias de rosto manchado barram sua passagem com canos de ferro, mas uma mulher de cinquenta e oito anos levanta a mão de dentro de uma tenda de lona. É Ruth Okada. Ela tem a pele dos antebraços marcada por placas escuras da contaminação, um avental de oficina sobre a camisa limpa e o olhar exausto de quem faz contas o tempo inteiro. Antes de falar com você, ajeita o pano úmido na testa de uma menina que arde em febre.

— Outro recado da Represa? — A voz dela é seca, precisa, medida em milímetros. — Se Helena mandou você com proposta de realocação, pode dar meia-volta. Meus doentes não aguentam nem o caminhão até a Comporta.

Ela cruza os braços. Ao redor, os vigias apertam os canos. Você tem poucos segundos para provar que não trabalha para o Consórcio e que Cinzel está a caminho da Garganta com dinamite.

? Fala o nome da senha e diz que veio pelos túneis à procura dela -> [[ga_ruth_confia]] {requires: codeword:RUTH}
? Estende a Planta 7 dobrada e aponta o corte técnico da Garganta -> [[ga_ruth_confia]] {requires: codeword:PLANTA}
? Entrega o antibiótico do Hospital São Lázaro para a enfermaria dos Queimados -> [[ga_ruth_confia]] {requires: codeword:ANTIBIOTICO} {effects: codeword -ANTIBIOTICO; rep queimados +1}
? Tenta convencê-la apenas com o que viu na Casa de Máquinas -> [[ga_ruth_desconfia]]

@node ga_ruth_confia
@act 4

O rosto de Ruth não se ilumina — há vinte anos ninguém se ilumina no Distrito Queimado —, mas os ombros dela descem dois centímetros. Ela examina a prova em silêncio, depois limpa as mãos no avental e faz um gesto seco para os vigias baixarem os canos.

— Sete bar de pressão estática no fundo — murmura ela, mais para si mesma do que para você. — Eu desenhei aquele poço para dar água a dois milhões de pessoas. Quando o Consórcio lacrou a boca com concreto, disse que era medida de segurança. Se Cinzel explodir os anéis superiores, o aquífero sela para sempre.

Ela entra na tenda e volta com uma peça pesada de ferro fundido, quase do tamanho do seu antebraço, com o bocal quadrado gasto de uso. Coloca-a nas suas mãos. É a chave da válvula-mestra. {{codeword +CONFIANCA_RUTH; rep queimados +2; item +chave_da_valvula}}

— Eu vou descer com você até o primeiro patamar, mas minhas pernas já não aguentam novecentos metros de escada — diz Ruth, medindo o pulso de um rapaz deitado ao lado. — E mesmo que a gente abra a válvula lá embaixo, água parada no fundo do poço não salva ninguém. Sem bomba, sem gente para segurar a Guarda Azul lá em cima, Cinzel mata nós dois e fecha o buraco antes do amanhecer.

Ela olha para o céu de fumaça pela fresta do telhado.

— Você fez amigos na Caldeira ou veio sozinh{o|a}?

? Reúne no pátio os aliados que conseguiu pelo caminho -> [[ga_conselho_aliados]]
? Diz que não há tempo para esperar reforços e segue direto para a boca da Garganta -> [[ga_boca_garganta]]

@node ga_ruth_desconfia
@act 4

Ruth ouve o seu relato sobre a Operação Arca e a régua de nível quase seca na Represa sem piscar. Quando você termina, ela não diz que você mente; diz coisa pior.

— Tudo o que você falou faz sentido técnico — responde, enxugando a mão num pano cinza. — E é exatamente o tipo de verdade pela metade que Helena usa para descobrir onde eu escondo a chave da válvula. Já perdi três dos meus por acreditar em cara assustada.

Os vigias dão um passo à frente, batendo a ponta dos canos de ferro no cimento manchado de enxofre. O cheiro químico doce parece mais forte com a porta do galpão encostada, misturado ao vapor morno da panela onde alguém ferve água suja para limpar curativos. Você olha para a menina com febre no canto do galpão, depois para os olhos cansados de Ruth, onde ainda sobra um resto de engenheira acostumada a calcular perdas. Sem uma credencial de fora, só existe um jeito de comprar confiança no Distrito Queimado: pagar antes de pedir, e aceitar que ela vai descer de olho nas suas costas.

? Entrega duas porções do seu cantil para a enfermaria e mostra as mãos vazias -> [[ga_conselho_aliados]] {requires: agua>=2} {effects: agua -2; codeword +CONFIANCA_RUTH; item +chave_da_valvula; rep queimados +1}
? Entrega quatro cargas de pilha para os geradores dos doentes -> [[ga_conselho_aliados]] {requires: cargas>=4} {effects: cargas -4; codeword +CONFIANCA_RUTH; item +chave_da_valvula; rep queimados +1}
? Encara Ruth sem baixar os olhos e jura pela sua vila que vai descer sozinh{o|a} se precisar -> [[ga_conselho_aliados]] {effects: vigor -1}

@node ga_conselho_aliados
@act 4

O pátio atrás do galpão fede a enxofre frio e ferro molhado. Dos telhados altos, um vigia dos Queimados avisa por assobio que poeira de caminhões pesados já sobe na alça da via expressa — é o comboio de demolição saindo da Comporta. Você tem talvez meia hora antes que a Guarda Azul cerque o quarteirão.

Ruth apoia uma planta rasgada sobre um tambor de óleo e ilumina o papel com uma lamparina de querosene.

— A Garganta tem escada de serviço até o fundo, mas a bomba principal foi arrancada pelo Consórcio — explica ela, batendo a ponta do lápis no desenho. — Se a gente abrir o registro e não tiver energia, gente na rua ou outro caminho para descer, Cinzel transforma aquele poço num túmulo. Quem você consegue chamar agora?

Você olha para o escuro da Caldeira, onde cada grupo que cruzou o seu caminho está a poucos quilômetros de distância. Ao longe, o reflexo azulado dos holofotes da Comporta já tinge a nuvem baixa de fumaça. Cada recado enviado toma minutos preciosos que aproximam a dinamite da escotilha, mas descer sem cobertura pode entregar a cidade inteira de mãos atadas ao Capitão Cinzel. Nos galpões ao redor, os Queimados já amarram panos molhados no rosto e distribuem barras de ferro; ninguém pergunta se vai sobreviver, só onde ficar.

? Manda sinal de fumaça para o Pátio de Sucata chamar os Cães de Lata -> [[ga_aliados_caes]] {requires: codeword:MOTOR & !codeword:FORCA_BOMBAS}
? Envia um corredor até a Catedral Seca chamar Irmã Cândida e os fiéis -> [[ga_aliados_igreja]] {requires: codeword:CANDIDA & !codeword:MULTIDAO}
? Bate no tubo de esgoto o código combinado com Mosca e os Toupeiras -> [[ga_aliados_toupeiras]] {requires: codeword:MOSCA & !codeword:TUNEL_LATERAL}
? Liga o rádio na frequência da Torre para acionar Faísca -> [[ga_aliados_faisca]] {requires: codeword:FAISCA & !codeword:RADIO_LIVRE}
? Encerra a espera e segue com Ruth para a boca da Garganta -> [[ga_boca_garganta]]

@node ga_aliados_caes
@act 4

Você ouve os Cães de Lata antes de vê-los: três caminhões sem escapamento rasgando a avenida a toda velocidade, faróis amarelos furando a poeira química. Quando freiam no pátio do galpão, o cheiro de graxa quente e diesel quase vence o cheiro doce dos tanques.

Boca-de-Ferro salta da cabine primeiro. A luz da lamparina bate na mandíbula de aço rebitada. Ele cospe de lado, olha para os doentes de Ruth e depois para você.

— Palavra dada — diz, com aquela voz metálica que não desperdiça sílaba. — Trouxemos dois geradores de caminhão-pipa e cabo grosso. Se tem água lá embaixo, a gente puxa.

Da caçamba do segundo caminhão pula Lua, limpando graxa da testa com o dorso da mão e girando uma chave inglesa nos dedos.

— Sabia que você não ia morrer no primeiro viaduto — provoca ela, sorrindo de canto. — Os azuis vêm vindo pela avenida? Ótimo. Eu adoro barulho de lataria amassando.

Com os Cães de Lata montando os geradores ao lado do poço e bloqueando a rua com chapas soldadas e carcaças de caminhonete, o pátio inteiro muda de som: o silêncio doente dos galpões dá lugar ao ronco firme de motores prontos para trabalhar. Você ganha energia para as bombas e cobertura pesada na superfície. {{codeword +FORCA_BOMBAS; rep caes +1}}

? Volta ao tambor de Ruth para acionar outros aliados -> [[ga_conselho_aliados]]
? Segue direto com Ruth para a boca da Garganta -> [[ga_boca_garganta]]

@node ga_aliados_igreja
@act 4

Eles chegam sem motor e sem grito, como um rio de gente andando no escuro. Primeiro vinte, depois sessenta, depois mais de cem pessoas vindas das bandas da Catedral Seca, carregando galões vazios, baldes amassados e lamparinas de latinha. O som das sandálias no asfalto manchado parece chuva antes de cair.

À frente vem Irmã Cândida. Ela não usa mais o véu de Abdias, e as cicatrizes antigas nas costas das mãos brilham quando ela segura a lanterna. A voz dela é baixa, mas ninguém interrompe quando fala.

— Contamos sobre as cisternas debaixo do altar — diz ela, parando diante de você. — Metade da igreja veio atrás da verdade. Se o Consórcio quiser passar pelos galpões para dinamitar o poço, vai ter que passar por cima da cidade inteira acordada.

Ruth observa a multidão se espalhando pelas entradas do Distrito Queimado e solta um suspiro curto, quase incrédulo. Um senhor de camisa rasgada oferece o próprio lenço úmido a um vigia dos Queimados, sem se afastar das manchas na pele dele. Pela primeira vez em vinte anos, a Guarda Azul não vai lutar contra um bando escondido no escuro, mas contra uma rua cheia de testemunhas que já perderam o medo de morrer de sede. {{codeword +MULTIDAO; rep igreja +1}}

? Volta ao tambor de Ruth para acionar outros aliados -> [[ga_conselho_aliados]]
? Segue direto com Ruth para a boca da Garganta -> [[ga_boca_garganta]]

@node ga_aliados_toupeiras
@act 4

Dez minutos depois da sua batida no tubo, uma tampa de inspeção no canto do galpão se ergue com um rangido agudo. Primeiro sai um molho de chaves que não abrem nada, balançando no escuro; depois sai a cabeça magra de Mosca, suja de fuligem até as orelhas.

— Ô, maravilha — cochicha ele, saltando para fora seguido por cinco Toupeiras armados com pés-de-cabra e lanternas vermelhas. — Eu falo pra esse pessoal que a gente não faz caridade, e onde é que eu venho parar? No meio do cheiro de bolo podre do Queimado!

Ele para de rir quando vê os mapas de Ruth sobre o tambor e puxa uma chave torta do molho para apontar uma linha pontilhada perto da margem do desenho.

— Esse poço tem um duto de respiro lateral que sai na altura dos quatrocentos metros — diz, baixando a voz pela primeira vez. — A Guarda Azul nunca soube dele porque desabou em parte nos Dias de Sal. Meus rapazes já limparam a passagem. Se Cinzel desceu pela escada principal, você consegue cair atrás da equipe dele sem tomar tiro de cima.

Ruth confirma com a cabeça, surpresa. O atalho dos Toupeiras pode salvar sua pele lá embaixo. {{codeword +TUNEL_LATERAL; rep toupeiras +1}}

? Volta ao tambor de Ruth para acionar outros aliados -> [[ga_conselho_aliados]]
? Segue direto com Ruth para a boca da Garganta -> [[ga_boca_garganta]]

@node ga_aliados_faisca
@act 4
@style typewriter

O chiado toma conta do alto-falante por três segundos antes da voz jovem estalar com clareza impressionante, imitando o ritmo cadenciado de uma locutora de rádio de antes da Virada.

— Alô, Caldeira. Aqui é a Rádio Última Hora, transmitindo direto da Torre em potência máxima. Se você tem pilha no radinho, aumenta o volume e chama o vizinho.

— A Represa do Anjo está seca. Quatro por cento. O Consórcio está enchendo caminhões na Operação Arca para fugir para o litoral enquanto a gente morre de sede. Mas tem água limpa correndo debaixo do Distrito Queimado. Eles vão tentar explodir o poço hoje à noite.

— Repetindo: Distrito Queimado, galpão sete. Quem tiver perna, galão ou coragem, aparece agora. A água não tem dono. Aqui é a Faísca, e eu não vou desligar esse transmissor enquanto a válvula não abrir.

O rádio volta ao chiado suave, mas você já sente a diferença no ar lá fora. Em dezenas de janelas mortas dos prédios ao redor, pontos minúsculos de luz começam a se acender, e o som distante de portas de aço subindo ecoa pelas avenidas vazias. A cidade inteira acordou antes da hora — e agora sabe exatamente para onde correr. {{codeword +RADIO_LIVRE; rep feira +1}}

? Volta ao tambor de Ruth para acionar outros aliados -> [[ga_conselho_aliados]]
? Segue direto com Ruth para a boca da Garganta -> [[ga_boca_garganta]]

@node ga_boca_garganta
@act 4

O galpão sete fica nos fundos da antiga estação de tratamento, escondido atrás de três tanques de aço tombados. No centro do piso, sob montes de entulho e chapas de zinco, há uma escotilha circular de dois metros de diâmetro, selada com parafusos grossos pintados de azul desbotado — a marca antiga do Consórcio.

Ruth gira a alavanca de descompressão que só ela sabe destravar. Um sopro de ar diferente sobe do buraco: não tem cheiro de enxofre, nem poeira, nem fumaça. É ar frio e úmido. Faz tanto tempo que você não sente frio que a pele dos braços arrepia na hora.

Lá fora, um estampido seco sacode as telhas: os primeiros caminhões da Guarda Azul romperam o portão do Distrito Queimado. A equipe de demolição de Cinzel já está no perímetro — ou pior, já entrou pelo acesso secundário da barragem de serviço.

— Eu seguro a escotilha aberta o máximo que der — diz Ruth, entregando a você um rolo de fita isolante, conferindo a manivela da sua lanterna e ajustando o pano sobre a própria boca. — Novecentos metros até o fundo. A cada cem metros o ar esfria dois graus. Se ouvir barulho de água correndo, não pare, e não deixe Cinzel fechar os ramais antes de você chegar na roda.

? Aguarda um instante pelo ronco conhecido do caminhão de Lua chegando ao portão -> [[ga_aliados_caes]] {requires: codeword:LUA & !codeword:FORCA_BOMBAS}
? Aguarda o sinal dos fiéis das cisternas tomando a rua lá fora -> [[ga_aliados_igreja]] {requires: codeword:CISTERNA & !codeword:MULTIDAO}
? Desce pela escada em espiral principal da Garganta -> [[ga_descida_espiral]]
? Entra pelo duto lateral aberto pelos Toupeiras para flanquear Cinzel -> [[ga_patamar_escuro]] {requires: codeword:TUNEL_LATERAL}
