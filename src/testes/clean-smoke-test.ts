import { readFile } from "node:fs/promises";
import { PdfJsExtractor } from "../infrastructure/pdf/pdfjs-extractor.js";
import path from "node:path";
import { cleanDocument } from "../domain/clean-document.js";
import { capitulo01CleaningProfile } from "../profiles/capitulo-01-cleaning-profile.js";


//1. Extração
const filePath = "data/capitulo-01.pdf";
const content = await readFile(filePath);

const extractor = new PdfJsExtractor();
const document = await extractor.extract({
    sourceFileName: path.basename(filePath),
    content,
});

//2. Limpeza
const documentCleaned = cleanDocument(document, capitulo01CleaningProfile);

//3. Relatorios
const totalCharactersDocument = document.pages.reduce(
    (sum, page) => sum + page.text.length,
    0,
);

const totalCharactersCleaned = documentCleaned.pages.reduce(
    (sum, page) => sum + page.text.length, 0
);

//Totais
console.log(`Caracteres do texto original: ${totalCharactersDocument}`);
console.log(`Caracteres do texto limpo: ${totalCharactersCleaned}`);

//Cabeçalho do relatório
console.log(`Origem: ${document.sourceFileName}`);
console.log(`Perfil aplicado: ${capitulo01CleaningProfile.name}`)
console.log(`Páginas declaradas Orginal: ${document.totalPages}`);
console.log(`Páginas declaradas Limpo: ${documentCleaned.totalPages}`);

console.log("\nPágina a página:");

for (let index = 0; index < documentCleaned.pages.length; index++) {
    const originalPage = document.pages[index];
    const cleanedPage = documentCleaned.pages[index];

    console.log(
        `Página ${cleanedPage.pageNumber}: ` +
        `${originalPage.text.length} caracteres antes, ` +
        `${cleanedPage.text.length} caracteres depois`,
    );
}

//Amostra
console.log(
    `Página 1, primeiros 160 caracteres: ${documentCleaned.pages[0]?.text.slice(0, 160)}`,
);

//Hifenização restante
const wholeCleanedText = documentCleaned.pages
    .map((page) => page.text)
    .join(" ");

const remainingHyphenations =
    wholeCleanedText.match(/[A-Za-zÀ-ÿ]-\s+[a-zà-ÿ]/g)?.length ?? 0;

console.log(`Hifenizações restantes: ${remainingHyphenations}`);

//Verificação
if (documentCleaned.totalPages !== 17 ||
    documentCleaned.pages.length !== 17 ||
    totalCharactersCleaned !== 52494 ||
    remainingHyphenations !== 0) {
    throw new Error("“Smoke test de limpeza divergiu da referência")
}

console.log('Smoke test de limpeza passou');

