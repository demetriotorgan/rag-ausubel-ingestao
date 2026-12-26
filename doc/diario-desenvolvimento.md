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

**Estado:** preparada em 2026-12-22 e validada contra os arquivos de extração e limpeza do projeto base; retomada em 2026-12-25.

Antes de qualquer código, seis decisões em aberto, uma por vez:

1. Forma do documento extraído: campos guardados e campos derivados.
2. Assinatura da porta de extração: caminho do arquivo ou bytes já lidos.
3. Erro próprio de extração e o que ele cobre.
4. Casa de cada arquivo: domínio, aplicação, infraestrutura e CLI.
5. PDF de prova e conferência do relatório contra o projeto base.
6. Congelar nesta fase o algoritmo de junção de itens do projeto base, mudando só a arquitetura ao redor — recomendação da validação, porque as regras de limpeza da Fase 2 foram escritas sobre esse texto.

### Registro de retomada — 2026-12-25

- **Objetivo:** criar a pasta `doc/` no repositório com inventário e este diário, antes de iniciar as decisões da Fase 1.
- **O que foi feito:** inventário levantado a partir da `main` no commit `8865702` e diário aberto com o histórico da Fase 0 e o ponto de retomada.
- **Teste:** conferência da árvore e dos arquivos no GitHub; nenhum código alterado.
- **Commit:** o commit que criou a pasta `doc/` com inventário e diário; conferir no histórico do repositório.
- **Próximo passo:** decisão 1, a forma do documento extraído.
