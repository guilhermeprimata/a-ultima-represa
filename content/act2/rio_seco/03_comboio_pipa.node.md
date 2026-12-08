// Ato II · Rota do Rio Seco — Parte 3: O Assalto ao Caminhão-Pipa e o Javali

@node rs_plano_pipa
@act 2

As horas até a troca de turno passam curtas no Pátio de Sucata, embaladas pelo zumbido distante dos geradores e pelo cheiro persistente de graxa e solda fria. Assim que os batedores voltam da Marginal com o sinal de movimento, você confere a mochila e acompanha a equipe de Boca-de-Ferro até a alça alta do viaduto.

O calor já começa a tremer sobre o asfalto partido quando o comboio surge ao longe, levantando um rastro lento de poeira: um caminhão-pipa branco, com uma gota azul pintada no tanque de aço, escoltado na frente por uma picape blindada da Guarda Azul. Dois guardas de farda azul impecável vigiam a pista — um no banco do carona com um fuzil curto no colo, outro na caçamba atrás de uma chapa soldada.

Os Cães de Lata estão agachados atrás das muretas de concreto, com os motores desligados, esperando o seu sinal para fechar a rampa com o guincho. Você ocupa uma passarela metálica logo acima da curva fechada onde o comboio precisa reduzir para primeira marcha para desviar de um ônibus queimado.

Presa na grade enferrujada da passarela há uma corrente pesada de âncora, pronta para ser solta direto no para-brisa da picape. Lá embaixo, a sombra estreita sob o ônibus dá acesso ao eixo do tanque. E o guarda da caçamba ainda não olhou para cima.

Como você inicia o assalto?

? Solta a corrente de ferro no instante exato em que a picape entra na curva -> [[rs_emboscada_corrente]]
? Dá cobertura para Lua deslizar sob o eixo e cortar a mangueira de freio -> [[rs_emboscada_lua]] {requires: companion:lua}
? Desce pela coluna da passarela e ataca o guarda da dianteira no corpo a corpo -> [[rs_combate_guarda]]
? Ignora os Cães, salta sozinh{o|a} no estribo do caminhão-pipa e tenta roubá-lo direto -> [[rs_morte_comboio]]

@node rs_emboscada_corrente
@act 2

Você apoia os dois pés na chapa quente da passarela e puxa o pino enferrujado que segura a corrente na grade. Os elos grossos começam a correr entre suas luvas, deixando um rastro de pó vermelho no ar. Lá embaixo, o ronco pesado do caminhão-pipa ecoa entre os pilares de concreto da Marginal enquanto a picape da Guarda Azul entra na curva fechada, contornando o ônibus queimado.

O vento seco traz o cheiro de diesel limpo — combustível de primeira, igual ao que só o Consórcio ainda tem. O guarda na caçamba ergue o queixo de repente, alertado pelo tinido do metal acima da sua cabeça, e leva a mão ao cano do fuzil.

Tudo depende de meio segundo. Se você largar a corrente cedo demais, o ferro arrasta no asfalto sem pegar nada e entrega a emboscada inteira; tarde demais, e a picape acelera para fora da curva com as armas apontadas para cima. Você segura o último elo até sentir os braços tremerem com o peso da queda e abre as mãos no instante exato em que o capô azul cruza a sua sombra.

A corrente desce em arco largo, cortando a nuvem de poeira quente e zunindo direto contra o vidro blindado da escolta. Se o peso acertar em cheio, a picape perde o rumo na curva; se errar, o guarda já vai estar fora da porta com a arma apontada para você.

Teste sua PERÍCIA para acertar o tempo exato do golpe.

@test skill pass=[[rs_pipa_vitoria]] fail=[[rs_combate_guarda]]

@node rs_emboscada_lua
@act 2

Lua faz um sinal curto com dois dedos e some no vão escuro sob o ônibus queimado antes mesmo de você piscar. Quando o caminhão-pipa reduz para a primeira marcha na curva, levantando poeira fina sob os eixos, ela desliza pelo asfalto rachado como lagarto, a chave inglesa presa entre os dentes e o alicate de corte firme na mão direita.

*Pssshhhh!*

O assobio violento do ar escapando dos freios abafa o ronco do motor e faz os pombos sumirem das vigas do viaduto. O tanque branco trava as rodas traseiras de repente, derrapa meio metro no pó e atravessa a pista inteira, fechando a picape da escolta contra a mureta de concreto. No mesmo instante, Lua arremessa uma lata acesa de estopa com óleo no para-brisa dos guardas. Fumaça preta e gorda cobre a cabine. {{rep caes +1; rep consorcio -1}}

