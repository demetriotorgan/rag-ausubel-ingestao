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

**Estado:** preparada em 2026-12-22 e validada contra os arquivos de extração e limpeza do projeto base; retomada em 2026-12-25, com o kickoff fechado e a Onda 1.1 encerrada no mesmo dia.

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
