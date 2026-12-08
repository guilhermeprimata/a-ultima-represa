// ATO IV · O QUE CORRE DEBAIXO — Confronto com Cinzel e a válvula-mestra

@node ga_camara_valvula
@act 4

Aos novecentos metros, a escada termina numa câmara abobadada de concreto grosso que parece o ventre de uma baleia de pedra. O frio aqui é real, denso, capaz de doer nos dentes quando você respira pela boca. Uma névoa fina de umidade dança sob as lâmpadas de emergência que a Guarda Azul ligou num gerador portátil.

No centro da câmara, cravada na parede úmida de rocha, está a válvula-mestra: uma roda de ferro azul-cinza do tamanho do volante de um caminhão, ligada a três condutos grossos que sobem em direção à superfície. Atrás da chapa metálica, a água do aquífero ruge num grave contínuo que faz tremer o chão sob as botas.

Diante da roda está o Capitão Bruno Saraiva, o Cinzel. Mesmo depois da perseguição pela crista da barragem — com a poeira fina da Caldeira nos ombros e o tecido azul já marcado pela noite longa —, a postura dele continua impecável, de soldado em formatura. Ele tem quarenta anos, o olho esquerdo branco de cicatriz e um facão pesado pendurado na mão direita. Não parece com raiva. Olha para você como um técnico olha para um cano entupido.

— Você chegou longe para alguém de estação soterrada — diz ele, com a voz seca e baixa. — Quatro por cento na Represa, garot{o|a}. Em seis meses aquela barragem vira poeira. Se você abrir essa roda, duzentas mil pessoas vão se matar em volta de um buraco no Distrito Queimado antes da próxima lua. Eu estou fazendo serviço de manutenção.

Ele gira o pulso uma vez e firma a bota no piso molhado. A poucos metros de você, sobre uma poça fina junto ao ralo, o gerador portátil das lâmpadas de emergência ronca soltando faíscas curtas no ar úmido. Cinzel não vai sair da frente da válvula vivo.

? Explora o ferimento que você abriu nele na barragem antes que ele firme a guarda -> [[ga_duelo_cinzel_vantagem]] {requires: codeword:CINZEL_FERIDO}
? Dispara primeiro contra o ombro dele para quebrar a guarda antes do corpo a corpo -> [[ga_duelo_cinzel_vantagem]] {requires: municao>=1} {effects: municao -1}
? Deixa Pirata avançar em silêncio pelo lado cego de Cinzel para abrir brecha -> [[ga_duelo_cinzel_vantagem]] {requires: companion:pirata}
? Arremessa a caixa de detonação desarmada aos pés dele e aproveita o segundo de surpresa -> [[ga_duelo_cinzel_vantagem]] {requires: codeword:BOMBAS_DESARMADAS}
? Chuta o gerador portátil das lâmpadas para jogar a câmara no escuro e ataca pelo olho cego, aguentando o choque na água -> [[ga_duelo_cinzel_vantagem]] {effects: vigor -4; estrela -1}
? Avança direto pela laje molhada para enfrentar Cinzel de frente -> [[ga_duelo_cinzel]]

@node ga_duelo_cinzel
@act 4

Cinzel não grita nem ameaça. Ele dá meio passo para o lado, aproveitando a laje escorregadia onde você ainda não firmou o pé, e desce o facão num arco curto e limpo. O choque de aço contra aço arranca faíscas frias na umidade da câmara.

Lutar aqui embaixo é lutar contra o ar gelado que queima o pulmão e contra o homem mais perigoso da Guarda Azul. Cada golpe dele procura o pescoço ou o pulso, sem desperdiçar energia. Atrás dos ombros do Capitão, porém, a dois passos de distância, a roda fria da válvula-mestra vibra sob a pressão do aquífero: se a luta apertar, ainda resta tentar passar raspando pela lâmina dele, pagando um corte fundo para agarrar direto o volante e forçar a abertura sob pressão.

@combat CAPITAO CINZEL per=11 vig=18 dmg=3 win=[[ga_valvula_mestra]] flee=[[ga_valvula_forca]] fleecost=4

@node ga_duelo_cinzel_vantagem
@act 4

A investida quebra a postura impecável do Capitão antes que ele firme o pé na laje. Cinzel recua dois passos, escorregando na poça fria perto do ralo, com o fôlego cortado e o primeiro golpe marcando o tecido azul da farda. O olho bom dele se estreita — pela primeira vez, você vê cansaço por trás da disciplina.

— Belo truque — resmunga ele, ajustando o cabo do facão com a mão esquerda. — Não vai bastar.

Mesmo ferido e fora de equilíbrio, Cinzel continua letal, mas agora a câmara está do seu lado — e, se o combate virar, ainda resta o recurso desesperado de passar raspando pela lâmina dele, pagando um corte fundo para se jogar direto sobre a roda da válvula-mestra.

@combat CAPITAO CINZEL per=9 vig=11 dmg=2 win=[[ga_valvula_mestra]] flee=[[ga_valvula_forca]] fleecost=4

@node ga_valvula_mestra
@act 4
@illustration ill_27_valvula half-top

O facão escapa dos dedos de Cinzel e desliza pela laje molhada até cair no ralo. O Capitão apoia as costas na parede de pedra, respirando curto, sem forças para levantar. Ele não pede misericórdia; apenas olha para a roda de ferro atrás de você e fecha o olho bom.

Você segura o volante gelado da válvula-mestra. A primeira volta geme como ferro arrancado da rocha. Na segunda, um jato fino de água limpa e transparente espirra pela gaxeta e molha o seu rosto — fria, doce, sem gosto de ferrugem, sem cheiro químico. Na terceira volta, o rugido subterrâneo sobe pelos condutos principais como um animal acordando depois de vinte e três anos.

