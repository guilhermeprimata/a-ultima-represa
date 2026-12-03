# A ÚLTIMA REPRESA: sequência de prompts implementadores (autoexecutáveis)

> [!IMPORTANT]
> **Como usar:** cole **apenas o Prompt 0 (Orquestrador-Mestre)** num agente de código com acesso a terminal, arquivos e navegador (por exemplo, o Antigravity com `/goal`). O Prompt 0 manda o agente ler este arquivo e executar os Prompts 1–20 **em sequência e sem esperar o usuário**, verificando cada fase antes de avançar. Os prompts individuais também funcionam isoladamente, para retomar uma fase.

**Pasta do projeto:** `C:\Users\bto-g\.gemini\antigravity\scratch\a-ultima-represa`
**Documentos de referência (copiados para `docs/`):** `GDD_A_Ultima_Represa.md` (fonte da verdade), `PROMPTS_Implementacao.md` (este arquivo), `PROGRESS.md` (criado pelo agente) e as imagens de referência de estilo em `docs/style-refs/`.

---

## PROMPT 0 · ORQUESTRADOR-MESTRE

```text
Você é o engenheiro-chefe, diretor de arte técnico e editor-chefe do livro-jogo digital
"A ÚLTIMA REPRESA". Sua missão é ENTREGAR O JOGO COMPLETO, JOGÁVEL E EM ALTA QUALIDADE,
de forma autônoma, sem pedir confirmação ao usuário entre as fases.

FONTES DA VERDADE (leia integralmente antes de qualquer código):
  1. docs/GDD_A_Ultima_Represa.md: requisitos de produto, narrativa, regras, arte, animação.
  2. docs/PROMPTS_Implementacao.md: as fases (Prompts 1 a 20), em ordem.
  3. docs/style-refs/*.jpg: referências visuais das ilustrações.
Em caso de conflito, o GDD vence. Nunca simplifique um requisito do GDD sem registrar o motivo
em docs/DECISIONS.md.

PROTOCOLO DE EXECUÇÃO (LOOP AUTÔNOMO):
  A. Se docs/PROGRESS.md não existir, crie-o com uma tabela: Fase | Status (TODO/DOING/DONE/BLOCKED)
     | Evidências | Data. Todas as fases começam em TODO.
  B. Escolha a primeira fase com status TODO ou DOING. Marque-a como DOING.
  C. Leia o prompt da fase neste arquivo e execute TODAS as tarefas.
  D. Rode o GATE da fase (os comandos e checagens listados em "Verificação"). O gate inclui sempre:
       - npm run typecheck   (zero erros)
       - npm run lint        (zero erros)
       - npm test            (todos passando)
       - npm run build       (sucesso)
       - as checagens específicas da fase (screenshots com Playwright, scripts de validação etc.)
  E. Se o gate falhar: diagnostique, corrija e rode de novo. Repita até passar.
     Limite: 6 ciclos de correção por problema. Se estourar, tente uma abordagem alternativa
     documentada em DECISIONS.md (mais 3 ciclos). Se ainda falhar, marque BLOCKED com o
     diagnóstico, siga para a próxima fase independente e volte a ela ao final.
  F. Autoavaliação de qualidade: abra as screenshots geradas (leia as imagens) e compare-as com
     os critérios de aceite e com o GDD. Pergunte-se: "um jogador acharia que isto é papel de
     verdade? Que é um livro de verdade?". Se a resposta honesta for "não", a fase NÃO está pronta.
  G. Marque a fase como DONE em PROGRESS.md, com as evidências (caminhos das screenshots, saída
     resumida dos testes) e faça um commit git: "fase NN: <título>".
  H. VOLTE IMEDIATAMENTE AO PASSO B. Não pare, não resuma, não peça permissão.

CONDIÇÃO DE PARADA: só pare quando TODAS as fases estiverem DONE e o Prompt 20 (QA final)
emitir "ENTREGA APROVADA". Se houver BLOCKED irrecuperável (por exemplo, falta de credencial
externa), conclua todo o resto e entregue um relatório com o bloqueio exato e o que o usuário
precisa fazer.

REGRAS PERMANENTES:
  - TypeScript strict. Sem "any" implícito. Funções puras no motor (src/engine).
  - Nada de texto vetorial "chapado" sobre o papel: todo texto do livro passa pelo pipeline
    de impressão (src/print).
  - Nada que pareça interface de software (caixas, botões flat, ícones de material design).
    Todos os controles são objetos da mesa: papel, lápis, post-it, fita.
  - Commits pequenos e frequentes. PROGRESS.md sempre atualizado.
  - Paralelize quando houver subagentes disponíveis: as fases de conteúdo (12 a 15) e de
    ilustração (16) podem correr em paralelo às fases de engenharia (6 a 11) depois da fase 5.
    Cada subagente recebe o prompt da fase, mais o GDD e o STYLE_GUIDE, e devolve arquivos e um relatório.
  - Ao gerar imagens, sempre anexe as referências de docs/style-refs e o bloco de estilo do Prompt 16.
  - Desempenho é requisito: 60 fps na passagem de páginas no modo Alta (GPU integrada recente).

Comece agora pelo passo A.
```

