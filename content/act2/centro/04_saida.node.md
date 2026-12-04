// ATO II · ROTA DO CENTRO — Saída do Centro rumo à Comporta

@node ce_saida_centro
@act 2

Os arranha-céus da Espinha terminam de repente num corte seco de concreto, como se a cidade tivesse sido serrada ao meio. O vento que corria comprimido entre as torres se abre de uma vez, trazendo o zumbido fraco de um megafone distante, o cheiro metálico de asfalto torrado ao sol e os últimos restos de chiado de rádio vindos lá de trás.

À sua frente, a avenida larga desce em linha reta até o muro cinza e os rolos de arame farpado que cercam a Comporta. A trezentos metros dali, uma guarita avançada da Guarda Azul barra a pista com cavaletes de ferro pintados de azul gasto. Dois guardas de farda azul desbotada conferem papéis de quem tenta passar, enquanto um terceiro vigia o acostamento com o fuzil apoiado no peito, sem tirar os olhos da estrada.

Acima da guarita, cruzando a avenida de um telhado ao outro, ainda existe uma passarela antiga de aço para pedestres. A Chuva Ferrugem roeu metade das chapas do piso e deixou manchas avermelhadas nos parafusos, mas ela passa por cima da linha de visão dos guardas e desce já perto da fila da Comporta.

À direita, uma alça de concreto desce para o pó do Rio Seco. À esquerda, um bueiro largo de escoamento pluvial desaparece no escuro do Subterrâneo. Você ajeita a mochila nas costas, sente o cantil bater contra o quadril e calcula o risco de cada passo.

Como você avança?

? Mostra o Passe da Comporta na guarita avançada e segue pela avenida -> [[comporta_chegada]] {requires: item:passe_da_comporta}
? Sobe a escada lateral para atravessar a passarela metálica corroída sem ser vist{o|a} -> [[ce_travessia_passarela]]
? Desvia pela alça direita rumo ao leito do Rio Seco -> [[rs_de_centro]]
? Desce pelo bueiro de drenagem em direção ao Subterrâneo -> [[su_de_centro]]

@node ce_travessia_passarela
@act 2

Você sobe os degraus enferrujados da passarela sem fazer barulho, colad{o|a} na mureta baixa para não recortar a silhueta contra o céu cor de ferrugem. Lá embaixo, na guarita avançada, um guarda acende um cigarro de palha, cospe no asfalto e grita uma ordem seca no megafone para dois moradores que tentam se aproximar sem papel.

O vento da Espinha bate de lado com mais força aqui em cima, sacudindo as chapas soltas e levantando um chiado agudo nos tirantes de aço. O cheiro de ferrugem quente sobe do piso como sangue seco. Cada passo exige escolher exatamente onde apoiar o pé: metade das placas virou uma casca fina de oxidação vermelha que esfarela só de encostar a bota, deixando ver o asfalto lá embaixo pelos buracos irregulares.

No meio do vão, bem acima dos cavaletes da Guarda Azul, uma viga transversal está partida e a chapa de metal range fundo sob o seu peso, cedendo um dedo inteiro. Uma lasca de ferrugem cai lá embaixo e bate no teto da guarita com um estalo leve.

Você segura o corrimão quente, sente a tinta descascada grudar na palma suada, prende a respiração e tenta cruzar os últimos quatro metros até o telhado oposto antes que o aço ceda de vez sob as suas botas ou que os guardas olhem para cima.

@test skill pass=[[comporta_chegada]] fail=[[ce_morte_passarela]]

@node ce_morte_passarela
@act 2
@death

A chapa corroída cede de uma vez sob o seu calcanhar, rasgando como papelão molhado. Você se joga para o lado e agarra o corrimão com as duas mãos, mas a ferrugem comeu os parafusos da base há anos. O tubo de ferro se solta inteiro e desce junto com você.

O vento corta o grito antes mesmo de sair da garganta. O impacto no asfalto duro da avenida apaga tudo num único estalo seco. Na guarita, um dos guardas da Guarda Azul nem corre: só caminha devagar até o corpo, confere o cantil vazio na sua cintura e chama o colega para puxar você para o acostamento.

Sua aventura termina aqui.
