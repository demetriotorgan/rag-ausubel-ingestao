import neo4j, { type Driver } from 'neo4j-driver';
import { loadConfig } from './infrastructure/config/env.js'
import { createNeo4jDriver } from './infrastructure/neo4j/neo4j-client.js';
import { logger } from './shared/logger.js'

const CYPHER = 'RETURN 1 AS valor';
const VALOR_ESPERADO = 1;

function errorType(error: unknown): string {
    return error instanceof Error ? error.name : 'erro desconhecido';
}

async function runSmokeTest(): Promise<void> {
    let driver: Driver | undefined;
    let session: ReturnType<Driver['session']> | undefined;
    let succeeded = false;
    let database = '';


    try {
        const config = loadConfig();

        //1-Carregar a configuração validada que já existe desde a Onda 0.3.        
        database = config.neo4j.database;

        //2-Criar o driver usando o módulo que você acabou de deixar pronto — nada de montar conexão na mão aqui dentro.        
        driver = createNeo4jDriver(config);

        //3- Verificar a conectividade com o banco.
        await driver.verifyConnectivity();

        //4-Abrir uma sessão apontando para o database que veio da configuração, e rodar aquela consulta mínima de retorno que já usamos na bancada, pedindo o valor de volta com um apelido.
        session = driver.session({ database });
        const result = await session.run(CYPHER);
        const value: unknown = result.records[0]?.get('valor');

        //5-Conferir se o valor retornado é mesmo o esperado. Atenção a um detalhe: o banco devolve inteiro próprio dele, não número comum do JavaScript — então a conferência precisa reconhecer esse tipo antes de comparar.
        if (!neo4j.isInt(value) || value.toNumber() !== VALOR_ESPERADO) {
            throw new Error('O resultado da consulta não corresponde ao esperado.');
        }
        succeeded = true;
    } catch (error) {
        // Não registrar a mensagem da exceção: ela pode conter dados da configuração.
        logger.error(`Smoke test falhou (${errorType(error)}).`);
        process.exitCode = 1;
    } finally {
        if (session) {
            try {
                await session.close();
            } catch (error) {
                succeeded = false;
                process.exitCode = 1;
                logger.error(`Falha ao fehcar sessão (${errorType(error)})`);
            }
        }
        if (driver) {
            try {
                await driver.close()
            } catch (error) {
                succeeded = false;
                process.exitCode = 1;
                logger.error(`Faha ao fechar o driver (${errorType(error)})`);
            }
        }
    }
    if (succeeded) {
        logger.info(`Fundação respondeu com sucesso. Database: ${database}.`);
    }
} 

await runSmokeTest();
