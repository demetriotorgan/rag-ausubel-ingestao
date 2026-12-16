import 'dotenv/config';
import { ConfigError } from '../../shared/errors.js';

export interface AppConfig {
  neo4j: {
    uri: string;
    username: string;
    password: string;
    database: string;
  };
  embedding: {
    model: string;
  };
}

function required(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new ConfigError(`Variável de ambiente obrigatória ausente: ${name}`);
  }

  return value;
}

function optional(name: string, fallback: string): string {
  return process.env[name]?.trim() || fallback;
}

export function loadConfig(): AppConfig {
  return {
    neo4j: {
      uri: required('NEO4J_URI'),
      username: required('NEO4J_USERNAME'),
      password: required('NEO4J_PASSWORD'),
      database: optional('NEO4J_DATABASE', 'neo4j'),
    },
    embedding: {
      model: optional('EMBEDDING_MODEL', 'Xenova/all-MiniLM-L6-v2'),
    },
  };
}