# Diário de desenvolvimento — rag-ausubel-ingestao

- **Destino deste arquivo:** `doc/diario-desenvolvimento.md`, dentro do repositório
- **Regra:** cada incremento vira um registro com objetivo, o que foi feito, decisões, teste que provou, commit conferido e próximo passo. Onda só é marcada fechada com teste e commit conferidos.

## Fase 0 — Preparação do ambiente

**Estado:** encerrada em 2026-12-22.

| Onda | Entrega | Prova | Commit |
| --- | --- | --- | --- |
| 0.1 | Repositório seguro, sem segredo nem corpus no Git | Conferência no GitHub | `c641dab` |
| 0.2 | Fundação TypeScript estrita em ESM | Typecheck e build | `714b2cb` |
| 0.3 | Configuração validada, erros e logger | Typecheck e build | `a5fc511` |
| 0.4 | Neo4j local seguro via Docker Compose, portas só em `127.0.0.1` | Container saudável | `66c5018` |
| 0.5 | Cliente Neo4j e smoke test da fundação; `errorType` centralizada no módulo de erros | Typecheck, smoke e build verdes | `c4bbb66`, `08d5b41` |
| Fechamento | README com comandos reais de instalação e verificação | Conferência no GitHub | `8865702` |

## Fase 1 — Extração do PDF por página

**Estado:** preparada em 2026-12-22 e validada contra os arquivos de extração e limpeza do projeto base; retomada em 2026-12-25, com o kickoff fechado e a Onda 1.1 encerrada no mesmo dia; **encerrada em 2026-12-28**, com as Ondas 1.2 e 1.3 fechadas.

As seis decisões do kickoff, fechadas em 2026-12-25, uma por vez, antes de qualquer código:

1. Documento extraído guarda nome do arquivo de origem, total de páginas e páginas com número e texto; contagem de caracteres é derivada.
2. A porta recebe bytes já lidos e nome de origem, sem conhecer caminho nem disco — serve à CLI de hoje e à futura UI de envio.
3. Erro próprio único de extração no módulo compartilhado de erros; arquivo ausente fica na borda e PDF sem texto não é erro.
4. Arquivos em camadas: domínio, aplicação, infraestrutura, comandos e compartilhado.
5. Capítulo 1 como PDF de prova, fora do Git; referência do projeto base: 17 páginas e 54.867 caracteres de texto.
6. Algoritmo de junção do projeto base congelado nesta fase; melhoria depois, com regressão própria.

### Registro de retomada — 2026-12-25

- **Objetivo:** criar a pasta `doc/` no repositório com inventário e este diário, antes de iniciar as decisões da Fase 1.
- **O que foi feito:** inventário levantado a partir da `main` no commit `8865702` e diário aberto com o histórico da Fase 0 e o ponto de retomada.
- **Teste:** conferência da árvore e dos arquivos no GitHub; nenhum código alterado.
- **Commit:** `82e7947`, conferido no GitHub.
- **Próximo passo:** decisão 1, a forma do documento extraído.

### Onda 1.1 — Porta e DTO de extração — fechada em 2026-12-25

- **Objetivo:** fechar o contrato da extração antes de qualquer biblioteca: documento, porta e erro, nas camadas decididas.
- **O que foi feito:** `ExtractedPage` e `ExtractedDocument` somente leitura no domínio; `PdfExtractionInput` e `PdfExtractorPort` na aplicação, com o método `extract` devolvendo promessa do documento; `PdfExtractionError` no módulo compartilhado de erros. O capítulo 1 de prova ficou fora do Git, na pasta de dados ignorada.
- **Decisões aplicadas:** as seis do kickoff, registradas acima.
- **Teste:** verificação de tipos verde; domínio e aplicação sem conhecer a biblioteca de PDF.
- **Commit conferido no GitHub:** `26b2d76`, só os três arquivos, sem corpus.
- **Próximo passo:** Onda 1.2, adaptador na infraestrutura, conferindo antes a API da versão instalada da biblioteca.

### Onda 1.2 — Adaptador PDF.js — fechada em 2026-12-28

