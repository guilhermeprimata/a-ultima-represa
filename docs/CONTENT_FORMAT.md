# Formato de autoria (`content/**/*.node.md`)

Cada arquivo pode ter vários nós. Cada nó começa com `@node id`. Comentário: linha começando com `//`.
IDs: apenas `a-z`, `0-9`, `_`. Parágrafos separados por linha em branco.

```
@node tunel_norte
@act 1
@illustration ill_06_linha_morta half-top        // opcional: full | half-top | half-bottom | vignette
@style typewriter                                // opcional (rádio, documentos)
@enter agua -1; codeword +PIRATA                 // efeitos aplicados ao entrar (opcional; use {{ }} no texto de preferência)
@day                                             // opcional: o nó encerra um dia (☼)
@death                                           // nó de morte
@ending 1                                        // nó de final (1,2,3,4,5 ou 1b etc.)

Texto em prosa. Você está cansad{o|a}. O gênero do protagonista usa {o|a}.
{{agua -1}} aparece no texto impresso como "Perca 1 de ÁGUA." (efeitos mecânicos EXPLÍCITOS e aplicados automaticamente).

— Diálogo começa com travessão.  *itálico*  **negrito**

@combat RATO GIGANTE per=6 vig=5 dmg=1 win=[[tunel_ratos_vitoria]] flee=[[vila_retorno]] fleecost=2
@test luck pass=[[tunel_sorte]] fail=[[tunel_azar]]      // ou skill; mod=+1 facilita
@roll 1d6 1-2=[[a]] 3-4=[[b]] 5-6=[[c]]                  // ou 2d6 com faixas 2-6, 7, 8-12

? Seguir pelo trilho da esquerda -> [[tunel_bifurcacao]]
? Se tiver a palavra-chave MOSCA, chamá-lo -> [[mosca_aparece]] {requires: codeword:MOSCA}
? Pagar 2 cargas -> [[passagem_paga]] {requires: cargas>=2} {effects: cargas -2}
```

## Efeitos (separados por `;`)
`agua -1` · `comida +1` · `vigor -2` · `pericia -1` · `estrela -1` · `municao +4` · `remedios +1` · `cargas -2` · `contam +1` ·
`codeword +PLANTA` / `codeword -PLANTA` · `item +mapa_da_vo` / `item -x` · `companion +pirata` ·
`rep consorcio +1` (facções: consorcio, caes, igreja, toupeiras, queimados, feira) ·
`weapon facao` · `heal 4` · `damage 2` · `endday`.

## Condições (`{requires: a & b}`)
`codeword:MOSCA` · `!codeword:MOSCA` · `item:passe_da_comporta` · `!item:x` · `companion:pirata` · `weapon:revolver` ·
`agua>=1` · `cargas>=3` · `dia<=7` · `vigor>3` · `rep:caes>=1` · `rep:consorcio<=-1`.

## Ações ao final de cada nó (nesta ordem de impressão)
- Escolhas `?`: 2 a 4 por nó comum; cada uma com custo ou risco. Mortes e finais não têm escolhas.
- `@combat`: o texto impresso vira "Lute contra X (PERÍCIA n, VIGOR n)". Se vencer, vai para `win`. Várias linhas @combat = luta em sequência.
  Se houver `flee=`, o jogador pode fugir pagando `fleecost`. Inimigos: PER 5–11, VIG 4–18, dmg 1–3.
- `@test luck|skill`: teste de Estrela / Perícia (2d6 ≤ valor).
- `@roll`: tabela de dados.
- NUNCA escreva números de página. Só IDs. O paginador resolve.

## Regras de jogo (resumo, ver GDD §8)
PERÍCIA 7–12, VIGOR 14–24, ESTRELA 7–12. Água 2/Comida 2 iniciais. Fim do Dia (☼): -1 água -1 comida (faltou água: -3 vigor; faltou comida: -2).
Sete dias de água na vila. Contaminação 0–6. Reputação −3..+3. Máx. 2 companheiros.

## Itens
Registre cada item novo em `content/_items.txt` (uma linha: `id | Nome de exibição | descrição curta`). O item é inicial se estiver listado lá.
Itens do kit inicial (já existem): carta_da_vo, mapa_da_vo, faca (arma), lanterna_dinamo.
Os extras: mascara_de_gas, kit_medico, estilingue.

## CONTRATO DE IDs ENTRE ATOS (obrigatório)
| id | quem escreve | descrição |
|---|---|---|
| `inicio` | Ato I | Página 1 (+ opções na pág. 2). Já escrito, NÃO reescreva |
| `morte_generica` `morte_sede` `morte_contaminacao` | Ato I | mortes globais (motor redireciona: VIGOR 0, sem água por dias, contaminação 6) |
| `feira_revelacao` | Ato I | gargalo: escolhas para `rio_seco_inicio`, `centro_inicio`, `subterraneo_inicio` |
| `rio_seco_inicio` `centro_inicio` `subterraneo_inicio` | Ato II | entradas das 3 rotas |
| `comporta_chegada` | Ato III | gargalo; Ato II leva a ela (4 formas de entrar: disfarce, passe, prisioneiro, MOTOR) |
| `garganta_corrida` | Ato IV | Ato III leva a ela (via `casa_maquinas_fuga`) |
| `final_paraiso_primeiro` (3), `final_arca` (5), `final_diluvio` (4) | Ato III | finais curtos (500–800 palavras) |
| `final_fonte` (1) e variantes `final_fonte_nino_vivo`, `final_fonte_nino_morto`, `final_senhor_das_aguas` (2) | Ato IV | |

Ids internos de cada ato recebem prefixo: Ato I `v_`/`lm_`/`sup_`/`feira_`, Ato II `rs_`/`ce_`/`su_`/`torre_`, Ato III `cp_`/`cl_`/`rp_`/`cm_`, Ato IV `ga_`. Mortes: `morte_...`.
Palavras-chave canônicas: PROMESSA, EZEQUIEL, PIRATA, MOSCA, SINO, LUA, MOTOR, PLANTA, CANDIDA, CISTERNA, ANTIBIOTICO, RUTH, FAISCA, ARCA, DAMIAO, UNIFORME, PASSE (sem acentos, maiúsculas).
Finais usam condições: dia<=7, PROMESSA, ANTIBIOTICO, FAISCA, RUTH, PLANTA, MOTOR, CISTERNA etc.

## Ilustrações disponíveis (`@illustration id placement`)
ill_01_capa, ill_02_galoes, ill_03_mapa, ill_04_vo_benedita, ill_05_nino, ill_06_linha_morta, ill_07_pirata_bueiro, ill_08_mosca,
ill_09_feira, ill_10_juiza_sino, ill_11_rio_seco, ill_12_boca_de_ferro, ill_13_lua, ill_14_catedral_seca, ill_15_pastor_abdias,
ill_16_biblioteca, ill_17_faisca, ill_18_hospital, ill_19_chuva_ferrugem, ill_20_comporta, ill_21_cidade_limpa, ill_22_helena,
ill_23_cinzel, ill_24_casa_de_maquinas, ill_25_ruth, ill_26_garganta, ill_27_valvula, ill_28_final_fonte, ill_29_mochila, ill_30_foguete.
Use no máximo uma ilustração por nó, e apenas nos nós da cena correspondente (usar `full` com parcimônia: vira 1 página inteira; prefira `half-top`/`half-bottom`). Um nó com ilustração `full` deve ter texto mais curto (≤ 220 palavras).
