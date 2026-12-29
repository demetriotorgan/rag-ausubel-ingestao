# RAG Ausubel — Ingestão

Projeto 1 do RAG Ausubel: recebe PDF, extrai e limpa texto, gera chunks rastreáveis e embeddings e persiste no Neo4j.

Este projeto não responde perguntas. Recuperação aumentada e API pertencem ao Projeto 2.

## Estado

Fase 0 — preparação do ambiente de desenvolvimento concluída: repositório seguro, fundação TypeScript, configuração validada, Neo4j local e smoke test da fundação provados. **Concluída.**

Fase 1 — extração do PDF por página concluída: contrato em camadas, adaptador PDF.js atrás da porta, CLI de extração e smoke test de extração provados contra o capítulo de referência. **Concluída.**

Próxima fase: Fase 2 — limpeza e normalização do texto.

## Pré-requisitos

- Git
- Node.js e npm
- Docker com Docker Compose

## Instalação

```bash
git clone https://github.com/demetriotorgan/rag-ausubel-ingestao.git
cd rag-ausubel-ingestao
npm install
```

## Configuração

Copie o arquivo de exemplo e preencha os valores locais:

```bash
cp .env.example .env
```

Valores esperados para desenvolvimento local:

```dotenv
NEO4J_URI=bolt://localhost:7687
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=<senha-local-forte>
NEO4J_DATABASE=neo4j
EMBEDDING_MODEL=Xenova/all-MiniLM-L6-v2
```

O `.env` nunca deve ser versionado. Use uma senha nova, só para este ambiente local.

## Banco de dados local

Suba o Neo4j:

```bash
docker compose up -d
docker compose ps
```

Aguarde o container `rag-ausubel-neo4j` ficar `healthy`. As portas 7474 (Neo4j Browser) e 7687 (Bolt) escutam só em `127.0.0.1`, sem exposição para a rede.

Neo4j Browser: http://localhost:7474

Para parar o banco:

```bash
docker compose down
```

## Verificação da fundação

Com o banco `healthy`, rode:

```bash
npm run typecheck
npm run smoke
npm run build
```

Resultado esperado do smoke test:

```text
[INFO] Fundação respondeu com sucesso. Database: neo4j.
```

O smoke test carrega a configuração validada, conecta no Neo4j, roda uma consulta mínima no database configurado, confere o retorno e fecha sessão e driver. Em caso de falha, sai com código 1 e registra só o tipo do erro, sem imprimir segredo.

## Extração de PDF

Coloque o PDF fora do Git, na pasta `data/` ignorada, e rode:

```bash
npm run extract -- data/capitulo-01.pdf
```

O comando imprime arquivo, número de páginas, caracteres de texto e páginas vazias. Nada é gravado em disco. Uso errado ou arquivo ausente sai com código 1, sem vazar caminho nem dado sensível.

A prova repetível da extração, contra o capítulo de referência, é:

```bash
npm run smoke:extract
```

## Scripts

| Script | O que faz |
|---|---|
| `npm run dev` | Executa a entrada do projeto em desenvolvimento e imprime a configuração carregada, sem a senha |
| `npm run smoke` | Verifica configuração, conectividade e resposta do Neo4j |
| `npm run typecheck` | Verifica os tipos sem gerar arquivos |
| `npm run build` | Compila o TypeScript para `dist/` |
| `npm start` | Executa a versão compilada; rode `npm run build` antes |
| `npm run extract -- <caminho>` | Extrai o PDF e imprime o relatório por página |
| `npm run smoke:extract` | Prova a extração contra o capítulo de referência |

## Estrutura atual

```text
src/
  index.ts                         entrada do projeto
  domain/                          documento extraído
  application/ports/               porta de extração
  commands/extract-pdf.ts          CLI de extração
  infrastructure/
    config/env.ts                  configuração validada por ambiente
    neo4j/neo4j-client.ts          criação do driver do Neo4j
    pdf/pdfjs-extractor.ts         adaptador da biblioteca de PDF
  shared/
    errors.ts                      erros da aplicação e apresentação segura de erro
    logger.ts                      logger com timestamp e níveis
  testes/                          smoke tests da fundação e da extração
docker-compose.yml                 Neo4j local seguro
```

## Segurança

- Nenhum segredo, `.env` ou corpus entra no Git.
- A senha do Neo4j vive só no `.env` local e chega ao container pelo Docker Compose.
- As portas do banco escutam só em `127.0.0.1`.
- Logs não imprimem senha nem mensagem de exceção que possa conter dado da configuração.

## Roteiro

1. Fase 1 — extração do PDF por página.
2. Fase 2 — limpeza e normalização do texto.
3. Fase 3 — chunking rastreável.
4. Fase 4 — embeddings locais.
5. Fase 5 — persistência documental no Neo4j, com reingestão idempotente.
6. Fase 6 — caso de uso completo e CLI de operação.
7. Fase 7 — qualidade, documentação e baseline.