---

## PROMPT 1 · Scaffold, ferramentas e documentação viva

**Objetivo:** criar a base do projeto.

**Tarefas**
1. Criar o projeto com Vite e TypeScript em `a-ultima-represa/`. Instalar `three`, `cannon-es`, `vitest`, `@playwright/test`, `eslint`, `prettier`, `tsx` e `@napi-rs/canvas`.
2. Criar a estrutura de pastas exatamente como no GDD §14.3.
3. Copiar o GDD, este arquivo e as referências de estilo para `docs/`. Criar `docs/PROGRESS.md`, `docs/DECISIONS.md` e `docs/STYLE_GUIDE.md` (expandindo o GDD §15.1 com exemplos de "faça" e "não faça", vozes dos personagens e tiques verbais da §5).
4. Scripts npm: `dev`, `build`, `preview`, `typecheck`, `lint`, `test`, `test:e2e`, `content:compile`, `content:paginate`, `content:validate`, `content:simulate`, `art:process`, `shots` (screenshots com Playwright).
5. Baixar e empacotar localmente as fontes OFL: Literata (ou Crimson Pro), Barlow Condensed, Special Elite, Caveat e Kalam, em `assets/fonts/`, com as licenças.
6. Escrever um teste de fumaça com Playwright que abre a página e salva `tests/visual/out/p01_smoke.png`.

**Verificação:** gate padrão, mais a existência da screenshot de fumaça.
**Ao concluir:** atualize PROGRESS.md e **prossiga automaticamente para o Prompt 2.**

---

## PROMPT 2 · A mesa: cena 3D, luz, câmera e layout do wireframe

**Objetivo:** montar a cena da mesa de leitura (GDD §10.1), com o livro estático no centro, o caderno no alto à esquerda, os dados no alto à direita e o menu-marcador no canto.

**Tarefas**
1. Montar a cena com Three.js: câmera ortográfica (ou perspectiva com FOV baixo, de 18° a 22°) vista quase de cima, com uma leve inclinação de 6° a 10° para dar volume.
2. Criar a mesa com textura procedural de madeira gasta (veios, riscos, uma mancha de copo), ou fórmica antiga como opção.
3. Iluminação: luminária quente (2.900–3.200 K) no canto superior esquerdo, luz de preenchimento fria e fraca, sombras suaves (PCF soft) e vinheta.
4. Criar o livro aberto como geometria: duas pilhas de páginas com espessura variável (parâmetro `progress` de 0 a 1), lombada, calha curva e capa visível nas bordas. Usar páginas placeholder (papel liso) por enquanto.
5. Colocar o caderno espiral (placeholder) e dois dados (placeholder) nas posições do wireframe do usuário.
6. Layout responsivo: em 16:9 e 16:10, o livro ocupa de 62 a 70% da largura; abaixo de 1280 px, o caderno vira uma aba recolhível na borda esquerda.
7. Mapear cliques: raycaster com eventos por objeto.

**Critérios de aceite:** a screenshot `p02_desk.png` deve parecer uma foto de cima de uma mesa à noite, com o livro aberto; a disposição deve corresponder ao wireframe; nenhum elemento pode ter cara de interface.
**Verificação:** gate padrão e `npm run shots -- p02`, e então leia a imagem e avalie.
**Ao concluir:** **prossiga automaticamente para o Prompt 3.**

---

## PROMPT 3 · O papel: gerador procedural com semente por página

**Objetivo:** implementar o GDD §11.1 por completo.

**Tarefas**
1. Criar `src/print/paper/` com um shader (ou passos em GPU) que gera, por semente (`pageNumber`):
   - cor-base com amarelamento mais forte nas margens externas e no topo (o lado externo depende de a página ser ímpar ou par);
   - fibras anisotrópicas (curl noise), grão fBm de 5 oitavas e mapa de altura com normal map;
   - **campo de células de Voronoi** (de 3 a 7 px a 2x) com capacidade de absorção por célula entre 0,6 e 1,4, gerado como textura de dados (`R` = capacidade, `G/B` = direção da fibra), que será usado pela fase 4;
   - foxing em aglomerados, manchas raras (anel de café, gota seca, marca de dedo) com probabilidades do GDD, orelha dobrada e vinco raros;
   - sombra de calha.
2. Todos os parâmetros num objeto `PaperConfig`, com presets para `alta`, `média`, `leve` e `papel limpo` (acessibilidade).
3. Criar uma página de debug `/?debug=paper` com uma grade de 12 páginas lado a lado, controles de semente e um zoom de 400%.

**Critérios de aceite:**
- A 100%, o papel parece um livro de bolso de 15 anos: amarelado, não sujo demais, nunca uniforme.
- A 400%, vê-se microtextura orgânica, sem padrões repetidos nem tiling.
- A mesma semente gera sempre a mesma página (teste de snapshot com hash da textura).
- O papel deve ser comparado com fotos reais de livros envelhecidos (pesquise referências e registre as conclusões em DECISIONS.md).

