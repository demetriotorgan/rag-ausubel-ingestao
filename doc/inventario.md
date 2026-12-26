# Inventário do repositório — rag-ausubel-ingestao

- **Levantado em:** 2026-12-25
- **Fonte conferida:** repositório `demetriotorgan/rag-ausubel-ingestao`, branch `main`, commit `8865702` (`docs: adiciona comandos reais de instalacao e verificacao`)
- **Destino deste arquivo:** `doc/inventario.md`, dentro do repositório
- **Estado do projeto:** Fase 0 encerrada; Fase 1, extração do PDF por página, preparada e ainda não iniciada

## Finalidade e limite

Este é o Projeto 1 do RAG Ausubel: recebe PDF, extrai e limpa o texto, gera chunks rastreáveis e embeddings e persiste no Neo4j. Ele não responde perguntas; recuperação aumentada e API pertencem ao Projeto 2.

Hoje só existe a fundação provada da Fase 0. Nenhuma lógica de ingestão existe ainda — de propósito.

## Árvore atual

```text
.
├── .env.example
├── .gitignore
├── README.md
├── docker-compose.yml
├── package.json
├── package-lock.json
├── tsconfig.json
├── doc/
│   ├── inventario.md
│   └── diario-desenvolvimento.md
└── src/
    ├── index.ts
    ├── smoke-test.ts
    ├── infrastructure/
    │   ├── config/
    │   │   └── env.ts
    │   └── neo4j/
    │       └── neo4j-client.ts
    └── shared/
        ├── errors.ts
        └── logger.ts
```

A pasta `doc/` nasceu em 2026-12-25 com este inventário e com o diário de desenvolvimento; a árvore acima já a inclui.

## Arquivos da raiz

| Arquivo | Papel |
| --- | --- |
| `README.md` | Finalidade, limite do Projeto 1, instalação, configuração, banco, verificação e roteiro das fases |
| `package.json` | Nome, versão `0.1.0`, tipo `module`, scripts e dependências declaradas |
| `package-lock.json` | Árvore de dependências travada pelo npm |
| `tsconfig.json` | TypeScript estrito, alvo ES2022, módulos NodeNext, entrada em `src/`, saída em `dist/`, tipos do Node |
| `docker-compose.yml` | Neo4j local `neo4j:5.26`, container `rag-ausubel-neo4j`, portas só em `127.0.0.1`, healthcheck e volumes próprios |
| `.env.example` | Só os nomes das variáveis, sem valores: `NEO4J_URI`, `NEO4J_USERNAME`, `NEO4J_PASSWORD`, `NEO4J_DATABASE`, `EMBEDDING_MODEL` |
| `.gitignore` | Protege `node_modules/`, `dist/`, `.env` e variantes exceto o exemplo, logs, `data/` e `models/` |

## Código-fonte

| Arquivo | Papel | Estado |
| --- | --- | --- |
| `src/index.ts` | Ponto de entrada atual: carrega a configuração validada e registra URI, database e modelo de embedding, sem senha | Fundação |
| `src/smoke-test.ts` | Prova da fundação: configura, conecta no Neo4j, roda consulta mínima, confere o retorno e fecha sessão e driver mesmo em erro | Provado na Onda 0.5 |
| `src/infrastructure/config/env.ts` | Configuração validada: obrigatórias de conexão e padrões de database e modelo de embedding | Fechado na Onda 0.3 |
| `src/infrastructure/neo4j/neo4j-client.ts` | Fábrica do driver do Neo4j a partir da configuração; a senha fica confinada à infraestrutura | Fechado na Onda 0.5 |
| `src/shared/errors.ts` | `AppError`, `ConfigError` e `errorType`, que apresenta erro desconhecido sem expor a mensagem | Fechado nas Ondas 0.3 e 0.5 |
| `src/shared/logger.ts` | Logger mínimo com carimbo de tempo e nível | Fechado na Onda 0.3 |

## Scripts

| Script | O que faz |
| --- | --- |
| `npm run dev` | Executa `src/index.ts` com `tsx` |
| `npm run typecheck` | Verifica tipos sem emitir arquivos |
| `npm run build` | Compila para `dist/` |
| `npm start` | Executa o compilado `dist/index.js` |
| `npm run smoke` | Executa o smoke test da fundação com `tsx` |

## Dependências declaradas

Produção: `pdfjs-dist` para a extração da Fase 1, `@xenova/transformers` para os embeddings da Fase 4, `neo4j-driver` para persistência e `dotenv` para configuração. Desenvolvimento: `typescript`, `tsx` e `@types/node`.

`pdfjs-dist` e `@xenova/transformers` estão instaladas e ainda não são usadas por nenhum arquivo de `src/`; entram nas suas fases. A API da versão instalada do `pdfjs-dist` deve ser conferida antes de codificar o adaptador da Fase 1, sem copiar a chamada do projeto base, que usava versão bem mais antiga.

## Banco local

Neo4j sobe pelo Docker Compose com autenticação vinda do `.env`, heap e page cache de 512 MiB cada, portas de navegador e Bolt só em `127.0.0.1` e healthcheck por consulta mínima. As variáveis internas do healthcheck usam prefixo `APP_`, porque o Neo4j interpreta o prefixo próprio como configuração dele — aprendizado registrado da Onda 0.4.

## O que ainda não existe

- Extração, limpeza, chunking e embeddings: Fases 1 a 4.
- Escrita documental no Neo4j: Fase 5.
- Caso de uso completo e CLI de ingestão: Fase 6.
- Suíte de testes automatizados: por ora a prova é typecheck, smoke e build.

## Segurança

O repositório é público. Nenhum segredo, arquivo `.env` ou corpus entra no Git; `data/` e `models/` ficam fora por regra do `.gitignore`. A exposição antiga de credencial no projeto base é ação separada e continua pendente; aquela senha é considerada queimada e não deve ser reutilizada aqui.

## Histórico conferido

| Commit | Entrega |
| --- | --- |
| `c641dab` | Primeiro commit, repositório seguro |
| `714b2cb` | Fundação TypeScript em ESM |
| `a5fc511` | Configuração validada, erros e logger |
| `66c5018` | Neo4j local seguro via Docker Compose |
| `c4bbb66` | Cliente Neo4j e smoke test da fundação |
| `08d5b41` | `errorType` centralizada e script `smoke` |
| `8865702` | README com comandos reais; Fase 0 encerrada |
