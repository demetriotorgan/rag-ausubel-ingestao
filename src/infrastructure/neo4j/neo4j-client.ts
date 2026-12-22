import neo4j, { type Driver } from 'neo4j-driver';
import type { AppConfig } from '../config/env.js';

export function createNeo4jDriver(config: AppConfig): Driver {
  return neo4j.driver(
    config.neo4j.uri,
    neo4j.auth.basic(config.neo4j.username, config.neo4j.password),
  );
}