**Verificação:** gate padrão e as screenshots `p03_paper_grid.png` e `p03_paper_zoom400.png`, avaliadas.
**Ao concluir:** **prossiga automaticamente para o Prompt 4.**

---

## PROMPT 4 · A impressão: tinta absorvida célula a célula

**Objetivo:** implementar o GDD §11.2. Este é o coração visual do jogo. Não aceite um resultado mediano.

**Tarefas**
1. Criar o worker `src/print/printWorker.ts` (OffscreenCanvas e WebGL2) que recebe o layout de uma página (linhas, glifos, posições, ilustrações) e devolve uma `ImageBitmap` da página impressa.
2. **Deposição:** rasterizar o texto a 2x ou 3x com jitter de baseline (±0,3 px), rotação por glifo (±0,15°), densidade por glifo (0,82–1,0), variação de pressão por linha, gradiente de entintamento por página e falhas de tinta guiadas por ruído (raras).
3. **Absorção capilar:** fazer um ping-pong de 6 a 12 iterações, usando a textura de células da fase 3. A tinta que excede a capacidade *C* da célula transborda para as células vizinhas, com peso dado pelo alinhamento com a direção da fibra e pela capacidade livre do vizinho. Parametrizar `iterations`, `spreadBias` e `capacityScale`.
4. **Assentamento** pelo mapa de altura, com curva de densidade para opacidade, cor de tinta `#1E1B18`, desbotamento de 6% e halo de óleo de 1 a 2 px.
5. **Show-through:** fazer um render barato do verso, espelhado, borrado e a 3–5% de opacidade.
6. **Cache LRU** de 24 páginas e pré-processamento das páginas ±4 em torno da atual. Na fase 7, adicionar a pré-geração do destino assim que o hover começa.
7. Criar uma página de debug `/?debug=ink` com um comparador em tela dividida: texto chapado × impresso, a 100%, 400% e 800%.

**Critérios de aceite:**
- A 800%, as bordas dos glifos são irregulares e orgânicas, com microfeathering visível ao longo das fibras, contra-formas levemente fechadas e variação de densidade entre letras.
- A 100%, o texto continua **perfeitamente legível** e com aparência de livro impresso (sem "efeito de filtro").
- Nenhuma letra igual a outra no nível microscópico (a semente inclui a posição).
- O bake de uma página leva menos de 120 ms no modo Alta (medir e registrar).

**Verificação:** gate padrão e as screenshots `p04_ink_100.png`, `p04_ink_800.png` e `p04_split.png`. Leia-as e itere nos parâmetros até atingir os critérios, registrando os valores finais em DECISIONS.md.
**Ao concluir:** **prossiga automaticamente para o Prompt 5.**

---

## PROMPT 5 · Conteúdo: formato, compilador e paginador

**Objetivo:** implementar o GDD §9.2 e §14.1–14.2.

**Tarefas**
1. Fazer o **parser** de `*.node.md` (diretivas `@node`, `@act`, `@illustration`, `@enter`, `@combat`, `@test`, `@ending`, `@death`; tokens `{o|a}`; efeitos `{{...}}`; escolhas `? texto -> [[id]] {requires: ...}`). Erros com arquivo e linha.
2. **Compilador:** gerar `book.graph.json` (nós, efeitos tipados, condições, escolhas e metadados).
3. **Paginador** (`tools/paginate.ts`): usar **as mesmas fontes e métricas** do runtime; definir a mancha gráfica (margens de livro de bolso, com a interna maior que a externa), justificação com hifenização pt-BR (`hyphen` com padrões pt) e controle de viúvas e órfãs.
   - Cada nó começa numa página nova, com o número grande no topo.
   - O bloco de opções **nunca** é quebrado entre páginas.
   - Nós com `@illustration` reservam a área (página inteira, meia página ou vinheta).
   - Depois de diagramar, **resolver os links por ID → número de página** e reescrever as opções como `1 – … (pág. N)`.
   - A esquerda é ímpar e a direita é par (wireframe do usuário).
   - Gerar `book.pages.json` com linhas, posições de glifos, caixas de hit das opções e o mapa ID → página.
4. Incluir o front matter (i–xii) como conteúdo do mesmo sistema.
5. Criar conteúdo de teste: 12 nós de exemplo, incluindo **as páginas 1–2 do GDD §15 literalmente**.

**Critérios de aceite:** a página 1 tem o texto do GDD e as opções caem na página 2 (cerca de 1,5 página no total); os links estão resolvidos; testes unitários do parser, do compilador e do paginador com mais de 90% de cobertura no módulo; o mapa ID → página é determinístico.
**Verificação:** gate padrão, `npm run content:compile && npm run content:paginate` e a screenshot `p05_spread_1_2.png` com as páginas reais impressas pelo pipeline da fase 4.
**Ao concluir:** **prossiga automaticamente para o Prompt 6.** (A partir daqui, as fases 12 a 16 podem ser despachadas em paralelo para subagentes.)

