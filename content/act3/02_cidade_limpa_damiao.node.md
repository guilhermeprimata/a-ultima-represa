// ATO III · A REPRESA — Parte 2: A Cidade Limpa e Damião

@node cl_chegada
@act 3
@illustration ill_21_cidade_limpa half-top

O primeiro golpe não vem de uma arma. Vem do cheiro.

Quando você finalmente deixa o perímetro cinzento da Comporta para trás e dobra na primeira rua residencial sob a luz clara do amanhecer, o ar traz algo que você só conhecia de histórias contadas por gente que nasceu antes da Virada: grama molhada. Um cheiro verde, frio e limpo. Você para na esquina de uma rua asfaltada sem um único buraco e olha para o canteiro central: um aspersor gira devagar, lançando fios de água limpa em arco sobre o capim aparado. Água jogada direto na terra só para manter o verde vivo, enquanto na Estação Paraíso sessenta pessoas medem cada gole num copo de plástico rachado.

Mais adiante, três crianças de bochecha rosada correm atrás de uma bola de borracha, rindo alto, sem ninguém mandando economizar fôlego nem se esconder do sol. Há uma padaria de esquina com vitrine de vidro inteiro, cheiro de pão quente saindo pela fresta e uma escola com a bandeira da gota azul hasteada num mastro branco. Nos quintais das casas maiores, piscinas vazias foram forradas de lona grossa e transformadas em depósitos organizados de caixas empilhadas.

Ao fundo, erguendo-se acima de todos os telhados limpos, domina o paredão colossal da Represa do Anjo, cinzento e silencioso. A Torre Administrativa fica cravada na lateral esquerda do concreto, e o zumbido grave e constante da oficina de bombas vem da base, atrás das árvores podadas.

Você sente o peso do cantil quase vazio na cintura e a crosta de poeira vermelha nos seus sapatos. Aqui, cada passo sujo denuncia quem veio de fora dos muros.

? Atravessar a praça dos aspersores para olhar as piscinas-depósito -> [[cl_praca_aspersores]]
? Seguir o zumbido das bombas até a oficina de manutenção na base da barragem -> [[cl_oficina_damiao]]
? Subir a alameda principal direto para a Torre da Superintendente -> [[rp_antesala_helena]]

@node cl_praca_aspersores
@act 3

Você caminha pela borda do gramado tentando não deixar pegadas de poeira vermelha na calçada lavada. O jato fino do aspersor respinga na sua manga; a gota é fria, clara e sem o gosto metálico de ferrugem da Caldeira. Duas crianças passam correndo com os pés descalços e riem alto quando você ergue a palma da mão para o spray como se fosse milagre. Uma delas grita para a outra que o chão está escorregadio, e o riso solto ecoa entre as fachadas pintadas de branco.

Ao lado da praça, uma piscina azulejada sem água serve de almoxarifado a céu aberto. Um funcionário de macacão azul acabou de subir a rampa empurrando um carrinho de mão carregado, deixando a escada de metal encostada na borda. Lá embaixo, pilhas de caixas de ração lacradas e frascos de remédio levam etiquetas recentes impressas à máquina: *EMBARQUE LITORAL — LOTE 04*. O papel ainda cheira a tinta fresca de impressora.

Na esquina oposta, dois guardas da Guarda Azul conversam em voz baixa com uma moradora que segura uma cesta de pão coberta por pano xadrez. A rua é larga, pintada de branco e sem esconderijos fáceis. Você tem poucos segundos de calma antes que alguém repare nas suas botas gastas da Caldeira, na poeira vermelha das suas roupas ou na mochila remendada da estação.

? Ajoelhar-se junto ao aspersor e encher o cantil antes de sumir -> [[cl_patrulha_praca]] {effects: agua +2}
? Descer na piscina-depósito, arrancar uma caixa do lote e fugir pelos fundos antes que o funcionário volte -> [[cl_oficina_damiao]] {effects: comida +1; remedios +1; vigor -2; rep consorcio -1}
? Não arriscar atenção na praça e seguir direto para a oficina de bombas -> [[cl_oficina_damiao]]

@node cl_patrulha_praca
@act 3

Você se abaixa junto ao bocal de metal e encosta a boca do cantil no jorro frio. A água enche o recipiente com um som claro e limpo que dá vontade de beber tudo de uma vez, ali mesmo na grama molhada. O cheiro verde sobe forte do capim encharcado.

Antes que você consiga rosquear a tampa até o fim, a moradora da cesta de pão para no meio da calçada. O olhar dela desce devagar da sua mochila remendada com arame até a lama seca presa nas costuras das suas botas. O pão quente na cesta esfria no braço dela enquanto a boca se abre.

— Guarda! — a voz dela corta os risos das crianças no meio da praça. — Olha ali na grama! Ess{e|a} aí não é do setor!

