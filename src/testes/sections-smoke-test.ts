import { readFile } from "node:fs/promises";
import { PdfJsExtractor } from "../infrastructure/pdf/pdfjs-extractor.js";
import path from "node:path";
import { cleanDocument } from "../domain/clean-document.js";
import { capitulo01CleaningProfile } from "../profiles/capitulo-01-cleaning-profile.js";
import { locateSections } from "../domain/locate-sections.js";
import { capitulo01ChunkingProfile } from "../profiles/capitulo-01-chunking-profile.js";

//1. Extração
const filePath = "data/capitulo-01.pdf";
const content = await readFile(filePath);

const extractor = new PdfJsExtractor();
const document = await extractor.extract({
    sourceFileName: path.basename(filePath),
    content,
});

//Limpeza
const documentCleaned = cleanDocument(document, capitulo01CleaningProfile);

//2. Localizar seções
const sections = locateSections(documentCleaned, capitulo01ChunkingProfile)

//3.Imprime o relatório
sections.forEach((section, index) => {
  console.log(
    `${index}. ${section.section} | páginas ${section.pageStart}-${section.pageEnd} | ${section.text.length} caracteres`,
  );
});

//4.Conferência automática no fim
if (
  sections.length !== 20 ||
  sections[0]?.section !== capitulo01ChunkingProfile.introductionSection
) {
  throw new Error("Smoke test de seções divergiu da referência");
}

console.log("Smoke test de seções passou.");