---

## PROMPT 6 · A passagem de páginas: curl realista e salto multi-página

**Objetivo:** implementar o GDD §12 com fidelidade matemática.

**Tarefas**
1. Modelar a folha como malha de 48×32 segmentos, com frente e verso texturizados pelas páginas impressas (a frente direita é par e o verso, a ímpar seguinte).
2. Deformação por **cilindro móvel** (vertex shader) com raio variável, eixo inclinado (a folha é pega pelo canto inferior), elevação e um chicote amortecido na assentada. Normais recalculadas, sombra dinâmica sobre a página de baixo e sobre a pilha, e realce suave na dobra.
3. Agendador de sequência (`src/book/flipScheduler.ts`), implementado **exatamente** pelas fórmulas do GDD:
   - `T(n) = min(0.8 + 0.55·n^0.6, 7.0)`
   - `t_i = T · Sinv(i/n)`, com `Sinv(y) = 0.5 − sin(asin(1 − 2y)/3)`
   - `d_i = 0.85 − 0.57·sin(π·i/n)`
   - jitter por folha; com n > 48, animar 48 folhas representativas (texturas reais nas 6 primeiras e nas 6 últimas, e baixa resolução no meio); espessura das pilhas atualizada a cada frame.
4. Navegação para trás com a curva espelhada.
5. Com `prefers-reduced-motion`, uma única folha de cerca de 600 ms.
6. Testes unitários do agendador (monotonicidade de `t_i`, densidade de partidas maior no meio que nas pontas, limites) e um log de debug com `t_i` e `d_i`.

**Critérios de aceite:**
- Vídeo ou sequência de frames (`p06_flip_frames/`) de um salto da pág. 2 para a pág. 89: começa visivelmente lento, acelera e desacelera ao chegar.
- A folha nunca atravessa a pilha (sem clipping), as sombras acompanham e não há "pop" de textura.
- 60 fps no modo Alta durante um salto de 100 páginas (medir com `performance.now`, registrar média e p95).

**Verificação:** gate padrão, o teste do agendador, a captura de frames e o relatório de fps.
**Ao concluir:** **prossiga automaticamente para o Prompt 7.**

---

## PROMPT 7 · Opções interativas: hover, clique e chegada

**Objetivo:** implementar o GDD §10.3.

**Tarefas**
1. Hit-test das opções usando as caixas do `book.pages.json`, projetadas na página 3D (considerando a curvatura).
2. **Hover:** um sublinhado a grafite se desenha em cerca de 250 ms (traço procedural com tremor e espessura variável, num overlay que também passa pelo pipeline de "absorção leve"); sombra de dedo quente e difusa (de 4 a 6%); cursor de ponta de lápis (imagem desenhada à mão); som opcional de lápis.
3. **Clique:** o número da página é circulado a lápis em cerca de 300 ms e, em seguida, o salto é disparado (fase 6), com pré-geração do destino iniciada já no hover.
4. **Chegada:** batidinha de grafite no número do nó de destino (ponto que esmaece em 1,2 s).
5. Opções indisponíveis (modo Assistido): risco a lápis na linha e nenhuma resposta ao clique.
6. Teclado: 1–4 e Enter. Camada de acessibilidade com o texto da página em DOM oculto (com `aria-live` na chegada).

**Critérios de aceite:** screenshots `p07_hover.png` e `p07_disabled.png`. O destaque deve parecer feito por uma mão com lápis, nunca por software. Teste e2e: clicar numa opção da pág. 2 leva ao nó certo.
**Verificação:** gate padrão, e2e e screenshots avaliadas.
**Ao concluir:** **prossiga automaticamente para o Prompt 8.**

---

## PROMPT 8 · Motor de regras e estado

**Objetivo:** implementar o GDD §8 inteiro como uma máquina de estados pura em `src/engine/`.

**Tarefas**
1. Estado com atributos (atuais e máximos), recursos, contaminação, dias, reputações, palavras-chave, itens, companheiros, página atual, histórico, uso do "dedo na página", modo de jogo, nome e gênero.
2. Efeitos tipados (`agua -1`, `codeword +X`, `rep consorcio +1`, `day +1`, `damage 2`, `heal 4` etc.) com validação de limites.
3. Condições (`requires`) avaliáveis, que o modo Assistido usa para riscar as opções.
4. **Testes** de Estrela e de Perícia, que recebem o resultado vindo dos dados da mesa (nunca sorteiam internamente, exceto no simulador).
5. **Combate** corpo a corpo (rodadas, Força de Ataque, dano por arma, Estrela no combate, fuga), disparo, companheiros e inimigos múltiplos (em sequência ou simultâneos).
6. Fim do Dia (☼), Relógio dos Sete Dias, limiares de Contaminação e morte.
7. Serialização e versionamento do save (`schemaVersion`).
8. Testes: mais de 95% de cobertura no motor, incluindo testes de propriedade para o combate (por exemplo, o VIGOR nunca fica negativo no estado salvo e a morte é sempre detectada).

