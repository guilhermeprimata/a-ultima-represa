// ATO II · ROTA SUBTERRÂNEA · Hospital São Lázaro e Dr. Hilário Bento
// Sentido dominante: álcool, desinfetante, silêncio clínico.

@node su_hospital_entrada
@act 2
@illustration ill_18_hospital half-top

O cheiro chega antes das portas: álcool setenta, desinfetante de pinho e um silêncio que não combina com a Caldeira. Você sobe a rampa de serviço até o terceiro andar do Hospital São Lázaro, o único que ainda tem lâmpadas fluorescentes acesas. Um gerador ronca baixo em algum lugar abaixo do piso, como um bicho doméstico.

O corredor é branco demais. Não há poeira nos rodapés, nem marca de bota no linóleo encerado. Até o seu próprio casaco parece uma ofensa ali dentro.

Um homem sai de uma sala lateral fechando um bloco de anotações. Usa jaleco de algodão passado a ferro, óculos de aro fino e sapatos pretos engraxados. Ele olha para a sua mochila, depois para o pó seco nos seus cílios, sem julgar.

— Boa noite — diz, com a calma de quem atende por ordem de chegada. — Doutor Hilário Bento. Se subiu pelas galerias, não veio passear. Febre na família ou infecção de corte?

Ele aponta com a caneta para a porta aberta do consultório. Lá dentro, uma pequena geladeira portátil zumbe no canto, e pela tampa de vidro você vê fileiras de ampolas lacradas. Antibiótico. O tipo que já não existe em nenhuma feira da cidade.

— Tenho o que você procura — continua Hilário, ajeitando o punho do jaleco. — Trabalho com acordos honestos, sem gritaria e sem desconforto desnecessário. Podemos conversar sentados, se quiser.

Mais adiante no corredor, uma porta metálica marcada com uma cruz desbotada está encostada. Por trás dela vem o clique seco de uma fechadura antiga.

? Entrar no consultório e ouvir o preço do doutor -> [[su_hospital_consultorio]]
? Fingir que vai esperar no banco e espiar a porta da farmácia nos fundos -> [[su_hospital_farmacia]]
? Recusar o cheiro de álcool limpo demais e voltar às galerias -> [[su_galeria_principal]] {effects: vigor -1}

@node su_hospital_consultorio
@act 2

O consultório tem cheiro de gaze nova e água sanitária. No centro, uma cadeira de exames reclinável, forrada de vinil azul-claro, brilha sob o foco cirúrgico. Doutor Hilário lava as mãos numa pia de inox que realmente jorra água de um reservatório acoplado, enxuga cada dedo com papel-toalha e só então se senta diante de você.

— Antibiótico de amplo espectro — diz ele, batendo de leve com a caneta no vidro da geladeira. — Três doses. Salvam uma criança com febre alta em quarenta e oito horas. O problema, como você sabe, é que a cadeia de reposição acabou há vinte anos. Eu mantenho esta clínica funcionando com o que recebo em troca.

Ele abre um prontuário em branco e sorri com delicadeza.

— Aceito oito cargas, se tiver. A maioria não tem. Para quem vem de mãos vazias, proponho um procedimento simples: uma extração controlada de medula e sangue, ou um pequeno enxerto de pele da coxa. Nada que impeça você de caminhar hoje mesmo. Só um déficit de vigor, perfeitamente administrável.

Você olha para as bandejas de aço inoxidável sobre o carrinho. Nenhum instrumento tem mancha.

— Faço com anestesia local, se preferir ficar acordad{o|a} — acrescenta Hilário, inclinando a cabeça. — Ou anestesia geral, cortesia da casa. Dorme tranquil{o|a}, acorda com o remédio no bolso. Sem desconforto desnecessário.

O relógio de parede marca segundos exatos no silêncio clínico. Lá fora, o corredor parece comprido demais até a saída.

? Aceitar a extração com anestesia local, pagando com o próprio corpo -> [[su_hospital_saida]] {effects: vigor -3}
? Aceitar a anestesia geral para não sentir o procedimento -> [[morte_su_hospital_mesa]]
? Pagar oito cargas pelas ampolas e manter o corpo inteiro -> [[su_hospital_saida]] {requires: cargas>=8} {effects: cargas -8}
? Pedir um minuto para pensar e escapar até a porta da farmácia nos fundos -> [[su_hospital_farmacia]]

