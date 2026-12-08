// ATO II · ROTA SUBTERRÂNEA · galerias pluviais e Toupeiras
// Sentido dominante: mofo, barro velho, eco, escuro.

@node subterraneo_inicio
@act 2

A tampa de ferro está onde o boato disse que estaria: no fundo de um beco atrás do Viaduto, escondida sob um colchão apodrecido e uma pilha de caixotes que ninguém compraria. Você arrasta o colchão. Na tampa, alguém desenhou a giz um rato com uma chave entre os dentes.

Você desce vinte e dois degraus de barra soldada. Conta, porque lá embaixo se aprende que contar é um jeito de não ter medo. No fim, a galeria se abre num tubo de concreto da altura de duas pessoas, seco como um osso. Cheira a mofo, a barro velho e a rato. Foi construída para a chuva, e há vinte anos só recebe eco.

Uma lanterna acende na sua cara.

— Um — diz a voz atrás da luz. — {Um|Uma} visitante. Dois, se contar o frio que você trouxe. — A luz baixa. É uma mulher magra, de capacete de obra, com uma pá de lixeiro amarrada às costas como quem carrega um fuzil. — Me chamam de Tampa, porque eu fecho. Aqui embaixo a passagem tem tarifa, e a tarifa é sempre redonda: duas cargas. Duas, não uma e meia. Não gosto de fração.

Atrás dela, a galeria segue até onde a luz desiste. Em algum ponto desse escuro, alguém martela metal contra metal: três batidas, pausa, três batidas. Ao lado da grade que Tampa vigia, um dreno baixo e escorregadio contorna o posto por fora, cheirando forte a resíduo químico — passagem estreita de quem não quer pagar e não se importa de sair marcado pelos Toupeiras.

— Pra onde? — pergunta Tampa. — Não é curiosidade. É pra saber a tarifa.

Lá em cima, a Caldeira inteira espera a sua água acabar. Aqui embaixo, ao menos, ninguém precisa fingir que não.

? Pagar as duas cargas, redondas -> [[su_galeria_principal]] {requires: cargas>=2} {effects: cargas -2; rep toupeiras +1}
? Dizer que Mosca mandou lembranças -> [[su_galeria_principal]] {requires: codeword:MOSCA} {effects: rep toupeiras +1}
? Mostrar o sino de giz riscado pela Juíza no punho, provando passagem limpa pelo Viaduto -> [[su_galeria_principal]] {requires: codeword:SINO} {effects: rep toupeiras +1}
? Pagar com as costas: carregar o saco de entulho dela até a primeira curva -> [[su_galeria_principal]] {effects: vigor -1}
? Esgueirar-se pelo dreno baixo e químico ao lado do posto, furando a tarifa -> [[su_galeria_principal]] {effects: contam +1; rep toupeiras -1}

@node su_galeria_principal
@act 2

A galeria principal é uma avenida sem céu. O teto curvo some na penumbra, e a lanterna de quem passa desenha nele sombras de gente que não está ali. O chão guarda um resto de barro rachado em placas, e cada passo faz um estalo seco que vai e volta pelo concreto três vezes antes de morrer.

Os Toupeiras deixaram sinais por toda parte. Uma seta de giz diz *vá*. Uma seta riscada diz *não vá*. Um rato com chave, repetido de dez em dez metros, diz *isto aqui é de alguém, e esse alguém contou os seus passos*. Num nicho, sentado sobre um caixote, um velho de boné faz tricô com fio de cabo elétrico e nem levanta os olhos.

— Esquerda, tem hospital — diz ele, ao ver você hesitar. — Dá pra sentir o cheiro daqui. Álcool. Coisa limpa. Eu não gosto de coisa limpa onde ninguém lava nada. — O velho conta os pontos do tricô, mexendo os lábios. — Em frente, a encruzilhada dos Três Canos. É onde se vende e se compra. À direita, o ar quente e doce. Esse é o caminho dos Queimados. Ninguém vai lá por gosto.

Ele ajeita o boné.

— Hoje o céu lá em cima estava cor de tijolo. Se escutar tambor no teto, não discuta com ele. Suba.

Você ouve, bem longe, o chiado fino de um rádio caindo por um poço de ventilação. Vem de uma escada de ferro que sobe pela parede, até uma tampa entreaberta. Lá em cima há vento, e vento é outro nome para sol e para olhos que enxergam de longe.