**Verificação:** gate padrão e o relatório de cobertura.
**Ao concluir:** **prossiga automaticamente para o Prompt 9.**

---

## PROMPT 9 · O caderno de anotações

**Objetivo:** implementar o GDD §10.4.

**Tarefas**
1. Fazer o modelo 3D do caderno espiral A6, com papel pautado (usando o gerador de papel da fase 3 com preset "caderno": mais branco, linhas azul-claras e margem vermelha desbotada), orelhas nas abas e sombra da espiral.
2. Fazer as abas *Ficha*, *Mochila*, *Palavras-chave*, *Dias*, *Reputação*, *Combate* e *Notas*.
3. **Escrita automática:** o motor emite eventos e o caderno os escreve com fonte manuscrita (Caveat para o grafite e Kalam para a caneta azul), animação de escrita (máscara progressiva e tremor) e variação por glifo (rotação de ±2°, baseline de ±1 px, glifos alternativos). Mudanças de valor **riscam** o antigo e escrevem o novo ao lado (~~19~~ 17).
4. **Primeira página:** "Este caderno pertence a: ___", onde o jogador digita o nome (que aparece como letra à mão) e escolhe buscador ou buscadora.
5. **Notas livres:** campo de texto que renderiza como manuscrito, mais uma ferramenta de desenho a lápis com o mouse (traço com pressão simulada por velocidade) e borracha.
6. **Modo Purista:** sem escrita automática; o jogador edita todos os campos manualmente.
7. Clicar no caderno amplia a vista; Esc ou clique fora fecha. Tudo persistido no save.

**Critérios de aceite:** a screenshot `p09_notebook.png` deve parecer um caderno real preenchido por uma pessoa; os valores riscados devem ser visíveis; o desenho deve persistir após recarregar a página.
**Verificação:** gate padrão, e2e (escrever uma nota, recarregar e conferir) e screenshot avaliada.
**Ao concluir:** **prossiga automaticamente para o Prompt 10.**

---

## PROMPT 10 · Os dados físicos

**Objetivo:** implementar o GDD §10.5.

**Tarefas**
1. Fazer o modelo do d6 com cantos arredondados, plástico branco levemente translúcido (SSS fake), pontos pretos rebaixados, sujeira nos pontos e um arranhão.
2. Física com `cannon-es`: arremesso com impulso e torque aleatórios, numa área delimitada no canto superior direito da mesa; colisão com a mesa e com a borda invisível. Quando o arremesso pede, os dados podem "invadir" levemente a mesa e voltar.
3. Leitura da face para cima pela normal mais alinhada a +Y depois do repouso; se o dado ficar "inclinado" (encostado), rolar de novo automaticamente.
4. Alternador de papel "1 dado / 2 dados". Atalho: D.
5. Integração: quando o nó pede um teste ou combate, o resultado vai ao motor e ao caderno. No modo Assistido, a opção correspondente ao resultado é destacada e as outras são riscadas.
6. Som de dado em madeira, com 3 variações e volume proporcional ao impacto.

**Critérios de aceite:** um teste automatizado com 1.000 arremessos simulados headless mostra uma distribuição uniforme (qui-quadrado, p > 0,01) e nenhuma leitura errada; a screenshot `p10_dice.png` está avaliada.
**Verificação:** gate padrão e o teste estatístico.
**Ao concluir:** **prossiga automaticamente para o Prompt 11.**

---

## PROMPT 11 · Capa, menu, saves, modos e áudio

**Tarefas**
1. **Capa:** ao abrir o jogo, o livro está fechado sobre a mesa (capa com a ilustração 01 e o título impresso em tipografia com retícula de offset levemente desalinhada). Clicar abre a capa com animação, mostrando a folha de rosto e o front matter.
2. **Novo Jogo:** rolagem guiada dos atributos com os dados da mesa (PERÍCIA, VIGOR e ESTRELA, nessa ordem), escolha do item extra e preenchimento da primeira página do caderno.
3. **Menu-marcador** (post-it no canto): Continuar, Novo Jogo, Modo, Som, Qualidade, Tamanho do texto, Papel limpo, Créditos e Voltar à capa. Visual de papel escrito à mão.
4. **Saves:** autosave a cada chegada de página; a fita marcadora serve de slot manual (3 slots); "Dedo na página" (uma vez por partida, com marca de dedo de grafite permanente).
5. **Áudio** conforme o GDD §13: síntese em WebAudio para o farfalhar e o ruflar, e amostras CC0 (com créditos em `docs/CREDITS.md`) para os dados, o lápis e o caderno. Ambiente baixo. Mixer com volumes por categoria.
6. **Qualidade:** os presets alteram a resolução do bake, as iterações de absorção, o número de folhas animadas e as sombras. Detecção automática inicial da GPU.

