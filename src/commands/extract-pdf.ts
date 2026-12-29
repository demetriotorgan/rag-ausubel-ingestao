import { readFile } from "node:fs/promises";
import path from "node:path";

import { PdfJsExtractor } from "../infrastructure/pdf/pdfjs-extractor.js";
import { AppError, errorType } from "../shared/errors.js";

async function main(): Promise<void> {
    const [filePath, ...extraArgs] = process.argv.slice(2);

    if (!filePath || extraArgs.length > 0) {
        console.error("Uso: npm run extract -- <caminho-do-pdf>");
        process.exitCode = 1;
        return;
    }

    try {
        const content = await readFile(filePath);
        const extractor = new PdfJsExtractor();
        const document = await extractor.extract({
            sourceFileName: path.basename(filePath),
            content,
        });

        const totalCharacters = document.pages.reduce(
            (sum, page) => sum + page.text.length,
            0,
        );
        const emptyPages = document.pages.filter(
            (page) => page.text.length === 0,
        ).length;

        console.log(`Arquivo: ${document.sourceFileName}`);
        console.log(`Páginas: ${document.totalPages}`);
        console.log(`Caracteres de texto: ${totalCharacters}`);
        console.log(`Páginas vazias: ${emptyPages}`);
    } catch (error) {
        if (error instanceof AppError) {
            console.error(error.message);
        } else {
            console.error(
                `Falha ao extrair o PDF (${errorType(error)}).`,
            );
        }
        process.exitCode = 1;
    }
}

await main();