Os dois soldados da esquina viram ao mesmo tempo e já sacam os bastões de aço enquanto correm pelo gramado. Um deles leva o apito prateado à boca. O trinado agudo faz as janelas da rua inteira se fecharem num segundo, e uma mãe puxa as crianças pelo braço para dentro de casa.

Você fecha o cantil correndo e corta por trás das piscinas-depósito, tentando alcançar o corredor cinzento das bombas antes que a patrulha feche a quadra inteira.

Teste a sua **PERÍCIA** para despistar os guardas pelas vielas da Cidade Limpa.

@test skill pass=[[cl_oficina_damiao]] fail=[[morte_cl_praca]]

@node morte_cl_praca
@act 3
@death

Você salta o murete baixo da piscina, mas a sola gasta escorrega no azulejo úmido. Seu tornozelo dobra sob o peso do corpo e o cantil recém-cheio rola para longe, derramando um fio azul no ralo.

Antes que consiga se erguer, o primeiro guarda fecha a saída da escada e o segundo desce por trás. Um golpe de coronha acerta sua nuca sem aviso. Você cai de rosto na grama cortada, sentindo o cheiro frio da terra molhada pela primeira e última vez.

Acima de você, o aspersor continua girando, lavando o sangue devagar. As crianças já foram levadas para dentro de casa.

Sua aventura termina aqui.

@node cl_oficina_damiao
@act 3

O cheiro de grama molhada morre assim que você cruza a porta metálica da oficina de bombeamento. Ali dentro o ar cheira a óleo queimado, ferrugem e ozônio. O zumbido grave das bombas ecoa nas paredes de concreto.

Numa bancada sob uma lâmpada fluorescente, um homem de macacão azul limpo aperta a porca de uma válvula com uma chave de grifo. Você reconhece os ombros curvados antes mesmo de ele se virar.

É Damião.

Quando a porta range, ele gira de supetão, a chave erguida. Ao reconhecer você, o metal escorrega dos dedos dele e bate no chão com um estrondo seco. O rosto de Damião perde a cor.

— Você... como é que você chegou até aqui? — Ele limpa as mãos sujas no macacão limpo, num gesto nervoso. — Escuta, não é o que parece. A membrana do filtro da vila tinha rasgado no eixo, a pressão diferencial ia estourar a carcaça inteira. Você não sabe fazer o cálculo, não tinha conserto!

Ele dá um passo para trás, encostando na bancada onde um caderno surrado de croquis técnicos está aberto ao lado de uma caixa de ferramentas.

— Eu saí naquela mesma noite, assim que a estação dormiu — continua, falando depressa demais. — A Vó ia deixar todo mundo secar lá embaixo esperando milagre. Eu conhecia um corte pelos dutos de serviço e me apresentei na Comporta como técnico de vedação. Me prometeram um lugar na lista de transferência. Um lugar pra mim, entende? Não sou herói, ninguém lá embaixo ia me dar nada por morrer junto.

Na parede atrás dele, uma grade de manutenção parafusada mostra a placa: *ACESSO TÉCNICO — CASA DE MÁQUINAS*.

? Lembrar em voz baixa a mochila escondida atrás do latão na vila e exigir suprimentos e o atalho -> [[cl_damiao_recrutado]] {requires: codeword:DAMIAO_SUSPEITA} {effects: agua +1; cargas +2}
? Perdoar a covardia dele e exigir que venha com você mostrar o atalho de manutenção -> [[cl_damiao_recrutado]]
? Deixar Damião ir em paz em troca de suprimentos, do croqui dos dutos e do cartão de serviço -> [[cl_damiao_perdoado]]
? Denunciar Damião à patrulha da alameda em troca de acesso livre até Helena Valadares -> [[cl_damiao_entregue]]

@node cl_damiao_recrutado
@act 3

Você não precisa gritar nem sacar arma nenhuma. Só lembra do Nino, da febre que não baixa e do silêncio que deve ter caído sobre a estação na manhã seguinte, quando Vó Benedita abriu a porta da oficina vazia e descobriu que o único mecânico da vila tinha fugido no escuro.

Damião abaixa os olhos para o macacão azul impecável. Por alguns segundos, só se ouve o zumbido constante das bombas e a respiração curta dele batendo no peito. As mãos sujas de graxa tremem de leve sobre a borda da bancada. Então ele solta um riso seco, sem graça nenhuma, e arranca o crachá plastificado do Consórcio do bolso.

— Eu sabia que você ia jogar o Nino na minha cara — murmura, jogando o plástico no chão de concreto. — Sempre sobra pra quem entende de parafuso. A pressão diferencial lá embaixo não tinha conserto mesmo, mas... tá bom. Eu não devia ter largado vocês lá embaixo.