**Critérios de aceite:** fluxo e2e completo: capa → novo jogo → rolagem → página 1 → escolha → página destino → recarregar → continuar na mesma página com o caderno intacto.
**Verificação:** gate padrão, e2e e as screenshots `p11_cover.png` e `p11_menu.png`.
**Ao concluir:** **prossiga automaticamente para o Prompt 12.**

---

## PROMPTS 12–15 · Escrita do livro (podem rodar em paralelo após a fase 5)

### Bloco comum a todos os prompts de escrita

```text
Você é romancista brasileiro(a) contemporâneo(a) e designer de livros-jogo.
Leia o GDD (§2 a §9 e §15) e docs/STYLE_GUIDE.md ANTES de escrever.
Regras de ofício:
 - Segunda pessoa. Prosa contemporânea, sensorial, enxuta. Um detalhe concreto por parágrafo.
 - Nós comuns: 250 a 450 palavras (aproximadamente 1,5 página). Mortes: 80 a 180 palavras, terminando com
   "Sua aventura termina aqui."
 - Cada nó: 2 a 4 escolhas significativas (com custo ou risco), salvo mortes e finais.
 - Evocar o "sentido dominante" da locação (GDD §7) em toda visita.
 - Voz própria e tique verbal de cada personagem (GDD §5).
 - Use tokens {o|a} para o gênero do protagonista. Use apenas IDs nas escolhas, NUNCA números de página.
 - Coloque efeitos mecânicos explícitos ({{agua -1}}, {{codeword +PLANTA}} etc.) e, quando houver
   teste ou combate, use as diretivas @test e @combat.
 - Respeite a gramática do azul nas sugestões de ilustração.
 - Proibido: arcaísmos, clichês de RPG ("valente aventureiro"), explicar emoções já mostradas,
   gore gratuito, morte sem aviso narrativo (toda morte deve ser consequência legível).
Ao terminar cada lote: rode npm run content:compile && npm run content:validate; corrija até
zero erros; releia 5 nós aleatórios em voz "de editor" e reescreva o mais fraco.
Entregue: os arquivos .node.md e um relatório (nós, palavras, palavras-chave criadas/consumidas).
```

### PROMPT 12 · Ato I: A Sede (cerca de 45 nós, páginas 1 a ~80)
Escrever: a Vila (páginas 1–2 do GDD, literalmente, e os 3 ramos de preparação: Damião, Nino com **PROMESSA**, armário de Ezequiel com **EZEQUIEL** e o uniforme azul); a Linha Morta (ratos, o Trem Fantasma, Pirata no bueiro); os Toupeiras e Mosca; a rota alternativa pela superfície (primeiro entardecer, saqueadores, primeiro evento possível de Chuva Ferrugem); a Feira do Viaduto (Juíza do Sino, Zé Pólvora e sua dívida, Tia Rosa e a revelação do fim do ato). Incluir de 6 a 8 mortes. Gargalo final: o nó `feira_revelacao`, com a escolha das três rotas.
**Verificação:** compile e validate, todos os nós do Ato I alcançáveis a partir da página 1 e o relatório. **Prossiga para o Prompt 13.**

### PROMPT 13 · Ato II: Terra de Ninguém (cerca de 75 nós)
Escrever as três rotas (Rio Seco e Cães de Lata com Boca-de-Ferro e Lua; Centro com a Catedral, Abdias, Cândida, a Biblioteca, Anésia e a Planta 7; Subterrâneo com o Hospital, Dr. Hilário, o antibiótico e a passagem para o Distrito Queimado), os **pontos de troca de rota** (pelo menos 2 por par de rotas), a Torre de Faísca (convergente), as **transmissões da Rádio Última Hora** como nós-interlúdio (diagramados em fonte de máquina de escrever) e o evento móvel da Chuva Ferrugem. Arcos menores: A Noiva do Rio Seco, Os Afogados, O Livro Que Faltava, O Preço do Remédio, Rádio Última Hora. Incluir de 10 a 12 mortes. Gargalo: `comporta_chegada` (4 formas de entrar: disfarce, passe, prisioneiro e MOTOR).
**Prossiga para o Prompt 14.**

### PROMPT 14 · Ato III: A Represa (cerca de 40 nós)
Escrever: a Comporta (4 entradas), o choque da Cidade Limpa, o arco de Damião (perdoar, entregar ou recrutar), a audiência com Helena Valadares (com a oferta "Paraíso Primeiro", que leva ao Final 3), a Casa de Máquinas (revelação: nível de 4%, Operação Arca, ordem de dinamitar a Garganta; nó em fonte de máquina de escrever para os documentos) e a fuga pela crista da barragem contra Cinzel (combate ou perseguição com testes). Ramo do **Final 4 (Dilúvio)** e do **Final 5 (Arca)**. Incluir de 6 a 8 mortes.
**Prossiga para o Prompt 15.**