O manômetro velho no painel salta de zero para sete bar, vibrando no vidro sujo de condensação. Dos alto-falantes de serviço acima, chegam gritos misturados ao ronco distante de motores e aço batendo na superfície. Água limpa começa a escorrer pelos canais de concreto aos seus pés, lavando o pó cinzento das suas botas com um frio que sobe até os tornozelos. Os três registros secundários diante de você decidem para onde essa água vai correr: abrir tudo para a rede da cidade ou trancar os desvios públicos e assumir sozinh{o|a} o controle do registro.

A água é de quem?

? Abre todos os registros para a cidade enquanto o chamado de Faísca traz a Caldeira ao poço -> [[ga_retorno_vila]] {requires: codeword:RADIO_LIVRE}
? Abre todos os registros com os geradores dos Cães de Lata puxando a água para a superfície -> [[ga_retorno_vila]] {requires: codeword:FORCA_BOMBAS}
? Abre todos os registros enquanto a multidão da Igreja segura o perímetro contra a Guarda Azul -> [[ga_retorno_vila]] {requires: codeword:MULTIDAO}
? Encaixa a chave de Ruth, abre os registros principais e libera a Garganta para todos os bairros -> [[ga_retorno_vila]] {requires: item:chave_da_valvula}
? Força a abertura total no braço, sem apoio nem técnica, aguentando o golpe de pressão -> [[ga_valvula_forca]]
? Tranca os desvios públicos e assume o controle do registro — quem quiser beber vai pagar o seu preço -> [[final_senhor_das_aguas]]

@node ga_valvula_forca
@act 4

Você agarra o volante gelado com as duas mãos e força o giro no braço, sem tempo para alívio nem ajuste fino. A pressão de sete bar empurra o ferro de volta contra os seus pulsos com a força de um caminhão descendo rampa. Os parafusos do flange estalam um por um. Um leque violento de água gelada explode pelas frestas da gaxeta, encharcando sua roupa, empurrando suas botas para trás na laje lisa e varrendo qualquer ameaça na câmara contra a parede de concreto. Você trava os ombros, firma o calcanhar no ralo e tenta vencer o último quarto de volta antes que a junta inteira estoure. Teste a sua **PERÍCIA**.

@test skill pass=[[ga_retorno_vila]] fail=[[morte_afogamento_garganta]]

@node ga_retorno_vila
@act 4

Quando você volta a subir os novecentos metros da escada em espiral, cada músculo das pernas treme, mas o som que acompanha você não é mais o eco morto dos túneis. É água subindo pelos canos grossos ao lado da grade, forte e constante.

Na boca do poço, no galpão sete, o jorro azul-claro rompeu a saída de descarga e cai em arco sobre o cimento manchado, lavando vinte anos de enxofre e poeira. Ruth Okada está de joelhos perto da bica improvisada, com o rosto molhado e os olhos fechados. Gente do Distrito Queimado, da Feira e das ruas vizinhas já faz fila com baldes, latas e galões — ninguém saca arma. Sem a Garganta selada e com a notícia da água correndo mais rápido que qualquer comboio, a Operação Arca desmoronou antes mesmo de sair da Comporta.

Você enche dois galões limpos, amarra um lenço úmido no pescoço e toma o caminho de volta para a Estação Paraíso. A caminhada parece mais curta do que a ida, mas o seu passo aperta à medida que você desce a escada conhecida da estação e volta a sentir o cheiro de vela e o eco de vozes baixas das plataformas.

Você olha para o caderno no bolso, conta os tracinhos dos dias que passaram e sente o peso da resposta que espera por você entre o guichê de Vó Benedita e o colchão de Nino na plataforma norte.

? Antes do sétimo dia, corre primeiro à plataforma norte com o antibiótico guardado para Nino -> [[final_fonte_nino_vivo]] {requires: dia<=7 & codeword:ANTIBIOTICO}
? Antes do sétimo dia, corre primeiro à plataforma norte para cumprir a promessa feita a Nino -> [[final_fonte_nino_vivo]] {requires: dia<=7 & codeword:PROMESSA & !codeword:ANTIBIOTICO}
? Antes do sétimo dia, corre primeiro à plataforma norte para levar o primeiro gole de água limpa a Nino -> [[final_fonte_nino_vivo]] {requires: dia<=7 & !codeword:PROMESSA & !codeword:ANTIBIOTICO}
? Antes do sétimo dia, vai direto ao guichê de Vó Benedita entregar a água limpa à Estação Paraíso -> [[final_fonte]] {requires: dia<=7}
? Mesmo depois do sétimo dia, corre à plataforma norte levando o antibiótico e a promessa -> [[final_fonte_nino_vivo]] {requires: dia>7 & codeword:ANTIBIOTICO & codeword:PROMESSA}
? Passou do sétimo dia; você desce a escada com os galões sabendo o preço do atraso -> [[final_fonte_nino_morto]] {requires: dia>7}

@node morte_afogamento_garganta
@act 4
@death

O último parafuso do flange parte como um tiro de fuzil. A tampa de ferro voa contra o seu peito e a coluna de água a sete bar de pressão entra na câmara de uma vez, jogando você contra a parede de concreto.

Em segundos, o frio enche a abóbada até o teto. Você tenta alcançar a escada em espiral, mas a correnteza gira em redemoinho e puxa suas botas para o fundo. Há uma ironia seca no último pensamento que atravessa a sua cabeça antes de tudo apagar: numa cidade que morre de sede há vinte e três anos, você encontrou água demais.

Sua aventura termina aqui.