? Seguir o cheiro de álcool, para a esquerda -> [[su_hospital_entrada]]
? Ir até a encruzilhada dos Três Canos -> [[su_encruzilhada]]
? Seguir o ar quente e doce, para a direita -> [[su_passagem_leste]]
? Subir a escada de ferro até o chiado do rádio, aceitando o vento e o sol -> [[torre_inicio]] {effects: vigor -1}

@node su_encruzilhada
@act 2

Três canos de concreto se encontram aqui numa câmara redonda, alta como um silo, e é o único lugar das galerias onde as pessoas falam sem sussurrar. Lamparinas de óleo pendem de arames. Em volta delas, uma feira em miniatura: caixotes viram balcões, lonas viram tetos, um menino vende pilhas de segunda mão equilibrando-as no braço como pães.

Uma mulher de avental sujo enche garrafas de plástico com água turva de uma bombona. Quando vê o seu olhar, ergue o dedo.

— Quatro cargas a porção. Não discute que o preço é do poço, e o poço não negocia.

Mais ao fundo, atrás de uma cortina de saco de farinha, um homem pequeno e sorridente carimba papel plastificado com um ferrinho. Seu Ladrilho, dizem. Tem dedos manchados de tinta azul e trata tudo no diminutivo: o carimbinho, o passezinho, a gotinha do Consórcio que fica tão bonitinha no canto.

— Cinco cargas e o senhor... a senhora... bem, o *cliente* entra na Comporta como quem nasceu lá. — Ele examina o próprio trabalho à contraluz. — Fica tão parecidinho que só o tempo vai dizer se é falso. E o tempo, {filho|filha}, corre em favor de quem tem pressa.

Nas paredes, três bocas de cano. Uma desce em rampa e desemboca, dizem, direto no leito seco do rio, onde o vento traz poeira. Outra tem degraus de pedra que sobem até os fundos da praça entre os livros e a Catedral. A terceira é por onde você veio.

A tinta do passe ainda está úmida, e você não sabe se isso é um defeito ou um sinal de frescor.

? Comprar uma porção de água por 4 cargas -> [[su_encruzilhada]] {requires: cargas>=4} {effects: cargas -4; agua +1}
? Comprar o passe falsificado de Seu Ladrilho e ir direto à Comporta -> [[comporta_chegada]] {requires: cargas>=5} {effects: cargas -5; item +passe_da_comporta; codeword +PASSE}
? Subir pela rampa que desemboca no leito seco do rio -> [[rs_de_subterraneo]]
? Subir pelos degraus de pedra até a praça do Centro -> [[ce_de_subterraneo]]

@node su_de_rio_seco
@act 2

Passada a grade torta da boca de drenagem sob a Marginal, o duto mergulha fundo no paredão de concreto. Você desce sete metros pendurad{o|a} numa corrente enferrujada que alguém prendeu ali de propósito. A poeira do rio fica para trás. Lá embaixo, o ar muda de repente: mofo, fresco, barro, o cheiro de uma casa onde ninguém abre as janelas. A pele agradece antes de você pensar.

Na boca da galeria, uma criança de uns doze anos, de capacete grande demais, está sentada numa cadeira de escritório sem rodas, comendo grilo torrado de um saco de papel. Tem um rato com chave pintado de esmalte no capacete e um apito de metal pendurado no pescoço por um barbante encardido. Ela não se mexe. Só olha as suas mãos, depois os seus bolsos, depois as suas mãos de novo.

— Passagem — diz. — Uma carga. A conta é uma, mas a gente aceita gorjeta. E se tentar furar sem pagar, eu sopro o apito e o túnel inteiro fica sabendo da sua cara antes de você dobrar a curva.

Atrás dela, a galeria principal continua no escuro. À direita, um ramal estreito, de teto baixo, tem as paredes riscadas de arame. A criança segue o seu olhar.

— Aquele ali é de graça — diz, sem expressão. — Quem passa por ali geralmente volta de outro jeito.

A criança estala um grilo entre os dentes. Acima de você, o rio seco respira o seu último calor.

? Pagar a carga à criança de capacete e descer pela galeria principal -> [[su_galeria_principal]] {requires: cargas>=1} {effects: cargas -1; rep toupeiras +1}
? Dizer que conhece Mosca para passar pela galeria principal sem pagar tarifa -> [[su_galeria_principal]] {requires: codeword:MOSCA}
? Ignorar o aviso e passar à força pela criança rumo à galeria principal -> [[su_galeria_principal]] {effects: rep toupeiras -1}
? Arriscar o ramal estreito e riscado de arame, que sai direto na encruzilhada -> [[su_encruzilhada]] {effects: vigor -1}

@node su_de_centro
@act 2

