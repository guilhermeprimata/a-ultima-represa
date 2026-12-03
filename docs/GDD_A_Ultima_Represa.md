# A ÚLTIMA REPRESA
### Game Design Document: livro-jogo digital de sobrevivência pós-apocalíptica

> [!NOTE]
> Este é o documento-mestre do projeto. Os prompts de implementação ([PROMPTS_Implementacao.md](file:///C:/Users/bto-g/.gemini/antigravity/brain/24111305-bf94-4d03-a907-12a229b69535/PROMPTS_Implementacao.md)) tomam este GDD como **fonte única da verdade**. Se um prompt e o GDD se contradisserem, vale o GDD.

---

## 0. Ficha técnica

| Item | Definição |
|---|---|
| **Título** | A Última Represa |
| **Subtítulo de capa** | *Um livro-jogo de sobrevivência em que VOCÊ decide quem bebe e quem morre de sede.* |
| **Gênero** | Livro-jogo / RPG solo / ficção interativa, sobrevivência pós-apocalíptica |
| **Plataforma** | Navegador desktop (Chrome, Edge, Firefox, Safari recentes). Tablet em paisagem como alvo secundário |
| **Idioma** | Português do Brasil |
| **Público** | A partir de 14 anos: jogadores de RPG, saudosistas de livros-jogo, leitores de ficção distópica |
| **Duração** | De 40 a 90 min por partida. De 6 a 10 h para ver os 5 finais principais |
| **Extensão do livro** | Cerca de 200 nós narrativos, aproximadamente 400 páginas numeradas (o número exato sai do paginador) e 30 ilustrações |
| **Referências** | *A Cidadela do Caos* e *O Feiticeiro da Montanha de Fogo* (Fighting Fantasy), *Fabled Lands* (palavras-chave), *Mad Max*, *A Estrada* (McCarthy), *Ensaio sobre a Cegueira* (Saramago), *Cidade de Deus* (densidade urbana) |

---

## 1. Visão e pilares

**Visão em uma frase:** *é o livro que você achou no sebo, com as bordas amareladas e um cheiro de guardado, mas que lê você de volta.*

| Pilar | O que significa na prática |
|---|---|
| **1. Objeto físico crível** | Nada pode parecer interface de software. O livro, o caderno e os dados ficam numa mesa. A tinta foi absorvida pelo papel. As páginas têm peso, curvatura e sombra. |
| **2. Escolhas que custam** | Toda opção gasta alguma coisa: água, tempo, reputação ou sangue. Não existe opção "neutra e segura". |
| **3. Escassez como narrativa** | Os recursos são poucos e contados com tracinhos no caderno. A sede é um relógio. |
| **4. Literatura viva** | Prosa contemporânea, sensorial e direta. Frases curtas na ação, longas na contemplação. Nada de "eis que", "outrossim" ou tom de fábula medieval. |
| **5. Honestidade do acaso** | Os dados são rolados pelo jogador e visíveis na mesa. O jogo nunca rola escondido. |

---

## 2. O mundo

### 2.1 A Virada (o que aconteceu)
Faz **23 anos**. O calendário dos sobreviventes conta "anos depois da Virada" (d.V.). A Virada não foi uma bomba. Foi uma sequência:

1. **O Verão de Três Anos.** Uma seca contínua. Os reservatórios secaram um após o outro. Os rios viraram leitos de lama rachada.
2. **O Grande Apagão.** Sem água nas hidrelétricas, a rede elétrica caiu e nunca mais voltou inteira.
3. **Os Dias de Sal.** Saques, incêndios, a fuga de quem tinha carro e para onde ir. O governo "foi para o litoral reorganizar" e nunca mais deu notícia.
4. **A Chuva Ferrugem.** Quando a chuva finalmente voltou, veio avermelhada, carregada de cinza industrial e ácido. Queima a pele e envenena o que toca. Chove poucas vezes por ano, e todos temem.

### 2.2 A Caldeira
A antiga megalópole de 20 milhões, inspirada em São Paulo e nunca nomeada, hoje é chamada de **a Caldeira**: uma ilha de calor de concreto onde o meio-dia mata. Restam cerca de 200 mil pessoas em bolsões. A vida acontece **ao amanhecer, ao entardecer e à noite**. Ao meio-dia, a cidade é dos lagartos e dos mortos.

### 2.3 Regras do mundo
- **Água é tudo.** Ela serve de moeda, de lei, de fé e de arma.
- **Cargas** são a moeda de troca miúda: pilhas recarregáveis, carregadas em dínamos de manivela ou em painéis solares remendados. "Quanto custa?" se responde em cargas ou em litros.
- **Ninguém confia em ninguém de graça.** A hospitalidade tem preço, mas existe. Há bondade, e ela é cara.
- **Não há zumbis nem mutantes fantásticos.** Os perigos são humanos, climáticos e químicos. O horror vem da plausibilidade.
- **O azul é raro.** O céu é cor de ferrugem e fumaça. O azul pertence só à água limpa e ao uniforme do Consórcio, que se apropriou dela (veja a §11.4: isso orienta o uso da caneta Bic azul nas ilustrações).

---

## 3. Enredo

### 3.1 Premissa
Você é um(a) **buscador(a)** da **Vila Paraíso**, uma comunidade de 60 pessoas que vive numa estação de metrô soterrada. O velho filtro de osmose que mantinha a vila viva se rompeu. Sobraram **três galões azuis: sete dias de água**. Seu irmão caçula, **Nino**, de 9 anos, está com febre. A anciã, **Vó Benedita**, entrega a você um mapa desenhado à mão, com uma palavra circulada em caneta azul: **REPRESA**.

Dizem que o Consórcio, que controla a última represa da cidade, ainda vende água. Dizem também que cobra caro, e não só em cargas.

### 3.2 A grande verdade (a reviravolta central, escondida do jogador)
- A **Represa do Anjo** está com **4% do volume**. Vai secar em meses, e o Consórcio sabe disso há dois anos.
- Em segredo, a direção do Consórcio prepara a **Operação Arca**: fugir para o litoral com a elite, os caminhões-pipa e os últimos estoques, deixando a cidade morrer.
- Para manter o monopólio, o Consórcio **envenenou poços rivais** com resíduo industrial. A "doença dos Queimados" é obra dele.
- Debaixo do Distrito Queimado existe **a Garganta**: um poço profundo perfurado pouco antes da Virada, que alcança um aquífero imenso. O Consórcio o lacrou, porque água livre acabaria com o seu poder. Antes de partir, pretende **dinamitá-la**.
- A única pessoa viva que sabe operar a Garganta é **Ruth Okada**, ex-engenheira do Consórcio, hoje a "Mãe dos Queimados".

### 3.3 O arco maior, em quatro atos

```mermaid
flowchart LR
    A["ATO I · A Sede\nVila → Túneis → Feira"] --> B["ATO II · Terra de Ninguém\n3 rotas e alianças"]
    B --> C["ATO III · A Represa\nInfiltração e revelação"]
    C --> D["ATO IV · O Que Corre Debaixo\nGarganta, Arca e finais"]
```

| Ato | Páginas aprox. | Objetivo do jogador | Pergunta dramática | Virada de fim de ato |
|---|---|---|---|---|
| **I · A Sede** | 1–80 | Sair da vila, atravessar a Linha Morta e chegar à Feira do Viaduto | *Você consegue sobreviver lá fora?* | Na Feira, você descobre que o Consórcio parou de vender água há meses e que quem vai até a Represa não volta. |
| **II · Terra de Ninguém** | 80–230 | Escolher uma rota até a Represa (Rio Seco, Centro ou Subterrâneo) e conseguir um jeito de entrar | *Em quem você vai confiar?* | Você consegue um passe, um disfarce ou uma brecha. Ao mesmo tempo, a Rádio Última Hora capta a frase "Arca parte em três dias". |
| **III · A Represa** | 230–330 | Entrar na Cidade Limpa, negociar a água ou roubá-la | *O que você está disposto(a) a fazer por sete dias de água?* | Na Casa de Máquinas, você vê o nível real da Represa e os documentos da Arca e da Garganta. A missão muda: não basta salvar a vila. |
| **IV · O Que Corre Debaixo** | 330–400 | Chegar à Garganta antes da dinamite, reunir aliados e decidir o destino da água | *A água é de quem?* | Os finais. |

### 3.4 Batidas detalhadas por ato

**ATO I · A Sede**
1. *A notícia* (pág. 1–2): o filtro morre, Vó Benedita, o mapa e a primeira escolha.
2. *Preparativos*: Damião (mecânico, culpado e ressentido), Nino (despedida, que pode render a palavra-chave **PROMESSA**) e o armário de Seu Ezequiel (equipamento escolhido entre 3).
3. *A Linha Morta*: os túneis do metrô, ratos do tamanho de gatos, um carrinho de manutenção (o "Trem Fantasma") e o primeiro combate.
4. *Pirata*: um vira-lata caramelo de uma orelha só, preso num bueiro. Salvá-lo custa tempo e comida, e ele se torna companheiro.
5. *Os Toupeiras*: contrabandistas do subsolo cobram pedágio. Lá está **Mosca**, guia tagarela e pouco confiável.
6. *A superfície*: o primeiro entardecer na Caldeira, as ruínas e um bando de saqueadores.
7. *A Feira do Viaduto*: o Sino, a Juíza, Zé Pólvora, Tia Rosa e a revelação de fim de ato.

**ATO II · Terra de Ninguém** (três rotas que se cruzam: o jogador pode trocar de rota em pontos-chave)
- **Rota do Rio Seco (Cães de Lata):** cruzar o leito seco do antigo rio, sob os viadutos da Marginal, até o **Pátio de Sucata**. Você pode ser capturado(a) ou se oferecer como mecânico(a). Conhece **Boca-de-Ferro** e sua filha **Lua**. Em troca de um favor (roubar um caminhão-pipa do Consórcio), recebe uma carona blindada até a Comporta. Palavras-chave: **LUA**, **MOTOR**.
- **Rota do Centro (Igreja e Biblioteca):** a **Catedral Seca** e o **Pastor Abdias**, que guarda cisternas cheias enquanto prega a sede como virtude. **Irmã Cândida** duvida dele. Perto dali fica a **Biblioteca do Silêncio**, de **Dona Anésia**, que guarda a **Planta 7**: o mapa técnico da Garganta. Palavras-chave: **PLANTA**, **CÂNDIDA**, **CISTERNA**.
- **Rota Subterrânea (Toupeiras e Hospital):** galerias pluviais, o **Hospital São Lázaro** e o **Doutor Hilário**, que vende antibiótico em troca de "doações" de órgãos. É a única fonte do remédio do Nino. Daqui se chega ao **Distrito Queimado** pelo subsolo. Palavras-chave: **ANTIBIÓTICO**, **RUTH**.
- **A Torre (convergente, opcional):** em qualquer rota, um sinal de rádio leva até **Faísca**, de 14 anos, que transmite do alto de um prédio de escritórios. Ela intercepta a frequência do Consórcio. Palavra-chave: **FAÍSCA**, que libera informações sobre a Arca.

**ATO III · A Represa**
1. *A Comporta*: o posto de controle da Guarda Azul. Você entra com disfarce, com um passe comprado, como prisioneiro(a) ou à força (com o MOTOR dos Cães de Lata).
2. *A Cidade Limpa*: jardins regados, piscinas vazias usadas como depósitos, crianças de bochecha rosada. É um choque moral.
3. *Damião*: o mecânico da vila está aqui. Partiu antes de você e se vendeu ao Consórcio por um lugar na Arca. Você pode perdoá-lo, entregá-lo ou recrutá-lo.
4. *Audiência com Helena Valadares*: a Superintendente oferece **água para a sua vila em troca de você entregar Ruth Okada** (ou de trair os aliados que você fez).
5. *Casa de Máquinas*: a verdade. O nível real, a Operação Arca e a ordem de dinamitar a Garganta.
6. *Fuga*: perseguição pela crista da barragem, conduzida pelo **Capitão Cinzel**.

**ATO IV · O Que Corre Debaixo**
1. *Corrida ao Distrito Queimado*: o tempo conta; cada atraso aproxima a dinamite.
2. *Ruth Okada*: ela só confia em você se tiver **RUTH**, **PLANTA** ou o antibiótico para os doentes.
3. *Reunir aliados*: dependendo das palavras-chave e da reputação, chegam Cães de Lata (energia para as bombas), fiéis da Igreja (multidão), Toupeiras (túneis), Faísca (rádio para avisar a cidade).
4. *A Garganta*: a descida de 900 metros, a válvula-mestra e o confronto com Cinzel e com a equipe de demolição.
5. *A escolha final*: o destino da água.

### 3.5 Finais

| # | Final | Condição resumida | Tom |
|---|---|---|---|
| **1** | **A Fonte** (final verdadeiro) | Abrir a Garganta para todos, avisar a cidade pela Rádio (FAÍSCA), impedir a Arca e voltar à vila em até 7 dias | Esperança áspera. Epílogo cinco anos depois, com conselhos de água nos bairros |
| **2** | **O Senhor das Águas** | Tomar a Garganta para si ou para uma facção | Sombrio. Você virou o novo Consórcio |
| **3** | **Paraíso Primeiro** | Aceitar o acordo de Helena: água só para a sua vila | Amargo. A vila vive e a cidade queima |
| **4** | **O Dilúvio** | Explodir a barragem para impedir a Arca | Trágico e catártico. A Cidade Limpa é varrida, mas a água se perde |
| **5** | **A Arca** | Embarcar com o Consórcio | Frio. Último parágrafo: o litoral também está seco |
| **5b** | *Variantes de Nino* | Os finais 1–3 mudam se você passar do 7º dia (Nino morre) ou se tiver **PROMESSA** e **ANTIBIÓTICO** | Peso emocional |
| **†** | **Mortes** | Cerca de 35 nós de morte, cada um com uma última frase memorável | Curtos e secos, nunca gratuitos |

---

## 4. Arcos menores (side-quests)

| Arco | Onde | Resumo | Recompensa e efeito |
|---|---|---|---|
| **O Cão de Uma Orelha** | Linha Morta | Libertar Pirata do bueiro | Companheiro: +1 Força de Ataque e aviso de emboscadas |
| **A Dívida de Zé Pólvora** | Feira | Cobrar uma dívida de um Toupeira para o armeiro | Revólver e 4 munições, ou inimizade |
| **O Armário do Morto** | Vila | O passado de Seu Ezequiel, ex-guarda do Consórcio | Uniforme azul rasgado (disfarce parcial) e a palavra **EZEQUIEL** |
| **A Noiva do Rio Seco** | Pátio de Sucata | Lua quer fugir de um casamento arranjado com um chefe rival | Lua como companheira mecânica; Boca-de-Ferro passa a aliado ou a inimigo mortal |
| **Os Afogados** | Catedral Seca | Impedir o "batismo de sede" de um garoto | Cândida como aliada; acesso às cisternas |
| **O Livro Que Faltava** | Biblioteca | Anésia troca a Planta 7 por um livro específico (achado em outro local) | **PLANTA** |
| **Rádio Última Hora** | A Torre | Consertar o transmissor de Faísca | **FAÍSCA**; transmissões interlúdio |
| **O Preço do Remédio** | Hospital São Lázaro | Conseguir antibiótico sem pagar com o próprio corpo | **ANTIBIÓTICO** (ou perder Vigor máximo de forma permanente) |
| **A Chuva Ferrugem** | Evento móvel | Um temporal ácido pega você na superfície | Teste de Estrela; Contaminação |
| **O Traidor da Vila** | Cidade Limpa | O destino de Damião | Recrutá-lo libera o atalho de manutenção da barragem |
| **O Trem Fantasma** | Linha Morta | Um carrinho de manutenção movido a manivela | Atalho no tempo (economiza 1 dia) |

---

## 5. Personagens

> Retratos em texto que servem de guia para escrita e ilustração. Cada personagem tem **voz própria** (registro de fala), uma **contradição** e um **segredo**.

**VOCÊ, buscador(a) da Vila Paraíso.** Tem cerca de 20 anos e nasceu dois anos depois da Virada: nunca viu chuva limpa. Conhece os túneis, sabe ficar quieto(a) e tem medo de céu aberto. O jogador escolhe o nome e o gênero gramatical no caderno; o texto usa tokens `{o|a}`.

**Vó Benedita**, a anciã. Tem 83 anos e foi professora de química. Governa a vila do antigo guichê de bilhetes. *Voz:* seca, irônica, precisa. *Contradição:* ama todos e sacrifica qualquer um. *Segredo:* ela sabe que a Represa está morrendo e mandou você mesmo assim, porque esperança também é recurso.

**Nino**, o irmão. Tem 9 anos, desenha foguetes nas paredes com carvão e está com febre. Não aparece muito, mas é o coração da história. *Detalhe recorrente:* um desenho dele dobrado no bolso da mochila.

**Damião**, o mecânico. Tem 35 anos e tentou consertar o filtro. Partiu escondido na noite anterior para "resolver sozinho" e se vendeu ao Consórcio. *Voz:* defensiva, cheia de desculpas técnicas. *Contradição:* covarde e leal ao mesmo tempo.

**Mosca**, o Toupeira guia. Tem idade indefinida, é magro e fala sem parar. Coleciona chaves que não abrem nada. *Voz:* gíria, piadas fora de hora. *Segredo:* recebe do Consórcio para contar quem passa pelos túneis, e pode se redimir.

**Pirata**, o cão. Vira-lata caramelo, uma orelha só, um olho de cada cor. Não late, rosna baixo. Se ele morrer, o texto **nunca** é gratuito.

**A Juíza do Sino (Dona Marta)**. Tem 60 anos e é a lei da Feira do Viaduto. Quem saca uma arma sob o Viaduto "ouve o sino" (é expulso, ou coisa pior). *Voz:* lenta e solene, com humor ácido.

**Zé Pólvora**, o armeiro. Tem um olho de vidro e dez dedos, "por enquanto". Recarrega cartuchos à mão.

**Tia Rosa**, a cozinheira. Vende "espetinho de gato, digo, de frango" e sabe de tudo.

**Boca-de-Ferro (Sebastião Ferro)**, chefe dos Cães de Lata. Tem 50 anos e uma mandíbula de aço rebitada no lugar da sua. Foi caminhoneiro. *Voz:* poucas palavras, metálicas. *Código:* nunca mente e nunca perdoa. *Contradição:* brutal, mas é o único líder que divide a água igualmente entre os seus.

**Lua Ferro**, a filha. Tem 19 anos, é mecânica genial e quer ver o mar. *Voz:* rápida e debochada. Pode virar companheira e uma das grandes figuras do final.

**Pastor Abdias Lírio**, da Igreja do Último Dilúvio. Carismático, voz de rádio AM, prega que a sede purifica. *Segredo:* três cisternas cheias sob o altar.

**Irmã Cândida**, acólita. Tem 17 anos e cicatrizes de autoflagelação nas mãos. *Arco:* da fé cega à fé própria.

**Dona Anésia**, a bibliotecária. Tem 80 anos e enxerga pouco. Lê com uma lupa e com a ponta dos dedos. Trata livros como pessoas e pessoas como livros. *Voz:* citações truncadas e gentileza firme.

**Faísca (Beatriz)**, a radialista. Tem 14 anos. Transmite a **Rádio Última Hora** da cobertura de um prédio de escritórios. *Voz:* locutora de FM imitando os pais que ela mal lembra.

**Doutor Hilário Bento**, do Hospital São Lázaro. Educado, limpo demais, de jaleco sempre branco. Vende vida a prestação. Um dos vilões mais assustadores, justamente por ser razoável.

**Ruth Okada**, a Mãe dos Queimados. Tem 58 anos, foi engenheira hidráulica do Consórcio e tem a pele manchada pela contaminação. Desenhou a Garganta. *Voz:* técnica, cansada, com uma ternura enterrada.

**Helena Valadares**, a Superintendente do Consórcio. Tem 55 anos e é a antagonista principal. Elegante e racional: acredita que salvar 2 mil é melhor do que deixar 200 mil morrerem juntos. *Voz:* calma e corporativa, eufemismos ("racionalização", "realocação"). Nunca levanta a voz.

**Capitão Bruno "Cinzel" Saraiva**, chefe da Guarda Azul. Tem 40 anos e é o executor. Cego de um olho, usa a farda azul impecável. É o chefe de combate do final (PERÍCIA 11, VIGOR 18).

---

## 6. Facções

| Facção | Símbolo | Território | Quer | Oferece | Reputação inicial |
|---|---|---|---|---|---|
| **O Consórcio** | Gota azul num círculo | Represa do Anjo, Cidade Limpa | Ordem, monopólio, a Arca | Água, segurança | 0 |
| **Cães de Lata** | Calota com dentes | Rio Seco, Pátio de Sucata | Combustível, peças, liberdade | Motores, força bruta | −1 |
| **Igreja do Último Dilúvio** | Mão aberta com gota | Catedral Seca | Fiéis e obediência | Abrigo, multidão | 0 |
| **Toupeiras** | Rato com chave | Túneis e galerias | Lucro e neutralidade | Passagem, contrabando, informação | 0 |
| **Os Queimados** | Espiral (poço) | Distrito Queimado | Justiça e sobrevivência | A Garganta | −2 (temidos por boatos) |
| **A Feira** | Sino | Viaduto das Almas | Paz comercial | Comércio, notícias | +1 |

A reputação vai de **−3 a +3** e é marcada no caderno com tracinhos. Abaixo de −2 em uma facção, os encontros com ela começam hostis. Acima de +2, ela pode aparecer no Ato IV.

---

## 7. Locações

> Cada locação tem um **sentido dominante** (o que se ouve, cheira e sente), que o texto deve evocar em toda visita.

| Locação | Descrição | Sentido dominante |
|---|---|---|
| **Vila Paraíso** | Estação de metrô soterrada; plataformas viraram casas de lona; o guichê é o "palácio" da Vó | Cheiro de vela, eco de vozes baixas |
| **A Linha Morta** | Túneis do metrô, trilhos enferrujados, vagões tombados usados como tocas | Gotejar inexistente (não há água), guinchos de ratos, escuridão total |
| **Viaduto das Almas e a Feira** | Mercado sob um viaduto colossal: lonas, carrinhos de supermercado, o Sino no centro | Fritura, gritaria de pregão, metal batendo |
| **O Rio Seco** | Leito rachado do antigo rio poluído; carcaças de barcos e carros; viadutos da Marginal | Poeira, calor que treme o ar, ronco de motores ao longe |
| **Pátio de Sucata** | Fortaleza dos Cães de Lata num trevo desabado; muralhas de carros empilhados | Graxa, solda, música de motor |
| **Catedral Seca** | Catedral neogótica com os vitrais estourados; cânticos; fiéis com os lábios rachados | Silêncio de igreja, incenso de borracha queimada |
| **Biblioteca do Silêncio** | Biblioteca municipal com as estantes intactas; Anésia mora no subsolo | Papel velho, poeira dourada nos feixes de luz |
| **A Espinha e a Torre** | A grande avenida dos arranha-céus, prédios mortos como vértebras; a Torre de Faísca no topo | Vento, altura, chiado de rádio |
| **Hospital São Lázaro** | Hospital abandonado; um único andar iluminado e limpo demais | Álcool, desinfetante, silêncio clínico |
| **Distrito Queimado** | Zona industrial a leste, tanques químicos e chaminés; os Queimados vivem em galpões | Cheiro químico doce, chão manchado de cores |
| **A Comporta** | Posto de controle da Guarda Azul: arame, holofotes, filas de gente com galões vazios | Ordens em megafone, choro contido |
| **Cidade Limpa** | Bairro murado ao pé da barragem: gramados verdes, escola, padaria; obsceno pelo contraste | Grama molhada (cheiro esquecido), risos de crianças |
| **Represa do Anjo e Casa de Máquinas** | Paredão de concreto, a lâmina d'água miserável lá embaixo, turbinas paradas | Zumbido elétrico, eco gigantesco |
| **A Garganta** | Poço de 900 m, escadas de serviço, a válvula-mestra; no fundo, o som de água correndo | Frio (pela primeira vez no livro), umidade |

---

## 8. Sistema de regras

### 8.1 Atributos (gerados no início com os dados da mesa)
| Atributo | Fórmula | Significado |
|---|---|---|
| **PERÍCIA** | 1d6 + 6 (7–12) | Habilidade em luta, agilidade, mãos |
| **VIGOR** | 2d6 + 12 (14–24) | Vida e resistência. Chegou a 0, você morre |
| **ESTRELA** | 1d6 + 6 (7–12) | Sorte ("ter estrela"). Diminui 1 a cada uso |

Os valores iniciais são os **máximos**. Não se ultrapassa o valor inicial, salvo quando o texto disser.

### 8.2 Testes
- **Teste de Estrela:** role 2d6. Se o resultado for **≤ ESTRELA**, você *teve estrela*. Seja qual for o resultado, **ESTRELA −1**.
- **Teste de Perícia:** role 2d6. Se o resultado for **≤ PERÍCIA**, você teve sucesso. A Perícia não diminui.

### 8.3 Combate corpo a corpo
1. Role 2d6 e some a sua PERÍCIA (mais o bônus da arma e o do Pirata): essa é a **sua Força de Ataque**.
2. Role 2d6 e some a PERÍCIA do inimigo: essa é a **Força de Ataque dele**.
3. Quem tiver a Força maior fere o outro e tira o dano da arma (padrão 2) do VIGOR dele. Empate: ninguém é ferido.
4. **Estrela no combate:** depois de ferir, teste a Estrela. Se tiver estrela, o dano sobe +1; se não, cai −1. Depois de ser ferido, teste a Estrela: com estrela, o dano recebido cai −1; sem estrela, sobe +1.
5. **Fuga:** só é possível quando o texto oferecer, e custa 2 de VIGOR.

### 8.4 Armas de fogo
**Disparo:** gaste 1 MUNIÇÃO e faça um Teste de Perícia. Se acertar, o dano é de 1d6 + 2. O texto pode dizer que o barulho atrai inimigos.

| Arma | Bônus de Força | Dano |
|---|---|---|
| Mãos nuas | −2 | 1 |
| Faca (inicial) | 0 | 2 |
| Facão / cano de ferro | +1 | 2 |
| Machadinha | 0 | 3 |
| Revólver | disparo | 1d6+2 |
| Espingarda | disparo (+1 no teste) | 1d6+3 |

### 8.5 Recursos e sobrevivência
| Recurso | Inicial | Máx. | Uso |
|---|---|---|---|
| **ÁGUA** (porções de cantil) | 2 | 6 | Consumida no fim de cada dia |
| **COMIDA** (rações) | 2 | 6 | Consumida no fim de cada dia, ou comida a qualquer momento: +3 VIGOR |
| **MUNIÇÃO** | 0 | 12 | Disparos |
| **REMÉDIOS** | 1 | 4 | +4 VIGOR, ou cura a Febre |
| **CARGAS** | 3 | ilimitado | Moeda |

- **☼ Fim do Dia:** alguns nós trazem o símbolo ☼. Marque um dia no caderno e consuma 1 ÁGUA e 1 COMIDA. Faltou água: −3 VIGOR. Faltou comida: −2 VIGOR.
- **Relógio dos Sete Dias:** a vila tem água até o fim do 7º dia. O total de dias muda os finais.
- **CONTAMINAÇÃO (0–6):** sobe com a Chuva Ferrugem, a água suja e o Distrito Queimado. Com 3 ou mais: −1 PERÍCIA. Com 6: morte. O remédio *Anti-tox* reduz 2.

### 8.6 Palavras-chave, itens e companheiros
- **Palavras-chave** (em maiúsculas, anotadas no caderno) liberam ramos: PROMESSA, EZEQUIEL, PIRATA, MOSCA, SINO, LUA, MOTOR, PLANTA, CÂNDIDA, CISTERNA, ANTIBIÓTICO, RUTH, FAÍSCA, ARCA, DAMIÃO, ENTRE OUTRAS.
- **Itens-chave**: Carta da Vó, Mapa da Vó, Uniforme Azul Rasgado, Passe da Comporta, Livro de Anésia, Planta 7, Chave da Válvula, Rádio de Bolso, Máscara de Gás.
- **Equipamento inicial:** faca, mochila (até 8 itens), cantil, lanterna de dínamo, Carta e Mapa da Vó, 3 cargas e **1 extra à escolha**: Máscara de Gás, Kit Médico (+2 Remédios) ou Estilingue com 10 pedras (disparo silencioso, dano 2).
- **Companheiros** (no máximo 2 ao mesmo tempo): Pirata, Mosca, Lua, Cândida, Damião. Cada um tem um efeito mecânico e cenas próprias.

### 8.7 Modos de jogo
| Modo | Comportamento |
|---|---|
| **Assistido** (padrão) | O caderno se preenche sozinho com a letra do jogador. Opções impossíveis (sem a palavra-chave, sem o item, resultado de dado incompatível) aparecem **riscadas a lápis** e não respondem ao clique. Combate calculado pela mesa |
| **Purista** | Nada é imposto. O jogador anota, calcula e decide se é honesto. Todas as opções ficam clicáveis. O caderno só registra o que o jogador escrever |
| **"Dedo na página"** | Nos dois modos, uma vez por partida, você pode "deixar o dedo" na página anterior e voltar atrás, uma homenagem à trapaça clássica. Uma pequena marca de dedo de grafite fica na página para sempre |

### 8.8 Metas de balanceamento
- Primeira partida às cegas: de 15 a 25% de chance de chegar a qualquer final não-morte.
- Rota ideal conhecida: 70% ou mais (o resto é dado).
- **Nenhum caminho obrigatório único** para o Final 1: há pelo menos 3 combinações de palavras-chave que o liberam. Isso evita a armadilha de *Creature of Havoc*.
- Nenhum combate obrigatório deve ter mais de 40% de chance de morte para um personagem mediano (PER 9, VIG 19).

---

## 9. Estrutura do livro

### 9.1 Anatomia física
| Seção | Páginas | Conteúdo |
|---|---|---|
| Capa | — | Ilustração de capa e título em tipografia de impressão (com ruído de offset) |
| Folha de rosto, créditos, ficha catalográfica fictícia ("1ª edição, 2011") | i–iv | Reforça a ilusão de um livro com 15 anos |
| "Como jogar" | v–x | Regras escritas como num livro-jogo clássico, com exemplos de combate |
| Folha de Aventura (modelo) | xi | É a ponte para o caderno da mesa |
| Mapa da Caldeira (ilustrado, a lápis) | xii | Página dupla com o mapa desenhado à mão |
| **Aventura** | 1–~400 | Nós narrativos |
| Página final em branco e contracapa | — | Anotação a lápis de um "dono anterior" (easter egg) |

### 9.2 Convenção de página (fiel ao wireframe do usuário)
- A página aberta mostra **duas páginas**: a **esquerda é ímpar e a direita é par** (11 | 12), como no esboço enviado. O fólio (número) fica no rodapé central.
- **Cada nó narrativo começa no topo de uma página nova**, com o número da página em destaque, bem grande e em negrito, como os números de seção dos livros-jogo clássicos.
- Um nó típico ocupa **cerca de 1,5 página**: o texto corre pela esquerda e termina na direita, onde aparecem as opções (exatamente como no wireframe). Os nós curtos (mortes, transições) podem ocupar meia página. O espaço restante vira respiro, uma vinheta ou uma ilustração.
- As opções seguem o formato: `1 – Texto da escolha (pág. 89)`.
- **O texto nunca menciona números de página diretamente:** o autor escreve referências por ID (`[[tunel_norte]]`) e o **paginador** resolve tudo para números de página depois da diagramação. Assim o livro pode ser reescrito sem quebrar links.

### 9.3 Forma do grafo
Estrutura em **"rede de pesca"**: os ramos se abrem e voltam a convergir em **gargalos narrativos** (fim de cada ato), o que mantém o volume de escrita controlado.

```mermaid
flowchart TD
    V["Vila (8 nós)"] --> T["Linha Morta (14)"]
    V --> S["Superfície (10)"]
    T --> F{"Feira · gargalo 1"}
    S --> F
    F --> R1["Rio Seco (30)"]
    F --> R2["Centro (30)"]
    F --> R3["Subterrâneo (30)"]
    R1 <--> R2
    R2 <--> R3
    R1 --> C{"Comporta · gargalo 2"}
    R2 --> C
    R3 --> C
    C --> CL["Cidade Limpa (30)"]
    CL --> M{"Casa de Máquinas · gargalo 3"}
    M --> G["Ato IV · Garganta (30)"]
    G --> E["5 finais + variantes"]
```

**Orçamento:** cerca de 200 nós, dos quais aproximadamente 35 são mortes, 12 finais/variantes e 15 são interlúdios de rádio ou ilustração. Total aproximado: 75 mil palavras.

---

## 10. Interface e experiência (a mesa)

### 10.1 Layout (do wireframe do usuário)

```
┌──────────────────────────────────────────────────────────────┐
│        ┌──────────────────────────┐      ┌────┐     [menu]   │
│        │ CADERNO (letra à mão)    │      │ ⚄⚀ │              │
│        └──────────────────────────┘      └────┘              │
│     ┌───────────────────────┬───────────────────────┐        │
│     │                       │                       │        │
│     │   página ímpar (11)   │   página par (12)     │        │
│     │                       │   opções 1–4 (pág. N) │        │
│     │          11           │          12           │        │
│     └───────────────────────┴───────────────────────┘        │
└──────────────────────────────────────────────────────────────┘
```

**Mesa de leitura:** uma superfície de madeira gasta (ou fórmica de mesa de cozinha) vista de cima, com uma luz de luminária quente vinda do canto superior esquerdo e uma vinheta suave. O livro aberto fica no centro, maior que tudo. O **caderninho** (espiral, pautado, com orelhas) fica em cima, à esquerda. Os **dados** (um ou dois, de plástico branco com pontos pretos) ficam no alto, à direita. O **menu** é um post-it ou um marcador de página de papel no canto superior direito.

### 10.2 O livro
- Volume visível: as bordas das duas pilhas de páginas mostram a espessura conforme o progresso. A pilha da esquerda cresce à medida que você avança.
- Curvatura: as páginas afundam levemente perto da lombada (sombra de calha) e sobem nas bordas.
- Fita marcadora de tecido vermelho desbotado, solta na lombada. Ela é o "salvar".

### 10.3 Opções: hover e clique
- **Hover:** um **sublinhado a grafite se desenha** sob a opção em cerca de 250 ms, com traço irregular de lápis, e a área ganha uma **leve sombra de dedo** (escurecimento quente, difuso, de 4 a 6% de opacidade). O cursor vira uma ponta de lápis. Nada de caixas, brilhos ou cores de interface.
- **Opção indisponível (Assistido):** um risco a lápis atravessa a linha, sem hover.
- **Clique:** o número da página é **circulado a lápis** (cerca de 300 ms) e a sequência de passagem de páginas começa (§12).
- **Chegada:** o número grande no topo do nó de destino recebe uma breve "batidinha" de grafite (um ponto que esmaece) para orientar o olhar.

### 10.4 O caderno
- Caderninho espiral (A6), com papel pautado levemente amarelado, aberto sobre a mesa. Clicar nele **amplia** o caderno para uma vista de leitura.
- **Abas desenhadas** (como orelhas de post-it): *Ficha* (atributos com valores riscados e reescritos, ex.: ~~19~~ 17), *Mochila*, *Palavras-chave*, *Dias* (sete quadradinhos desenhados), *Reputação* (tracinhos), *Combate* (rascunho de rodadas) e *Notas livres*.
- **Escrita:** fonte manuscrita (por exemplo *Caveat* para o grafite e *Kalam* para a caneta azul). As entradas novas aparecem com **animação de escrita** (revelação progressiva com leve tremor). As alterações de valor riscam o número antigo e escrevem o novo ao lado; nada é apagado.
- **Notas do jogador:** área livre, digitada com fonte manuscrita e variação aleatória por letra (rotação ±2°, baseline ±1px, alternância entre 2 ou 3 glifos alternativos). Tem uma mini-ferramenta "desenhar" (traço a lápis com o mouse) para mapas rabiscados.
- **Primeira página:** "Este caderno pertence a: ______", onde o jogador escreve o nome e marca ○ buscador / ○ buscadora.

### 10.5 Os dados
- Dados 3D de plástico branco, com cantos arredondados, pontos pretos levemente encardidos e um arranhão.
- Clicar neles (ou pressionar a barra de espaço) faz com que sejam **arremessados** com física (quicam, batem na borda da área e assentam). Um botão de papel alterna entre 1 e 2 dados.
- O resultado vai para o caderno no contexto atual ("Teste de Estrela: 8 ✓").
- **Honestidade:** a física decide o resultado. A face para cima é lida, não sorteada antes.

### 10.6 Menu (o marcador de página de papel)
Continuar · Novo Jogo (com rolagem dos atributos na mesa) · Modo (Assistido / Purista) · Som · Qualidade gráfica (Alta / Média / Leve) · Tamanho do texto · Créditos · Sair para a capa.

### 10.7 Acessibilidade
- Navegação por teclado (de 1 a 4 escolhe a opção; Enter confirma; D rola os dados; C abre o caderno).
- Camada de texto invisível e semântica, espelhando cada página para leitores de tela.
- Opção de "papel limpo", que reduz manchas e ruído para quem tem baixa visão.
- Respeito a `prefers-reduced-motion` (a animação de páginas é encurtada para cerca de 600 ms).

---

## 11. Direção de arte: papel, impressão e ilustrações

### 11.1 O papel (gerado proceduralmente e com semente por página)
| Camada | Técnica | Parâmetros |
|---|---|---|
| **Cor-base** | Gradiente radial | Centro `#EFE4C8`, bordas `#E0CB9C`. O amarelamento é mais forte nas **margens externas e no topo** (áreas mais expostas ao ar), como num livro de 15 anos |
| **Fibras** | Ruído anisotrópico (curl noise) alinhado à "direção da máquina" (vertical) | Fibras longas, quase invisíveis (contraste de 2 a 3%) |
| **Microtextura e grão** | fBm de 5 oitavas e um mapa de altura (normal map) | Relevo sutil que reage à luz da luminária |
| **Células e poros** | Diagrama de Voronoi (células de 3 a 7 px a 2x) | Cada célula tem uma **capacidade de absorção** própria (0,6 a 1,4), usada pela tinta |
| **Foxing** | Manchas castanhas pontuais, em aglomerados | De 0 a 12 por página, mais frequentes perto das bordas |
| **Manchas raras** | Anel de café, gota d'água seca, marca de dedo engordurado | Com probabilidade de 3 a 6% por página e semente fixa (a mesma página tem sempre a mesma mancha) |
| **Danos** | Orelha dobrada no canto, vinco, pequena rasgadura na borda | Raros, com vinco persistente |
| **Show-through** | O texto do verso aparece espelhado e muito fraco | 3 a 5% de opacidade, borrado |
| **Calha** | Sombra e escurecimento perto da lombada | Gradiente e oclusão ambiente |

### 11.2 A impressão: tinta absorvida, não "texto sobre imagem"
O texto **nunca** é desenhado como texto vetorial chapado. Cada página é **"impressa"** num pipeline que simula tinta de offset sendo absorvida pelas fibras há 15 ou 20 anos:

1. **Deposição.** O texto é rasterizado (Canvas 2D a 2x ou 3x) com imperfeições de prensa: baseline ±0,3 px, rotação por glifo ±0,15°, **densidade de tinta por glifo** de 0,82 a 1,0, variação de pressão por linha, um leve **gradiente de entintamento** pela página (um lado mais carregado) e raras **falhas de tinta** (falhas parciais em glifos guiadas por ruído).
2. **Absorção capilar (por célula).** Uma simulação em GPU com ping-pong, de 6 a 12 iterações. Cada texel de tinta pertence a uma célula de Voronoi com capacidade *C*. A tinta que excede a capacidade da célula **transborda para as células vizinhas**, com peso dado pelo alinhamento com a direção da fibra e pela capacidade livre do vizinho. O resultado são bordas orgânicas, *feathering* microscópico ao longo das fibras, contra-formas de "e" e "a" levemente fechadas e serifas engordadas de forma irregular.
3. **Assentamento.** A tinta acumula mais nos vales do mapa de altura e menos nos picos. Uma curva não-linear converte densidade em opacidade.
4. **Envelhecimento.** A cor da tinta é um preto quente, nunca `#000` (`#1E1B18`), com leve desbotamento (−6% de densidade). Um **halo de óleo** de 1 a 2 px, castanho-amarelado e a 3% de opacidade, envolve os glifos.
5. **Composição.** A tinta é multiplicada sobre o papel, recebe o show-through do verso e a iluminação da cena.
6. **Bake e cache.** Cada página é renderizada **uma vez** para textura (2048×2900 px no modo Alta), num Web Worker com OffscreenCanvas e WebGL2. As páginas vizinhas são pré-processadas e guardadas num cache LRU de cerca de 24 páginas.

**Tipografia do livro:** uma serifada de texto com cara de livro brasileiro dos anos 2000, legível e nada medieval. Sugestões, todas OFL: **Literata**, **Crimson Pro** ou **Source Serif 4**, com corpo de 11 a 11,5 pt equivalente e entrelinha de 1,45. Os números de nó e os títulos usam uma grotesca condensada em negrito (**Oswald** ou **Barlow Condensed**). Para as letras de rádio e os documentos do Consórcio, uma máquina de escrever (**Special Elite**).

### 11.3 As ilustrações
- **Técnica (obrigatória):** lápis grafite (HB e 4B) sobre papel sulfite A4 comum, com hachuras, esfumado de mão, marcas de borracha, linhas de construção aparentes e bordas que somem no branco. **Destaques pontuais em caneta Bic azul.**
- **Reprodução no livro:** as ilustrações são tratadas como **reproduções impressas** do desenho original. O fundo branco do sulfite é removido (níveis), o resultado é multiplicado sobre o papel do livro e passa por uma versão leve do pipeline de absorção. O azul da Bic é preservado num canal separado e impresso com o mesmo envelhecimento.
- **Composição na página:** página inteira, meia página (superior ou inferior) ou vinheta pequena no fim de um nó.

### 11.4 Gramática do azul (regra de direção de arte)
A caneta azul **só** aparece em: **água** (sempre), **símbolos e fardas do Consórcio**, a **palavra REPRESA** no mapa da Vó e, no máximo, um elemento emocional por ilustração (o desenho de foguete do Nino, por exemplo). Assim, o azul vira linguagem: o leitor aprende que azul é ao mesmo tempo poder e salvação.

### 11.5 Lista de ilustrações (30)
| # | Uso | Assunto |
|---|---|---|
| 01 | Capa | Buscador(a) e Pirata diante da Caldeira; represa ao fundo em azul |
| 02 | Frontispício | Os três galões azuis no guichê da Vó |
| 03 | Página dupla xii | Mapa da Caldeira desenhado à mão (rótulos tipografados depois, não pela IA) |
| 04 | Ato I | Vó Benedita atrás do vidro rachado |
| 05 | Ato I | Nino dormindo, com o desenho de foguete (em azul) |
| 06 | Ato I | A Linha Morta: vagão tombado, olhos de ratos |
| 07 | Ato I | Pirata no bueiro |
| 08 | Ato I | Mosca com o molho de chaves |
| 09 | Ato I | A Feira do Viaduto |
| 10 | Ato I | A Juíza e o Sino |
| 11 | Ato II | O Rio Seco ao entardecer |
| 12 | Ato II | Boca-de-Ferro (retrato) |
| 13 | Ato II | Lua sob um caminhão, com chave inglesa |
| 14 | Ato II | Catedral Seca: fiéis, vitrais estourados |
| 15 | Ato II | Pastor Abdias no púlpito |
| 16 | Ato II | Biblioteca do Silêncio, com Anésia e a lupa |
| 17 | Ato II | Faísca na cobertura, com antenas |
| 18 | Ato II | Hospital São Lázaro: corredor limpo demais, Dr. Hilário |
| 19 | Ato II | A Chuva Ferrugem caindo sobre a avenida |
| 20 | Ato III | A Comporta: fila de galões vazios |
| 21 | Ato III | Cidade Limpa: crianças num gramado (aspersor em azul) |
| 22 | Ato III | Helena Valadares à mesa, copo d'água azul |
| 23 | Ato III | Capitão Cinzel |
| 24 | Ato III | Casa de Máquinas: régua de nível quase vazia |
| 25 | Ato IV | Ruth Okada entre os Queimados |
| 26 | Ato IV | A Garganta: escada em espiral para o escuro |
| 27 | Ato IV | A válvula-mestra; jato d'água em azul |
| 28 | Final 1 | Crianças sob a água (todo o jorro em azul) |
| 29 | Morte (genérica) | Mochila abandonada na poeira |
| 30 | Contracapa / epílogo | O foguete de Nino desenhado numa parede, em azul |

**Referências de estilo geradas:** são a "bíblia visual". Todo prompt de ilustração deve citá-las.

````carousel
![Ref. 01: A saída da Vila (ilustração 01 / capa). Só a água da represa está em Bic azul](C:/Users/bto-g/.gemini/antigravity/brain/24111305-bf94-4d03-a907-12a229b69535/ref_01_saida_da_vila_1796327286067.jpg)
<!-- slide -->
![Ref. 02: Boca-de-Ferro (ilustração 12). A ficha de água roubada do Consórcio está em Bic azul](C:/Users/bto-g/.gemini/antigravity/brain/24111305-bf94-4d03-a907-12a229b69535/ref_02_boca_de_ferro_1796327167235.jpg)
<!-- slide -->
![Ref. 03: A Feira do Viaduto (ilustração 09). Os galões de água estão em Bic azul](C:/Users/bto-g/.gemini/antigravity/brain/24111305-bf94-4d03-a907-12a229b69535/ref_03_feira_do_viaduto_1796327301154.jpg)
````

> [!NOTE]
> Ajuste observado nas referências: a Ref. 03 mostra placas com ícones e um "DAIO" legível que deve ser evitado. Nos prompts finais de ilustração, reforce "sem letras, sem números, placas só com pictogramas". Além disso, o Pirata deve ter **uma orelha só** visivelmente cortada (na Ref. 01 isso ficou ambíguo).

---

## 12. A animação de passar páginas

### 12.1 A folha
- Cada folha é uma malha de 48×32 segmentos (Three.js) com a frente e o verso texturizados pelas páginas "impressas".
- **Deformação:** curvatura em torno de um cilindro móvel (*page curl*), com raio que diminui no meio do movimento e eixo levemente inclinado (a folha é pega pelo canto inferior), além de elevação e um pequeno "chicote" na assentada.
- **Luz:** normais recalculadas, com especular quase nulo (papel fosco) e realce suave na dobra.
- **Sombra:** uma sombra projetada, suave e dinâmica, sobre a página de baixo e sobre a pilha.
- **Som:** um farfalhar curto por folha, com variação de tom. Em sequência rápida, os sons se fundem num "ruflar".

### 12.2 Sequência multi-página com aceleração e desaceleração
O número de folhas a passar é `n = |folhaDestino − folhaAtual|`. A direção é para frente ou para trás.

**Duração total:**

$$T(n) = \min\left(0{,}8 + 0{,}55 \cdot n^{0{,}6},\; 7{,}0\right)\ \text{s}$$

**Momento de partida da folha *i*.** A curva acumulada de folhas segue uma *smoothstep* \(S(u)=u^2(3-2u)\): o ritmo começa lento, acelera no meio e desacelera no fim. Cada folha parte no instante obtido pela inversa:

$$t_i = T \cdot S^{-1}\!\left(\tfrac{i}{n}\right),\qquad S^{-1}(y) = \tfrac{1}{2} - \sin\!\left(\tfrac{1}{3}\arcsin(1-2y)\right)$$

**Duração de voo de cada folha** (lenta nas pontas, rápida no meio):

$$d_i = 0{,}85 - 0{,}57 \cdot \sin\!\left(\pi \tfrac{i}{n}\right)\ \text{s}$$

**Folhas simultâneas:** naturalmente, até 6 a 10 no auge. Cada folha tem um pequeno jitter de ângulo e de raio, para não parecerem clones.

**Saltos longos (n > 48):** só 48 folhas são animadas. Cada folha intermediária representa um bloco de páginas. As 6 primeiras e as 6 últimas usam as texturas verdadeiras; as do meio usam texturas de baixa resolução (que passam rápido demais para serem lidas). A espessura das pilhas se atualiza continuamente.

**Para trás:** a mesma curva, espelhada (a folha volta da esquerda para a direita).

**Chegada:** a última folha assenta com um "chicote" amortecido (overshoot de 2°), seguido da batidinha de grafite no número do nó.

---

## 13. Áudio
- **Ambiente:** a sala silenciosa de quem lê sozinho à noite: um relógio distante, um ventilador velho e a cidade lá fora apenas sugerida. O volume é baixo.
- **Efeitos:** farfalhar de página (8 variações), ruflar de várias páginas, dados batendo na madeira, lápis riscando, caneta Bic clicando, caderno abrindo.
- **Fonte:** gravações CC0 (freesound, com créditos) ou síntese com WebAudio para o farfalhar (ruído filtrado com envelope).
- **Sem música durante a leitura.** Só um tema discreto de violão e ruído de rádio na capa e nos finais.

---

## 14. Arquitetura técnica

| Camada | Tecnologia |
|---|---|
| Build | Vite + TypeScript (strict) |
| Render 3D | Three.js (mesa, livro, folhas, dados) |
| Shaders | GLSL (papel, absorção de tinta, iluminação) |
| Física dos dados | `cannon-es` |
| Paginação | Script Node (`tools/paginate.ts`) que usa as **mesmas métricas de fonte** do runtime (via `@napi-rs/canvas` ou Playwright headless) |
| Estado | Máquina de estados pura em TS (`engine/`), serializável e testável |
| Persistência | `localStorage` (autosave a cada página e 3 slots de "fita marcadora") |
| Testes | Vitest (motor e compilador) e Playwright (fluxos e screenshots visuais) |

### 14.1 Formato de autoria dos nós (`content/**/*.node.md`)
```markdown
@node tunel_norte
@act 1
@illustration ill_06_linha_morta half-top
@enter day? no ; contamination +0
@combat RATO-GIGANTE PER=6 VIG=5 ; win=[[tunel_ratos_vitoria]] ; flee=[[vila_retorno]] after=2

Texto em prosa. Tokens de gênero: você está cansad{o|a}.
Efeitos inline: {{agua -1}} {{codeword +PIRATA}} {{item +lanterna}}

? Seguir pelo trilho da esquerda -> [[tunel_bifurcacao]]
? Se tiver a palavra-chave MOSCA, chamar por ele -> [[mosca_aparece]] {requires: codeword:MOSCA}
? Teste sua ESTRELA -> pass:[[tunel_sorte]] fail:[[tunel_azar]]
```

### 14.2 Pipeline
```mermaid
flowchart LR
    A["content/*.node.md"] --> B["compiler\n(parse + validação)"]
    B --> C["book.graph.json"]
    C --> D["paginator\n(métricas reais de fonte)"]
    D --> E["book.pages.json\n(páginas, linhas, hit-boxes, links resolvidos)"]
    E --> F["runtime: print worker\n(papel + tinta → textura)"]
    F --> G["Three.js: livro, folhas, mesa"]
    C --> H["validator + simulador\n(alcance, mortes, balanceamento)"]
```

### 14.3 Estrutura de pastas
```
a-ultima-represa/
├─ docs/ (GDD, PROMPTS, PROGRESS.md, STYLE_GUIDE.md)
├─ content/ act1/ act2/ act3/ act4/ endings/ frontmatter/
├─ assets/ illustrations/raw/ illustrations/processed/ fonts/ audio/ textures/
├─ tools/ compile.ts paginate.ts validate.ts simulate.ts process-illustrations.ts
├─ src/
│  ├─ engine/   (estado, regras, combate, efeitos)
│  ├─ book/     (layout, páginas, folhas, flip, hit-test)
│  ├─ print/    (papel, tinta, worker, cache)
│  ├─ desk/     (cena, luz, câmera, mesa)
│  ├─ notebook/ (caderno, escrita animada, notas, desenho)
│  ├─ dice/     (física, leitura de face)
│  ├─ ui/       (menu, opções, acessibilidade)
│  └─ audio/
└─ tests/ unit/ e2e/ visual/
```

---

## 15. Amostra de texto: páginas 1–2 (régua de tom)

> **1**
>
> O filtro morreu numa terça-feira, se é que alguém ainda conta os dias da semana.
>
> Você estava de vigia na boca do túnel quando ouviu: um engasgo metálico e, depois, um silêncio que pesou mais do que o barulho. Sessenta pessoas dormiam nas plataformas da Estação Paraíso, enroladas em cobertores que já foram cortinas, e nenhuma acordou. Mas você soube. Quem cresce debaixo da terra aprende a escutar as máquinas como quem escuta um coração.
>
> De manhã, Vó Benedita mandou chamar você. Ela fica sentada no antigo guichê de bilhetes, atrás do vidro rachado, como uma rainha num aquário seco. Tem oitenta e três anos e as mãos mais firmes da vila.
>
> — A membrana rasgou — disse, sem rodeios. — O Damião passou a noite tentando remendar. Não tem conserto.
>
> Sobre o balcão, ao lado da lamparina, havia três galões de plástico azul. Era toda a água limpa que restava. Você fez a conta antes que ela precisasse dizer: com racionamento, sete dias. Oito, se ninguém chorasse.
>
> — O Nino está com febre de novo.
>
> Ela desviou os olhos, e isso disse o resto. Seu irmão tem nove anos e nunca viu o céu sem fumaça.
>
> Vó Benedita empurrou um envelope pelo vão do guichê. Dentro havia um mapa desenhado à mão: linhas de metrô, setas, nomes que você só conhece de histórias contadas no escuro, como Viaduto das Almas, Rio Seco e Catedral. No canto inferior, cercada por um círculo de caneta azul, uma palavra: **REPRESA**.
>
> — Dizem que o Consórcio ainda vende água. Dizem também que cobra caro, e não só em cargas. — Ela fechou a sua mão sobre o envelope, e a pele dela era papel quente. — Você é rápid{o|a}, é teimos{o|a} e não tem filhos. Isso faz de você a melhor escolha e a pior notícia que eu podia dar hoje.
>
> *(continua na página 2)*
>
> **2**
>
> Lá em cima, o meio-dia ferve. Ninguém sobe antes do entardecer. Você tem algumas horas para se preparar e para decidir por onde começar.
>
> Damião está na oficina, de olhos vermelhos, cercado de peças que não servem para nada. Ninguém conhece os túneis como ele. Na plataforma norte, Nino dorme um sono raso, e você ainda não se despediu. E há o armário de Seu Ezequiel, morto no inverno passado, que ninguém teve coragem de abrir.
>
> O que você faz?
>
> 1 – Procura Damião na oficina *(pág. 7)*
> 2 – Vai até a plataforma ver Nino *(pág. 12)*
> 3 – Arromba o armário de Seu Ezequiel *(pág. 23)*
> 4 – Não perde tempo e parte agora mesmo pelos túneis *(pág. 41)*

### 15.1 Guia de estilo literário (resumo; a versão completa vai em `docs/STYLE_GUIDE.md`)
- Segunda pessoa, no presente para a ação e no passado para os flashbacks.
- Um detalhe sensorial concreto por parágrafo. **Nada de adjetivos em cascata.**
- Os diálogos revelam caráter. Cada personagem tem um tique verbal.
- Humor seco é permitido e desejável. É ele que torna a desgraça suportável.
- Nada de arcaísmos ("eis", "outrossim", "deveras"), nada de clichês de RPG ("aventureiro valente"), nada de explicar a emoção que a cena já mostrou.
- As mortes terminam com uma frase de impacto e a fórmula fixa: **"Sua aventura termina aqui."**
- O texto corrido de um nó tem de 250 a 450 palavras. As mortes, de 80 a 180.

---

## 16. Definição de pronto (DoD do produto)
- [ ] Todos os nós alcançáveis a partir da página 1; nenhum link quebrado; todo nó que não é final tem pelo menos uma saída.
- [ ] Os 5 finais e as variantes alcançáveis; Final 1 alcançável por pelo menos 3 combinações distintas.
- [ ] Simulador (10 mil partidas) dentro das metas da §8.8.
- [ ] Papel e tinta: num zoom de 200%, as bordas das letras mostram absorção orgânica e não existe nenhum texto vetorial chapado visível.
- [ ] Passagem de páginas a 60 fps (Alta) em GPU integrada moderna, e a 30 fps ou mais no modo Leve.
- [ ] Salto multi-página com o perfil lento → rápido → lento perceptível e medido (log de `t_i`).
- [ ] Caderno com preenchimento automático, notas livres e desenho, persistidos.
- [ ] Dados físicos com leitura correta da face (teste com 1.000 arremessos).
- [ ] Modos Assistido e Purista, "Dedo na página" e autosave funcionando.
- [ ] 30 ilustrações no estilo grafite + Bic, processadas e posicionadas.
- [ ] Revisão ortográfica completa (pt-BR) e playtest de ponta a ponta das 5 rotas de final.