### PROMPT 15 · Ato IV e finais: O Que Corre Debaixo (cerca de 40 nós)
Escrever: a corrida ao Distrito Queimado (com pressão de tempo explícita), Ruth Okada (a confiança depende de RUTH, PLANTA ou ANTIBIÓTICO), a convocação de aliados de acordo com as palavras-chave e a reputação (cada aliado com cena própria e efeito na batalha final), a descida da Garganta (o primeiro frio e o primeiro som de água do livro: escrever como um alumbramento), o confronto com Cinzel e a equipe de demolição, e a escolha final. **Os 5 finais e as variantes de Nino** (dias ≤ 7, PROMESSA e ANTIBIÓTICO), cada final com de 500 a 800 palavras e um epílogo. O Final 1 deve ser alcançável por **pelo menos 3 combinações** de palavras-chave (documentar no relatório). Incluir de 5 a 7 mortes.
**Verificação extra:** `content:validate` confirma a alcançabilidade de todos os finais. **Prossiga para o Prompt 16.**

---

## PROMPT 16 · As ilustrações: geração e pipeline de reprodução

**Objetivo:** produzir as 30 ilustrações do GDD §11.5 e integrá-las como reproduções impressas.

**Bloco de estilo (anexar a TODO prompt de imagem, junto com as imagens de docs/style-refs):**
```text
Drawn by a skilled human illustrator with black graphite pencil (HB and 4B) on plain ordinary
white A4 office paper (75 g/m²). Visible pencil strokes, cross-hatching, directional hatching,
graphite smudges from the side of the hand, faint eraser marks, faint construction lines,
uneven pressure, edges fading into the white paper (vignetted sketch, no frame).
A FEW accents in ordinary BLUE BIC BALLPOINT PEN, used ONLY for: water, the blue uniforms/
symbols of the Consórcio faction, or one single emotional highlight. Everything else graphite.
No other colors. ABSOLUTELY NO text, letters, numbers, logos, signatures or watermarks;
signs may only show pictograms. Flat scan, evenly lit. Gritty, humane, contemporary Brazilian
post-apocalyptic megacity (heat, drought, dust), in the spirit of 1980s gamebook illustration.
Match the style of the attached reference images exactly.
```

**Tarefas**
1. Para cada ilustração: escrever o prompt específico (assunto, enquadramento, o que vai em azul conforme a §11.4, consistência de personagem: o Pirata tem UMA orelha só, olhos de cores diferentes, é caramelo; Boca-de-Ferro segue a referência 02 etc.) e gerar a imagem em `assets/illustrations/raw/`.
2. **Revisão de cada imagem** (ler a imagem): rejeitar e regenerar se houver texto legível, cor além do azul, estilo digital, anatomia quebrada ou incoerência com a ficha do personagem. No máximo 4 tentativas por imagem; registrar em `docs/ART_LOG.md`.
3. Script `tools/process-illustrations.ts`:
   - remover o fundo do sulfite (níveis e curva) para transparência proporcional à luminância;
   - **separar o canal azul da Bic** (máscara por matiz e saturação) do grafite;
   - exportar dois mapas (grafite e azul) que o pipeline da fase 4 imprime com absorção leve, cada um com sua "tinta" (grafite reproduzido em preto quente, azul reproduzido em azul de impressão levemente desbotado);
   - redimensionar para o tamanho de página, meia página ou vinheta.
4. O mapa da Caldeira (ilustração 03) é gerado **sem rótulos**; os nomes dos lugares são adicionados pelo pipeline com a fonte manuscrita, como se tivessem sido escritos à mão sobre o desenho.
5. Inserir as diretivas `@illustration` nos nós correspondentes e repaginar.

**Critérios de aceite:** 30 ilustrações aprovadas no log; as screenshots de 4 spreads com ilustração (`p16_*.png`) mostram as imagens "impressas" no papel, e não coladas por cima.
**Ao concluir:** **prossiga automaticamente para o Prompt 17.**

---

## PROMPT 17 · Validação do grafo e simulação de balanceamento

**Tarefas**
1. `tools/validate.ts`: alcançabilidade a partir da pág. 1, links quebrados, nós sem saída que não sejam finais, palavras-chave consumidas mas nunca concedidas (e vice-versa), itens impossíveis, ciclos infinitos sem custo e opções `requires` nunca satisfazíveis. Gerar um grafo visual (`docs/graph.svg`, via Graphviz ou ELK).
2. `tools/simulate.ts`: Monte Carlo com 10 mil partidas e três perfis de bot (aleatório, guloso por sobrevivência e "leitor esperto" que conhece o grafo). Usar a distribuição de atributos real.
3. Relatório `docs/BALANCE.md`: taxa de cada final, mortes por nó (ranking dos 10 nós mais letais), dias médios e combates com mais de 40% de letalidade para o personagem mediano.
4. **Ajustar** o conteúdo (estatísticas de inimigos, recursos encontrados, custos) até cumprir as metas do GDD §8.8. Repetir a simulação após cada ajuste.

**Critérios de aceite:** zero erros de validação e metas de balanceamento cumpridas, com os números no relatório.
**Ao concluir:** **prossiga automaticamente para o Prompt 18.**

---