@node su_hospital_farmacia
@act 2

Você aproveita que o doutor vira as costas para ajeitar um prontuário e desliza pelo corredor de linóleo encerado. A borracha das suas botas faz um chiado baixo demais para acordar mortos, mas alto demais num lugar onde até o zumbido de uma lâmpada parece conversa. O cheiro de desinfetante fica mais agudo perto da porta da farmácia, misturado a um odor doce de éter e de algodão úmido.

A porta metálica está trancada com uma fechadura simples de cilindro, gasta de tanto ser aberta com pressa. Pela fresta estreita do visor de vidro fosco, você distingue prateleiras de aço inox, frascos rotulados à mão com caneta preta e uma caixa térmica azul ligada à tomada sobre a bancada. Ao lado da farmácia, num quarto de portas abertas, um homem magro de capacete dos Toupeiras está preso a uma maca por tiras largas de couro. O peito dele sobe e desce devagar sob sedação. Quando percebe a sua sombra no batente, ele abre um olho turvo, enxerga a sua mochila e move os lábios secos sem conseguir soltar nenhum som.

No fim do corredor, o eco de passos regulares aproxima-se em ritmo lento e pesado. Alguém de sola grossa faz a ronda do andar, batendo de leve com alguma coisa de metal nos batentes das portas. Se você conseguir girar o miolo da fechadura com a ponta da faca antes de a figura dobrar a esquina, entra na farmácia e passa o trinco por dentro. Se a lâmina escorregar, o raspar no ferro vai correr pelo corredor inteiro como um tiro.

Você encosta a ponta do aço no cilindro frio e prende o ar.

@test skill pass=[[su_hospital_fuga_farmacia]] fail=[[su_hospital_emboscada]]

@node su_hospital_emboscada
@act 2

A ponta da faca escapa do miolo e raspa a chapa de ferro com um guincho agudo. No silêncio clínico do corredor, o som ricocheteia nos azulejos brancos como um alarme de incêndio. Você congela por meio segundo, e meio segundo aqui dentro é tempo demais.

Um vulto dobra a esquina antes que você recupere o equilíbrio. É um enfermeiro de avental plástico grosso por cima da roupa branca, braços largos de quem carrega macas e corpos sem pedir ajuda, e uma máscara cirúrgica cobrindo metade do rosto. Os olhos acima do tecido são parados, quase entediados, como os de quem já limpou muita sujeira deste chão. Na mão direita, ele segura um cano de aço envolvido em fita isolante preta para não deixar lasca na palma.

Ele não grita, não chama o doutor e não faz perguntas. No Hospital São Lázaro, a discrição faz parte do atendimento e o barulho estraga o ambiente. O enfermeiro avança em passadas largas, o linóleo estalando sob as botas limpas, bloqueando a saída para a rampa de serviço e encurralando você entre a porta trancada da farmácia e o quarto do Toupeira sedado. O cheiro de álcool parece mais forte quando o ferro corta o ar. A lâmpada fluorescente acima de vocês pisca uma vez, num estalo seco. Você recua um passo, firma os calcanhares no linóleo e ergue a guarda.

@combat ENFERMEIRO DO SAO LAZARO per=8 vig=9 dmg=2 win=[[su_hospital_fuga_farmacia]] flee=[[su_galeria_principal]] fleecost=2

@node su_hospital_fuga_farmacia
@act 2

Com o corredor silencioso outra vez, a trava cede com um estalo seco e obediente. Você entra na farmácia, encosta a porta às costas e gira o trinco interno antes de respirar de novo. O cheiro aqui dentro é de álcool puro, borracha e remédio antigo guardado sob refrigeração. Você atravessa a sala em três passos e levanta a tampa da caixa térmica azul sobre a bancada.

Uma nuvem rasa de ar frio escapa sobre os seus pulsos. Lá dentro, encaixadas em espuma cinzenta cortada a estilete, há três ampolas intactas de antibiótico de amplo espectro e um frasco lacrado de analgésico comum. Você confere os lacres contra a luz da lâmpada fluorescente e guarda tudo no fundo da mochila, enrolado num pano para não tilintar na corrida.

{{codeword +ANTIBIOTICO; remedios +1}}

