# A Última Represa

Livro-jogo digital de sobrevivência pós-apocalíptica, simulando a experiência física de um livro de bolso impresso há 15 anos sobre uma mesa de leitura, acompanhado de caderno espiral manuscrito e dados físicos 3D.

## Como rodar

```bash
npm install
npm run dev
```

Para compilar o livro a partir de `content/**/*.node.md`, paginar e validar:

```bash
npm run content:compile
npm run content:validate
npm run content:paginate
npm run content:simulate
```

Para gerar o build de produção e testar localmente:

```bash
npm run build
npm run preview
```

## Controles e atalhos

- **Mouse:** passe sobre uma opção para sublinhá-la a grafite; clique para circular a página e folhear automaticamente até o destino. Clique na capa fechada para abrir, no caderno (alto à esquerda) para expandir/anotar/desenhar, nos dados (alto à direita) para rolar e na fita vermelha para salvar.
- **Teclado:** `1`–`4` escolhem opções · `D` rola os dados · `C` abre/fecha o caderno · `←` / `→` folheiam páginas adjacentes · `Esc` fecha o caderno.
- **Modos:** **Assistido** (padrão: caderno automático e opções indisponíveis riscadas a lápis) e **Purista** (você anota e decide tudo).
- **Debug visual:** abra `/?debug=ink` para inspecionar a simulação celular de absorção de tinta a 100% e 500%.

## Números da edição

- **198 nós narrativos** (~43.600 palavras, 4 atos, 3 rotas no Ato II, 31 mortes, 7 finais/variantes)
- **374 páginas numeradas** (6 preliminares + 368 de aventura)
- **23 ilustrações** em grafite HB/4B com destaques em caneta Bic azul processadas em canal duplo
- **Fontes OFL:** Literata, Barlow Condensed, Special Elite, Caveat e Kalam (empacotadas localmente via `@fontsource`)