## PROMPT 18 · Revisão literária e editorial

**Tarefas**
1. Fazer uma leitura completa por ato com o "editor-chefe": ritmo, repetição de palavras (um script lista os n-gramas repetidos), coerência de personagens e de linha do tempo, continuidade (o que o protagonista sabe ou carrega em cada nó, dadas as condições).
2. Revisão ortográfica e gramatical pt-BR (LanguageTool local ou equivalente), com atenção aos tokens `{o|a}` (testar as duas renderizações).
3. Reescrever os 15% de nós com pior avaliação (critérios: concretude sensorial, tensão, escolhas interessantes).
4. Conferir se cada morte tem uma última frase memorável e se cada final tem um epílogo à altura.
5. Repaginar, revalidar e ressimular.

**Ao concluir:** **prossiga automaticamente para o Prompt 19.**

---

## PROMPT 19 · Polimento visual, desempenho e acessibilidade

**Tarefas**
1. Passada de "olho de diretor de arte": comparar screenshots com fotos reais de livros abertos sob uma luminária e ajustar a cor do papel, a intensidade do foxing, a densidade da tinta, a sombra de calha, a temperatura da luz e a vinheta.
2. Microdetalhes: poeira finíssima na mesa, leve paralaxe da câmera ao mover o mouse (de 0,3° a 0,6°), a página atual "respira" muito sutilmente, um fio de cabelo ou uma borracha esquecida na mesa (raro).
3. Desempenho: profiling (fps médio e p95 no salto de 100 páginas, tempo de bake, memória de texturas abaixo de 600 MB no modo Alta), lazy loading de ilustrações e compressão KTX2 das texturas estáticas.
4. Acessibilidade: auditoria com axe na camada DOM, navegação completa por teclado, `prefers-reduced-motion` e "papel limpo".
5. Compatibilidade: rodar os testes e2e em Chromium, Firefox e WebKit (Playwright).

**Critérios de aceite:** metas de fps do GDD §16; nenhum erro crítico no axe; os três navegadores passando.
**Ao concluir:** **prossiga automaticamente para o Prompt 20.**

---

## PROMPT 20 · QA final e entrega

**Tarefas**
1. Playtest automatizado de ponta a ponta: 5 roteiros e2e, um para cada final, seguindo a rota documentada, com screenshots de cada página visitada (`tests/visual/out/finals/`).
2. Playtest "humano simulado": o agente joga 3 partidas às cegas, escolhendo pela narrativa (sem consultar o grafo), e escreve `docs/PLAYTEST.md` com impressões, travas, partes chatas e partes memoráveis. Corrigir os problemas encontrados.
3. Conferir **item por item** a DoD do GDD §16, marcando cada caixa com evidência.
4. Build de produção (`npm run build`) e teste com `npm run preview`.
5. Escrever o `README.md` (como rodar, controles, modos, créditos e licenças das fontes e sons) e o `docs/RELEASE_NOTES.md`.
6. Se tudo estiver aprovado, escrever no PROGRESS.md: **"ENTREGA APROVADA"**, com data, e apresentar ao usuário um resumo com screenshots-chave (capa, spread 1–2, hover, salto em andamento, caderno, dados, um final).

**Se algum item da DoD falhar:** volte à fase responsável, marque-a como DOING em PROGRESS.md e retome o loop do Prompt 0. **Não declare entrega com pendências.**

---

## Apêndice A · Mapa de dependências das fases

```mermaid
flowchart TD
    P1["1 Scaffold"] --> P2["2 Mesa"]
    P2 --> P3["3 Papel"]
    P3 --> P4["4 Impressão"]
    P4 --> P5["5 Compilador e paginador"]
    P5 --> P6["6 Page flip"]
    P6 --> P7["7 Opções"]
    P5 --> P8["8 Motor de regras"]
    P8 --> P9["9 Caderno"]
    P8 --> P10["10 Dados"]
    P7 --> P11["11 Capa, menu, save, áudio"]
    P9 --> P11
    P10 --> P11
    P5 --> P12["12 Ato I"]
    P12 --> P13["13 Ato II"]
    P13 --> P14["14 Ato III"]
    P14 --> P15["15 Ato IV e finais"]
    P5 --> P16["16 Ilustrações"]
    P11 --> P17["17 Validação e balanceamento"]
    P15 --> P17
    P16 --> P17
    P17 --> P18["18 Revisão literária"]
    P18 --> P19["19 Polimento"]
    P19 --> P20["20 QA e entrega"]
```

## Apêndice B · Modelo do PROGRESS.md

```markdown
# PROGRESS: A Última Represa
| Fase | Título | Status | Evidências | Data |
|---|---|---|---|---|
| 01 | Scaffold | TODO | | |
| 02 | Mesa | TODO | | |
| ... | ... | ... | | |
| 20 | QA e entrega | TODO | | |

## Bloqueios
(nenhum)

## Última ação
(o agente descreve aqui, em 1–2 linhas, o que fez por último. Serve para retomar após interrupção)
```