- **Objetivo:** implementar a extração atrás da porta, com a biblioteca confinada na infraestrutura, recebendo bytes e nome de origem, sem caminho nem nome de capítulo fixo.
- **Conferência prévia da API:** versão instalada `pdfjs-dist@6.5.438`, entrada `legacy/build/pdf.mjs` com tipos; abertura pelos bytes, páginas pelo número, itens com `str`, recursos locais do pacote e destruição da tarefa. Sem CDN, ao contrário do projeto base.
- **O que foi feito:** `PdfJsExtractor` em `src/infrastructure/pdf/pdfjs-extractor.ts` implementando a porta: guarda de bytes vazios, cópia dos bytes, recursos locais resolvidos do pacote instalado, páginas na ordem com junção congelada, exceção traduzida para `PdfExtractionError` e fechamento garantido. O arquivo de prova foi mantido por decisão de Demetrio e formalizado como smoke test em `src/testes/extract-smoke-test.ts`, com conferência automática da referência e script `smoke:extract`.
- **Decisões aplicadas:** as seis do kickoff, em especial porta por bytes, erro único traduzido, capítulo 1 como prova e junção congelada.
- **Teste:** typecheck verde; smoke contra o capítulo 1 fora do Git com 17 páginas declaradas, 17 extraídas, 54.867 caracteres — idêntico à referência do projeto base — e zero páginas vazias; bytes vazios e conteúdo que não é PDF lançando `PdfExtractionError`.
- **Commits conferidos no GitHub:** `f19f8ad` (adaptador e smoke tests em `src/testes/`) e `6e30fff` (correção dos scripts para os caminhos em `src/testes/`). Nenhum PDF nem pasta de dados no repositório.
- **Próximo passo:** Onda 1.3, CLI de extração recebendo o caminho por argumento e imprimindo o relatório.

### Onda 1.3 — CLI de extração — fechada em 2026-12-28

- **Objetivo:** borda de terminal para a extração: caminho por argumento, relatório impresso, nenhum artefato gravado.
- **O que foi feito:** `src/commands/extract-pdf.ts` com script `extract`: valida um único argumento, lê os bytes do disco, entrega bytes e nome à porta e imprime arquivo, páginas, caracteres derivados e páginas vazias. Erro da aplicação mostra a mensagem do domínio; outro erro mostra só o tipo; falha sai com código 1. O documento vive só em memória, sem arquivo intermediário. README atualizado com estado, seção de extração, scripts, estrutura e roteiro.
- **Decisões aplicadas:** porta por bytes com disco na borda, arquivo ausente fora da extração e CLI em pasta própria de comandos.
- **Teste:** typecheck verde; capítulo de referência com 17 páginas, 54.867 caracteres e zero páginas vazias; sem argumento imprime o uso; arquivo ausente falha com código 1 sem vazar caminho.
- **Commits conferidos no GitHub:** `a3c5fdb`, `65e4fe0` e `6b985da`.
- **Próximo passo:** Fase 2, limpeza e normalização, com diário próprio.

### Fechamento da Fase 1 — 2026-12-28

Fase encerrada: Ondas 1.1 a 1.3 testadas e commitadas, diário completo e README com o comando de extração. Um PDF vira documento estruturado por página atrás de porta sem biblioteca, com erro próprio, CLI de relatório e prova repetível idêntica à referência do projeto base.

## Fase 2 — Limpeza e normalização do texto por página

**Estado:** **encerrada em 2026-12-30**, com kickoff de seis decisões, Ondas 2.1 e 2.2 fechadas, limpeza batendo exata na referência e README atualizado. Desenho genérico desde o nascimento: núcleo de limpeza sem nome de autor, livro ou capítulo, e conhecimento de cada documento como perfil declarado em dado.

As seis decisões do kickoff, fechadas em 2026-12-30, uma por vez, antes de qualquer código:

1. Documento limpo é tipo próprio `CleanedDocument`, mesma forma do extraído; o compilador guarda a fronteira entre fases.
2. Limpeza é função pura documento → documento, sem porta nem adaptador.
3. Núcleo genérico mais perfil do documento declarado como dado (`CleaningProfile`); capítulo 1 é a primeira instância, não o molde.
4. Só se remove o que o perfil declara, ancorado no início da página; não casou, não mexe.
5. Correções herdadas do rascunho, nessa ordem — estrutura, hifenização, normalização — sem inventar correção nova.
6. Prova só no smoke test repetível, sem comando novo, contra 17 páginas e 52.494 caracteres.

### Onda 2.1 — Contrato e regras puras de limpeza — fechada em 2026-12-30

- **Objetivo:** contrato da limpeza e núcleo genérico como funções puras, antes de qualquer perfil de documento.
- **O que foi feito:** `CleanedPage` e `CleanedDocument` somente leitura no domínio, lista de páginas também somente leitura; `CleaningProfile` como dado declarado; regras puras `fixHyphenation`, `normalizeSpacing` e `removeDeclaredPatterns` (padrões compilados ancorados no início, na ordem declarada); `cleanDocument` mapeando páginas preservando número e ordem e encadeando as regras na ordem decidida, sem tocar a entrada.
- **Decisões aplicadas:** as seis do kickoff.
- **Teste:** typecheck verde; conferência dos quatro arquivos no GitHub, que pegou e corrigiu a lista de páginas sem somente leitura antes do fechamento.
- **Commits conferidos no GitHub:** `f9de56d` e `1ea8a9d`. Nenhum PDF nem pasta de dados no repositório.
- **Próximo passo:** Onda 2.2, perfil do capítulo 1 e smoke com relatório antes/depois contra a referência.