Ele arranca do caderno da bancada o croqui dobrado das galerias externas e dos circuitos de relé da barragem, entrega o papel na sua mão, pega uma chave inglesa pesada, tira o macacão azul por cima da calça remendada da vila e destrava os quatro parafusos da grade de manutenção na parede.

{{companion +damiao; codeword +DAMIAO}}

— Guarda esse mapa; tem todos os acessos de esgoto da saída leste e o esquema dos relés que eles usam nas válvulas — diz ele, já mais firme. — Esse duto aqui corre por dentro da parede da barragem e sai direto atrás das turbinas da Casa de Máquinas, sem passar pelas câmeras nem pelas catracas da Torre. Mas se você quiser falar com a Superintendente antes pra arrancar alguma coisa dela, eu fico de vigia na escada de serviço. Só não demora. O turno da Guarda Azul troca daqui a vinte minutos.

? Seguir Damião agora mesmo pelo duto de manutenção até a Casa de Máquinas -> [[cm_duto_manutencao]]
? Subir primeiro à Torre Administrativa para encarar Helena Valadares -> [[rp_antesala_helena]]

@node cl_damiao_perdoado
@act 3

Você diz que não atravessou a Caldeira para fazer justiça de túnel, veio buscar água. Se ele precisa acreditar que fez o cálculo certo para dormir em paz num colchão limpo, o problema é dele.

Damião fica imóvel por um instante, os ombros tensos, como se um soco no queixo fosse mais fácil de engolir do que o seu silêncio. O zumbido das bombas enche o espaço vazio entre vocês dois. Sem dizer nada, ele vai até o armário de aço ao lado da bancada, gira a chave no cadeado e tira de lá um cantil cheio até a boca, uma ração selada do Consórcio, um cartão magnético riscado de uso e a folha dobrada do seu caderno técnico com o mapa das galerias externas e dos relés de segurança.

{{agua +1; comida +1; codeword +DAMIAO}}

— Toma — diz ele, estendendo as coisas sem erguer os olhos do chão. — O cartão abre a grade técnica no fim do corredor das bombas, e nesse desenho estão as galerias de saída para leste e o truque de relé que eu usava nos painéis daqui. Se for descer até a Casa de Máquinas, vai pelo duto. É apertado, mas economiza tempo e ninguém passa naquele trecho desde que desligaram a turbina três no mês passado.

Ele devolve a chave de grifo à bancada com as mãos ainda tremendo, tentando ajeitar o colarinho do macacão azul.

— Eu não tenho coragem de descer lá com você. E não sei atirar. Mas também não vou chamar a guarda nem contar que você passou aqui. Diz pro Nino... não, não diz nada pra ele. Só sai daqui antes que o encarregado volte da ronda.

? Usar o cartão de serviço para seguir pelo duto até a Casa de Máquinas -> [[cm_duto_manutencao]]
? Guardar os suprimentos e subir até a Torre Administrativa para falar com Helena -> [[rp_antesala_helena]]

@node cl_damiao_entregue
@act 3

Você não responde às desculpas técnicas dele. Dá meia-volta, sai pela porta lateral da oficina e faz sinal para a patrulha da Guarda Azul que vigia a alameda principal. Com voz calma, diz que o mecânico recém-contratado veio dos túneis da Linha Morta e estava tentando copiar a planta das válvulas de bombeamento.

Os guardas não perdem tempo com perguntas nem conferem nada. Entram na oficina de cassetete em punho e derrubam Damião sobre a bancada de aço antes que ele consiga terminar uma frase. A chave de grifo rola para baixo da bomba com um barulho metálico. Quando o arrastam para fora pelos braços, o macacão azul já rasgado no ombro, ele não grita nem se debate. Só gira a cabeça para olhar você nos olhos sob a luz clara da rua.

— Eu tentei consertar o filtro — diz ele, baixo, quase engolido pelo chiado distante dos aspersores. — Você sabe que eu tentei.

O cabo da patrulha fecha o portão da oficina com um trinco pesado, saca um bloco do bolso e anota o seu nome numa ficha azul, com um aceno de aprovação rara para quem veio de fora dos muros.

{{rep consorcio +2}}

— Colaboração registrada. A Superintendente gosta de gente prática que sabe escolher de que lado fica. Vou liberar sua passagem direta para a Torre Administrativa.

Ele vira de costas para chamar o caminhão de detenção pelo rádio, deixando livre tanto a alameda limpa da Torre quanto a escada cinzenta que desce para o corredor das turbinas.

? Acompanhar a liberação e subir à Torre Administrativa para a audiência com Helena -> [[rp_antesala_helena]]
? Aproveitar a distração do cabo e descer pela escada de serviço rumo às turbinas -> [[cm_corredor_turbinas]]
