//Iniciar Neo4j: http://localhost:7474/browser/

import { loadConfig } from './infrastructure/config/env.js';
import { logger } from './shared/logger.js';

try {
  const config = loadConfig();

  logger.info('RAG Ausubel — ingestão: fundação TypeScript pronta.');
  logger.info(`Neo4j configurado em ${config.neo4j.uri} (database: ${config.neo4j.database}).`);
  logger.info(`Modelo de embedding: ${config.embedding.model}.`);
} catch (error) {
  logger.error(error instanceof Error ? error.message : 'Erro inesperado de configuração.');
  process.exitCode = 1;
}