### Onda 2.2 — Perfil do capítulo 1 e prova contra a referência — fechada em 2026-12-30

- **Objetivo:** declarar o conhecimento do capítulo 1 como perfil fora do núcleo e provar a limpeza inteira contra a referência do rascunho, sem comando novo.
- **O que foi feito:** `capitulo01CleaningProfile` em `src/profiles/capitulo-01-cleaning-profile.ts`, com padrões de primeira página e gerais traduzidos do rascunho sem âncora nem flag global — quem ancora é o núcleo; smoke em `src/testes/clean-smoke-test.ts` com relatório antes/depois página a página, amostra da página 1 limpa, hifenização restante e conferência automática; script `smoke:clean`.
- **Decisões aplicadas:** as seis do kickoff, em especial perfil declarado como dado, remoção só ancorada e prova só no smoke.
- **Teste:** 54.867 caracteres antes, 52.494 depois — diferença zero para a referência —, 17 páginas, página 1 limpa começando no corpo e 0 hifenizações restantes. A primeira rodada reprovou só na régua copiada do smoke de extração, corrigida antes do fechamento.
- **Commit conferido no GitHub:** `83f04f4`. Nenhum PDF nem pasta de dados no repositório.
- **Próximo passo:** README com estado e smoke da fase para o encerramento formal; depois Fase 3, chunking rastreável, com diário próprio.

### Fechamento da Fase 2 — 2026-12-30

Fase encerrada: Ondas 2.1 e 2.2 testadas e commitadas, diário completo e README atualizado com estado, seção de limpeza, script `smoke:clean`, estrutura e roteiro (commit `4713155`). O documento extraído vira documento limpo página a página por função pura: núcleo genérico sem nome de autor, conhecimento do documento como perfil declarado, e prova repetível idêntica à referência do rascunho — 17 páginas, 52.494 caracteres, 0 hifenizações restantes.

## Fase 3 — Chunking rastreável

**Estado:** kickoff fechado e Onda 3.1 fechada em 2026-12-31. O documento limpo vira lista ordenada de chunks com identidade, seção e páginas de origem, sem embedding nem banco ainda. Preocupação nomeada por Demetrio em 2026-12-30 e virada regra: não retalhar o parágrafo na geração do chunk, para não perder contexto semântico.

As seis decisões do kickoff, fechadas em 2026-12-31, uma por vez:

1. Chunk guarda origem, ordem, seção, páginas e texto, somente leitura; contagens derivadas; capítulo fora do contrato.
2. Geração é função pura documento limpo + perfil → lista de chunks, sem porta.
3. Seções pelo perfil declarado, núcleo genérico; detecção automática de título segue exploração.
4. Fronteira semântica manda — corte por seção, nunca no meio da frase; tamanhos do rascunho (4.500, ~3.000, 800) como rede de segurança.
5. ID derivado da origem e da ordem; identidade é lugar, não conteúdo.
6. Prova só no smoke, sem comando novo, contra os 23 chunks de referência.

### Onda 3.1 — Contrato do chunk — fechada em 2026-12-31

- **Objetivo:** contrato do chunk, tipo do perfil e regras puras da rede de segurança.
- **O que foi feito:** `Chunk` e `ChunkingProfile` somente leitura no domínio; `chunking-rules.ts` com constantes da decisão 4, `splitSectionText` por frases com rabinho juntado, `buildChunkId` da origem e da ordem e `isValidChunkText`.
- **Teste:** typecheck verde; conferência dos três arquivos no GitHub.
- **Commit conferido no GitHub:** `e663fb5`. Nenhum PDF nem pasta de dados no repositório.
- **Próximo passo:** Onda 3.2, perfil do capítulo 1 com títulos declarados.

### Onda 3.2 — Seções pelo perfil — fechada em 2026-12-31

- **Objetivo:** títulos do capítulo 1 como dado declarado e localização das seções preservando páginas, sem nome fixo no núcleo.
- **O que foi feito:** `capitulo01ChunkingProfile` em `src/profiles/`; `locateSections` pura no domínio com mapa de páginas e busca na ordem do perfil; smoke `smoke:sections` com relatório e conferência automática.
- **Descoberta:** "RETENÇÃO SIGNIFICATIVA E ESQUECIMENTO", declarado duas vezes no rascunho, nunca casou no texto limpo; os 23 chunks de referência nascem de 20 seções mais subdivisões. Título fantasma removido do perfil, régua corrigida para 20.
- **Teste:** 20 seções na ordem, páginas coerentes e caracteres idênticos aos do rascunho seção a seção.
- **Commit conferido no GitHub:** `d592156`. Nenhum PDF nem pasta de dados no repositório.
- **Próximo passo:** Onda 3.3, geração dos chunks e prova contra os 23.

