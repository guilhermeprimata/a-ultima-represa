// ATO III · A REPRESA — Parte 3: Audiência com Helena Valadares

@node rp_antesala_helena
@act 3

A Torre Administrativa ergue-se cravada na lateral esquerda do paredão de concreto, toda de vidro escuro e aço escovado. Assim que as portas automáticas deslizam sem ruído, um vento frio e seco atinge o seu rosto: ar-condicionado. É um frio artificial que você nunca sentiu na vida, sem cheiro de chuva nem de terra, apenas o zumbido elétrico contínuo dos dutos escondidos no teto. Na recepção de vidro fosco, os guardas internos conferem sua entrada e permanecem do lado de fora; a Superintendente prefere receber visitantes sem plateia.

O piso é de mármore cinzento, tão polido que reflete a sola rachada das suas botas e a barra empoeirada da calça. Pelas janelas largas da esquerda vê-se a Cidade Limpa inteira lá embaixo, verde, organizada e quieta; mas todas as persianas do lado direito, voltadas para o reservatório da Represa do Anjo, estão rigidamente fechadas. Nenhum visitante vê a água daqui de cima.

Na antessala silenciosa, uma secretária de uniforme impecável levantou-se há pouco para buscar café na copa ao lado, deixando a cadeira giratória vazia, uma xícara de porcelana branca e uma pasta parda aberta sobre a mesa de vidro. O relógio de parede marca as horas sem atraso, num tique seco que só se ouve em lugares onde ninguém passa fome. Ao fundo, uma porta dupla de madeira escura leva ao gabinete da Superintendente Helena Valadares. Do outro lado do corredor, ao lado dos extintores novos, uma placa discreta indica *ESCADA DE SERVIÇO — TURBINAS*.

? Bater de leve e entrar direto no gabinete de Helena Valadares sem mexer em nada -> [[rp_audiencia_helena]]
? Aproximar-se da mesa para ler rapidamente a pasta aberta antes que a secretária volte -> [[rp_pasta_secretaria]]
? Aproveitar a antessala vazia e descer agora pela escada de serviço rumo às turbinas -> [[cm_corredor_turbinas]]

@node rp_pasta_secretaria
@act 3

Você se inclina sobre a mesa de vidro com cuidado para não encostar os dedos sujos na borda transparente. O cheiro de café recém-passado vem do corredor da copa, cada vez mais perto. Dentro da pasta parda há tabelas mensais de consumo residencial, listas de nomes marcadas a caneta azul e uma folha solta timbrada com a gota do Consórcio e o carimbo vermelho: *CONFIDENCIAL — DIRETORIA*.

Seus olhos correm pelas linhas datilografadas antes que os saltos da secretária voltem a bater no mármore.

*OPERAÇÃO ARCA — D-3. Evacuação integral da Diretoria e 2.000 residentes selecionados para a Base Litoral. Comboio de 14 caminhões-pipa blindados. Procedimento de encerramento: inutilização de poços externos e demolição definitiva da Garganta no Distrito Queimado.*

{{codeword +ARCA; rep consorcio -1}}

O zumbido elétrico do ar-condicionado parece dobrar de volume nos seus ouvidos, misturado ao bater seco do seu próprio pulso na garganta. Não há plano nenhum de vender água para os bairros nem de consertar filtro nenhum; eles estão apenas fazendo as malas e apagando o rastro.

No mesmo instante, os saltos da secretária ecoam na curva da copa e a maçaneta da porta dupla gira devagar. Pela fresta estreita que se abre no fundo da sala, você sabe que sua sombra curvada sobre a mesa não passou despercebida. Uma voz feminina, calma, baixa e educada, chama você do interior do gabinete.

— Pode entrar — diz Helena Valadares. — Não precisa ler de pé aí fora.

? Compor a postura e entrar no gabinete levando o segredo da Operação Arca -> [[rp_audiencia_helena]]
? Mergulhar atrás da coluna antes que a porta abra por completo e correr pela escada de serviço -> [[cm_corredor_turbinas]] {effects: vigor -2}

@node rp_audiencia_helena
@act 3
@illustration ill_22_helena half-top

Helena Valadares tem cinquenta e cinco anos, cabelos presos num coque firme e o rosto de quem dorme oito horas por noite. Ela não se levanta quando você entra. Sobre a mesa de madeira escura, à sua frente, há um único copo de vidro cheio de água limpa, quase azul sob a luminária.

— Sente-se — diz ela, sem erguer a voz. — Você percorreu um caminho longo desde a Estação Paraíso. Sessenta pessoas, um filtro rompido, sete dias de reserva. Meus relatórios costumam ser precisos.

Ela gira o copo dois milímetros sobre o apoio de cortiça. O zumbido elétrico da barragem vibra de leve no vidro das janelas fechadas.