Os Cães de Lata descem das muretas em bando, arrancam as portas da escolta com pés de cabra e rendem os guardas antes que um único tiro seja disparado. O motorista do caminhão-pipa ainda tenta puxar um revólver do coldre, mas Lua sobe no estribo num pulo e acerta o pulso dele com um toque seco da chave inglesa.

— Olha o barulho desse tanque cheio! — ri ela, batendo a palma no aço branco. — Vai, pega o que precisa antes que meu pai tranque tudo com cadeado!

Você tem um minuto antes que os Cães assumam o volante.

O que você faz?

? Enche seu cantil direto na torneira limpa do caminhão-pipa -> [[rs_pipa_vitoria]] {effects: agua +2}
? Arranca a farda azul de um dos guardas rendidos e guarda na mochila -> [[rs_pipa_vitoria]] {effects: item +uniforme_azul; codeword +UNIFORME}

@node rs_combate_guarda
@act 2

O plano quebra o silêncio cedo demais e o alarme estridente da escolta rasga o ar da Marginal. Seja pelo tempo perdido na emboscada ou pela descida apressada na pista, o motorista da picape freia com violência antes que os Cães fechem o cerco, e a porta do carona se abre num chute. Um guarda do Consórcio salta para o asfalto quente, já em posição de combate. A farda azul está impecável mesmo no meio da poeira; o rosto, duro e barbeado, vira direto na sua direção. {{rep consorcio -1}}

— Contato no viaduto! — grita ele no rádio preso ao ombro, enquanto saca o cassetete pesado de aço da cintura. — Carga de água sob ataque na alça norte! Peço reforço imediato!

Mais atrás, o guincho dos Cães de Lata já bloqueou o caminhão-pipa contra o ônibus queimado e os tiros curtos espocam entre as muretas de concreto, levantando lascas brancas no ar quente. O cheiro de pólvora e diesel cru se mistura à poeira da pista. Mas este guarda está entre você e a cabine do tanque, avançando rápido sobre o entulho, com o cassetete erguido na altura do ombro e o olhar frio de quem treina todo dia para isso. Se ele mantiver o rádio aberto ou derrubar você, o assalto vira massacre. Se você recuar agora, terá que saltar a mureta baixa da alça e mergulhar pela boca de drenagem sob o viaduto sob o olhar da escolta.

Lute contra o GUARDA AZUL.

@combat GUARDA AZUL per=8 vig=9 dmg=2 win=[[rs_pipa_vitoria]] flee=[[su_de_rio_seco]] fleecost=2

@node rs_pipa_vitoria
@act 2

O caminhão-pipa branco entra pelo portão do Pátio de Sucata sob buzinas, batidas de chave inglesa nas chapas de aço e uma chuva alegre de faíscas de solda. Pela primeira vez desde que você desceu ao Rio Seco, alguém ri alto no meio da graxa e da poeira.

Boca-de-Ferro sobe no para-lama do tanque, confere o lacre com a mão pesada e gira o registro de bronze. Um jorro limpo, frio e transparente cai na primeira caneca de lata, brilhando como vidro no ar seco. Ele bebe um gole curto, limpa o metal do queixo com a manga da camisa e estende a torneira aberta para o seu cantil. {{agua +2; rep caes +1}}

— Palavra dada — diz ele, seco, batendo a unha no aço da mandíbula. — Palavra cumprida. O Pátio bebe hoje. E o Javali abre o portão da Comporta pra você.

Ele enfia um tubo gasto de sinalizador verde no bolso da sua jaqueta. Sob a lona da garagem, o caminhão blindado ruge alto, soltando fumaça preta pelo escapamento vertical. A frente dele leva um aríete feito de trilho de trem soldado em cunha, capaz de arrebentar cancelas onde nenhum pé passa. {{codeword +MOTOR}}

— A gente deixa você antes dos holofotes ou espera no contorno da Espinha — completa Boca-de-Ferro. — Quando quiser que o Javali atravesse a cancela de carga, risca o sinalizador verde no asfalto. O resto é ferro e fumaça.

Os Cães carregam a caçamba com correntes e placas extras de proteção. Antes de subir na cabine de aço, você olha uma última vez para a avenida dos arranha-céus à distância: a luz vermelha da antena de rádio continua piscando lá no alto, no meio da poeira dourada.

O motorista acelera duas vezes, esperando sua ordem.

Para onde vocês vão?

? Sobe na cabine do Javali para descer na última curva antes da Comporta -> [[comporta_chegada]]
? Pede uma parada rápida na base da Espinha para investigar o sinal de rádio -> [[torre_inicio]]