A passagem subterrânea engole a claridade do Centro sem precisar de mapa. Passada a grade de serviço gasta de tanto abrir sem ser notada, o ar frio vem de baixo, com cheiro de concreto úmido, papel velho e coisa guardada há décadas. Não é o ar de uma casa. É o ar de uma memória que ninguém visita.

Uma escada de ferro escorregadia, depois um corredor de azulejo branco rachado onde a sola range na poeira fina, depois a galeria: um tubo largo, de concreto escuro, onde o eco leva a sua respiração um quarteirão adiante e a devolve mudada. Aqui embaixo ninguém sabe se ainda há dia lá em cima, nem quanto calor ainda queima as calçadas.

Na parede, alguém pintou uma seta apontando duas direções. Uma diz, em giz: *descer*. A outra, em esmalte branco, tão limpa que parece um erro: um traço de cruz e um número que você não consegue ler.

O corredor de azulejo continua em frente, atravessando um trecho alagado de água parada, vermelha nas bordas, que a chuva ferrugem deixou ali semanas atrás. Cheira a metal e a doce estragado. É um atalho de ambulâncias velhas: leva direto ao subsolo do hospital.

A galeria principal fica à esquerda, mais comprida, seca e cheia de lances de concreto que cobram das pernas. O atalho fica à frente, e custa só o que você deixar na água.

? Descer pela volta longa e seca da galeria principal, poupando as botas do ácido -> [[su_galeria_principal]] {effects: vigor -1}
? Atravessar o corredor alagado até o subsolo do hospital -> [[su_hospital_entrada]] {effects: contam +1}

@node su_passagem_leste
@act 2

O ar muda antes de o túnel mudar. Primeiro vem um calor mole, de boca de forno desligada. Depois, o doce: uma doçura que você reconhece de algum lugar e não consegue localizar, como se alguém tivesse fervido balas num tacho de metal e esquecido de desligar. Dá uma coceira no fundo da garganta.

No concreto, as manchas começam a aparecer. Verde de bile, laranja de ferrugem velha, um lilás gorduroso, um amarelo que parece de dente. Cada mancha tem borda de sal e uma crosta fina que quebra sob a bota. Alguém passou aqui pintando as paredes com a única tinta que o mundo ainda fabrica de graça: o que escorre.

A galeria se divide. À esquerda, o coletor seco, o caminho de quem prefere escalar entulho a arriscar a sorte: uma volta longa e exaustiva por trechos desabados onde ninguém pisa há anos. À direita, um cano estreito desce de lado, a Vala Baixa. Um Toupeira que se cruzou com você horas atrás, sem parar de andar, resmungou o nome dela como se fosse um xingamento.

— Corta caminho, mas é cano de chuva. Cano de chuva é cano de chuva, e chuva lá em cima não pede licença.

Você encosta o ouvido na parede. Por enquanto, só o eco do seu próprio sangue.

Fôlego é recurso, e o seu já não sobra. O atalho poupa as pernas, e o resto dele é por sua conta.

? Contornar pelo coletor seco, a volta longa e exaustiva por trechos desabados -> [[su_queimado_contato]] {effects: vigor -2}
? Cortar pela Vala Baixa, rezando para o teto ficar calado -> [[su_vala_baixa]]

@node su_vala_baixa
@act 2

A Vala Baixa é um cano antigo, de um metro de altura, que desce em declive sob o leito do córrego morto. Você anda curvad{o|a}, com a lanterna na boca e os joelhos arranhando o concreto, e o cheiro de doce fica cada vez mais forte à frente, como uma promessa.

No meio do trecho, uma gota cai no seu pescoço. Está quente e tem sabor de moeda. Depois outra. Depois um tambor, longe, em cima, que você sente no osso antes de ouvir: *tum, tum, tum*. Um sopro de ar frio e úmido desce pelo poço de ventilação e vem acompanhado de um fio de água cor de tijolo, que serpenteia pelo fundo do cano na direção dos seus pés.

{{contam +1}}

Chuva Ferrugem. Você tinha sido avisad{o|a}. Água, finalmente, depois de tanto tempo sem ela, e a primeira que você vê em dias é a que mata. Atrás de você, o cano sobe. À frente, ele desce, e a saída está a trinta ou quarenta metros, com uma grade que pode ou não estar aberta. O fio de água engrossa depressa.

Você corre. Bate o ombro, rala a canela, a lanterna balança no queixo e joga a sua sombra para frente e para trás. O barulho atrás de você deixa de ser tambor e passa a ser rio.

Agora só resta contar com a sorte.

@test luck pass=[[su_queimado_contato]] fail=[[morte_su_enchente]]