— O Consórcio não vende mais água no varejo. A gestão de escassez exige racionalização. Mas eu faço exceções para ativos úteis. — Helena apoia os antebraços na mesa. — Existe uma ex-funcionária nossa escondida no Distrito Queimado. Ruth Okada. Ela guarda documentação técnica que pertence à companhia e protege um poço clandestino. Ela atira na nossa farda, mas abre a porta para gente dos túneis. Entregue o que sabe dos acessos — ou desça lá como buscador{|a} da Estação Paraíso e abra caminho para a equipe do Capitão Cinzel.

Ela empurra um documento já carimbado na sua direção.

— Em troca, mando um caminhão-pipa lacrado para a Vila Paraíso hoje mesmo. Água limpa para um ano inteiro. Seu irmão passa do inverno. E você não precisa carregar nas costas uma cidade que já morreu há vinte anos.

? Aceitar o acordo de Helena: água para a Vila Paraíso em troca de entregar Ruth Okada -> [[final_paraiso_primeiro]]
? Confrontá-la sobre a Operação Arca e exigir uma vaga no comboio para o litoral -> [[rp_oferta_arca]] {requires: codeword:ARCA}
? Jogar na mesa o que a Rádio Última Hora interceptou sobre a Arca -> [[rp_oferta_arca]] {requires: codeword:FAISCA}
? Recusar o acordo e correr para a porta lateral antes que ela chame os guardas -> [[rp_fuga_gabinete]]

@node rp_oferta_arca
@act 3

Por um segundo exato, o olhar de Helena Valadares congela. Depois ela solta um suspiro curto, quase satisfeito, e recosta devagar na poltrona de couro preto. Não há raiva nenhuma no rosto dela, apenas o cansaço profissional de quem precisa ajustar uma planilha antes do prazo.

— Então a informação vazou — diz ela, sem alterar o tom. — Inevitável, quando se depende de técnicos nervosos demais com o próprio futuro ou de antenas improvisadas nos telhados. — Ela abre a gaveta central da mesa e tira uma pulseira de plástico azul com um código numérico gravado em relevo. — Pragmatismo é uma virtude rara fora destes muros. Se você já sabe que o reservatório está no fim e que o comboio parte em três dias, sabe também que salvar duzentas mil pessoas é fantasia. Salvar duas mil é matemática.

Ela deposita a pulseira ao lado do copo d'água intocado. O azul do plástico brilha limpo sob a luminária de mesa.

— Coloque isso no pulso. Eu transfiro você para o setor técnico do comboio rumo ao litoral. Sem fila, sem sede, sem poeira vermelha nos pulmões. A Caldeira vai secar de qualquer jeito antes do próximo ano, com ou sem você lá dentro tentando ser mártir.

O silêncio da sala pesa. Lá fora, muito abaixo do piso de mármore, as turbinas paradas ecoam como um poço vazio esperando a última gota.

? Colocar a pulseira azul no pulso e embarcar na Operação Arca -> [[final_arca]]
? Empurrar a pulseira de volta pela mesa e romper pela porta de serviço -> [[rp_fuga_gabinete]] {effects: rep consorcio -2}

@node rp_fuga_gabinete
@act 3

Helena não muda de expressão nem desvia os olhos dos seus. A mão esquerda dela desliza para baixo da borda de madeira da mesa e aperta um botão embutido sem fazer ruído algum.

— Lamento a ineficiência — diz ela, pegando finalmente o copo de vidro e levando a água limpa aos lábios. — Teria sido muito mais simples para nós dois, e menos custoso para a equipe de limpeza.

Um segundo depois, as travas magnéticas das portas duplas de madeira estalam ao mesmo tempo, trancando a saída principal para a antessala. Uma luz vermelha discreta começa a piscar acima do batente. Antes que o ferrolho da porta lateral de serviço feche também, você gira o corpo, chuta a maçaneta com o salto da bota e se joga no corredor estreito de manutenção, onde o ar frio do ar-condicionado dá lugar ao bafo quente de óleo das máquinas.

Duas botas pesadas batem no mármore polido logo atrás de você. Um guarda da escolta interna grita para você parar e dispara um tiro de advertência que lasca o reboco cinzento a meio palmo da sua cabeça, enchendo o corredor de pó branco e cheiro de pólvora.

A escada metálica que desce para o corredor das turbinas fica a quinze passos à frente. O piso liso não perdoa um passo em falso, e o guarda já firma os joelhos para mirar de novo.

Teste a sua **PERÍCIA** para alcançar a escada das turbinas antes que os guardas fechem o corredor.

@test skill pass=[[cm_corredor_turbinas]] fail=[[morte_rp_guardas]]

@node morte_rp_guardas
@act 3
@death

Você chega a tocar o corrimão frio da escada de serviço, mas o segundo disparo acerta a batata da sua perna. O joelho cede de uma vez e você escorrega de costas pelo piso de mármore polido, deixando um rastro escuro no brilho limpo.

Doze segundos depois, dois guardas azuis dobram a esquina sem correr, os fuzis apontados para o seu peito. A respiração falha antes mesmo do tiro de misericórdia. Pela porta entreaberta do gabinete, você vê Helena Valadares ainda sentada atrás da mesa, fechando a pasta com calma.

Ela nem precisou levantar a voz.

Sua aventura termina aqui.
