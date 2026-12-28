import { createRequire } from "node:module";
import path from "node:path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

import type { ExtractedDocument, ExtractedPage } from "../../domain/extracted-document.js";
import type { PdfExtractionInput, PdfExtractorPort } from "../../application/ports/pdf-extractor-port.js";
import { PdfExtractionError } from "../../shared/errors.js";

const require = createRequire(import.meta.url);
const pdfJsRoot = path.dirname(
    require.resolve("pdfjs-dist/package.json"),
);

function pdfJsAssetPath(folder: string): string {
    return path.join(pdfJsRoot, folder) + path.sep;
}

export class PdfJsExtractor implements PdfExtractorPort {
    async extract(input: PdfExtractionInput): Promise<ExtractedDocument> {
        if (input.content.byteLength === 0) {
            throw new PdfExtractionError(
                `Arquivo vazio: ${input.sourceFileName}`,
            );
        }

        const loadingTask = getDocument({
            data: new Uint8Array(input.content),
            standardFontDataUrl: pdfJsAssetPath("standard_fonts"),
            cMapUrl: pdfJsAssetPath("cmaps"),
            wasmUrl: pdfJsAssetPath("wasm"),
            disableFontFace: true,
        });

        try {
            const pdf = await loadingTask.promise;

            if (pdf.numPages === 0) {
                throw new PdfExtractionError(
                    `Documento sem páginas: ${input.sourceFileName}`,
                );
            }

            const pages: ExtractedPage[] = [];

            for (
                let pageNumber = 1;
                pageNumber <= pdf.numPages;
                pageNumber += 1
            ) {
                const page = await pdf.getPage(pageNumber);

                try {
                    const textContent = await page.getTextContent();
                    const text = textContent.items
                        .filter((item) => "str" in item)
                        .map((item) => item.str)
                        .join(" ");

                    pages.push({ pageNumber, text });
                } finally {
                    page.cleanup();
                }
            }

            return {
                sourceFileName: input.sourceFileName,
                totalPages: pdf.numPages,
                pages,
            };
        } catch (error) {
            if (error instanceof PdfExtractionError) {
                throw error;
            }

            throw new PdfExtractionError(
                `Não foi possível extrair o PDF: ${input.sourceFileName}`,
            );
        } finally {
            await loadingTask.destroy().catch(() => undefined);
        }
    }
}