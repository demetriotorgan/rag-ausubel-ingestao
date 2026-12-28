import { readFile } from "node:fs/promises";
import path from "node:path";

import { PdfJsExtractor } from "../infrastructure/pdf/pdfjs-extractor.js";

const filePath = "data/capitulo-01.pdf";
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

console.log(`Origem: ${document.sourceFileName}`);
console.log(`Páginas declaradas: ${document.totalPages}`);
console.log(`Páginas extraídas: ${document.pages.length}`);
console.log(`Caracteres de texto: ${totalCharacters}`);
console.log(`Páginas vazias: ${emptyPages}`);
console.log(
    `Página 1, primeiros 160 caracteres: ${document.pages[0]?.text.slice(0, 160)}`,
);

for (const [name, content] of [
    ["vazio.pdf", new Uint8Array()],
    ["texto.pdf", new TextEncoder().encode("isto não é um PDF")],
] as const) {
    try {
        await extractor.extract({ sourceFileName: name, content });
        console.log(`${name}: NÃO lançou erro`);
    } catch (error) {
        console.log(
            `${name}: ${error instanceof Error ? error.name : "erro desconhecido"} - ${error instanceof Error ? error.message : ""
            }`,
        );
    }
};

if (
    document.totalPages !== 17 ||
    document.pages.length !== 17 ||
    totalCharacters !== 54867
) {
    throw new Error(
        "Smoke test de extração divergiu da referência da decisão 5.",
    );
}

console.log("Smoke test de extração passou.");