Antes de destrancar a saída dos fundos, você olha pela vigia de vidro para o corredor branco. O Toupeira sedado na maca tenta levantar a cabeça, os dedos raspando as tiras de couro que prendem seus pulsos. Se você sair agora para cortar aquelas correias e arrastá-lo até a rampa, perde minutos preciosos e cansa os ombros, mas ganha um devedor de peso nos túneis.

À esquerda da porta dos fundos, a escada de serviço desce direto para o mofo das galerias. À direita, um duto quente leva à saída de resíduos, onde o ar já traz o gosto adocicado do Distrito Queimado. No fundo do corredor, um sino pequeno toca no consultório — o doutor acabou de perceber que {o|a} paciente sumiu.

? Cortar as tiras do Toupeira, ajudá-lo até a rampa e descer juntos à encruzilhada -> [[su_encruzilhada]] {effects: rep toupeiras +2; vigor -1}
? Sair sozinh{o|a} pela porta de resíduos rumo ao Distrito Queimado -> [[su_passagem_leste]]
? Subir pela escada de incêndio dos fundos atrás do chiado de rádio na Espinha -> [[torre_inicio]] {effects: vigor -1}

@node su_hospital_saida
@act 2

Você sai do consultório segurando a caixinha de metal frio com as três ampolas de antibiótico como se carregasse vidro fino. O cheiro de álcool e éter ainda gruda nas suas narinas e faz a vista pesar por um instante quando você se apoia no batente. A noite passa devagar na sala de observação enquanto você confere o lacre das doses e consome suas provisões sob o zumbido branco da lâmpada fluorescente. {{codeword +ANTIBIOTICO; endday}}

Ao amanhecer, Doutor Hilário acompanha você até a porta dos fundos com as mãos cruzadas atrás das costas, o jaleco impecável sem uma única gota fora do lugar, os sapatos engraxados sem um grão de poeira.

— Uma dose a cada doze horas, sempre com água limpa — orienta ele, no tom sereno de quem receita xarope para tosse de inverno. — Não divida com estranhos no caminho. Caridade sem critério é o jeito mais rápido de desperdiçar um procedimento bem-feito e uma negociação justa.

Ele tira uma chave prateada do bolso e destranca uma porta pesada de ferro que dá para o pátio coberto das antigas ambulâncias. O silêncio clínico do corredor cede lugar ao ronco baixo de um motor diesel. Um furgão branco, com a cruz vermelha raspada na lixa e uma gota azul pintada de improviso na lateral, espera em marcha lenta perto do portão de ferro.

— Meu motorista sai agora com suprimentos até a Comporta — diz o doutor, abrindo um sorriso pequeno e educado. — Se quiser carona, ele deixa você perto do posto de controle. Só não me envolva nas suas conversas com a Guarda Azul. Caso prefira andar por baixo, o duto da esquerda devolve você aos Toupeiras e o da direita leva aos Queimados.

O motor do furgão vibra no concreto frio do pátio, enquanto a porta de trás permanece destrancada.

? Aceitar a carona no furgão de suprimentos até a Comporta -> [[comporta_chegada]] {effects: rep consorcio +1}
? Descer de volta à encruzilhada das galerias -> [[su_encruzilhada]]
? Seguir pelo corredor de serviço até a passagem do Distrito Queimado -> [[su_passagem_leste]]

@node morte_su_hospital_mesa
@act 2
@death

Você se deita no vinil frio da cadeira e respira fundo quando a máscara de borracha toca o seu nariz. O cheiro doce do éter cobre o cheiro de álcool. Acima da sua cabeça, a lâmpada fluorescente zumbe num tom constante, quase aconchegante.

— Conte até dez — diz o Doutor Hilário, com a voz mais gentil que você ouviu desde a saída da Vila Paraíso. — Sem desconforto desnecessário.

No cinco, seus dedos deixam de responder. No sete, você ainda escuta o doutor conversar baixo com o enfermeiro sobre tipo sanguíneo, compatibilidade renal e o desperdício de deixar {um|uma} buscad{or|ora} saudável caminhar sozinh{o|a} pela Caldeira. Você tenta abrir os olhos, mas as pálpebras pesam como concreto. O Hospital São Lázaro sempre aproveita tudo.

Sua aventura termina aqui.
